-- #15: Görev kitabı cevapları profile bağlanıyor.
-- 'gorev': görev testindeki ilk tur cevapları; 'gorev-sonuc': görev testinin sonucu
-- (soru_id 'gorev:<görev id>', dogru = geçti mi, verilen = 'doğru/toplam').
alter table public.ing_cevaplar drop constraint ing_cevaplar_kaynak_check;
alter table public.ing_cevaplar add constraint ing_cevaplar_kaynak_check
  check (kaynak = any (array['pratik','bugun','okuma','dinle','konus','mesleki','tekrar','gorev','gorev-sonuc']));
-- 'gorev:' + en uzun görev kimliği 20 karakteri aşıyor
alter table public.ing_cevaplar drop constraint ing_cevaplar_soru_id_check;
alter table public.ing_cevaplar add constraint ing_cevaplar_soru_id_check check (length(soru_id) <= 40);

-- Haftalık yarış: görev sonucu kaydı soru cevabı değildir, sayılmaz
create or replace function public.ing_haftalik_yaris(p_bas timestamp with time zone)
 returns table(profil text, cozulen integer, dogru integer)
 language sql stable security definer set search_path to ''
as $function$
  select c.profil, count(*)::int, count(*) filter (where c.dogru)::int
  from public.ing_cevaplar c join public.ing_profiller p on p.id = c.profil and p.silindi is null and p.yarista
  where c.zaman >= p_bas and c.kaynak not in ('tekrar', 'gorev-sonuc') group by c.profil
$function$;
