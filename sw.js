/* İngilizce Defterim — service worker
   Görevi: siteyi internetsiz de açılabilir kılmak.

   - Kendi dosyalarımız: önce internet, olmazsa telefondaki kopya. Böylece
     güncelleme yapınca herkese yeni sürüm iner; internet yoksa son kopya açılır.
   - Supabase kütüphanesi (jsDelivr, sabit sürüm): önce telefondaki kopya.
   - Supabase veri istekleri hiç önbelleğe alınmaz; internetsiz yazılanlar
     app.js'teki kuyrukta bekler.
   Dosya listesi değişirse SURUM'ü artır; eski önbellek silinir. */

const SURUM = 'defter-v27';
// Hazır sesler (Supabase kovası, mp3): önce telefondaki kopya. Sürüm değişse de silinmez; dosya adı içeriğin özetidir.
const SES_ONBELLEK = 'defter-sesler';
const SES_YOLU = '/storage/v1/object/public/ing-sesler/';
const KUTUPHANE = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.js';

const DOSYALAR = [
  './', './index.html', './style.css', './app.js', './config.js',
  './sorular.js', './sbs_sorular.js', './pratik_ek.js', './pratik_ek2.js', './pratik_ek3.js', './pratik_ek4.js', './pratik_ek5.js', './ceviri.js', './okuma.js', './desteler.js', './mesleki.js',
  './agac.html', './agac.css', './agac.js', './agac-veri.js', './agac-sorular.js', './agac-esleme.js', './agac-dersler.js', './agac-detayli.js', './yol.js', './yds.js', './yds_sorular.js', './yds_desteler.js', './sbs-istatistik.js', './karsilama.js', './dil.js', './dil-en.js',
  './icon.svg', './manifest.webmanifest',
];

// ?v=14 gibi sürüm ekleri anahtardan atılır: her dosyanın tek kopyası tutulur.
const anahtar = url => {
  const u = new URL(url, self.location.href);
  u.search = '';
  if (u.pathname.endsWith('/')) u.pathname += 'index.html';
  return u.href;
};

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const onbellek = await caches.open(SURUM);
    // Tek dosya inmezse kurulumun tamamı çökmesin.
    await Promise.allSettled(DOSYALAR.map(async d => {
      const yanit = await fetch(d, { cache: 'no-cache' });
      if (yanit.ok) await onbellek.put(anahtar(d), yanit);
    }));
    await Promise.allSettled([onbellek.add(new Request(KUTUPHANE, { mode: 'cors' }))]);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const adlar = await caches.keys();
    await Promise.all(adlar.filter(ad => ad !== SURUM && ad !== SES_ONBELLEK).map(ad => caches.delete(ad)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const istek = event.request;
  if (istek.method !== 'GET') return;
  const url = new URL(istek.url);

  if (istek.url === KUTUPHANE) {
    event.respondWith(caches.match(KUTUPHANE).then(kayit => kayit || fetch(istek).then(yanit => {
      if (yanit.ok) { const kopya = yanit.clone(); caches.open(SURUM).then(o => o.put(KUTUPHANE, kopya)); }
      return yanit;
    })));
    return;
  }

  if (url.pathname.startsWith(SES_YOLU) && /\.(mp3|wav)$/.test(url.pathname) && !istek.headers.has('range')) {
    event.respondWith(caches.open(SES_ONBELLEK).then(o => o.match(istek.url).then(kayit => kayit || fetch(istek).then(yanit => {
      if (yanit.ok) o.put(istek.url, yanit.clone()).catch(() => {});
      return yanit;
    }))));
    return;
  }

  // Supabase ve diğer dış adresler doğrudan ağa gider.
  if (url.origin !== self.location.origin) return;

  const k = anahtar(istek.url);
  event.respondWith(
    fetch(istek).then(yanit => {
      if (yanit.ok) { const kopya = yanit.clone(); caches.open(SURUM).then(o => o.put(k, kopya)).catch(() => {}); }
      return yanit;
    }).catch(async () => (await caches.match(k)) || (istek.mode === 'navigate' ? caches.match(anahtar('./')) : Response.error()))
  );
});
