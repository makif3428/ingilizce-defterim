// Yönetici paneli: SBS sınav istatistikleri (#/yonetici/<profil>/sbs).
// Yönetici paneli bilerek Türkçedir, bu yüzden metinler t() ile sarılmaz.
// Veri: ing_sbs (sınav başına bir satır) ve ing_sbs_cevaplar (soru başına doğru/yanlış; seçilen şık kaydedilmez).
export function sbsIstatistikKur({ h, sb, hepsiniCek, satirCubuk, konuAdi, SBS_SORULAR, BECERILER, SEVIYELER, SBS_GECME }) {
  const SORU = Object.fromEntries(SBS_SORULAR.map(q => [q.id, q]));
  const tarih = z => new Date(z).toLocaleString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const oran = l => l.length ? l.filter(c => c.dogru).length / l.length : 0;
  const yuzde = o => `%${Math.round(o * 100)}`;
  const sayi = l => `${l.filter(c => c.dogru).length}/${l.length}`;
  const grupla = (l, anahtar) => {
    const m = new Map();
    for (const c of l) { const k = anahtar(c); if (!m.has(k)) m.set(k, []); m.get(k).push(c); }
    return m;
  };
  const turAdi = s => s.tur === 'yerlestirme' ? 'Tam sınav' : `${s.hedef_seviye || '?'} sınavı`;
  const sonucAdi = s => s.tur === 'yerlestirme' ? `seviye ${s.seviye}` : s.gecti ? `geçti, ${s.seviye}` : `geçemedi, ${s.seviye} kaldı`;
  const sinavOrani = s => s.toplam ? s.dogru / s.toplam : 0;

  // Panel kartındaki tek satırlık özet (sinavlar: yeniden eskiye)
  function ozet(sinavlar) {
    if (!sinavlar.length) return 'Henüz SBS\'ye girmedi.';
    const s = sinavlar[0];
    return `${sinavlar.length} sınav · Son: ${tarih(s.zaman)}, ${s.dogru}/${s.toplam} (${yuzde(sinavOrani(s))}), ${sonucAdi(s)}`;
  }

  // Bütün profillerin sınavları tek istekte: profil -> sınavlar
  async function hepsininOzeti() {
    const { data, error } = await hepsiniCek(() => sb.from('ing_sbs').select('id,profil,tur,hedef_seviye,seviye,gecti,dogru,toplam,zaman')
      .order('zaman', { ascending: false }).order('id', { ascending: false }));
    return { error, sinavlar: grupla(data || [], s => s.profil) };
  }

  const cubuklar = gruplar => h('ul', { class: 'liste' }, gruplar.map(([ad, l]) => satirCubuk(ad, oran(l), `${sayi(l)}`)));
  const beceriGruplari = l => Object.entries(BECERILER).map(([k, ad]) => [ad, l.filter(c => c.kat === k)]).filter(([, x]) => x.length);
  const seviyeGruplari = l => SEVIYELER.map(s => [s, l.filter(c => c.seviye === s)]).filter(([, x]) => x.length);

  function yanlisSoru(c) {
    const q = SORU[c.soru_id];
    if (!q) return h('div', { class: 'kural-kutu' }, `${c.seviye} · ${konuAdi(c.konu)}`, h('div', { class: 'kucuk soluk' }, 'Bu soru havuzdan çıkarılmış.'));
    const sira = q.t === 'sira';
    return h('div', { class: 'kural-kutu' },
      h('div', { class: 'kucuk soluk' }, `${c.seviye} · ${konuAdi(c.konu)}`),
      sira ? null : h('div', {}, q.s.replace('___', '…')),
      h('b', {}, `Doğrusu: ${sira ? q.kelimeler.join(' ') : q.c[q.a]}`),
      h('div', { class: 'kucuk' }, q.ac));
  }

  function sinavSatiri(s, cevaplar, acik) {
    const yanlis = cevaplar.filter(c => !c.dogru);
    return h('details', { class: 'yds-incele', open: acik },
      h('summary', {}, h('b', {}, `${turAdi(s)}: ${s.dogru}/${s.toplam} (${yuzde(sinavOrani(s))})`), ` · ${sonucAdi(s)}`,
        h('div', { class: 'kucuk soluk' }, tarih(s.zaman))),
      cevaplar.length ? [
        cubuklar(beceriGruplari(cevaplar)),
        ...(s.tur === 'yerlestirme' ? [h('h4', { style: 'margin:12px 0 0' }, 'Seviyelere göre'), cubuklar(seviyeGruplari(cevaplar))]
          : [h('p', { class: 'kucuk soluk' }, `Geçmek için genel en az ${yuzde(SBS_GECME.genel)}, her beceri en az ${yuzde(SBS_GECME.beceri)}.`)]),
        yanlis.length ? h('details', { style: 'margin-top:10px' }, h('summary', {}, `Yanlış sorular (${yanlis.length})`), yanlis.map(yanlisSoru)) : h('p', { class: 'basari' }, 'Hiç yanlış yok.'),
      ] : h('p', { class: 'kucuk soluk' }, 'Bu sınavın soru ayrıntısı kaydedilmemiş.'));
  }

  function gorunum(sinavlar, cevaplar) {
    if (!sinavlar.length) return [h('p', { class: 'bos' }, 'Henüz SBS\'ye girmedi.')];
    const ilerleme = sinavlar.filter(s => s.tur === 'ilerleme');
    const sinavCevaplari = grupla(cevaplar, c => c.sbs_id);
    // Konular yalnız gramerde anlamlı: kelime ve cümle kurma soruları tek konu altında durur
    const konular = [...grupla(cevaplar.filter(c => c.konu !== 'kelime' && c.konu !== 'cumle'), c => c.konu)]
      .filter(([, l]) => l.some(c => !c.dogru)).sort((a, b) => oran(a[1]) - oran(b[1]) || b[1].length - a[1].length).slice(0, 8);
    const istat = (deger, ad) => h('div', { class: 'istat' }, h('b', {}, deger), h('span', {}, ad));
    return [
      h('div', { class: 'istatlar' },
        istat(sinavlar.length, 'sınav'),
        istat(yuzde(sinavOrani(sinavlar[0])), 'son sınav'),
        istat(ilerleme.length ? `${ilerleme.filter(s => s.gecti).length}/${ilerleme.length}` : '–', 'geçilen seviye sınavı')),
      cevaplar.length ? [
        h('div', { class: 'kart' }, h('h3', {}, 'Becerilere göre (bütün sınavlar)'), cubuklar(beceriGruplari(cevaplar))),
        h('div', { class: 'kart' }, h('h3', {}, 'Soru seviyesine göre (bütün sınavlar)'), cubuklar(seviyeGruplari(cevaplar))),
        konular.length ? h('div', { class: 'kart' }, h('h3', {}, 'En zayıf gramer konuları'), cubuklar(konular.map(([k, l]) => [konuAdi(k), l])),
          h('p', { class: 'kucuk soluk' }, 'Sağdaki sayı doğru/sorulan. 1-2 soruluk konular kesin sonuç vermez.')) : null,
      ] : null,
      h('div', { class: 'kart' }, h('h3', {}, 'Sınavlar'), sinavlar.map((s, i) => sinavSatiri(s, sinavCevaplari.get(s.id) || [], i === 0))),
    ];
  }

  async function yukle(profilId) {
    const [s, c] = await Promise.all([
      hepsiniCek(() => sb.from('ing_sbs').select('*').eq('profil', profilId).order('zaman', { ascending: false }).order('id', { ascending: false })),
      hepsiniCek(() => sb.from('ing_sbs_cevaplar').select('id,sbs_id,soru_id,seviye,kat,konu,dogru').eq('profil', profilId).order('id')),
    ]);
    if (s.error || c.error) return [h('p', { class: 'hata' }, `SBS kayıtları okunamadı: ${(s.error || c.error).message}`)];
    return gorunum(s.data, c.data);
  }

  return { ozet, hepsininOzeti, yukle };
}
