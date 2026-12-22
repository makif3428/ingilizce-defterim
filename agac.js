// Görev kitabı taslak sayfası (#15). Sitenin geri kalanından bağımsız.
// Sol panel: seviyeler (A1–C1) ve altında konu aileleri, okuma ve kelime;
// seviyeye girmeyenler (mesleki dil, seviye sınavı, kaynaklar) kendi listelerinde.
import { t } from './dil.js?v=5';
import { KAYNAKLAR, BOLUMLER, GOREVLER, kilitAcik } from './agac-veri.js?v=2';
import { ESLEME } from './agac-esleme.js?v=3';
import { YENI_SORULAR } from './agac-sorular.js?v=13';
import { DERSLER } from './agac-dersler.js?v=6';
import { DETAYLI_DERSLER } from './agac-detayli.js?v=6';
import { KONULAR, SEVIYELER, TUM_SORULAR } from './sorular.js?v=18';
import { SBS_SORULAR, BECERILER } from './sbs_sorular.js?v=6';
import { ceviriNormal, ceviriEsit, yazNormal, yakinCevap, yazimHatasi, bilinenKur } from './ceviri.js?v=10';
import { OKUMALAR } from './okuma.js?v=9';
import { DESTELER } from './desteler.js?v=6';
import { MESLEKI_ALANLAR, MESLEKI_SORULAR, MESLEKI_DESTELER } from './mesleki.js?v=5';

// ---------- yardımcılar ----------
function h(etiket, ozellik = {}, ...cocuklar) {
  const el = document.createElement(etiket);
  for (const [k, v] of Object.entries(ozellik)) {
    if (v === null || v === undefined || v === false) continue;
    if (k.startsWith('on')) {
      el.addEventListener(k.slice(2), v);
    } else {
      el.setAttribute(k, v);
    }
  }
  for (const c of cocuklar.flat()) {
    if (c === null || c === undefined || c === false) continue;
    el.append(c.nodeType ? c : document.createTextNode(c));
  }
  return el;
}
// Okuma metnindeki [kalıp] işaretlerini vurgula
function kalipliMetin(metin) {
  const parcalar = metin.split(/(\[[^\]]+\])/);
  return parcalar.map(p => (p.startsWith('[') ? h('mark', {}, p.slice(1, -1)) : p));
}

const GOREV = Object.fromEntries(GOREVLER.map(g => [g.id, g]));
const BOLUM = Object.fromEntries(BOLUMLER.map(b => [b.id, b]));
const TIP_AD = { mc: 'şıklı', yaz: 'yazmalı', cevir: 'çeviri', sira: 'sıralama' };

// ---------- soruları görevlere dağıt ----------
const gramerSorulari = [
  ...TUM_SORULAR.map(q => ({ ...q, kay: 'pratik' })),
];
// Seviye sınavının (SBS) soruları görevlere girmez: sınavda sorulan soru önceden görülmüş olmasın.
const gorevSorulari = Object.fromEntries(GOREVLER.map(g => [g.id, []]));
for (const q of gramerSorulari) {
  const hedef = GOREV[ESLEME[q.id]] ? ESLEME[q.id] : GOREVLER.find(g => g.eski === q.konu)?.id;
  if (hedef) gorevSorulari[hedef].push(q);
}
// Sitede olmayan görevler için yazılan sorular (agac-sorular.js, her biri kendi görevini taşır)
for (const q of YENI_SORULAR) {
  if (gorevSorulari[q.gorev]) gorevSorulari[q.gorev].push({ ...q, kay: 'yeni' });
}
const acar = Object.fromEntries(GOREVLER.map(g => [g.id, []]));
for (const g of GOREVLER) {
  for (const [o, tur] of g.on) acar[o].push([g.id, tur]);
}

// ---------- ilerleme ----------
// ilerleme[gorevId] = { tamam, enIyi, son, toplam, tarih }
// Sitenin Görevler sekmesinde açıldıysa (kitapAc, app.js) ilerleme profile bağlıdır: cevaplar ve görev sonuçları
// sitenin kendi kaydına (ing_cevaplar, çevrimdışı kuyruk) gider, app.js'teki window.ingKopru üzerinden.
// Tek başına açılırsa (agac.html) eski taslak davranışı: yalnız bu tarayıcıda.
let kopru = null;
const ILERLEME_ANAHTAR = 'agacTaslak.ilerleme';
const GECME_ORANI = 0.8;
let ilerleme = {};
let yeniAcilan = new Set();
const tamamMi = id => !!ilerleme[id]?.tamam;
// tamam: bitti · acik: bütün sert ön koşulları bitti · kilitli: bitmemiş sert ön koşulu var
// Sitede açıldıysa kişinin seviyesinin altındaki görevler baştan açıktır ve ön koşul olarak geçilmiş sayılır
// (bitti sayılmaz; isteyen çözer). Örn. B1 profil A1-A2'yi kilitsiz görür, B1'e doğrudan girer.
let profilSeviye = null;
const altta = id => !!profilSeviye && SEVIYELER.indexOf(GOREV[id].sev) < SEVIYELER.indexOf(profilSeviye);
const gecildi = id => tamamMi(id) || altta(id);
function durum(id) {
  if (tamamMi(id)) return 'tamam';
  if (altta(id)) return 'acik';
  return kilitAcik(GOREV[id], gecildi) ? 'acik' : 'kilitli';
}
function ilerlemeKaydet() {
  if (kopru) return;
  localStorage.setItem(ILERLEME_ANAHTAR, JSON.stringify(ilerleme));
}

// ---------- seçim ----------
// secim.tur:
//   'bolum'    : { sev, id }  — seviyenin bir konu ailesi (ağaç açılır)
//   'gorev'    : { id }       — tek görev; seviyesi ve ailesi görevden gelir
//   'okumalar' : { sev }      — seviyenin okuma metinleri; 'okuma' : { id }
//   'desteler' : { sev }      — seviyenin kelime desteleri; 'deste' : { id }
//   'diger'    : { id }       — seviyesiz listeler
const SEVIYE_LISTESI = SEVIYELER.filter(s => GOREVLER.some(g => g.sev === s));
const sonrakiSeviye = sev => SEVIYE_LISTESI[SEVIYE_LISTESI.indexOf(sev) + 1] || null;
const seviyeGorevleri = (sev, bolumId) => GOREVLER.filter(g => g.sev === sev && (!bolumId || g.b === bolumId));
// Çeviri çizim anında t(d.ad) ile alınır (modül yüklenirken dil henüz seçilmemiştir)
const DIGER = [
  { id: 'mesleki', ad: 'Mesleki dil', ikon: '💼' },
  { id: 'sbs_k', ad: 'Seviye sınavı: kelime', ikon: '🔤' },
  { id: 'sbs_c', ad: 'Seviye sınavı: cümle kurma', ikon: '🧩' },
  { id: 'kaynak', ad: 'Kaynaklar', ikon: '📚' },
];

const ESKI_ANAHTAR = 'agacTaslak.secim2';
const VARSAYILAN_SECIM = { tur: 'bolum', sev: 'A1', id: 'temel' };
const secimAnahtari = () => {
  const pid = kopru?.profilId?.();
  return pid ? `${ESKI_ANAHTAR}.${pid}` : ESKI_ANAHTAR;
};
let secim = { ...VARSAYILAN_SECIM };
const kaydet = () => localStorage.setItem(secimAnahtari(), JSON.stringify(secim));

// Kitabın düğümleri kitapAc'ta kurulur (sitede her açılışta yeniden)
let yan, baslik, kaydir, ayrinti, pencere, kitapKutusu;
let acanOdak = null; // pencere açılmadan önce odaktaki düğme: kapanınca odak ona döner

// Sitenin içindeyken okuma, deste, mesleki dil ve seviye sınavı sitenin kendi sayfalarında açılır
// (burada cevaplı liste olarak gösterilmez; seviye sınavının cevapları da görünmez).
const SITE_SAYFASI = { mesleki: '#/mesleki', sbs_k: '#/sbs', sbs_c: '#/sbs' };
function sec(yeni) {
  if (kopru) {
    const hedef = yeni.tur === 'okuma' ? `#/okuma/${yeni.id}` : yeni.tur === 'deste' ? `#/deste/${yeni.id}`
      : yeni.tur === 'diger' ? SITE_SAYFASI[yeni.id] : null;
    if (hedef) return kopru.git(hedef);
  }
  secim = yeni;
  kaydet();
  hepsiniCiz();
}
// Şu an hangi seviye ve hangi aile açık
function gorunum() {
  if (secim.tur === 'gorev') {
    const g = GOREV[secim.id];
    return { sev: g.sev, bolum: g.b };
  }
  if (secim.tur === 'okuma') return { sev: OKUMALAR.find(o => o.id === secim.id)?.sev, liste: 'okumalar' };
  if (secim.tur === 'deste') return { sev: DESTELER.find(d => d.id === secim.id)?.sev, liste: 'desteler' };
  if (secim.tur === 'okumalar' || secim.tur === 'desteler') return { sev: secim.sev, liste: secim.tur };
  if (secim.tur === 'bolum') return { sev: secim.sev, bolum: secim.id };
  return {};
}

// ---------- sol panel ----------
// Dar ekranda menü ağacın üstünde durur: menüden seçim yapınca ağaca kaydırılır
function yanOge(aktif, ikon, ad, alt, renk, onclick) {
  const tikla = () => {
    onclick();
    if (baslik?.isConnected && window.matchMedia('(max-width: 1150px)').matches) baslik.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return h('button', { type: 'button', class: `oge${aktif ? ' aktif' : ''}`, style: renk ? `--renk:${renk}` : null, onclick: tikla },
    h('span', { class: 'oge-ikon' }, ikon),
    h('span', { class: 'oge-ad' }, ad),
    alt ? h('span', { class: 'oge-alt' }, alt) : null);
}

function yanCiz() {
  const v = gorunum();
  const bloklar = SEVIYE_LISTESI.map(sev => {
    // Açık seviyenin başlığına yeniden basınca seviye kapanır (seçim ve sağdaki ağaç yerinde kalır)
    const acik = sev === v.sev && !secim.kapali;
    const tikla = () => sev === v.sev
      ? sec({ ...secim, kapali: !secim.kapali })
      : sec({ tur: 'bolum', sev, id: BOLUMLER.find(b => seviyeGorevleri(sev, b.id).length).id });
    const blok = h('div', { class: `seviye${acik ? ' acik' : ''}` },
      h('button', { type: 'button', class: 'seviye-baslik', 'aria-expanded': acik ? 'true' : 'false', onclick: tikla },
        h('b', {}, sev),
        h('span', {}, t('{0} görev', [seviyeGorevleri(sev).length])),
        h('span', { class: 'ok' }, acik ? '▾' : '▸')));
    if (!acik) return blok;
    for (const b of BOLUMLER) {
      const n = seviyeGorevleri(sev, b.id).length;
      if (!n) continue;
      const biten = seviyeGorevleri(sev, b.id).filter(g => tamamMi(g.id)).length;
      blok.append(yanOge(v.bolum === b.id, b.ikon, b.ad, `${biten}/${n}`, b.renk, () => sec({ tur: 'bolum', sev, id: b.id })));
    }
    const ok = OKUMALAR.filter(o => o.sev === sev).length;
    const de = DESTELER.filter(d => d.sev === sev).length;
    if (ok) blok.append(yanOge(v.liste === 'okumalar', '📖', t('Okuma'), `${ok}`, '#8b7a62', () => sec({ tur: 'okumalar', sev })));
    if (de) blok.append(yanOge(v.liste === 'desteler', '🃏', t('Kelime'), `${de}`, '#8b7a62', () => sec({ tur: 'desteler', sev })));
    return blok;
  });
  yan.replaceChildren(
    ...bloklar,
    h('div', { class: 'ayrac' }, t('Seviyesiz')),
    ...DIGER.filter(d => d.id !== 'mesleki' || !kopru?.meslekiAcik || kopru.meslekiAcik()).map(d => yanOge(secim.tur === 'diger' && secim.id === d.id, d.ikon, t(d.ad), null, null, () => sec({ tur: 'diger', id: d.id }))),
    ...(kopru ? [] : [h('button', { type: 'button', class: 'sifirla', onclick: () => ilerlemeSifirla() }, t('İlerlemeyi sıfırla'))]));
}

// ---------- aile ağacı ----------
// Seçili seviyenin bu ailedeki görevleri tam renk; bir sonraki seviyede sıradaki görevler soluk.
// Soluk göreve tıklayınca o seviyenin aynı ailesi açılır.
function agacGorevleri(sev, bolumId) {
  const simdi = seviyeGorevleri(sev, bolumId);
  const sonraki = sonrakiSeviye(sev);
  if (!sonraki) return { simdi, siradaki: [] };
  const ids = new Set(simdi.map(g => g.id));
  const adaylar = seviyeGorevleri(sonraki, bolumId);
  // Önce bu seviyedeki görevlere bağlı olanlar; yoksa ailenin bir sonraki seviyedeki ilk görevi
  let siradaki = adaylar.filter(g => g.on.some(([o]) => ids.has(o)));
  if (!siradaki.length && adaylar.length) {
    siradaki = [adaylar.slice().sort((a, b) => (a.gse ?? 99) - (b.gse ?? 99))[0]];
  }
  return { simdi, siradaki };
}

function yerlesim(liste) {
  const ic = new Set(liste.map(g => g.id));
  const derinlik = {};
  const bul = id => {
    if (id in derinlik) return derinlik[id];
    derinlik[id] = 0;
    const onler = GOREV[id].on.map(([o]) => o).filter(o => ic.has(o));
    derinlik[id] = onler.length ? Math.max(...onler.map(bul)) + 1 : 0;
    return derinlik[id];
  };
  liste.forEach(g => bul(g.id));
  // Sıradaki seviyenin görevleri her zaman bu seviyenin en sağından sonra gelsin
  const sutunlar = [];
  for (const g of liste) (sutunlar[derinlik[g.id]] ||= []).push(g.id);
  for (const s of sutunlar) if (s) s.sort((a, b) => (GOREV[a].gse ?? 99) - (GOREV[b].gse ?? 99));
  const enUzun = Math.max(...sutunlar.filter(Boolean).map(s => s.length));
  const yer = {};
  sutunlar.forEach((s, x) => (s || []).forEach((id, i) => { yer[id] = { x, y: i + (enUzun - s.length) / 2 }; }));
  return { yer, genislik: sutunlar.length, yukseklik: enUzun };
}

function agacCiz(sev, bolumId) {
  const b = BOLUM[bolumId];
  const { simdi, siradaki } = agacGorevleri(sev, bolumId);
  const sonraki = sonrakiSeviye(sev);
  // Sıradaki görevler: bu seviyenin derinliğinin bir sağına zorla
  const tum = [...simdi, ...siradaki];
  const { yer, genislik, yukseklik } = yerlesim(simdi);
  const sagSutun = genislik;
  siradaki.forEach((g, i) => { yer[g.id] = { x: sagSutun, y: i + (yukseklik - siradaki.length) / 2 }; });
  const toplamGenislik = genislik + (siradaki.length ? 1 : 0);
  const toplamYukseklik = Math.max(yukseklik, siradaki.length);

  const soru = simdi.reduce((t, g) => t + gorevSorulari[g.id].length, 0);
  baslik.style.setProperty('--renk', b.renk);
  baslik.replaceChildren(h('span', { class: 'baslik-ikon' }, b.ikon), h('b', {}, b.ad), h('span', { class: 'soluk' }, t(' · {0} · {1} görev · {2} soru', [sev, simdi.length, soru])));

  const AX = 170;
  const AY = 120;
  const PAY = 60;
  const W = toplamGenislik * AX + PAY;
  const H = toplamYukseklik * AY + PAY;
  const merkez = id => ({ x: yer[id].x * AX + AX / 2 + PAY / 2, y: yer[id].y * AY + AY / 2 + PAY / 2 });

  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'cizgiler');
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);
  for (const g of tum) {
    for (const [o, tur] of g.on) {
      if (!(o in yer)) continue;
      const p = merkez(o);
      const c = merkez(g.id);
      const orta = (p.x + c.x) / 2;
      const yol = document.createElementNS(NS, 'path');
      yol.setAttribute('d', `M${p.x},${p.y} C${orta},${p.y} ${orta},${c.y} ${c.x},${c.y}`);
      const ilgili = secim.tur === 'gorev' && (secim.id === g.id || secim.id === o);
      const soluk = durum(g.id) === 'kilitli' && !tamamMi(o);
      const hazir = tamamMi(o);
      yol.setAttribute('class', `${tur === 's' ? 'sert' : 'yumusak'}${soluk ? ' soluk' : ''}${hazir ? ' hazir' : ''}${ilgili ? ' ilgili' : ''}`);
      svg.append(yol);
    }
  }
  const alan = h('div', { class: 'alan', style: `width:${W}px;height:${H}px;--renk:${b.renk}` });
  if (siradaki.length) {
    alan.append(h('div', { class: 'sonraki-serit', style: `left:${sagSutun * AX + PAY / 2}px;width:${AX}px` }, h('span', {}, `${sonraki} →`)));
  }
  alan.append(svg);
  for (const g of tum) {
    const m = merkez(g.id);
    const n = gorevSorulari[g.id].length;
    const d = durum(g.id);
    const soluk = d === 'kilitli';
    const kayit = ilerleme[g.id];
    const dis = g.on.filter(([o]) => !(o in yer));
    alan.append(h('button', {
      type: 'button',
      class: `gorev ${d}${soluk ? ' siradaki' : ''}${g.sev !== sev ? ' baska-seviye' : ''}${yeniAcilan.has(g.id) ? ' parla' : ''}${secim.tur === 'gorev' && secim.id === g.id ? ' secili' : ''}`,
      style: `left:${m.x}px;top:${m.y}px`,
      title: g.ogretir, 'data-gorev-id': g.id,
      onclick: () => {
        acanOdak = { gorev: g.id, el: null }; // sec() çizimi yeniler; kapanınca odak bu görevin düğmesine döner
        sec({ tur: 'gorev', id: g.id });
        pencereAc(g.id);
      },
    },
      h('span', { class: 'sekil' }, h('span', { class: 'ic' }, d === 'tamam' ? '✓' : soluk ? '🔒' : g.sev)),
      h('span', { class: 'ad' }, g.ad),
      h('span', { class: 'alt' }, d === 'tamam' ? t('bitti · {0}/{1}', [kayit.enIyi, kayit.toplam]) : soluk ? t('{0} · kilitli', [g.sev]) : kayit ? t('son: {0}/{1}', [kayit.son, kayit.toplam]) : t('{0} soru', [n])),
      !soluk && dis.length ? h('span', { class: 'dis', title: dis.map(([o]) => `${GOREV[o].ad} (${GOREV[o].sev})`).join(', ') }, `↩${dis.length}`) : null));
  }
  kaydir.replaceChildren(alan);
}

// ---------- okuma / kelime kartları ----------
function kartlarCiz(sev, liste) {
  const ogeler = liste === 'okumalar' ? OKUMALAR.filter(o => o.sev === sev) : DESTELER.filter(d => d.sev === sev);
  baslik.style.removeProperty('--renk');
  baslik.replaceChildren(h('span', { class: 'baslik-ikon' }, liste === 'okumalar' ? '📖' : '🃏'), h('b', {}, liste === 'okumalar' ? t('Okuma') : t('Kelime')), h('span', { class: 'soluk' }, ` · ${sev} · ${ogeler.length}`));
  kaydir.replaceChildren(h('div', { class: 'kartlar' }, ogeler.map(o => {
    const tur = liste === 'okumalar' ? 'okuma' : 'deste';
    const aktif = secim.tur === tur && secim.id === o.id;
    return h('button', { type: 'button', class: `kart${aktif ? ' aktif' : ''}`, onclick: () => sec({ tur, id: o.id }) },
      h('b', {}, o.baslik || o.ad),
      h('span', { class: 'soluk kucuk' }, liste === 'okumalar' ? t('{0} soru · {1} kalıp', [o.sorular?.length || 0, Object.keys(o.kaliplar || {}).length]) : t('{0} kelime', [o.kelimeler.length])));
  })));
}

function sahneCiz() {
  const v = gorunum();
  const sag = kaydir.parentElement;
  if (!v.sev) {
    sag.classList.add('gizli');
    return;
  }
  sag.classList.remove('gizli');
  if (v.liste) kartlarCiz(v.sev, v.liste);
  else agacCiz(v.sev, v.bolum);
}

// ---------- ayrıntı parçaları ----------
function gorevLink(id, tur) {
  const g = GOREV[id];
  return h('button', { type: 'button', class: `link${tur === 's' ? ' sert' : ''}`, onclick: () => sec({ tur: 'gorev', id }) },
    tur === 's' ? '🔒 ' : '', g.ad, h('small', {}, ` ${g.sev}`));
}

function soruKarti(q) {
  const tip = TIP_AD[q.t] || q.t;
  let cevap = null;
  if (q.t === 'sira') cevap = q.dogrular?.[0];
  else if (Array.isArray(q.a)) cevap = q.a.join(' / ');
  else if (!q.c) cevap = q.a;
  return h('details', { class: 'soru' },
    h('summary', {},
      h('span', { class: `tip ${q.t}` }, tip),
      q.kay === 'sbs' ? h('span', { class: 'tip sbs' }, 'sınav') : null,
      q.kay === 'yeni' ? h('span', { class: 'tip yeni' }, 'yeni') : null,
      h('span', {}, q.s || (q.kelimeler ? q.kelimeler.join(' · ') : ''))),
    q.c ? h('ol', { class: 'siklar', type: 'a' }, q.c.map((c, i) => h('li', { class: i === q.a ? 'dogru' : '' }, c))) : null,
    cevap ? h('p', { class: 'kucuk' }, 'Cevap: ', h('b', {}, String(cevap))) : null,
    q.ac ? h('p', { class: 'kucuk soluk' }, q.ac) : null);
}

function soruListesi(sorular) {
  const say = {};
  for (const q of sorular) say[q.t] = (say[q.t] || 0) + 1;
  return [
    h('h3', {}, `Sorular (${sorular.length})`, h('small', {}, ' ' + Object.entries(say).map(([t, n]) => `${n} ${TIP_AD[t] || t}`).join(' · '))),
    h('div', { class: 'sorular' }, sorular.map(soruKarti)),
  ];
}

function kelimeTablosu(kelimeler) {
  return h('table', { class: 'kelimeler' },
    h('tbody', {}, kelimeler.map(([en, tr, ornek]) => h('tr', {}, h('td', {}, h('b', {}, en)), h('td', {}, tr), h('td', { class: 'soluk' }, ornek || '')))));
}

// ---------- kural kutusu ----------
// Tek satırlık kural metnini okunur parçalara ayırır: her cümle bir satır,
// "Olumsuz:" gibi başlıklar etiket, "I → am, he → is" gibi eşleşmeler kutucuk, parantez içi örnekler soluk italik.
function kuralSatiri(metin) {
  const parca = [];
  const re = /\(([^()]*)\)/g;
  let son = 0, m;
  while ((m = re.exec(metin))) {
    if (m.index > son) parca.push(metin.slice(son, m.index));
    parca.push(h('span', { class: 'kural-ornek' }, m[1]));
    son = re.lastIndex;
  }
  if (son < metin.length) parca.push(metin.slice(son));
  return parca;
}
function kuralKutusu(metin, baslik) {
  const ETIKET = /^([^:()"]{1,28}):\s+(.+)$/;
  const VIRGUL = /,\s+(?![^()]*\))/; // parantez içindeki virgülde bölme
  // Cümlelere böl: noktadan sonra büyük harf ya da "kelime:" ile başlayan yeni madde
  const cumleler = String(metin)
    .split(/(?<=\.)\s+(?=[A-ZÇĞİÖŞÜ0-9"]|[\w'’/ +-]{1,20}:\s)/)
    // "who: insan, which: nesne" gibi virgülle dizili etiketleri de ayrı maddeye al
    .flatMap(c => c.split(/,\s+(?=[\w'’/ +-]{1,20}:\s)(?![^()]*\))/))
    .map(c => c.trim()).filter(Boolean);
  const satirlar = cumleler.map(c => {
    const temiz = c.replace(/\.$/, '');
    const etiket = c.match(ETIKET);
    const ok = etiket ? etiket[2].replace(/\.$/, '') : temiz;
    const esler = ok.split(VIRGUL);
    if (esler.length > 1 && esler.every(e => e.includes('→') && e.length < 40)) {
      const kutular = esler.map(e => {
        const [sol, ...sag] = e.split(/\s*→\s*/);
        return h('span', { class: 'es' }, sol, sag.flatMap(x => [h('i', {}, '→'), h('b', {}, x)]));
      });
      if (etiket) return h('li', {}, h('span', { class: 'kural-etiket' }, etiket[1]), h('div', { class: 'kural-esler alt' }, kutular));
      return h('li', { class: 'kural-esler' }, esler.map(e => {
        const [sol, ...sag] = e.split(/\s*→\s*/);
        return h('span', { class: 'es' }, sol, sag.flatMap(x => [h('i', {}, '→'), h('b', {}, x)]));
      }));
    }
    // "What (ne), Where (nerede), …" ya da "look after (bakmak), …" listesi → kutucuklar
    if (esler.length >= 3 && esler.every(e => /^[A-Za-z'’ ]{1,25} \([^()]+\)$/.test(e))) {
      return h('li', { class: 'kural-esler' }, esler.map(e => {
        const [, en, tr] = e.match(/^(.+?) \((.+)\)$/);
        return h('span', { class: 'es' }, h('b', {}, en), h('i', {}, tr));
      }));
    }
    // Uzun giriş + iki nokta: ardından " / " ile örnekler ya da virgüllü kalıp listesi gelir
    const giris = !etiket && temiz.match(/^(.{10,120}?):\s+(.+)$/);
    if (giris) {
      const ornekler = giris[2].split(/\s+\/\s+/);
      if (ornekler.length >= 2) {
        return h('li', {}, giris[1], ':', h('ul', { class: 'kural-alt' }, ornekler.map(o => h('li', {}, h('span', { class: 'kural-ornek yalin' }, o)))));
      }
      const kaliplar = giris[2].split(VIRGUL);
      if (kaliplar.length >= 4 && kaliplar.every(k => k.length < 30 && !k.includes(':'))) {
        return h('li', {}, giris[1], ':', h('div', { class: 'kural-esler alt' }, kaliplar.map(k => h('span', { class: 'es' }, k))));
      }
    }
    if (etiket) return h('li', {}, h('span', { class: 'kural-etiket' }, etiket[1]), ' ', kuralSatiri(etiket[2]));
    return h('li', {}, kuralSatiri(c));
  });
  return h('div', { class: 'kural' }, baslik ? h('div', { class: 'kural-baslik' }, baslik) : null, h('ul', {}, satirlar));
}

// ---------- detaylı ders (agac-detayli.js) ----------
// Görevin detaylı dersi: kayıt varsa bölümler, yoksa "yakında" yazısı. Hem yan ayrıntıda hem pencerede kullanılır.
function detayliDers(g) {
  const d = DETAYLI_DERSLER[g.id];
  if (!d?.bolumler?.length) {
    return h('p', { class: 'detay-bos' }, t('Bu görevin detaylı dersi yakında burada olacak. Şimdilik kural özetiyle ve görevin kendi dersiyle çalışabilirsin.'));
  }
  const paragraflar = metin => String(metin).split(/\n\n+/).map(p => h('p', { class: 'ders-metin' }, vurgula(p)));
  return h('div', { class: 'detay', style: `--renk:${BOLUM[g.b].renk}` },
    d.bolumler.map(b => h('section', { class: 'detay-bolum' },
      h('h3', { class: 'ders-baslik' }, b.baslik),
      b.metin ? paragraflar(b.metin) : null,
      b.ornekler?.length ? h('div', { class: 'ders-ornekler' }, b.ornekler.map(o => h('div', { class: 'ders-ornek' },
        h('span', { class: 'tr' }, vurgula(o.tr)), h('span', { class: 'ok' }, '→'), h('span', { class: 'en' }, vurgula(o.en))))) : null,
      b.not ? h('p', { class: 'ders-not' }, '💡 ', vurgula(b.not)) : null)),
    d.guncelleme ? h('p', { class: 'kucuk soluk' }, t('Son güncelleme: {0}', [d.guncelleme])) : null);
}
// Son seçilen sekme görevler arasında korunur
let detaySekme = 'ozet';

// ---------- ayrıntı ----------
function ayrintiGorev(g) {
  const sorular = gorevSorulari[g.id];
  const kural = g.eski ? KONULAR[g.eski]?.kural : null;
  const ozet = h('div', { class: 'sekme-panel', role: 'tabpanel' },
    h('p', {}, g.ogretir),
    h('p', { class: 'ornek' }, g.ornek),
    kural && !DERSLER[g.id] ? kuralKutusu(kural, t('Kural')) : null,
    h('p', { class: 'kaynak-satir' }, g.k),
    g.on.length ? h('div', { class: 'linkler' }, h('span', { class: 'etiket-k' }, t('Önce')), g.on.map(([o, t]) => gorevLink(o, t))) : null,
    acar[g.id].length ? h('div', { class: 'linkler' }, h('span', { class: 'etiket-k' }, t('Açar')), acar[g.id].map(([o, t]) => gorevLink(o, t))) : null,
    sorular.length ? soruListesi(sorular) : h('p', { class: 'uyari' }, t('Sorusu yok.')));
  const detay = h('div', { class: 'sekme-panel', role: 'tabpanel' }, detayliDers(g));
  const sekmeler = [['ozet', t('Özet'), ozet], ['detay', t('Detaylı ders'), detay]];
  const gecis = ad => {
    detaySekme = ad;
    for (const [id, , panel] of sekmeler) panel.hidden = id !== ad;
    sekmeBar.querySelectorAll('[role=tab]').forEach((b, i) => b.setAttribute('aria-selected', sekmeler[i][0] === ad ? 'true' : 'false'));
  };
  const sekmeBar = h('div', { class: 'sekmeler', role: 'tablist' },
    sekmeler.map(([id, ad]) => h('button', { type: 'button', role: 'tab', class: 'sekme', 'aria-selected': 'false', onclick: () => gecis(id) }, ad)));
  gecis(detaySekme);
  return [
    h('div', { class: 'rozetler', style: `--renk:${BOLUM[g.b].renk}` },
      h('span', { class: 'rozet' }, g.sev),
      g.gse ? h('span', { class: 'rozet koyu' }, `GSE ${g.gse}`) : null,
      h('span', { class: 'rozet acik' }, BOLUM[g.b].ikon, ' ', BOLUM[g.b].ad)),
    h('h2', {}, g.ad),
    sekmeBar,
    ozet,
    detay,
  ];
}

function ayrintiOkuma(o) {
  return [
    h('div', { class: 'rozetler' }, h('span', { class: 'rozet' }, o.sev), h('span', { class: 'rozet acik' }, '📖 Okuma')),
    h('h2', {}, o.baslik),
    h('p', { class: 'metin' }, kalipliMetin(o.metin)),
    o.kaliplar ? h('table', { class: 'kelimeler' }, h('tbody', {}, Object.entries(o.kaliplar).map(([en, tr]) => h('tr', {}, h('td', {}, h('b', {}, en)), h('td', {}, tr))))) : null,
    o.sorular?.length ? soruListesi(o.sorular.map(q => ({ ...q, t: q.t || 'mc' }))) : null,
  ];
}

function ayrintiDeste(d, ek = '🃏 Kelime') {
  return [
    h('div', { class: 'rozetler' }, d.sev ? h('span', { class: 'rozet' }, d.sev) : null, h('span', { class: 'rozet acik' }, ek)),
    h('h2', {}, d.ad, h('small', { class: 'soluk' }, ` · ${d.kelimeler.length} kelime`)),
    kelimeTablosu(d.kelimeler),
  ];
}

function ayrintiBolum(sev, bolumId) {
  const b = BOLUM[bolumId];
  const { simdi, siradaki } = agacGorevleri(sev, bolumId);
  return [
    h('h2', {}, b.ikon, ' ', b.ad, h('small', { class: 'soluk' }, ` · ${sev}`)),
    h('div', { class: 'gorev-listesi' }, simdi.map(g => gorevLink(g.id))),
    siradaki.length ? h('div', { class: 'linkler' }, h('span', { class: 'etiket-k' }, `Sıradaki (${sonrakiSeviye(sev)})`), siradaki.map(g => gorevLink(g.id))) : null,
  ];
}

function ayrintiDiger(id) {
  if (id === 'mesleki') {
    return [
      h('h2', {}, '💼 ', t('Mesleki dil')),
      ...Object.entries(MESLEKI_ALANLAR).map(([aid, a]) => {
        const sorular = MESLEKI_SORULAR.filter(q => q.konu === aid);
        return h('details', { class: 'alan-blok' },
          h('summary', {}, h('b', {}, a.ikon, ' ', a.ad), h('small', { class: 'soluk' }, ` · ${sorular.length} soru`)),
          a.kural ? kuralKutusu(a.kural) : null,
          h('div', { class: 'sorular' }, sorular.map(soruKarti)));
      }),
      h('h3', {}, `Mesleki desteler (${MESLEKI_DESTELER.length})`),
      ...MESLEKI_DESTELER.map(d => h('details', { class: 'alan-blok' }, h('summary', {}, h('b', {}, d.ad), h('small', { class: 'soluk' }, ` · ${d.kelimeler.length} kelime`)), kelimeTablosu(d.kelimeler))),
    ];
  }
  if (id === 'sbs_k' || id === 'sbs_c') {
    const kat = id === 'sbs_k' ? 'k' : 'c';
    return [
      h('h2', {}, BECERILER[kat]),
      ...SEVIYELER.map(sev => {
        const sorular = SBS_SORULAR.filter(q => q.kat === kat && q.sev === sev);
        if (!sorular.length) return null;
        return h('details', { class: 'alan-blok' }, h('summary', {}, h('b', {}, sev), h('small', { class: 'soluk' }, ` · ${sorular.length} soru`)), h('div', { class: 'sorular' }, sorular.map(soruKarti)));
      }),
    ];
  }
  return [
    h('h2', {}, '📚 ', t('Kaynaklar')),
    h('ul', { class: 'kaynaklar' }, Object.entries(KAYNAKLAR).map(([kisa, k]) =>
      h('li', {}, h('b', {}, kisa), ' · ', k.url ? h('a', { href: k.url, target: '_blank', rel: 'noopener' }, k.ad) : k.ad, h('div', { class: 'kucuk soluk' }, k.ne)))),
  ];
}

function ayrintiCiz() {
  let icerik;
  if (secim.tur === 'gorev') icerik = ayrintiGorev(GOREV[secim.id]);
  else if (secim.tur === 'okuma') icerik = ayrintiOkuma(OKUMALAR.find(o => o.id === secim.id));
  else if (secim.tur === 'deste') icerik = ayrintiDeste(DESTELER.find(d => d.id === secim.id));
  else if (secim.tur === 'diger') icerik = ayrintiDiger(secim.id);
  else if (secim.tur === 'bolum') icerik = ayrintiBolum(secim.sev, secim.id);
  else if (secim.tur === 'okumalar' || secim.tur === 'desteler') icerik = [h('p', { class: 'soluk' }, t('Soldan bir metin ya da deste seç.'))];
  else icerik = [];
  ayrinti.replaceChildren(...icerik.flat().filter(Boolean));
  ayrinti.scrollTop = 0;
  // Görev ve aile seçiliyken panel yok: ders ve test pencerede, buradaki soru listesi cevapları önceden gösteriyordu
  const gizle = secim.tur === 'gorev' || secim.tur === 'bolum';
  ayrinti.classList.toggle('gizli', gizle);
  ayrinti.parentElement.classList.toggle('ayrintisiz', gizle);
}

function hepsiniCiz() {
  if (secim.tur === 'gorev' && !GOREV[secim.id]) secim = { tur: 'bolum', sev: 'A1', id: 'temel' };
  yanCiz();
  sahneCiz();
  ayrintiCiz();
}

// ---------- görev penceresi ve test ----------
const TUR_BOYU = 10;
let testSuruyor = false;
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && pencere?.isConnected && !pencere.hidden) pencereKapat();
});

function karistir(dizi) {
  const a = dizi.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
// Sitenin İngilizce cevaplarında ve kelime destelerinde geçen kelimeler (ilk kullanımda kurulur).
// Çeviride "beatiful" yazım hatasıdır, ama "like" yerine "likes" gerçek bir kelimedir: hoş görülmez.
let bilinenKume = null;
const bilinenKelimeler = () => (bilinenKume ||= bilinenKur([...TUM_SORULAR, ...YENI_SORULAR], [...DESTELER, ...MESLEKI_DESTELER]));
const ceviriYazim = (q, cevap) => (q.t === 'cevir' ? yazimHatasi(cevap, q.a, ceviriNormal, true, bilinenKelimeler()) : null);
function dogruMu(q, cevap) {
  if (q.t === 'mc') return cevap === q.a;
  if (q.t === 'cevir') return q.a.some(k => ceviriEsit(k, cevap)) || !!ceviriYazim(q, cevap);
  return q.a.some(k => yazNormal(k) === yazNormal(cevap));
}
const dogruMetin = q => (q.t === 'mc' ? q.c[q.a] : q.a[0]);

function pencereKapat() {
  if (testSuruyor && !confirm(t('Testten çıkmak istediğine emin misin? Bu deneme kaydedilmez.'))) return;
  testSuruyor = false;
  pencere.hidden = true;
  pencere.replaceChildren();
  if (kitapKutusu) kitapKutusu.inert = false;
  hepsiniCiz();
  // Odak, pencereyi açan görev düğmesine (çizim yenilendiği için kimliğiyle bulunur) ya da açan düğmeye döner
  const kok = pencere.getRootNode(), a = acanOdak; acanOdak = null;
  const hedef = (a?.gorev && kok.querySelector?.(`.gorev[data-gorev-id="${a.gorev}"]`)) || (a?.el?.isConnected ? a.el : null);
  hedef?.focus();
}

// Pencere açılınca arkadaki kitap etkisiz olur (odak içeride kalır) ve odak pencereye alınır.
function pencereGoster() {
  const kok = pencere.getRootNode();
  if (pencere.hidden && !acanOdak) {
    const a = kok.activeElement;
    acanOdak = a && a !== kok.host ? { gorev: a.dataset?.gorevId || null, el: a } : null;
  }
  pencere.hidden = false;
  if (kitapKutusu) kitapKutusu.inert = true;
  if (!pencere.contains(kok.activeElement)) (pencere.querySelector('.btn:not([disabled]), .sik, button:not([disabled])') || pencere.querySelector('[role=dialog]'))?.focus();
}
function pencereOdakTuzagi(e) {
  if (e.key !== 'Tab' || pencere.hidden) return;
  const kok = pencere.getRootNode();
  const odaklar = [...pencere.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex="-1"])')].filter(el => !el.disabled && !el.hidden && el.offsetParent !== null);
  if (!odaklar.length) { e.preventDefault(); return; }
  const ilk = odaklar[0], son = odaklar[odaklar.length - 1], simdi = kok.activeElement;
  if (e.shiftKey && (simdi === ilk || !pencere.contains(simdi))) { e.preventDefault(); son.focus(); }
  else if (!e.shiftKey && (simdi === son || !pencere.contains(simdi))) { e.preventDefault(); ilk.focus(); }
}

function pencereKutu(g, ...icerik) {
  const b = BOLUM[g.b];
  return h('div', { class: 'pencere', style: `--renk:${b.renk}`, role: 'dialog', 'aria-modal': 'true', 'aria-label': g.ad },
    h('div', { class: 'pencere-ust' },
      h('span', { class: 'pencere-ikon' }, b.ikon),
      h('div', {}, h('b', {}, g.ad), h('div', { class: 'kucuk soluk' }, `${b.ad} · ${g.sev}`)),
      h('button', { type: 'button', class: 'kapat', 'aria-label': t('Kapat'), onclick: pencereKapat }, '✕')),
    h('div', { class: 'pencere-govde' }, ...icerik));
}

// 1. Giriş: kural, örnek, Başla
function pencereAc(id) {
  testSuruyor = false;
  const g = GOREV[id];
  const d = durum(id);
  // durum() ile aynı kural: kişinin seviyesinin altındaki ön koşul geçilmiş sayılır
  const eksik = g.on.filter(([o]) => !gecildi(o));
  const sertEksik = d === 'kilitli' ? eksik.filter(([, t]) => t === 's') : [];
  const kural = g.eski ? KONULAR[g.eski]?.kural : null;
  const kayit = ilerleme[id];
  const sorular = gorevSorulari[id];
  const basla = () => testBaslat(id);
  const detayKutu = h('div', { class: 'detay-kutu', hidden: '' }, detayliDers(g));
  pencere.replaceChildren(pencereKutu(g,
    h('p', { class: 'pencere-ogretir' }, g.ogretir),
    h('p', { class: 'ornek' }, g.ornek),
    kural && !DERSLER[id] ? kuralKutusu(kural, t('Kural')) : null,
    h('button', { type: 'button', class: 'link detay-ac', 'aria-expanded': 'false', onclick: e => {
      detayKutu.hidden = !detayKutu.hidden;
      e.currentTarget.setAttribute('aria-expanded', String(!detayKutu.hidden));
    } }, t('Detaylı ders')),
    detayKutu,
    kayit ? h('p', { class: `durum-satir ${d}` }, d === 'tamam' ? t('✓ Bitti · en iyi {0}/{1}', [kayit.enIyi, kayit.toplam]) : t('Son deneme: {0}/{1}', [kayit.son, kayit.toplam])) : null,
    eksik.length ? h('div', { class: 'eksik' },
      h('b', {}, sertEksik.length ? t('🔒 Önce bunları bitir:') : t('Önerilen: önce bunları bitir')),
      h('div', { class: 'linkler' }, eksik.map(([o, t]) => h('button', { type: 'button', class: `link${t === 's' ? ' sert' : ''}`, onclick: () => { sec({ tur: 'gorev', id: o }); pencereAc(o); } }, GOREV[o].ad, h('small', {}, ` ${GOREV[o].sev}`))))) : null,
    h('div', { class: 'pencere-alt' },
      h('span', { class: 'kucuk soluk' }, t('{0} soru · geçmek için %{1}', [Math.min(TUR_BOYU, sorular.length), GECME_ORANI * 100])),
      sertEksik.length
        ? h('button', { type: 'button', class: 'btn', disabled: '' }, t('Kilitli'))
        : h('div', { class: 'dugmeler' },
          DERSLER[id] && d !== 'tamam' ? h('button', { type: 'button', class: 'btn ikincil', onclick: basla }, t('Teste geç')) : null,
          DERSLER[id] && d === 'tamam' ? h('button', { type: 'button', class: 'btn ikincil', onclick: () => dersGoster(g, 0) }, t('Dersi gör')) : null,
          DERSLER[id] && d !== 'tamam'
            ? h('button', { type: 'button', class: 'btn', onclick: () => dersGoster(g, 0) }, t('Derse başla'))
            : h('button', { type: 'button', class: 'btn', onclick: basla }, d === 'tamam' ? t('Tekrar çöz') : eksik.length ? t('Yine de başla') : t('Başla'))))));
  pencereGoster();
  pencere.querySelector('.btn:not([disabled])')?.focus();
}

// 1b. Ders: testten önce kart kart anlatım (agac-dersler.js)
// [[...]] içini renkli vurgular
function vurgula(metin) {
  return String(metin).split(/\[\[(.+?)\]\]/).map((p, i) => (i % 2 ? h('mark', { class: 'vurgu' }, p) : p));
}
function dersGoster(g, i) {
  testSuruyor = false;
  const ders = DERSLER[g.id];
  const kart = ders[i];
  const son = i === ders.length - 1;
  const ileri = h('button', { type: 'button', class: 'btn', onclick: () => (son ? testBaslat(g.id) : dersGoster(g, i + 1)) }, son ? t('Teste başla') : t('Devam'));
  let deneKalan = kart.dene ? kart.dene.length : 0;
  if (deneKalan) ileri.disabled = true;
  const deneSorusu = q => {
    const ipucu = h('div', { class: 'geri-bildirim', 'aria-live': 'polite' });
    const siklar = h('div', { class: 'siklar-btn yan' }, karistir(q.c.map((_, j) => j)).map(j => h('button', {
      type: 'button',
      class: 'sik',
      onclick: e => {
        const dogru = j === q.a;
        e.currentTarget.classList.add(dogru ? 'dogru' : 'yanlis');
        if (dogru) {
          siklar.querySelectorAll('.sik').forEach(b => { b.disabled = true; });
          ipucu.className = 'geri-bildirim dogru';
          ipucu.replaceChildren(h('b', {}, t('Doğru. ')), q.ipucu);
          if (--deneKalan === 0) { ileri.disabled = false; ileri.focus(); }
        } else {
          e.currentTarget.disabled = true;
          ipucu.className = 'geri-bildirim yanlis';
          ipucu.replaceChildren(h('b', {}, t('Bir daha dene. ')), q.ipucu);
        }
      },
    }, q.c[j])));
    return h('div', { class: 'dene' }, h('p', { class: 'soru-metin' }, q.s), siklar, ipucu);
  };
  const govde = h('div', { class: 'ders' },
    h('div', { class: 'ders-ust' },
      h('div', { class: 'ders-noktalar' }, ders.map((_, j) => h('span', { class: j < i ? 'gecti' : j === i ? 'aktif' : '' }))),
      h('span', { class: 'kucuk soluk' }, t('Ders · {0}/{1}', [i + 1, ders.length]))),
    h('h3', { class: 'ders-baslik' }, kart.baslik),
    kart.metin ? h('p', { class: 'ders-metin' }, vurgula(kart.metin)) : null,
    kart.ornekler ? h('div', { class: 'ders-ornekler' }, kart.ornekler.map(o => h('div', { class: 'ders-ornek' },
      h('span', { class: 'tr' }, vurgula(o.tr)), h('span', { class: 'ok' }, '→'), h('span', { class: 'en' }, vurgula(o.en))))) : null,
    kart.tablo ? h('div', { class: 'ders-tablo' }, kart.tablo.map(r => h('div', { class: 'ders-satir' },
      h('div', { class: 'ozne' }, h('b', {}, r.ozne), h('small', {}, r.tr)),
      h('div', { class: 'fiil' }, r.fiil),
      h('div', { class: 'en' }, vurgula(r.ornek))))) : null,
    kart.not ? h('p', { class: 'ders-not' }, '💡 ', vurgula(kart.not)) : null,
    kart.hatalar ? h('div', { class: 'ders-hatalar' }, kart.hatalar.map(x => h('div', { class: 'ders-hata' },
      h('div', { class: 'yanlis-cumle' }, h('span', { class: 'isaret' }, '✕'), h('span', {}, x.yanlis)),
      h('div', { class: 'dogru-cumle' }, h('span', { class: 'isaret' }, '✓'), h('span', {}, vurgula(x.dogru))),
      h('p', { class: 'kucuk' }, vurgula(x.neden))))) : null,
    kart.dene ? kart.dene.map(deneSorusu) : null,
    h('div', { class: 'pencere-alt' },
      i > 0
        ? h('button', { type: 'button', class: 'btn ikincil', onclick: () => dersGoster(g, i - 1) }, t('Geri'))
        : h('button', { type: 'button', class: 'btn ikincil', onclick: () => pencereAc(g.id) }, t('Geri')),
      h('div', { class: 'dugmeler' },
        !son ? h('button', { type: 'button', class: 'link', onclick: () => testBaslat(g.id) }, t('Dersi atla')) : null,
        ileri)));
  pencere.replaceChildren(pencereKutu(g, govde));
  pencereGoster();
  if (!ileri.disabled) ileri.focus();
}

// 2. Test: sorular tek tek, yanlışlar sonda bir kez daha
function testBaslat(id) {
  testSuruyor = true;
  const g = GOREV[id];
  const tur = karistir(gorevSorulari[id]).slice(0, TUR_BOYU);
  const durumT = { sira: tur.slice(), i: 0, ilkDogru: 0, toplam: tur.length, yanlislar: [], tekrar: false };
  soruGoster(g, durumT);
}

function soruGoster(g, ts) {
  const q = ts.sira[ts.i];
  const kalan = ts.sira.length;
  let cevaplandi = false, kararBekliyor = false;
  const geri = h('div', { class: 'geri-bildirim', 'aria-live': 'polite' });
  const ileri = h('button', { type: 'button', class: 'btn', hidden: '', onclick: () => sonraki() }, t('Devam'));
  let kontrolBtn = null;

  function kaydetVeGoster(dogru, cevap, girdi, yazim = null) {
    if (cevaplandi) return;
    cevaplandi = true;
    kararBekliyor = false;
    const azKaldi = !dogru && q.t === 'yaz' && yakinCevap(cevap, q.a, yazNormal, false);
    if (kopru) kopru.cevap(q, dogru, q.t === 'mc' ? q.c[cevap] : cevap, { tekrar: ts.tekrar, gorev: g.id });
    if (!ts.tekrar) {
      if (dogru) ts.ilkDogru++;
      else ts.yanlislar.push(q);
    }
    if (girdi) girdi.disabled = true;
    if (kontrolBtn) kontrolBtn.hidden = true;
    govde.querySelectorAll('.sik').forEach((b, yer) => {
      const i = sira[yer];
      b.disabled = true;
      if (i === q.a) b.classList.add('dogru');
      else if (i === cevap) b.classList.add('yanlis');
    });
    geri.style.cssText = '';
    geri.className = `geri-bildirim ${dogru ? 'dogru' : 'yanlis'}`;
    geri.replaceChildren(...[
      h('b', {}, dogru ? t('Doğru') : t('Yanlış')),
      !dogru ? h('div', {}, t('Doğrusu: '), h('b', {}, dogruMetin(q))) : null,
      yazim ? h('div', { class: 'kucuk' }, t('Küçük bir yazım farkı var. Doğru yazımı: '), h('b', {}, yazim)) : null,
      azKaldi ? h('div', { class: 'kucuk' }, t('Çok yaklaştın! Ama burada tek harf bile kuralın kendisi olabiliyor (began / begun gibi), o yüzden yanlış sayıldı.')) : null,
      q.ac ? h('div', { class: 'kucuk' }, q.ac) : null].filter(Boolean));
    ileri.hidden = false;
    ileri.focus();
  }

  function bitir(cevap, girdi) {
    if (cevaplandi || kararBekliyor) return;
    if (q.t === 'cevir') {
      if (q.a.some(k => ceviriEsit(k, cevap))) return kaydetVeGoster(true, cevap, girdi);
      const yazim = ceviriYazim(q, cevap);
      if (yazim) return kaydetVeGoster(true, cevap, girdi, yazim);
      kararBekliyor = true;
      if (girdi) girdi.disabled = true;
      if (kontrolBtn) kontrolBtn.hidden = true;
      geri.className = 'geri-bildirim';
      geri.style.cssText = 'background:#fff7e3;border-left:5px solid var(--sari)';
      geri.replaceChildren(...[
        h('b', {}, t('Bu cevap listemde yok. Örnek doğru cevap:')),
        h('div', { style: 'font-family:Georgia,serif;font-size:1.1rem;margin:6px 0' }, q.a[0]),
        q.a.length > 1 ? h('div', { class: 'kucuk soluk' }, t('Başka doğrular: ') + q.a.slice(1, 3).join(' · ')) : null,
        h('p', { class: 'kucuk', style: 'margin:8px 0 0' }, t('Senin cevabın da aynı anlamda ve dilbilgisi doğru mu?')),
        h('div', { class: 'dugmeler', style: 'margin-top:10px' },
          h('button', { type: 'button', class: 'btn ikincil', style: 'flex:1', onclick: () => kaydetVeGoster(false, cevap, girdi) }, t('Yanlış yaptım')),
          h('button', { type: 'button', class: 'btn', style: 'flex:1', onclick: () => kaydetVeGoster(true, cevap, girdi) }, t('Benimki de doğruydu'))),
      ].filter(Boolean));
      return;
    }
    kaydetVeGoster(dogruMu(q, cevap), cevap, girdi);
  }

  function sonraki() {
    ts.i++;
    if (ts.i >= ts.sira.length) {
      // İlk tur bitti: yanlışlar bir kez daha (puanı değiştirmez)
      if (!ts.tekrar && ts.yanlislar.length) {
        ts.tekrar = true;
        ts.sira = karistir(ts.yanlislar);
        ts.i = 0;
        soruGoster(g, ts);
        return;
      }
      sonucGoster(g, ts);
      return;
    }
    soruGoster(g, ts);
  }

  let cevapAlani;
  // Şıklar her gösterimde karışır; sira[ekrandaki yer] = sorudaki asıl şık
  const sira = q.t === 'mc' ? karistir(q.c.map((_, i) => i)) : [];
  if (q.t === 'mc') {
    cevapAlani = h('div', { class: 'siklar-btn' }, sira.map(i => h('button', { type: 'button', class: 'sik', onclick: () => bitir(i) }, q.c[i])));
  } else {
    const girdi = h('input', { type: 'text', class: 'girdi', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: q.t === 'cevir' ? t('İngilizcesini yaz') : t('Boşluğa geleni yaz') });
    const gonder = () => {
      if (cevaplandi || kararBekliyor || !girdi.value.trim()) return;
      bitir(girdi.value, girdi);
    };
    girdi.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (cevaplandi) sonraki();
        else if (!kararBekliyor) gonder();
      }
    });
    kontrolBtn = h('button', { type: 'button', class: 'btn ikincil', onclick: gonder }, t('Kontrol et'));
    cevapAlani = h('div', { class: 'yaz-alani' }, girdi, kontrolBtn);
    setTimeout(() => girdi.focus(), 0);
  }
  const ilerlemeCubugu = ts.tekrar
    ? h('div', { class: 'test-ust' }, h('span', { class: 'rozet koyu' }, t('Tekrar')), h('span', { class: 'kucuk soluk' }, t('Yanlış yaptıkların · {0}/{1}', [ts.i + 1, kalan])))
    : h('div', { class: 'test-ust' }, h('span', { class: 'kucuk soluk' }, t('Soru {0}/{1}', [ts.i + 1, ts.toplam])), h('div', { class: 'cubuk' }, h('i', { style: `width:${(ts.i / ts.toplam) * 100}%` })));
  const tipAd = { mc: t('Doğru şıkkı seç'), yaz: t('Boşluğu doldur'), cevir: t('İngilizceye çevir') }[q.t] || '';
  const govde = h('div', { class: 'test' },
    ilerlemeCubugu,
    h('div', { class: 'kucuk soluk' }, tipAd),
    h('p', { class: 'soru-metin' }, q.s),
    cevapAlani,
    geri,
    h('div', { class: 'pencere-alt sag' }, ileri));
  pencere.replaceChildren(pencereKutu(g, govde));
  pencereGoster();
}

// 3. Sonuç: geçtiyse görev biter, açılan görevler parlar
function sonucGoster(g, ts) {
  testSuruyor = false;
  const onceAcik = new Set(GOREVLER.filter(x => durum(x.id) !== 'kilitli').map(x => x.id));
  const gecti = ts.ilkDogru >= Math.ceil(ts.toplam * GECME_ORANI);
  const eski = ilerleme[g.id] || {};
  if (kopru) kopru.gorevSonuc(g.id, gecti, ts.ilkDogru, ts.toplam);
  ilerleme[g.id] = {
    tamam: eski.tamam || gecti,
    enIyi: Math.max(eski.enIyi || 0, ts.ilkDogru),
    son: ts.ilkDogru,
    toplam: ts.toplam,
    tarih: new Date().toISOString(),
  };
  ilerlemeKaydet();
  const acilanlar = GOREVLER.filter(x => !onceAcik.has(x.id) && durum(x.id) !== 'kilitli');
  yeniAcilan = new Set(acilanlar.map(x => x.id));
  pencere.replaceChildren(pencereKutu(g,
    h('div', { class: `sonuc ${gecti ? 'gecti' : 'kaldi'}` },
      h('div', { class: 'sonuc-sayi' }, `${ts.ilkDogru}/${ts.toplam}`),
      h('b', {}, gecti ? t('Görev tamamlandı') : t('Geçmek için en az {0} doğru gerekiyor', [Math.ceil(ts.toplam * GECME_ORANI)])),
      acilanlar.length ? h('div', { class: 'acilanlar' },
        h('div', { class: 'kucuk soluk' }, t('Yeni açılan görevler')),
        h('div', { class: 'linkler' }, acilanlar.map(x => h('button', { type: 'button', class: 'link acilan', onclick: () => { sec({ tur: 'gorev', id: x.id }); pencereAc(x.id); } }, x.ad, h('small', {}, ` ${x.sev}`))))) : null),
    h('div', { class: 'pencere-alt' },
      h('button', { type: 'button', class: 'btn ikincil', onclick: () => testBaslat(g.id) }, t('Tekrar çöz')),
      h('button', { type: 'button', class: 'btn', onclick: pencereKapat }, gecti ? t('Ağaca dön') : t('Kapat')))));
  setTimeout(() => { yeniAcilan = new Set(); }, 6000);
}

function ilerlemeSifirla() {
  if (!confirm(t('Bu tarayıcıdaki görev ilerlemesi silinsin mi?'))) return;
  ilerleme = {};
  ilerlemeKaydet();
  hepsiniCiz();
}

// Kitabı bir kapsayıcının içine kurar. Stiller gölge kökte (shadow DOM) kalır, sitenin stillerine karışmaz.
// kopruNesnesi: sitedeyse window.ingKopru, tek başına (agac.html) null.
export function kitapAc(kapsayici, kopruNesnesi = null) {
  kopru = kopruNesnesi;
  testSuruyor = false;
  ilerleme = kopru ? kopru.gorevIlerleme() : JSON.parse(localStorage.getItem(ILERLEME_ANAHTAR) || '{}');
  profilSeviye = kopru?.profilSeviye?.() || null;
  // Modül sayfa ömrü boyunca bir kez yüklenir; dışarıdan (Yol haritası "Göreve git") yazılan seçim her açılışta yeniden okunur.
  // Profile göre anahtar yoksa ilk açılışta eski genel anahtardan okunur.
  const anahtar = secimAnahtari();
  const ham = localStorage.getItem(anahtar) || (anahtar !== ESKI_ANAHTAR ? localStorage.getItem(ESKI_ANAHTAR) : null);
  try { secim = JSON.parse(ham || 'null') || { ...VARSAYILAN_SECIM }; } catch { secim = { ...VARSAYILAN_SECIM }; }
  if (secim.tur === 'diger' && secim.id === 'mesleki' && kopru?.meslekiAcik && !kopru.meslekiAcik()) secim = { ...VARSAYILAN_SECIM };
  const kok = kapsayici.shadowRoot || kapsayici.attachShadow({ mode: 'open' });
  yan = h('nav', { class: 'kitap-yan', 'aria-label': t('Seviyeler ve listeler') });
  baslik = h('div', { class: 'kitap-baslik' });
  kaydir = h('div', { class: 'kitap-kaydir' });
  ayrinti = h('aside', { class: 'ayrinti' });
  pencere = h('div', { class: 'perde', hidden: '' });
  pencere.addEventListener('click', e => {
    if (e.target === pencere) pencereKapat();
  });
  pencere.addEventListener('keydown', pencereOdakTuzagi);
  kitapKutusu = h('div', { class: 'kitap' + (kopru ? ' gomulu' : '') }, yan, h('section', { class: 'kitap-sag' }, baslik, kaydir), ayrinti);
  kok.replaceChildren(
    h('link', { rel: 'stylesheet', href: 'agac.css?v=14' }),
    kitapKutusu,
    pencere);
  hepsiniCiz();
}

const tekBasina = document.getElementById('kitap-tek');
if (tekBasina) kitapAc(tekBasina);
