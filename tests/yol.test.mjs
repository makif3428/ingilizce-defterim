// Yol haritası: beceri durumu, son 1000 cevaptan eski özeti (S.eski) de hesaba katmalı (#76)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { yukle } from './yardimci.mjs';

const { yolKur } = await yukle('yol.js');

const kur = (cevaplar, eski) => {
  const S = { profil: { seviye: 'B1' }, cevaplar, eski };
  const SEV = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const ctx = { S, SORU: {}, KONULAR: {}, MESLEKI_ALANLAR: {}, OKUMA: {}, SEVIYELER: SEV, sevSira: s => SEV.indexOf(s), konuSev: () => null,
    asilCevaplar: () => S.cevaplar, t: x => x };
  return yolKur(ctx).beceriDurumu();
};
const cevap = (konu, dogru) => ({ soru_id: 'x', konu, dogru, kaynak: 'bugun' });

test('eski özet yokken yalnız ham cevaplar sayılır', () => {
  const b = kur([cevap('kelime', true), cevap('kelime', false)], null);
  assert.equal(b.kelime.n, 2); assert.equal(b.kelime.durum, 'az');
});

test('ham pencerede hiç kelime cevabı yoksa eski özetten tamamlanır', () => {
  const b = kur([], { konular: { kelime: { toplam: 200, dogru: 150, son: Array(10).fill(true) } } });
  assert.equal(b.kelime.n, 10); assert.equal(b.kelime.oran, 1); assert.equal(b.kelime.durum, 'iyi');
});

test('ham cevaplar önce gelir, eski özet 30 sınırına kadar tamamlar', () => {
  const ham = Array.from({ length: 3 }, () => cevap('okuma', false));
  const b = kur(ham, { konular: { okuma: { toplam: 50, dogru: 40, son: [true, true, true, true, true, true, true, true, true, true] } } });
  assert.equal(b.okuma.n, 13); assert.equal(Math.round(b.okuma.oran * 100), 77);
});

test('ham cevap 30 ya da fazlaysa eski özet karışmaz', () => {
  const ham = Array.from({ length: 30 }, () => cevap('dinleme', false));
  const b = kur(ham, { konular: { dinleme: { toplam: 90, dogru: 90, son: Array(10).fill(true) } } });
  assert.equal(b.dinleme.n, 30); assert.equal(b.dinleme.oran, 0);
});

test('gramer: eski özetteki gramer konuları sayılır, mesleki alanlar sayılmaz', () => {
  const ham = [];
  const S = { profil: { seviye: 'B1' }, cevaplar: ham, eski: { konular: {
    gorev_a: { toplam: 9, dogru: 9, son: Array(6).fill(true) }, mes_x: { toplam: 9, dogru: 9, son: Array(6).fill(true) } } } };
  const SEV = ['A1', 'A2', 'B1'];
  const b = yolKur({ S, SORU: {}, KONULAR: {}, MESLEKI_ALANLAR: { mes_x: {} }, OKUMA: {}, SEVIYELER: SEV, sevSira: s => SEV.indexOf(s), konuSev: () => null,
    asilCevaplar: () => ham, t: x => x }).beceriDurumu();
  assert.equal(b.gramer.n, 6);
});
