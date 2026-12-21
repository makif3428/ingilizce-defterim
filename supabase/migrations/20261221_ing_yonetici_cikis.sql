-- Yönetici çıkışı: istekteki yönetici ('*') anahtarını sunucuda da siler.
-- Başlıktaki x-ing-anahtar virgüllü liste olabilir (profil anahtarları da gelir); yalnız '*' olan anahtar silinir, başka oturumlara dokunulmaz.
-- Geçerli yönetici anahtarı yoksa sessizce false döner (exception yok): istemci çıkışı beklemez.

set local lock_timeout = '5s';

create or replace function public.ing_yonetici_cikis()
 returns boolean
 language plpgsql security definer set search_path to ''
as $function$
declare v_say int;
begin
  delete from public.ing_anahtarlar k
  where k.profil = '*'
    and k.anahtar::text = any (string_to_array(coalesce(nullif(current_setting('request.headers', true), '')::json ->> 'x-ing-anahtar', ''), ','));
  get diagnostics v_say = row_count;
  return v_say > 0;
end $function$;
revoke all on function public.ing_yonetici_cikis() from public;
grant execute on function public.ing_yonetici_cikis() to anon, authenticated;
