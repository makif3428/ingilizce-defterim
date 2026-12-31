/* İngilizce Defterim — service worker
   Görevi: siteyi internetsiz de açılabilir kılmak.

   - Kendi dosyalarımız: önce internet (zayıf internette ZAMAN_ASIMI sonra telefondaki kopya),
     olmazsa telefondaki kopya. Böylece güncelleme yapınca herkese yeni sürüm iner.
   - ?v=N ekli modüller değişmez sayılır: tam adresiyle kayıtlıysa doğrudan kopyadan verilir.
     Açık sayfa eski sürümdeyken yeni dosya karışmasın diye her sürüm kendi adresiyle saklanır.
   - Supabase kütüphanesi de kendi dosyamızdır (kutuphane/, sabit sürüm).
   - Supabase veri istekleri hiç önbelleğe alınmaz; internetsiz yazılanlar
     app.js'teki kuyrukta bekler.
   Dosya listesi değişirse SURUM'ü artır; eski önbellek silinir. */

const SURUM = 'defter-v44';
// Hazır sesler (Supabase kovası, mp3): önce telefondaki kopya. Sürüm değişse de silinmez; dosya adı içeriğin özetidir.
const SES_ONBELLEK = 'defter-sesler';
const ZAMAN_ASIMI = 4000; // ms: ağ bu sürede yanıt vermezse telefondaki kopya verilir
// Ağ bir kez zaman aşımına uğrayınca bir süre beklenmez: yoksa birbirini çağıran modüllerin her halkası 4 sn daha bekletir.
const YAVAS_SURE = 30000;
let yavasBitis = 0;
const SES_YOLU = '/storage/v1/object/public/ing-sesler/';

const DOSYALAR = [
  './', './index.html', './style.css', './app.js', './config.js', './kutuphane/supabase-2.120.0.js',
  './kutu.js', './gunluk.js', './kilit.js', './oneri.js', './simge.js', './sorular.js', './sbs_sorular.js', './sbs-kural.js', './pratik_ek.js', './pratik_ek2.js', './pratik_ek3.js', './pratik_ek4.js', './pratik_ek5.js', './ceviri.js', './okuma.js', './desteler.js', './mesleki.js',
  './agac.html', './agac.css', './agac.js', './agac-veri.js', './agac-sorular.js', './agac-esleme.js', './agac-dersler.js', './agac-detayli.js', './agac-dinleme.js', './agac-test.js', './yol.js', './yds.js', './yds_sorular.js', './yds_desteler.js', './sbs-istatistik.js', './yazma.js', './yazma_gorevleri.js', './karsilama.js', './dil.js', './dil-en.js', './hareket.js',
  './icon.svg', './apple-touch-icon.png', './manifest.webmanifest',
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
    // Yarım iner de kurulum başarılı sayılırsa eski sürümün önbelleği silinir ve site yarım dosyayla kalır.
    // Bu yüzden tek dosya bile inmezse kurulum başarısız olur: eski sürüm çalışmaya devam eder, tarayıcı sonra yeniden dener.
    try {
      await Promise.all(DOSYALAR.map(async d => {
        const yanit = await fetch(d, { cache: 'no-cache' });
        if (!yanit.ok) throw new Error(d + ' ' + yanit.status);
        await onbellek.put(anahtar(d), yanit);
      }));
    } catch (e) {
      await caches.delete(SURUM);
      throw e;
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const adlar = await caches.keys();
    // Yalnız bu sitenin önbellekleri ('defter-' ile başlayanlar) silinir; sesler ve başka sitelerinkiler kalır.
    await Promise.all(adlar.filter(ad => ad.startsWith('defter-') && ad !== SURUM && ad !== SES_ONBELLEK).map(ad => caches.delete(ad)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const istek = event.request;
  if (istek.method !== 'GET') return;
  const url = new URL(istek.url);

  if (url.pathname.startsWith(SES_YOLU) && /\.(mp3|wav)$/.test(url.pathname) && !istek.headers.has('range')) {
    event.respondWith(caches.open(SES_ONBELLEK).then(o => o.match(istek.url).then(kayit => kayit || fetch(istek).then(yanit => {
      if (yanit.ok) o.put(istek.url, yanit.clone()).catch(() => {});
      return yanit;
    }))));
    return;
  }

  // Supabase ve diğer dış adresler doğrudan ağa gider.
  if (url.origin !== self.location.origin) return;
  event.respondWith(dosyaVer(istek, url));
});

async function dosyaVer(istek, url) {
  const k = anahtar(istek.url);
  const surumlu = url.searchParams.has('v');
  const onbellek = await caches.open(SURUM);
  // ?v=N'li modülün o sürümü kayıtlıysa doğrudan ver: karışık sürüm olmaz, ağ da beklenmez.
  if (surumlu) { const tam = await onbellek.match(istek.url); if (tam) return tam; }
  const kayit = () => onbellek.match(k).then(y => y || (istek.mode === 'navigate' ? onbellek.match(anahtar('./')) : undefined));
  const ag = fetch(istek).then(yanit => {
    if (yanit.ok) {
      onbellek.put(k, yanit.clone()).catch(() => {});
      if (surumlu) onbellek.put(istek.url, yanit.clone()).catch(() => {});
    }
    return yanit;
  });
  try {
    // Ağ yavaşsa ve kopya varsa kopya verilir; ağ yanıtı yine de arkada önbelleğe yazılır.
    const bekleme = Date.now() < yavasBitis ? 0 : ZAMAN_ASIMI;
    let agGeldi = false; ag.then(() => { agGeldi = true; }, () => { agGeldi = true; });
    const yavas = new Promise(coz => setTimeout(() => coz(null), bekleme)).then(async () => {
      const kopya = await kayit();
      if (kopya && !agGeldi && bekleme) yavasBitis = Date.now() + YAVAS_SURE;
      return kopya || ag;
    });
    return await Promise.race([ag, yavas]);
  } catch {
    return (await kayit()) || Response.error();
  }
}
