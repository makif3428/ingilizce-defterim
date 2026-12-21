-- Tekrar kutusunda soru kimliği sınırı 20'den 40'a çıkar (ing_cevaplar'daki sınırla aynı).
-- 20 karakterden uzun kimlikli görev sorularının kutusu kaydedilmiyor, soru tekrara düşmüyordu.
-- Var olan satırlar değişmez; yeni sınır daha geniş olduğu için hepsi kurala uyar.

set local lock_timeout = '5s';

alter table public.ing_kutular drop constraint ing_kutular_soru_id_check;
alter table public.ing_kutular add constraint ing_kutular_soru_id_check check (length(soru_id) <= 40);
