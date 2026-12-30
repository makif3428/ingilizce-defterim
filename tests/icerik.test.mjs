// İçerik denetimi (#79): bütün soru dosyalarında yapısal hatalar.
import test from 'node:test';
import assert from 'node:assert/strict';
import { yukle, sorunYoksa } from './yardimci.mjs';

const { KONULAR, SEVIYELER, TUM_SORULAR, SORU } = await yukle('sorular.js');
const { YENI_SORULAR } = await yukle('agac-sorular.js');
const { DINLEME_SORULARI } = await yukle('agac-dinleme.js');
const { GOREVLER, BOLUMLER } = await yukle('agac-veri.js');
const { ESLEME } = await yukle('agac-esleme.js');
const { DERSLER } = await yukle('agac-dersler.js');
const { MESLEKI_SORULAR, MESLEKI_ALANLAR, MESLEKI_DESTELER } = await yukle('mesleki.js');
const { YDS_SORULAR, YDS_PARCALAR } = await yukle('yds_sorular.js');
const { YDS_DESTELER } = await yukle('yds_desteler.js');
const { DESTELER } = await yukle('desteler.js');
const { OKUMALAR } = await yukle('okuma.js');
const { SBS_SORULAR, SBS_SORU } = await yukle('sbs_sorular.js');

const gorevIdleri = new Set(GOREVLER.map(g => g.id));
const bolumIdleri = new Set(BOLUMLER.map(b => b.id));
const sevler = new Set(SEVIYELER);
const metin = x => typeof x === 'string' && x.trim() !== '';

// Her soru dosyası: ad, liste, konu alanının adı, geçerli konular
const DOSYALAR = [
  { ad: 'sorular.js (TUM_SORULAR)', liste: TUM_SORULAR, alan: 'konu', gecerli: new Set(Object.keys(KONULAR)) },
  { ad: 'agac-sorular.js', liste: YENI_SORULAR, alan: 'gorev', gecerli: gorevIdleri },
  { ad: 'agac-dinleme.js', liste: DINLEME_SORULARI, alan: 'gorev', gecerli: gorevIdleri },
  { ad: 'mesleki.js', liste: MESLEKI_SORULAR, alan: 'konu', gecerli: new Set(Object.keys(MESLEKI_ALANLAR)) },
  { ad: 'yds_sorular.js', liste: YDS_SORULAR, alan: null, gecerli: null },
];
const TUR = new Set(['mc', 'yaz', 'cevir']);

test('her soruda zorunlu alanlar var (id, t, s, a, ac, konu/görev, seviye)', () => {
  const s = [];
  for (const { ad, liste, alan, gecerli } of DOSYALAR) {
    for (const q of liste) {
      const n = `${ad}: ${q.id}`;
      if (!metin(q.id)) s.push(`${ad}: kimliksiz soru (${JSON.stringify(q).slice(0, 60)})`);
      if (!TUR.has(q.t)) s.push(`${n}: bilinmeyen tür ${q.t}`);
      if (!metin(q.s)) s.push(`${n}: soru metni boş`);
      if (!metin(q.ac)) s.push(`${n}: açıklama (ac) boş`);
      if (q.a === undefined || q.a === null) s.push(`${n}: cevap (a) yok`);
      if (q.sev !== undefined && !sevler.has(q.sev)) s.push(`${n}: geçersiz seviye ${q.sev}`);
      if (alan && !metin(q[alan])) s.push(`${n}: ${alan} yok`);
      if (alan && metin(q[alan]) && !gecerli.has(q[alan])) s.push(`${n}: tanımsız ${alan} "${q[alan]}"`);
    }
  }
  sorunYoksa(assert, s, 'Eksik ya da tanımsız alan');
});

test('soru kimlikleri bütün dosyalarda benzersiz', () => {
  const goruldu = new Map(), s = [];
  for (const { ad, liste } of DOSYALAR) {
    for (const q of liste) {
      if (goruldu.has(q.id)) s.push(`${q.id}: ${goruldu.get(q.id)} ve ${ad}`);
      else goruldu.set(q.id, ad);
    }
  }
  sorunYoksa(assert, s, 'Yinelenen kimlik');
});

// Veritabanı sınırı: ing_cevaplar ve ing_kutular 40 (yanlış turunda sona '~t' eklenir, o yüzden 38), ing_sbs_cevaplar 20
test('soru kimlikleri veritabanı sınırına sığıyor', () => {
  const uzun = [
    ...DOSYALAR.flatMap(d => d.liste).filter(q => q.id.length > 38),
    ...SBS_SORULAR.filter(q => q.id.length > 20),
  ].map(q => q.id);
  assert.deepEqual(uzun, []);
});

test('şıklı sorular: cevap aralıkta, şıklar dolu ve birbirinden farklı', () => {
  const s = [];
  for (const { ad, liste } of DOSYALAR) {
    for (const q of liste.filter(q => q.t === 'mc')) {
      const n = `${ad}: ${q.id}`;
      if (!Array.isArray(q.c) || q.c.length < 2) { s.push(`${n}: en az 2 şık gerekir`); continue; }
      if (!Number.isInteger(q.a) || q.a < 0 || q.a >= q.c.length) s.push(`${n}: cevap sırası aralık dışı (a=${q.a}, şık sayısı ${q.c.length})`);
      if (q.c.some(c => !metin(c))) s.push(`${n}: boş şık`);
      const norm = q.c.map(c => String(c).trim().toLowerCase());
      if (new Set(norm).size !== norm.length) s.push(`${n}: aynı şık iki kez var (${JSON.stringify(q.c)})`);
    }
  }
  sorunYoksa(assert, s, 'Şıklı soru hatası');
});

test('yazmalı ve çeviri soruları: kabul listesi dolu, boş eleman yok', () => {
  const s = [];
  for (const { ad, liste } of DOSYALAR) {
    for (const q of liste.filter(q => q.t === 'yaz' || q.t === 'cevir')) {
      const n = `${ad}: ${q.id}`;
      if (!Array.isArray(q.a) || q.a.length === 0) { s.push(`${n}: kabul listesi (a) boş ya da dizi değil`); continue; }
      if (q.a.some(x => !metin(x))) s.push(`${n}: kabul listesinde boş eleman`);
    }
  }
  sorunYoksa(assert, s, 'Yazmalı soru hatası');
});

test('dinleme soruları: her A1-B2 görevinde 3 tane, sesli metin benzersiz', () => {
  const s = [], sayi = {}, sesler = new Set();
  const hedef = GOREVLER.filter(g => ['A1', 'A2', 'B1', 'B2'].includes(g.sev)).map(g => g.id);
  for (const q of DINLEME_SORULARI) {
    sayi[q.gorev] = (sayi[q.gorev] || 0) + 1;
    if (!hedef.includes(q.gorev)) s.push(`${q.id}: A1-B2 görevi değil (${q.gorev})`);
    if (!metin(q.ses)) { s.push(`${q.id}: sesli metin boş`); continue; }
    // Parantez ve Türkçe harf seslendirilmez; ses dosyasının adı bu metnin özetidir
    if (!/^[A-Za-z0-9 ,.;'?!-]+$/.test(q.ses) || q.ses !== q.ses.trim().replace(/\s+/g, ' ')) s.push(`${q.id}: sesli metinde beklenmeyen karakter`);
    const k = q.ses.toLowerCase();
    if (sesler.has(k)) s.push(`${q.id}: aynı cümle iki kez`);
    sesler.add(k);
    if (q.t === 'yaz') {
      if (q.a?.[0] !== q.ses) s.push(`${q.id}: kabul listesinin ilki sesli metin olmalı`);
      if (/[0-9]/.test(q.ses)) s.push(`${q.id}: diktede rakam olmamalı`);
    } else if (q.t !== 'mc') s.push(`${q.id}: tür mc ya da yaz olmalı`);
    else if (q.c.length !== 3) s.push(`${q.id}: 3 şık beklenir`);
  }
  for (const g of hedef) if (sayi[g] !== 3) s.push(`${g}: ${sayi[g] || 0} dinleme sorusu (3 olmalı)`);
  sorunYoksa(assert, s, 'Dinleme hatası');
});

test('YDS soruları: set ve parça tanımlı', () => {
  const s = [];
  const setler = new Set(['ornek', 'pratik']);
  for (const q of YDS_SORULAR) {
    if (!metin(q.bolum)) s.push(`${q.id}: bölüm yok`);
    if (!metin(q.set)) s.push(`${q.id}: set yok`);
    else if (!setler.has(q.set) && !/^deneme\d+$/.test(q.set)) s.push(`${q.id}: bilinmeyen set ${q.set}`);
    if (q.parca !== undefined && !YDS_PARCALAR[q.parca]) s.push(`${q.id}: tanımsız parça ${q.parca}`);
  }
  sorunYoksa(assert, s, 'YDS hatası');
});

test('görevler: kimlik benzersiz, bölüm ve önkoşullar tanımlı', () => {
  const s = [], goruldu = new Set();
  for (const g of GOREVLER) {
    if (goruldu.has(g.id)) s.push(`${g.id}: yinelenen görev kimliği`);
    goruldu.add(g.id);
    if (!bolumIdleri.has(g.b)) s.push(`${g.id}: tanımsız bölüm ${g.b}`);
    if (!sevler.has(g.sev)) s.push(`${g.id}: geçersiz seviye ${g.sev}`);
    // on: [[görev, tür]], tür 's' (şart) ya da 'y' (yardımcı)
    for (const [o, tur] of g.on || []) {
      if (!gorevIdleri.has(o)) s.push(`${g.id}: tanımsız önkoşul ${o}`);
      if (tur !== 's' && tur !== 'y') s.push(`${g.id}: önkoşul ${o} için geçersiz tür ${tur}`);
      if (o === g.id) s.push(`${g.id}: kendi kendinin önkoşulu`);
    }
    if (g.eski && !KONULAR[g.eski]) s.push(`${g.id}: tanımsız eski konu ${g.eski}`);
  }
  sorunYoksa(assert, s, 'Görev hatası');
});

test('eski soru → görev eşlemesi ve dersler tanımsız bir şeye bağlanmıyor', () => {
  const s = [];
  for (const [soru, gorev] of Object.entries(ESLEME)) {
    if (!SORU[soru] && !SBS_SORU[soru]) s.push(`ESLEME: tanımsız soru ${soru}`);
    if (!gorevIdleri.has(gorev)) s.push(`ESLEME: ${soru} → tanımsız görev ${gorev}`);
  }
  for (const gorev of Object.keys(DERSLER)) if (!gorevIdleri.has(gorev)) s.push(`DERSLER: tanımsız görev ${gorev}`);
  sorunYoksa(assert, s, 'Eşleme hatası');
});

test('konular: seviye ve kural metni var', () => {
  const s = [];
  for (const [id, k] of Object.entries(KONULAR)) {
    if (!sevler.has(k.sev)) s.push(`${id}: geçersiz seviye`);
    if (!metin(k.ad) || !metin(k.kural)) s.push(`${id}: ad ya da kural boş`);
  }
  sorunYoksa(assert, s, 'Konu hatası');
});

test('kelime desteleri: kimlik benzersiz, [İngilizce, Türkçe, örnek] dolu', () => {
  const s = [], goruldu = new Set();
  for (const [ad, liste] of [['desteler.js', DESTELER], ['mesleki.js', MESLEKI_DESTELER], ['yds_desteler.js', YDS_DESTELER]]) {
    for (const d of liste) {
      const n = `${ad}: ${d.id}`;
      if (goruldu.has(d.id)) s.push(`${n}: yinelenen deste kimliği`);
      goruldu.add(d.id);
      if (!sevler.has(d.sev)) s.push(`${n}: geçersiz seviye ${d.sev}`);
      if (!Array.isArray(d.kelimeler) || d.kelimeler.length === 0) { s.push(`${n}: kelime listesi boş`); continue; }
      d.kelimeler.forEach((k, i) => {
        if (!Array.isArray(k) || !metin(k[0]) || !metin(k[1])) s.push(`${n}: ${i + 1}. kelime eksik (${JSON.stringify(k).slice(0, 50)})`);
        else if (ad !== 'yds_desteler.js' && !metin(k[2])) s.push(`${n}: "${k[0]}" örnek cümlesi boş`);
      });
    }
  }
  sorunYoksa(assert, s, 'Deste hatası');
});

test('mesleki desteler tanımlı alana bağlı', () => {
  const s = [];
  const idler = new Set(MESLEKI_DESTELER.map(d => d.id));
  for (const [id, a] of Object.entries(MESLEKI_ALANLAR)) {
    for (const d of a.desteler || []) if (!idler.has(d)) s.push(`${id}: tanımsız deste ${d}`);
  }
  sorunYoksa(assert, s, 'Mesleki hata');
});

test('okuma metinleri: kimlik benzersiz, soruların cevabı aralıkta', () => {
  const s = [], goruldu = new Set();
  for (const o of OKUMALAR) {
    if (goruldu.has(o.id)) s.push(`${o.id}: yinelenen okuma kimliği`);
    goruldu.add(o.id);
    if (!sevler.has(o.sev)) s.push(`${o.id}: geçersiz seviye ${o.sev}`);
    if (!metin(o.metin) || !metin(o.baslik)) s.push(`${o.id}: başlık ya da metin boş`);
    (o.sorular || []).forEach((q, i) => {
      const n = `${o.id} soru ${i + 1}`;
      if (!metin(q.s)) s.push(`${n}: soru metni boş`);
      if (!Array.isArray(q.c) || q.c.some(c => !metin(c))) s.push(`${n}: şıklar eksik ya da boş`);
      else {
        if (!Number.isInteger(q.a) || q.a < 0 || q.a >= q.c.length) s.push(`${n}: cevap aralık dışı`);
        if (new Set(q.c.map(c => c.trim().toLowerCase())).size !== q.c.length) s.push(`${n}: aynı şık iki kez`);
      }
    });
  }
  sorunYoksa(assert, s, 'Okuma hatası');
});

test('SBS soruları: kimlik benzersiz, şık ve cevap sağlam', () => {
  const s = [], goruldu = new Set();
  for (const q of SBS_SORULAR) {
    if (goruldu.has(q.id)) s.push(`${q.id}: yinelenen kimlik`);
    goruldu.add(q.id);
    if (!metin(q.ac)) s.push(`${q.id}: açıklama boş`);
    if (q.t === 'mc') {
      if (!Array.isArray(q.c) || q.c.some(c => !metin(c))) s.push(`${q.id}: boş şık`);
      else {
        if (!Number.isInteger(q.a) || q.a < 0 || q.a >= q.c.length) s.push(`${q.id}: cevap aralık dışı`);
        if (new Set(q.c.map(c => c.trim().toLowerCase())).size !== q.c.length) s.push(`${q.id}: aynı şık iki kez`);
      }
    } else if (q.t === 'sira') {
      if (!Array.isArray(q.kelimeler) || q.kelimeler.some(k => !metin(k))) s.push(`${q.id}: boş kelime`);
      if (!Array.isArray(q.dogrular) || !q.dogrular.length) s.push(`${q.id}: doğru cümle yok`);
    } else s.push(`${q.id}: bilinmeyen tür ${q.t}`);
  }
  sorunYoksa(assert, s, 'SBS hatası');
});
