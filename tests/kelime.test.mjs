// Kelime tekrarı: kelime freni ve günlük yeni sınırı (kelimeTurSecimi), 180 günlük benzetim, biçim ipucu.
import test from 'node:test';
import assert from 'node:assert/strict';
import { yukle, sorunYoksa } from './yardimci.mjs';

const G = await yukle('gunluk.js');
const { kelimeKutusu } = await yukle('kutu.js');
const { DESTELER } = await yukle('desteler.js');
const { MESLEKI_DESTELER } = await yukle('mesleki.js');
const { YDS_DESTELER } = await yukle('yds_desteler.js');

const gun = n => new Date(Date.UTC(2027, 0, 1 + n)).toISOString().slice(0, 10);
const gunu = z => z.slice(0, 10);
const kelime = (en, kutu = 1, sonraki = gun(0)) => ({ en, kutu, sonraki });
const cevap = (en, n) => ({ soru_id: G.kelimeCevapKimligi(en), zaman: gun(n) + 'T10:00:00Z' });
const sec = (kelimeler, ek = {}) => G.kelimeTurSecimi(kelimeler, { bugun: gun(0), gunu, ...ek }).map(k => k.en);
const tekrarlar = n => Array.from({ length: n }, (_, i) => kelime('t' + i, 2));
const yeniler = n => Array.from({ length: n }, (_, i) => kelime('y' + i));
const yeniSayisi = l => l.filter(x => x.startsWith('y')).length;

test('günde en çok 5 yeni kelime; bugün ilk kez sorulanlar sayılır', () => {
  assert.equal(sec(yeniler(20)).length, 5);
  const cevaplar = [cevap('a', 0), cevap('a', 0), cevap('b', 0), cevap('eski', 0), cevap('eski', -3)];
  assert.equal(sec(yeniler(20), { cevaplar }).length, 3);
});

test('bekleyen tekrar 12 yi aşınca yeni kelime girmez, azalınca yeniden gelir', () => {
  assert.equal(yeniSayisi(sec([...tekrarlar(12), ...yeniler(9)])), 5);
  assert.equal(yeniSayisi(sec([...tekrarlar(13), ...yeniler(9)])), 0);
  assert.equal(yeniSayisi(sec([...tekrarlar(3), ...yeniler(40)])), 5, 'frenden birikenler topluca gelmez');
});

test('tur sınırında tekrar önce gelir, yeni kalan yeri doldurur', () => {
  const l = sec([...yeniler(9), ...tekrarlar(10)], { enCok: 12 });
  assert.equal(l.length, 12);
  assert.equal(yeniSayisi(l), 2);
  assert.deepEqual(sec(tekrarlar(10), { enCok: -1 }), []);
});

test('yanlış yapılıp 1. kutuya dönen kelime yeni sayılmaz (yakın geçmiş ve eski özet)', () => {
  const kelimeler = [...tekrarlar(13), kelime('yakin'), kelime('uzak'), kelime('a very long expression that is cut off')];
  const l = sec(kelimeler, { cevaplar: [cevap('yakin', -1)],
    eskiSorular: { [G.kelimeCevapKimligi('uzak')]: [false, []], [G.kelimeCevapKimligi('a very long expression that is cut off')]: [false, []] } });
  assert.equal(l.length, 16);
});

test('vadesi gelmemiş kelime sorulmaz', () => {
  assert.deepEqual(sec([kelime('sonra', 3, gun(2)), kelime('mezun', 6, '9999-12-31')]), []);
});

// Her gün 5 kelime eklenir, bir tur (12) çözülür, %80 doğru. Cevapların son 1000'i ham, eskisi özet (sunucudaki gibi).
// Bekleyen tekrar: vadesi gelmiş, daha önce sorulmuş kelime. sabah = turdan önce, kalan = turdan sonra.
function benzet(baslangic) {
  let tohum = baslangic; // sabit tohumlu rastgele
  const rastgele = () => (tohum = (tohum * 48271) % 2147483647) / 2147483647;
  const karistir = l => l.map(x => [rastgele(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const kelimeler = [], cevaplar = [], eskiSorular = {}, olcum = {};
  for (let g = 1; g <= 180; g++) {
    for (let i = 0; i < 5; i++) kelimeler.push(kelime(`k${g}_${i}`, 1, gun(g)));
    const sorulmus = new Set([...cevaplar.map(c => c.soru_id), ...Object.keys(eskiSorular)]);
    const bekleyen = () => kelimeler.filter(k => k.sonraki <= gun(g) && sorulmus.has(G.kelimeCevapKimligi(k.en))).length;
    const sabah = bekleyen();
    const tur = G.kelimeTurSecimi(kelimeler, { bugun: gun(g), cevaplar, eskiSorular, gunu, enCok: G.KELIME_TURU, karistir });
    assert.ok(tur.filter(k => !sorulmus.has(G.kelimeCevapKimligi(k.en))).length <= G.GUNLUK_YENI_KELIME);
    for (const k of tur) {
      Object.assign(k, kelimeKutusu(k, rastgele() < 0.8, { bugunTarih: gun(g), gunEkleFn: n => gun(g + n) }));
      cevaplar.unshift(cevap(k.en, g));
      sorulmus.add(cevaplar[0].soru_id);
    }
    if ([30, 90, 180].includes(g)) olcum[g] = { sabah, kalan: bekleyen(),
      sorulanKelime: kelimeler.filter(k => sorulmus.has(G.kelimeCevapKimligi(k.en))).length,
      kutu4Ustu: kelimeler.filter(k => k.kutu >= 4).length };
    for (const c of cevaplar.splice(1000)) eskiSorular[c.soru_id] = [true, []];
  }
  return olcum;
}

test('180 günlük benzetim: 30, 90 ve 180. günde bekleyen tekrar birikmiyor', t => {
  const kosular = Array.from({ length: 40 }, (_, i) => benzet(1000 + i * 7919));
  for (const g of [30, 90, 180]) {
    const ort = ad => kosular.reduce((n, o) => n + o[g][ad], 0) / kosular.length;
    const enCok = ad => Math.max(...kosular.map(o => o[g][ad]));
    t.diagnostic(`${g}. gün: sabah ort ${ort('sabah').toFixed(1)} en çok ${enCok('sabah')}; turdan sonra ort ${ort('kalan').toFixed(1)} en çok ${enCok('kalan')}; ` +
      `sorulan kelime ${ort('sorulanKelime').toFixed(0)}/${g * 5}; 4+ kutu ${ort('kutu4Ustu').toFixed(0)}`);
    assert.ok(enCok('kalan') <= 20, `${g}. gün turdan sonra: ${enCok('kalan')}`);
    // Sabah sayısı o gün vadesi gelenlerle oynar: tek koşuda 20'yi aşabilir, ortalamada aşmaz
    assert.ok(ort('sabah') <= 20, `${g}. gün sabah ortalaması: ${ort('sabah')}`);
    if (g >= 90) assert.ok(ort('kutu4Ustu') > 0);
  }
});

test('biçim adı', () => {
  const b = (en, bicim, tr, once = '') => G.kelimeBicimAdi(en, bicim, tr, once);
  assert.equal(b('egg', 'eggs', 'yumurta', 'I eat two '), 'cogul');
  assert.equal(b('meal', 'meals', 'yemek', 'Three '), 'cogul');
  assert.equal(b('cook', 'cooks', 'yemek pişirmek', 'My husband '), 'ucuncu');
  assert.equal(b('plant', 'plants', 'bitki; dikmek', 'She waters her '), 'cogul');
  assert.equal(b('support', 'supports', 'destek; desteklemek', 'My family always '), 'cekimli');
  assert.equal(b('catch', 'caught', 'yetişmek', 'I '), 'gecmis');
  assert.equal(b('catch', 'caught', 'yakalamak', 'He was '), 'v3');
  assert.equal(b('take', 'took', 'almak', 'I '), 'gecmis');
  assert.equal(b('take', 'taken', 'almak', 'It '), 'v3');
  assert.equal(b('look upon', 'looked upon', 'saymak', 'People have long '), 'v3');
  assert.equal(b('dry', 'dried', 'kurutmak', 'Farmers export the '), 'cekimli');
  assert.equal(b('hire', 'hiring', 'işe almak', 'We are '), 'ing');
  assert.equal(b('bring', 'bringing', 'getirmek', 'I am '), 'ing');
  assert.equal(b('look forward to', 'looking forward to', 'dört gözle beklemek', 'I am '), 'ing');
  assert.equal(b('read', 'read', 'okumak', 'I '), null);
});

test('bütün destelerde biçim ipucu kökü söylemeyen bir ada çevrilir ve kök yazılırsa yanlış sayılır', async () => {
  const { kelimeSonucu, bilinenKur } = await yukle('ceviri.js');
  const desteler = [...DESTELER, ...MESLEKI_DESTELER, ...YDS_DESTELER];
  const bilinen = bilinenKur([], desteler), s = [];
  for (const d of desteler) for (const [en, tr, ornek] of d.kelimeler) {
    const yer = G.cumledeKelime(en, ornek);
    if (!yer || yer.bicim.toLowerCase() === en.toLowerCase()) continue;
    const ad = G.kelimeBicimAdi(en, yer.bicim, tr, ornek.slice(0, yer.bas));
    if (!['cogul', 'gecmis', 'ing', 'v3', 'ucuncu', 'cekimli'].includes(ad)) s.push(`${en} -> ${yer.bicim}: ${ad}`);
    if (kelimeSonucu(en, [yer.bicim], bilinen).dogru) s.push(`${en} kökü ${yer.bicim} yerine kabul ediliyor`);
  }
  sorunYoksa(assert, s, 'Biçim ipucu');
});
