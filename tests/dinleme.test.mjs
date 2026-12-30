// Görev testindeki dinleme soruları (#64): tur kurma, atlama, puan hesabı ve dikte karşılaştırması.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { yukle, oku } from './yardimci.mjs';

const { turKur, sonucEkle, soruAtla, testSonucu, enIyiSec, dikteSonucu } = await yukle('agac-test.js');
const { DINLEME_SORULARI } = await yukle('agac-dinleme.js');

const ayni = l => l.slice();
const havuz = Array.from({ length: 20 }, (_, i) => ({ id: 'n' + i }));
const dinleme = [1, 2, 3].map(i => ({ id: 'd' + i, ses: 'x' }));
// Turu baştan sona oynatır: karar(soru) → true (doğru), false (yanlış) ya da 'atla'
function oyna(ts, karar) {
  const sorulan = [];
  while (ts.i < ts.sira.length) {
    const q = ts.sira[ts.i], k = karar(q);
    sorulan.push(q.id);
    if (k === 'atla') soruAtla(ts);
    else { sonucEkle(ts, q, k); ts.i++; }
  }
  return sorulan;
}

test('tur: havuzdan 10 soru + 3 dinleme', () => {
  const ts = turKur(havuz, dinleme, ayni);
  assert.equal(ts.toplam, 13);
  assert.equal(ts.sira.filter(q => q.ses).length, 3);
  assert.equal(turKur(havuz, [], ayni).toplam, 10);
});

test('atlanan soru yanlış sayılmaz, toplamdan düşer, test yine biter', () => {
  const ts = turKur(havuz, dinleme, ayni);
  const sorulan = oyna(ts, q => (q.ses ? 'atla' : true));
  assert.equal(sorulan.length, 13);
  assert.equal(ts.toplam, 10);
  assert.equal(ts.ilkDogru, 10);
  assert.equal(ts.yanlislar.length, 0);
  assert.deepEqual(testSonucu(ts), { gerek: 8, gecti: true });
});

test('dinleme cevabı normal soru gibi puana sayılır', () => {
  const ts = turKur(havuz, dinleme, ayni);
  oyna(ts, q => !q.ses); // 10 doğru, 3 yanlış
  assert.equal(ts.ilkDogru, 10);
  assert.equal(ts.yanlislar.length, 3);
  assert.deepEqual(testSonucu(ts), { gerek: 11, gecti: false });
});

test('yanlış turunda atlamak toplamı ve puanı değiştirmez', () => {
  const ts = turKur(havuz, dinleme, ayni);
  oyna(ts, q => q.id !== 'd1');
  Object.assign(ts, { tekrar: true, sira: ts.yanlislar.slice(), i: 0 });
  oyna(ts, () => 'atla');
  assert.equal(ts.toplam, 13);
  assert.equal(ts.ilkDogru, 12);
  assert.equal(testSonucu(ts).gecti, true);
});

test('bütün sorular atlanırsa görev geçilmiş olmaz', () => {
  const ts = turKur([], dinleme, ayni);
  oyna(ts, () => 'atla');
  assert.equal(testSonucu(ts).gecti, false);
});

test('en iyi deneme oranla seçilir ("13/10" görünmez)', () => {
  assert.deepEqual(enIyiSec(undefined, 9, 10), { enIyi: 9, enIyiToplam: 10 });
  assert.deepEqual(enIyiSec({ enIyi: 9, toplam: 10 }, 11, 13), { enIyi: 9, enIyiToplam: 10 });
  assert.deepEqual(enIyiSec({ enIyi: 9, enIyiToplam: 10 }, 13, 13), { enIyi: 13, enIyiToplam: 13 });
});

test('dikte: her kabul edilen yazılış doğru', () => {
  for (const q of DINLEME_SORULARI.filter(q => q.t === 'yaz')) {
    for (const k of q.a) assert.ok(dikteSonucu(q, k.toLowerCase().replace(/[.?!]/g, ''), new Set()).dogru, `${q.id}: ${k}`);
  }
});

test('dikte: kısaltma ve küçük yazım hatası geçer, başka kelime geçmez', () => {
  const q = { a: ['She is washing the dirty cups.'] };
  assert.ok(dikteSonucu(q, "she's washing the dirty cups", new Set()).dogru);
  assert.ok(dikteSonucu(q, 'she is washng the dirty cups', new Set()).dogru);
  assert.ok(!dikteSonucu(q, 'she is washing the dirty cup', new Set(['cup'])).dogru);
  assert.ok(!dikteSonucu(q, 'he is washing the dirty cups', new Set(['he'])).dogru);
});

const { GOREVLER } = await yukle('agac-veri.js');
const ileri = GOREVLER.filter(g => g.sev === 'B1' || g.sev === 'B2');

test('B1-B2: her görevde 2 anlama + 1 dikte, anlama sesi birkaç cümlelik', () => {
  for (const g of ileri) {
    const q = DINLEME_SORULARI.filter(q => q.gorev === g.id);
    assert.deepEqual(q.map(x => x.t).sort(), ['mc', 'mc', 'yaz'], g.id);
    const [az, cok] = g.sev === 'B1' ? [2, 3] : [3, 4];
    for (const x of q.filter(x => x.t === 'mc')) {
      const n = x.ses.split(/[.?!]+(?:\s|$)/).filter(Boolean).length;
      assert.ok(n >= az && n <= cok, `${x.id}: ${n} cümle`);
    }
    for (const x of q) assert.ok(x.ses.length <= 1500, `${x.id}: ses metni uzun`);
  }
  const idler = DINLEME_SORULARI.map(q => q.id);
  assert.equal(new Set(idler).size, idler.length, 'yinelenen kimlik');
});

test('dinleme ses listesindeki her kayıt bir dinleme metni ve dosya adı metnin özeti', () => {
  const metinler = new Set(DINLEME_SORULARI.map(q => q.ses));
  const { cumleler } = JSON.parse(oku('docs/ses-bekleyen-dinleme.json'));
  for (const c of cumleler) { // yükleme bitince liste boşaltılır
    assert.ok(metinler.has(c.metin), c.metin);
    assert.equal(c.dosya, createHash('sha256').update(c.metin.replace(/\s+/g, ' ').toLowerCase()).digest('hex') + '.mp3');
  }
});
