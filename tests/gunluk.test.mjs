// Hakem raporu 2026-12-30 düzeltmeleri: Bugün durakları, yarım tur, seviye, okuma sırası, zayıf görev, görev dinlemesi.
import test from 'node:test';
import assert from 'node:assert/strict';
import { yukle, oku, sorunYoksa } from './yardimci.mjs';

const G = await yukle('gunluk.js');
const { GOREVLER } = await yukle('agac-veri.js');
const { ESLEME } = await yukle('agac-esleme.js');
const { YENI_SORULAR } = await yukle('agac-sorular.js');
const { KONULAR, SEVIYELER, TUM_SORULAR } = await yukle('sorular.js');
const { DINLEME_SORULARI } = await yukle('agac-dinleme.js');
const { yolKur } = await yukle('yol.js');

const GOREV = Object.fromEntries(GOREVLER.map(g => [g.id, g]));
const soruGorevi = q => (GOREV[ESLEME[q.id]] ? ESLEME[q.id] : q.gorev || GOREVLER.find(g => g.eski === q.konu)?.id);
const sevSira = s => SEVIYELER.indexOf(s);

test('kelime durağı: günün turu (12) bitince ya da sorulabilecek kelime kalmayınca biter', () => {
  assert.equal(G.KELIME_TURU, 12);
  assert.equal(G.kelimeTuruBitti(12, 130), true);
  assert.equal(G.kelimeTuruBitti(8, 130), false);
  assert.equal(G.kelimeTuruBitti(3, 0), true);
  assert.equal(G.kelimeTuruBitti(3, 10), false);
  assert.equal(G.kelimeTuruBitti(0, 0), false);
});

test('gramer durağı: yarıda bırakılan tur bitmiş sayılmaz', () => {
  const gun = '2026-12-30';
  assert.equal(G.gramerTuruBitti({ gun, bitti: false }, gun, 6), false);
  assert.equal(G.gramerTuruBitti({ gun, bitti: true }, gun, 15), true);
  // kayıt yok ya da dünden: tam bir tur kadar cevap
  assert.equal(G.gramerTuruBitti(null, gun, 6), false);
  assert.equal(G.gramerTuruBitti({ gun: '2026-12-29', bitti: true }, gun, 0), false);
  assert.equal(G.gramerTuruBitti(null, gun, 15), true);
});

const depoKur = () => {
  const m = new Map();
  return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k) };
};

test('yarım günlük tur başka oturum açılıp kapanınca silinmez, Bırak deyince silinir', () => {
  const d = depoKur();
  G.yarimYaz(d, 'p', { gunluk: true, i: 8 });
  G.yarimKaldir(d, 'p', false); // başka oturum açıldı
  G.yarimYaz(d, 'p', { gunluk: false, i: 2 });
  G.yarimKaldir(d, 'p', false); // ve bitti
  assert.equal(G.yarimOku(d, 'p', true).i, 8);
  G.yarimKaldir(d, 'p', true);
  assert.equal(G.yarimOku(d, 'p', true), null);
});

test('yarım tur: eski tek anahtardaki günlük tur kaybolmaz', () => {
  const d = depoKur();
  d.setItem('ingDefter.yarim.p', JSON.stringify({ gunluk: true, i: 5 }));
  assert.equal(G.yarimOku(d, 'p', true).i, 5);
  G.yarimKaldir(d, 'p', false);
  assert.equal(G.yarimOku(d, 'p', true).i, 5);
  G.yarimKaldir(d, 'p', true);
  assert.equal(G.yarimOku(d, 'p', true), null);
});

test('görevi olan her sorunun seviyesi görevinin seviyesidir', () => {
  const s = [];
  let farkli = 0;
  for (const q of [...TUM_SORULAR, ...YENI_SORULAR]) {
    const g = GOREV[soruGorevi(q)];
    if (!g) continue;
    if ((q.sev || KONULAR[q.konu]?.sev) !== g.sev) farkli++;
    const sev = G.soruSeviyesi(q, g, KONULAR);
    if (sev !== g.sev) s.push(`${q.id}: ${sev} ≠ ${g.sev}`);
  }
  assert.ok(farkli > 0, 'uyuşmazlık örneği kalmadıysa bu denetim güncellenmeli');
  sorunYoksa(assert, s, 'Seviye uyuşmazlığı');
  assert.equal(G.soruSeviyesi({ konu: 'x', sev: 'B2' }, undefined, {}), 'B2');
});

test('app.js seviyeyi tek yerden alır (yol.js de konuSev ile aynı kaynağı kullanır)', () => {
  const app = oku('app.js');
  assert.match(app, /const konuSev = q => soruSeviyesi\(q, GOREV\[soruGorevi\(q\)\], KONULAR\)/);
  assert.match(app, /yolKur\(\{[^}]*konuSev/);
  assert.doesNotMatch(oku('yol.js'), /q\.sev\b/);
});

test('okuma sırası: kendi seviyesi, sonra yukarı, en son aşağı', () => {
  const l = ['A1', 'B1', 'A2', 'C1', 'B2'].map(sev => ({ sev }));
  assert.deepEqual(G.okumaSirala(l, 'A2', sevSira).map(o => o.sev), ['A2', 'B1', 'B2', 'C1', 'A1']);
});

test('zorlanılan konu: paylaşılan konuda yanlış yapılan görev seçilir', () => {
  const gorevBul = id => id.split(':')[0];
  const c = (soru_id, dogru) => ({ soru_id, dogru, konu: 'reporting_passive' });
  assert.equal(G.zayifGorev([c('it_is_said:1', true), c('he_is_said:1', false), c('he_is_said:2', false), c('it_is_said:2', false)], 'reporting_passive', gorevBul), 'he_is_said');
  assert.equal(G.zayifGorev([c('it_is_said:1', true)], 'reporting_passive', gorevBul), null);
  // gerçek veride de aynı konuyu paylaşan ikinci görev bulunabiliyor
  assert.ok(GOREVLER.filter(g => g.eski === 'reporting_passive').length > 1);
});

test('görev dinleme cevapları Dinleme becerisine sayılır', () => {
  for (const q of DINLEME_SORULARI) assert.equal(G.dinlemeGorevi(q.id), q.gorev, q.id);
  const cevaplar = DINLEME_SORULARI.slice(0, 6).map(q => ({ soru_id: q.id, konu: 'gorev_' + q.gorev, dogru: true, kaynak: 'gorev' }));
  const S = { profil: { seviye: 'A1' }, cevaplar, eski: null };
  const b = yolKur({ S, SORU: {}, KONULAR, MESLEKI_ALANLAR: {}, OKUMA: {}, GOREV, SEVIYELER, sevSira, konuSev: () => null, asilCevaplar: () => cevaplar, t: x => x }).beceriDurumu();
  assert.equal(b.dinleme.n, 6);
  assert.equal(b.dinleme.durum, 'iyi');
  assert.equal(b.gramer.n, 0);
});
