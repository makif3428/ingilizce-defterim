-- İki cihaz koruması (hakem raporu 2026-12-30): eski cihazın geç gelen kaydı yeni ilerlemeyi ezmesin.
--
-- Kayıt REDDEDİLMEZ, hata da verilmez: BEFORE UPDATE tetikleyicisi `return null` ile o satırı sessizce atlar.
-- İstek başarılı görünür, kayıt cihazın kuyruğundan düşer. Eski site sürümü için de aynıdır.
--
-- ing_kutular: istemci zamanı `guncelleme` sütununda zaten geliyor; daha eski zamanlı güncelleme atlanır.
-- ing_kelimeler (kelime tekrarı): eski sürüm zaman göndermez. Tekrarın günü `sonraki - ARALIK[kutu]`
--   olarak geri hesaplanır (kutu.js: {1:1,2:3,3:7,4:14,5:30,6:60}; yanlışta kutu 1 ve yarın).
--   Daha eski güne ait güncelleme atlanır. Aynı gün içindeki iki kayıttan sonra gelen kazanır.
--   Mezun kelime (kutu.js MEZUN_TARIHI, '9999-12-31') bir daha sorulmaz: sonradan gelen kayıt eskidir, atlanır.
--   Mezuniyet yalnız 6. kutudan olur; sunucudaki satır daha alt kutudaysa gelen mezuniyet eskidir, atlanır.
--
-- Cihaz saati:
--   * İleri saat: kayıt sunucu saatine indirilir (kutu: en çok now(); kelime: en çok "dünyadaki en ileri bugün").
--     Daha önce ileri saatle yazılmış (gelecekteki) bir satır yeni kayıtları engelleyemez.
--   * Yeni site sürümü isteğe `x-ing-saat` (gönderim anındaki cihaz saati, ISO 8601) başlığını eklerse
--     2 dakikadan büyük sapma düzeltilir (geri saat de). Başlık yoksa ya da bozuksa düzeltme yapılmaz.
--     Küçük sapma bilerek düzeltilmez: ağ gecikmesi aynı cihazın iki kaydının sırasını bozmasın.
--
-- `ing_kutular` için düzeltme BEFORE INSERT'te yapılır: upsert'te BEFORE INSERT'in değiştirdiği satır
-- UPDATE'e de gider; UPDATE'te bir daha düzeltilirse sapma iki kez eklenir.
-- Yeniden çalıştırılabilir.
--
-- GERİ ALMA:
--   drop trigger if exists ing_kutular_eski_kayit on public.ing_kutular;
--   drop trigger if exists ing_kelimeler_eski_tekrar on public.ing_kelimeler;
--   drop function if exists public.ing_kutu_eski_kayit();
--   drop function if exists public.ing_kelime_eski_tekrar();
--   drop function if exists public.ing_saat_farki();
--   drop function if exists public.ing_aralik(int);

set local lock_timeout = '5s';

-- Sunucu saati - cihaz saati (yalnız 2 dakikayı aşan sapma). Başlık yoksa / okunamazsa sıfır.
create or replace function public.ing_saat_farki()
 returns interval
 language plpgsql stable set search_path to ''
as $function$
declare v text; fark interval;
begin
  v := nullif(current_setting('request.headers', true), '')::json ->> 'x-ing-saat';
  if v is null or v !~ '^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?Z$' then return interval '0'; end if;
  fark := now() - v::timestamptz;
  if fark between interval '-2 minutes' and interval '2 minutes' then return interval '0'; end if;
  return fark;
exception when others then return interval '0';
end $function$;

-- kutu.js'teki ARALIK ile aynı olmalı (tests/sunucu-sql.test.mjs denetler)
create or replace function public.ing_aralik(p_kutu int)
 returns int
 language sql immutable set search_path to ''
as $function$
  select case p_kutu when 1 then 1 when 2 then 3 when 3 then 7 when 4 then 14 when 5 then 30 else 60 end
$function$;

create or replace function public.ing_kutu_eski_kayit()
 returns trigger
 language plpgsql set search_path to ''
as $function$
begin
  if tg_op = 'INSERT' then
    new.guncelleme := least(new.guncelleme + public.ing_saat_farki(), now());
    return new;
  end if;
  -- Saklanan zaman gelecekteyse (bu korumadan önce ileri saatle yazılmış) güvenilmez, yenisi alınır.
  if new.guncelleme < old.guncelleme and old.guncelleme <= now() + interval '5 minutes' then
    return null;
  end if;
  return new;
end $function$;

drop trigger if exists ing_kutular_eski_kayit on public.ing_kutular;
create trigger ing_kutular_eski_kayit before insert or update on public.ing_kutular
  for each row execute function public.ing_kutu_eski_kayit();

create or replace function public.ing_kelime_eski_tekrar()
 returns trigger
 language plpgsql set search_path to ''
as $function$
declare
  en_ileri date := (now() at time zone 'Pacific/Kiritimati')::date; -- dünyada şu an olabilecek en ileri "bugün"
  yeni_gun date; eski_gun date; kayma int;
  mezun constant date := date '9999-12-31'; -- kutu.js MEZUN_TARIHI
begin
  if new.sonraki = mezun then
    if old.kutu < 6 then return null; end if;
    return new;
  end if;
  if old.sonraki = mezun then return null; end if;
  kayma := round(extract(epoch from public.ing_saat_farki()) / 86400.0)::int;
  new.sonraki := new.sonraki + kayma;
  yeni_gun := new.sonraki - public.ing_aralik(new.kutu);
  if yeni_gun > en_ileri then
    yeni_gun := en_ileri;
    new.sonraki := en_ileri + public.ing_aralik(new.kutu);
  end if;
  eski_gun := old.sonraki - public.ing_aralik(old.kutu);
  -- Hiç tekrar edilmemiş ya da ileri saatle yazılmış satırda eski_gun gelecekte olabilir: güvenilmez.
  if yeni_gun < eski_gun and eski_gun <= en_ileri then
    return null;
  end if;
  return new;
end $function$;

-- Yalnız tekrar alanları değişince çalışır; kelimenin metnini düzenlemek (kelime-duzenle) etkilenmez.
drop trigger if exists ing_kelimeler_eski_tekrar on public.ing_kelimeler;
create trigger ing_kelimeler_eski_tekrar before update of kutu, sonraki on public.ing_kelimeler
  for each row execute function public.ing_kelime_eski_tekrar();
