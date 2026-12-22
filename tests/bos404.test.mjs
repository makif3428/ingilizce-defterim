// Boş gövdeli 404: Supabase kütüphanesi bunu başarı sayar, app.js'teki sahteBasariAyikla hataya çevirir.
// Depodaki gerçek kütüphane sahte ağla çalıştırılır; ağa çıkılmaz.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { oku } from './yardimci.mjs';

const app = oku('app.js').replace(/\r\n/g, '\n');
const bas = app.indexOf('async function sahteBasariAyikla');
const son = app.indexOf('const sb = createClient(');
assert.ok(bas > 0 && son > bas, 'app.js bölümü bulunamadı');
assert.match(app.slice(son, app.indexOf('\n', son)), /fetch: sbFetch/);

globalThis.window ??= globalThis;
globalThis.self ??= globalThis;
vm.runInThisContext(oku(oku('index.html').match(/kutuphane\/supabase-[\d.]+\.js/)[0]));
const { createClient } = globalThis.supabase;

function kur(status, govde) {
  const ag = async () => new Response([204, 304].includes(status) ? null : govde, { status });
  const sbFetch = new Function('hizliFetch', app.slice(bas, son) + '\nreturn sbFetch;')(ag);
  return createClient('https://ornek.supabase.co', 'anahtar',
    { auth: { persistSession: false, autoRefreshToken: false }, db: { retry: false }, global: { fetch: sbFetch } });
}
const yazmalar = {
  ekle: sb => sb.from('t').upsert({ a: 1 }),
  duzenle: sb => sb.from('t').update({ a: 1 }).eq('id', 1),
  sil: sb => sb.from('t').delete().eq('id', 1),
  rpc: sb => sb.rpc('f', {}),
};

for (const [ad, yaz] of Object.entries(yazmalar)) {
  for (const govde of ['', '[]']) {
    test(`${ad}: 404 ve gövde "${govde}" başarı sayılmaz`, async () => {
      const { error, status } = await yaz(kur(404, govde));
      assert.ok(error);
      assert.ok(!error.code);
      assert.equal(status, 404);
    });
  }
  test(`${ad}: gerçek başarı bozulmaz`, async () => {
    assert.equal((await yaz(kur(204, null))).error, null);
    assert.equal((await yaz(kur(201, ''))).error, null);
  });
}

test('kodlu 404 olduğu gibi kalır', async () => {
  const { error } = await yazmalar.ekle(kur(404, '{"code":"PGRST205","message":"tablo yok"}'));
  assert.equal(error.code, 'PGRST205');
});

test('okuma isteği değişmez', async () => {
  const { data, error } = await kur(404, '[]').from('t').select();
  assert.equal(error, null);
  assert.deepEqual(data, []);
});
