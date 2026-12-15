-- #36: Cevap geçmişi özeti. İstemci son 1000 cevabı ham alır; daha eski her şey tek özete katlanır.
-- Dönen: { son: [{soru_id,konu,dogru,kaynak,zaman}] (yeniden eskiye),
--          eski: { toplam, dogru, gunler, sorular, konular } }  ('gorev-sonuc' kayıtları dahil değil)
--  asıl cevap = kaynak <> 'tekrar'; toplam/dogru/gunler/konular yalnız asıl cevaplar.
--  gunler:  { 'YYYY-MM-DD' (p_tz'ye göre): asıl cevap sayısı }
--  sorular: { soru_id: [son asıl cevabın dogru'su ya da null, [doğru cevap verilmiş kaynaklar]] } (tüm eski satırlar)
--  konular: { konu: { toplam, dogru, son: [en yeni 10 asıl dogru, yeniden eskiye] } }
-- SECURITY INVOKER: ing_cevaplar RLS'i ('cevap okunur', x-ing-anahtar) olduğu gibi geçerli.
create or replace function public.ing_cevap_gecmisi(p_profil text, p_tz text default 'Europe/Istanbul', p_son int default 1000)
 returns json
 language sql stable security invoker set search_path to ''
as $function$
  with t as (
    select c.soru_id, c.konu, c.dogru, c.kaynak, c.zaman,
           row_number() over (order by c.zaman desc, c.id desc) as rn
    from public.ing_cevaplar c
    where c.profil = p_profil and c.kaynak <> 'gorev-sonuc'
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
