// Yol haritası, Tekrar bölümü ve görev yoklaması (#38).
// Bu modül hiçbir şey içe almaz: gereken her şeyi (t ve dilLocale dahil) app.js'ten `yolKur(ctx)` ile alır
// (app.js ile döngüsel içe aktarma olmasın diye). Yalnız ekran ve hesap mantığı burada durur.
//
// Beceri başarısı: gramer, kelime, okuma, dinleme için son 30 cevabın doğru oranı.
// Yoklama: bitmiş görevler 10 gün sonra (geçerse 30, kalırsa 3 gün sonra) 5 soruyla yoklanır; geçme 4/5.

const GUN = 864e5;
const TURLER = ['mc', 'yaz', 'cevir'];
// Çeviri kullanım yerinde: t(BECERI_AD[tur]) (modül yüklenirken dil henüz seçilmemiştir)
const BECERI_AD = { gramer: 'Gramer', kelime: 'Kelime', okuma: 'Okuma', dinleme: 'Dinleme' };
const ROZET = { iyi: ['', 'İyi'], orta: ['sari', 'Orta'], zayif: ['kirmizi', 'Zayıf'], az: ['gri', 'Az veri'] };

export function yolKur(ctx) {
  const { S, h, ekrana, oturum, toast, karistir, sevSira, konuSev, SORU, HAVUZ, KONULAR, SEVIYELER, GOREVLER, BOLUMLER, GOREV,
    soruGorevi, gorevDurumu, cevapKaydet, asilCevaplar, satirCubuk, OKUMA, DESTELER, MESLEKI_ALANLAR, GOREV_SONUC, t, dilLocale, yuzdeYaz } = ctx;

  const seviye = () => S.profil.seviye;
  const sonrakiSeviye = () => SEVIYELER[sevSira(seviye()) + 1] || null;
  const yuzde = x => yuzdeYaz(Math.round(x * 100));
  const tarihKisa = ms => new Date(ms).toLocaleDateString(dilLocale(), { day: 'numeric', month: 'long' });
  const kirp = (x, a, b) => Math.max(a, Math.min(b, x));

  // ---------- görevin soruları ----------
  let gorevIndeks = null;
  function gorevSorulari(id) {
    if (!gorevIndeks) {
      gorevIndeks = new Map();
      const goruldu = new Set();
      for (const q of [...HAVUZ, ...Object.values(SORU)]) {
        if (goruldu.has(q.id)) continue;
        goruldu.add(q.id);
        if (!TURLER.includes(q.t)) continue;
        const gid = soruGorevi(q);
        if (!gid || !GOREV[gid]) continue;
        if (!gorevIndeks.has(gid)) gorevIndeks.set(gid, []);
        gorevIndeks.get(gid).push(q);
      }
    }
    return gorevIndeks.get(id) || [];
  }

  // ---------- beceri istatistikleri ----------
  // Gramer cevabı: arama tablosunda olan, konusu KONULAR'da ya da görev konusu olan cevap (mesleki alanlar hariç).
  function gramerSorusu(c) {
    const q = SORU[c.soru_id];
    if (!q || MESLEKI_ALANLAR[c.konu]) return null;
    return KONULAR[c.konu] || String(c.konu).startsWith('gorev_') ? q : null;
  }
  const okumaSev = c => OKUMA[String(c.soru_id).slice(3).replace(/_\d+$/, '')]?.sev;
  const dinlemeSev = c => { const q = SORU[String(c.soru_id).slice(3)]; return q ? konuSev(q) : null; };

  function beceriDurumu() {
    const cur = sevSira(seviye());
    const liste = { gramer: [], kelime: [], okuma: [], dinleme: [] };
    for (const c of asilCevaplar()) {
      let tur = null, sev = null;
      if (c.konu === 'kelime') tur = 'kelime';
      else if (c.konu === 'okuma') { tur = 'okuma'; sev = okumaSev(c); }
      else if (c.konu === 'dinleme') { tur = 'dinleme'; sev = dinlemeSev(c); }
      else { const q = gramerSorusu(c); if (q) { tur = 'gramer'; sev = konuSev(q); } }
      if (tur) liste[tur].push({ dogru: !!c.dogru, s: sev ? sevSira(sev) : -1 });
    }
    // Son 1000 cevaptan eski cevaplar S.eski.konular'da (konu başına son 10) özetlidir; ham pencerede 30'dan az cevap kalan
    // beceri bunlarla tamamlanır, yoksa çok çalışmış ama son 1000 cevapta o beceriyi az çözen kişi "Az veri" görürdü (#76).
    const eskiKonu = S.eski?.konular || {};
    const eskiSon = tur => (tur === 'gramer'
      ? Object.entries(eskiKonu).filter(([id]) => !MESLEKI_ALANLAR[id] && (KONULAR[id] || String(id).startsWith('gorev_'))).flatMap(([, e]) => e.son || [])
      : eskiKonu[tur]?.son || []);
    const sonuc = {};
    for (const [tur, ham] of Object.entries(liste)) {
      const hepsi = ham.length >= 30 ? ham : [...ham, ...eskiSon(tur).slice(0, 30 - ham.length).map(d => ({ dogru: !!d, s: -1 }))];
      let l = hepsi;
      if (tur !== 'kelime') {
        const yakin = hepsi.filter(x => x.s === cur || x.s === cur - 1);
        if (yakin.length >= 5) l = yakin;
      }
      const son = l.slice(0, 30);
      const n = son.length;
      const oran = n ? son.filter(x => x.dogru).length / n : 0;
      sonuc[tur] = { n, oran, durum: n < 5 ? 'az' : oran >= 0.75 ? 'iyi' : oran >= 0.5 ? 'orta' : 'zayif' };
    }
    return sonuc;
  }

  function enZayifBeceri(b) {
    const adaylar = Object.entries(b).filter(([, x]) => x.n >= 5).sort((x, y) => x[1].oran - y[1].oran);
    return adaylar.length ? adaylar[0][0] : null;
  }

  function gorevOzeti() {
    const liste = GOREVLER.filter(g => g.sev === seviye());
    const d = gorevDurumu();
    const tamam = liste.filter(g => d[g.id] === 'tamam').length;
    return { toplam: liste.length, tamam, oran: liste.length ? tamam / liste.length : 0 };
  }

  // Görev başına son 10 gramer cevabı (en az 3) ve doğru oranı %60'ın altındaysa zayıf görev.
  function zayifGorevler() {
    const m = {};
    for (const c of asilCevaplar()) {
      const q = gramerSorusu(c); if (!q) continue;
      const id = soruGorevi(q); if (!id || !GOREV[id]) continue;
      const e = (m[id] ||= []);
      if (e.length < 10) e.push(!!c.dogru);
    }
    return Object.entries(m).filter(([, e]) => e.length >= 3)
      .map(([id, e]) => ({ id, n: e.length, dogru: e.filter(Boolean).length, oran: e.filter(Boolean).length / e.length }))
      .filter(x => x.oran < 0.6).sort((x, y) => x.oran - y.oran).slice(0, 3);
  }

  // ---------- SBS hazırlığı ----------
  function sbsHazirlik(b, go) {
    const sonraki = sonrakiSeviye();
    if (!sonraki) return null;
    const ust = [];
    for (const c of asilCevaplar()) {
      const q = gramerSorusu(c);
      if (q && konuSev(q) === sonraki) ust.push(!!c.dogru);
      if (ust.length >= 30) break;
    }
    const ustN = ust.length, ustOran = ustN ? ust.filter(Boolean).length / ustN : 0;
    const gOran = b.gramer.n >= 5 ? b.gramer.oran : 0;
    const kOran = b.kelime.n >= 5 ? b.kelime.oran : 0;
    const olcutler = [
      { ad: t('Bu seviyedeki görevlerin en az %80\'i bitti'), tamam: go.oran >= 0.8, not: t('{0}/{1} görev', [go.tamam, go.toplam]) },
      { ad: t('Gramer doğruluğun en az %70'), tamam: b.gramer.n >= 5 && b.gramer.oran >= 0.7, not: b.gramer.n >= 5 ? yuzde(b.gramer.oran) : t('az veri') },
      { ad: t('Kelime doğruluğun en az %70'), tamam: b.kelime.n >= 5 && b.kelime.oran >= 0.7, not: b.kelime.n >= 5 ? yuzde(b.kelime.oran) : t('az veri') },
      { ad: t('Bir üst seviyeden ({0}) en az 10 soru çözdün ve %60\'ı doğru', [sonraki]), tamam: ustN >= 10 && ustOran >= 0.6, not: ustN ? t('{0} soru, {1}', [ustN, yuzde(ustOran)]) : t('henüz yok') },
    ];
    const parcalar = [kirp(go.oran / 0.8, 0, 1), kirp(gOran / 0.7, 0, 1), kirp(kOran / 0.7, 0, 1), Math.min(ustN / 10, 1) * kirp(ustOran / 0.6, 0, 1)];
    const hazirlik = parcalar.reduce((t, x) => t + x, 0) / parcalar.length;
    const hepsi = olcutler.every(o => o.tamam);
    const karar = hepsi ? t('Hazırsın, SBS\'ye girebilirsin') : hazirlik >= 0.6 ? t('Az kaldı') : t('Biraz daha çalış');
    const acilis = S.profil.sbs_acilis && new Date(S.profil.sbs_acilis) > new Date() ? new Date(S.profil.sbs_acilis).getTime() : null;
    return { sonraki, olcutler, hazirlik, karar, hepsi, acilis };
  }

  // ---------- görev yoklaması ----------
  function yoklamalar() {
    const d = gorevDurumu();
    const sonGecis = {}, sonYoklama = {};
    for (const c of S.cevaplar) {   // en yeniden eskiye
      if (c.kaynak !== GOREV_SONUC) continue;
      const sid = String(c.soru_id);
      if (sid.startsWith('gorev:') && c.dogru) { const id = sid.slice(6); if (!sonGecis[id]) sonGecis[id] = new Date(c.zaman).getTime(); }
      else if (sid.startsWith('yoklama:')) { const id = sid.slice(8); if (!sonYoklama[id]) sonYoklama[id] = { zaman: new Date(c.zaman).getTime(), gecti: !!c.dogru }; }
    }
    const simdi = Date.now(), sonuc = [];
    for (const g of GOREVLER) {
      if (d[g.id] !== 'tamam' || !sonGecis[g.id] || gorevSorulari(g.id).length < 5) continue;
      const yk = sonYoklama[g.id];
      let vade, durum = 'normal';
      if (!yk || sonGecis[g.id] > yk.zaman) vade = sonGecis[g.id] + 10 * GUN;
      else if (yk.gecti) vade = yk.zaman + 30 * GUN;
      else { vade = yk.zaman + 3 * GUN; durum = 'zayif'; }
      sonuc.push({ g, vade, durum, vadeGeldi: vade <= simdi });
    }
    return sonuc;
  }

  // Görev kitabının (agac.js) seçim anahtarına bağlıdır: agac.js açılırken bu kayıttaki görevi açar.
  function goreveGit(id) {
    const anahtar = S.profil?.id ? 'agacTaslak.secim2.' + S.profil.id : 'agacTaslak.secim2';
    localStorage.setItem(anahtar, JSON.stringify({ tur: 'gorev', id }));
    location.hash = '#/konular';
  }

  function hizliTekrar(g) {
    const sorular = karistir(gorevSorulari(g.id)).slice(0, 10);
    if (!sorular.length) return toast(t('Bu görevde soru yok.'));
    oturum({ baslik: t('Hızlı tekrar: ') + g.ad, sorular, kaynak: 'pratik', donus: { href: '#/tekrar', ad: t('Tekrar bölümüne dön') },
      yeniden: () => hizliTekrar(g) });
  }

  function yoklamaBaslat(g) {
    const sorular = karistir(gorevSorulari(g.id)).slice(0, 5);
    if (sorular.length < 5) return toast(t('Bu görevin yoklaması için yeterli soru yok.'));
    oturum({
      baslik: t('Yoklama: ') + g.ad, sorular, kaynak: 'pratik', donus: { href: '#/tekrar', ad: t('Tekrar bölümüne dön') },
      bitince: ({ dogruSay, bitenler }) => {
        // Yarıda bırakılan yoklama sonuç sayılmaz (ing_cevaplar'ın kaynak listesi yüzünden cevaplar 'pratik' olarak yazılır)
        if (bitenler < sorular.length) return h('div', { class: 'kart yol-kart' }, h('b', {}, t('Yoklama yarıda kaldı')),
          h('p', { class: 'soluk kucuk' }, t('Sonuç kaydedilmedi. Tekrar bölümünden yeniden başlatabilirsin.')));
        const gecti = dogruSay >= Math.ceil(sorular.length * 0.8);
        cevapKaydet({ id: 'yoklama:' + g.id, konu: 'gorev' }, gecti, `${dogruSay}/${bitenler}`, GOREV_SONUC, { kutusuz: true });
        return gecti
          ? h('div', { class: 'kart yol-kart' }, h('b', {}, t('✓ {0} hâlâ aklında', [g.ad])), h('p', { class: 'soluk kucuk' }, t('Bir sonraki yoklama 30 gün sonra.')))
          : h('div', { class: 'kart yol-kart' }, h('b', {}, t('{0} biraz unutulmuş', [g.ad])),
            h('p', { class: 'soluk kucuk' }, t('Görevi yeniden yapıp unuttuklarını tazeleyebilirsin. Yoklama 3 gün sonra yine gelir.')),
            h('div', { class: 'btnler' },
              h('button', { class: 'btn', type: 'button', onclick: () => goreveGit(g.id) }, t('Görevi tekrar yap')),
              h('button', { class: 'btn ikincil', type: 'button', onclick: () => hizliTekrar(g) }, t('Bu görevden hızlı tekrar'))));
      },
    });
  }

  // ---------- testler ----------
  // Test sonunda görev bazında eksikleri gösterir: yanlışı olan ve bu testteki doğru oranı %60'ın altında kalan görevler.
  function eksikKarti({ sorular, yanlislar }) {
    const yanlisId = new Set(yanlislar.map(q => q.id));
    const m = {};
    for (const q of sorular) {
      const id = soruGorevi(q); if (!id || !GOREV[id]) continue;
      const e = (m[id] ||= { n: 0, y: 0 });
      e.n++; if (yanlisId.has(q.id)) e.y++;
    }
    const eksik = Object.entries(m).filter(([, e]) => e.y > 0 && (e.n - e.y) / e.n < 0.6)
      .sort((a, b) => (a[1].n - a[1].y) / a[1].n - (b[1].n - b[1].y) / b[1].n).slice(0, 5);
    if (!eksik.length) return h('div', { class: 'kart yol-kart' }, h('b', {}, t('Eksik çıkmadı 👏')));
    return h('div', { class: 'kart' }, h('h3', {}, t('Eksiklerin')),
      h('ul', { class: 'liste' }, eksik.map(([id, e]) => h('li', {},
        h('span', {}, GOREV[id].ad, h('span', { class: 'soluk kucuk' }, t('  {0}/{1} doğru', [e.n - e.y, e.n]))),
        h('button', { class: 'btn ikincil mini', type: 'button', onclick: () => goreveGit(id) }, t('Görevi tekrar yap'))))));
  }

  // Her görev ya da konudan en çok `sinir` soru gelsin, tur çeşitli olsun.
  function cesitliSec(sirali, adet, sinir, anahtar) {
    const secilen = [], sayac = {};
    for (const q of sirali) {
      if (secilen.length >= adet) break;
      const k = anahtar(q);
      if ((sayac[k] || 0) >= sinir) continue;
      secilen.push(q); sayac[k] = (sayac[k] || 0) + 1;
    }
    return secilen;
  }

  function gramerTesti() {
    const cur = sevSira(seviye());
    const sonDogru = new Map();
    for (const c of asilCevaplar()) if (!sonDogru.has(c.soru_id)) sonDogru.set(c.soru_id, c.dogru);
    const puan = q => Math.random() + (sonDogru.get(q.id) === false ? 1 : sonDogru.get(q.id) === true ? -1 : 0.5);
    const aday = HAVUZ.filter(q => TURLER.includes(q.t) && !MESLEKI_ALANLAR[q.konu] && (sevSira(konuSev(q)) === cur || sevSira(konuSev(q)) === cur - 1));
    const sirali = aday.map(q => [puan(q), q]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
    const sorular = karistir(cesitliSec(sirali, 10, 2, q => soruGorevi(q) || q.konu));
    if (!sorular.length) return toast(t('Bu seviyede soru bulunamadı.'));
    oturum({ baslik: t('Gramer testi'), sorular, kaynak: 'pratik', donus: { href: '#/tekrar', ad: t('Tekrar bölümüne dön') },
      yeniden: gramerTesti, bitince: eksikKarti });
  }

  function kelimeTesti() {
    const cur = sevSira(seviye());
    const desteler = DESTELER.filter(d => sevSira(d.sev) <= cur);
    const kelimeler = [];
    for (const d of desteler) {
      const agirlik = sevSira(d.sev) >= cur - 1 ? 2 : 1;
      for (const k of d.kelimeler) for (let i = 0; i < agirlik; i++) kelimeler.push({ d, k });
    }
    const secilen = [], gorulen = new Set();
    for (const x of karistir(kelimeler)) {
      if (secilen.length >= 10) break;
      if (gorulen.has(x.k[0])) continue;
      gorulen.add(x.k[0]); secilen.push(x);
    }
    const sorular = secilen.map(({ d, k }) => {
      const [en, tr, ornek] = k;
      // Çeldirici doğru cevapla ortak anlam taşımasın ('koca, eş' ile 'karı, eş' gibi): virgülle ayrılan parçalar karşılaştırılır
      const parca = s => s.split(',').map(x => x.trim().toLocaleLowerCase('tr'));
      const dogruParca = new Set(parca(tr));
      const ayni = desteler.filter(x => x.sev === d.sev).flatMap(x => x.kelimeler).filter(x => x[0] !== en).map(x => x[1]);
      const yanlis = [];
      for (const t of karistir([...new Set(ayni)])) {
        if (yanlis.length >= 3) break;
        if (parca(t).some(x => dogruParca.has(x) || yanlis.some(y => parca(y).includes(x)))) continue;
        yanlis.push(t);
      }
      const siklar = karistir([tr, ...yanlis]);
      return { id: `kt_${d.id}_${en}`.slice(0, 40), t: 'mc', konu: 'kelime', sev: d.sev, s: t('"{0}" ne demek?', [en]), c: siklar, a: siklar.indexOf(tr),
        ac: `${en}: ${tr}.${ornek ? ' ' + ornek : ''}` };
    }).filter(q => q.c.length >= 3);
    if (!sorular.length) return toast(t('Kelime sorusu hazırlanamadı.'));
    oturum({ baslik: t('Kelime testi'), sorular, kaynak: 'pratik', kutusuz: true, donus: { href: '#/tekrar', ad: t('Tekrar bölümüne dön') }, yeniden: kelimeTesti });
  }

  function bolumGorevleri(b) {
    return GOREVLER.filter(g => g.b === b.id && sevSira(g.sev) <= sevSira(seviye()));
  }

  function bolumTesti(b) {
    const sirali = karistir(bolumGorevleri(b).flatMap(g => gorevSorulari(g.id)));
    const sorular = karistir(cesitliSec(sirali, 8, 2, q => soruGorevi(q)));
    if (!sorular.length) return toast(t('Bu bölümde soru bulunamadı.'));
    oturum({ baslik: t('Konu testi: ') + b.ad, sorular, kaynak: 'pratik', donus: { href: '#/tekrar', ad: t('Tekrar bölümüne dön') },
      yeniden: () => bolumTesti(b), bitince: eksikKarti });
  }

  // ---------- ortak parçalar ----------
  const rozetBeceri = x => { const [sinif, ad] = ROZET[x.durum]; return h('span', { class: 'rozet' + (sinif ? ' ' + sinif : '') }, t(ad)); };
  const ilerlemeCubugu = oran => h('div', { class: 'ilerleme-cubuk', style: 'margin:8px 0' }, h('i', { style: `width:${Math.round(oran * 100)}%` }));
  const gorevSatiri = (g, not, dugmeler) => h('li', {}, h('span', {}, g.ad, not ? h('span', { class: 'soluk kucuk' }, '  ' + not) : null), ...dugmeler);

  function baslikSatiri() {
    const sonraki = sonrakiSeviye();
    return sonraki ? `${seviye()} → ${sonraki}` : t('{0} · en üst seviyedesin', [seviye()]);
  }

  function sbsKarti(s, tam) {
    if (!s) return h('div', { class: 'kart' }, h('h3', {}, t('SBS hazırlığı')), h('p', { class: 'soluk' }, t('En üst seviyedesin, sıradaki seviye yok.')));
    return h('div', { class: 'kart' },
      h('h3', {}, t('SBS hazırlığı ({0} → {1})', [seviye(), s.sonraki])),
      h('div', { class: 'yol-buyuk' }, yuzde(s.hazirlik)),
      ilerlemeCubugu(s.hazirlik),
      h('p', {}, h('b', {}, s.karar)),
      tam ? h('ul', { class: 'liste yol-olcut' }, s.olcutler.map(o => h('li', {},
        h('span', {}, (o.tamam ? '✓ ' : '✗ ') + o.ad), h('span', { class: 'soluk kucuk' }, o.not)))) : null,
      s.acilis ? h('p', { class: 'soluk kucuk' }, t('SBS {0} tarihinde açılıyor.', [tarihKisa(s.acilis)])) : null,
      h('a', { class: 'btn ikincil', href: '#/sbs' }, t('SBS sayfasına git')));
  }

  // ---------- ekranlar ----------
  function sayfaYol() {
    const b = beceriDurumu(), go = gorevOzeti(), sbs = sbsHazirlik(b, go);
    const zayifB = enZayifBeceri(b), zayifG = zayifGorevler();
    ekrana(h('section', {},
      h('h1', {}, t('Yol haritası')),
      h('div', { class: 'kart' },
        h('h3', { style: 'margin:0' }, baslikSatiri()),
        ilerlemeCubugu(go.oran),
        h('p', { class: 'soluk kucuk', style: 'margin:0' }, go.toplam ? t('{0} görevlerinin {1}/{2} tanesi bitti ({3})', [seviye(), go.tamam, go.toplam, yuzde(go.oran)]) : t('Bu seviyede görev yok.'))),
      h('div', { class: 'kart' }, h('h3', {}, t('Becerilerin')),
        h('ul', { class: 'liste' }, Object.entries(b).map(([tur, x]) =>
          satirCubuk(t(BECERI_AD[tur]), x.oran, x.durum === 'az' ? t('az veri') : yuzde(x.oran), '#/tekrar'))),
        h('p', { class: 'soluk kucuk' }, t('Son 30 cevabına göre. "Az veri" yazanlar için Tekrar bölümünden kısa bir test çöz.')),
        zayifB ? h('p', {}, t('En zayıf becerin: '), h('b', {}, t(BECERI_AD[zayifB])), ` (${yuzde(b[zayifB].oran)})`)
          : h('p', { class: 'soluk' }, t('En zayıf becerini bulmak için biraz daha soru çözmen gerek.'))),
      zayifG.length ? h('div', { class: 'kart zayif-kart' }, h('h3', {}, t('Zorlandığın görevler')),
        h('ul', { class: 'liste' }, zayifG.map(z => gorevSiratiZayif(z)))) : null,
      sbsKarti(sbs, true),
      h('a', { class: 'btn tam', href: '#/tekrar' }, t('Kendini test et'))));
  }

  function gorevSiratiZayif(z) {
    return gorevSatiri(GOREV[z.id], t('{0}/{1} doğru', [z.dogru, z.n]),
      [h('button', { class: 'btn ikincil mini', type: 'button', onclick: () => goreveGit(z.id) }, t('Göreve git'))]);
  }

  function ozetKarti() {
    try {
      const b = beceriDurumu(), go = gorevOzeti(), sbs = sbsHazirlik(b, go), zayifB = enZayifBeceri(b);
      return h('div', { class: 'kart' },
        h('h3', {}, t('🧭 Yol haritası')),
        h('b', {}, baslikSatiri()),
        ilerlemeCubugu(go.oran),
        h('p', { class: 'soluk kucuk', style: 'margin:0 0 8px' },
          t('Görevler {0}', [yuzde(go.oran)]) + (sbs ? t(' · SBS hazırlığı {0}', [yuzde(sbs.hazirlik)]) : '') + (zayifB ? t(' · en zayıf: {0}', [t(BECERI_AD[zayifB])]) : '')),
        h('a', { class: 'btn ikincil', href: '#/yol' }, t('Yol haritasını aç')));
    } catch (e) { console.error(e); return null; }
  }

  function bugunKarti() {
    try {
      const hepsi = yoklamalar();
      const sirali = hepsi.filter(y => y.vadeGeldi)
        .sort((a, b) => a.vade - b.vade).slice(0, 3);
      const baglar = h('div', { class: 'btnler' },
        h('a', { class: 'btn hayalet', href: '#/yol' }, t('🧭 Yol haritası')),
        h('a', { class: 'btn hayalet', href: '#/tekrar' }, t('📝 Kendini test et')));
      if (!sirali.length) return h('div', { class: 'kart yol-mini' }, baglar);
      return h('div', { class: 'kart' }, h('h3', {}, t('🔁 Hatırlıyor musun?')),
        h('ul', { class: 'liste' }, sirali.map(y => gorevSatiri(y.g, y.durum === 'zayif' ? t('biraz unutulmuş') : t('yoklama zamanı'),
          [h('button', { class: 'btn ikincil mini', type: 'button', onclick: () => yoklamaBaslat(y.g) }, t('Yokla'))]))),
        baglar);
    } catch (e) { console.error(e); return null; }
  }

  function sayfaTekrar() {
    const b = beceriDurumu(), hepsi = yoklamalar();
    const gelen = hepsi.filter(y => y.durum !== 'zayif' && y.vadeGeldi).sort((x, y) => x.vade - y.vade);
    const zayif = hepsi.filter(y => y.durum === 'zayif').sort((x, y) => x.vade - y.vade);
    const siradaki = hepsi.filter(y => !y.vadeGeldi && y.durum !== 'zayif').sort((x, y) => x.vade - y.vade)[0];
    const yokla = y => h('button', { class: 'btn ikincil mini', type: 'button', onclick: () => yoklamaBaslat(y.g) }, t('Yokla'));

    const yoklamaKarti = h('div', { class: 'kart' }, h('h3', {}, t('Yoklama zamanı gelenler')),
      gelen.length ? h('ul', { class: 'liste' }, gelen.map(y => gorevSatiri(y.g, t('bitireli epey oldu'), [yokla(y)])))
        : h('p', { class: 'soluk' }, siradaki ? t('Şu an yoklanacak görev yok. Sıradaki: {0}, {1}.', [siradaki.g.ad, tarihKisa(siradaki.vade)])
          : hepsi.length ? t('Şu an yoklanacak görev yok.') : t('Bitirdiğin görevler burada belirli aralıklarla yoklanır. Önce Görevler sekmesinden bir görev bitir.')));

    const zayifKarti = zayif.length ? h('div', { class: 'kart zayif-kart' }, h('h3', {}, t('Tekrar önerilenler')),
      h('p', { class: 'soluk kucuk' }, t('Son yoklamada takıldığın görevler.')),
      h('ul', { class: 'liste' }, zayif.map(y => gorevSatiri(y.g, t('biraz unutulmuş'), [
        h('button', { class: 'btn ikincil mini', type: 'button', onclick: () => goreveGit(y.g.id) }, t('Görevi tekrar yap')), yokla(y)])))) : null;

    const beceriSatiri = (tur, aciklama, dugme) => h('li', {},
      h('span', {}, h('b', {}, t(BECERI_AD[tur])), h('span', { class: 'soluk kucuk' }, '  ' + aciklama)), rozetBeceri(b[tur]), dugme);
    const beceriKarti = h('div', { class: 'kart' }, h('h3', {}, t('Beceri testleri')),
      h('ul', { class: 'liste' },
        beceriSatiri('gramer', t('10 soru'), h('button', { class: 'btn ikincil mini', type: 'button', onclick: gramerTesti }, t('Başla'))),
        beceriSatiri('kelime', t('10 soru'), h('button', { class: 'btn ikincil mini', type: 'button', onclick: kelimeTesti }, t('Başla'))),
        beceriSatiri('okuma', t('metin oku'), h('a', { class: 'btn ikincil mini', href: '#/okuma' }, t('Aç'))),
        beceriSatiri('dinleme', t('duy ve yaz'), h('a', { class: 'btn ikincil mini', href: '#/dinle' }, t('Aç')))));

    const d = gorevDurumu();
    const bolumler = BOLUMLER.map(bl => ({ bl, gorevler: bolumGorevleri(bl) })).filter(x => x.gorevler.length);
    const bolumKarti = bolumler.length ? h('div', { class: 'kart' }, h('h3', {}, t('Konu testleri')),
      h('p', { class: 'soluk kucuk' }, t('{0} ve altındaki görevlerden 8 soru.', [seviye()])),
      h('ul', { class: 'liste' }, bolumler.map(({ bl, gorevler }) => h('li', {},
        h('span', {}, `${bl.ikon} ${bl.ad}`, h('span', { class: 'soluk kucuk' }, t('  {0}/{1} görev bitti', [gorevler.filter(g => d[g.id] === 'tamam').length, gorevler.length]))),
        h('button', { class: 'btn ikincil mini', type: 'button', onclick: () => bolumTesti(bl) }, t('Başla')))))) : null;

    ekrana(h('section', {},
      h('h1', {}, t('Tekrar')),
      h('p', { class: 'soluk' }, t('Öğrendiklerini yokla, kendini test et.')),
      yoklamaKarti, zayifKarti, beceriKarti, bolumKarti,
      h('a', { class: 'btn hayalet tam', href: '#/yol' }, t('🧭 Yol haritasına dön'))));
  }

  return { sayfaYol, sayfaTekrar, bugunKarti, ozetKarti, beceriDurumu };
}
