-- YDS hazırlık bölümü (#/yds).
-- 1) ing_cevaplar.kaynak'a 'yds' (pratik / tek bölüm / deneme cevapları) ve 'yds-sonuc' (deneme sonucu kaydı) eklenir.
--    'yds-sonuc': soru_id 'yds:<deneme kümesi>', dogru = puan >= 50, konu 'yds_deneme',
--    verilen = 'puan|doğru|yanlış|boş|süre_sn|eksili(0/1)' (örn. '87.5|70|8|2|5400|0').
-- 2) ing_profiller.yds: bölümün görünürlüğü. null = otomatik (B1 ve üstü görür), 'acik', 'kapali'.
--    ing_yds_ayarla: yönetici panelinden ayarlanır (ing_mesleki_ayarla kalıbı).
-- 3) YDS cevapları haftalık yarışa ve cevap geçmişi özetine (ing_cevap_gecmisi) girmez;
--    istemci deneme sonuçlarını kaynak = 'yds-sonuc' satırlarından kendisi okur.
-- Uygulanmadan da site çalışır: 'yds' cevapları reddedilip cihazda ayrı listede kalır, deneme geçmişi cihazda tutulur,
-- yönetici ayarı hata verir (görünürlük otomatik kalır).

alter table public.ing_cevaplar drop constraint ing_cevaplar_kaynak_check;
alter table public.ing_cevaplar add constraint ing_cevaplar_kaynak_check
  check (kaynak = any (array['pratik','bugun','okuma','dinle','konus','mesleki','tekrar','gorev','gorev-sonuc','kelime','yds','yds-sonuc']));

alter table public.ing_profiller add column if not exists yds text;
alter table public.ing_profiller drop constraint if exists ing_profiller_yds_check;
alter table public.ing_profiller add constraint ing_profiller_yds_check check (yds is null or yds in ('acik','kapali'));

create or replace function public.ing_yds_ayarla(sifre text, p_profil text, p_deger text)
 returns boolean
 language plpgsql security definer set search_path to ''
as $function$
begin
  if not public.ing_yonetici_dogrula(sifre) then raise exception 'Yönetici şifresi yanlış'; end if;
  if p_deger is not null and p_deger not in ('otomatik','acik','kapali') then raise exception 'Geçersiz değer'; end if;
  update public.ing_profiller set yds = nullif(p_deger, 'otomatik') where id = p_profil;
  return found;
end $function$;
revoke all on function public.ing_yds_ayarla(text, text, text) from public;
grant execute on function public.ing_yds_ayarla(text, text, text) to anon, authenticated;

-- Haftalık yarış: YDS cevapları ve sonuç kayıtları sayılmaz
create or replace function public.ing_haftalik_yaris(p_bas timestamp with time zone)
 returns table(profil text, cozulen integer, dogru integer)
 language sql stable security definer set search_path to ''
as $function$
  select c.profil, count(*)::int, count(*) filter (where c.dogru)::int
  from public.ing_cevaplar c join public.ing_profiller p on p.id = c.profil and p.silindi is null and p.yarista
  where c.zaman >= p_bas and c.kaynak not in ('tekrar', 'gorev-sonuc', 'yds', 'yds-sonuc') group by c.profil
$function$;

-- Cevap geçmişi özeti: YDS kayıtları dışarıda (son 1000 cevabı ve eski özeti şişirmesin)
create or replace function public.ing_cevap_gecmisi(p_profil text, p_tz text default 'Europe/Istanbul', p_son int default 1000)
 returns json
 language sql stable security invoker set search_path to ''
as $function$
  with t as (
    select c.soru_id, c.konu, c.dogru, c.kaynak, c.zaman,
           row_number() over (order by c.zaman desc, c.id desc) as rn
    from public.ing_cevaplar c
    where c.profil = p_profil and c.kaynak not in ('gorev-sonuc', 'yds', 'yds-sonuc')
  ),
  s as (select least(greatest(p_son, 1), 2000) as n),
  eski as (select t.* from t, s where t.rn > s.n),
  asil as (select * from eski where kaynak <> 'tekrar')
  select json_build_object(
    'son', coalesce((select json_agg(json_build_object('soru_id', t.soru_id, 'konu', t.konu, 'dogru', t.dogru,
                                                        'kaynak', t.kaynak, 'zaman', t.zaman) order by t.rn)
                     from t, s where t.rn <= s.n), '[]'::json),
    'eski', json_build_object(
      'toplam', (select count(*) from asil),
      'dogru', (select count(*) from asil where dogru),
      'gunler', coalesce((select json_object_agg(g, n)
                          from (select to_char((zaman at time zone p_tz)::date, 'YYYY-MM-DD') as g, count(*) as n
                                from asil group by 1) x), '{}'::json),
      'sorular', coalesce((select json_object_agg(soru_id, json_build_array(son_dogru, kaynaklar))
                           from (select soru_id,
                                        (array_agg(dogru order by rn) filter (where kaynak <> 'tekrar'))[1] as son_dogru,
                                        coalesce(array_agg(distinct kaynak) filter (where dogru), '{}'::text[]) as kaynaklar
                                 from eski group by soru_id) x), '{}'::json),
      'konular', coalesce((select json_object_agg(konu, json_build_object('toplam', toplam, 'dogru', dogru, 'son', to_json(son)))
                           from (select konu, count(*) as toplam, count(*) filter (where dogru) as dogru,
                                        (array_agg(dogru order by rn))[1:10] as son
                                 from asil group by konu) x), '{}'::json)
    )
  );
$function$;
grant execute on function public.ing_cevap_gecmisi(text, text, int) to anon, authenticated;
