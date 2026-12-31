// Tur sonu önerisi (oneri.js) ve "sıradaki ders" (kilit.js)
import test from 'node:test';
import assert from 'node:assert/strict';
import { yukle } from './yardimci.mjs';

const { oneriTuru, yazmaGorevi, YAZMA_GUNU, KONUSMA_GUNU } = await yukle('oneri.js');
const { kilitKur } = await yukle('kilit.js');
const { GOREVLER } = await yukle('agac-veri.js');
const { SEVIYELER } = await yukle('sorular.js');
const { YAZMA_GOREVLERI } = await yukle('yazma_gorevleri.js');

test('çarşamba yazma, cumartesi konuşma, öteki günler sıradaki ders', () => {
  const turler = [0, 1, 2, 3, 4, 5, 6].map(haftaGunu => oneriTuru({ haftaGunu, konusmaVar: true, ders: 'x' }));
  assert.deepEqual(turler, ['ders', 'ders', 'ders', 'yazma', 'ders', 'ders', 'konus']);
  assert.equal(YAZMA_GUNU, 3);
  assert.equal(KONUSMA_GUNU, 6);
});

test('konuşma tanımayan tarayıcıda cumartesi yazma önerilir', () => {
  assert.equal(oneriTuru({ haftaGunu: KONUSMA_GUNU, konusmaVar: false, ders: 'x' }), 'yazma');
});

test('açık ders kalmadıysa yazma önerilir, konuşma günü değişmez', () => {
  assert.equal(oneriTuru({ haftaGunu: 1, konusmaVar: true, ders: null }), 'yazma');
  assert.equal(oneriTuru({ haftaGunu: KONUSMA_GUNU, konusmaVar: true, ders: null }), 'konus');
});

test('yazma görevi kişinin seviyesinden, bitmemiş ilk görevdir', () => {
  for (const sev of SEVIYELER) {
    const l = YAZMA_GOREVLERI.filter(g => g.sev === sev);
    assert.equal(yazmaGorevi(YAZMA_GOREVLERI, {}, sev, SEVIYELER), l[0]);
    assert.equal(yazmaGorevi(YAZMA_GOREVLERI, { [l[0].id]: { bitti: true } }, sev, SEVIYELER), l[1]);
    assert.equal(yazmaGorevi(YAZMA_GOREVLERI, { [l[0].id]: { metin: 'taslak' } }, sev, SEVIYELER), l[0]);
    assert.equal(yazmaGorevi(YAZMA_GOREVLERI, Object.fromEntries(l.map(g => [g.id, { bitti: true }])), sev, SEVIYELER), null);
  }
});

const kur = (biten, seviye) => kilitKur({ tamamMi: id => biten.has(id), profilSeviye: () => seviye });

test('sıradaki ders kişinin seviyesinde açık, bitmemiş ve hattının "sıradaki" görevidir', () => {
  for (const sev of SEVIYELER) {
    const k = kur(new Set(), sev), g = GOREVLER.find(x => x.id === k.sonrakiDers());
    assert.equal(g.sev, sev);
    assert.equal(k.durum(g.id), 'acik');
    assert.equal(k.siradaki(g.b, g.sev), g.id);
    assert.equal(g.b, k.hatSirasi(sev)[0]);
  }
});

test('ders bitirildikçe öneri yarım kalan hatta ilerler; her şey bitince kalmaz', () => {
  const biten = new Set(), k = kur(biten, 'A1');
  const hepsi = GOREVLER.length;
  for (let n = 0; n < hepsi; n++) {
    const id = k.sonrakiDers();
    if (!id) break;
    assert.equal(k.durum(id), 'acik');
    biten.add(id);
  }
  assert.equal(biten.size, hepsi);
  assert.equal(k.sonrakiDers(), null);
});

test('kişinin seviyesinin altındaki görevler önerilmez', () => {
  const k = kur(new Set(GOREVLER.filter(g => g.sev !== 'A1' && g.sev !== 'A2').map(g => g.id)), 'B1');
  assert.equal(k.sonrakiDers(), null);
});
