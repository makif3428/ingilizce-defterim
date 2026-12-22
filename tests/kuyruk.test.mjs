// Kayıt kuyruğu (#88): app.js Node'da içe alınamaz (arayüz), bu yüzden kuyruk bölümü kaynaktan
// olduğu gibi alınır ve sahte sunucu + sahte localStorage ile çalıştırılır. Ağa çıkılmaz.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { oku } from './yardimci.mjs';

const app = oku('app.js').replace(/\r\n/g, '\n');
const bas = app.indexOf('const KUYRUK_ANAHTAR');
const son = app.indexOf("window.addEventListener('online'");
assert.ok(bas > 0 && son > bas, 'app.js kuyruk bölümü bulunamadı');

// cevapla(satir) → sunucunun cevabı ({ error, status })
function kur(cevapla, depo = new Map()) {
  const gonderilen = [];
  const pin = [];
  const localStorage = {
    getItem: k => depo.get(k) ?? null,
    setItem: (k, v) => { if (depo.dolu === k) throw new Error('depolama dolu'); depo.set(k, String(v)); },
    removeItem: k => depo.delete(k),
  };
  const sb = { from: () => ({ upsert: async satir => { gonderilen.push(satir.istemci_id); return cevapla(satir); } }) };
  const S = { profil: { id: 'p1' }, profiller: [{ id: 'p1' }] };
  const api = new Function('localStorage', 'sb', 'S', 't', 'document', 'navigator', 'console', 'setTimeout', 'clearTimeout',
    'anahtarSil', 'pinEkrani', 'cikisAnahtarlariniTemizle',
    app.slice(bas, son) + '\nreturn { yaz, kuyruguGonder, kuyrukOku, reddedileniSakla, reddedilenleriKurtar, durum: () => ({ cevrimdisi, geciciBekliyor }) };')(
    localStorage, sb, S, s => s, { getElementById: () => null }, {}, { warn() {} }, () => 1, () => {},
    id => pin.push(id), () => {}, () => {});
  const reddedilen = () => JSON.parse(depo.get('ingDefter.reddedilen') || '[]');
  return { ...api, depo, gonderilen, pin, reddedilen };
}

const cevap = id => ({ tip: 'cevap', satir: { profil: 'p1', istemci_id: id } });
const TAMAM = { error: null, status: 201 };
const kodsuz = status => ({ error: { message: '<html>hata</html>' }, status });
const ilkHatali = hata => s => (s.istemci_id === 'a' ? hata : TAMAM);
const idler = liste => liste.map(i => i.satir.istemci_id);

for (const status of [400, 401, 403, 404, 413]) {
  test(`kodsuz ${status}: kayıt ayrılır, sıradaki gider`, async () => {
    const k = kur(ilkHatali(kodsuz(status)));
    await k.yaz(cevap('a'), cevap('b'));
    assert.deepEqual(k.gonderilen, ['a', 'b']);
    assert.deepEqual(k.kuyrukOku(), []);
    assert.deepEqual(k.reddedilen().map(r => r.islem.satir.istemci_id), ['a']);
    assert.equal(k.durum().cevrimdisi, false);
  });
}

for (const status of [500, 503, 408, 429]) {
  test(`kodsuz ${status}: kuyrukta bekler, hiçbir kayıt ayrılmaz`, async () => {
    const k = kur(() => kodsuz(status));
    await k.yaz(cevap('a'), cevap('b'));
    assert.deepEqual(idler(k.kuyrukOku()), ['a', 'b']);
    assert.deepEqual(k.reddedilen(), []);
    assert.equal(k.durum().geciciBekliyor, true);
  });
}

test('bağlantı kesik (durum 0): kuyrukta bekler, sıradaki denenmez', async () => {
  const k = kur(() => ({ error: { message: 'TypeError: Failed to fetch', code: '' }, status: 0 }));
  await k.yaz(cevap('a'), cevap('b'));
  assert.deepEqual(k.gonderilen, ['a']);
  assert.deepEqual(idler(k.kuyrukOku()), ['a', 'b']);
  assert.deepEqual(k.reddedilen(), []);
  assert.equal(k.durum().cevrimdisi, true);
});

test('42501: PIN sorulur, kayıtlar kuyrukta kalır', async () => {
  const k = kur(() => ({ error: { message: 'rls', code: '42501' }, status: 401 }));
  await k.yaz(cevap('a'), cevap('b'));
  assert.deepEqual(k.pin, ['p1']);
  assert.deepEqual(idler(k.kuyrukOku()), ['a', 'b']);
  assert.deepEqual(k.reddedilen(), []);
});

test('kodsuz 4xx ile ayrılan cevap her açılışta yeniden denenir, sunucu düzelince gider', async () => {
  const depo = new Map();
  await kur(() => kodsuz(400), depo).yaz(cevap('a'));
  for (let acilis = 0; acilis < 2; acilis++) {
    const k = kur(() => kodsuz(400), depo);
    k.reddedilenleriKurtar();
    assert.deepEqual(idler(k.kuyrukOku()), ['a']);
    await k.kuyruguGonder();
    assert.equal(k.reddedilen().length, 1);
  }
  const k = kur(() => TAMAM, depo);
  k.reddedilenleriKurtar();
  await k.kuyruguGonder();
  assert.deepEqual(k.gonderilen, ['a']);
  assert.deepEqual(k.kuyrukOku(), []);
  assert.deepEqual(k.reddedilen(), []);
});

test('kodlu ret eskisi gibi: ayrılır ve kendiliğinden geri alınmaz', async () => {
  const depo = new Map();
  await kur(() => ({ error: { message: 'kısıt', code: '23514' }, status: 400 }), depo).yaz(cevap('a'));
  const k = kur(() => TAMAM, depo);
  k.reddedilenleriKurtar();
  assert.deepEqual(k.kuyrukOku(), []);
  assert.equal(k.reddedilen().length, 1);
});

test('200 sınırı kodsuz 4xx kayıtlarını düşürmez', () => {
  const k = kur(() => TAMAM);
  for (let i = 0; i < 250; i++) k.reddedileniSakla(cevap('koru' + i), { message: 'x' }, true);
  for (let i = 0; i < 250; i++) k.reddedileniSakla(cevap('eski' + i), { message: 'x' });
  const liste = k.reddedilen();
  assert.equal(liste.filter(r => r.koru).length, 250);
  assert.equal(liste.filter(r => !r.koru).length, 200);
  assert.equal(liste.at(-1).islem.satir.istemci_id, 'eski249');
});

test('reddedilen listesi yazılamazsa kayıt kuyrukta kalır', async () => {
  const k = kur(ilkHatali(kodsuz(400)));
  k.depo.dolu = 'ingDefter.reddedilen';
  await k.yaz(cevap('a'), cevap('b'));
  assert.deepEqual(k.gonderilen, ['a', 'b']);
  assert.deepEqual(idler(k.kuyrukOku()), ['a']);
});
