-- PIN'siz profili koruma (hakem raporu 2026-12-30).
-- Önce: PIN'siz profile herkes PIN koyabiliyor (ing_pin_degistir) ve onu kaldırabiliyordu (ing_profil_kaldir).
-- Sonra: PIN'siz profilde bu iki işlem yalnız geçerli yönetici ('*') anahtarıyla yapılır.
-- PIN'li profilin sahibi kendi PIN'iyle eskisi gibi devam eder; profil açarken PIN koymak (ing_profil_olustur) değişmez.
-- Yönetici panelinde PIN koyma/kaldırma zaten var (ing_pin_ayarla), profil kaldırma da var (ing_profil_yonet).
-- Eski site sürümü: ret, `error.message` olarak ekranda görünür (PIN kartı ve "Profili kaldır").
-- Yeniden çalıştırılabilir (yalnız `create or replace`).
--
-- GERİ ALMA (iki fonksiyonun 20261220_ing_guvenlik'teki hâli):
--   create or replace function public.ing_pin_degistir(p_profil text, p_eski text, p_yeni text)
--    returns jsonb language plpgsql security definer set search_path to '' as $f$
--   declare k jsonb; yeni uuid; son timestamptz := now() + interval '30 days';
--   begin
--     if not exists (select 1 from public.ing_profiller where id = p_profil and silindi is null) then raise exception 'Profil yok'; end if;
--     if p_yeni is null or p_yeni !~ '^[0-9]{4}$' then raise exception 'PIN 4 rakam olmalı'; end if;
--     k := public.ing_pin_kontrol(p_profil, p_eski);
--     if k ? 'pinsiz' then
--       insert into public.ing_pinler (profil, pin) values (p_profil, p_yeni);
--       update public.ing_profiller set pinli = true where id = p_profil;
--     elsif not (k ->> 'tamam')::boolean then
--       return k;
--     else
--       update public.ing_pinler set pin = p_yeni where profil = p_profil;
--     end if;
--     delete from public.ing_anahtarlar where profil = p_profil;
--     insert into public.ing_anahtarlar (profil, bitis) values (p_profil, son) returning anahtar into yeni;
--     return jsonb_build_object('tamam', true, 'anahtar', yeni, 'bitis', son);
--   end $f$;
--   create or replace function public.ing_profil_kaldir(p_profil text, p_pin text)
--    returns jsonb language plpgsql security definer set search_path to '' as $f$
--   declare k jsonb;
--   begin
--     if not exists (select 1 from public.ing_profiller where id = p_profil and silindi is null) then raise exception 'Profil yok'; end if;
--     k := public.ing_pin_kontrol(p_profil, p_pin);
--     if not (k ? 'pinsiz') and not (k ->> 'tamam')::boolean then return k; end if;
--     update public.ing_profiller set silindi = now() where id = p_profil;
--     delete from public.ing_anahtarlar where profil = p_profil;
--     return jsonb_build_object('tamam', true);
--   end $f$;

set local lock_timeout = '5s';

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
    if not public.ing_yonetici_mi() then
      raise exception 'PIN''siz profile PIN''i yalnız yönetici koyabilir. Yöneticiye sor.';
    end if;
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
  if k ? 'pinsiz' then
    if not public.ing_yonetici_mi() then
      raise exception 'PIN''siz profili yalnız yönetici kaldırabilir. Yöneticiye sor.';
    end if;
  elsif not (k ->> 'tamam')::boolean then
    return k;
  end if;
  update public.ing_profiller set silindi = now() where id = p_profil;
  delete from public.ing_anahtarlar where profil = p_profil;
  return jsonb_build_object('tamam', true);
end $function$;
