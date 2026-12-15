-- #37: Kelime tekrarındaki her cevap ing_cevaplar'a kaynak 'kelime' ile yazılır
-- (soru_id 'kelime:<kelime>', konu 'kelime'). Günlük hedefe, seriye ve haftalık yarışa sayılır;
-- ing_haftalik_yaris zaten yalnız 'tekrar' ve 'gorev-sonuc' kaynaklarını dışarıda bırakıyor, değişmez.
-- Bu migration, #37'deki app.js canlıya çıkmadan ÖNCE uygulanmalı: yoksa 'kelime' kaynaklı
-- cevaplar kısıta takılır ve kuyruktan reddedilenler listesine düşer.
alter table public.ing_cevaplar drop constraint ing_cevaplar_kaynak_check;
alter table public.ing_cevaplar add constraint ing_cevaplar_kaynak_check
  check (kaynak = any (array['pratik','bugun','okuma','dinle','konus','mesleki','tekrar','gorev','gorev-sonuc','kelime']));
