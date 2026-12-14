// Görev kitabı taslak sayfası (#15). Sitenin geri kalanından bağımsız.
// Sol panel: seviyeler (A1–C1) ve altında o seviyenin görevleri, okumaları, desteleri;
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

// ---------- sol panel öğeleri ----------
// Her öğe: { tur, id, ad, alt } ; seçilince sağda ayrıntısı açılır.
const SEVIYE_LISTESI = SEVIYELER.filter(s => GOREVLER.some(g => g.sev === s));
const seviyeIcerik = sev => ({
  gorevler: GOREVLER.filter(g => g.sev === sev).sort((a, b) => (a.gse ?? 99) - (b.gse ?? 99)),
  okumalar: OKUMALAR.filter(o => o.sev === sev),
  desteler: DESTELER.filter(d => d.sev === sev),
});
const DIGER = [
  { id: 'mesleki', ad: 'Mesleki dil', ikon: '💼' },
  { id: 'sbs_k', ad: 'Seviye sınavı: kelime', ikon: '🔤' },
  { id: 'sbs_c', ad: 'Seviye sınavı: cümle kurma', ikon: '🧩' },
  { id: 'kaynak', ad: 'Kaynaklar', ikon: '📚' },
];

// ---------- durum ----------
const ANAHTAR = 'agacTaslak.secim';
let secim = JSON.parse(localStorage.getItem(ANAHTAR) || 'null') || { tur: 'seviye', id: 'A1' };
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
// Seçili seviye: görev seçiliyse onun seviyesi
function aktifSeviye() {
  if (secim.tur === 'seviye') return secim.id;
  if (secim.tur === 'gorev') return GOREV[secim.id].sev;
  if (secim.tur === 'okuma') return OKUMALAR.find(o => o.id === secim.id)?.sev;
  if (secim.tur === 'deste') return DESTELER.find(d => d.id === secim.id)?.sev;
  return null;
}

// ---------- sol panel ----------
function yanOge(tur, id, ad, alt, ek = {}) {
  const aktif = secim.tur === tur && secim.id === id;
  return h('button', { type: 'button', class: `oge${aktif ? ' aktif' : ''}${ek.sinif ? ' ' + ek.sinif : ''}`, style: ek.renk ? `--renk:${ek.renk}` : null, onclick: () => sec({ tur, id }) },
    ek.ikon ? h('span', { class: 'oge-ikon' }, ek.ikon) : null,
    h('span', { class: 'oge-ad' }, ad),
    alt ? h('span', { class: 'oge-alt' }, alt) : null);
}

function yanCiz() {
  const aktif = aktifSeviye();
  const seviyeler = SEVIYE_LISTESI.map(sev => {
    const ic = seviyeIcerik(sev);
    const acik = sev === aktif;
    const blok = h('div', { class: `seviye${acik ? ' acik' : ''}` },
      h('button', { type: 'button', class: `seviye-baslik${secim.tur === 'seviye' && secim.id === sev ? ' aktif' : ''}`, onclick: () => sec({ tur: 'seviye', id: sev }) },
        h('b', {}, sev),
        h('span', {}, `${ic.gorevler.length} görev`),
        h('span', { class: 'ok' }, acik ? '▾' : '▸')));
    if (acik) {
      blok.append(
        h('div', { class: 'grup-ad' }, 'Gramer'),
        ...ic.gorevler.map(g => {
          const n = gorevSorulari[g.id].length;
          return yanOge('gorev', g.id, g.ad, n ? `${n}` : 'yeni', { renk: BOLUM[g.b].renk, sinif: n ? '' : 'yeni' });
        }));
      if (ic.okumalar.length) {
        blok.append(h('div', { class: 'grup-ad' }, 'Okuma'), ...ic.okumalar.map(o => yanOge('okuma', o.id, o.baslik, `${o.sorular?.length || 0}`)));
      }
      if (ic.desteler.length) {
        blok.append(h('div', { class: 'grup-ad' }, 'Kelime'), ...ic.desteler.map(d => yanOge('deste', d.id, d.ad, `${d.kelimeler.length}`)));
      }
    }
    return blok;
  });
  yan.replaceChildren(
    ...seviyeler,
    h('div', { class: 'ayrac' }, 'Seviyesiz'),
    ...DIGER.map(d => yanOge('diger', d.id, d.ad, null, { ikon: d.ikon })));
  yan.querySelector('.oge.aktif')?.scrollIntoView({ block: 'nearest' });
}

// ---------- seviye ağacı ----------
// Satırlar bölüm (konu ailesi), sütunlar o satırın içindeki ön koşul derinliği.
// Çizgi yalnız aynı satırdaki görevler arasında; başka satırdan gelen ön koşul ↩ rozetiyle gösterilir.
function yerlesim(sev) {
  const gorevler = GOREVLER.filter(g => g.sev === sev);
  const derinlik = {};
  const bul = id => {
    if (id in derinlik) return derinlik[id];
    derinlik[id] = 0;
    const g = GOREV[id];
    const onler = g.on.map(([o]) => o).filter(o => GOREV[o].sev === sev && GOREV[o].b === g.b);
    derinlik[id] = onler.length ? Math.max(...onler.map(bul)) + 1 : 0;
    return derinlik[id];
  };
  gorevler.forEach(g => bul(g.id));
  const satirlar = [];
  let y = 0;
  const yer = {};
  for (const b of BOLUMLER) {
    const bg = gorevler.filter(g => g.b === b.id).sort((a, c) => derinlik[a.id] - derinlik[c.id] || (a.gse ?? 99) - (c.gse ?? 99));
    if (!bg.length) continue;
    // Aynı sütuna düşenler alt alta
    const yigin = {};
    for (const g of bg) {
      const x = derinlik[g.id];
      yigin[x] = (yigin[x] || 0) + 1;
      yer[g.id] = { x, y: y + yigin[x] - 1 };
    }
    const yukseklik = Math.max(...Object.values(yigin));
    satirlar.push({ bolum: b, y, yukseklik });
    y += yukseklik;
  }
  const genislik = Math.max(...gorevler.map(g => derinlik[g.id])) + 1;
  return { gorevler, yer, satirlar, genislik, yukseklik: y };
}

function sahneCiz() {
  const sev = aktifSeviye();
  if (!sev) {
    baslik.replaceChildren();
    kaydir.replaceChildren();
    kaydir.parentElement.classList.add('gizli');
    return;
  }
  kaydir.parentElement.classList.remove('gizli');
  const { gorevler, yer, satirlar, genislik, yukseklik } = yerlesim(sev);
  const soru = gorevler.reduce((t, g) => t + gorevSorulari[g.id].length, 0);
  baslik.replaceChildren(h('b', {}, sev), h('span', { class: 'soluk' }, ` · ${gorevler.length} görev · ${soru} soru`));

  const SOL = 54;
  const AX = 160;
  const AY = 112;
  const W = SOL + genislik * AX + 20;
  const H = yukseklik * AY + 20;
  const merkez = id => ({ x: SOL + yer[id].x * AX + AX / 2, y: yer[id].y * AY + AY / 2 });

  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'cizgiler');
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);
  for (const g of gorevler) {
    for (const [o, tur] of g.on) {
      if (!(o in yer) || GOREV[o].b !== g.b) continue;
      const p = merkez(o);
      const c = merkez(g.id);
      const orta = (p.x + c.x) / 2;
      const yol = document.createElementNS(NS, 'path');
      yol.setAttribute('d', `M${p.x},${p.y} C${orta},${p.y} ${orta},${c.y} ${c.x},${c.y}`);
      const ilgili = secim.tur === 'gorev' && (secim.id === g.id || secim.id === o);
      yol.setAttribute('class', `${tur === 's' ? 'sert' : 'yumusak'}${ilgili ? ' ilgili' : ''}`);
      svg.append(yol);
    }
  }
  const alan = h('div', { class: 'alan', style: `width:${W}px;height:${H}px` });
  for (const s of satirlar) {
    alan.append(h('div', { class: 'serit', style: `top:${s.y * AY}px;height:${s.yukseklik * AY}px;--renk:${s.bolum.renk}` },
      h('span', { class: 'serit-ikon', title: s.bolum.ad }, s.bolum.ikon)));
  }
  alan.append(svg);
  for (const g of gorevler) {
    const m = merkez(g.id);
    const n = gorevSorulari[g.id].length;
    const dis = g.on.filter(([o]) => !(o in yer) || GOREV[o].b !== g.b);
    alan.append(h('button', {
      type: 'button',
      class: `gorev${n ? '' : ' yeni'}${secim.tur === 'gorev' && secim.id === g.id ? ' secili' : ''}`,
      style: `left:${m.x}px;top:${m.y}px;--renk:${BOLUM[g.b].renk}`,
      onclick: () => sec({ tur: 'gorev', id: g.id }),
    },
      h('span', { class: 'sekil' }, h('span', { class: 'ic' }, BOLUM[g.b].ikon)),
      h('span', { class: 'ad' }, g.ad),
      h('span', { class: 'alt' }, n ? `${n} soru` : 'yeni'),
      dis.length ? h('span', { class: 'dis', title: dis.map(([o]) => `${GOREV[o].ad} (${GOREV[o].sev})`).join(', ') }, `↩${dis.length}`) : null));
  }
  kaydir.replaceChildren(alan);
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

function ayrintiSeviye(sev) {
  const ic = seviyeIcerik(sev);
  const soru = ic.gorevler.reduce((t, g) => t + gorevSorulari[g.id].length, 0);
  const yeni = ic.gorevler.filter(g => !gorevSorulari[g.id].length);
  return [
    h('h2', {}, sev),
    h('ul', { class: 'sayilar' },
      h('li', {}, h('b', {}, ic.gorevler.length), ' gramer görevi, ', h('b', {}, soru), ' soru'),
      h('li', {}, h('b', {}, ic.okumalar.length), ' okuma metni'),
      h('li', {}, h('b', {}, ic.desteler.length), ' kelime destesi, ', h('b', {}, ic.desteler.reduce((t, d) => t + d.kelimeler.length, 0)), ' kelime')),
    yeni.length ? h('div', { class: 'linkler' }, h('span', { class: 'etiket-k' }, 'Sorusuz'), yeni.map(g => gorevLink(g.id))) : null,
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
  else icerik = ayrintiSeviye(secim.id);
  ayrinti.replaceChildren(...icerik.flat().filter(Boolean));
  ayrinti.scrollTop = 0;
}

function hepsiniCiz() {
  if (secim.tur === 'gorev' && !GOREV[secim.id]) secim = { tur: 'seviye', id: 'A1' };
  yanCiz();
  sahneCiz();
  ayrintiCiz();
}

hepsiniCiz();
