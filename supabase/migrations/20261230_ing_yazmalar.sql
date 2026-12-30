-- Yazma ve mülakat metinlerinin yedeği (#4, hakem raporu 2026-12-30).
-- Profil ve görev başına bir satır. YALNIZ PIN'Lİ profil yedeklenir (Akif, 2026-12-30): erişim
-- `ing_izinli_profiller()` VE `ing_profiller.pinli`. PIN'siz profil için okuma ve yazma kapalıdır (yönetici
-- anahtarıyla da). PIN sonradan kaldırılırsa satırlar durur ama kimse okuyamaz; PIN yeniden konunca açılır.
-- ÖNCE 20261230_ing_pinsiz_koruma uygulanmalı: yoksa PIN'siz profile herkes PIN koyup yazıları okuyabilir
-- (aşağıdaki denetim bunu engeller).
-- Silme yetkisi yok; satırlar yalnız profil tamamen silinince (cascade) gider.
-- Cevap tablosuna yazılmaz: günlük hedefe, seriye ve yarışa sayılmaz.
--
-- İki cihaz: yazma yalnız `ing_yazma_kaydet` ile, sürüm numarası tutarsa yapılır. Tutmazsa hiçbir şey
-- yazılmaz, sunucudaki satır geri döner; istemci (yazma.js) iki metni de saklayacak biçimde birleştirip
-- yeniden gönderir (öteki metin `kopyalar` listesine girer).
--
-- Yeni tablo ve fonksiyon; eski site sürümü bunlardan habersizdir. Uygulanmadan yeni sürüm yayınlanırsa
-- metinler cihazda kalır ve sonra gider. Yeniden çalıştırılabilir.
--
-- GERİ ALMA (sunucudaki yedekler SİLİNİR; cihazlardaki metinlere dokunmaz):
--   drop function if exists public.ing_yazma_kaydet(text, text, jsonb, integer);
--   drop table if exists public.ing_yazmalar;

set local lock_timeout = '5s';

do $$
begin
  if position('ing_yonetici_mi' in pg_get_functiondef('public.ing_pin_degistir(text,text,text)'::regprocedure)) = 0 then
    raise exception 'Önce 20261230_ing_pinsiz_koruma uygulanmalı';
  end if;
end $$;

create table if not exists public.ing_yazmalar (
  profil text not null references public.ing_profiller(id) on delete cascade,
  gorev_id text not null check (length(gorev_id) between 1 and 40),
  metin text not null default '' check (length(metin) <= 10000),
  bitti boolean not null default false,
  isaret jsonb not null default '[]'::jsonb check (jsonb_typeof(isaret) = 'array' and octet_length(isaret::text) <= 500),
  bitti_metin text check (length(bitti_metin) <= 10000),
  kopyalar jsonb not null default '[]'::jsonb check (jsonb_typeof(kopyalar) = 'array' and octet_length(kopyalar::text) <= 300000),
  surum integer not null default 1,
  guncelleme timestamptz not null default now(),
  primary key (profil, gorev_id)
);
alter table public.ing_yazmalar enable row level security;

revoke all on table public.ing_yazmalar from public, anon, authenticated;
grant select, insert, update on public.ing_yazmalar to anon, authenticated;

drop policy if exists "yazma okunur" on public.ing_yazmalar;
create policy "yazma okunur" on public.ing_yazmalar for select to anon, authenticated
  using (profil = any ((select public.ing_izinli_profiller())::text[])
    and exists (select 1 from public.ing_profiller p where p.id = ing_yazmalar.profil and p.pinli));
drop policy if exists "yazma eklenir" on public.ing_yazmalar;
create policy "yazma eklenir" on public.ing_yazmalar for insert to anon, authenticated
  with check (profil = any ((select public.ing_izinli_profiller())::text[])
    and exists (select 1 from public.ing_profiller p where p.id = ing_yazmalar.profil and p.pinli));
drop policy if exists "yazma guncellenir" on public.ing_yazmalar;
create policy "yazma guncellenir" on public.ing_yazmalar for update to anon, authenticated
  using (profil = any ((select public.ing_izinli_profiller())::text[])
    and exists (select 1 from public.ing_profiller p where p.id = ing_yazmalar.profil and p.pinli))
  with check (profil = any ((select public.ing_izinli_profiller())::text[])
    and exists (select 1 from public.ing_profiller p where p.id = ing_yazmalar.profil and p.pinli));

-- p_taban: istemcinin en son gördüğü sürüm (hiç görmediyse 0).
-- Döner: {tamam:true, surum} | {tamam:false, satir:{metin,bitti,isaret,bitti_metin,kopyalar,surum}}
create or replace function public.ing_yazma_kaydet(p_profil text, p_gorev text, p_kayit jsonb, p_taban integer)
 returns jsonb
 language plpgsql security invoker set search_path to ''
as $function$
declare v_surum int;
begin
  if not coalesce(p_profil = any (public.ing_izinli_profiller()), false) then
    raise exception 'PIN gerekli' using errcode = '42501';
  end if;
  if not exists (select 1 from public.ing_profiller where id = p_profil and pinli) then
    raise exception 'Yazılar yalnız PIN''li profilde yedeklenir' using errcode = '42501';
  end if;

  update public.ing_yazmalar y set
      metin = coalesce(p_kayit ->> 'metin', ''),
      bitti = coalesce((p_kayit ->> 'bitti')::boolean, false),
      isaret = coalesce(p_kayit -> 'isaret', '[]'::jsonb),
      bitti_metin = p_kayit ->> 'bittiMetin',
      kopyalar = coalesce(p_kayit -> 'kopyalar', '[]'::jsonb),
      surum = y.surum + 1,
      guncelleme = now()
    where y.profil = p_profil and y.gorev_id = p_gorev and y.surum = p_taban
    returning y.surum into v_surum;
  if v_surum is not null then return jsonb_build_object('tamam', true, 'surum', v_surum); end if;

  insert into public.ing_yazmalar (profil, gorev_id, metin, bitti, isaret, bitti_metin, kopyalar)
  values (p_profil, p_gorev, coalesce(p_kayit ->> 'metin', ''), coalesce((p_kayit ->> 'bitti')::boolean, false),
          coalesce(p_kayit -> 'isaret', '[]'::jsonb), p_kayit ->> 'bittiMetin', coalesce(p_kayit -> 'kopyalar', '[]'::jsonb))
  on conflict (profil, gorev_id) do nothing
  returning surum into v_surum;
  if v_surum is not null then return jsonb_build_object('tamam', true, 'surum', v_surum); end if;

  return jsonb_build_object('tamam', false, 'satir', (
    select to_jsonb(y) - 'profil' - 'gorev_id' - 'guncelleme'
    from public.ing_yazmalar y where y.profil = p_profil and y.gorev_id = p_gorev));
end $function$;
revoke all on function public.ing_yazma_kaydet(text, text, jsonb, integer) from public;
grant execute on function public.ing_yazma_kaydet(text, text, jsonb, integer) to anon, authenticated;
