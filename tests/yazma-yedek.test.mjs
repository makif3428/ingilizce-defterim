// Yazma metinlerinin sunucu yedeği (yazma.js): sahte sunucu ve sahte localStorage, ağa çıkılmaz.
import test from 'node:test';
import assert from 'node:assert/strict';
import { yukle } from './yardimci.mjs';

const { yazmaKur, yazmaEsitle, kayitlariOku, kayitYaz, bekliyor, kopyaListesi } = await yukle('yazma.js');

const depoKur = () => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)) }; };

// ing_yazmalar + ing_yazma_kaydet: sürüm tutarsa yazar, tutmazsa satırı geri döner
function sunucuKur() {
  const satirlar = new Map();
  const s = { satirlar, gonderim: 0, hata: null, rpcArasi: null };
  s.sb = {
    from: () => ({ select: () => ({ eq: async (_, profil) => (s.hata ? { error: s.hata } : {
      data: [...satirlar].filter(([k]) => k.startsWith(profil + '/')).map(([k, v]) => ({ gorev_id: k.split('/')[1], ...structuredClone(v) })), error: null }) }) }),
    rpc: async (_, { p_profil, p_gorev, p_kayit, p_taban }) => {
      if (s.hata) return { error: s.hata };
      await s.rpcArasi?.();
      const k = p_profil + '/' + p_gorev, eski = satirlar.get(k);
      if (eski ? eski.surum !== p_taban : false) return { data: { tamam: false, satir: structuredClone(eski) } };
      const { bittiMetin, ...kalan } = structuredClone(p_kayit);
      const surum = (eski?.surum || 0) + 1;
      satirlar.set(k, { ...kalan, bitti_metin: bittiMetin, surum });
      s.gonderim++;
      return { data: { tamam: true, surum } };
    },
  };
  return s;
}

const cihaz = sunucu => {
  const depo = depoKur();
  return {
    depo,
    yaz: (metin, ek = {}) => kayitYaz(depo, 'p', 'g1', { isaret: [], bitti: false, ...kayitlariOku(depo, 'p').g1, metin, ...ek }),
    kayit: () => kayitlariOku(depo, 'p').g1,
    esitle: () => yazmaEsitle({ sb: sunucu.sb, depo, profil: 'p' }),
  };
};

test('yedekten önce yazılmış metin ilk eşitlemede gider, ikincide yeniden gitmez; yeni cihaza gelir', async () => {
  const s = sunucuKur(), a = cihaz(s), b = cihaz(s);
  a.yaz('I like tea.', { bitti: true, isaret: [true, false], bittiMetin: 'I like tea.' });
  assert.ok(bekliyor(a.kayit()));
  assert.equal(await a.esitle(), true);
  await a.esitle();
  assert.equal(s.gonderim, 1);
  assert.ok(!bekliyor(a.kayit()));
  await b.esitle();
  assert.equal(b.kayit().metin, 'I like tea.');
  assert.deepEqual(b.kayit().isaret, [true, false]);
  assert.equal(b.kayit().bitti, true);
  assert.equal(s.gonderim, 1);
});

test('boş kayıt sunucuya gitmez', async () => {
  const s = sunucuKur(), a = cihaz(s);
  a.yaz('   ');
  await a.esitle();
  assert.equal(s.gonderim, 0);
});

test('iki cihazda farklı metin: ikisi de saklanır', async () => {
  const s = sunucuKur(), a = cihaz(s), b = cihaz(s);
  a.yaz('Yesterday I went home.');
  b.yaz('My brother is a doctor.');
  await a.esitle();
  await b.esitle();
  assert.equal(b.kayit().metin, 'My brother is a doctor.');
  assert.deepEqual(b.kayit().kopyalar, ['Yesterday I went home.']);
  await a.esitle();
  assert.equal(a.kayit().metin, 'My brother is a doctor.');
  assert.deepEqual(a.kayit().kopyalar, ['Yesterday I went home.']);
});

test('eski cihazın geç gelen metni yeni metni silmez', async () => {
  const s = sunucuKur(), a = cihaz(s), b = cihaz(s);
  a.yaz('one'); await a.esitle(); await b.esitle();
  b.yaz('two from the new device'); await b.esitle();
  a.yaz('old device draft'); await a.esitle();
  const satir = s.satirlar.get('p/g1');
  assert.deepEqual([satir.metin, ...satir.kopyalar].sort(), ['old device draft', 'two from the new device']);
});

test('değişmemiş eski cihaz yeni metni alır, kopya üretmez', async () => {
  const s = sunucuKur(), a = cihaz(s), b = cihaz(s);
  a.yaz('one'); await a.esitle(); await b.esitle();
  b.yaz('completely different'); await b.esitle();
  await a.esitle();
  assert.equal(a.kayit().metin, 'completely different');
  assert.deepEqual(a.kayit().kopyalar, []);
});

test('bayrak bırakmayan eski sayfanın yaptığı değişiklik de gönderilir', async () => {
  const s = sunucuKur(), a = cihaz(s);
  a.yaz('one'); await a.esitle();
  a.yaz('one changed'); // eski sürüm yalnız metni değiştirir, `esit` eski kalır
  await a.esitle();
  assert.equal(s.satirlar.get('p/g1').metin, 'one changed');
});

test('gönderim sürerken yazılan metin kaybolmaz, ardından gider', async () => {
  const s = sunucuKur(), a = cihaz(s);
  a.yaz('I am');
  s.rpcArasi = async () => { s.rpcArasi = null; a.yaz('I am happy'); };
  await a.esitle();
  assert.equal(a.kayit().metin, 'I am happy');
  assert.equal(s.satirlar.get('p/g1').metin, 'I am happy');
  assert.ok(!bekliyor(a.kayit()));
});

test('cevabı kaybolan gönderim kopya üretmez', async () => {
  const s = sunucuKur(), a = cihaz(s);
  a.yaz('hello world');
  await a.esitle();
  const k = a.kayit();
  kayitYaz(a.depo, 'p', 'g1', { ...k, surum: undefined, esit: undefined });
  await a.esitle();
  assert.deepEqual(a.kayit().kopyalar, []);
  assert.ok(!bekliyor(a.kayit()));
});

test('internet, PIN ya da tablo yoksa metin cihazda bekler', async () => {
  for (const hata of [{ message: 'Failed to fetch' }, { code: '42501' }, { code: 'PGRST205' }]) {
    const s = sunucuKur(), a = cihaz(s);
    a.yaz('offline text');
    s.hata = hata;
    assert.equal(await a.esitle(), false);
    assert.equal(a.kayit().metin, 'offline text');
    assert.ok(bekliyor(a.kayit()));
    s.hata = null;
    await a.esitle();
    assert.equal(s.satirlar.get('p/g1').metin, 'offline text');
  }
});

test('bir metnin başı olan kopya tutulmaz', () => {
  assert.deepEqual(kopyaListesi('I like green tea', ['I like', 'I like green tea', 'We', 'We are here', '']), ['We are here']);
});

test('PIN\'siz profilin yazıları sunucuya gitmez (yönetici açıkken de); PIN konunca yedekleme başlar', async () => {
  const s = sunucuKur(), depo = depoKur();
  let istek = 0;
  const sb = { from: (...a) => { istek++; return s.sb.from(...a); }, rpc: (...a) => { istek++; return s.sb.rpc(...a); } };
  globalThis.localStorage = depo;
  kayitYaz(depo, 'p', 'g1', { metin: 'private words', bitti: false, isaret: [] });
  const S = { profil: { id: 'p', pinli: false }, yoneticiAnahtar: 'x' };
  const yazma = yazmaKur({ S, sb });
  assert.equal(await yazma.esitle(), false);
  assert.deepEqual((await yazma.disaAktar()).map(x => x.metin), ['private words']);
  assert.equal(istek, 0);
  S.profil.pinli = true;
  assert.equal(await yazma.esitle(), true);
  assert.equal(s.satirlar.get('p/g1').metin, 'private words');
  delete globalThis.localStorage;
});
