-- Profil seçme ekranından kişinin kendine profil açabilmesi (yönetici şifresi gerekmez).
-- PIN isteğe bağlı (konursa profil PIN ile açılır), aynı ad iki kez açılamaz,
-- link herkese açık olduğu için günde en çok 5 kendi açılan profil.
alter table public.ing_profiller add column if not exists olusturma timestamptz;
alter table public.ing_profiller alter column olusturma set default now();
alter table public.ing_profiller add column if not exists kendi_acti boolean not null default false;

create or replace function public.ing_profil_olustur(p_ad text, p_pin text)
returns jsonb language plpgsql security definer set search_path to '' as $$
declare yeni_id text; v_ad text := btrim(coalesce(p_ad, '')); v_pin text := nullif(btrim(coalesce(p_pin, '')), ''); son timestamptz := now() + interval '30 days'; an uuid;
begin
  if length(v_ad) < 1 or length(v_ad) > 30 then raise exception 'Ad 1-30 karakter olmalı'; end if;
  if v_pin is not null and v_pin !~ '^[0-9]{4}$' then raise exception 'PIN 4 rakam olmalı'; end if;
  perform pg_advisory_xact_lock(hashtext('ing_profil_olustur'));
  if exists (select 1 from public.ing_profiller where silindi is null and lower(ad) = lower(v_ad)) then
    raise exception 'Bu adla bir profil zaten var, başka bir ad seç'; end if;
  if (select count(*) from public.ing_profiller where kendi_acti and olusturma > now() - interval '1 day') >= 5 then
    raise exception 'Bugün çok profil açıldı, yarın tekrar dene ya da yöneticiye sor'; end if;
  yeni_id := left(regexp_replace(lower(translate(v_ad, 'çğıöşüÇĞİÖŞÜI', 'cgiosucgiosui')), '[^a-z0-9]+', '', 'g'), 12);
  if yeni_id = '' then yeni_id := 'profil'; end if;
  yeni_id := yeni_id || '-' || substr(md5(random()::text), 1, 4);
  insert into public.ing_profiller (id, ad, seviye, sira, kendi_seviye, mesleki, pinli, kendi_acti)
  values (yeni_id, v_ad, null, coalesce((select max(sira) from public.ing_profiller), 0) + 1, true, true, v_pin is not null, true);
  if v_pin is null then return jsonb_build_object('id', yeni_id); end if;
  insert into public.ing_pinler (profil, pin) values (yeni_id, v_pin);
  delete from public.ing_anahtarlar where bitis < now();
  insert into public.ing_anahtarlar (profil, bitis) values (yeni_id, son) returning anahtar into an;
  return jsonb_build_object('id', yeni_id, 'anahtar', an, 'bitis', son);
end $$;
revoke all on function public.ing_profil_olustur(text, text) from public;
grant execute on function public.ing_profil_olustur(text, text) to anon, authenticated;
