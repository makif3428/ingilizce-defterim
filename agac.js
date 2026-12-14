// Görev kitabı taslak sayfası (#15). Sitenin geri kalanından bağımsız.
// Veri: agac-veri.js (bölüm, görev, kaynak), sorular.js + sbs_sorular.js (mevcut sorular),
// agac-esleme.js (hangi soru hangi göreve ait).
import { KAYNAKLAR, BOLUMLER, GOREVLER } from './agac-veri.js';
import { KONULAR, TUM_SORULAR } from './sorular.js';
import { SBS_SORULAR } from './sbs_sorular.js';

let ESLEME = {};
try {
  ESLEME = (await import('./agac-esleme.js')).ESLEME;
} catch (e) {
  console.warn('agac-esleme.js yok; sorular eski konunun ilk görevine düşer.');
}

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

const GOREV = Object.fromEntries(GOREVLER.map(g => [g.id, g]));
const BOLUM = Object.fromEntries(BOLUMLER.map(b => [b.id, b]));

// ---------- soruları görevlere dağıt ----------
const tumSorular = [
  ...TUM_SORULAR.map(q => ({ ...q, kay: 'pratik' })),
  ...SBS_SORULAR.filter(q => q.konu && KONULAR[q.konu]).map(q => ({ ...q, kay: 'sbs' })),
];
const gorevSorulari = Object.fromEntries(GOREVLER.map(g => [g.id, []]));
let eslesmeyen = 0;
for (const q of tumSorular) {
  let hedef = ESLEME[q.id];
  if (!hedef || !GOREV[hedef]) {
    hedef = GOREVLER.find(g => g.eski === q.konu)?.id;
    eslesmeyen++;
  }
  if (hedef) gorevSorulari[hedef].push(q);
}

// Bir görevi açtıkları (ters ok)
const acar = Object.fromEntries(GOREVLER.map(g => [g.id, []]));
for (const g of GOREVLER) {
  for (const [o, tur] of g.on) acar[o].push([g.id, tur]);
}

// ---------- özet ----------
const sorulu = GOREVLER.filter(g => gorevSorulari[g.id].length).length;
document.getElementById('ozet').textContent =
  `${BOLUMLER.length} bölüm · ${GOREVLER.length} görev · ${sorulu} görevin sorusu var, ${GOREVLER.length - sorulu} görev yeni · ${tumSorular.length} soru dağıtıldı` +
  (eslesmeyen ? ` (${eslesmeyen} soru henüz otomatik yerleşti)` : '');

// ---------- durum ----------
const DURUM_ANAHTAR = 'agacTaslak.bolum';
let secili = localStorage.getItem(DURUM_ANAHTAR);
if (!BOLUM[secili]) secili = BOLUMLER[0].id;
let seciliGorev = null;

const yan = document.getElementById('yan');
const baslik = document.getElementById('baslik');
const kaydir = document.getElementById('kaydir');
const ayrinti = document.getElementById('ayrinti');

// ---------- bölüm listesi ----------
function yanCiz() {
  yan.replaceChildren(...BOLUMLER.map(b => {
    const gorevler = GOREVLER.filter(g => g.b === b.id);
    const soruSayisi = gorevler.reduce((t, g) => t + gorevSorulari[g.id].length, 0);
    return h('button', {
      type: 'button',
      class: `bolum${b.id === secili ? ' aktif' : ''}`,
      style: `--renk:${b.renk}`,
      onclick: () => {
        secili = b.id;
        seciliGorev = null;
        localStorage.setItem(DURUM_ANAHTAR, b.id);
        hepsiniCiz();
      },
    },
      h('span', { class: 'bolum-ikon' }, b.ikon),
      h('span', { class: 'bolum-ad' }, b.ad),
      h('span', { class: 'bolum-sayi' }, `${gorevler.length} görev · ${soruSayisi} soru`));
  }));
}

// ---------- bölüm ağacı yerleşimi ----------
// Sütun: bölüm içindeki en uzun ön koşul zinciri. Sütun içi sıra: GSE değeri.
function yerlesim(bolumId) {
  const gorevler = GOREVLER.filter(g => g.b === bolumId);
  const ic = new Set(gorevler.map(g => g.id));
  const derinlik = {};
  const bul = id => {
    if (id in derinlik) return derinlik[id];
    derinlik[id] = 0;
    const onler = GOREV[id].on.map(([o]) => o).filter(o => ic.has(o));
    derinlik[id] = onler.length ? Math.max(...onler.map(bul)) + 1 : 0;
    return derinlik[id];
  };
  gorevler.forEach(g => bul(g.id));
  const sutunlar = [];
  for (const g of gorevler) {
    (sutunlar[derinlik[g.id]] ||= []).push(g.id);
  }
  for (const s of sutunlar) {
    s.sort((a, b) => (GOREV[a].gse ?? 99) - (GOREV[b].gse ?? 99));
  }
  const enUzun = Math.max(...sutunlar.map(s => s.length));
  const yer = {};
  sutunlar.forEach((liste, x) => {
    liste.forEach((id, i) => {
      yer[id] = { x, y: i + (enUzun - liste.length) / 2 };
    });
  });
  return { gorevler, yer, genislik: sutunlar.length, yukseklik: enUzun };
}

// ---------- ağaç ----------
function sahneCiz() {
  const b = BOLUM[secili];
  const { gorevler, yer, genislik, yukseklik } = yerlesim(b.id);
  const soruSayisi = gorevler.reduce((t, g) => t + gorevSorulari[g.id].length, 0);
  baslik.style.setProperty('--renk', b.renk);
  baslik.replaceChildren(
    h('span', { class: 'baslik-ikon' }, b.ikon),
    h('div', {},
      h('b', {}, b.ad),
      h('div', { class: 'kucuk soluk' }, `${b.ne} · ${gorevler.length} görev · ${soruSayisi} soru`)));

  const AX = 170;
  const AY = 124;
  const PAY = 80;
  const W = Math.max(genislik, 1) * AX + PAY;
  const H = Math.max(yukseklik, 1) * AY + PAY;
  const merkez = id => ({
    x: yer[id].x * AX + AX / 2 + PAY / 2,
    y: yer[id].y * AY + AY / 2 + PAY / 3,
  });

  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'cizgiler');
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);
  for (const g of gorevler) {
    for (const [o, tur] of g.on) {
      if (!(o in yer)) continue;
      const p = merkez(o);
      const c = merkez(g.id);
      const orta = (p.x + c.x) / 2;
      const yol = document.createElementNS(NS, 'path');
      yol.setAttribute('d', `M${p.x},${p.y} C${orta},${p.y} ${orta},${c.y} ${c.x},${c.y}`);
      const ilgili = seciliGorev && (seciliGorev === g.id || seciliGorev === o);
      yol.setAttribute('class', `${tur === 's' ? 'sert' : 'yumusak'}${ilgili ? ' ilgili' : ''}`);
      svg.append(yol);
    }
  }

  const enZor = gorevler.reduce((m, g) => ((g.gse ?? 0) > (m.gse ?? 0) ? g : m), gorevler[0]).id;
  const alan = h('div', { class: 'alan', style: `width:${W}px;height:${H}px;--renk:${b.renk}` }, svg);
  for (const g of gorevler) {
    const m = merkez(g.id);
    const n = gorevSorulari[g.id].length;
    // Bölümün "boss"u: en zor (en yüksek GSE) görev
    const boss = g.id === enZor;
    const dis = g.on.filter(([o]) => !(o in yer));
    const dugum = h('button', {
      type: 'button',
      class: `gorev${n ? '' : ' yeni'}${boss ? ' boss' : ''}${seciliGorev === g.id ? ' secili' : ''}`,
      style: `left:${m.x}px;top:${m.y}px`,
      title: g.ogretir,
      onclick: () => {
        seciliGorev = g.id;
        sahneCiz();
        ayrintiCiz();
      },
    },
      h('span', { class: 'sekil' }, h('span', { class: 'ic' }, g.sev)),
      h('span', { class: 'ad' }, g.ad),
      h('span', { class: 'alt' }, n ? `${n} soru` : 'sorusu yok'),
      dis.length ? h('span', { class: 'dis', title: dis.map(([o]) => GOREV[o].ad).join(', ') }, `↩${dis.length}`) : null);
    alan.append(dugum);
  }
  kaydir.replaceChildren(alan);
}

// ---------- görev ayrıntısı ----------
function gorevLink(id, tur) {
  const g = GOREV[id];
  const disBolum = g.b !== secili ? ` · ${BOLUM[g.b].ad}` : '';
  return h('button', {
    type: 'button',
    class: `link${tur === 's' ? ' sert' : ''}`,
    onclick: () => {
      secili = g.b;
      seciliGorev = id;
      localStorage.setItem(DURUM_ANAHTAR, g.b);
      hepsiniCiz();
    },
  }, tur === 's' ? '🔒 ' : '', g.ad, disBolum);
}

function soruSatiri(q) {
  const cevap = Array.isArray(q.a) ? q.a[0] : (q.c ? q.c[q.a] : q.a);
  const tip = { mc: 'şıklı', yaz: 'yazmalı', cevir: 'çeviri' }[q.t] || q.t;
  const detay = h('details', { class: 'soru' },
    h('summary', {},
      h('span', { class: `tip ${q.t}` }, tip),
      q.kay === 'sbs' ? h('span', { class: 'tip sbs' }, 'seviye sınavı') : null,
      h('span', {}, q.s)),
    q.c ? h('ol', { class: 'siklar', type: 'a' }, q.c.map((c, i) => h('li', { class: i === q.a ? 'dogru' : '' }, c))) : null,
    !q.c ? h('p', { class: 'kucuk' }, 'Cevap: ', h('b', {}, String(cevap))) : null,
    q.ac ? h('p', { class: 'kucuk soluk' }, q.ac) : null,
    h('p', { class: 'kimlik' }, `${q.id} · eski konu: ${q.konu}`));
  return detay;
}

function ayrintiCiz() {
  if (!seciliGorev) {
    const b = BOLUM[secili];
    ayrinti.replaceChildren(
      h('h2', {}, b.ikon, ' ', b.ad),
      h('p', { class: 'soluk' }, b.ne),
      h('p', {}, 'Bir göreve dokun: neyi öğrettiği, hangi kaynağa dayandığı ve soruları burada görünür.'),
      h('h3', {}, 'Kaynaklar'),
      h('ul', { class: 'kaynaklar' }, Object.entries(KAYNAKLAR).map(([kisa, k]) =>
        h('li', {},
          h('b', {}, kisa), ' — ',
          k.url ? h('a', { href: k.url, target: '_blank', rel: 'noopener' }, k.ad) : k.ad,
          h('div', { class: 'kucuk soluk' }, k.ne)))));
    return;
  }
  const g = GOREV[seciliGorev];
  const sorular = gorevSorulari[g.id];
  const tipSay = {};
  for (const q of sorular) tipSay[q.t] = (tipSay[q.t] || 0) + 1;
  ayrinti.replaceChildren(
    h('div', { class: 'ayrinti-ust', style: `--renk:${BOLUM[g.b].renk}` },
      h('span', { class: 'rozet' }, g.sev),
      g.gse ? h('span', { class: 'rozet gse' }, `GSE ${g.gse}`) : null,
      h('span', { class: 'rozet bolum' }, BOLUM[g.b].ad)),
    h('h2', {}, g.ad),
    h('p', { class: 'ogretir' }, g.ogretir),
    h('p', { class: 'ornek' }, '“', g.ornek, '”'),
    h('h3', {}, 'Dayanak'),
    h('p', { class: 'kucuk' }, g.k),
    g.on.length ? h('div', {}, h('h3', {}, 'Önce'), h('div', { class: 'linkler' }, g.on.map(([o, tur]) => gorevLink(o, tur)))) : null,
    acar[g.id].length ? h('div', {}, h('h3', {}, 'Açtıkları'), h('div', { class: 'linkler' }, acar[g.id].map(([o, tur]) => gorevLink(o, tur)))) : null,
    h('h3', {}, `Sorular (${sorular.length})`),
    sorular.length
      ? h('p', { class: 'kucuk soluk' }, Object.entries(tipSay).map(([t, n]) => `${n} ${{ mc: 'şıklı', yaz: 'yazmalı', cevir: 'çeviri' }[t] || t}`).join(' · '), g.eski ? ` · eski konu: ${KONULAR[g.eski].ad}` : '')
      : h('p', { class: 'uyari' }, 'Bu görevin sorusu yok. Sitede bu konu hiç yoktu; soruları yazılacak.'),
    h('div', { class: 'sorular' }, sorular.map(soruSatiri)));
  ayrinti.scrollTop = 0;
}

function hepsiniCiz() {
  yanCiz();
  sahneCiz();
  ayrintiCiz();
}

hepsiniCiz();
