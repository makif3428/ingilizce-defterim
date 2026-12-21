// sw.js davranışı: sahte önbellek ve ağ ile (tarayıcı gerekmez)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { oku } from './yardimci.mjs';

const KAYNAK = oku('sw.js');
const ORIGIN = 'https://site.test';

function ortam({ ag, onbellekler = {} }) {
  const depo = new Map(Object.entries(onbellekler).map(([ad, kayit]) => [ad, new Map(Object.entries(kayit))]));
  const anahtar = x => (typeof x === 'string' ? x : x.url);
  const caches = {
    async open(ad) {
      if (!depo.has(ad)) depo.set(ad, new Map());
      const m = depo.get(ad);
      return { async match(x) { const v = m.get(anahtar(x)); return v === undefined ? undefined : new Response(v); },
        async put(x, y) { m.set(anahtar(x), await y.text()); } };
    },
    async keys() { return [...depo.keys()]; },
    async delete(ad) { return depo.delete(ad); },
    async match(x) { for (const m of depo.values()) { const v = m.get(anahtar(x)); if (v !== undefined) return new Response(v); } return undefined; },
  };
  const olaylar = {};
  const self = { location: { href: ORIGIN + '/', origin: ORIGIN }, addEventListener: (t, f) => { olaylar[t] = f; }, skipWaiting: async () => { self.atlandi = true; }, clients: { claim: async () => {} } };
  // Zaman aşımı gerçek 4 sn beklemesin: gecikmeler 100'e bölünür
  const zaman = (f, ms) => setTimeout(f, ms / 100);
  new Function('self', 'caches', 'fetch', 'setTimeout', KAYNAK)(self, caches, ag, zaman);
  const olay = (istek = null) => { let soz; return { request: istek, waitUntil: p => { soz = p; }, respondWith: p => { soz = p; }, sonuc: () => soz }; };
  return { self, depo, olaylar, olay };
}
const tamam = govde => new Response(govde, { status: 200 });

test('kurulum bir dosyayı indiremezse başarısız olur, eski önbellek silinmez', async () => {
  const e = ortam({ ag: async d => (String(d).includes('app.js') ? new Response('', { status: 500 }) : tamam('x')), onbellekler: { 'defter-v0': { [ORIGIN + '/index.html']: 'eski' } } });
  const o = e.olay();
  e.olaylar.install(o);
  await assert.rejects(o.sonuc());
  assert.ok(e.depo.has('defter-v0'), 'eski önbellek duruyor');
  assert.equal([...e.depo.keys()].filter(a => a !== 'defter-v0').length, 0, 'yarım yeni önbellek temizlendi');
  assert.ok(!e.self.atlandi, 'eski sürüm hemen bırakılmadı');
});

test('kurulum eksiksiz biterse sürüm önbelleği dolar', async () => {
  const e = ortam({ ag: async () => tamam('içerik') });
  const o = e.olay(); e.olaylar.install(o); await o.sonuc();
  const surum = [...e.depo.keys()].find(a => /^defter-v\d+$/.test(a));
  assert.ok(surum); assert.ok(e.depo.get(surum).size > 10); assert.ok(e.self.atlandi);
});

test('etkinleşince yalnız eski defter- önbellekleri silinir; sesler ve başka sitelerinkiler kalır', async () => {
  const e = ortam({ ag: async () => tamam(''), onbellekler: { 'defter-v0': {}, 'defter-sesler': {}, 'baska-site-v1': {}, 'workbox-x': {} } });
  const surum = /const SURUM = '([^']+)'/.exec(KAYNAK)[1];
  await (await e.self.caches?.open?.(surum)); // yok sayılır
  const o = e.olay(); e.olaylar.activate(o); await o.sonuc();
  const kalan = [...e.depo.keys()].sort();
  assert.deepEqual(kalan, ['baska-site-v1', 'defter-sesler', 'workbox-x']);
});

test('ağ yavaşsa önbellekteki kopya verilir; kopya yoksa ağ beklenir', async () => {
  const yavas = ms => new Promise(c => setTimeout(() => c(tamam('ağdan')), ms));
  const surum = /const SURUM = '([^']+)'/.exec(KAYNAK)[1];
  const e = ortam({ ag: () => yavas(2000), onbellekler: { [surum]: { [ORIGIN + '/style.css']: 'kopya' } } });
  const o1 = e.olay(new Request(ORIGIN + '/style.css')); e.olaylar.fetch(o1);
  assert.equal(await (await o1.sonuc()).text(), 'kopya');
  const o2 = e.olay(new Request(ORIGIN + '/yeni.js')); e.olaylar.fetch(o2);
  assert.equal(await (await o2.sonuc()).text(), 'ağdan');
});

test('ağ bir kez zaman aşımına uğrayınca sonraki dosyalar yeniden beklemez', async () => {
  const surum = /const SURUM = '([^']+)'/.exec(KAYNAK)[1];
  const e = ortam({ ag: () => new Promise(() => {}), onbellekler: { [surum]: { [ORIGIN + '/a.js']: 'a', [ORIGIN + '/b.js']: 'b' } } });
  const iste = async ad => { const bas = performance.now(); const o = e.olay(new Request(ORIGIN + ad)); e.olaylar.fetch(o); return [await (await o.sonuc()).text(), performance.now() - bas]; };
  const [a, ilk] = await iste('/a.js'), [b, ikinci] = await iste('/b.js?v=2');
  assert.equal(a + b, 'ab');
  assert.ok(ilk >= 35 && ikinci < 30, `ilk ${ilk} ms, ikinci ${ikinci} ms`);
});

test('ağ hızlıysa ağdan gelen verilir ve önbelleğe yazılır', async () => {
  const surum = /const SURUM = '([^']+)'/.exec(KAYNAK)[1];
  const e = ortam({ ag: async () => tamam('yeni'), onbellekler: { [surum]: { [ORIGIN + '/style.css']: 'eski' } } });
  const o = e.olay(new Request(ORIGIN + '/style.css')); e.olaylar.fetch(o);
  assert.equal(await (await o.sonuc()).text(), 'yeni');
  await new Promise(c => setTimeout(c, 20));
  assert.equal(e.depo.get(surum).get(ORIGIN + '/style.css'), 'yeni');
});

test('internet yokken önbellek, o da yoksa hata döner', async () => {
  const surum = /const SURUM = '([^']+)'/.exec(KAYNAK)[1];
  const e = ortam({ ag: async () => { throw new TypeError('ağ yok'); }, onbellekler: { [surum]: { [ORIGIN + '/index.html']: 'sayfa' } } });
  const o1 = e.olay(new Request(ORIGIN + '/index.html')); e.olaylar.fetch(o1);
  assert.equal(await (await o1.sonuc()).text(), 'sayfa');
  const o2 = e.olay(new Request(ORIGIN + '/yok.js')); e.olaylar.fetch(o2);
  assert.equal((await o2.sonuc()).type, 'error');
});

test('?v=N\'li modül önbellekte tam adresiyle varsa ağa gitmeden verilir (karışık sürüm olmaz)', async () => {
  const surum = /const SURUM = '([^']+)'/.exec(KAYNAK)[1];
  let agSayisi = 0;
  const e = ortam({ ag: async () => { agSayisi++; return tamam('v3'); }, onbellekler: { [surum]: { [ORIGIN + '/yds.js?v=2']: 'v2', [ORIGIN + '/yds.js']: 'v3' } } });
  const o = e.olay(new Request(ORIGIN + '/yds.js?v=2')); e.olaylar.fetch(o);
  assert.equal(await (await o.sonuc()).text(), 'v2'); assert.equal(agSayisi, 0);
});

test('dış adresler (Supabase) service worker tarafından ele alınmaz', async () => {
  const e = ortam({ ag: async () => tamam('') });
  const o = e.olay(new Request('https://baska.supabase.co/rest/v1/x')); e.olaylar.fetch(o);
  assert.equal(o.sonuc(), undefined);
});
