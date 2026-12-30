// YDS hazırlık bölümü: ekranlar ve sınav motoru. app.js'ten ydsKur(ctx) ile bağımlılık alır (yol.js kalıbı).
// Veri dosyaları (yds_sorular.js, yds_desteler.js) dinamik içe alınır: dosya yoksa ya da bozuksa site çalışmaya devam eder,
// bölüm "hazırlanıyor" görünür. İçerik gerçek ÖSYM sorusu değildir, özgündür.
// Adres: #/yds, #/yds/bolum, #/yds/deneme, #/yds/kelime, #/yds/puan
export const SURE_DK = 180;       // deneme süresi (dakika)
export const DENEME_SORU = 80;
export const DOGRU_PUANI = 1.25;  // her doğru 1,25 puan (80 x 1,25 = 100)
const YARIM_SAAT = 24 * 3600e3;

// Bölüm tablosu: deneme = denemedeki soru sayısı, pratik = 40 soruluk pratikteki payı, parca = bir parçanın soru sayısı
export const BOLUMLER = [
  { id: 'kelime', deneme: 6, pratik: 3 },
  { id: 'gramer', deneme: 10, pratik: 5 },
  { id: 'cloze', deneme: 10, pratik: 5, parca: 5 },
  { id: 'cumle', deneme: 10, pratik: 5 },
  { id: 'ceviri', deneme: 6, pratik: 3 },
  { id: 'okuma', deneme: 20, pratik: 8, parca: 4 },
  { id: 'diyalog', deneme: 5, pratik: 3 },
  { id: 'yakin', deneme: 4, pratik: 3 },
  { id: 'paragraf', deneme: 4, pratik: 2 },
  { id: 'anlam', deneme: 5, pratik: 3 },
];

export function ydsKur(ctx) {
  const { S, h, ekrana, toast, karistir, t, cevapKaydet, SORU, DESTE, sb, yaz, yeniKimlik, sevSira, satirCubuk, ekliSayi, dilLocale } = ctx;
  const V = { sorular: [], parcalar: {}, desteler: [], hazir: false };
  const QID = {};   // kimlik -> özgün soru
  const PSIRA = {}; // kimlik -> aynı parçanın sorularındaki sırası (0'dan)

  const bolumAd = id => ({
    kelime: t('Kelime bilgisi'), gramer: t('Gramer'), cloze: t('Cloze test'), cumle: t('Cümle tamamlama'), ceviri: t('Çeviri'),
    okuma: t('Okuma parçası'), diyalog: t('Diyalog tamamlama'), yakin: t('Yakın anlamlı cümle'), paragraf: t('Paragraf tamamlama'),
    anlam: t('Anlam bütünlüğünü bozan cümle'),
  }[id] || id);
  const bolumKonu = id => 'yds_' + id;
  const sayi = n => Number(n).toLocaleString(dilLocale(), { maximumFractionDigits: 2 });
  const sureYaz = ms => {
    const s = Math.max(0, Math.round(ms / 1000)), sa = Math.floor(s / 3600), dk = Math.floor((s % 3600) / 60), sn = s % 60;
    const iki = n => String(n).padStart(2, '0');
    return sa ? `${sa}:${iki(dk)}:${iki(sn)}` : `${iki(dk)}:${iki(sn)}`;
  };

  // ---------- görünürlük ----------
  // p.yds: null/undefined = otomatik (B1 ve üstü görür), 'acik', 'kapali'
  function acik(p = S.profil) {
    if (!p) return false;
    if (p.yds === 'acik') return true;
    if (p.yds === 'kapali') return false;
    return !!p.seviye && sevSira(p.seviye) >= sevSira('B1');
  }

  // ---------- veri ----------
  // Tek sefer yüklenir; aynı anda gelen çağrılar aynı sözü bekler (yarım yüklenmiş veriyle devam edilmez).
  let hazirSoz = null;
  const hazirla = () => (hazirSoz ||= yukle());
  async function yukle() {
    try {
      const m = await import('./yds_sorular.js?v=4');
      V.parcalar = m.YDS_PARCALAR || {};
      V.sorular = (m.YDS_SORULAR || []).filter(q => q && q.id && q.t === 'mc' && Array.isArray(q.c) && Number.isInteger(q.a) && BOLUMLER.some(b => b.id === q.bolum));
    } catch (e) { console.info('YDS soruları yüklenmedi:', e?.message || e); }
    try {
      const m = await import('./yds_desteler.js?v=2');
      V.desteler = (m.YDS_DESTELER || []).filter(d => d && d.id && Array.isArray(d.kelimeler));
    } catch (e) { console.info('YDS desteleri yüklenmedi:', e?.message || e); }
    const sayac = {};
    for (const q of V.sorular) {
      q.konu = q.konu || bolumKonu(q.bolum);
      QID[q.id] = q;
      if (q.parca) { PSIRA[q.id] = sayac[q.parca] = (sayac[q.parca] ?? -1) + 1; }
      // Tekrar kutusundan (genel oturum) gelince parça da görünsün; ses yok
      const metin = q.parca && V.parcalar[q.parca]?.metin;
      SORU[q.id] = { ...q, yds: true, s: metin ? metin + '\n\n' + q.s : q.s };
    }
    for (const d of V.desteler) DESTE[d.id] = { ...d, yds: true };
    V.hazir = true;
    ctx.yuklendi?.(); // app.js: soru/deste kümesine bağlı önbellekleri sıfırlar
  }

  const bolumSorulari = (bolum, kume) => V.sorular.filter(q => q.bolum === bolum && kume(q.set));
  const pratikMu = s => s === 'ornek' || s === 'pratik';
  const denemeMi = s => typeof s === 'string' && s.startsWith('deneme');

  // Deneme kümeleri: her kümede her bölümün tam sayısı varsa hazır
  function denemeler() {
    const kumeler = {};
    for (const q of V.sorular) if (denemeMi(q.set)) (kumeler[q.set] ||= []).push(q);
    return Object.entries(kumeler).sort((a, b) => a[0].localeCompare(b[0], 'en', { numeric: true })).map(([id, liste]) => {
      const sira = [];
      let hazir = true;
      for (const b of BOLUMLER) {
        const bs = liste.filter(q => q.bolum === b.id);
        if (bs.length !== b.deneme) hazir = false;
        sira.push(...bs);
      }
      return { id, sorular: sira, hazir: hazir && sira.length === DENEME_SORU };
    });
  }
  const denemeAd = id => t('Deneme {0}', [id.replace(/^deneme/, '') || '1']);

  // ---------- görülme sayısı (pratikte yeni soru önce) ----------
  const gorAnahtar = () => 'ingDefter.ydsGorulen.' + S.profil?.id;
  const gorulen = () => { try { return JSON.parse(localStorage.getItem(gorAnahtar()) || '{}'); } catch { return {}; } };
  function gorulduYaz(id) {
    try { const g = gorulen(); g[id] = (g[id] || 0) + 1; localStorage.setItem(gorAnahtar(), JSON.stringify(g)); } catch { /* depolama dolu */ }
  }

  // Havuzdan n soru: parçalı bölümlerde parçalar bütün gelir, sıra korunur
  function sec(liste, n) {
    const g = gorulen();
    const birimler = []; const parcalar = new Map();
    for (const q of liste) {
      if (q.parca) { if (!parcalar.has(q.parca)) { const b = []; parcalar.set(q.parca, b); birimler.push(b); } parcalar.get(q.parca).push(q); } else birimler.push([q]);
    }
    const puan = b => Math.max(...b.map(q => g[q.id] || 0)) + Math.random();
    const sirali = birimler.map(b => [puan(b), b]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    const secilen = [];
    for (const b of sirali) { if (secilen.length >= n) break; secilen.push(...b); }
    return secilen;
  }
  const pratikHavuz = bolum => V.sorular.filter(q => pratikMu(q.set) && (!bolum || q.bolum === bolum));
  function pratik40() {
    const hepsi = [];
    for (const b of BOLUMLER) hepsi.push(...sec(pratikHavuz(b.id), b.pratik));
    return hepsi;
  }
  const bolumHazir = id => pratikHavuz(id).length >= 3;

  // ---------- ortak soru çizimi ----------
  function parcaDugumu(q) {
    const metin = q.parca && V.parcalar[q.parca]?.metin;
    if (!metin) return null;
    const kutu = h('div', { class: 'yds-parca', lang: 'en' });
    const hedef = q.bolum === 'cloze' ? (PSIRA[q.id] ?? -1) + 1 : -1;
    metin.split('\n').forEach(satir => {
      const p = h('p', {});
      satir.split(/(\(\d+\)\s*-{2,})/).forEach(par => {
        const m = /^\((\d+)\)\s*-{2,}$/.exec(par);
        if (m) p.append(h('span', { class: 'yds-bosluk' + (Number(m[1]) === hedef ? ' simdi' : '') }, `(${m[1]}) ______`));
        else if (par) p.append(par);
      });
      kutu.append(p);
    });
    return kutu;
  }
  const harf = i => String.fromCharCode(65 + i);
  const sikIcerik = (i, metin) => [h('b', { class: 'yds-harf' }, harf(i)), h('span', { lang: 'en' }, metin)];
  const soruMetniDugumu = q => h('p', { class: 'soru-metin yds-soru', lang: 'en' }, q.s);

  // ---------- pratik ve tek bölüm ----------
  const sureAnahtar = 'ingDefter.ydsSure';
  const sureliMi = () => localStorage.getItem(sureAnahtar) === '1';
  const sureliYaz = v => { try { localStorage.setItem(sureAnahtar, v ? '1' : '0'); } catch { /* yok say */ } };
  const sureKutusu = () => h('label', { class: 'onay-satir' },
    h('input', { type: 'checkbox', checked: sureliMi(), onchange: e => sureliYaz(e.target.checked) }), ' ' + t('Süre tutulsun'));

  function calis({ baslik, sorular, yeniden, donus = '#/yds' }) {
    let i = 0, dogruSay = 0; const yanlislar = []; const verilen = {}; const bas = Date.now(); const sureli = sureliMi();
    let saat = null, aralik = null;
    const durdur = () => { if (aralik) { clearInterval(aralik); aralik = null; } };

    function goster() {
      const q = sorular[i]; let cevaplandi = false;
      durdur();
      const geri = h('div', { 'aria-live': 'polite' }); const devam = h('button', { class: 'btn tam', hidden: true, onclick: () => { i++; i >= sorular.length ? bitir() : goster(); } }, t('Devam'));
      const dugmeler = q.c.map((c, idx) => h('button', { class: 'sik yds-sik', type: 'button', onclick: () => {
        if (cevaplandi) return; cevaplandi = true;
        const dogru = idx === q.a;
        dugmeler.forEach((d, k) => { d.disabled = true; if (k === q.a) d.classList.add('dogru'); });
        dugmeler[idx].classList.add('secilen');
        if (!dogru) dugmeler[idx].classList.add('yanlis');
        if (dogru) dogruSay++; else { yanlislar.push(q); verilen[q.id] = idx; }
        gorulduYaz(q.id);
        cevapKaydet(q, dogru, c, 'yds', { yalnizYanlis: true });
        geri.replaceChildren(h('div', { class: 'geri-bildirim ' + (dogru ? 'dogru' : 'yanlis') },
          h('b', {}, dogru ? t('Doğru!') : t('Doğrusu: {0}', [`${harf(q.a)}) ${q.c[q.a]}`])), q.ac || ''));
        devam.hidden = false; devam.focus();
      } }, sikIcerik(idx, c)));
      saat = sureli ? h('span', { class: 'yds-saat' }, sureYaz(Date.now() - bas)) : null;
      if (saat) { const s = saat; aralik = setInterval(() => { if (!s.isConnected) return durdur(); s.textContent = sureYaz(Date.now() - bas); }, 1000); }
      ekrana(h('section', { class: 'yds-sayfa' },
        h('div', { class: 'soru-ust' }, h('span', {}, baslik),
          h('span', { class: 'soru-ust-sag' }, saat, h('span', {}, `${i + 1} / ${sorular.length}`),
            h('button', { class: 'oturum-kapat', type: 'button', 'aria-label': t('Oturumu bitir'), title: t('Oturumu bitir'), onclick: () => {
              if (confirm(t('Oturumu bitirmek istediğine emin misin? Cevapladıkların kaydedildi.'))) { sorular = sorular.slice(0, i + (cevaplandi ? 1 : 0)); i = sorular.length; bitir(); }
            } }, '✕'))),
        h('div', { class: 'ilerleme-cubuk' }, h('i', { style: `width:${(i / sorular.length) * 100}%` })),
        h('span', { class: 'rozet' }, bolumAd(q.bolum)),
        parcaDugumu(q), soruMetniDugumu(q), h('div', { class: 'siklar' }, dugmeler), geri, h('div', { class: 'btnler' }, devam)));
    }

    function bitir() {
      durdur();
      const n = sorular.length;
      ekrana(h('section', {},
        h('div', { class: 'kart ortala' },
          h('h1', {}, n ? (dogruSay / n >= 0.8 ? t('Harika gidiyorsun!') : dogruSay / n >= 0.5 ? t('Güzel çalışma!') : t('Zor bir gündü, ama yanlışlar en iyi öğretmen.')) : t('Oturum bitti')),
          h('div', { class: 'seviye-buyuk' }, `${dogruSay}/${n}`),
          sureli ? h('p', { class: 'soluk' }, t('Süre: {0}', [sureYaz(Date.now() - bas)])) : null,
          h('p', { class: 'soluk' }, yanlislar.length ? t('Yanlışların tekrar kutusuna girdi, yarın karşına çıkacak.') : '')),
        yanlislar.length ? h('div', { class: 'kart' }, h('h3', {}, t('Yanlışların')), ...yanlislar.map(q => incelemeSatiri(q, verilen[q.id], null))) : null,
        yeniden ? h('button', { class: 'btn tam', style: 'margin-bottom:10px', onclick: yeniden }, t('Yeni tur')) : null,
        h('a', { class: 'btn hayalet tam', href: donus }, t('YDS ana sayfası'))));
    }
    goster();
  }

  const pratikBaslat = () => calis({ baslik: t('YDS pratik'), sorular: pratik40(), yeniden: pratikBaslat });
  const bolumBaslat = id => calis({ baslik: bolumAd(id), sorular: sec(pratikHavuz(id), 10), yeniden: () => bolumBaslat(id), donus: '#/yds/bolum' });

  // ---------- inceleme (cevap, doğru şık, açıklama) ----------
  function incelemeSatiri(q, verilenIdx, no) {
    const durum = verilenIdx == null ? 'bos' : verilenIdx === q.a ? 'dogru' : 'yanlis';
    const isaret = { bos: '—', dogru: '✓', yanlis: '✗' }[durum];
    return h('details', { class: 'yds-incele ' + durum, open: durum !== 'dogru' && no == null },
      h('summary', {}, h('b', {}, isaret), ' ', no != null ? `${no}. ` : '', bolumAd(q.bolum), h('span', { class: 'soluk' }, ' · ' + q.s.slice(0, 48) + (q.s.length > 48 ? '…' : ''))),
      parcaDugumu(q), soruMetniDugumu(q),
      h('ul', { class: 'yds-sikliste' }, q.c.map((c, i) => h('li', { class: i === q.a ? 'dogru' : i === verilenIdx ? 'yanlis' : '' },
        sikIcerik(i, c), i === q.a ? h('span', { class: 'rozet' }, t('Doğru')) : i === verilenIdx ? h('span', { class: 'rozet kirmizi' }, t('Senin cevabın')) : null))),
      durum === 'bos' ? h('p', { class: 'soluk kucuk' }, t('Boş bıraktın.')) : null,
      q.ac ? h('div', { class: 'geri-bildirim dogru' }, q.ac) : null);
  }

  // ---------- deneme ----------
  const yarimAnahtar = () => 'ingDefter.ydsYarim.' + S.profil?.id;
  function yarimDeneme() {
    try {
      const v = JSON.parse(localStorage.getItem(yarimAnahtar()) || 'null');
      if (!v || Date.now() - v.zaman > YARIM_SAAT || !v.sira?.every(id => QID[id]) || v.sira.length !== DENEME_SORU) return null;
      return v;
    } catch { return null; }
  }
  const yarimSil = () => localStorage.removeItem(yarimAnahtar());

  const gecmisAnahtar = () => 'ingDefter.ydsGecmis.' + S.profil?.id;
  function yerelGecmis() { try { return JSON.parse(localStorage.getItem(gecmisAnahtar()) || '[]'); } catch { return []; } }
  function gecmisEkle(k) {
    try { localStorage.setItem(gecmisAnahtar(), JSON.stringify([k, ...yerelGecmis().filter(x => x.id !== k.id)].slice(0, 40))); } catch { /* depolama dolu */ }
  }

  function puanla(sira, cevap, negatif) {
    const bolum = {}; let d = 0, y = 0, b = 0;
    for (const id of sira) {
      const q = QID[id]; const k = (bolum[q.bolum] ||= [0, 0, 0]);
      const v = cevap[id];
      if (v == null) { b++; k[2]++; } else if (v === q.a) { d++; k[0]++; } else { y++; k[1]++; }
    }
    const net = negatif ? Math.max(0, d - y / 4) : d;
    return { d, y, b, bolum, puan: Math.round(net * DOGRU_PUANI * 100) / 100 };
  }

  function kurallar() {
    const yarim = yarimDeneme(); const liste = denemeler(); const hazirlar = liste.filter(x => x.hazir);
    let negatif = false;
    const gecmis = yerelGecmis();
    const yapilan = new Set(gecmis.map(g => g.set));
    ekrana(h('section', {},
      h('a', { href: '#/yds', class: 'kucuk' }, t('← YDS')),
      h('h1', { style: 'margin-top:10px' }, t('YDS denemesi')),
      yarim ? yarimKarti(yarim) : null,
      h('div', { class: 'kart' },
        h('h3', {}, t('Kurallar')),
        h('ul', { class: 'yds-kurallar' },
          h('li', {}, t('{0} soru, {1} dakika, her sorunun 5 şıkkı var.', [DENEME_SORU, SURE_DK])),
          h('li', {}, t('Her doğru {0} puan; toplam 100 puan.', [sayi(DOGRU_PUANI)])),
          h('li', {}, t('Yanlış cevap doğruyu götürmez (isteğe bağlı olarak açabilirsin).')),
          h('li', {}, t('Soru atlayabilir, işaretleyebilir ve soru listesinden istediğin soruya dönebilirsin.')),
          h('li', {}, t('Cevapların ve açıklamaların sınav bitince gösterilir.')),
          h('li', {}, t('Süre bitince sınav kendiliğinden biter. Yarım bırakırsan kaldığın yerden sürdürebilirsin (süre yalnız sayfa açıkken akar).'))),
        h('label', { class: 'onay-satir' }, h('input', { type: 'checkbox', onchange: e => { negatif = e.target.checked; } }), ' ' + t('4 yanlış 1 doğruyu götürsün')),
        h('p', { class: 'soluk kucuk', style: 'margin:6px 0 0' }, t('Gerçek sınavda bu yok; yalnız denemek istersen.'))),
      h('div', { class: 'kart yds-bilgi' },
        h('h3', {}, t('Gerçek sınav günü (bilgi)')),
        h('p', { class: 'soluk kucuk' }, t('2026 YDS kılavuzuna göre sınav saat 10.00\'dan sonra binaya girilmez; ilk 135 dakika ve son 15 dakika salondan çıkılmaz. Bunlar yalnız bilgi, sitede zorlanmaz.'))),
      hazirlar.length
        ? h('div', {}, ...hazirlar.map(x => h('button', { class: 'btn tam', style: 'margin-bottom:10px', onclick: () => {
          if (yarim && !confirm(t('Yarım kalan deneme silinip yenisi başlasın mı?'))) return;
          sinav(null, x, negatif);
        } }, denemeAd(x.id) + (yapilan.has(x.id) ? ' · ' + t('tekrar çöz') : ''))))
        : h('div', { class: 'kart' }, h('p', { class: 'soluk' }, t('Denemeler hazırlanıyor, birazdan burada olacak.')))));
  }

  function yarimKarti(yarim) {
    const dolu = Object.keys(yarim.cevap || {}).length;
    return h('div', { class: 'kart vurgu-sari' },
      h('h3', {}, t('⏸️ Yarım kalan deneme')),
      h('p', { class: 'soluk kucuk' }, t('{0}: {1}/{2} soru cevaplandı, kalan süre {3}.', [denemeAd(yarim.set), dolu, DENEME_SORU, sureYaz(SURE_DK * 60000 - yarim.harcanan)])),
      h('div', { class: 'btnler' },
        h('button', { class: 'btn', style: 'flex:1', onclick: () => sinav(yarim) }, t('Sürdür')),
        h('button', { class: 'btn hayalet', onclick: () => { if (confirm(t('Yarım kalan deneme silinsin mi?'))) { yarimSil(); sayfa(location.hash.split('/')[2]); } } }, t('Bırak'))));
  }

  // devam: kayıtlı durum; yoksa kume + negatif ile yeni sınav
  function sinav(devam, kume, negatif = false) {
    const d = devam || { id: yeniKimlik(), set: kume.id, sira: kume.sorular.map(q => q.id), cevap: {}, isaret: [], i: 0, harcanan: 0, negatif, zaman: Date.now() };
    const Q = d.sira.map(id => QID[id]);
    const MAX_TIK = 5000; // visibilitychange gelmeden sayfa donarsa tek seferde eklenecek üst sınır (ms)
    let sonTik = Date.now(), gizli = document.hidden, bitti = false, saat = null, sayac = 0;
    const kaydet = () => { if (bitti) return; d.zaman = Date.now(); try { localStorage.setItem(yarimAnahtar(), JSON.stringify(d)); } catch { /* depolama dolu */ } };
    const kalan = () => SURE_DK * 60000 - d.harcanan;
    const ekle = n => { if (!gizli) d.harcanan += Math.min(Math.max(0, n - sonTik), MAX_TIK); sonTik = n; };
    const say = () => {
      const n = Date.now();
      if (document.hidden !== gizli) {
        if (document.hidden) { ekle(n); gizli = true; kaydet(); }
        else { gizli = false; sonTik = n; }
      } else ekle(n);
    };
    const gorunurluk = () => say();
    document.addEventListener('visibilitychange', gorunurluk);
    const temizle = () => { clearInterval(aralik); document.removeEventListener('visibilitychange', gorunurluk); };
    const aralik = setInterval(() => {
      if (bitti) return temizle();
      if (!saat?.isConnected) { say(); kaydet(); return temizle(); } // başka sayfaya geçildi
      say();
      if (kalan() <= 0) return bitir(true);
      saat.textContent = sureYaz(kalan());
      saat.classList.toggle('az', kalan() < 5 * 60000);
      if (++sayac % 10 === 0) kaydet();
    }, 1000);
    kaydet();

    const cevaplanan = () => Object.keys(d.cevap).length;
    function ust(yer) {
      saat = h('b', { class: 'yds-saat' + (kalan() < 5 * 60000 ? ' az' : '') }, sureYaz(kalan()));
      return h('div', { class: 'yds-ust' },
        h('div', {}, h('span', { class: 'yds-no' }, yer === 'liste' ? t('Soru listesi') : `${d.i + 1} / ${DENEME_SORU}`),
          yer === 'soru' ? h('span', { class: 'soluk kucuk' }, ' · ' + bolumAd(Q[d.i].bolum)) : null),
        h('div', { class: 'yds-ust-sag' }, saat,
          h('button', { class: 'btn ikincil yds-mini', type: 'button', onclick: () => yer === 'liste' ? goster() : liste() }, yer === 'liste' ? t('Soruya dön') : t('Liste'))));
    }

    function goster() {
      const q = Q[d.i]; const secili = d.cevap[q.id]; const isaretli = d.isaret.includes(q.id);
      const git = k => { d.i = Math.max(0, Math.min(DENEME_SORU - 1, k)); kaydet(); goster(); };
      const dugmeler = q.c.map((c, idx) => h('button', { class: 'sik yds-sik' + (secili === idx ? ' secili' : ''), type: 'button', 'aria-pressed': secili === idx ? 'true' : 'false', onclick: () => {
        if (d.cevap[q.id] === idx) delete d.cevap[q.id]; else d.cevap[q.id] = idx; // aynı şıkka tekrar basınca boşa döner
        kaydet(); goster();
      } }, sikIcerik(idx, c)));
      ekrana(h('section', { class: 'yds-sayfa', 'data-odak': true, 'data-soru': d.i }, ust('soru'),
        h('div', { class: 'ilerleme-cubuk' }, h('i', { style: `width:${(cevaplanan() / DENEME_SORU) * 100}%` })),
        parcaDugumu(q), soruMetniDugumu(q), h('div', { class: 'siklar' }, dugmeler),
        h('div', { class: 'btnler yds-gezin' },
          h('button', { class: 'btn ikincil', type: 'button', disabled: d.i === 0, onclick: () => git(d.i - 1) }, t('← Önceki')),
          h('button', { class: 'btn ikincil' + (isaretli ? ' yds-isaretli' : ''), type: 'button', onclick: () => {
            d.isaret = isaretli ? d.isaret.filter(x => x !== q.id) : [...d.isaret, q.id]; kaydet(); goster();
          } }, isaretli ? t('🚩 İşaretli') : t('🏳️ İşaretle')),
          d.i < DENEME_SORU - 1 ? h('button', { class: 'btn', type: 'button', onclick: () => git(d.i + 1) }, secili == null ? t('Atla →') : t('Sonraki →'))
            : h('button', { class: 'btn', type: 'button', onclick: liste }, t('Listeye git'))),
        h('div', { class: 'btnler' }, h('button', { class: 'btn hayalet tam', type: 'button', onclick: cik }, t('Yarım bırak, sonra devam ederim')))));
    }

    function liste() {
      const bos = DENEME_SORU - cevaplanan();
      const dugme = (q, k) => h('button', { type: 'button', class: 'yds-hucre' + (d.cevap[q.id] != null ? ' dolu' : '') + (d.isaret.includes(q.id) ? ' isaretli' : '') + (k === d.i ? ' simdi' : ''),
        'aria-label': t('{0}. soru', [k + 1]), onclick: () => { d.i = k; kaydet(); goster(); } }, k + 1);
      // bölüm bölüm gruplar
      const gruplar = BOLUMLER.map(b => ({ b, k: Q.map((q, k) => [q, k]).filter(([q]) => q.bolum === b.id) })).filter(g => g.k.length);
      ekrana(h('section', { class: 'yds-sayfa', 'data-odak': true }, ust('liste'),
        h('p', { class: 'soluk kucuk' }, t('{0} cevaplı · {1} boş · {2} işaretli', [cevaplanan(), bos, d.isaret.length])),
        ...gruplar.map(g => h('div', { class: 'yds-grup' }, h('div', { class: 'kucuk soluk' }, bolumAd(g.b.id)), h('div', { class: 'yds-izgara' }, g.k.map(([q, k]) => dugme(q, k))))),
        h('div', { class: 'yds-aciklama kucuk soluk' }, h('span', { class: 'yds-hucre dolu' }, ''), ' ' + t('cevaplı'), ' ', h('span', { class: 'yds-hucre isaretli' }, ''), ' ' + t('işaretli'), ' ', h('span', { class: 'yds-hucre' }, ''), ' ' + t('boş')),
        h('div', { class: 'btnler' },
          h('button', { class: 'btn tam', type: 'button', onclick: () => {
            const msg = bos ? t('{0} soru boş. Sınavı bitirmek istediğine emin misin?', [bos]) : t('Sınavı bitirmek istediğine emin misin?');
            if (confirm(msg)) bitir(false);
          } }, t('Sınavı bitir')),
          h('button', { class: 'btn hayalet tam', type: 'button', onclick: cik }, t('Yarım bırak, sonra devam ederim')))));
    }

    function cik() { say(); kaydet(); bitti = true; temizle(); if (location.hash === '#/yds') sayfa(); else location.hash = '#/yds'; }

    function bitir(sureBitti) {
      if (bitti) return; say(); bitti = true; temizle(); yarimSil();
      const sonuc = puanla(d.sira, d.cevap, d.negatif);
      const sure = Math.min(d.harcanan, SURE_DK * 60000);
      const kayit = { id: d.id, set: d.set, zaman: Date.now(), puan: sonuc.puan, d: sonuc.d, y: sonuc.y, b: sonuc.b, sure: Math.round(sure / 1000),
        negatif: d.negatif ? 1 : 0, bolum: sonuc.bolum, sira: d.sira, cevap: d.cevap, isaret: d.isaret };
      gecmisEkle(kayit);
      // Cevaplanan her soru kaydedilir (hedef, seri, yarış); kutuya yalnız yanlışlar ve kutuda bekleyen doğrular girer. Sonuç kaydı: yds-sonuc.
      const toplu = [];
      for (const q of Q) {
        const v = d.cevap[q.id]; if (v == null) continue;
        const dogru = v === q.a;
        cevapKaydet(q, dogru, q.c[v], 'yds', { yalnizYanlis: true, toplu });
      }
      toplu.push({ tip: 'cevap', satir: { istemci_id: d.id, profil: S.profil.id, soru_id: ('yds:' + d.set).slice(0, 40), konu: 'yds_deneme', dogru: sonuc.puan >= 50,
        verilen: [sonuc.puan, sonuc.d, sonuc.y, sonuc.b, kayit.sure, kayit.negatif].join('|'), kaynak: 'yds-sonuc', zaman: new Date(kayit.zaman).toISOString() } });
      yaz(...toplu);
      sonucEkrani(kayit, sureBitti);
    }

    goster();
  }

  // ---------- sonuç ----------
  function sonucEkrani(k, sureBitti = false) {
    let filtre = k.y ? 'yanlis' : 'hepsi';
    const liste = h('div');
    const cizIncele = () => {
      const q = k.sira.map(id => QID[id]).filter(Boolean);
      const satirlar = [];
      q.forEach((s, i) => {
        const v = k.cevap?.[s.id]; const durum = v == null ? 'bos' : v === s.a ? 'dogru' : 'yanlis';
        if (filtre === 'hepsi' || filtre === durum) satirlar.push(incelemeSatiri(s, v, i + 1));
      });
      liste.replaceChildren(...(satirlar.length ? satirlar : [h('p', { class: 'soluk' }, t('Bu filtrede soru yok.'))]));
    };
    const chip = (id, ad) => h('button', { type: 'button', class: 'yds-chip' + (filtre === id ? ' aktif' : ''), onclick: e => {
      filtre = id; e.target.parentNode.querySelectorAll('.yds-chip').forEach(c => c.classList.toggle('aktif', c === e.target)); cizIncele();
    } }, ad);
    const bolumler = BOLUMLER.filter(b => k.bolum?.[b.id]);
    const zayif = bolumler.map(b => { const [d, y, bo] = k.bolum[b.id]; return { b, oran: d / (d + y + bo) }; })
      .filter(x => bolumHazir(x.b.id)).sort((a, b) => a.oran - b.oran)[0];
    const detayli = !!k.bolum && !!k.cevap && k.sira?.every(id => QID[id]);
    ekrana(h('section', {},
      h('a', { href: '#/yds', class: 'kucuk' }, t('← YDS')),
      h('div', { class: 'kart ortala' },
        sureBitti ? h('p', { class: 'hata' }, t('Süre bitti.')) : null,
        h('p', { class: 'soluk kucuk' }, denemeAd(k.set) + ' · ' + new Date(k.zaman).toLocaleDateString(dilLocale())),
        h('div', { class: 'seviye-buyuk' }, sayi(k.puan)), h('p', { class: 'soluk' }, t('100 üzerinden')),
        h('p', {}, h('b', {}, t('{0} doğru', [k.d])), ' · ', h('b', {}, t('{0} yanlış', [k.y])), ' · ', h('b', {}, t('{0} boş', [k.b]))),
        h('p', { class: 'soluk kucuk' }, t('Süre: {0}', [sureYaz(k.sure * 1000)]) + (k.negatif ? ' · ' + t('4 yanlış 1 doğruyu götürdü') : ''))),
      bolumler.length ? h('div', { class: 'kart' }, h('h3', {}, t('Bölümler')),
        h('ul', { class: 'liste' }, bolumler.map(b => { const [d, y, bo] = k.bolum[b.id];
          return satirCubuk(bolumAd(b.id), d / (d + y + bo), `${d}/${y}/${bo}`); })),
        h('p', { class: 'soluk kucuk', style: 'margin:8px 0 0' }, t('Doğru / yanlış / boş'))) : null,
      zayif && zayif.oran < 1 ? h('button', { class: 'btn tam', style: 'margin-bottom:12px', onclick: () => bolumBaslat(zayif.b.id) }, t('En zayıf bölümü çalış: {0}', [bolumAd(zayif.b.id)])) : null,
      detayli ? h('div', { class: 'kart' }, h('h3', {}, t('Sorular ve açıklamalar')),
        h('div', { class: 'yds-chipler' }, chip('hepsi', t('Hepsi')), chip('yanlis', t('Yanlış')), chip('bos', t('Boş')), chip('dogru', t('Doğru'))), liste) : null,
      h('a', { class: 'btn ikincil tam', style: 'margin-bottom:10px', href: '#/yds/puan' }, t('Puanlarım')),
      h('a', { class: 'btn hayalet tam', href: '#/yds' }, t('YDS ana sayfası'))));
    if (detayli) cizIncele();
  }

  // ---------- puanlarım ----------
  async function sunucuSonuclari() {
    try {
      const { data, error } = await sb.from('ing_cevaplar').select('istemci_id,soru_id,verilen,zaman').eq('profil', S.profil.id).eq('kaynak', 'yds-sonuc').order('zaman', { ascending: false }).limit(60);
      if (error || !data) return [];
      return data.map(r => { const [puan, d, y, b, sure, neg] = String(r.verilen || '').split('|').map(Number);
        return { id: r.istemci_id, set: String(r.soru_id).replace(/^yds:/, ''), zaman: Date.parse(r.zaman), puan, d, y, b, sure, negatif: neg || 0 }; })
        .filter(x => Number.isFinite(x.puan));
    } catch { return []; }
  }

  function grafik(kayitlar) {
    const veri = [...kayitlar].reverse().slice(-12); // eskiden yeniye
    const W = 320, Hh = 150, sol = 26, alt = 20, ust = 10;
    const n = veri.length, genis = (W - sol) / Math.max(n, 1);
    const ns = 'http://www.w3.org/2000/svg';
    const el = (ad, ozellik, metin) => { const e = document.createElementNS(ns, ad); for (const [a, v] of Object.entries(ozellik)) e.setAttribute(a, v); if (metin != null) e.textContent = metin; return e; };
    const svg = el('svg', { viewBox: `0 0 ${W} ${Hh}`, class: 'yds-grafik', role: 'img', 'aria-label': t('Deneme puanları grafiği') });
    for (const v of [0, 25, 50, 75, 100]) {
      const y = ust + (Hh - ust - alt) * (1 - v / 100);
      svg.append(el('line', { x1: sol, x2: W, y1: y, y2: y, stroke: 'var(--cizgi)', 'stroke-width': 1 }), el('text', { x: sol - 4, y: y + 3, 'text-anchor': 'end', 'font-size': 9, fill: 'var(--ikinci)' }, v));
    }
    veri.forEach((k, i) => {
      const yuk = (Hh - ust - alt) * Math.min(100, k.puan) / 100, bw = Math.min(26, genis * 0.6), x = sol + genis * i + (genis - bw) / 2;
      svg.append(el('rect', { x, y: Hh - alt - yuk, width: bw, height: Math.max(yuk, 1), rx: 3, fill: k.puan >= 50 ? 'var(--ana)' : 'var(--h8)' }),
        el('text', { x: x + bw / 2, y: Hh - alt - yuk - 3, 'text-anchor': 'middle', 'font-size': 9, fill: 'var(--yazi)' }, Math.round(k.puan)),
        el('text', { x: x + bw / 2, y: Hh - 6, 'text-anchor': 'middle', 'font-size': 8, fill: 'var(--ikinci)' }, new Date(k.zaman).toLocaleDateString(dilLocale(), { day: 'numeric', month: 'numeric' })));
    });
    return svg;
  }

  async function sayfaPuan() {
    ekrana(h('section', {}, h('a', { href: '#/yds', class: 'kucuk' }, t('← YDS')), h('p', { class: 'bos' }, t('Yükleniyor…'))));
    const yerel = yerelGecmis(); const sunucu = await sunucuSonuclari();
    if (!location.hash.startsWith('#/yds/puan')) return;
    const kimlikler = new Set(yerel.map(x => x.id));
    const hepsi = [...yerel, ...sunucu.filter(x => !kimlikler.has(x.id))].sort((a, b) => b.zaman - a.zaman);
    const enIyi = hepsi.length ? Math.max(...hepsi.map(x => x.puan)) : 0;
    ekrana(h('section', {},
      h('a', { href: '#/yds', class: 'kucuk' }, t('← YDS')),
      h('h1', { style: 'margin-top:10px' }, t('Puanlarım')),
      hepsi.length ? h('div', {},
        h('div', { class: 'kart' },
          h('p', { class: 'soluk kucuk' }, t('{0} deneme · en yüksek puan {1}', [hepsi.length, sayi(enIyi)])), grafik(hepsi)),
        h('div', { class: 'kart' }, h('h3', {}, t('Denemelerim')),
          h('ul', { class: 'liste' }, hepsi.map(k => h('li', {},
            h('span', {}, h('b', {}, sayi(k.puan)), ' · ', denemeAd(k.set), h('div', { class: 'kucuk soluk' },
              new Date(k.zaman).toLocaleDateString(dilLocale()) + ' · ' + t('{0} doğru, {1} yanlış, {2} boş', [k.d, k.y, k.b]) + ' · ' + sureYaz(k.sure * 1000))),
            k.cevap ? h('button', { class: 'btn ikincil yds-mini', type: 'button', onclick: () => sonucEkrani(k) }, t('İncele')) : null)))))
        : h('div', { class: 'kart' }, h('p', { class: 'soluk' }, t('Henüz deneme çözmedin. İlk denemeden sonra puanların burada görünür.')),
          h('a', { class: 'btn', href: '#/yds/deneme' }, t('Denemeye git')))));
  }

  // ---------- kelimeler ----------
  function sayfaKelime() {
    ekrana(h('section', {},
      h('a', { href: '#/yds', class: 'kucuk' }, t('← YDS')),
      h('h1', { style: 'margin-top:10px' }, t('YDS kelimeleri')),
      h('p', { class: 'soluk' }, t('Sınavda sık çıkan kelimeler. Destedeki kelimeleri ekle, kelime tekrarında sorulur.')),
      V.desteler.length ? h('div', { class: 'kart' }, h('ul', { class: 'liste' }, V.desteler.map(d => { const n = ekliSayi(d);
        return satirCubuk(d.ad, n / d.kelimeler.length, `${n}/${d.kelimeler.length}`, `#/deste/${d.id}`); })))
        : h('div', { class: 'kart' }, h('p', { class: 'soluk' }, t('Kelime desteleri hazırlanıyor.')))));
  }

  // ---------- tek bölüm seçimi ----------
  function sayfaBolum() {
    ekrana(h('section', {},
      h('a', { href: '#/yds', class: 'kucuk' }, t('← YDS')),
      h('h1', { style: 'margin-top:10px' }, t('Tek bölüm çalış')),
      h('p', { class: 'soluk' }, t('Bir bölüm seç, 10 soru gelsin. Her cevaptan sonra açıklamayı görürsün.')),
      sureKutusu(),
      h('div', { class: 'kart', style: 'margin-top:12px' }, h('ul', { class: 'liste' }, BOLUMLER.map(b => {
        const n = pratikHavuz(b.id).length; const hazir = bolumHazir(b.id);
        return h('li', {}, h('span', {}, h('b', {}, bolumAd(b.id)), h('div', { class: 'kucuk soluk' }, hazir ? t('{0} soru hazır', [n]) : t('Hazırlanıyor'))),
          hazir ? h('button', { class: 'btn ikincil yds-mini', type: 'button', onclick: () => bolumBaslat(b.id) }, t('Başla')) : null);
      })))));
  }

  // ---------- ana sayfa ----------
  function sayfaAna() {
    const yarim = yarimDeneme(); const hazirDeneme = denemeler().filter(x => x.hazir).length;
    const pratikN = pratikHavuz().length;
    ekrana(h('section', {},
      h('h1', {}, t('YDS hazırlık')),
      h('p', { class: 'soluk' }, t('Özgün sorularla YDS çalış: pratik, tek bölüm ve 80 soruluk deneme. Yanlışların tekrar kutusuna girer.')),
      yarim ? yarimKarti(yarim) : null,
      h('div', { class: 'kart' },
        h('h3', {}, t('Pratik yap')),
        h('p', { class: 'soluk kucuk' }, t('Bölümlerden karışık 40 soru. Her cevaptan sonra doğru şık ve açıklama.')),
        pratikN >= 10 ? [sureKutusu(), h('button', { class: 'btn tam', style: 'margin-top:12px', onclick: pratikBaslat }, t('Pratik yap (40 soru)'))]
          : h('p', { class: 'rozet sari' }, t('Hazırlanıyor'))),
      h('a', { class: 'kart yds-baglanti', href: '#/yds/bolum' }, h('b', {}, t('Tek bölüm çalış')), h('span', { class: 'soluk kucuk' }, t('Bir bölüm seç, 10 soru çöz'))),
      h('a', { class: 'kart yds-baglanti', href: '#/yds/deneme' }, h('b', {}, t('Deneme sınavı')),
        h('span', { class: 'soluk kucuk' }, hazirDeneme ? t('{0} soru, {1} dakika', [DENEME_SORU, SURE_DK]) : t('Hazırlanıyor'))),
      h('a', { class: 'kart yds-baglanti', href: '#/yds/kelime' }, h('b', {}, t('YDS kelimeleri')), h('span', { class: 'soluk kucuk' }, V.desteler.length ? t('{0} deste', [V.desteler.length]) : t('Hazırlanıyor'))),
      h('a', { class: 'kart yds-baglanti', href: '#/yds/puan' }, h('b', {}, t('Puanlarım')), h('span', { class: 'soluk kucuk' }, t('Geçmiş denemeler ve grafik')))));
  }

  // Ana sayfadaki küçük kart
  function anaKart() {
    if (!acik()) return null;
    const yarim = yarimDeneme();
    return h('a', { class: 'kart yds-baglanti', href: '#/yds', style: 'margin-bottom:14px' },
      h('b', {}, yarim ? 'YDS · ' + t('Yarım kalan denemene devam et') : t('YDS hazırlık')),
      h('span', { class: 'soluk kucuk' }, t('Pratik, tek bölüm, deneme, kelimeler')));
  }

  async function sayfa(alt) {
    if (!acik()) { location.hash = '#/'; return; }
    await hazirla();
    if (alt === 'bolum') return sayfaBolum();
    if (alt === 'deneme') return kurallar();
    if (alt === 'kelime') return sayfaKelime();
    if (alt === 'puan') return sayfaPuan();
    return sayfaAna();
  }

  // Yönetici paneli: profil başına Otomatik / Açık / Kapalı
  function yoneticiKutusu(p, rpcCagir) {
    const sec = h('select', { 'aria-label': `${p.ad} YDS`, onchange: async e => {
      const { error } = await rpcCagir(p, e.target.value);
      if (error) { e.target.value = p.yds || 'otomatik'; return toast(error.message); }
      p.yds = e.target.value === 'otomatik' ? null : e.target.value; if (S.profil?.id === p.id) S.profil.yds = p.yds;
      toast(`${p.ad}: YDS ${{ otomatik: 'otomatik', acik: 'açık', kapali: 'kapalı' }[e.target.value]}`);
    } }, [['otomatik', 'Otomatik (B1 ve üstü görür)'], ['acik', 'Açık'], ['kapali', 'Kapalı']].map(([v, ad]) => h('option', { value: v, selected: (p.yds || 'otomatik') === v }, ad)));
    return h('div', { class: 'kural-kutu', style: 'margin-top:14px' }, h('b', {}, 'YDS hazırlık bölümü'), h('div', { style: 'margin-top:6px' }, sec));
  }

  return { hazirla, acik, sayfa, anaKart, yoneticiKutusu, bolumAd, yarimDeneme };
}
