-- İngilizce Defterim: başlangıç şeması (#80)
--
-- !! BU DOSYA CANLI VERİTABANINA UYGULANMAZ. !!
-- Canlıda (proje zecbxpebhtccnchtvygo) bu nesnelerin hepsi zaten var; dosyayı orada çalıştırmak
-- ya hata verir ya da kuralları geri alır. Bu yüzden `supabase/migrations/` altında değil, ayrı bir klasörde.
-- Amaç: BOŞ bir Supabase projesinde veritabanını depodan yeniden kurabilmek ve yapıyı PR'da incelenebilir kılmak.
--
-- Boş projede kurulum sırası:
--   1) bu dosya (supabase/schema/00_baslangic.sql)
--   2) supabase/migrations/*.sql, dosya adı sırasıyla
-- Dosya, ilk migration'dan ÖNCEKİ durumu kurar: migration'ların eklediği sütunlar (ing_profiller.olusturma,
-- kendi_acti, yds; ing_pinler.kademe, son_hata), ing_yonetici_kilit tablosu ve migration'ların tanımladığı
-- fonksiyonlar (ing_giris, ing_pin_kontrol, ing_yonetici_giris, ing_yonetici_dogrula, ing_yonetici_mi,
-- ing_profil_olustur, ing_pin_ayarla vb.) burada YOKTUR; kaynak kısıtının güncel hâli de migration'dadır.
--
-- Kapsam: yalnız `ing_` nesneleri (+ `ing-sesler` ses kovası). Aynı projedeki `odalar`, `oyun_fikirleri`
-- başka bir uygulamanındır, burada yoktur. Veri (satır) yok: profil, PIN, şifre özeti, anahtar içermez.
-- Yönetici şifresi dosyada yoktur; boş kurulumda `ing_yonetici_kur('...')` ile bir kez belirlenir.
--
-- Canlıdan 2026-12-21'de yalnız katalog sorgularıyla (salt okunur) çıkarıldı.

create extension if not exists pgcrypto with schema extensions;

-- ---------- tablolar ----------
create table public.ing_profiller (
  id text primary key,
  ad text not null,
  seviye text check (seviye in ('A1','A2','B1','B2','C1')),
  sira integer not null default 0,
  sbs_bekleme_gun integer not null default 7 check (sbs_bekleme_gun >= 0 and sbs_bekleme_gun <= 365),
  sbs_acilis timestamptz,
  sbs_tam_sinav boolean not null default false,
  gunluk_hedef integer not null default 15 check (gunluk_hedef in (5, 10, 15, 20, 30, 50)),
  pinli boolean not null default false,
  kendi_seviye boolean not null default false,
  mesleki boolean not null default true,
  silindi timestamptz,
  yarista boolean not null default true
);
comment on table public.ing_profiller is 'İngilizce Defterim profilleri (şifresiz). Seviye yalnız yönetici fonksiyonuyla değişir.';
comment on column public.ing_profiller.sbs_acilis is 'Bir sonraki SBS bu zamandan önce yapılamaz (null = hemen).';
comment on column public.ing_profiller.sbs_tam_sinav is 'true: bir sonraki SBS 40 soruluk yerleştirme sınavı olur (yönetici açar).';
comment on column public.ing_profiller.yarista is 'false ise haftalık yarışta görünmez (ör. deneme profili).';

create table public.ing_pinler (
  profil text primary key references public.ing_profiller(id) on delete cascade,
  pin text not null check (pin ~ '^[0-9]{4}$'),
  hatali integer not null default 0,
  kilit timestamptz
);

create table public.ing_anahtarlar (
  anahtar uuid primary key default gen_random_uuid(),
  profil text not null,  -- profil kimliği ya da yönetici için '*' (bu yüzden dış anahtar yok)
  bitis timestamptz not null
);
create index ing_anahtarlar_profil on public.ing_anahtarlar (profil);

create table public.ing_ayarlar (
  anahtar text primary key,
  deger text not null
);

create table public.ing_cevaplar (
  id bigint generated always as identity primary key,
  profil text not null references public.ing_profiller(id) on delete cascade,
  soru_id text not null check (length(soru_id) <= 20),   -- migration 20261215_ing_gorev_kaynak 40'a çıkarır
  konu text not null check (length(konu) <= 40),
  dogru boolean not null,
  verilen text check (length(verilen) <= 200),
  kaynak text not null,
  zaman timestamptz not null default now(),
  istemci_id uuid unique
);
-- kaynak kısıtı: migration'lar (gorev, kelime, yds) bu kısıtı silip güncel listeyle yeniden kurar
alter table public.ing_cevaplar add constraint ing_cevaplar_kaynak_check
  check (kaynak in ('pratik','bugun','okuma','dinle','konus','mesleki','tekrar'));
create index ing_cevaplar_profil_zaman on public.ing_cevaplar (profil, zaman desc);

create table public.ing_kutular (
  profil text not null references public.ing_profiller(id) on delete cascade,
  soru_id text not null check (length(soru_id) <= 20),
  konu text not null check (length(konu) <= 40),
  kutu integer not null default 1 check (kutu >= 1 and kutu <= 6),
  sonraki date not null default current_date,
  yanlis_sayisi integer not null default 0,
  dogru_sayisi integer not null default 0,
  guncelleme timestamptz not null default now(),
  primary key (profil, soru_id)
);

create table public.ing_kelimeler (
  id bigint generated always as identity primary key,
  profil text not null references public.ing_profiller(id) on delete cascade,
  en text not null check (length(en) >= 1 and length(en) <= 200),
  tr text not null check (length(tr) >= 1 and length(tr) <= 200),
  ornek text check (length(ornek) <= 300),
  kutu integer not null default 1 check (kutu >= 1 and kutu <= 6),
  sonraki date not null default current_date,
  olusturma timestamptz not null default now(),
  istemci_id uuid unique
);
create index ing_kelimeler_profil on public.ing_kelimeler (profil, sonraki);

create table public.ing_sbs (
  id bigint generated always as identity primary key,
  profil text not null references public.ing_profiller(id) on delete cascade,
  onceki_seviye text,
  seviye text not null check (seviye in ('A1','A2','B1','B2','C1')),
  dogru integer not null check (dogru >= 0 and dogru <= 100),
  toplam integer not null check (toplam >= 1 and toplam <= 100),
  detay jsonb not null default '{}'::jsonb,
  zaman timestamptz not null default now(),
  tur text not null default 'yerlestirme' check (tur in ('yerlestirme','ilerleme')),
  hedef_seviye text,
  gecti boolean
);
comment on table public.ing_sbs is 'Seviye Belirleme Sınavı sonuçları. Yalnız ing_sbs_kaydet ile eklenir; profilin seviyesini de günceller.';
create index ing_sbs_profil on public.ing_sbs (profil, zaman desc);

create table public.ing_sbs_cevaplar (
  id bigint generated always as identity primary key,
  sbs_id bigint not null references public.ing_sbs(id) on delete cascade,
  profil text not null references public.ing_profiller(id) on delete cascade,
  soru_id text not null check (length(soru_id) <= 20),
  seviye text not null,
  kat text not null check (kat in ('g','k','c')),
  konu text not null check (length(konu) <= 40),
  dogru boolean not null,
  zaman timestamptz not null default now()
);
create index ing_sbs_cevaplar_profil on public.ing_sbs_cevaplar (profil, zaman desc);

create table public.ing_ai_kullanim (
  profil text not null references public.ing_profiller(id) on delete cascade,
  gun date not null default ((now() at time zone 'Europe/Istanbul')::date),
  sayi integer not null default 0,
  primary key (profil, gun)
);

create table public.ing_toplu_anahtar (
  ozet text primary key,
  olusturma timestamptz not null default now(),
  not_ text
);
comment on table public.ing_toplu_anahtar is 'Toplu ses üretimi için tek kullanımlık anahtarların SHA-256 özeti. Politika yok: yalnız service role okur.';

-- ---------- satır düzeyinde güvenlik ----------
-- Hepsinde açık. Politikası olmayan tablolara (ing_pinler, ing_anahtarlar, ing_ayarlar, ing_ai_kullanim,
-- ing_toplu_anahtar) anon/authenticated hiç erişemez; yalnız SECURITY DEFINER fonksiyonlar ve service role dokunur.
alter table public.ing_profiller enable row level security;
alter table public.ing_pinler enable row level security;
alter table public.ing_anahtarlar enable row level security;
alter table public.ing_ayarlar enable row level security;
alter table public.ing_cevaplar enable row level security;
alter table public.ing_kutular enable row level security;
alter table public.ing_kelimeler enable row level security;
alter table public.ing_sbs enable row level security;
alter table public.ing_sbs_cevaplar enable row level security;
alter table public.ing_ai_kullanim enable row level security;
alter table public.ing_toplu_anahtar enable row level security;

-- ---------- fonksiyonlar (migration'larda olmayanlar) ----------
-- Erişim: istekle gelen `x-ing-anahtar` başlığındaki (virgülle ayrılmış) uuid'ler `ing_anahtarlar`da geçerliyse
-- o profile izin verilir; PIN'siz profiller herkese açıktır; '*' anahtarı yöneticidir.
create or replace function public.ing_izinli_profiller()
 returns text[]
 language sql stable security definer set search_path to ''
as $function$
  with h as (
    select (nullif(current_setting('request.headers', true), '')::json ->> 'x-ing-anahtar') as v
  ), a as (
    select k.profil from public.ing_anahtarlar k, h, unnest(string_to_array(coalesce(h.v, ''), ',')) t(x)
    where t.x ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
      and k.anahtar = t.x::uuid and k.bitis > now()
  )
  select coalesce(array_agg(p.id), '{}') from public.ing_profiller p
  where (p.silindi is null and (not p.pinli or p.id in (select profil from a)))
     or exists (select 1 from a where a.profil = '*')
$function$;

create or replace function public.ing_yonetici_var()
 returns boolean
 language sql stable security definer set search_path to ''
as $function$ select exists (select 1 from public.ing_ayarlar where anahtar = 'yonetici_sifre') $function$;

-- Yönetici şifresini yalnız hiç belirlenmemişse kurar (bcrypt özeti ing_ayarlar'a yazılır).
create or replace function public.ing_yonetici_kur(sifre text)
 returns boolean
 language plpgsql security definer set search_path to ''
as $function$
begin
  if exists (select 1 from public.ing_ayarlar where anahtar = 'yonetici_sifre') then
    raise exception 'Yönetici şifresi zaten belirlenmiş';
  end if;
  if length(coalesce(sifre, '')) < 6 then raise exception 'Şifre en az 6 karakter olmalı'; end if;
  insert into public.ing_ayarlar values ('yonetici_sifre', extensions.crypt(sifre, extensions.gen_salt('bf')));
  return true;
end $function$;

create or replace function public.ing_ai_izin(p_profil text, p_anahtarlar text, p_sinir integer)
 returns integer
 language plpgsql security definer set search_path to ''
as $function$
declare p public.ing_profiller; n int;
begin
  select * into p from public.ing_profiller where id = p_profil and silindi is null;
  if not found then return -1; end if;
  if p.pinli and not exists (
    select 1 from public.ing_anahtarlar k, unnest(string_to_array(coalesce(p_anahtarlar, ''), ',')) t(x)
    where t.x ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
      and k.anahtar = t.x::uuid and k.bitis > now() and k.profil in (p_profil, '*')
  ) then return -1; end if;
  insert into public.ing_ai_kullanim (profil, gun, sayi) values (p_profil, (now() at time zone 'Europe/Istanbul')::date, 1)
    on conflict (profil, gun) do update set sayi = public.ing_ai_kullanim.sayi + 1
    returning sayi into n;
  if n > p_sinir then return -2; end if;
  return n;
end $function$;

create or replace function public.ing_hedef_ayarla(p_profil text, p_hedef integer)
 returns void
 language plpgsql security definer set search_path to 'public'
as $function$
begin
  if not (p_profil = any (public.ing_izinli_profiller())) then raise exception 'PIN gerekli' using errcode = '42501'; end if;
  if p_hedef not in (5,10,15,20,30,50) then raise exception 'Geçersiz hedef'; end if;
  update ing_profiller set gunluk_hedef = p_hedef where id = p_profil;
  if not found then raise exception 'Profil yok'; end if;
end $function$;

create or replace function public.ing_seviye_sec(p_profil text, p_seviye text)
 returns text
 language plpgsql security definer set search_path to ''
as $function$
declare pr public.ing_profiller; sv text[] := array['A1','A2','B1','B2','C1'];
begin
  if not (p_profil = any (public.ing_izinli_profiller())) then raise exception 'PIN gerekli' using errcode = '42501'; end if;
  select * into pr from public.ing_profiller where id = p_profil for update;
  if not found then raise exception 'Profil yok'; end if;
  if not pr.kendi_seviye then raise exception 'Bu profilin seviyesini yönetici belirler'; end if;
  if not (p_seviye = any (sv)) then raise exception 'Geçersiz seviye'; end if;
  if pr.seviye is not null and array_position(sv, p_seviye) <> array_position(sv, pr.seviye) - 1 then
    raise exception 'Yalnız bir alt seviyeye geçilebilir';
  end if;
  update public.ing_profiller set seviye = p_seviye where id = p_profil;
  return p_seviye;
end $function$;

create or replace function public.ing_sbs_kaydet(p_profil text, p_tur text, p_seviye text, p_hedef text, p_gecti boolean, p_dogru integer, p_toplam integer, p_detay jsonb, p_cevaplar jsonb)
 returns jsonb
 language plpgsql security definer set search_path to ''
as $function$
declare pr public.ing_profiller; yeni_id bigint; yeni_seviye text;
begin
  if not (p_profil = any (public.ing_izinli_profiller())) then raise exception 'PIN gerekli' using errcode = '42501'; end if;
  select * into pr from public.ing_profiller where id = p_profil for update;
  if not found then raise exception 'Profil yok'; end if;
  if pr.sbs_acilis is not null and pr.sbs_acilis > now() then
    raise exception 'SBS henüz açılmadı (açılış: %)', pr.sbs_acilis;
  end if;
  if p_tur not in ('yerlestirme','ilerleme') then raise exception 'Geçersiz tür'; end if;
  yeni_seviye := case when p_tur = 'yerlestirme' or p_gecti then p_seviye else pr.seviye end;

  insert into public.ing_sbs (profil, onceki_seviye, seviye, dogru, toplam, detay, tur, hedef_seviye, gecti)
  values (p_profil, pr.seviye, yeni_seviye, p_dogru, p_toplam, coalesce(p_detay, '{}'::jsonb), p_tur, p_hedef, p_gecti)
  returning id into yeni_id;

  insert into public.ing_sbs_cevaplar (sbs_id, profil, soru_id, seviye, kat, konu, dogru)
  select yeni_id, p_profil, x->>'soru_id', x->>'seviye', x->>'kat', x->>'konu', (x->>'dogru')::boolean
  from jsonb_array_elements(coalesce(p_cevaplar, '[]'::jsonb)) x;

  update public.ing_profiller
     set seviye = yeni_seviye,
         sbs_acilis = now() + make_interval(days => pr.sbs_bekleme_gun),
         sbs_tam_sinav = false
   where id = p_profil;
  return jsonb_build_object('onceki', pr.seviye, 'yeni', yeni_seviye, 'sbs_id', yeni_id);
end $function$;

-- Yönetici fonksiyonları: ing_yonetici_dogrula (migration'da) başarısız olursa hata verir.
create or replace function public.ing_ilerleme_sifirla(sifre text, p_profil text)
 returns boolean
 language plpgsql security definer set search_path to ''
as $function$
begin
  if not public.ing_yonetici_dogrula(sifre) then raise exception 'Yönetici şifresi yanlış'; end if;
  delete from public.ing_cevaplar where profil = p_profil;
  delete from public.ing_kutular where profil = p_profil;
  return true;
end $function$;

create or replace function public.ing_mesleki_ayarla(sifre text, p_profil text, p_acik boolean)
 returns boolean
 language plpgsql security definer set search_path to ''
as $function$
begin
  if not public.ing_yonetici_dogrula(sifre) then raise exception 'Yönetici şifresi yanlış'; end if;
  update public.ing_profiller set mesleki = coalesce(p_acik, true) where id = p_profil;
  return found;
end $function$;

create or replace function public.ing_pin_listele(sifre text)
 returns table(profil text, pin text, kilit timestamptz)
 language plpgsql security definer set search_path to ''
as $function$
begin
  if not public.ing_yonetici_dogrula(sifre) then raise exception 'Yönetici şifresi yanlış'; end if;
  return query select p.profil, p.pin, case when p.kilit > now() then p.kilit end from public.ing_pinler p;
end $function$;

create or replace function public.ing_profil_ekle(sifre text, p_ad text, p_pin text, p_mesleki boolean)
 returns text
 language plpgsql security definer set search_path to ''
as $function$
declare yeni_id text; ad text := btrim(coalesce(p_ad, ''));
begin
  if not public.ing_yonetici_dogrula(sifre) then raise exception 'Yönetici şifresi yanlış'; end if;
  if length(ad) < 1 or length(ad) > 30 then raise exception 'Ad 1-30 karakter olmalı'; end if;
  if p_pin is not null and p_pin !~ '^[0-9]{4}$' then raise exception 'PIN 4 rakam olmalı'; end if;
  yeni_id := left(regexp_replace(lower(translate(ad, 'çğıöşüÇĞİÖŞÜI', 'cgiosucgiosui')), '[^a-z0-9]+', '', 'g'), 12);
  if yeni_id = '' then yeni_id := 'profil'; end if;
  yeni_id := yeni_id || '-' || substr(md5(random()::text), 1, 4);
  insert into public.ing_profiller (id, ad, seviye, sira, kendi_seviye, mesleki, pinli)
  values (yeni_id, ad, null, coalesce((select max(sira) from public.ing_profiller), 0) + 1, true, coalesce(p_mesleki, true), p_pin is not null);
  if p_pin is not null then insert into public.ing_pinler (profil, pin) values (yeni_id, p_pin); end if;
  return yeni_id;
end $function$;

create or replace function public.ing_profil_yonet(sifre text, p_profil text, p_islem text)
 returns boolean
 language plpgsql security definer set search_path to ''
as $function$
begin
  if not public.ing_yonetici_dogrula(sifre) then raise exception 'Yönetici şifresi yanlış'; end if;
  if not exists (select 1 from public.ing_profiller where id = p_profil) then raise exception 'Profil yok'; end if;
  if p_islem = 'kaldir' then
    update public.ing_profiller set silindi = now() where id = p_profil;
    delete from public.ing_anahtarlar where profil = p_profil;
  elsif p_islem = 'geri' then
    update public.ing_profiller set silindi = null where id = p_profil;
  elsif p_islem = 'kalici' then
    if not exists (select 1 from public.ing_profiller where id = p_profil and silindi is not null) then
      raise exception 'Önce profili kaldır, sonra tamamen sil';
    end if;
    delete from public.ing_anahtarlar where profil = p_profil;
    delete from public.ing_profiller where id = p_profil;
  else raise exception 'Bilinmeyen işlem';
  end if;
  return true;
end $function$;

create or replace function public.ing_sbs_sifirla(sifre text, p_profil text, p_tam boolean)
 returns boolean
 language plpgsql security definer set search_path to ''
as $function$
begin
  if not public.ing_yonetici_dogrula(sifre) then raise exception 'Yönetici şifresi yanlış'; end if;
  update public.ing_profiller set sbs_acilis = null, sbs_tam_sinav = coalesce(p_tam, false) where id = p_profil;
  return found;
end $function$;

create or replace function public.ing_sbs_sure_ayarla(sifre text, p_profil text, p_gun integer)
 returns timestamptz
 language plpgsql security definer set search_path to ''
as $function$
declare son timestamptz; acilis timestamptz;
begin
  if not public.ing_yonetici_dogrula(sifre) then raise exception 'Yönetici şifresi yanlış'; end if;
  if p_gun < 0 or p_gun > 365 then raise exception 'Gün 0-365 arası olmalı'; end if;
  select max(zaman) into son from public.ing_sbs where profil = p_profil;
  acilis := case when son is null then null else son + make_interval(days => p_gun) end;
  update public.ing_profiller set sbs_bekleme_gun = p_gun, sbs_acilis = acilis where id = p_profil;
  return acilis;
end $function$;

create or replace function public.ing_seviye_ayarla(sifre text, p_profil text, p_seviye text)
 returns boolean
 language plpgsql security definer set search_path to ''
as $function$
begin
  if not public.ing_yonetici_dogrula(sifre) then raise exception 'Yönetici şifresi yanlış'; end if;
  update public.ing_profiller set seviye = p_seviye where id = p_profil;
  return found;
end $function$;

-- ---------- politikalar ----------
-- ing_profiller okuma politikası migration 20261220_ing_guvenlik ile `alter policy` edilir
-- (kaldırılan profiller yalnız yöneticiye görünür); burada ilk hâli kurulur.
create policy "profiller okunur" on public.ing_profiller for select to anon, authenticated
  using (silindi is null);

create policy "cevap okunur" on public.ing_cevaplar for select to anon, authenticated
  using (profil = any ((select public.ing_izinli_profiller())::text[]));
create policy "cevap eklenir" on public.ing_cevaplar for insert to anon, authenticated
  with check (profil = any ((select public.ing_izinli_profiller())::text[]));

create policy "kutu okunur" on public.ing_kutular for select to anon, authenticated
  using (profil = any ((select public.ing_izinli_profiller())::text[]));
create policy "kutu eklenir" on public.ing_kutular for insert to anon, authenticated
  with check (profil = any ((select public.ing_izinli_profiller())::text[]));
create policy "kutu guncellenir" on public.ing_kutular for update to anon, authenticated
  using (profil = any ((select public.ing_izinli_profiller())::text[]))
  with check (profil = any ((select public.ing_izinli_profiller())::text[]));

create policy "kelime okunur" on public.ing_kelimeler for select to anon, authenticated
  using (profil = any ((select public.ing_izinli_profiller())::text[]));
create policy "kelime eklenir" on public.ing_kelimeler for insert to anon, authenticated
  with check (profil = any ((select public.ing_izinli_profiller())::text[]));
create policy "kelime guncellenir" on public.ing_kelimeler for update to anon, authenticated
  using (profil = any ((select public.ing_izinli_profiller())::text[]))
  with check (profil = any ((select public.ing_izinli_profiller())::text[]));
create policy "kelime silinir" on public.ing_kelimeler for delete to anon, authenticated
  using (profil = any ((select public.ing_izinli_profiller())::text[]));

create policy "sbs okunur" on public.ing_sbs for select to anon, authenticated
  using (profil = any ((select public.ing_izinli_profiller())::text[]));
create policy "sbs cevap okunur" on public.ing_sbs_cevaplar for select to anon, authenticated
  using (profil = any ((select public.ing_izinli_profiller())::text[]));

-- ---------- tablo yetkileri (canlıdaki durum) ----------
-- Supabase varsayılanı anon/authenticated'a her şeyi verir; önce hepsini al, sonra yalnız gerekeni ver.
-- (TRUNCATE'i migration 20261220_ing_guvenlik ayrıca kaldırır.)
revoke all on table
  public.ing_profiller, public.ing_pinler, public.ing_anahtarlar, public.ing_ayarlar, public.ing_cevaplar,
  public.ing_kutular, public.ing_kelimeler, public.ing_sbs, public.ing_sbs_cevaplar, public.ing_ai_kullanim,
  public.ing_toplu_anahtar
  from public, anon, authenticated;
grant select on public.ing_profiller, public.ing_sbs, public.ing_sbs_cevaplar to anon, authenticated;
grant select, insert on public.ing_cevaplar to anon, authenticated;
grant select, insert, update on public.ing_kutular to anon, authenticated;
grant select, insert, update, delete on public.ing_kelimeler to anon, authenticated;
-- ing_pinler, ing_anahtarlar, ing_ayarlar, ing_ai_kullanim, ing_toplu_anahtar: anon/authenticated için yetki yok.

-- ---------- fonksiyon yetkileri ----------
-- Önce PUBLIC'ten al; canlıda şunlar yalnız service_role'e açık: ing_ai_izin (edge function çağırır).
revoke all on function public.ing_ai_izin(text, text, integer) from public, anon, authenticated;
grant execute on function public.ing_ai_izin(text, text, integer) to service_role;

-- anon + authenticated'a açık olanlar (canlıdaki ACL):
revoke all on function public.ing_hedef_ayarla(text, integer) from public;
revoke all on function public.ing_ilerleme_sifirla(text, text) from public;
revoke all on function public.ing_profil_yonet(text, text, text) from public;
revoke all on function public.ing_sbs_kaydet(text, text, text, text, boolean, integer, integer, jsonb, jsonb) from public;
revoke all on function public.ing_sbs_sifirla(text, text, boolean) from public;
revoke all on function public.ing_sbs_sure_ayarla(text, text, integer) from public;
revoke all on function public.ing_seviye_ayarla(text, text, text) from public;
revoke all on function public.ing_yonetici_kur(text) from public;
revoke all on function public.ing_yonetici_var() from public;
grant execute on function public.ing_hedef_ayarla(text, integer) to anon, authenticated;
grant execute on function public.ing_ilerleme_sifirla(text, text) to anon, authenticated;
grant execute on function public.ing_profil_yonet(text, text, text) to anon, authenticated;
grant execute on function public.ing_sbs_kaydet(text, text, text, text, boolean, integer, integer, jsonb, jsonb) to anon, authenticated;
grant execute on function public.ing_sbs_sifirla(text, text, boolean) to anon, authenticated;
grant execute on function public.ing_sbs_sure_ayarla(text, text, integer) to anon, authenticated;
grant execute on function public.ing_seviye_ayarla(text, text, text) to anon, authenticated;
grant execute on function public.ing_yonetici_kur(text) to anon, authenticated;
grant execute on function public.ing_yonetici_var() to anon, authenticated;

-- Canlıda ACL'si hiç ayarlanmamış (varsayılan: PUBLIC çalıştırabilir) olanlar; burada da varsayılan bırakıldı.
-- Hepsi içeride yönetici doğrulaması ya da ing_izinli_profiller() denetimi yapar:
--   ing_izinli_profiller, ing_mesleki_ayarla, ing_pin_ayarla (migration), ing_pin_listele, ing_profil_ekle, ing_seviye_sec,
--   ing_giris (migration), ing_haftalik_yaris (migration)

-- ---------- ses kovası ----------
-- Herkese açık okuma (public = true); yazma yalnız service role / edge function ile.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('ing-sesler', 'ing-sesler', true, 2097152, array['audio/wav', 'audio/mpeg'])
on conflict (id) do nothing;
