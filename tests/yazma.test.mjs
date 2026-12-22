// Yazma ve mülakat içeriği (#4): yapısal denetim ve ses listesi.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { yukle, oku, sorunYoksa } from './yardimci.mjs';

const { SEVIYELER } = await yukle('sorular.js');
const { YAZMA_GOREVLERI } = await yukle('yazma_gorevleri.js');
const { kelimeSay } = await yukle('yazma.js');

const metin = x => typeof x === 'string' && x.trim() !== '';

test('görev kimlikleri tekil, alanlar dolu', () => {
  const s = [], idler = new Set();
  for (const g of YAZMA_GOREVLERI) {
    if (!metin(g.id) || idler.has(g.id)) s.push(`${g.id}: kimlik boş ya da yinelenen`);
    idler.add(g.id);
    if (!SEVIYELER.includes(g.sev)) s.push(`${g.id}: geçersiz seviye ${g.sev}`);
    if (!['serbest', 'mulakat'].includes(g.tur)) s.push(`${g.id}: geçersiz tür ${g.tur}`);
    if (!metin(g.baslik) || !metin(g.aciklama)) s.push(`${g.id}: başlık ya da açıklama boş`);
    if (g.tur === 'mulakat' && !metin(g.soru)) s.push(`${g.id}: mülakat sorusu yok`);
    if (!g.kaliplar?.length || !g.kaliplar.every(k => k.length === 2 && k.every(metin))) s.push(`${g.id}: kalıplar eksik`);
    if (g.ornekler?.length !== 2 || !g.ornekler.every(metin)) s.push(`${g.id}: 2 örnek olmalı`);
    if (!(g.kontrol?.length >= 4 && g.kontrol.length <= 6) || !g.kontrol.every(metin)) s.push(`${g.id}: 4-6 kontrol maddesi olmalı`);
  }
  sorunYoksa(assert, s, 'Yazma görevi');
});

test('örnek cevaplar hedef uzunluğun içinde', () => {
  const s = [];
  for (const g of YAZMA_GOREVLERI) {
    const [az, cok] = g.uzunluk;
    g.ornekler.forEach((o, i) => { const n = kelimeSay(o); if (n < az || n > cok) s.push(`${g.id} örnek ${i + 1}: ${n} kelime (${az}-${cok})`); });
  }
  sorunYoksa(assert, s, 'Örnek uzunluğu');
});

test('her seviyede iki türden de görev var', () => {
  for (const sev of SEVIYELER) for (const tur of ['serbest', 'mulakat']) {
    assert.ok(YAZMA_GOREVLERI.some(g => g.sev === sev && g.tur === tur), `${sev} ${tur} yok`);
  }
});

test('ses listesindeki her kayıt bir mülakat sorusu ve dosya adı metnin özeti', () => {
  const sorular = new Set(YAZMA_GOREVLERI.map(g => g.soru).filter(Boolean));
  const { cumleler } = JSON.parse(oku('docs/ses-bekleyen-yazma.json'));
  for (const c of cumleler) { // yükleme bitince liste boşaltılır
    assert.ok(sorular.has(c.metin), c.metin);
    assert.equal(c.dosya, createHash('sha256').update(c.metin.replace(/\s+/g, ' ').toLowerCase()).digest('hex') + '.mp3');
  }
});
