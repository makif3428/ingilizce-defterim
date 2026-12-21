// Tekrar kutusu (Leitner) hesabı ve günlük tur payı: kutu.js saf işlevleri
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { yukle } from './yardimci.mjs';

const { ARALIK, OTURUM_BOYU, kutuHesapla, gunlukPay } = await yukle('kutu.js');

const BUGUN = '2026-12-21', ZAMAN = '2026-12-21T10:00:00.000Z';
// Sahte takvim: bugünün n gün sonrası (YYYY-AA-GG)
const gunEkleFn = n => new Date(Date.UTC(2026, 11, 21 + n)).toISOString().slice(0, 10);
const hesapla = (eski, dogru, ekstra = {}) =>
  kutuHesapla(eski, dogru, { profil: 'p1', soru_id: 'q1', konu: 'k1', bugunTarih: BUGUN, gunEkleFn, zaman: ZAMAN, ...ekstra });
const kutuda = (kutu, sonraki, ek = {}) => ({ profil: 'p1', soru_id: 'q1', konu: 'k1', kutu, sonraki, yanlis_sayisi: 1, dogru_sayisi: 2, guncelleme: 'eski', ...ek });

test('aralıklar 1-3-7-14-30-60 gün', () => {
  assert.deepEqual(ARALIK, { 1: 1, 2: 3, 3: 7, 4: 14, 5: 30, 6: 60 });
});

test('yeni soru, ilk cevap doğru: 2. kutuya girer, 3 gün sonra', () => {
  const k = hesapla(undefined, true);
  assert.equal(k.kutu, 2); assert.equal(k.sonraki, gunEkleFn(3));
  assert.equal(k.dogru_sayisi, 1); assert.equal(k.yanlis_sayisi, 0); assert.equal(k.guncelleme, ZAMAN);
});

test('yeni soru, ilk cevap yanlış: 1. kutuya girer, yarın', () => {
  const k = hesapla(undefined, false);
  assert.equal(k.kutu, 1); assert.equal(k.sonraki, gunEkleFn(1));
  assert.equal(k.yanlis_sayisi, 1); assert.equal(k.dogru_sayisi, 0);
});

test('yeni soru, doğru ama ipuçlu: 1. kutu, yarın (ilerlemez)', () => {
  const k = hesapla(undefined, true, { ipucu: 1 });
  assert.equal(k.kutu, 1); assert.equal(k.sonraki, gunEkleFn(1)); assert.equal(k.dogru_sayisi, 1);
});

test('YDS (yalnizYanlis): ilk doğru kutuya girmez, yanlış girer', () => {
  assert.equal(hesapla(undefined, true, { yalnizYanlis: true }), null);
  assert.equal(hesapla(undefined, false, { yalnizYanlis: true }).kutu, 1);
});

test('vadesi gelmiş doğru cevap bir kutu ilerler, aralık yeni kutuya göre', () => {
  for (const [kutu, bekle, sonra] of [[1, 2, 3], [2, 3, 7], [3, 4, 14], [4, 5, 30], [5, 6, 60]]) {
    const k = hesapla(kutuda(kutu, BUGUN), true);
    assert.equal(k.kutu, bekle, `kutu ${kutu}`); assert.equal(k.sonraki, gunEkleFn(sonra));
    assert.equal(k.dogru_sayisi, 3);
  }
});

test('vadesi gecikmiş doğru cevap da ilerler; 6. kutu 6\'da kalır', () => {
  assert.equal(hesapla(kutuda(2, '2026-12-01'), true).kutu, 3);
  const k = hesapla(kutuda(6, BUGUN), true);
  assert.equal(k.kutu, 6); assert.equal(k.sonraki, gunEkleFn(60));
});

test('yanlış cevap hangi kutuda olursa olsun 1. kutuya ve yarına alır', () => {
  for (const sonraki of ['2026-12-01', BUGUN, '2027-02-01']) { // gecikmiş, bugün, vadesi gelmemiş
    const k = hesapla(kutuda(5, sonraki), false);
    assert.equal(k.kutu, 1); assert.equal(k.sonraki, gunEkleFn(1)); assert.equal(k.yanlis_sayisi, 2);
    assert.equal(k.dogru_sayisi, 2);
  }
});

test('vadesi gelmemiş soruda doğru cevap kutuyu ve tarihi değiştirmez (ipuçlu da)', () => {
  for (const ipucu of [0, 1]) {
    const eski = kutuda(3, gunEkleFn(4));
    const k = hesapla(eski, true, { ipucu });
    assert.equal(k.kutu, 3); assert.equal(k.sonraki, eski.sonraki);
    assert.equal(k.dogru_sayisi, 3); assert.equal(k.guncelleme, ZAMAN);
  }
});

test('vadesi gelmiş soruda ipuçlu doğru: kutu aynı kalır, sonraki o kutunun aralığı kadar', () => {
  const k = hesapla(kutuda(3, BUGUN), true, { ipucu: 2 });
  assert.equal(k.kutu, 3); assert.equal(k.sonraki, gunEkleFn(7)); assert.equal(k.dogru_sayisi, 3);
});

test('eski kayıt değiştirilmez (saf işlev)', () => {
  const eski = kutuda(2, BUGUN); const kopya = { ...eski };
  hesapla(eski, true); hesapla(eski, false);
  assert.deepEqual(eski, kopya);
});

test('günlük pay: tur 15 soru, geciken tekrar azsa tekrar kadar tekrar, en az 5 yeni', () => {
  assert.equal(OTURUM_BOYU, 15);
  assert.deepEqual(gunlukPay(0), { tekrar: 0, yeni: 15 });
  assert.deepEqual(gunlukPay(3), { tekrar: 3, yeni: 12 });
  assert.deepEqual(gunlukPay(10), { tekrar: 10, yeni: 5 });
});

test('günlük pay: tekrar 10\'u aşınca (geciken) en çok 13 tekrar, en az 2 yeni', () => {
  assert.deepEqual(gunlukPay(11), { tekrar: 11, yeni: 4 });
  assert.deepEqual(gunlukPay(13), { tekrar: 13, yeni: 2 });
  assert.deepEqual(gunlukPay(14), { tekrar: 13, yeni: 2 });
  assert.deepEqual(gunlukPay(400), { tekrar: 13, yeni: 2 });
});

test('günlük pay: her durumda tur en çok 15 soru, yeni soru hiç sıfırlanmaz', () => {
  for (let n = 0; n <= 60; n++) {
    const { tekrar, yeni } = gunlukPay(n);
    assert.ok(tekrar + yeni <= OTURUM_BOYU, `n=${n}`); assert.ok(yeni >= 2, `n=${n}`); assert.ok(tekrar <= n, `n=${n}`);
  }
});
