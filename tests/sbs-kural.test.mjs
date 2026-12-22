// Yerleştirme sınavının seviye kuralı ve sınırda ek soru (sbs-kural.js), app.js'teki soru seçimiyle birlikte
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { yukle, oku } from './yardimci.mjs';

const { SBS_YERLESTIRME, yerlestir } = await yukle('sbs-kural.js');
const { SBS_SORULAR } = await yukle('sbs_sorular.js');
const SEV = ['A1', 'A2', 'B1', 'B2', 'C1'];
// { A1: [doğru, toplam], ... } → cevap listesi
const cevap = o => Object.entries(o).flatMap(([sev, [d, n]]) => Array.from({ length: n }, (_, i) => ({ sev, dogru: i < d })));
const sonuc = o => { const r = yerlestir(cevap({ A1: [8, 8], A2: [0, 8], B1: [0, 8], B2: [0, 8], C1: [0, 8], ...o }), SEV); return [r.seviye, r.ek]; };

test('net sonuçta ek soru yok: 6 ve üstü geçer, 3 ve altı kalır', () => {
  assert.deepEqual(sonuc({ A1: [0, 8] }), ['A1', null]);
  assert.deepEqual(sonuc({ A2: [6, 8], B1: [3, 8] }), ['A2', null]);
  assert.deepEqual(sonuc({ A2: [8, 8], B1: [8, 8], B2: [8, 8], C1: [8, 8] }), ['C1', null]);
});

test('kalınan seviyenin üstü sayılmaz ve oradan ek soru istenmez', () => {
  assert.deepEqual(sonuc({ A2: [2, 8], B1: [5, 8], B2: [8, 8] }), ['A1', null]);
});

test('8 soruda 4 ya da 5 doğru: o seviyeden ek soru istenir', () => {
  assert.deepEqual(sonuc({ A2: [4, 8] }), ['A1', 'A2']);
  assert.deepEqual(sonuc({ A2: [8, 8], B1: [5, 8], B2: [4, 8] }), ['A2', 'B1']);
});

test('ek sorudan sonra 16 soruda 10 ile geçilir, sonra üst seviyeye bakılır', () => {
  assert.deepEqual(sonuc({ A2: [9, 16] }), ['A1', null]);
  assert.deepEqual(sonuc({ A2: [10, 16] }), ['A2', null]);
  assert.deepEqual(sonuc({ A2: [10, 16], B1: [5, 8] }), ['A2', 'B1']);
  assert.deepEqual(sonuc({ A1: [7, 12], A2: [8, 8] }), ['A1', null]); // A1 havuzunda yalnız 4 ek soru var
  assert.deepEqual(sonuc({ A1: [8, 12], A2: [8, 8] }), ['A2', null]);
});

// app.js'teki gerçek seçim işlevi
const app = oku('app.js').replace(/\r\n/g, '\n');
const bas = app.indexOf('function sbsSorulariSec'), son = app.indexOf('\n}\n', bas) + 3;
const sec = new Function('SBS_SORULAR', 'SBS_YERLESTIRME', 'SEVIYELER', 'karistir', app.slice(bas, son) + 'return sbsSorulariSec;')(SBS_SORULAR, SBS_YERLESTIRME, SEV, x => x);

test('ek sorular o seviyeden gelir, sınavda sorulmuş soru tekrarlanmaz', () => {
  const ilk = sec('yerlestirme', null, []);
  assert.equal(ilk.length, 40);
  for (const sv of SEV) {
    const ek = sec('yerlestirme', null, [], sv, ilk);
    assert.equal(ek.length, sv === 'A1' ? 4 : 8, sv);
    assert.ok(ek.every(q => q.sev === sv && !ilk.includes(q)), sv);
  }
});

test('her sınav en çok bir ek turla biter: ek istenen seviyeden ikinci kez istenmez', () => {
  for (let n = 0; n < 500; n++) {
    const sorular = sec('yerlestirme', null, []), c = [], istenen = [];
    for (let i = 0; i < sorular.length; i++) {
      c.push({ sev: sorular[i].sev, dogru: Math.random() < .6 });
      if (i === sorular.length - 1) {
        const { ek } = yerlestir(c, SEV);
        if (ek) { istenen.push(ek); sorular.push(...sec('yerlestirme', null, [], ek, sorular)); }
      }
    }
    assert.equal(new Set(istenen).size, istenen.length);
    assert.equal(yerlestir(c, SEV).ek, null);
  }
});
