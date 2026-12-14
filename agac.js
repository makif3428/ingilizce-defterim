// Görev kitabı taslak sayfası (#15). Sitenin geri kalanından bağımsız.
// Sol panel: seviyeler (A1–C1) ve altında konu aileleri, okuma ve kelime;
// seviyeye girmeyenler (mesleki dil, seviye sınavı, kaynaklar) kendi listelerinde.
import { KAYNAKLAR, BOLUMLER, GOREVLER } from './agac-veri.js';
import { ESLEME } from './agac-esleme.js';
import { YENI_SORULAR } from './agac-sorular.js';
import { KONULAR, SEVIYELER, TUM_SORULAR } from './sorular.js';
import { SBS_SORULAR, BECERILER } from './sbs_sorular.js';
import { OKUMALAR } from './okuma.js';
import { DESTELER } from './desteler.js';
import { MESLEKI_ALANLAR, MESLEKI_SORULAR, MESLEKI_DESTELER } from './mesleki.js';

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
  ...SBS_SORULAR.filter(q => q.kat === 'g' && KONULAR[q.konu]).map(q => ({ ...q, kay: 'sbs' })),
];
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
const DIGER = [
  { id: 'mesleki', ad: 'Mesleki dil', ikon: '💼' },
  { id: 'sbs_k', ad: 'Seviye sınavı: kelime', ikon: '🔤' },
  { id: 'sbs_c', ad: 'Seviye sınavı: cümle kurma', ikon: '🧩' },
  { id: 'kaynak', ad: 'Kaynaklar', ikon: '📚' },
];

const ANAHTAR = 'agacTaslak.secim2';
let secim = JSON.parse(localStorage.getItem(ANAHTAR) || 'null') || { tur: 'bolum', sev: 'A1', id: 'temel' };
const kaydet = () => localStorage.setItem(ANAHTAR, JSON.stringify(secim));

const yan = document.getElementById('yan');
const baslik = document.getElementById('baslik');
const kaydir = document.getElementById('kaydir');
const ayrinti = document.getElementById('ayrinti');

function sec(yeni) {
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
function yanOge(aktif, ikon, ad, alt, renk, onclick) {
  return h('button', { type: 'button', class: `oge${aktif ? ' aktif' : ''}`, style: renk ? `--renk:${renk}` : null, onclick },
    h('span', { class: 'oge-ikon' }, ikon),
    h('span', { class: 'oge-ad' }, ad),
    alt ? h('span', { class: 'oge-alt' }, alt) : null);
}

function yanCiz() {
  const v = gorunum();
  const bloklar = SEVIYE_LISTESI.map(sev => {
    const acik = sev === v.sev;
    const blok = h('div', { class: `seviye${acik ? ' acik' : ''}` },
      h('button', { type: 'button', class: 'seviye-baslik', onclick: () => sec({ tur: 'bolum', sev, id: BOLUMLER.find(b => seviyeGorevleri(sev, b.id).length).id }) },
        h('b', {}, sev),
        h('span', {}, `${seviyeGorevleri(sev).length} görev`),
        h('span', { class: 'ok' }, acik ? '▾' : '▸')));
    if (!acik) return blok;
    for (const b of BOLUMLER) {
      const n = seviyeGorevleri(sev, b.id).length;
      if (!n) continue;
      blok.append(yanOge(v.bolum === b.id, b.ikon, b.ad, `${n}`, b.renk, () => sec({ tur: 'bolum', sev, id: b.id })));
    }
    const ok = OKUMALAR.filter(o => o.sev === sev).length;
    const de = DESTELER.filter(d => d.sev === sev).length;
    if (ok) blok.append(yanOge(v.liste === 'okumalar', '📖', 'Okuma', `${ok}`, '#8b7a62', () => sec({ tur: 'okumalar', sev })));
    if (de) blok.append(yanOge(v.liste === 'desteler', '🃏', 'Kelime', `${de}`, '#8b7a62', () => sec({ tur: 'desteler', sev })));
    return blok;
  });
  yan.replaceChildren(
    ...bloklar,
    h('div', { class: 'ayrac' }, 'Seviyesiz'),
    ...DIGER.map(d => yanOge(secim.tur === 'diger' && secim.id === d.id, d.ikon, d.ad, null, null, () => sec({ tur: 'diger', id: d.id }))));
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
  baslik.replaceChildren(h('span', { class: 'baslik-ikon' }, b.ikon), h('b', {}, b.ad), h('span', { class: 'soluk' }, ` · ${sev} · ${simdi.length} görev · ${soru} soru`));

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
      const soluk = g.sev !== sev;
      yol.setAttribute('class', `${tur === 's' ? 'sert' : 'yumusak'}${soluk ? ' soluk' : ''}${ilgili ? ' ilgili' : ''}`);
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
    const soluk = g.sev !== sev;
    const dis = g.on.filter(([o]) => !(o in yer));
    alan.append(h('button', {
      type: 'button',
      class: `gorev${soluk ? ' siradaki' : ''}${secim.tur === 'gorev' && secim.id === g.id ? ' secili' : ''}`,
      style: `left:${m.x}px;top:${m.y}px`,
      title: soluk ? `${g.sev}: ${g.ad}` : g.ogretir,
      onclick: () => sec({ tur: 'gorev', id: g.id }),
    },
      h('span', { class: 'sekil' }, h('span', { class: 'ic' }, soluk ? '🔒' : g.sev)),
      h('span', { class: 'ad' }, g.ad),
      h('span', { class: 'alt' }, soluk ? g.sev : `${n} soru`),
      !soluk && dis.length ? h('span', { class: 'dis', title: dis.map(([o]) => `${GOREV[o].ad} (${GOREV[o].sev})`).join(', ') }, `↩${dis.length}`) : null));
  }
  kaydir.replaceChildren(alan);
}

// ---------- okuma / kelime kartları ----------
function kartlarCiz(sev, liste) {
  const ogeler = liste === 'okumalar' ? OKUMALAR.filter(o => o.sev === sev) : DESTELER.filter(d => d.sev === sev);
  baslik.style.removeProperty('--renk');
  baslik.replaceChildren(h('span', { class: 'baslik-ikon' }, liste === 'okumalar' ? '📖' : '🃏'), h('b', {}, liste === 'okumalar' ? 'Okuma' : 'Kelime'), h('span', { class: 'soluk' }, ` · ${sev} · ${ogeler.length}`));
  kaydir.replaceChildren(h('div', { class: 'kartlar' }, ogeler.map(o => {
    const tur = liste === 'okumalar' ? 'okuma' : 'deste';
    const aktif = secim.tur === tur && secim.id === o.id;
    return h('button', { type: 'button', class: `kart${aktif ? ' aktif' : ''}`, onclick: () => sec({ tur, id: o.id }) },
      h('b', {}, o.baslik || o.ad),
      h('span', { class: 'soluk kucuk' }, liste === 'okumalar' ? `${o.sorular?.length || 0} soru · ${Object.keys(o.kaliplar || {}).length} kalıp` : `${o.kelimeler.length} kelime`));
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

// ---------- ayrıntı ----------
function ayrintiGorev(g) {
  const sorular = gorevSorulari[g.id];
  const kural = g.eski ? KONULAR[g.eski]?.kural : null;
  return [
    h('div', { class: 'rozetler', style: `--renk:${BOLUM[g.b].renk}` },
      h('span', { class: 'rozet' }, g.sev),
      g.gse ? h('span', { class: 'rozet koyu' }, `GSE ${g.gse}`) : null,
      h('span', { class: 'rozet acik' }, BOLUM[g.b].ikon, ' ', BOLUM[g.b].ad)),
    h('h2', {}, g.ad),
    h('p', {}, g.ogretir),
    h('p', { class: 'ornek' }, g.ornek),
    kural ? h('div', { class: 'kural' }, h('b', {}, 'Kural (sitedeki): '), kural) : null,
    h('p', { class: 'kaynak-satir' }, g.k),
    g.on.length ? h('div', { class: 'linkler' }, h('span', { class: 'etiket-k' }, 'Önce'), g.on.map(([o, t]) => gorevLink(o, t))) : null,
    acar[g.id].length ? h('div', { class: 'linkler' }, h('span', { class: 'etiket-k' }, 'Açar'), acar[g.id].map(([o, t]) => gorevLink(o, t))) : null,
    sorular.length ? soruListesi(sorular) : h('p', { class: 'uyari' }, 'Sorusu yok.'),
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
      h('h2', {}, '💼 Mesleki dil'),
      ...Object.entries(MESLEKI_ALANLAR).map(([aid, a]) => {
        const sorular = MESLEKI_SORULAR.filter(q => q.konu === aid);
        return h('details', { class: 'alan-blok' },
          h('summary', {}, h('b', {}, a.ikon, ' ', a.ad), h('small', { class: 'soluk' }, ` · ${sorular.length} soru`)),
          a.kural ? h('div', { class: 'kural' }, a.kural) : null,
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
    h('h2', {}, '📚 Kaynaklar'),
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
  else if (secim.tur === 'okumalar' || secim.tur === 'desteler') icerik = [h('p', { class: 'soluk' }, 'Soldan bir metin ya da deste seç.')];
  else icerik = [];
  ayrinti.replaceChildren(...icerik.flat().filter(Boolean));
  ayrinti.scrollTop = 0;
}

function hepsiniCiz() {
  if (secim.tur === 'gorev' && !GOREV[secim.id]) secim = { tur: 'bolum', sev: 'A1', id: 'temel' };
  yanCiz();
  sahneCiz();
  ayrintiCiz();
}

hepsiniCiz();
