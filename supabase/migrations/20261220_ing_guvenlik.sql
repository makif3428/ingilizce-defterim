-- Giriş denemeleri, yönetici oturumu ve tablo izinleri.
-- 1) Yönetici şifresini yalnız ing_yonetici_giris kontrol eder: yanlışta exception atmaz (sayaç geri alınmasın), jsonb döner.
--    Diğer yönetici fonksiyonları ing_yonetici_dogrula üzerinden isteğin başlığındaki geçerli '*' anahtarına bakar; gelen şifre yok sayılır.
-- 2) PIN ve yönetici girişinde 5 yanlışta kademeli kilit: 5 dk, 30 dk, sonra hep 2 saat.
--    Kademe doğru girişte ya da son yanlıştan 24 saat sonra sıfırlanır.
-- 3) Kaldırılan profilleri yalnız yönetici oturumu görür.
-- 4) anon ve authenticated rollerinin TRUNCATE izni kalkar (yeni tablolarda da).

set local lock_timeout = '5s';

-- ---------- ortak: kilit süresi ----------
create or replace function public.ing_kilit_suresi(p_kademe int)
 returns interval
 language sql immutable set search_path to ''
as $function$
  select case when p_kademe <= 1 then interval '5 minutes' when p_kademe = 2 then interval '30 minutes' else interval '2 hours' end
$function$;
revoke all on function public.ing_kilit_suresi(int) from public, anon, authenticated;

-- ---------- PIN ----------
alter table public.ing_pinler add column if not exists kademe int not null default 0;
alter table public.ing_pinler add column if not exists son_hata timestamptz;

-- PIN'i kontrol eden tek yer. Döner: {tamam:true} | {tamam:false, pinsiz:true} | {tamam:false, kilit} | {tamam:false, kalan}
create or replace function public.ing_pin_kontrol(p_profil text, p_pin text)
 returns jsonb
 language plpgsql security definer set search_path to ''
as $function$
declare r public.ing_pinler; v_hatali int; v_kademe int; v_kilit timestamptz;
begin
  select * into r from public.ing_pinler where profil = p_profil for update;
  if not found then return jsonb_build_object('tamam', false, 'pinsiz', true); end if;
  if r.kilit is not null and r.kilit > now() then return jsonb_build_object('tamam', false, 'kilit', r.kilit); end if;
  if r.pin is not distinct from p_pin then
    update public.ing_pinler set hatali = 0, kilit = null, kademe = 0, son_hata = null where profil = p_profil;
    return jsonb_build_object('tamam', true);
  end if;
  v_hatali := r.hatali; v_kademe := r.kademe;
  if r.son_hata is null or r.son_hata < now() - interval '24 hours' then v_hatali := 0; v_kademe := 0; end if;
  v_hatali := v_hatali + 1;
  if v_hatali >= 5 then
    v_kademe := least(v_kademe + 1, 3);
    v_kilit := now() + public.ing_kilit_suresi(v_kademe);
    update public.ing_pinler set hatali = 0, kademe = v_kademe, kilit = v_kilit, son_hata = now() where profil = p_profil;
    return jsonb_build_object('tamam', false, 'kilit', v_kilit);
  end if;
  update public.ing_pinler set hatali = v_hatali, kademe = v_kademe, kilit = null, son_hata = now() where profil = p_profil;
  return jsonb_build_object('tamam', false, 'kalan', 5 - v_hatali);
end $function$;
revoke all on function public.ing_pin_kontrol(text, text) from public, anon, authenticated;

create or replace function public.ing_giris(p_profil text, p_pin text)
 returns jsonb
 language plpgsql security definer set search_path to ''
as $function$
declare k jsonb; yeni uuid; son timestamptz := now() + interval '30 days';
begin
  k := public.ing_pin_kontrol(p_profil, p_pin);
  if not (k ->> 'tamam')::boolean then return k; end if;
  delete from public.ing_anahtarlar where bitis < now();
  insert into public.ing_anahtarlar (profil, bitis) values (p_profil, son) returning anahtar into yeni;
  return jsonb_build_object('tamam', true, 'anahtar', yeni, 'bitis', son);
end $function$;

create or replace function public.ing_pin_degistir(p_profil text, p_eski text, p_yeni text)
 returns jsonb
 language plpgsql security definer set search_path to ''
as $function$
declare k jsonb; yeni uuid; son timestamptz := now() + interval '30 days';
begin
  if not exists (select 1 from public.ing_profiller where id = p_profil and silindi is null) then raise exception 'Profil yok'; end if;
  if p_yeni is null or p_yeni !~ '^[0-9]{4}$' then raise exception 'PIN 4 rakam olmalı'; end if;
  k := public.ing_pin_kontrol(p_profil, p_eski);
  if k ? 'pinsiz' then
    insert into public.ing_pinler (profil, pin) values (p_profil, p_yeni);
    update public.ing_profiller set pinli = true where id = p_profil;
  elsif not (k ->> 'tamam')::boolean then
    return k;
  else
    update public.ing_pinler set pin = p_yeni where profil = p_profil;
  end if;
  delete from public.ing_anahtarlar where profil = p_profil;
  insert into public.ing_anahtarlar (profil, bitis) values (p_profil, son) returning anahtar into yeni;
  return jsonb_build_object('tamam', true, 'anahtar', yeni, 'bitis', son);
end $function$;

create or replace function public.ing_profil_kaldir(p_profil text, p_pin text)
 returns jsonb
 language plpgsql security definer set search_path to ''
as $function$
declare k jsonb;
begin
  if not exists (select 1 from public.ing_profiller where id = p_profil and silindi is null) then raise exception 'Profil yok'; end if;
  k := public.ing_pin_kontrol(p_profil, p_pin);
  if not (k ? 'pinsiz') and not (k ->> 'tamam')::boolean then return k; end if;
  update public.ing_profiller set silindi = now() where id = p_profil;
  delete from public.ing_anahtarlar where profil = p_profil;
  return jsonb_build_object('tamam', true);
end $function$;

-- ---------- yönetici ----------
create table if not exists public.ing_yonetici_kilit (
  id boolean primary key default true check (id),
  hatali int not null default 0,
  kademe int not null default 0,
  kilit timestamptz,
  son_hata timestamptz
);
alter table public.ing_yonetici_kilit enable row level security;
revoke all on table public.ing_yonetici_kilit from public, anon, authenticated;
insert into public.ing_yonetici_kilit (id) values (true) on conflict do nothing;

-- İstekte geçerli yönetici ('*') anahtarı var mı?
create or replace function public.ing_yonetici_mi()
 returns boolean
 language sql stable security definer set search_path to ''
as $function$
  select exists (
    select 1
    from unnest(string_to_array(coalesce(nullif(current_setting('request.headers', true), '')::json ->> 'x-ing-anahtar', ''), ',')) t(x)
    join public.ing_anahtarlar k on k.anahtar::text = t.x
    where k.profil = '*' and k.bitis > now()
  )
$function$;
revoke all on function public.ing_yonetici_mi() from public;
grant execute on function public.ing_yonetici_mi() to anon, authenticated;

-- Parametre yalnız eski imza bozulmasın diye duruyor; şifreye bakılmaz.
create or replace function public.ing_yonetici_dogrula(sifre text)
 returns boolean
 language sql stable security definer set search_path to ''
as $function$ select public.ing_yonetici_mi() $function$;

-- Şifreyi kontrol eden tek yer. Döner: {tamam:true, anahtar, bitis} | {tamam:false, kilit} | {tamam:false, kalan}
drop function if exists public.ing_yonetici_giris(text);
create function public.ing_yonetici_giris(sifre text)
 returns jsonb
 language plpgsql security definer set search_path to ''
as $function$
declare r public.ing_yonetici_kilit; v_hatali int; v_kademe int; v_kilit timestamptz; yeni uuid; son timestamptz := now() + interval '12 hours';
begin
  select * into strict r from public.ing_yonetici_kilit where id for update;
  if r.kilit is not null and r.kilit > now() then return jsonb_build_object('tamam', false, 'kilit', r.kilit); end if;
  if coalesce((select a.deger = extensions.crypt(ing_yonetici_giris.sifre, a.deger) from public.ing_ayarlar a where a.anahtar = 'yonetici_sifre'), false) then
    update public.ing_yonetici_kilit set hatali = 0, kademe = 0, kilit = null, son_hata = null where id;
    delete from public.ing_anahtarlar where bitis < now();
    insert into public.ing_anahtarlar (profil, bitis) values ('*', son) returning anahtar into yeni;
    return jsonb_build_object('tamam', true, 'anahtar', yeni, 'bitis', son);
  end if;
  v_hatali := r.hatali; v_kademe := r.kademe;
  if r.son_hata is null or r.son_hata < now() - interval '24 hours' then v_hatali := 0; v_kademe := 0; end if;
  v_hatali := v_hatali + 1;
  if v_hatali >= 5 then
    v_kademe := least(v_kademe + 1, 3);
    v_kilit := now() + public.ing_kilit_suresi(v_kademe);
    update public.ing_yonetici_kilit set hatali = 0, kademe = v_kademe, kilit = v_kilit, son_hata = now() where id;
    return jsonb_build_object('tamam', false, 'kilit', v_kilit);
  end if;
  update public.ing_yonetici_kilit set hatali = v_hatali, kademe = v_kademe, kilit = null, son_hata = now() where id;
  return jsonb_build_object('tamam', false, 'kalan', 5 - v_hatali);
end $function$;
revoke all on function public.ing_yonetici_giris(text) from public;
grant execute on function public.ing_yonetici_giris(text) to anon, authenticated;

-- Panelden PIN koymak / "Kilidi aç": kademe de sıfırlanır
create or replace function public.ing_pin_ayarla(sifre text, p_profil text, p_pin text)
 returns boolean
 language plpgsql security definer set search_path to ''
as $function$
begin
  if not public.ing_yonetici_dogrula(sifre) then raise exception 'Yönetici şifresi yanlış'; end if;
  if not exists (select 1 from public.ing_profiller where id = p_profil) then raise exception 'Profil yok'; end if;
  if p_pin is null then
    delete from public.ing_pinler where profil = p_profil;
    update public.ing_profiller set pinli = false where id = p_profil;
  else
    if p_pin !~ '^[0-9]{4}$' then raise exception 'PIN 4 rakam olmalı'; end if;
    insert into public.ing_pinler (profil, pin) values (p_profil, p_pin)
      on conflict (profil) do update set pin = excluded.pin, hatali = 0, kilit = null, kademe = 0, son_hata = null;
    update public.ing_profiller set pinli = true where id = p_profil;
  end if;
  delete from public.ing_anahtarlar where profil = p_profil;
  return true;
end $function$;

-- ---------- kaldırılan profiller ----------
alter policy "profiller okunur" on public.ing_profiller
  using (silindi is null or (select public.ing_yonetici_mi()));

-- ---------- TRUNCATE ----------
revoke truncate on all tables in schema public from anon, authenticated;
alter default privileges for role postgres in schema public revoke truncate on tables from anon, authenticated;
