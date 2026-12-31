// Supabase kütüphanesi index.html'de sabit sürümle yükleniyor; service worker onu
// telefonda saklıyor, böylece site internetsiz de açılıyor.
const { createClient } = window.supabase;
import { SUPABASE_URL, SUPABASE_KEY } from './config.js';
import { simge, simgeli, simgeleriYerlestir } from './simge.js?v=1';
import { kilitKur } from './kilit.js?v=6';
import { KONULAR, SEVIYELER, TUM_SORULAR, SORU } from './sorular.js?v=21';
import { SBS_SORULAR, BECERILER } from './sbs_sorular.js?v=8';
import { SBS_YERLESTIRME, yerlestir } from './sbs-kural.js?v=1';
import { ceviriNormal, ceviriEsit, yazNormal, kelimeSonucu, yakinCevap, yazimHatasi, bilinenKur, cumleyeBenziyor, kesinGramerHatasi } from './ceviri.js?v=13';
import { OKUMALAR, OKUMA } from './okuma.js?v=10';
import { DESTELER, DESTE } from './desteler.js?v=7';
import { MESLEKI_ALANLAR, MESLEKI_SORULAR, MESLEKI_DESTELER } from './mesleki.js?v=6';
import { GOREVLER, BOLUMLER } from './agac-veri.js?v=3';
import { t, yuzdeYaz, dilLocale, dilAyarla, dilKod, dilSecimi, dilSecimiYaz, dilBelirle } from './dil.js?v=11';
import { yolKur } from './yol.js?v=6';
import { OTURUM_BOYU, kutuHesapla, kelimeKutusu, gunlukPay } from './kutu.js?v=2';
import { enIyiSec, dikteSonucu } from './agac-test.js?v=3';
import { KELIME_TURU, kelimeTuruBitti, gramerTuruBitti, yarimYaz, yarimOku, yarimKaldir, soruSeviyesi, okumaSirala, zayifGorev, dinlemeGorevi } from './gunluk.js?v=2';
import { ydsKur } from './yds.js?v=7';
import { ekranGecisi, tepki, say, konfeti } from './hareket.js?v=1';
import { yazmaKur, kayitlariOku } from './yazma.js?v=3';
import { YAZMA_GOREVLERI } from './yazma_gorevleri.js?v=1';
import { oneriTuru, yazmaGorevi } from './oneri.js?v=1';
import { sbsIstatistikKur } from './sbs-istatistik.js?v=1';
import { karsilamaKur } from './karsilama.js?v=3';
import { YENI_SORULAR } from './agac-sorular.js?v=15';
import { ESLEME } from './agac-esleme.js?v=3';
// Mesleki sorular ve desteler arama tablolarına girer (tekrar kutusu ve deste sayfası için)
// ama genel havuza ve konu listesine girmez: yalnız Mesleki dil sayfasından çalışılır.
for (const q of MESLEKI_SORULAR) SORU[q.id] = q;
for (const d of MESLEKI_DESTELER) DESTE[d.id] = d;
// Görev kitabının kendi soruları (agac-sorular.js) da arama tablosuna girer: görevde yanlış yapılınca
// tekrar kutusundan yeniden sorulabilsin. Konusu görevin eski konusu, yoksa 'gorev_<id>'.
const GOREV = Object.fromEntries(GOREVLER.map(g => [g.id, g]));
const soruGorevi = q => (GOREV[ESLEME[q.id]] ? ESLEME[q.id] : q.gorev || GOREVLER.find(g => g.eski === q.konu)?.id);
const GOREV_AD = {};
for (const g of GOREVLER) GOREV_AD['gorev_' + g.id] = g.ad;
const GOREV_KONU = Object.fromEntries(GOREVLER.map(g => [g.id, g.eski || 'gorev_' + g.id]));
const GOREV_SEV = Object.fromEntries(GOREVLER.map(g => [g.id, g.sev]));
const GOREV_SORULARI = YENI_SORULAR.map(q => ({ ...q, konu: GOREV_KONU[q.gorev], sev: q.sev || GOREV_SEV[q.gorev] }));
for (const q of GOREV_SORULARI) SORU[q.id] = q;
// SBS'nin kendi soru havuzu var; pratik havuzu (160 soru) SBS'de çıkmaz.
// Görev kitabının soruları da günlük çalışmaya ve zayıf konulara girer.
const HAVUZ = [...TUM_SORULAR, ...GOREV_SORULARI];
// Bilinen İngilizce kelimeler kümesi ilk yazım hatası kontrolünde kurulur (sorular + kelime desteleri, YDS dahil).
let bilinenKume = null;
const bilinenKelimeler = () => (bilinenKume ||= bilinenKur(Object.values(SORU), Object.values(DESTE)));

// İnternet yokken beklemesin: yeniden deneme kapalı, istek 10 sn'de kesilir,
// telefon zaten çevrimdışıysa hiç denenmez. Bekleyen yazmalar kuyrukta zaten tekrar denenir.
// PIN'li profillerde her istek, bu cihazdaki geçerli anahtarları "x-ing-anahtar" başlığında taşır.
// Sunucu yalnız PIN'siz profillerin ve anahtarı olan profillerin verisini gösterir.
const hizliFetch = (url, ayar = {}) => {
  if (navigator.onLine === false) return Promise.reject(new TypeError('Failed to fetch'));
  const anahtarlar = tumAnahtarlar();
  const basliklar = new Headers(ayar.headers || {});
  if (anahtarlar.length) basliklar.set('x-ing-anahtar', anahtarlar.join(','));
  // Gönderim anındaki cihaz saati: sunucu, yanlış saatle damgalanmış kayıtları bununla düzeltir
  if (String(url).includes('/rest/v1/')) basliklar.set('x-ing-saat', new Date().toISOString());
  return fetch(url, { ...ayar, headers: basliklar });
};
const ANAHTAR_ON = 'ingDefter.anahtar.';
function anahtarAl(id) {
  try {
    const a = JSON.parse(localStorage.getItem(ANAHTAR_ON + id) || 'null');
    return a && new Date(a.bitis) > new Date() ? a.anahtar : null;
  } catch { return null; }
}
const anahtarSil = id => localStorage.removeItem(ANAHTAR_ON + id);
// Çıkış yapılan PIN'li profilin anahtarı, gönderilmemiş kayıtları gidince silinir (internetsiz çıkışta da).
const yaziGonderilen = new Set(); // yazı yedeği sürerken anahtarı silinmeyecek profiller
const CIKIS_LISTESI = 'ingDefter.cikisBekleyen';
const cikisBekleyen = () => { try { return JSON.parse(localStorage.getItem(CIKIS_LISTESI) || '[]'); } catch { return []; } };
const cikisListesiYaz = l => (l.length ? localStorage.setItem(CIKIS_LISTESI, JSON.stringify(l)) : localStorage.removeItem(CIKIS_LISTESI));
function anahtarYaz(id, data) {
  localStorage.setItem(ANAHTAR_ON + id, JSON.stringify({ anahtar: data.anahtar, bitis: data.bitis }));
  cikisListesiYaz(cikisBekleyen().filter(x => x !== id));
}
function cikisAnahtarlariniTemizle() {
  const guncel = kuyrukOku();
  const kalan = cikisBekleyen().filter(id => {
    if (id === S.profil?.id || yaziGonderilen.has(id) || guncel.some(i => kuyrukProfili(i) === id)) return true;
    anahtarSil(id); return false;
  });
  cikisListesiYaz(kalan);
}
function tumAnahtarlar() {
  const liste = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k?.startsWith(ANAHTAR_ON)) { const a = anahtarAl(k.slice(ANAHTAR_ON.length)); if (a) liste.push(a); }
  }
  if (S.yoneticiAnahtar) liste.push(S.yoneticiAnahtar);
  return liste;
}

// Supabase kütüphanesi gövdesi boş ya da dizi olan 404'ü başarı sayar; yazılan kayıt o zaman kuyruktan silinirdi.
// Yazma isteklerinde (GET/HEAD dışı) böyle bir 404, kodsuz hata olarak iletilir.
async function sahteBasariAyikla(yanit, ayar) {
  if (yanit.status !== 404 || /^(GET|HEAD)$/i.test(ayar?.method || 'GET')) return yanit;
  const govde = (await yanit.clone().text()).trim();
  if (govde && !govde.startsWith('[')) return yanit;
  return new Response(JSON.stringify({ message: 'Sunucu 404 döndü' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
}
const sbFetch = async (url, ayar) => sahteBasariAyikla(await hizliFetch(url, ayar), ayar);
const sb = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false }, db: { retry: false, timeout: 10000 }, global: { fetch: sbFetch } });
const ana = document.getElementById('ana');
const PROFIL_ANAHTAR = 'ingDefter.profil';


const S = {
  profiller: [],            // [{id, ad, seviye}]
  profil: null,             // seçili profil
  cevaplar: [], kutular: new Map(), kelimeler: [],
  yoneticiAnahtar: null,    // yönetici oturumu (12 saat, yalnız bu sekmede, bellekte); şifre saklanmaz
  yoneticiBitis: null,
};

// ---------- yardımcılar ----------
function h(etiket, ozellik = {}, ...cocuklar) {
  const el = document.createElement(etiket);
  for (const [k, v] of Object.entries(ozellik || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of cocuklar.flat()) if (c != null && c !== false) el.append(...(c.nodeType ? [c] : simgeli(c)));
  return el;
}
const ekrana = (...dugumler) => {
  ekranGecisi(ana, () => {
    ana.replaceChildren(...dugumler);
    document.body.classList.toggle('odak', !!ana.querySelector('.oturum-kapat, [data-odak]'));
  });
  ana.querySelectorAll('.seviye-buyuk').forEach(say);
  // Soru ekranında menü çekilir: çıkış, ekranın kendi kapatma düğmesidir
  window.scrollTo(0, 0);
};
function toast(metin, sure = 2600) {
  const t = h('div', { class: 'toast', role: 'status' }, metin);
  document.body.append(t); setTimeout(() => t.remove(), sure);
}
function tarihStr(d) { const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); }
const bugun = () => tarihStr(new Date());
function gunEkle(n) { const d = new Date(); d.setDate(d.getDate() + n); return tarihStr(d); }
function haftaBasi() { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; }
function karistir(dizi) { const a = [...dizi]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const normal = s => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.!?]+$/, '').replace(/\s+/g, ' ').trim();
const sevSira = s => SEVIYELER.indexOf(s);
const konuSev = q => soruSeviyesi(q, GOREV[soruGorevi(q)], KONULAR);
const dogruCevap = q => q.t === 'mc' ? q.c[q.a] : q.a[0];

// İpucu merdiveni: kelime cevabında harf, cümlede kelime açar
function ipucuMetni(cevap, adim) {
  if (cevap.includes(' ')) {
    const k = cevap.split(' '); const n = [1, 3, Math.ceil(k.length / 2)][adim - 1] || 1;
    return k.slice(0, Math.min(n, k.length - 1)).join(' ') + ' …';
  }
  const n = [1, 3, Math.ceil(cevap.length / 2)][adim - 1] || 1;
  return cevap.slice(0, Math.min(n, cevap.length - 1)) + '…';
}
const ipucuAdimSayisi = cevap => cevap.includes(' ') ? (cevap.split(' ').length > 6 ? 3 : cevap.split(' ').length > 3 ? 2 : 1) : (cevap.length > 6 ? 3 : cevap.length > 3 ? 2 : 1);
function ipucuAlani(cevap, kullan) {
  let adim = 0; const enCok = ipucuAdimSayisi(cevap);
  const yazi = h('div', { class: 'ipucu', hidden: true, 'aria-live': 'polite' });
  const dugme = h('button', { class: 'btn hayalet', type: 'button', onclick: () => {
    adim++; kullan(adim); yazi.hidden = false; yazi.textContent = t('İpucu: ') + ipucuMetni(cevap, adim);
    if (adim >= enCok) dugme.disabled = true; else dugme.textContent = t('Bir ipucu daha');
  } }, t('İpucu'));
  return { dugme, yazi };
}

// Sesli okuma: yalnız Kokoro sesi çalar (ing-sesler kovasındaki hazır dosyalar); sesi olmayan metin seslendirilmez.
const sesVar = true;
// Tek bir oynatıcı: telefonlar sesi yalnız dokunuşla başlatır; ilk dokunuşta sessizce "açılır".
const oynatici = new Audio();
const SESSIZ = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
let oynaticiAcik = false;
function oynaticiyiAc() {
  if (oynaticiAcik) return; oynaticiAcik = true;
  oynatici.src = SESSIZ; oynatici.play().catch(() => {});
}
try { localStorage.removeItem('ingDefter.sesler'); } catch { /* eski sözlük sesi önbelleği */ }
// Hazır içeriğin sesleri (2026-12-14): Kokoro ile önceden üretilip ing-sesler kovasına <sha256(küçük harf metin)>.mp3 olarak kondu.
// fetch ile alınır ki service worker bir kez çalınanı telefonda saklasın (internetsiz de çalar).
const HAZIR_SES = `${SUPABASE_URL}/storage/v1/object/public/ing-sesler/`;
const hazirSesler = new Map(); // metin → blob URL ya da null (kovada yok)
async function hazirSes(metin) {
  const k = metin.replace(/\s+/g, ' ').toLowerCase();
  if (hazirSesler.has(k)) return hazirSesler.get(k);
  if (!crypto.subtle) return null;
  try {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(k));
    const ad = [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
    const kes = new AbortController(); const zaman = setTimeout(() => kes.abort(), 8000);
    const y = await fetch(HAZIR_SES + ad + '.mp3', { signal: kes.signal });
    clearTimeout(zaman);
    const url = y.ok ? URL.createObjectURL(await y.blob()) : null;
    if (y.ok || y.status === 400 || y.status === 404) hazirSesler.set(k, url);
    return url;
  } catch { return null; }
}
// 2026-12-14 Akif: yalnız Kokoro sesi çalar. Kovada sesi olmayan metin hiç okunmaz
// (yanlış ya da robotik telaffuz öğretmesin); eksik ses Claude ile üretilip kovaya eklenir.
let sesSirasi = 0;
async function seslendir(metin, hiz = 0.92, sessiz = false) {
  metin = String(metin || '').trim(); if (!metin) return;
  oynaticiyiAc();
  const bu = ++sesSirasi; // art arda basılırsa yalnız sonuncusu çalsın
  oynatici.pause();
  const url = await hazirSes(metin);
  if (bu !== sesSirasi) return;
  if (!url) return sessiz ? false : toast(navigator.onLine === false ? t('Bu sesi çalmak için internet gerekiyor (bir kez dinlenince internetsiz de çalar).') : t('Bunun sesi henüz hazır değil.'), 2600);
  oynatici.src = url; oynatici.playbackRate = hiz < 0.8 ? 0.75 : 1; oynatici.play().catch(() => {});
}
const sesDugmesi = (metin, etiket = t('🔊 Dinle'), hiz) => sesVar && metin
  ? h('button', { class: 'btn ikincil ses', type: 'button', 'aria-label': t('Sesli oku'), onclick: () => seslendir(typeof metin === 'function' ? metin() : metin, hiz) }, etiket) : null;
// Sorunun doğru cevapla doldurulmuş tam cümlesi
function tamCumle(q) {
  if (q.t === 'cevir') return /[.!?]$/.test(q.a[0]) ? q.a[0] : q.a[0] + (q.s.trim().endsWith('?') ? '?' : '.');
  const c = dogruCevap(q);
  if (q.s.startsWith('Doğru')) return c;
  if (!q.s.includes('___')) {
    // Ör. mesleki "\"Sorry, I didn't catch that.\" ne demek?": tırnaktaki İngilizce okunur; yoksa İngilizce cevap; o da yoksa ses yok
    const tirnak = /"([^"]*[A-Za-z][^"]*)"/.exec(q.s)?.[1];
    const tr = /[çğıöşüÇĞİÖŞÜâîû]/;
    if (/İngilizcesi/.test(q.s)) return tr.test(c) ? null : c; // "Topraklama" İngilizcesi: cevap okunur
    if (tirnak && !tr.test(tirnak)) return tirnak;
    return tr.test(c) ? null : c.replace(/\s*…$/, '');
  }
  const parcalar = q.t === 'mc' && q.s.split('___').length > 2 ? c.split(' / ') : [c];
  let i = 0;
  // Parantezler (ipucu ya da Türkçe not: "(a / an / the)", "(would)", "(1 kelime)") okunmaz;
  // boşluğa gelen kısaltma kendinden önceki kelimeye yapışır: "I 'll" → "I'll".
  const r = q.s.replace(/___\s*\([^)]*\)/g, '___').replace(/___/g, () => { const p = parcalar[i++] ?? parcalar[0]; return p === '-' ? '' : p; }) // '-' = artikel yok, okunmaz
    .replace(/\s*\([^)]*\)/g, '').replace(/\s+'(ll|s|re|ve|d|m)\b/g, "'$1").replace(/\s+([.,!?;:])/g, '$1').replace(/\s+/g, ' ').trim();
  // "Mülakatta: \"What are your main strengths?\"" gibi Türkçe etiketli sorularda yalnız tırnaktaki İngilizce okunur
  const etiketli = /^[^"]*[çğıöşüÇĞİÖŞÜ][^"]*:\s*"([^"]+)"\s*$/.exec(r);
  const cumle = etiketli ? etiketli[1] : r;
  return c === '-' ? cumle.charAt(0).toUpperCase() + cumle.slice(1) : cumle;
}
const konuEtiket = id => KONULAR[id]?.ad || MESLEKI_ALANLAR[id]?.ad || GOREV_AD[id] || (id.startsWith('yds_') && YDS.bolumAd(id.slice(4))) || { okuma: t('Okuma'), dinleme: t('Dinle ve yaz'), konusma: t('Konuşma'), kelime: t('Kelime tekrarı') }[id] || id;
const gunlukHedef = () => S.profil?.gunluk_hedef || 15;

function soruMetni(s) {
  const p = h('p', { class: 'soru-metin' });
  s.split('___').forEach((parca, i, arr) => { p.append(parca); if (i < arr.length - 1) p.append(h('span', { class: 'bosluk' }, ' ')); });
  return p;
}

// ---------- veri ----------
// ---------- çevrimdışı çalışma ----------
// Her yazma önce bu cihazdaki kuyruğa girer, sonra Supabase'e gönderilir.
// İnternet yoksa kuyrukta bekler; bağlantı gelince sırayla gider.
// Cevaplar ve kelimeler istemci_id taşır: aynı satır iki kez gönderilse de bir kez yazılır.
const KUYRUK_ANAHTAR = 'ingDefter.kuyruk';
const KUYRUK_KILIT = 'ingDefter.kuyrukKilit';
const REDDEDILEN_ANAHTAR = 'ingDefter.reddedilen';
const PROFILLER_ANAHTAR = 'ingDefter.profiller';
const yedekAnahtar = id => 'ingDefter.yedek.' + id;
const KILIT_SURE = 20000;
const YENIDEN_ARALIK = [5000, 15000, 30000, 60000, 120000, 180000];
const GECICI_PG = /^(08|40|53|55|57|58)[0-9A-Z]{3}$/i;
const GECICI_PGRST = /^PGRST00[0-3]$/;
const KURTARILABILIR_TIP = new Set(['cevap', 'kelime']);
let cevrimdisi = false;
let geciciBekliyor = false;
let gonderim = null;
let tekrarIste = false;
let yenidenZaman = null;
let yenidenAdim = 0;
let bellekKuyruk = null;
// PostgREST veritabanı hatalarında kod verir; kodsuz hata bağlantı sorunudur.
const agHatasi = e => !!(e && !e.code);
// Gövdesi JSON olmayan 4xx de kodsuzdur ama sunucu cevap vermiştir: kuyrukta bağlantı hatası sayılmaz (408 ve 429 dışında).
function kodsuzRet(e, status) {
  const s = Number(status ?? e?.status ?? e?.statusCode);
  return agHatasi(e) && s >= 400 && s < 500 && s !== 408 && s !== 429;
}
function geciciSunucuHatasi(e, status) {
  if (!e || e.code === '42501') return false;
  const s = Number(status ?? e.status ?? e.statusCode);
  if ((s >= 500 && s < 600) || s === 408 || s === 429) return true;
  const kod = String(e.code || '');
  return GECICI_PG.test(kod) || GECICI_PGRST.test(kod);
}
const yeniKimlik = () => crypto.randomUUID ? crypto.randomUUID()
  : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); });
const SEKME_ID = yeniKimlik();

function kayitKimligi(i) {
  if (!i || typeof i !== 'object') return 'bozuk:' + String(i);
  if (i.kid) return i.kid;
  try { return 'eski:' + JSON.stringify(i); } catch { return 'eski:' + String(i); }
}
function kuyrukOku() {
  if (bellekKuyruk) return [...bellekKuyruk];
  try {
    const l = JSON.parse(localStorage.getItem(KUYRUK_ANAHTAR) || '[]');
    return Array.isArray(l) ? l.filter(Boolean) : [];
  } catch { return []; }
}
function kuyrukYaz(liste) {
  try {
    localStorage.setItem(KUYRUK_ANAHTAR, JSON.stringify(liste));
    bellekKuyruk = null;
  } catch { bellekKuyruk = [...liste]; /* depolama dolu */ }
}
function kuyrugaEkle(islemler) {
  const eklenecek = islemler.map(i => (i && typeof i === 'object' ? { ...i, kid: i.kid || yeniKimlik() } : i));
  const guncel = kuyrukOku();
  const varOlan = new Set(guncel.map(kayitKimligi));
  for (const i of eklenecek) {
    const k = kayitKimligi(i);
    if (!varOlan.has(k)) { guncel.push(i); varOlan.add(k); }
  }
  kuyrukYaz(guncel);
}
function kuyruktanSil(kimlik) {
  const guncel = kuyrukOku();
  const idx = guncel.findIndex(i => kayitKimligi(i) === kimlik);
  if (idx >= 0) { guncel.splice(idx, 1); kuyrukYaz(guncel); }
}
function kuyruktanProfilSil(profilId) {
  const guncel = kuyrukOku().filter(i => kuyrukProfili(i) !== profilId);
  kuyrukYaz(guncel);
}
function kilitOku() {
  try { return JSON.parse(localStorage.getItem(KUYRUK_KILIT) || 'null'); } catch { return null; }
}
function kilitYenile() {
  try { localStorage.setItem(KUYRUK_KILIT, JSON.stringify({ sahip: SEKME_ID, bitis: Date.now() + KILIT_SURE })); } catch { /* yok say */ }
}
async function lsKilitliCalistir(fn) {
  const son = Date.now() + KILIT_SURE;
  while (true) {
    const mevcut = kilitOku();
    if (!mevcut || mevcut.sahip === SEKME_ID || mevcut.bitis <= Date.now()) {
      kilitYenile();
      break;
    }
    if (Date.now() >= son) { kilitYenile(); break; }
    await new Promise(r => setTimeout(r, 30));
  }
  try { return await fn(kilitYenile); }
  finally {
    try { if (kilitOku()?.sahip === SEKME_ID) localStorage.removeItem(KUYRUK_KILIT); } catch { /* yok say */ }
  }
}
function kilitliCalistir(fn) {
  if (typeof navigator !== 'undefined' && navigator.locks?.request) {
    return navigator.locks.request('ingDefter.kuyruk', () => fn(() => {}));
  }
  return lsKilitliCalistir(fn);
}
function yenidenDenePlanla() {
  if (yenidenZaman) return;
  const bekle = YENIDEN_ARALIK[Math.min(yenidenAdim, YENIDEN_ARALIK.length - 1)];
  yenidenAdim++;
  yenidenZaman = setTimeout(() => { yenidenZaman = null; if (kuyrukOku().length) kuyruguGonder(); }, bekle);
}
function yenidenDeneSifirla() {
  if (yenidenZaman) { clearTimeout(yenidenZaman); yenidenZaman = null; }
  yenidenAdim = 0;
}

function durumGuncelle() {
  const el = document.getElementById('durum');
  if (!el) return;
  const n = kuyrukOku().length;
  const bekleyen = n ? t(' · {0} kayıt bekliyor', [n]) : '';
  el.hidden = !cevrimdisi && !n;
  el.className = 'durum' + (cevrimdisi || geciciBekliyor ? '' : ' gonderiliyor');
  el.textContent = cevrimdisi
    ? t('İnternet yok, çalışmaya devam edebilirsin{0}', [bekleyen])
    : (geciciBekliyor ? t('Sunucu geçici olarak yanıt vermiyor, tekrar denenecek{0}', [bekleyen]) : t('{0} kayıt gönderiliyor…', [n]));
}
function cevrimdisiOl(durum) { cevrimdisi = durum; if (durum) geciciBekliyor = false; durumGuncelle(); }

// Bu profilin son halini cihaza yaz: internetsiz açılışta buradan okunur.
function yedekle() {
  if (!S.profil) return;
  try {
    localStorage.setItem(yedekAnahtar(S.profil.id), JSON.stringify({
      profil: S.profil, cevaplar: S.cevaplar, eski: S.eski, kutular: [...S.kutular.values()], kelimeler: S.kelimeler }));
  } catch { /* depolama dolu: yedek eski kalır */ }
}

function islemGecerliMi(i) {
  if (!i || typeof i !== 'object' || typeof i.tip !== 'string') return false;
  if (i.tip === 'cevap' || i.tip === 'kutu') return !!(i.satir && typeof i.satir === 'object');
  if (i.tip === 'kelime') return Array.isArray(i.satirlar);
  if (i.tip === 'kelime-duzenle') return !!(i.degisen && typeof i.degisen === 'object' && (i.id || i.istemci_id));
  if (i.tip === 'kelime-sil' || i.tip === 'kelime-tekrar') return !!(i.id || i.istemci_id);
  return true;
}
function kuyrukHedefleri(i) {
  const p = kuyrukProfili(i) || '';
  if (i?.tip === 'kutu') return ['kutu:' + p + ':' + (i.satir?.soru_id ?? '')];
  if (i?.tip === 'kelime') return (i.satirlar || []).filter(s => s?.istemci_id).map(s => 'kelime:' + p + ':ic:' + s.istemci_id);
  if (i?.tip === 'kelime-duzenle' || i?.tip === 'kelime-sil' || i?.tip === 'kelime-tekrar') {
    const h = [];
    if (i.id) h.push('kelime:' + p + ':id:' + i.id);
    if (i.istemci_id) h.push('kelime:' + p + ':ic:' + i.istemci_id);
    return h.length ? h : ['kelime:' + p + ':?'];
  }
  return [];
}

function islemCalistir(i) {
  if (i.tip === 'cevap') return sb.from('ing_cevaplar').upsert(i.satir, { onConflict: 'istemci_id', ignoreDuplicates: true });
  if (i.tip === 'kutu') return sb.from('ing_kutular').upsert(i.satir);
  if (i.tip === 'kelime') return sb.from('ing_kelimeler').upsert(i.satirlar, { onConflict: 'istemci_id', ignoreDuplicates: true });
  if (i.tip === 'kelime-duzenle' || i.tip === 'kelime-sil') {
    const q = i.tip === 'kelime-sil' ? sb.from('ing_kelimeler').delete() : sb.from('ing_kelimeler').update(i.degisen);
    return i.id ? q.eq('id', i.id) : q.eq('istemci_id', i.istemci_id);
  }
  if (i.tip === 'kelime-tekrar') {
    const q = sb.from('ing_kelimeler').update({ kutu: i.kutu, sonraki: i.sonraki });
    return i.id ? q.eq('id', i.id) : q.eq('istemci_id', i.istemci_id);
  }
  return Promise.resolve({ error: null });
}

// Sunucunun reddettiği kayıtlar silinmez, cihazda ayrı bir listede saklanır (en çok 200).
// koru (kodsuz 4xx): ret geçici olabilir; kayıt 200 sınırından düşmez, cevap ve kelime her açılışta yeniden denenir.
// Liste yazılamazsa false döner.
function reddedileniSakla(islem, error, koru = false) {
  console.warn('Kuyruktaki kayıt sunucuda reddedildi, ayrı listeye alındı:', islem, error);
  try {
    const liste = JSON.parse(localStorage.getItem(REDDEDILEN_ANAHTAR) || '[]');
    const kayitIslem = islem && typeof islem === 'object' ? { ...islem, kurtarildi: !koru } : islem;
    liste.push({ islem: kayitIslem, hata: error?.message || String(error), zaman: new Date().toISOString(), kurtarildi: !koru, ...(koru && { koru }) });
    let fazla = liste.filter(k => !k?.koru).length - 200;
    localStorage.setItem(REDDEDILEN_ANAHTAR, JSON.stringify(liste.filter(k => k?.koru || fazla-- <= 0)));
    return true;
  } catch { return false; /* depolama dolu */ }
}

function kurtarilabilirMi(kayit) {
  const i = kayit?.islem;
  if (!i || typeof i !== 'object' || !KURTARILABILIR_TIP.has(i.tip)) return false;
  if (kayit.kurtarildi || i.kurtarildi) return false;
  if (i.tip === 'cevap') return Boolean(i.satir?.istemci_id);
  if (i.tip === 'kelime') return Array.isArray(i.satirlar) && i.satirlar.length > 0 && i.satirlar.every(s => s?.istemci_id);
  return false;
}
function islemIstemciImzasi(i) {
  if (i?.tip === 'cevap' && i.satir?.istemci_id) return 'cevap:' + i.satir.istemci_id;
  if (i?.tip === 'kelime' && Array.isArray(i.satirlar)) return 'kelime:' + i.satirlar.map(s => s?.istemci_id || '').join(',');
  return null;
}
// Reddedilen listesindeki kurtarildi işareti olmayan cevap ve kelime kayıtları (istemci_id ile iki kez yazılmaz)
// açılışta kuyruğa geri alınır: eski kayıtlar bir kez, kodsuz 4xx ile ayrılanlar her açılışta.
function reddedilenleriKurtar() {
  // Ağ beklemez, kilitsiz çalışır (açılışı başka sekmenin gönderimi bekletmesin); iki sekme de çalıştırsa
  // aynı istemci_id kuyrukta bir kez durur ve sunucuya iki kez yazılmaz.
  let liste;
  try { liste = JSON.parse(localStorage.getItem(REDDEDILEN_ANAHTAR) || '[]'); } catch { return; }
  if (!Array.isArray(liste) || !liste.length) return;
  const mevcutImza = new Set(kuyrukOku().map(islemIstemciImzasi).filter(Boolean));
  const kurtarilan = [];
  const kalan = [];
  let degisti = false;
  for (const kayit of liste) {
    if (!kurtarilabilirMi(kayit)) { kalan.push(kayit); continue; }
    degisti = true;
    const imza = islemIstemciImzasi(kayit.islem);
    if (imza && mevcutImza.has(imza)) continue;
    if (imza) mevcutImza.add(imza);
    kurtarilan.push({ ...kayit.islem, kid: yeniKimlik(), kurtarildi: true });
  }
  if (!degisti) return;
  if (kurtarilan.length) kuyrugaEkle(kurtarilan);
  if (bellekKuyruk) return; // kuyruk diske yazılamadı: kayıtlar listede de kalsın
  try {
    if (kalan.length) localStorage.setItem(REDDEDILEN_ANAHTAR, JSON.stringify(kalan));
    else localStorage.removeItem(REDDEDILEN_ANAHTAR);
  } catch { /* depolama dolu */ }
  durumGuncelle();
}

function kuyruguGonder() {
  if (gonderim) { tekrarIste = true; return gonderim; }
  gonderim = kilitliCalistir(async kilitTazele => {
    geciciBekliyor = false;
    // PIN'i bu cihazda geçersiz olan profillerin kayıtları atlanır, sırası gelince (profil açılınca) gider.
    const bekleyenProfil = new Set();
    const atlanan = new Set();
    const engelliHedef = new Set();
    let geciciVar = false;
    let ardisikGecici = 0;
    do {
      tekrarIste = false;
      while (true) {
        const liste = kuyrukOku();
        const islem = liste.find(x => {
          const k = kayitKimligi(x);
          if (atlanan.has(k)) return false;
          if (bekleyenProfil.has(kuyrukProfili(x))) return false;
          return !kuyrukHedefleri(x).some(h => engelliHedef.has(h));
        });
        if (!islem) break;
        kilitTazele();
        const kimlik = kayitKimligi(islem);
        if (!islemGecerliMi(islem)) {
          reddedileniSakla(islem, { message: 'Bozuk kuyruk kaydı' });
          kuyruktanSil(kimlik); durumGuncelle();
          continue;
        }
        const profil = kuyrukProfili(islem);
        let error, status;
        try { ({ error, status } = (await islemCalistir(islem)) || {}); } catch (e) { error = { message: String(e) }; }
        if (error?.code === '42501') {
          if (profil === S.profil?.id) { pinGerekti(profil); return; }
          bekleyenProfil.add(profil); atlanan.add(kimlik); continue;
        }
        if (geciciSunucuHatasi(error, status)) {
          cevrimdisi = false; geciciBekliyor = true; geciciVar = true;
          atlanan.add(kimlik);
          for (const h of kuyrukHedefleri(islem)) engelliHedef.add(h);
          ardisikGecici++;
          const durum = Number(status ?? error.status ?? error.statusCode);
          if (durum === 429) { ardisikGecici = 2; break; }
          if (ardisikGecici >= 2) break;
          continue;
        }
        if (kodsuzRet(error, status)) {
          cevrimdisi = false;
          if (!reddedileniSakla(islem, error, true)) { // saklanamadıysa kuyrukta kalır
            geciciBekliyor = true; geciciVar = true; atlanan.add(kimlik);
            for (const h of kuyrukHedefleri(islem)) engelliHedef.add(h);
            continue;
          }
        } else if (agHatasi(error)) { cevrimdisiOl(true); yenidenDenePlanla(); return; }
        else if (error) reddedileniSakla(islem, error);
        else { ardisikGecici = 0; yenidenAdim = 0; }
        kuyruktanSil(kimlik); durumGuncelle();
      }
    } while (tekrarIste && ardisikGecici < 2);
    if (geciciVar) { durumGuncelle(); yenidenDenePlanla(); }
    else {
      geciciBekliyor = false;
      if (!kuyrukOku().length) yenidenDeneSifirla();
      cevrimdisiOl(false);
    }
    cikisAnahtarlariniTemizle();
  }).finally(() => { gonderim = null; });
  return gonderim;
}

// Kuyruktaki kaydın hangi profile ait olduğu
const kuyrukProfili = i => i?.satir?.profil || i?.satirlar?.[0]?.profil || i?.profil || S.profil?.id;
// Sunucu kaydı PIN yüzünden reddetti (PIN değişmiş ya da anahtar süresi dolmuş): kayıtlar bekler, PIN sorulur
function pinGerekti(profilId) {
  anahtarSil(profilId);
  const el = document.getElementById('durum');
  if (el) { el.hidden = false; el.className = 'durum'; el.textContent = t('{0} kayıt bekliyor: göndermek için PIN\'ini yeniden gir.', [kuyrukOku().length]); }
  const p = S.profiller.find(x => x.id === profilId);
  if (p && S.profil?.id === profilId) pinEkrani(p, t('Kayıtlarını göndermek için PIN\'ini yeniden gir.'));
}

function yaz(...islemler) {
  kuyrugaEkle(islemler); yedekle(); durumGuncelle();
  if (yenidenZaman) { clearTimeout(yenidenZaman); yenidenZaman = null; }
  return kuyruguGonder();
}

window.addEventListener('online', () => { yenidenDeneSifirla(); kuyruguGonder(); });
window.addEventListener('storage', e => { if (e.key === KUYRUK_ANAHTAR) durumGuncelle(); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(e => console.warn('Service worker kurulamadı', e));

async function profilleriYukle() {
  const { data, error } = await sb.from('ing_profiller').select('*').order('sira');
  if (error) {
    const yedek = JSON.parse(localStorage.getItem(PROFILLER_ANAHTAR) || 'null');
    if (!agHatasi(error) || !yedek) throw error;
    S.profiller = yedek; cevrimdisiOl(true);
    if (kuyrukOku().length) yenidenDenePlanla();
    return;
  }
  // Kaldırılan profiller listede görünmez, yalnız yönetici panelinde durur
  S.profiller = data.filter(p => !p.silindi);
  S.kaldirilanlar = data.filter(p => p.silindi);
  cevrimdisiOl(false);
  if (kuyrukOku().length) kuyruguGonder();
  try { localStorage.setItem(PROFILLER_ANAHTAR, JSON.stringify(S.profiller)); } catch { /* yok say */ }
}

function yedektenYukle(profilId) {
  const y = JSON.parse(localStorage.getItem(yedekAnahtar(profilId)) || 'null');
  if (!y) throw new Error(t('İnternet yok ve bu cihazda daha önce kaydedilmiş veri yok. İnternete bağlanıp siteyi bir kez aç, sonra internetsiz de çalışır.'));
  cevrimdisiOl(true);
  return {
    profil: S.profiller.find(p => p.id === profilId) || y.profil,
    cevaplar: y.cevaplar || [], eski: y.eski || null, kelimeler: y.kelimeler || [],
    kutular: new Map((y.kutular || []).map(k => [k.soru_id, k])),
  };
}

// PostgREST bir istekte en çok 1000 satır döner: sorguyu sayfa sayfa çek. fabrika her sayfada yeni sorgu üretir
// (supabase sorguları tek kullanımlıktır) ve kararlı bir order içermelidir. Dönüş supabase gibi { data, error }.
async function hepsiniCek(fabrika) {
  const data = [];
  for (let bas = 0; ; bas += 1000) {
    const { data: sayfa, error } = await fabrika().range(bas, bas + 999);
    if (error) return { data: null, error };
    data.push(...sayfa);
    if (sayfa.length < 1000) return { data, error: null };
  }
}

async function veriYukle(profilId) {
  // Önce bekleyen kayıtlar gitsin ki sunucudan gelen veri onları da içersin.
  await kuyruguGonder();
  if (kuyrukOku().some(i => kuyrukProfili(i) === profilId)) return yedektenYukle(profilId);
  const [rp, ku, ke, gs] = await Promise.all([
    // Son 1000 cevap ham, daha eskisi sunucuda tek özete katlanır (#36)
    sb.rpc('ing_cevap_gecmisi', { p_profil: profilId, p_tz: Intl.DateTimeFormat().resolvedOptions().timeZone }),
    hepsiniCek(() => sb.from('ing_kutular').select('*').eq('profil', profilId).order('soru_id')),
    hepsiniCek(() => sb.from('ing_kelimeler').select('*').eq('profil', profilId).order('olusturma', { ascending: false }).order('id', { ascending: false })),
    // Görev sonuçları ayrı çekilir: son 1000 cevabın dışına düşse de biten görev bitmiş kalsın
    hepsiniCek(() => sb.from('ing_cevaplar').select('soru_id,konu,dogru,kaynak,zaman,verilen').eq('profil', profilId).eq('kaynak', GOREV_SONUC).order('zaman', { ascending: false }).order('id', { ascending: false })),
  ]);
  const hata = [ku, ke, gs].find(r => r.error) || (agHatasi(rp.error) ? rp : null);
  if (hata) { if (agHatasi(hata.error)) return yedektenYukle(profilId); throw hata.error; }
  let ham, eski = null;
  if (rp.error) {
    // Fonksiyon henüz yok ya da zaman dilimi geçersiz: eski yol, yalnız son 1000 cevap
    console.warn('ing_cevap_gecmisi kullanılamadı, son 1000 cevapla devam:', rp.error);
    const ce = await sb.from('ing_cevaplar').select('soru_id,konu,dogru,kaynak,zaman').eq('profil', profilId).neq('kaynak', GOREV_SONUC).order('zaman', { ascending: false }).limit(1000);
    if (ce.error) { if (agHatasi(ce.error)) return yedektenYukle(profilId); throw ce.error; }
    ham = ce.data || [];
  } else { ham = rp.data?.son || []; eski = rp.data?.eski || null; }
  return {
    profil: S.profiller.find(p => p.id === profilId),
    cevaplar: [...ham, ...gs.data].sort((a, b) => (a.zaman < b.zaman ? 1 : -1)), eski, kelimeler: ke.data,
    kutular: new Map(ku.data.map(k => [k.soru_id, k])),
  };
}

async function haftalikYaris() {
  const { data, error } = await sb.rpc('ing_haftalik_yaris', { p_bas: haftaBasi().toISOString() });
  if (error) return null;
  // yarista=false olan profil (ör. deneme profili) yarışta görünmez
  const sonuc = Object.fromEntries(S.profiller.filter(p => p.yarista !== false).map(p => [p.id, { cozulen: 0, dogru: 0 }]));
  for (const r of data || []) if (sonuc[r.profil]) sonuc[r.profil] = { cozulen: r.cozulen, dogru: r.dogru };
  return sonuc;
}

async function cevapKaydet(q, dogru, verilen, kaynak, { kutusuz = false, ipucu = 0, yalnizYanlis = false, toplu = null, tur = false } = {}) {
  const profil = S.profil.id;
  // Yanlış turu (#76): kaynak 'tekrar', soru_id işaretli; kutu ve istatistik zaten dışarıda
  const sid = tur && kaynak === 'tekrar' && q.id.length + TUR_SONEK.length <= 40 ? q.id + TUR_SONEK : q.id;
  // Zaman cihazda alınır: internetsiz çözülen soru da çözüldüğü güne sayılır.
  const zaman = new Date().toISOString();
  // Bellekteki liste de hemen güncellenir: günlük hedef, seri ve görev ilerlemesi sayfa yenilenmeden doğru kalsın
  S.cevaplar.unshift({ soru_id: sid, konu: q.konu, dogru, kaynak, zaman, verilen: String(verilen ?? '').slice(0, 200) });
  const sayilir = (kaynak !== 'tekrar' || sid !== q.id) && kaynak !== GOREV_SONUC && kaynak !== YDS_SONUC;
  if (sayilir && bugunCozulen() === gunlukHedef()) setTimeout(() => toast(t('🎯 Günlük hedefine ulaştın: {0} soru!', [gunlukHedef()])), 400);
  const yazmalar = [{ tip: 'cevap', satir: { istemci_id: yeniKimlik(), profil, soru_id: sid, konu: q.konu, dogru, verilen: String(verilen ?? '').slice(0, 200), kaynak, zaman } }];

  // kutusuz: okuma, dinleme ve oturum sonu tekrar soruları tekrar kutusuna girmez
  const yeni = kutusuz ? null : kutuHesapla(S.kutular.get(q.id), dogru, {
    profil, soru_id: q.id, konu: q.konu, ipucu, yalnizYanlis, bugunTarih: bugun(), gunEkleFn: gunEkle, zaman,
  });
  if (yeni) {
    S.kutular.set(q.id, yeni);
    yazmalar.push({ tip: 'kutu', satir: yeni });
  }
  if (toplu) { toplu.push(...yazmalar); return; }
  return yaz(...yazmalar);
}

// ---------- analiz ----------
// Oturum sonundaki tekrar cevapları (kaynak 'tekrar') doğrusu az önce gösterilmiş soruya verilir:
// istatistiğe, yıldızlara, günlük hedefe ve yarışa sayılmaz.
// Görev sonucu kaydı (kaynak 'gorev-sonuc', soru_id 'gorev:<id>') soru cevabı değildir, hiçbir sayıya girmez.
const GOREV_SONUC = 'gorev-sonuc';
// YDS cevapları (kaynak 'yds') hedefe, seriye ve yarışa sayılır (Akif 2026-12-20); deneme sonucu kaydı ('yds-sonuc') soru cevabı değildir
const YDS_SONUC = 'yds-sonuc';
const asilCevaplar = () => S.cevaplar.filter(c => c.kaynak !== 'tekrar' && c.kaynak !== GOREV_SONUC && c.kaynak !== YDS_SONUC);
// #76: "Yanlışlarımı tekrar çöz" turundaki cevaplar kaynak 'tekrar' yazılır (haftalık yarışa ve istatistiğe girmez, kaynak
// kısıtı değişmez) ama soru_id'nin sonuna '~t' eklenir; yalnız günlük hedef bunları da sayar. Oturum sonundaki otomatik tekrarlar işaretsizdir.
const TUR_SONEK = '~t';
const turCevabi = c => c.kaynak === 'tekrar' && String(c.soru_id).endsWith(TUR_SONEK);
const hedefCevaplari = () => S.cevaplar.filter(c => (c.kaynak !== 'tekrar' && c.kaynak !== GOREV_SONUC && c.kaynak !== YDS_SONUC) || turCevabi(c));
// S.eski: son 1000 cevaptan eski her şeyin sunucu özeti (ing_cevap_gecmisi); yoksa (eski yol) null.
// eskiKonular: eski.konular; ham cevapların üstüne eklenir, son 10 cevap eksikse eski özetten tamamlanır.
function konuIstat(cevaplar, eskiKonular) {
  const m = {};
  for (const c of cevaplar) {
    const k = (m[c.konu] ||= { son: [], toplam: 0, dogru: 0 });
    k.toplam++; if (c.dogru) k.dogru++;
    if (k.son.length < 10) k.son.push(c.dogru);
  }
  for (const [id, e] of Object.entries(eskiKonular || {})) {
    const k = (m[id] ||= { son: [], toplam: 0, dogru: 0 });
    k.toplam += e.toplam; k.dogru += e.dogru;
    for (const d of e.son) if (k.son.length < 10) k.son.push(d);
  }
  for (const k of Object.values(m)) k.oran = k.son.filter(Boolean).length / k.son.length;
  return m;
}
// Her sorunun son asıl cevabı (soru_id -> dogru): önce ham, ham pencerede olmayanlar eski özetten
function sonDogruHaritasi() {
  const m = new Map();
  for (const c of asilCevaplar()) if (!m.has(c.soru_id)) m.set(c.soru_id, c.dogru);
  for (const [id, [d]] of Object.entries(S.eski?.sorular || {})) if (d !== null && !m.has(id)) m.set(id, d);
  return m;
}
// gün -> çözülen asıl soru sayısı (ham + eski özet)
function gunSayilari(cevaplar, eski) {
  const m = { ...(eski?.gunler || {}) };
  for (const c of cevaplar) { const g = tarihStr(new Date(c.zaman)); m[g] = (m[g] || 0) + 1; }
  return m;
}
function zayifKonular(cevaplar, eskiKonular) {
  return Object.entries(konuIstat(cevaplar, eskiKonular)).filter(([id, k]) => (KONULAR[id] || GOREV_AD[id]) && k.son.length >= 3 && k.oran < 0.6)
    .sort((a, b) => a[1].oran - b[1].oran).map(([id, k]) => ({ id, ...k }));
}
// Konudaki soru sayısı (yıldız eşikleri küçük konularda küçülür)
const konuSoruSayisi = (() => { const m = {}; for (const q of HAVUZ) m[q.konu] = (m[q.konu] || 0) + 1; return m; })();

// Yıldızlar konunun son cevaplarına bakar; eşikler konudaki soru sayısına göre küçülür.
// ★: en az 3 cevap ve %60. ★★: en az 8 cevap ve %75.
// ★★★: son 10 cevapta %90 ve o konuda 1-2. kutuda bekleyen soru yok.
function konuYildiz(id, ist) {
  const s = ist[id]; if (!s) return 0;
  const T = konuSoruSayisi[id] || 1;
  const n = s.son.length;
  const zayifKutu = [...S.kutular.values()].some(k => k.konu === id && k.kutu <= 2);
  if (n >= Math.min(10, T) && s.oran >= 0.9 && !zayifKutu) return 3;
  if (n >= Math.min(8, T) && s.oran >= 0.75) return 2;
  if (n >= Math.min(3, T) && s.oran >= 0.6) return 1;
  return 0;
}

function seri(cevaplar, eski) {
  const gunler = new Set([...cevaplar.map(c => tarihStr(new Date(c.zaman))), ...Object.keys(eski?.gunler || {})]);
  let n = 0; const d = new Date();
  if (!gunler.has(tarihStr(d))) d.setDate(d.getDate() - 1);
  while (gunler.has(tarihStr(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
const vadesiGelen = kutular => [...kutular.values()].filter(k => k.sonraki <= bugun() && SORU[k.soru_id]);
// Vadesi gelenler arasında öncelik: küçük kutu önce (1. kutu = yeni yanlışlar), aynı kutuda en eski vade önce; eşitlikte rastgele
const vadeSirala = liste => karistir(liste).sort((a, b) => (a.kutu || 1) - (b.kutu || 1) || (a.sonraki < b.sonraki ? -1 : a.sonraki > b.sonraki ? 1 : 0));
const bugunCozulen = () => hedefCevaplari().filter(c => tarihStr(new Date(c.zaman)) === bugun()).length;

function yeniSorular(adet) {
  const seviye = sevSira(kilitDurumu().simdiSev());
  const sonDogru = sonDogruHaritasi();
  // Günlük tur kendi seviyesinin üstünden soru sormaz (Akif, 2026-12-22)
  const aday = HAVUZ.filter(q => sevSira(konuSev(q)) <= seviye && !S.kutular.has(q.id) && sonDogru.get(q.id) !== true);
  const zayif = new Set(zayifKonular(asilCevaplar(), S.eski?.konular).map(z => z.id));
  const gorev = gorevDurumu();
  const puan = q => {
    const fark = sevSira(konuSev(q)) - seviye;
    let p = Math.random();
    if (zayif.has(q.konu)) p += 3;
    // Görev kitabında açık ama henüz bitmemiş görevlerin soruları öne, kilitlilerinki geriye
    const a = gorev[soruGorevi(q)];
    if (a === 'acik') p += 1.5; else if (a === 'kilitli') p -= 1.5;
    if (fark === 0) p += 2; else if (fark === -1) p += 0.8; else p -= 1;
    if (!sonDogru.has(q.id)) p += 0.5;
    return p;
  };
  const sirali = aday.map(q => [puan(q), q]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  // Aynı konudan en çok 3 soru
  const secilen = []; const sayac = {};
  for (const q of sirali) {
    if (secilen.length >= adet) break;
    if ((sayac[q.konu] || 0) >= 3) continue;
    secilen.push(q); sayac[q.konu] = (sayac[q.konu] || 0) + 1;
  }
  return secilen;
}

const kapatDugmesi = onclick => h('button', { class: 'oturum-kapat', type: 'button', 'aria-label': t('Oturumu bitir'), onclick }, '✕');

// ---------- soru oturumu ----------
// donus: sonuç ekranındaki geri dönüş ({ href, ad }); yeniden: aynı yerden yeni bir tur kuran fonksiyon;
// kutusuz: "yanlışlarımı tekrar çöz" turunda tekrar kutusu ilerlemesin (yanlış yapılan soru yine yarın gelsin)
// bitince: sonuç ekranına kart ekleyen fonksiyon ({ dogruSay, bitenler, yanlislar, sorular }) => düğüm | null (yol.js)
// sonra: günlük akışta bir sonraki adım ({ ad, git }); sonuç ekranında "Devam" düğmesi olur 
// gunluk: oturum günlük akışın gramer adımıdır; yarım kayda işaretlenir, sürdürülünce kalan adımlar yeniden kurulur (yarimDevam)
let akis = null; // günlük çalışma akışı: yalnız okuma adımındayken { okuma: id }
// Yarım kalan oturum: sekme kapanır ya da telefon sayfayı atarsa kaldığı yerden sürer (yalnız arama tablosundaki sorular)
// Günlük tur ayrı kayıtta durur (gunluk.js): başka bir oturum açmak onu silmez
function yarimOturum(gunluk = false) {
  const v = yarimOku(localStorage, S.profil?.id, gunluk);
  try {
    if (!v || !!v.gunluk !== gunluk || Date.now() - v.zaman > 24 * 3600e3 || !v.sira.every(([id]) => SORU[id]) || v.i >= v.sira.length) return null;
    return v;
  } catch { return null; }
}
const yarimSil = gunluk => yarimKaldir(localStorage, S.profil?.id, gunluk);
// Bugün başlayan günlük gramer turu bu cihazda: { gun, bitti }
const turAnahtar = () => 'ingDefter.gunTuru.' + S.profil?.id;
function gunTuru() { try { return JSON.parse(localStorage.getItem(turAnahtar()) || 'null'); } catch { return null; } }
function gunTuruYaz(bitti) {
  if (!bitti && gunTuru()?.gun === bugun()) return; // bugün bitmiş tur yeni turla açılmaz
  try { localStorage.setItem(turAnahtar(), JSON.stringify({ gun: bugun(), bitti })); } catch { /* yok say */ }
}
// YDS verisi bu profilde gerekli mi: bölüm açıksa ya da profilin YDS soru kimlikli kutusu, cevabı ya da yarım oturumu varsa
function ydsGerekli() {
  if (YDS.acik()) return true;
  if ([...S.kutular.keys()].some(id => String(id).startsWith('yds_'))) return true;
  if (S.cevaplar.some(c => String(c.soru_id).startsWith('yds_'))) return true;
  if ([false, true].some(g => JSON.stringify(yarimOku(localStorage, S.profil?.id, g) || '').includes('"yds_'))) return true;
  return false;
}
function yarimDevam(v) {
  let sonra = null;
  if (v.gunluk) { // günlük akışın kalan adımları o anki duruma göre yeniden kurulur
    const kalan = gunlukAdimlari(null);
    if (kalan.length) sonra = { ad: kalan[0].ad, git: () => gunlukKos(kalan, 0, 1) };
  }
  oturum({ baslik: v.baslik, sorular: [], kaynak: v.kaynak, donus: v.donus, kutusuz: v.kutusuz, sonra, gunluk: !!v.gunluk, yanlisTuru: !!v.yanlisTuru, devam: v });
}

function konuBilgi(id) {
  if (KONULAR[id]) return KONULAR[id];
  if (MESLEKI_ALANLAR[id]) return MESLEKI_ALANLAR[id];
  if (String(id).startsWith('gorev_')) {
    const g = GOREV[id.slice(6)];
    if (g) return { ad: g.ad, kural: g.ogretir };
  }
  return null;
}

function oturum({ baslik, sorular, kaynak, donus = { href: '#/', ad: t('Ana sayfaya dön') }, yeniden = null, kutusuz = false, bitince = null, sonra = null, gunluk = false, devam = null, yanlisTuru = false }) {
  const kuyruk = devam ? devam.sira.map(([id, tekrar]) => ({ q: SORU[id], tekrar })) : sorular.map(q => ({ q, tekrar: false }));
  const toplam = devam ? devam.toplam : kuyruk.length;
  let i = devam?.i || 0, dogruSay = devam?.dogruSay || 0, bitenler = devam?.bitenler || 0;
  const yanlisKonu = { ...(devam?.yanlisKonu || {}) }; const kuralGosterildi = new Set();
  const yanlislar = (devam?.yanlislar || []).map(id => SORU[id]).filter(Boolean);
  const kaydedilebilir = !bitince && kuyruk.every(({ q }) => q && SORU[q.id] === q);
  const durumKaydet = sonraki => {
    if (!kaydedilebilir || !S.profil) return;
    try {
      yarimYaz(localStorage, S.profil.id, { baslik, kaynak, donus, kutusuz, gunluk, yanlisTuru, toplam, i: sonraki, dogruSay, bitenler, yanlisKonu,
        yanlislar: yanlislar.map(q => q.id), sira: kuyruk.map(({ q, tekrar }) => [q.id, tekrar]), zaman: Date.now() });
    } catch { /* yer yoksa devam kaydı tutulmaz */ }
  };
  if (!devam) yarimSil(gunluk);
  const turSayilir = gunluk && !yanlisTuru;
  if (turSayilir) gunTuruYaz(false);

  function goster() {
    if (i >= kuyruk.length) return bitir();
    const { q, tekrar } = kuyruk[i];
    let cevaplandi = false, ipucu = 0;
    const geri = h('div', { 'aria-live': 'polite' });
    const devam = h('button', { class: 'btn tam', hidden: true, onclick: () => { i++; goster(); } }, t('Devam'));

    function sonuc(dogru, verilen, not) {
      if (cevaplandi) return; cevaplandi = true;
      if (!tekrar) { bitenler++; if (dogru) dogruSay++; else yanlislar.push(q); }
      if (turSayilir && bitenler >= toplam) gunTuruYaz(true); // ilk tur bitti; yanlışların tekrarı şart değil
      // Oturum sonundaki tekrar kutuyu ilerletmez: yanlış yapılan soru yine yarın gelir
      // Yanlışlarımı tekrar çöz turu: günlük hedefe sayılır, yarışa ve istatistiğe girmez (#76)
      if (yanlisTuru && !tekrar) cevapKaydet(q, dogru, verilen, 'tekrar', { ipucu, kutusuz: true, tur: true });
      else cevapKaydet(q, dogru, verilen, tekrar ? 'tekrar' : kaynak, { ipucu, kutusuz: tekrar || kutusuz });
      if (!dogru) {
        yanlisKonu[q.konu] = (yanlisKonu[q.konu] || 0) + 1;
        if (!tekrar) kuyruk.push({ q, tekrar: true }); // oturum sonunda bir kez daha
      }
      durumKaydet(i + 1);
      const kutu = h('div', { class: 'geri-bildirim ' + (dogru ? 'dogru' : 'yanlis') },
        h('b', {}, dogru ? (ipucu ? t('İpucuyla doğru! Bu soru kutuda ilerlemez, tekrar sorulacak.') : t('Doğru!')) : t('Doğrusu: {0}', [dogruCevap(q)])),
        not ? h('div', { class: 'not' }, not) : null, q.ac,
        sesVar && !q.yds ? h('div', { class: 'btnler', style: 'margin-top:8px' }, sesDugmesi(tamCumle(q), t('🔊 Cümleyi dinle'))) : null);
      const konu = konuBilgi(q.konu);
      if (!dogru && konu?.kural && (yanlisKonu[q.konu] >= 2 || q.t !== 'mc') && !kuralGosterildi.has(q.konu)) {
        kuralGosterildi.add(q.konu);
        kutu.append(h('div', { class: 'kural-kutu' }, h('b', {}, t('Kural: {0}', [konu.ad])), konu.kural));
      }
      geri.replaceChildren(kutu);
      tepki(cevapAlani.querySelector('input, textarea'), dogru);
      devam.hidden = false; devam.focus();
    }

    let cevapAlani;
    if (q.t === 'mc') {
      const sira = q.yds ? q.c.map((_, idx) => idx) : karistir(q.c.map((_, idx) => idx));
      const dugmeler = sira.map(idx => h('button', { class: 'sik', type: 'button', onclick: e => {
        e.currentTarget.classList.add('secilen');
        dugmeler.forEach((d, k) => { d.disabled = true; if (sira[k] === q.a) d.classList.add('dogru'); });
        if (idx !== q.a) dugmeler[sira.indexOf(idx)].classList.add('yanlis');
        sonuc(idx === q.a, q.c[idx]);
      } }, q.yds ? `${String.fromCharCode(65 + idx)}) ${q.c[idx]}` : q.c[idx]));
      cevapAlani = h('div', { class: 'siklar' }, dugmeler);
    } else if (q.t === 'cevir') {
      // Çeviri: kabul listesinde yoksa örnek cevabı göster, kişi kendisi karar versin
      const girdi = h('textarea', { rows: 2, autocomplete: 'off', autocapitalize: 'sentences', spellcheck: 'false', placeholder: t('İngilizcesini yaz'), 'aria-label': t('Çeviri') });
      const kontrol = h('button', { class: 'btn', type: 'submit', style: 'flex:1' }, t('Kontrol et'));
      const ip = ipucuAlani(q.a[0], n => { ipucu = n; });
      cevapAlani = h('form', { onsubmit: e => {
        e.preventDefault(); if (cevaplandi || !girdi.value.trim()) return;
        girdi.disabled = true; kontrol.hidden = true;
        ip.dugme.hidden = true;
        if (q.a.some(x => ceviriEsit(x, girdi.value))) return sonuc(true, girdi.value);
        const yakin = yazimHatasi(girdi.value, q.a, ceviriNormal, true, bilinenKelimeler());
        if (yakin) return sonuc(true, girdi.value, t('Neredeyse tam! Küçük bir yazım farkı var. Doğru yazımı: {0}', [yakin]));
        if (kesinGramerHatasi(girdi.value, q.a) || !cumleyeBenziyor(girdi.value, q.a)) return sonuc(false, girdi.value);
        geri.replaceChildren(h('div', { class: 'geri-bildirim', style: 'background:var(--uyari-acik)' },
          h('b', {}, t('Bu cevap listemde yok. Örnek doğru cevap:')),
          h('div', { class: 'ornek-cevap' }, q.a[0]),
          q.a.length > 1 ? h('div', { class: 'kucuk soluk' }, t('Başka doğrular: ') + q.a.slice(1, 3).join(' · ')) : null,
          h('p', { class: 'kucuk', style: 'margin:8px 0 0' }, t('Senin cevabın da aynı anlamda ve dilbilgisi doğru mu?')),
          h('div', { class: 'btnler' },
            h('button', { class: 'btn ikincil', type: 'button', style: 'flex:1', onclick: () => sonuc(false, girdi.value) }, t('Yanlış yaptım')),
            h('button', { class: 'btn', type: 'button', style: 'flex:1', onclick: () => sonuc(true, girdi.value) }, t('Benimki de doğruydu')))));
      } }, girdi, ip.yazi, h('div', { class: 'btnler' }, kontrol, ip.dugme));
      setTimeout(() => girdi.focus(), 50);
    } else {
      const girdi = h('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: t('Cevabını yaz'), 'aria-label': t('Cevap') });
      const kontrol = h('button', { class: 'btn', type: 'submit', style: 'flex:1' }, t('Kontrol et'));
      const ip = ipucuAlani(q.a[0], n => { ipucu = n; });
      cevapAlani = h('form', { onsubmit: e => {
        e.preventDefault(); if (cevaplandi || !girdi.value.trim()) return;
        girdi.disabled = true; kontrol.hidden = true; ip.dugme.hidden = true;
        if (q.a.some(x => yazNormal(x) === yazNormal(girdi.value))) return sonuc(true, girdi.value);
        const yakin = yakinCevap(girdi.value, q.a, normal, false);
        sonuc(false, girdi.value, yakin ? t('Çok yaklaştın! Ama burada tek harf bile kuralın kendisi olabiliyor (began / begun gibi), o yüzden yanlış sayıldı.') : null);
      } }, girdi, ip.yazi, h('div', { class: 'btnler' }, kontrol, ip.dugme));
      setTimeout(() => girdi.focus(), 50);
    }

    const etiket = q.konu ? konuEtiket(q.konu) : '';
    const tekrarSorusu = S.kutular.has(q.id);
    ekrana(h('section', {},
      h('div', { class: 'soru-ust' }, h('span', {}, baslik),
        h('span', { class: 'soru-ust-sag' }, h('span', {}, tekrar ? t('Tekrar') : `${Math.min(bitenler + 1, toplam)} / ${toplam}`),
          h('button', { class: 'oturum-kapat', type: 'button', 'aria-label': t('Oturumu bitir'), title: t('Oturumu bitir'), onclick: () => {
            // Son soru da cevaplandıysa test bitmiştir, sormaya gerek yok
            const bitti = cevaplandi && i >= kuyruk.length - 1;
            if (bitti || confirm(t('Oturumu bitirmek istediğine emin misin? Cevapladıkların kaydedildi.'))) bitir();
          } }, '✕'))),
      h('div', { class: 'ilerleme-cubuk' }, h('i', { style: `width:${(bitenler / toplam) * 100}%` })),
      h('span', { class: 'rozet' + (tekrarSorusu ? ' sari' : '') }, (tekrarSorusu ? t('Tekrar sorusu · ') : '') + etiket),
      tekrar ? h('p', { class: 'tekrar-not' }, t('🔁 Bu soruyu az önce yanlış yaptın, bir daha dene.')) : null,
      q.t === 'cevir' ? h('p', { class: 'soluk kucuk', style: 'margin:10px 0 -10px' }, t('İngilizceye çevir:')) : null,
      soruMetni(q.s),
      cevapAlani, h('div', { class: 'cevap-alt' }, geri, h('div', { class: 'btnler' }, devam)),
    ));
  }

  function bitir() {
    yarimSil(gunluk);
    const oran = bitenler ? Math.round((dogruSay / bitenler) * 100) : 0;
    const konular = [...new Set(yanlislar.map(q => q.konu))].map(konuBilgi).filter(k => k?.kural);
    const ek = bitince ? bitince({ dogruSay, bitenler, yanlislar, sorular }) : null;
    ekrana(h('section', {},
      h('div', { class: 'kart ortala' },
        h('h1', {}, bitenler ? (oran >= 80 ? t('Harika gidiyorsun!') : oran >= 50 ? t('Güzel çalışma!') : t('Zor bir gündü, ama yanlışlar en iyi öğretmen.')) : t('Oturum bitti')),
        h('div', { class: 'seviye-buyuk' }, `${dogruSay}/${bitenler}`),
        h('p', { class: 'soluk' }, bitenler ? t('%{0} doğru. Yanlış yaptıkların yarın tekrar karşına çıkacak.', [oran]) : '')),
      ek,
      konular.length ? h('div', { class: 'kart' }, h('h3', {}, t('Bunlara bir göz at')),
        ...konular.map(k => h('div', { class: 'kural-kutu' }, h('b', {}, k.ad), k.kural))) : null,
      altSeviyeKarti(),
      sonra ? h('button', { class: 'btn tam', style: 'margin-bottom:10px', onclick: () => sonra.git() }, t('Devam: {0}', [sonra.ad])) : null,
      yanlislar.length ? h('button', { class: 'btn ' + (sonra ? 'ikincil ' : '') + 'tam', style: 'margin-bottom:10px', onclick: () =>
        oturum({ baslik, sorular: karistir([...yanlislar]), kaynak, donus, yeniden, kutusuz: true, sonra, gunluk, yanlisTuru: true }) }, t('Yanlışlarımı tekrar çöz ({0})', [yanlislar.length])) : null,
      yeniden ? h('button', { class: 'btn ' + (yanlislar.length ? 'ikincil ' : '') + 'tam', style: 'margin-bottom:10px', onclick: () => yeniden() }, t('Bu konuyu tekrar çöz')) : null,
      h('a', { class: 'btn hayalet tam', href: donus.href }, donus.ad),
    ));
    scrollTo(0, 0);
  }
  goster();
}

function satirCubuk(etiket, oran, sag, link) {
  const sinif = /^\d+\/\d+$/.test(sag) ? '' : oran < 0.5 ? 'dusuk' : oran < 0.75 ? 'orta' : '';
  const ad = link ? h('a', { href: link }, etiket) : h('span', {}, etiket);
  return h('li', {}, ad, h('div', { class: 'cubuk' }, h('i', { class: sinif, style: `width:${Math.round(oran * 100)}%` })), h('span', { class: 'yuzde' }, sag));
}

// Haftalık yarış kartı
function yarisKarti() {
  const kart = h('div', { class: 'kart' }, h('h3', {}, t('Haftalık yarış')), h('p', { class: 'soluk kucuk' }, t('Yükleniyor…')));
  haftalikYaris().then(sonuc => {
    if (!sonuc) return kart.replaceChildren(h('h3', {}, t('Haftalık yarış')), h('p', { class: 'soluk kucuk' }, t('İnternet gelince güncellenir.')));
    const enCok = Math.max(1, ...Object.values(sonuc).map(s => s.cozulen));
    kart.replaceChildren(h('h3', {}, t('Haftalık yarış')),
      h('ul', { class: 'liste' }, S.profiller.filter(p => sonuc[p.id]).map(p => {
        const s = sonuc[p.id];
        return h('li', {}, h('span', {}, p.id === S.profil.id ? h('b', {}, p.ad) : p.ad),
          h('div', { class: 'cubuk' }, h('i', { style: `width:${Math.round(s.cozulen / enCok * 100)}%` })),
          h('span', { class: 'yuzde', style: 'width:auto' }, t('{0} soru · %{1}', [s.cozulen, s.cozulen ? Math.round(s.dogru / s.cozulen * 100) : 0])));
      })));
  });
  return kart;
}

// ---------- profil seçimi ----------
function sayfaSecim() {
  setKabuk(false);
  ekrana(h('section', { style: 'padding-top:6vh' },
    h('div', { class: 'ortala', style: 'margin-bottom:22px' },
      h('div', { class: 'logo-isaret', style: 'width:56px;height:56px;font-size:1.5rem;margin:0 auto 12px;border-radius:14px' }, 'Aa'),
      h('h1', {}, t('İngilizce Defterim')),
      h('p', { class: 'soluk' }, 'Kim çalışıyor?')),
    h('div', { class: 'profil-secim' }, S.profiller.map(p => h('button', { class: 'profil-kart', type: 'button', onclick: () => profilSec(p.id) },
      h('span', { class: 'profil-harf' }, p.ad[0]), h('b', {}, p.ad, p.pinli ? h('span', { class: 'kilit-ikon', 'aria-label': 'PIN ile korunuyor' }, ' 🔒') : null),
      h('span', { class: 'rozet' }, p.seviye || 'yeni'))),
      h('button', { class: 'profil-kart profil-yeni', type: 'button', onclick: profilOlusturEkrani },
        h('span', { class: 'profil-harf' }, '+'), h('b', {}, 'Yeni profil'), h('span', { class: 'rozet' }, 'kendin aç'))),
    h('p', { class: 'soluk kucuk ortala', style: 'margin-top:18px' }, 'Bu cihaz seçimini hatırlar.'),
    h('div', { class: 'ortala' }, h('a', { href: '#/yonetici', class: 'kucuk' }, 'Yönetici girişi'))));
}

async function profilSec(id) {
  const p = S.profiller.find(x => x.id === id);
  if (p?.pinli && !anahtarAl(id)) return pinEkrani(p);
  ekrana(h('p', { class: 'bos' }, t('Yükleniyor…')));
  // Anahtar sunucuda geçersizse (yönetici PIN'i değiştirdi) veri boş görünmesin, PIN yeniden sorulsun
  if (p?.pinli && navigator.onLine !== false) {
    const { data, error } = await sb.rpc('ing_izinli_profiller');
    if (!error && Array.isArray(data) && !data.includes(id)) { anahtarSil(id); return pinEkrani(p, 'PIN\'in değişmiş olabilir, yeniden gir.'); }
  }
  localStorage.setItem(PROFIL_ANAHTAR, id);
  try {
    Object.assign(S, await veriYukle(id));
    yedekle();
    // YDS dosyaları (~474 KB) yalnız gerektiğinde inir; gerekiyorsa kutu, yarım oturum ve istatistik YDS kimliğini tanısın diye beklenir
    if (ydsGerekli()) await YDS.hazirla();
  } catch (err) {
    return ekrana(h('div', { class: 'kart' }, h('h2', {}, 'Bir sorun oldu'), h('p', {}, String(err.message || err)),
      h('button', { class: 'btn', onclick: () => location.reload() }, t('Tekrar dene'))));
  }
  YAZMA.esitle(); // cihazda birikmiş yazılar gitsin, öteki cihazdakiler gelsin (yalnız PIN'li profil)
  if (!S.profil.seviye) return seviyeSecEkrani();
  if (location.hash.startsWith('#/secim')) location.hash = '#/'; else yonlendir();
}

// ---------- kendine profil açma (yönetici şifresi gerekmez, PIN zorunlu) ----------
function profilOlusturEkrani() {
  setKabuk(false);
  const ad = h('input', { type: 'text', maxlength: 30, required: true, placeholder: 'Adın', autocomplete: 'off' });
  const pin = h('input', { type: 'password', inputmode: 'numeric', pattern: '[0-9]{4}', maxlength: 4, placeholder: '4 rakam (isteğe bağlı)', autocomplete: 'new-password' });
  const pin2 = h('input', { type: 'password', inputmode: 'numeric', pattern: '[0-9]{4}', maxlength: 4, placeholder: 'PIN koyduysan tekrar yaz', autocomplete: 'new-password' });
  const mesaj = h('p', { class: 'hata', role: 'alert' });
  const btn = h('button', { class: 'btn tam', type: 'submit' }, 'Profilimi aç');
  const form = h('form', { class: 'kart', onsubmit: async e => {
    e.preventDefault(); mesaj.textContent = '';
    const a = ad.value.trim();
    if (!a) return (mesaj.textContent = 'Adını yaz.');
    if (pin.value && !/^[0-9]{4}$/.test(pin.value)) return (mesaj.textContent = 'PIN 4 rakam olmalı.');
    if (pin.value !== pin2.value) return (mesaj.textContent = 'İki PIN aynı değil.');
    if (S.profiller.some(p => p.ad.toLocaleLowerCase('tr') === a.toLocaleLowerCase('tr'))) return (mesaj.textContent = 'Bu adla bir profil zaten var, başka bir ad seç.');
    if (navigator.onLine === false) return (mesaj.textContent = 'Profil açmak için internet gerekli.');
    btn.disabled = true; btn.textContent = 'Açılıyor…';
    const { data, error } = await sb.rpc('ing_profil_olustur', { p_ad: a, p_pin: pin.value || null });
    btn.disabled = false; btn.textContent = 'Profilimi aç';
    if (error) return (mesaj.textContent = agHatasi(error) ? 'Profil açmak için internet gerekli.' : error.message);
    if (data.anahtar) anahtarYaz(data.id, data);
    await profilleriYukle();
    toast(`Hoş geldin ${a}!`);
    profilSec(data.id);
  } },
    h('label', {}, 'Adın'), ad,
    h('label', {}, 'PIN (isteğe bağlı)'), pin, h('label', {}, 'PIN tekrar'), pin2,
    h('p', { class: 'soluk kucuk' }, 'PIN koyarsan profiline yalnız bu PIN ile girilir; unutursan yöneticiye sor. Boş bırakırsan profil PIN\'siz açılır: PIN\'i sonradan yalnız yönetici koyabilir, yazı yedeği de olmaz.'),
    mesaj, h('div', { class: 'btnler' }, btn));
  ekrana(h('section', { style: 'padding-top:6vh' },
    h('a', { href: '#/secim', class: 'kucuk', onclick: e => { e.preventDefault(); sayfaSecim(); } }, '← Profiller'),
    h('h1', { style: 'margin:14px 0 6px' }, 'Yeni profil'),
    h('p', { class: 'soluk' }, 'Kendine bir profil aç. Seviyeni bir sonraki adımda sen seçeceksin.'),
    form));
  ad.focus();
}

// ---------- PIN ile giriş ----------
function pinEkrani(p, not) {
  setKabuk(false);
  let pin = ''; let bekliyor = false;
  const noktalar = h('div', { class: 'pin-noktalar', 'aria-hidden': 'true' });
  const mesaj = h('p', { class: 'hata ortala', role: 'alert' }, not || '');
  const ciz = () => noktalar.replaceChildren(...[0, 1, 2, 3].map(i => h('span', { class: 'pin-nokta' + (i < pin.length ? ' dolu' : '') })));
  const gonder = async () => {
    bekliyor = true; mesaj.textContent = '';
    const { data, error } = await sb.rpc('ing_giris', { p_profil: p.id, p_pin: pin });
    bekliyor = false; pin = ''; ciz();
    if (error) { mesaj.textContent = agHatasi(error) ? 'PIN ile ilk giriş için internet gerekli.' : error.message; return; }
    if (data.tamam) {
      anahtarYaz(p.id, data);
      document.removeEventListener('keydown', klavye);
      if (kuyrukOku().length) kuyruguGonder();
      return profilSec(p.id);
    }
    if (data.pinsiz) return profilSec(p.id);
    if (data.kilit) mesaj.textContent = t('Çok fazla yanlış deneme. Kilit saat {0} olunca açılır.', [new Date(data.kilit).toLocaleTimeString(dilLocale(), { hour: '2-digit', minute: '2-digit' })]);
    else mesaj.textContent = t('PIN yanlış. {0} deneme hakkın kaldı.', [data.kalan]);
  };
  const bas = r => {
    if (bekliyor) return;
    if (r === 'sil') pin = pin.slice(0, -1);
    else if (pin.length < 4) pin += r;
    ciz();
    if (pin.length === 4) gonder();
  };
  // Bilgisayarda klavyeyle de girilebilsin; ekran değişince dinleyici kendini kaldırır
  function klavye(e) {
    if (!document.body.contains(noktalar)) return document.removeEventListener('keydown', klavye);
    if (/^[0-9]$/.test(e.key)) bas(e.key); else if (e.key === 'Backspace') bas('sil');
  }
  document.addEventListener('keydown', klavye);
  const tus = (r, etiket = r) => h('button', { class: 'pin-tus', type: 'button', 'aria-label': r === 'sil' ? t('Sil') : r, onclick: () => bas(r) }, etiket);
  ciz();
  ekrana(h('section', { style: 'padding-top:6vh' },
    h('a', { href: '#/secim', class: 'kucuk', onclick: () => { localStorage.removeItem(PROFIL_ANAHTAR); S.profil = null; } }, '← Profiller'),
    h('div', { class: 'ortala', style: 'margin:18px 0 10px' },
      h('div', { class: 'profil-harf buyuk-harf' }, p.ad[0]),
      h('h1', { style: 'margin:10px 0 4px' }, p.ad),
      h('p', { class: 'soluk' }, 'PIN\'ini gir')),
    noktalar, mesaj,
    h('div', { class: 'pin-tuslar' }, ...'123456789'.split('').map(r => tus(r)), h('span'), tus('0'), tus('sil', '⌫')),
    h('p', { class: 'soluk kucuk ortala', style: 'margin-top:16px' }, 'PIN\'ini unuttuysan yöneticiye sor. Bu cihaz PIN\'i 30 gün hatırlar.')));
}

// ---------- seviye seçimi (yeni profiller) ----------
const SEVIYE_ACIKLAMA = {
  A1: 'Yeni başlıyorum. Basit kelimeler ve kısa cümleler.',
  A2: 'Basit cümleler kurabiliyorum, günlük konuları anlıyorum.',
  B1: 'Günlük konuşmaları ve basit metinleri rahat anlıyorum.',
  B2: 'Rahatça okuyup konuşabiliyorum, ayrıntıya inebiliyorum.',
  C1: 'İleri seviye; akıcıyım, zor metinleri de anlıyorum.',
};
function seviyeSecEkrani() {
  setKabuk(false);
  const mesaj = h('p', { class: 'hata', role: 'alert' });
  const sec = async sv => {
    mesaj.textContent = '';
    const { error } = await sb.rpc('ing_seviye_sec', { p_profil: S.profil.id, p_seviye: sv });
    if (error) { mesaj.textContent = agHatasi(error) ? 'Seviye seçmek için internet gerekli.' : error.message; return; }
    seviyeyiYaz(sv);
    toast(`Seviyen: ${sv}. Kolay gelsin!`);
    location.hash = '#/'; yonlendir();
  };
  ekrana(h('section', { style: 'padding-top:4vh' },
    h('h1', {}, `Hoş geldin ${S.profil.ad}!`),
    h('p', {}, 'Önce seviyeni seç. Sorular buna göre gelecek.'),
    h('p', { class: 'soluk kucuk' }, 'Emin değilsen bir alt seviyeden başla. Sonra SBS bölümündeki seviye belirleme sınavına girip gerçek seviyeni öğrenebilirsin.'),
    h('div', { class: 'seviye-liste' }, SEVIYELER.map(sv => h('button', { class: 'seviye-sec', type: 'button', onclick: () => sec(sv) },
      h('b', {}, sv), h('span', {}, SEVIYE_ACIKLAMA[sv])))),
    mesaj,
    h('p', { class: 'ortala', style: 'margin-top:14px' }, h('a', { href: '#/secim', class: 'kucuk', onclick: () => { localStorage.removeItem(PROFIL_ANAHTAR); S.profil = null; } }, '← Profiller'))));
}
function seviyeyiYaz(sv) {
  S.profil.seviye = sv;
  const p = S.profiller.find(x => x.id === S.profil.id); if (p) p.seviye = sv;
  try { localStorage.setItem(PROFILLER_ANAHTAR, JSON.stringify(S.profiller)); } catch { /* yok say */ }
  yedekle();
  dilUygula(); // Otomatik dil seviyeye göre değişir
}

// Kendi seviyesini seçen profiller zorlanıyorsa bir alt seviye önerilir (haftada en çok bir kez).
const ALT_SORULDU = id => 'ingDefter.altSoruldu.' + id;
function altSeviyeKarti() {
  const p = S.profil;
  if (!p?.kendi_seviye || !p.seviye || p.seviye === 'A1') return null;
  const son = Number(localStorage.getItem(ALT_SORULDU(p.id)) || 0);
  if (Date.now() - son < 7 * 864e5) return null;
  const ilgili = asilCevaplar().filter(c => { const q = SORU[c.soru_id]; return q && !c.konu?.startsWith('mes_') && !c.konu?.startsWith('yds_') && konuSev(q) === p.seviye; }).slice(0, 20);
  if (ilgili.length < 15) return null;
  const oran = ilgili.filter(c => c.dogru).length / ilgili.length;
  if (oran >= 0.4) return null;
  const alt = SEVIYELER[sevSira(p.seviye) - 1];
  const kart = h('div', { class: 'kart vurgu-sari' },
    h('h3', {}, t('Bu seviye biraz zor mu geliyor?')),
    h('p', {}, t('{0} seviyesindeki son {1} soruda doğru oranın %{2}. İstersen bir süre {3} seviyesinde çalışıp sonra geri dönebilirsin.', [p.seviye, ilgili.length, Math.round(oran * 100), alt])),
    h('div', { class: 'btnler' },
      h('button', { class: 'btn', type: 'button', style: 'flex:1', onclick: async () => {
        const { error } = await sb.rpc('ing_seviye_sec', { p_profil: p.id, p_seviye: alt });
        if (error) return toast(agHatasi(error) ? t('Seviye değiştirmek için internet gerekli') : error.message);
        localStorage.setItem(ALT_SORULDU(p.id), String(Date.now()));
        seviyeyiYaz(alt); toast(t('Seviyen {0} oldu', [alt])); kart.remove();
      } }, t('Evet, {0} seviyesine geç', [alt])),
      h('button', { class: 'btn ikincil', type: 'button', style: 'flex:1', onclick: () => {
        localStorage.setItem(ALT_SORULDU(p.id), String(Date.now())); kart.remove();
      } }, t('Hayır, devam'))));
  return kart;
}

// ---------- arayüz dili (dil.js) ----------
// Profilin seçimi (Otomatik / Türkçe / English) ve seviyesi dili belirler; profil yokken ve yönetici panelinde Türkçe.
function kabukDil() {
  const m = {
    '': t('Bugün'), konular: t('Görevler'), kelimeler: t('Kelimeler'),
    sbs: t('SBS'), ilerleme: t('İlerleme'), tekrar: t('Tekrar'), yol: t('Yol haritası'), yazma: t('Yazma ve mülakat'), dinle: t('Dinle'), konus: t('Konuş'),
  };
  document.querySelectorAll('#alt a, #menu-panel a').forEach(a => { if (m[a.dataset.r] !== undefined) a.querySelector('span').textContent = m[a.dataset.r]; });
  document.querySelectorAll('[data-yazi]').forEach(e => { e.textContent = t(e.dataset.yazi); });
  document.getElementById('alt').setAttribute('aria-label', t('Ana menü'));
  document.querySelector('#menu-dugme .menu-yazi').textContent = t('Menü');
  document.getElementById('menu-baslik').textContent = t('Menü');
  document.getElementById('menu-kapat').setAttribute('aria-label', t('Kapat'));
  document.title = t('İngilizce Defterim');
}
function dilUygula(zorla = null) {
  dilAyarla(zorla || (S.profil ? dilBelirle(dilSecimi(S.profil.id), S.profil.seviye) : 'tr'));
  kabukDil();
}
function dilKarti() {
  const p = S.profil;
  const sec = h('select', { 'aria-label': t('Arayüz dili'), onchange: e => {
    dilSecimiYaz(p.id, e.target.value); dilUygula(); sayfaIlerleme(); toast(t('Dil kaydedildi'));
  } }, [['otomatik', t('Otomatik')], ['tr', 'Türkçe'], ['en', 'English']].map(([v, ad]) => h('option', { value: v, selected: v === dilSecimi(p.id) }, ad)));
  return h('div', { class: 'kart' }, h('h3', {}, t('Arayüz dili')),
    h('p', { class: 'soluk kucuk' }, t('Otomatik: A1-A2 Türkçe, B1 ve üzeri İngilizce.')), sec,
    h('p', { class: 'soluk kucuk', style: 'margin:8px 0 0' }, t('Sadece arayüz (düğmeler, menüler, uyarılar) değişir; konu anlatımları ve açıklamalar Türkçe kalır.')));
}

const MENU_ROTA = new Set(['sbs', 'ilerleme', 'yds', 'tekrar', 'yazma', 'dinle', 'konus']);
const menuPerde = document.getElementById('menu-perde');
const menuPanel = document.getElementById('menu-panel');
const menuDugme = document.getElementById('menu-dugme');
let menuAcik = false;

function menuAc() {
  if (menuAcik) return;
  menuAcik = true;
  document.querySelectorAll('[data-r=yds]').forEach(e => { e.hidden = !YDS.acik(); });
  menuPerde.hidden = false;
  menuDugme.setAttribute('aria-expanded', 'true');
  document.body.classList.add('menu-acik');
  try { history.pushState({ menu: true }, '', location.href); } catch { /* yok say */ }
  const hedef = menuPanel.querySelector('a.aktif:not([hidden])')
    || menuPanel.querySelector('a:not([hidden])')
    || menuPanel.querySelector('button:not([hidden])');
  hedef?.focus();
}

function menuKapat({ gecmis = true, odak = true } = {}) {
  if (!menuAcik) return;
  menuAcik = false;
  menuPerde.hidden = true;
  menuDugme.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-acik');
  if (odak && !document.getElementById('alt').hidden) menuDugme.focus();
  if (gecmis && history.state?.menu) history.back();
}

function setKabuk(acik) {
  document.body.classList.toggle('kabuk', acik);
  document.getElementById('alt').hidden = !acik;
  if (!acik && menuAcik) menuKapat({ gecmis: !!history.state?.menu, odak: false });
}

// ---------- sayfalar ----------
const GUN_AD = () => [t('Pt'), t('Sa'), t('Ça'), t('Pe'), t('Cu'), t('Ct'), t('Pz')];
const izCiz = l => h('span', { class: 'iz', role: 'img', 'aria-label': t('Son {0} cevabın {1} tanesi doğru', [l.length, l.filter(Boolean).length]) }, l.map(d => h('i', { class: d ? '' : 'y' })));
const hatNo = b => BOLUMLER.findIndex(x => x.id === b) + 1;
const hatRozeti = b => h('span', { class: 'rozet-hat', style: `--hat:var(--h${hatNo(b)})` }, hatNo(b));

// Bu hafta: pazartesiden pazara, hedefi tutan gün dolu, bir şey çözülen gün yarım
function haftaCizgisi() {
  const gunSay = gunSayilari(hedefCevaplari(), S.eski), hedef = gunlukHedef(), bas = haftaBasi();
  return h('ol', { class: 'hafta' }, GUN_AD().map((ad, i) => {
    const d = new Date(bas); d.setDate(d.getDate() + i);
    const g = tarihStr(d), n = gunSay[g] || 0, dolu = n >= hedef;
    return h('li', { class: (dolu ? 'dolu' : n ? 'yarim' : '') + (g === bugun() ? ' bugun' : ''), title: t('{0}: {1} soru', [g, n]) }, h('i', {}, dolu ? simge('tik') : null), ad);
  }));
}
// Ana sayfadaki sakin yarış satırı: önündeki (yoksa arkandaki) kişi ve sen
function yarisSatiri() {
  const a = h('a', { class: 'yaris', href: '#/ilerleme' }, h('span', {}, t('Haftalık yarış')));
  haftalikYaris().then(s => {
    if (!s) return;
    const l = S.profiller.filter(p => s[p.id]).map(p => ({ ad: p.ad, n: s[p.id].cozulen, ben: p.id === S.profil.id })).sort((x, y) => y.n - x.n);
    const i = l.findIndex(x => x.ben); if (i < 0) return;
    const iki = i > 0 ? [l[i - 1], l[i]] : [l[0], l[1]].filter(Boolean);
    a.append(...iki.map(x => h('span', { class: 'sayi' }, h('b', {}, x.ben ? t('Sen') : x.ad), ' ' + x.n)));
  });
  return a;
}
// İlerleme sayfasında: günlük hedef ayarı
function hedefKarti() {
  const hedef = gunlukHedef(), sr = seri(asilCevaplar(), S.eski);
  const sec = h('select', { 'aria-label': t('Günlük hedef'), class: 'hedef-sec', onchange: async e => {
    const yeni = Number(e.target.value);
    const { error } = await sb.rpc('ing_hedef_ayarla', { p_profil: S.profil.id, p_hedef: yeni });
    if (error) { e.target.value = String(hedef); return toast(agHatasi(error) ? t('Hedefi değiştirmek için internet gerekli') : t('Hedef kaydedilemedi')); }
    S.profil.gunluk_hedef = yeni; toast(t('Günlük hedef: {0} soru', [yeni]));
  } }, [5, 10, 15, 20, 30, 50].map(n => h('option', { value: n, selected: n === hedef }, t('{0} soru', [n]))));
  return h('div', { class: 'kart' }, h('div', { class: 'hedef-ust' }, h('h3', {}, t('Günlük hedef')), sec),
    haftaCizgisi(), sr ? h('p', { class: 'soluk kucuk', style: 'margin:12px 0 0' }, t('{0} gündür aralıksız çalışıyorsun.', [sr])) : null);
}

function gununOkumasi() {
  const okunan = new Set([...S.cevaplar.map(c => c.soru_id), ...Object.keys(S.eski?.sorular || {})]
    .filter(id => id.startsWith('ok_')).map(id => id.split('_').slice(1, 3).join('_')));
  const okunmamis = OKUMALAR.filter(o => !okunan.has(o.id));
  return { metin: okumaSirala(okunmamis, S.profil.seviye, sevSira)[0] || OKUMALAR[Math.floor(Date.now() / 864e5) % OKUMALAR.length], okunan };
}

// Bugünün turu: durakların bitip bitmediği bugünkü cevaplardan okunur (ayrı kayıt tutulmaz)
function turDuraklari() {
  const bugunku = S.cevaplar.filter(c => tarihStr(new Date(c.zaman)) === bugun());
  const say = k => bugunku.filter(c => c.kaynak === k).length;
  const gramerYarim = yarimOturum(true);
  const kelimeVade = S.kelimeler.filter(k => k.sonraki <= bugun()).length;
  const okundu = bugunku.find(c => c.kaynak === 'okuma'), okuma = (okundu && OKUMA[String(okundu.soru_id).split('_').slice(1, 3).join('_')]) || gununOkumasi().metin;
  const vade = vadesiGelen(S.kutular).length, pay = gunlukPay(vade), adet = Math.min(vade, pay.tekrar) + pay.yeni;
  const l = [{ ad: t('Gramer'), alt: gramerYarim ? t('{0}/{1} soru çözüldü', [Math.min(gramerYarim.bitenler, gramerYarim.toplam), gramerYarim.toplam]) : t('{0} soru', [adet]), bitti: gramerTuruBitti(gunTuru(), bugun(), say('bugun')),
    dugme: gramerYarim ? t('Gramere devam et') : t('Gramerle başla'), git: () => (gramerYarim ? yarimDevam(gramerYarim) : gunlukBaslat()) }];
  const kelimeBitti = kelimeTuruBitti(say('kelime'), kelimeVade);
  if (kelimeVade || say('kelime')) l.push({ ad: t('Kelime tekrarı'), alt: t('{0} kelime', [Math.min(KELIME_TURU - say('kelime'), kelimeVade)]), bitti: kelimeBitti, dugme: t('Kelime tekrarına geç'),
    git: () => (!kelimeVade ? (location.hash = '#/kelimeler') : kelimeBitti ? kelimeTekrar({ enCok: KELIME_TURU }) : gunlukKos(gunlukAdimlari(null), 0, 1)) });
  l.push({ ad: t('Günün okuması'), alt: okuma.baslik, bitti: !!okundu, dugme: t('Okumaya geç'),
    git: () => { akis = { okuma: okuma.id, adim: '' }; location.hash = '#/okuma/' + okuma.id; } });
  return l;
}
// Tur bitince çıkan tek, isteğe bağlı öneri (oneri.js). Bugün sayfasında ve okuma sonuç kartında aynıdır.
function turOnerisi() {
  const ders = kilitDurumu().sonrakiDers();
  const tur = oneriTuru({ haftaGunu: new Date().getDay(), konusmaVar: !!TanimaSinifi, ders });
  let baslik, aciklama, dugme, git;
  if (tur === 'ders') {
    baslik = t('Sıradaki ders'); aciklama = t('{0} ({1}). İstersen devam et.', [GOREV[ders].ad, GOREV[ders].sev]);
    dugme = t('Derse git'); git = () => YOL.goreveGit(ders);
  } else if (tur === 'konus') {
    baslik = t('Biraz konuşma'); aciklama = t('İstersen birkaç cümleyi sesli oku.');
    dugme = t('Konuşmaya git'); git = () => { location.hash = '#/konus'; };
  } else {
    const g = yazmaGorevi(YAZMA_GOREVLERI, kayitlariOku(localStorage, S.profil.id), S.profil.seviye, SEVIYELER);
    baslik = t('Biraz yazma'); aciklama = g ? t('{0} ({1}). İstersen dene.', [g.baslik, g.sev]) : t('İstersen bir yazma görevi seç.');
    dugme = t('Yazmaya git'); git = () => { location.hash = '#/yazma' + (g ? '/' + g.id : ''); };
  }
  return h('div', { class: 'tur-oneri' }, h('div', {}, h('h2', {}, baslik), h('p', { class: 'soluk' }, aciklama)),
    h('button', { class: 'btn ikincil', type: 'button', onclick: git }, dugme));
}

let turGorulen = null; // { profil, gun, n }: durak yeni bittiyse tren bir kez yürür
function sayfaBugun() {
  const zayif = zayifKonular(asilCevaplar(), S.eski?.konular).slice(0, 3);
  const yarim = yarimOturum(), cozulen = bugunCozulen(), hedef = gunlukHedef();
  const duraklar = turDuraklari(), simdi = duraklar.findIndex(d => !d.bitti), n = duraklar.filter(d => d.bitti).length, tamam = simdi < 0;
  const onceki = turGorulen?.profil === S.profil.id && turGorulen.gun === bugun() ? turGorulen.n : n;
  const yeni = n > onceki; turGorulen = { profil: S.profil.id, gun: bugun(), n };
  const sonBiten = tamam ? -1 : simdi - 1;
  const iz = window.ingKopru.sonCevaplar();
  // Aynı konuyu paylaşan görevlerden gerçekten yanlış yapılanı göster
  const gorevBul = sid => (SORU[sid] ? soruGorevi(SORU[sid]) : dinlemeGorevi(sid));
  const cevaplar = asilCevaplar();
  const konuGorevi = id => GOREV[zayifGorev(cevaplar, id, gorevBul)] || GOREVLER.find(g => g.eski === id || 'gorev_' + g.id === id);
  ekrana(h('section', { class: 'bugun' + (yeni ? '' : ' gir') },
    h('div', { class: 'tabela' }, h('div', { class: 'tabela-ic' },
      h('div', { class: 'tabela-ust' }, h('span', {}, new Date().toLocaleDateString(dilLocale(), { day: 'numeric', month: 'long', weekday: 'long' })),
        h('span', { class: 'sayi' }, cozulen >= hedef ? t('Günlük hedef tamam') : t('{0} / {1} soru', [cozulen, hedef]))),
      h('h1', {}, tamam ? t('Bugünün turu bitti') : t('Bugünün turu')),
      h('ol', { class: 'tur' + (tamam && yeni ? ' tamamlandi' : ''), style: `--n:${duraklar.length}` },
        tamam && yeni ? h('li', { class: 'tren', 'aria-hidden': 'true' }) : null,
        duraklar.map((d, i) => { const y = yeni && i === sonBiten;
          return h('li', { style: '--i:' + i, class: (d.bitti ? 'bitti' : i === simdi ? 'simdi' : '') + (y ? ' yeni' : '') }, y ? h('i', { class: 'tren', 'aria-hidden': 'true' }) : null,
            h('button', { class: 'durak', type: 'button', onclick: d.git }, h('span', { class: 'im' }, d.bitti ? simge('tik') : null), h('span', {}, h('b', {}, d.ad), h('small', {}, d.bitti ? t('Bitti') : d.alt)))); })),
      h('button', { class: 'btn', type: 'button', onclick: tamam ? () => gunlukBaslat(true) : duraklar[simdi].git }, tamam ? t('Bir tur daha çöz') : duraklar[simdi].dugme))),
    h('div', { class: 'sayfa-ic iki-sutun' },
      tamam ? h('section', { class: 'bolum ilk genis' }, turOnerisi()) : null,
      KARSILAMA.karsilamaKarti(), YDS.anaKart(),
      yarim ? h('div', { class: 'bolum genis yarim-satir' }, h('span', {}, h('b', {}, t('Yarım kaldı: ')), `${yarim.baslik} · ${Math.min(yarim.bitenler, yarim.toplam)}/${yarim.toplam}`),
        h('div', { class: 'btnler' }, h('button', { class: 'btn ikincil', type: 'button', onclick: () => yarimDevam(yarim) }, t('Devam et')),
          h('button', { class: 'btn hayalet', type: 'button', onclick: () => { yarimSil(false); sayfaBugun(); } }, t('Bırak')))) : null,
      h('section', { class: 'bolum' + (tamam ? '' : ' ilk') }, h('h2', {}, t('Bu hafta')), haftaCizgisi(), yarisSatiri()),
      zayif.length ? h('section', { class: 'bolum' }, h('h2', {}, t('Zorlandığın konular')),
        h('ul', { class: 'satirlar' }, zayif.map(z => { const g = konuGorevi(z.id);
          return h('li', {}, h('button', { class: 'satir', type: 'button', onclick: () => (g ? YOL.goreveGit(g.id) : (location.hash = '#/konu/' + z.id)) },
            g ? hatRozeti(g.b) : null, h('span', { class: 'orta' }, h('b', {}, g?.ad || konuEtiket(z.id))), izCiz((g && iz[g.id]) || z.son.slice(0, 5).reverse()))); })),
        h('button', { class: 'bag', type: 'button', onclick: () => zayifPratik(zayif.map(z => z.id)) }, t('Bu konulardan 10 soru çöz'), simge('ileri'))) : null,
      h('section', { class: 'bolum genis' }, h('h2', {}, t('Vaktin varsa')),
        h('ul', { class: 'satirlar' }, [['dinle', t('Dinle')], ['konus', t('Konuş')], ['yazma', t('Yazma ve mülakat')]].map(([r, ad]) => h('li', {},
          h('a', { class: 'satir', href: '#/' + r }, simge(r === 'yazma' ? 'yaz' : r), h('span', { class: 'orta' }, h('b', {}, ad)), simge('ileri'))))))),
  ));
}

// Zayıf konulardan tur: önce yanlış yapılan ve tekrar kutusunda bekleyen sorular, sonra hiç sorulmamışlar.
function zayifPratik(idler) {
  const sonDogru = sonDogruHaritasi();
  const puan = q => Math.random() + (sonDogru.get(q.id) === false ? 2 : 0) + (S.kutular.has(q.id) ? 1 : 0) + (!sonDogru.has(q.id) ? 0.5 : 0);
  const sorular = [];
  for (const id of idler) {
    const adet = Math.ceil(10 / idler.length);
    sorular.push(...HAVUZ.filter(q => q.konu === id).map(q => [puan(q), q]).sort((a, b) => b[0] - a[0]).slice(0, adet).map(x => x[1]));
  }
  if (!sorular.length) return toast(t('Bu konularda soru bulunamadı.'));
  oturum({ baslik: t('Zayıf konular'), sorular: karistir(sorular).slice(0, 10), kaynak: 'pratik', yeniden: () => zayifPratik(idler) });
}

// Günlük akış: gramer tekrarı -> kelime tekrarı -> günün okuması (boş adım atlanır)
// sorular verilmezse (yarım kalan gramer adımı sürdürülürken) yalnız gramerden sonraki adımlar kurulur
// ekTur: günün turu bitmişken "Bir tur daha": kelimeler yeniden gelir
function gunlukAdimlari(sorular, ekTur = false) {
  const vadeli = S.kelimeler.filter(k => k.sonraki <= bugun()).length;
  const n = ekTur ? 0 : S.cevaplar.filter(c => c.kaynak === 'kelime' && tarihStr(new Date(c.zaman)) === bugun()).length;
  const kelimeVar = vadeli > 0 && !kelimeTuruBitti(n, vadeli);
  const okuma = gununOkumasi().metin;
  const adimlar = [];
  if (sorular?.length) adimlar.push({ ad: t('Gramer tekrarı'), calistir: (sonra, ust) => oturum({ baslik: t('Gramer'), sorular, kaynak: 'bugun', sonra, gunluk: true }) });
  if (kelimeVar) adimlar.push({ ad: t('Kelime tekrarı'), calistir: (sonra, ust) => kelimeTekrar({ enCok: KELIME_TURU - n, sonra, ust }) });
  if (okuma) adimlar.push({ ad: t('Günün okuması'), calistir: (sonra, ust, no, toplam) => { akis = { okuma: okuma.id, adim: no + '/' + toplam }; location.hash = '#/okuma/' + okuma.id; } });
  return adimlar;
}
// kaydir: bu listeden önce zaten çözülmüş adım sayısı (adım başlıkları "Adım n/m" doğru kalsın)
function gunlukKos(adimlar, n, kaydir = 0) {
  const sonraki = adimlar[n + 1], toplam = adimlar.length + kaydir, no = n + 1 + kaydir;
  adimlar[n].calistir(sonraki ? { ad: sonraki.ad, git: () => gunlukKos(adimlar, n + 1, kaydir) } : null, t('Adım {0}/{1}', [no, toplam]), no, toplam);
}
function gunlukBaslat(ekTur = false) {
  akis = null;
  const tumVade = vadeSirala(vadesiGelen(S.kutular));
  const { tekrar, yeni: yeniAdet } = gunlukPay(tumVade.length);
  const vade = tumVade.slice(0, tekrar).map(k => SORU[k.soru_id]);
  const yeni = yeniSorular(yeniAdet);
  const adimlar = gunlukAdimlari(karistir([...vade, ...yeni]), ekTur === true);
  if (!adimlar.length) return toast(t('Şu an sorulacak soru kalmadı. Yarın yeni tekrarların olacak!'));
  gunlukKos(adimlar, 0);
}

// Görevler sekmesi: görev kitabı (agac.js) sitenin içinde, kendi gölge kökünde çizilir.
// Görev kitabı ile site arasındaki köprü: görevdeki cevaplar profilin cevaplarına,
// görev sonuçları da 'gorev-sonuc' kaydı olarak yazılır (çevrimdışı kuyruktan gider).
window.ingKopru = {
  cevap(q, dogru, verilen, { tekrar, gorev }) {
    if (!S.profil) return;
    const kayitli = SORU[q.id];
    // SBS gibi arama tablosunda olmayan sorular kaydedilir ama tekrar kutusuna girmez
    const soru = kayitli || { ...q, konu: q.konu || GOREV_KONU[gorev] };
    // Görev testinde yalnız yanlışlar tekrar kutusuna girer (Akif, 2026-12-30); kutudaki soru eski kuralla ilerler.
    // Doğru bilinen soru günlük turda yeni diye gelmez: yeniSorular() cevap geçmişine bakar.
    cevapKaydet(soru, dogru, verilen, tekrar ? 'tekrar' : 'gorev', { kutusuz: tekrar || !kayitli, yalnizYanlis: true });
  },
  gorevSonuc(id, gecti, dogruSayisi, toplam) {
    if (!S.profil) return;
    cevapKaydet({ id: 'gorev:' + id, konu: 'gorev' }, gecti, `${dogruSayisi}/${toplam}`, GOREV_SONUC, { kutusuz: true });
  },
  // Görev testindeki dinleme soruları (#64): sitenin tek oynatıcısı ve ses önbelleği
  ses: {
    hazirla: async metin => !!(await hazirSes(metin)),
    cal: async (metin, hiz) => (await seslendir(metin, hiz, true)) !== false,
    sus() { sesSirasi++; oynatici.pause(); },
  },
  profilId: () => S.profil?.id || null,
  profilSeviye: () => S.profil?.seviye || null,
  meslekiAcik: () => S.profil?.mesleki !== false,
  sonCevaplar() {
    const m = {};
    for (const c of asilCevaplar()) { const q = SORU[c.soru_id], id = q && soruGorevi(q); if (id && (m[id] ||= []).length < 5) m[id].unshift(!!c.dogru); }
    return m;
  },
  git(hash) { location.hash = hash; },
  gorevIlerleme() {
    const m = {};
    for (const c of [...S.cevaplar].reverse()) {
      if (c.kaynak !== GOREV_SONUC || !c.soru_id?.startsWith('gorev:')) continue;
      const id = c.soru_id.slice(6);
      const [d, t] = String(c.verilen || '0/0').split('/').map(Number);
      const e = m[id] || {};
      m[id] = { tamam: !!(e.tamam || c.dogru), ...enIyiSec(e, d || 0, t || 0), son: d || 0, toplam: t || 0, tarih: c.zaman };
    }
    return m;
  },
};

// Görev kitabındaki durum (agac.js'teki kuralın aynısı): biten görev 'tamam'; sert ön koşulları bitmiş ya da
// kişinin seviyesinin altında kalan görev 'acik'; kişinin seviyesinin altındaki görev ön koşul olarak geçilmiş sayılır.
// Kural kilit.js'te (agac.js ile ortak)
function kilitDurumu() {
  const il = window.ingKopru.gorevIlerleme();
  return kilitKur({ tamamMi: id => !!il[id]?.tamam, profilSeviye: () => S.profil.seviye });
}
function gorevDurumu() {
  const k = kilitDurumu();
  return Object.fromEntries(GOREVLER.map(g => [g.id, k.durum(g.id)]));
}

async function sayfaGorevKitabi() {
  const kap = h('div', { class: 'kitap-gomulu' });
  ekrana(h('section', {}, kap));
  try {
    const { kitapAc } = await import('./agac.js?v=37');
    if (kap.isConnected) kitapAc(kap, window.ingKopru);
  } catch (e) {
    console.error(e);
    kap.replaceChildren(h('div', { class: 'kart' }, h('p', {}, t('Görev kitabı yüklenemedi. İnternete bağlanıp sayfayı yenile.'))));
  }
}

function konuPratik(id) {
  const k = KONULAR[id];
  oturum({ baslik: k.ad, sorular: karistir(HAVUZ.filter(q => q.konu === id)).slice(0, 8), kaynak: 'pratik',
    donus: { href: '#/konular', ad: t('Görevlere dön') }, yeniden: () => konuPratik(id) });
}

function sayfaKonu(id) {
  const k = KONULAR[id];
  if (!k) { location.hash = '#/konular'; return; }
  const s = konuIstat(asilCevaplar(), S.eski?.konular)[id];
  const sayi = HAVUZ.filter(q => q.konu === id).length;
  const kutuda = [...S.kutular.values()].filter(x => x.konu === id).length;
  const yildiz = konuYildiz(id, konuIstat(asilCevaplar(), S.eski?.konular));
  ekrana(h('section', {},
    h('a', { href: '#/konular', class: 'kucuk' }, t('← Görevler')),
    h('h1', { style: 'margin-top:10px' }, k.ad),
    h('span', { class: 'rozet' }, k.sev), ' ',
    h('span', { class: 'agac-yildiz buyuk', 'aria-label': t('{0} yıldız', [yildiz]) }, h('b', {}, '★'.repeat(yildiz)), '★'.repeat(3 - yildiz)),
    h('div', { class: 'kural-kutu', style: 'margin:16px 0' }, k.kural),
    h('div', { class: 'istatlar' },
      h('div', { class: 'istat' }, h('b', {}, s ? yuzdeYaz(Math.round(s.oran * 100)) : '–'), h('span', {}, t('son 10 cevap'))),
      h('div', { class: 'istat' }, h('b', {}, s?.toplam || 0), h('span', {}, t('toplam cevap'))),
      h('div', { class: 'istat' }, h('b', {}, kutuda), h('span', {}, t('tekrar kutusunda')))),
    h('button', { class: 'btn tam', onclick: () => konuPratik(id) }, t('Bu konudan pratik yap ({0} soru)', [Math.min(sayi, 8)])),
  ));
}

// ---------- mesleki dil ----------
const meslekiAcik = () => S.profil?.mesleki !== false;
function meslekiPratik(alan) {
  const a = MESLEKI_ALANLAR[alan];
  const sonDogru = sonDogruHaritasi();
  // Önce hiç görülmemiş ya da son cevabı yanlış olanlar
  const havuz = karistir(MESLEKI_SORULAR.filter(q => q.konu === alan))
    .sort((x, y) => (sonDogru.get(x.id) === true) - (sonDogru.get(y.id) === true));
  oturum({ baslik: a.ad, sorular: havuz.slice(0, 10), kaynak: 'mesleki',
    donus: { href: '#/mesleki', ad: t('Mesleki dile dön') }, yeniden: () => meslekiPratik(alan) });
}
function sayfaMesleki() {
  if (!meslekiAcik()) { location.hash = '#/konular'; return; }
  const ist = konuIstat(asilCevaplar(), S.eski?.konular);
  const ekli = ekliCiftler();
  ekrana(h('section', {},
    h('a', { href: '#/konular', class: 'kucuk' }, t('← Görevler')),
    h('h1', { style: 'margin-top:10px' }, t('Mesleki dil')),
    h('p', { class: 'soluk' }, t('İş hayatında ve mühendislikte kullanılan İngilizce. Yanlış yaptıkların tekrar kutusuna girer.')),
    ...Object.entries(MESLEKI_ALANLAR).map(([id, a]) => {
      const s = ist[id]; const sayi = MESLEKI_SORULAR.filter(q => q.konu === id).length;
      return h('div', { class: 'kart' },
        h('h2', {}, `${a.ikon} ${a.ad}`),
        h('p', { class: 'soluk kucuk' }, a.aciklama, s ? t(' Son 10 cevapta %{0} doğru.', [Math.round(s.oran * 100)]) : ''),
        h('div', { class: 'kural-kutu' }, a.kural),
        h('button', { class: 'btn tam', style: 'margin:12px 0', onclick: () => meslekiPratik(id) }, t('Pratik yap (10 soru, havuzda {0})', [sayi])),
        h('ul', { class: 'liste' }, a.desteler.map(did => {
          const d = DESTE[did]; const n = d.kelimeler.filter(k => ekli.has(ciftAnahtar(k[0], k[1]))).length;
          return satirCubuk(t('Kelimeler · {0}', [d.ad]), n / d.kelimeler.length, `${n}/${d.kelimeler.length}`, `#/deste/${d.id}`);
        })));
    })));
}

function sayfaKelimeler() {
  const en = h('input', { type: 'text', placeholder: t('ör. reliable'), autocapitalize: 'off', required: true, maxlength: 200 });
  const tr = h('input', { type: 'text', placeholder: t('ör. güvenilir'), required: true, maxlength: 200 });
  const ornek = h('input', { type: 'text', placeholder: t('İstersen örnek cümle'), maxlength: 300 });
  const uyari = h('div');
  const ekleDugme = h('button', { class: 'btn', type: 'submit' }, t('Ekle'));
  let onaylanan = null; // "Yine de ekle" denen yazım
  let kontrolde = false; // kontrol sürerken ikinci gönderim olmasın
  const ekle = kelime => {
    kelimeEkleYerel([[kelime, tr.value.trim(), ornek.value.trim()]]);
    toast(t('Kelime eklendi')); sayfaKelimeler();
  };
  en.addEventListener('input', () => { uyari.replaceChildren(); onaylanan = null; });
  tr.addEventListener('input', () => { if (onaylanan) { uyari.replaceChildren(); onaylanan = null; } });
  const form = h('form', { class: 'kart', onsubmit: async e => {
    e.preventDefault();
    if (kontrolde) return;
    const kelime = en.value.trim().replace(/\s+/g, ' ');
    en.value = kelime;
    if (!kelime || !tr.value.trim()) return (kelime ? tr : en).focus();
    // Aynı kelime iki kez eklenmesin (büyük/küçük harf fark etmez)
    if (ekliKelimeler().has(kelime.toLowerCase())) {
      const var_ = S.kelimeler.find(k => k.en.trim().toLowerCase() === kelime.toLowerCase());
      const yeniAnlam = tr.value.trim();
      const zatenVar = var_.tr.toLocaleLowerCase('tr').split(/\s*[,;]\s*/).includes(yeniAnlam.toLocaleLowerCase('tr'));
      uyari.replaceChildren(h('div', { class: 'kilit-uyari' }, t('"{0}" zaten kelimelerinde var ({1}).', [var_.en, var_.tr]),
        yeniAnlam && !zatenVar ? h('div', { style: 'margin-top:8px' },
          h('button', { type: 'button', class: 'oneri', onclick: () => {
            kelimeGuncelle(var_, { tr: `${var_.tr}, ${yeniAnlam}` });
            toast(t('"{0}" anlamı eklendi', [yeniAnlam])); sayfaKelimeler();
          } }, t('"{0}" anlamını da ekle', [yeniAnlam]))) : null));
      return;
    }
    if (onaylanan === kelime.toLowerCase()) return ekle(kelime);
    kontrolde = true; ekleDugme.disabled = true; ekleDugme.textContent = t('Kontrol ediliyor…');
    const kontrol = await yazimKontrol(kelime);
    kontrolde = false; ekleDugme.disabled = false; ekleDugme.textContent = t('Ekle');
    if (en.value.trim().replace(/\s+/g, ' ') !== kelime) return; // bu sırada kelime değiştirildiyse ekleme
    if (kontrol.bulundu !== false) return ekle(kelime);
    onaylanan = kelime.toLowerCase();
    uyari.replaceChildren(h('div', { class: 'kilit-uyari' },
      h('b', {}, t('"{0}" sözlükte bulunamadı.', [kelime])), t(' Yazımı doğru mu?'),
      kontrol.oneriler.length ? h('div', { style: 'margin-top:8px' }, t('Bunu mu demek istedin? '),
        ...kontrol.oneriler.map(o => h('button', { type: 'button', class: 'oneri', onclick: () => {
          en.value = o; uyari.replaceChildren(); onaylanan = null; tr.focus();
        } }, o))) : null,
      h('div', { class: 'kucuk soluk', style: 'margin-top:8px' }, t('Doğru olduğundan eminsen tekrar "Ekle"ye bas.'))));
  } },
    h('h3', {}, t('Yeni kelime ekle')),
    h('label', {}, t('İngilizcesi')), en, uyari, h('label', {}, t('Türkçesi')), tr, h('label', {}, t('Örnek cümle')), ornek,
    h('div', { class: 'btnler' }, ekleDugme));
  const vade = S.kelimeler.filter(k => k.sonraki <= bugun()).length;
  ekrana(h('section', {},
    h('h1', {}, t('Kelimelerim')),
    h('p', { class: 'soluk' }, t('Öğrendiğin kelimeleri ekle; bildikçe daha seyrek, unuttukça daha sık sorulur.')),
    vade ? h('a', { class: 'btn tam', href: '#/kelime-tekrar', style: 'margin-bottom:14px' }, t('{0} kelimeyi tekrar et', [vade])) : null,
    desteKarti(),
    form,
    h('div', { class: 'kart' }, h('h3', {}, t('Tüm kelimeler ({0})', [S.kelimeler.length])),
      S.kelimeler.length ? h('ul', { class: 'liste' }, S.kelimeler.map(k => {
        const li = h('li', {},
          h('span', {}, h('b', {}, k.en), ' — ', k.tr),
          sesVar ? h('button', { class: 'ses-kucuk', type: 'button', 'aria-label': t('{0} sesli oku', [k.en]), onclick: () => seslendir(k.en) }, '🔊') : null,
          h('button', { class: 'ses-kucuk', type: 'button', 'aria-label': t('{0} düzenle', [k.en]), title: t('Düzenle'), onclick: () => kelimeDuzenle(k, li) }, '✎'),
          h('span', { class: 'rozet' + (k.kutu <= 1 ? ' kirmizi' : k.kutu >= 4 ? '' : ' sari') }, t('kutu {0}', [k.kutu])));
        return li;
      }))
        : h('p', { class: 'bos' }, t('Henüz kelime yok.')))));
}

// Kelimeyi hemen cihazda değiştirir, Supabase'e kuyrukla gönderir (gönderilmemiş kelimede istemci_id ile)
function kelimeGuncelle(k, degisen) {
  Object.assign(k, degisen);
  return yaz({ tip: 'kelime-duzenle', id: k.id, istemci_id: k.istemci_id, profil: S.profil.id, degisen });
}

// Listedeki satırı düzenleme formuna çevirir: İngilizcesi, anlamları (virgülle), örnek cümle; silme de burada
function kelimeDuzenle(k, li) {
  const en = h('input', { type: 'text', value: k.en, maxlength: 200, required: true, autocapitalize: 'off', 'aria-label': t('İngilizcesi') });
  const tr = h('input', { type: 'text', value: k.tr, maxlength: 200, required: true, 'aria-label': t('Türkçesi') });
  const ornek = h('input', { type: 'text', value: k.ornek || '', maxlength: 300, placeholder: t('İstersen örnek cümle'), 'aria-label': t('Örnek cümle') });
  const mesaj = h('p', { class: 'hata kucuk', role: 'alert' });
  const form = h('form', { class: 'kelime-duzen', onsubmit: e => {
    e.preventDefault();
    const yeniEn = en.value.trim().replace(/\s+/g, ' '), yeniTr = tr.value.trim().replace(/\s+/g, ' ');
    if (!yeniEn || !yeniTr) return (mesaj.textContent = t('İngilizcesi ve Türkçesi boş olamaz.'));
    if (yeniEn.toLowerCase() !== k.en.trim().toLowerCase() && ekliKelimeler().has(yeniEn.toLowerCase()))
      return (mesaj.textContent = t('"{0}" zaten kelimelerinde var.', [yeniEn]));
    const degisen = { en: yeniEn, tr: yeniTr, ornek: ornek.value.trim() || null };
    if (degisen.en === k.en && degisen.tr === k.tr && degisen.ornek === (k.ornek || null)) return sayfaKelimeler();
    kelimeGuncelle(k, degisen);
    toast(t('Kelime güncellendi')); sayfaKelimeler();
  } },
    h('label', {}, t('İngilizcesi')), en,
    h('label', {}, t('Türkçesi')), tr,
    h('p', { class: 'soluk kucuk', style: 'margin:4px 0 0' }, t('Birden çok anlamı varsa virgülle ayır: özlemek, kaçırmak')),
    h('label', {}, t('Örnek cümle')), ornek, mesaj,
    h('div', { class: 'btnler' },
      h('button', { class: 'btn', type: 'submit' }, t('Kaydet')),
      h('button', { class: 'btn ikincil', type: 'button', onclick: () => sayfaKelimeler() }, t('Vazgeç')),
      h('button', { class: 'btn tehlike', type: 'button', onclick: () => {
        if (!confirm(t('"{0}" kelimelerinden silinsin mi? Bu kelimenin tekrar geçmişi de silinir.', [k.en]))) return;
        S.kelimeler = S.kelimeler.filter(x => x !== k);
        yaz({ tip: 'kelime-sil', id: k.id, istemci_id: k.istemci_id, profil: S.profil.id });
        toast(t('Kelime silindi')); sayfaKelimeler();
      } }, t('Sil'))));
  li.replaceChildren(form); li.classList.add('duzenleniyor'); en.focus();
}

// ---------- hazır desteler ----------
// Yazım kontrolü: kelimeye ücretsiz sözlükte (dictionaryapi.dev) ve Datamuse'un kelime sıklığı listesinde bakar.
// İkisinden biri tanıyorsa doğru sayılır (dictionaryapi tek başına "look" gibi kelimeleri bilmiyor). Yoksa Datamuse'tan öneri alır.
// Sonuç: { bulundu: true | false | null, oneriler }. null = kontrol edilemedi (internet yok, servis cevap vermedi).
// Yalnız harflerden oluşan kelime ve kısa öbekler kontrol edilir; öbekte her kelimeye ayrı bakılır.
// Harf farkı; yan yana iki harfin yer değiştirmesi (recieve → receive) tek fark sayılır
function yerDegistirmeliFark(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    const m = a[i - 1] === b[j - 1] ? 0 : 1;
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + m);
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}

async function yazimKontrol(metin) {
  const kelimeler = metin.toLowerCase().split(' ');
  if (!navigator.onLine || kelimeler.length > 4 || !kelimeler.every(k => /^[a-z]+(['-][a-z]+)*$/.test(k))) return { bulundu: null, oneriler: [] };
  const getir = async url => {
    const kontrol = new AbortController(); const sure = setTimeout(() => kontrol.abort(), 5000);
    try { return await fetch(url, { signal: kontrol.signal }); } finally { clearTimeout(sure); }
  };
  try {
    for (const k of kelimeler) {
      if (k.length <= 2) continue; // a, to, of, up gibi kısa parçalar
      const [y, dm] = await Promise.all([
        getir(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(k)}`),
        getir(`https://api.datamuse.com/words?max=1&md=f&sp=${encodeURIComponent(k)}`).then(r => r.json()).catch(() => null)]);
      const sik = dm?.[0]?.word === k ? parseFloat((dm[0].tags || []).find(t => t.startsWith('f:'))?.slice(2) || 0) : 0;
      if (y.ok || sik >= 1) continue;
      if (y.status === 404) {
        let oneriler = [];
        try {
          // Yazılışı (sp) ve okunuşu (sl) benzeyen yaygın kelimeler; en az harf farkı olan öne
          const listeler = await Promise.all(['sp', 'sl'].map(p =>
            getir(`https://api.datamuse.com/words?max=10&md=f&${p}=${encodeURIComponent(k)}`).then(r => r.json())));
          const aday = new Map();
          for (const x of listeler.flat()) {
            const siklik = parseFloat((x.tags || []).find(t => t.startsWith('f:'))?.slice(2) || 0);
            if (x.word === k || !/^[a-z]+$/.test(x.word) || siklik < 1) continue;
            aday.set(x.word, { fark: yerDegistirmeliFark(k, x.word), siklik });
          }
          oneriler = [...aday].filter(([, a]) => a.fark <= Math.max(2, Math.floor(k.length / 3)))
            .sort((a, b) => a[1].fark - b[1].fark || b[1].siklik - a[1].siklik).slice(0, 3).map(([w]) => w)
            .map(w => kelimeler.length > 1 ? kelimeler.map(x => x === k ? w : x).join(' ') : w);
        } catch { /* öneri alınamazsa boş kalır */ }
        return { bulundu: false, oneriler };
      }
      if (!y.ok) return { bulundu: null, oneriler: [] };
    }
    return { bulundu: true, oneriler: [] };
  } catch { return { bulundu: null, oneriler: [] }; }
}

const ekliKelimeler = () => new Set(S.kelimeler.map(k => k.en.trim().toLowerCase()));
// Destelerde farklı anlamlarla geçen kelimelerde (miss: kaçırmak / özlemek) anlam da karşılaştırılır,
// böylece kelime ikinci desteden ayrı anlamıyla eklenebilir; ötekilerde (anlamı sonradan düzenlenmiş olsa da) kelime yeter.
const CIFT_ANLAMLI = (() => {
  const anlam = new Map();
  for (const d of [...DESTELER, ...MESLEKI_DESTELER]) for (const [en, tr] of d.kelimeler) {
    const k = en.trim().toLowerCase(); (anlam.get(k) || anlam.set(k, new Set()).get(k)).add(String(tr).trim().toLocaleLowerCase('tr'));
  }
  // Anlamlardan ikisinin ortak kelimesi yoksa gerçekten ayrı anlamdır; "uyumak / uyku; uyumak" değildir
  const sozcuk = t => new Set(t.split(/[\s,;/()….'-]+/).filter(Boolean));
  const ayri = t => [...t].some((x, i) => [...t].slice(i + 1).some(y => { const a = sozcuk(x); return ![...sozcuk(y)].some(w => a.has(w)); }));
  // YDS desteleri dinamik yüklenir; diğer destelerle gerçekten ayrı anlam taşıyan çiftler elle eklenir
  const ydsAyri = ['make up', 'measure', 'switch']; // ötekilerde (apply, withdraw...) YDS anlamı diğer destedekini de içerir, ayrı sayılmaz
  return new Set([...[...anlam].filter(([, t]) => t.size > 1 && ayri(t)).map(([k]) => k), ...ydsAyri]);
})();
const ciftAnahtar = (en, tr) => {
  const k = String(en).trim().toLowerCase();
  return CIFT_ANLAMLI.has(k) ? `${k}|${String(tr || '').trim().toLocaleLowerCase('tr')}` : k;
};
const ekliCiftler = () => new Set(S.kelimeler.map(k => ciftAnahtar(k.en, k.tr)));
function desteKarti() {
  const ekli = ekliCiftler(); const sev = sevSira(S.profil.seviye);
  const sirali = [...DESTELER].sort((x, y) => Math.abs(sevSira(x.sev) - sev) - Math.abs(sevSira(y.sev) - sev));
  return h('div', { class: 'kart' }, h('h3', {}, t('Hazır desteler')),
    h('p', { class: 'soluk kucuk' }, t('Konulara göre seçilmiş kelimeler. Bir desteyi aç, istediklerini kelimelerine ekle.')),
    h('ul', { class: 'liste' }, sirali.map(d => {
      const n = d.kelimeler.filter(k => ekli.has(ciftAnahtar(k[0], k[1]))).length;
      return satirCubuk(`${d.sev} · ${d.ad}`, n / d.kelimeler.length, `${n}/${d.kelimeler.length}`, `#/deste/${d.id}`);
    })));
}

async function kelimeleriEkle(liste) {
  const ekli = ekliCiftler();
  const yeni = liste.filter(k => !ekli.has(ciftAnahtar(k[0], k[1])));
  if (!yeni.length) return 0;
  kelimeEkleYerel(yeni);
  return yeni.length;
}

// Kelimeyi hemen listeye koyar, Supabase'e kuyrukla gönderir. liste: [[en, tr, ornek], …]
// Bir güne en çok GUNLUK_YENI_KELIME kelime 1. kutuda vadeye girer: "Hepsini ekle" denince
// yüzlerce kelime aynı gün düşmesin, fazlası sonraki günlere yayılır.
const GUNLUK_YENI_KELIME = 5;
function yeniKelimeGunleri(adet) {
  const dolu = {};
  for (const k of S.kelimeler) if ((k.kutu || 1) === 1 && k.sonraki >= bugun()) dolu[k.sonraki] = (dolu[k.sonraki] || 0) + 1;
  const gunler = [];
  for (let g = 0; gunler.length < adet; g++) {
    const t = gunEkle(g);
    let bos = GUNLUK_YENI_KELIME - (dolu[t] || 0);
    while (bos-- > 0 && gunler.length < adet) gunler.push(t);
  }
  return gunler;
}
function kelimeEkleYerel(liste) {
  const gunler = yeniKelimeGunleri(liste.length);
  const satirlar = liste.map(([en, tr, ornek], n) => ({ istemci_id: yeniKimlik(), profil: S.profil.id, en, tr, ornek: ornek || null, kutu: 1, sonraki: gunler[n] }));
  S.kelimeler.unshift(...satirlar.map(s => ({ ...s, olusturma: new Date().toISOString() })));
  return yaz({ tip: 'kelime', satirlar });
}

function sayfaDeste(id) {
  const d = DESTE[id];
  if (!d) { location.hash = '#/kelimeler'; return; }
  // İlk birkaç kelimenin sesi arka planda önceden iner; ötekiler 🔊'ye basılınca iner (30 isteği birden atmayalım)
  if (sesVar) d.kelimeler.slice(0, 5).forEach(k => hazirSes(k[0]));
  const ekli = ekliCiftler();
  const kalan = d.kelimeler.filter(k => !ekli.has(ciftAnahtar(k[0], k[1])));
  const ekle = async (liste, dugme) => {
    if (dugme) dugme.disabled = true;
    const n = await kelimeleriEkle(liste);
    if (n) toast(n > GUNLUK_YENI_KELIME ? t('{0} kelime eklendi. Her gün en çok {1} tanesi tekrarına girecek.', [n, GUNLUK_YENI_KELIME]) : t('{0} kelime eklendi.', [n]));
    sayfaDeste(id);
  };
  ekrana(h('section', {},
    d.yds ? h('a', { href: '#/yds/kelime', class: 'kucuk' }, t('← YDS kelimeleri')) : d.mesleki ? h('a', { href: '#/mesleki', class: 'kucuk' }, t('← Mesleki dil')) : h('a', { href: '#/kelimeler', class: 'kucuk' }, t('← Kelimelerim')),
    h('h1', { style: 'margin-top:10px' }, d.ad),
    h('span', { class: 'rozet' }, d.sev), ' ', h('span', { class: 'soluk kucuk' }, t('{0}/{1} kelime eklendi', [d.kelimeler.length - kalan.length, d.kelimeler.length])),
    kalan.length ? h('div', { class: 'btnler', style: 'margin:14px 0' },
      h('button', { class: 'btn', style: 'flex:1', onclick: e => ekle(kalan.slice(0, GUNLUK_YENI_KELIME), e.target) }, kalan.length > GUNLUK_YENI_KELIME ? t('{0} yeni kelime ekle', [GUNLUK_YENI_KELIME]) : t('Kalan {0} kelimeyi ekle', [kalan.length])),
      kalan.length > 10 ? h('button', { class: 'btn ikincil', style: 'flex:1', onclick: e => ekle(kalan, e.target) }, t('Hepsini ekle ({0})', [kalan.length])) : null)
      : h('p', { class: 'kural-kutu', style: 'margin:14px 0' }, t('Bu destenin tüm kelimeleri kelimelerinde. Tekrar zamanı gelince karşına çıkacaklar.')),
    h('p', { class: 'soluk kucuk' }, t('İpucu: Günde {0} yeni kelime idealdir. Eklediklerin "Kelime tekrarı"nda sorulur.', [GUNLUK_YENI_KELIME])),
    h('div', { class: 'kart' }, h('ul', { class: 'liste deste-liste' }, d.kelimeler.map(k => {
      const var_ = ekli.has(ciftAnahtar(k[0], k[1]));
      return h('li', {},
        h('span', {}, h('b', {}, k[0]), ' — ', k[1], h('div', { class: 'kucuk soluk' }, k[2]), d.yds && k[3] ? h('div', { class: 'kucuk soluk' }, t('Sınavlarda {0} kez çıktı', [k[3]])) : null),
        sesVar ? h('button', { class: 'ses-kucuk', type: 'button', 'aria-label': t('{0} sesli oku', [k[0]]), onclick: () => seslendir(k[0]) }, '🔊') : null,
        var_ ? h('span', { class: 'rozet' }, '✓') : h('button', { class: 'ekle-kucuk', type: 'button', 'aria-label': t('{0} ekle', [k[0]]), onclick: e => ekle([k], e.target) }, '+'));
    })))));
}

// ---------- kelime tekrarı (yazmalı, 2026-12-14 hakem raporu #1) ----------
// Kelime örnek cümlede boşluk olarak sorulur; cümlede çekimli geçiyorsa (eggs, caught, got on) o biçim yazılır.
// Cümlede bulunamazsa (araya kelime giren ifadeler: "pick you up") Türkçesinden İngilizcesi yazılır.
const DUZENSIZ_FIIL = {
  be: 'am is are was were been being', have: 'has had having', do: 'does did done doing', go: 'goes went gone going',
  get: 'gets got gotten getting', catch: 'caught', leave: 'left', spend: 'spent', make: 'made', take: 'took taken',
  come: 'came', see: 'saw seen', buy: 'bought', bring: 'brought', think: 'thought', teach: 'taught', find: 'found',
  give: 'gave given', keep: 'kept', feel: 'felt', meet: 'met', pay: 'paid', say: 'said', sell: 'sold', tell: 'told',
  send: 'sent', lose: 'lost', win: 'won', break: 'broke broken', choose: 'chose chosen', drive: 'drove driven',
  eat: 'ate eaten', fall: 'fell fallen', forget: 'forgot forgotten', grow: 'grew grown', know: 'knew known',
  ride: 'rode ridden', run: 'ran', sing: 'sang sung', sit: 'sat', sleep: 'slept', speak: 'spoke spoken', stand: 'stood',
  swim: 'swam swum', wear: 'wore worn', write: 'wrote written', begin: 'began begun', build: 'built', hold: 'held',
  lend: 'lent', mean: 'meant', understand: 'understood', misunderstand: 'misunderstood', throw: 'threw thrown',
  fly: 'flew flown', draw: 'drew drawn', steal: 'stole stolen', hide: 'hid hidden', shake: 'shook shaken',
  wake: 'woke woken', rise: 'rose risen', feed: 'fed', fight: 'fought', lead: 'led', shoot: 'shot', deal: 'dealt',
  withdraw: 'withdrew withdrawn', hang: 'hung', light: 'lit', bear: 'bore borne', forgive: 'forgave forgiven',
};
function kelimeBicimleri(w) {
  const v = w.toLowerCase(); const kok = v.endsWith('e') ? v.slice(0, -1) : v;
  const f = new Set([v, v + 's', v + 'es', v + 'd', v + 'ed', kok + 'ed', v + 'ing', kok + 'ing']);
  if (/[^aeiou]y$/.test(v)) { f.add(v.slice(0, -1) + 'ies'); f.add(v.slice(0, -1) + 'ied'); }
  if (/[^aeiou][aeiou][bdgklmnprt]$/.test(v)) { f.add(v + v.slice(-1) + 'ed'); f.add(v + v.slice(-1) + 'ing'); }
  if (/(f|fe)$/.test(v)) f.add(v.replace(/fe?$/, 'ves'));
  for (const x of (DUZENSIZ_FIIL[v] || '').split(' ')) if (x) f.add(x);
  return [...f];
}
const reKacis = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Örnek cümlede kelimenin geçtiği biçim ve yeri: { bas, son, bicim } ya da null
function cumledeKelime(en, cumle) {
  if (!en || !cumle) return null;
  const k = en.trim().split(/\s+/);
  const ilk = kelimeBicimleri(k[0]).map(reKacis).join('|');
  const orta = k.slice(1, -1).map(reKacis);
  const son = k.length > 1 ? kelimeBicimleri(k[k.length - 1]).map(reKacis).join('|') : null;
  const desen = '(' + ilk + ')' + orta.map(x => '\\s+' + x).join('') + (son ? '\\s+(?:' + son + ')' : '');
  const m = new RegExp('(^|[^A-Za-z\'’-])(' + desen + ')(?=[^A-Za-z\'’-]|$)', 'i').exec(cumle);
  return m ? { bas: m.index + m[1].length, son: m.index + m[1].length + m[2].length, bicim: m[2] } : null;
}

// enCok: bir turdaki en çok kelime; sonra: günlük akışta sıradaki adım ({ ad, git }); ust: üst çubuktaki ek yazı
function kelimeTekrar({ enCok = 20, sonra = null, ust = '' } = {}) {
  const liste = vadeSirala(S.kelimeler.filter(k => k.sonraki <= bugun())).slice(0, enCok);
  let i = 0, bildi = 0;
  function goster() {
    if (i >= liste.length) {
      return ekrana(h('div', { class: 'kart ortala' }, h('h1', {}, t('Kelime tekrarı bitti')),
        h('div', { class: 'seviye-buyuk' }, `${bildi}/${liste.length}`),
        h('div', { class: 'btnler' }, sonra ? h('button', { class: 'btn tam', onclick: () => sonra.git() }, t('Devam: {0}', [sonra.ad])) : null,
          h('a', { class: 'btn ' + (sonra ? 'hayalet ' : '') + 'tam', href: '#/' }, sonra ? t('Ana sayfaya dön') : t('Ana sayfa')))));
    }
    const k = liste[i];
    const yer = cumledeKelime(k.en, k.ornek);
    const beklenen = yer ? yer.bicim : k.en.trim();
    // Cümledeki biçim kelimenin kendisinden farklıysa (caught ↔ catch) kök ipucu olarak verilir
    const kokIpucu = yer && normal(yer.bicim) !== normal(k.en) ? k.en : null;
    let ipucu = 0, bitti = false;
    const girdi = h('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: t('İngilizcesini yaz'), 'aria-label': t('Cevap') });
    const ip = ipucuAlani(beklenen, n => { ipucu = n; });
    const kontrol = h('button', { class: 'btn', type: 'submit', style: 'flex:1' }, t('Kontrol et'));
    const bilmiyorum = h('button', { class: 'btn ikincil', type: 'button', onclick: () => sonuclandir(false, '') }, t('Bilmiyorum'));
    const geri = h('div', { 'aria-live': 'polite' });
    const devam = h('button', { class: 'btn tam', hidden: true, onclick: () => { i++; goster(); } }, t('Devam'));
    function sonuclandir(dogru, verilen, yakin) {
      if (bitti) return; bitti = true;
      girdi.disabled = true; kontrol.hidden = true; bilmiyorum.hidden = true; ip.dugme.hidden = true;
      if (dogru) bildi++;
      const { kutu, sonraki } = kelimeKutusu(k, dogru, { ipucu, bugunTarih: bugun(), gunEkleFn: gunEkle });
      Object.assign(k, { kutu, sonraki });
      yaz({ tip: 'kelime-tekrar', profil: S.profil.id, id: k.id, istemci_id: k.istemci_id, kutu, sonraki });
      // Kelime de cevap olarak kaydedilir (kaynak 'kelime', konu 'kelime'): günlük hedefe, seriye ve yarışa sayılır;
      // zayıf konu ve yıldız hesapları yalnız gramer konularına (KONULAR) baktığı için onlara karışmaz. soru_id en çok 40 karakter.
      cevapKaydet({ id: `kelime:${k.en}`.slice(0, 40), konu: 'kelime' }, dogru, verilen, 'kelime', { kutusuz: true });
      geri.replaceChildren(h('div', { class: 'geri-bildirim ' + (dogru ? 'dogru' : 'yanlis') },
        h('b', {}, dogru ? (yakin ? t('Neredeyse tam! Doğru yazımı: {0}', [beklenen]) : ipucu ? t('İpucuyla doğru!') : t('Doğru!'))
          : verilen ? t('Doğrusu: {0}', [beklenen]) : t('Cevap: {0}', [beklenen])),
        h('p', { class: 'ornek-cevap' }, k.en, ' ', h('span', { class: 'soluk kucuk' }, '— ' + k.tr)),
        k.ornek ? h('p', { class: 'soluk', style: 'margin:0' }, k.ornek) : null,
        sesVar ? h('div', { class: 'btnler', style: 'margin-top:8px' }, sesDugmesi(k.en), k.ornek ? sesDugmesi(k.ornek, t('🔊 Örnek cümle')) : null) : null));
      tepki(girdi, dogru);
      devam.hidden = false; devam.focus();
      seslendir(k.en, 0.92, true); // kendiliğinden çalan sesin yokluğu uyarı çıkarmaz; düğmeye basılırsa çıkar
    }
    const form = h('form', { onsubmit: e => {
      e.preventDefault(); if (bitti || !girdi.value.trim()) return;
      const s = kelimeSonucu(girdi.value, kokIpucu ? [beklenen] : [beklenen, k.en], bilinenKelimeler());
      sonuclandir(s.dogru, girdi.value, s.yakin);
    } }, girdi, ip.yazi, h('div', { class: 'btnler' }, bilmiyorum, kontrol, ip.dugme));
    const soru = yer
      ? h('div', {},
          h('p', { class: 'soluk kucuk' }, t('Boşluğa gelen kelimeyi yaz:')),
          h('p', { class: 'soru-metin' },
            k.ornek.slice(0, yer.bas), h('span', { class: 'bosluk' }, '\u00a0'), k.ornek.slice(yer.son)),
          h('p', { class: 'kucuk', style: 'margin:0' }, h('b', {}, k.tr), kokIpucu ? h('span', { class: 'soluk' }, t(' · kelime: {0}', [kokIpucu])) : null))
      : h('div', {}, h('p', { class: 'soluk kucuk' }, t('İngilizcesi ne?')), h('div', { class: 'buyuk' }, k.tr));
    ekrana(h('section', {},
      h('div', { class: 'soru-ust' }, h('span', {}, t('Kelime tekrarı')), h('span', { class: 'soru-ust-sag' }, h('span', {}, `${i + 1} / ${liste.length}`), kapatDugmesi(() => { i = liste.length; goster(); }))),
      h('div', { class: 'ilerleme-cubuk' }, h('i', { style: `width:${(i / liste.length) * 100}%` })),
      h('div', { class: 'kart kelime-kart' }, soru),
      form, h('div', { class: 'cevap-alt' }, geri, h('div', { class: 'btnler' }, devam))));
    setTimeout(() => girdi.focus(), 150);
  }
  if (!liste.length) return ekrana(h('p', { class: 'bos' }, t('Şu an tekrar edilecek kelime yok.')), h('a', { class: 'btn tam', href: '#/kelimeler' }, t('Kelimelere dön')));
  goster();
}

// ---------- dinle ve yaz ----------
// Soru havuzundaki cümleler doğru cevabıyla tamamlanıp okunur; kişi duyduğunu yazar.
function dinlemeHavuzu({ onEk = 'dn_', kaynak = 'dinle', konu = 'dinleme', enUzun = 80 } = {}) {
  const sev = sevSira(S.profil.seviye);
  const dogruYazilan = new Set([...S.cevaplar.filter(c => c.kaynak === kaynak && c.dogru).map(c => c.soru_id),
    ...Object.entries(S.eski?.sorular || {}).filter(([, v]) => v[1].includes(kaynak)).map(([id]) => id)]);
  const gorulen = new Set();
  const aday = [];
  for (const q of TUM_SORULAR) { // görev soruları dinlemeye girmez (sesleri ayrı ele alınacak)
    const fark = sevSira(konuSev(q)) - sev;
    if (fark > 1 || fark < -2) continue;
    const c = tamCumle(q);
    if (!c || !/^[A-Za-z0-9 ,.'’?!"-]+$/.test(c) || c.length < 18 || c.length > enUzun || c.split(' ').length < 4 || c.includes('___') || gorulen.has(c)) continue;
    gorulen.add(c);
    const id = onEk + q.id;
    aday.push({ id, konu, cumle: c, oncelik: (dogruYazilan.has(id) ? 0 : 2) + (fark === 0 ? 1 : 0) + Math.random() * 1.5 });
  }
  // Kişinin eklediği kelimelerin örnek cümleleri havuza girmez: Kokoro sesleri yok (2026-12-14).
  return aday.sort((x, y) => y.oncelik - x.oncelik).slice(0, 10);
}

function sayfaDinle() {
  if (!sesVar) return ekrana(h('div', { class: 'kart' }, h('h2', {}, t('Bu tarayıcı sesli okumayı desteklemiyor')),
    h('p', {}, t('Telefonda Chrome ya da Safari ile açmayı dene.')), h('a', { class: 'btn', href: '#/' }, t('Ana sayfa'))));
  const liste = dinlemeHavuzu();
  let i = 0, dogruSay = 0, cevaplanan = 0;
  function goster() {
    if (i >= liste.length) return ekrana(h('div', { class: 'kart ortala' }, h('h1', {}, t('Dinleme bitti')),
      h('div', { class: 'seviye-buyuk' }, `${dogruSay}/${cevaplanan}`),
      h('p', { class: 'soluk' }, t('Yanlış yazdığın cümleler sonraki dinlemelerde yine karşına çıkar.')),
      h('div', { class: 'btnler' }, h('a', { class: 'btn ikincil', href: '#/', style: 'flex:1' }, t('Ana sayfa')),
        h('button', { class: 'btn', style: 'flex:1', onclick: sayfaDinle }, t('Yeni 10 cümle')))));
    const d = liste[i]; let ipucu = 0, bitti = false, otomatikSes = 0;
    const girdi = h('textarea', { rows: 2, autocomplete: 'off', autocapitalize: 'sentences', spellcheck: 'false', placeholder: t('Duyduğunu yaz'), 'aria-label': t('Duyduğun cümle') });
    // Ses inmeden cevap gönderilemez; "Atla" hep açık
    let sesTamam = false;
    const kontrol = h('button', { class: 'btn', type: 'submit', style: 'flex:1', disabled: true }, t('Kontrol et'));
    const sesNotu = h('p', { class: 'soluk kucuk', role: 'status' }, t('Ses yükleniyor…'));
    const sesHazirla = () => hazirSes(d.cumle).then(url => {
      sesTamam = !!url; kontrol.disabled = !sesTamam; sesNotu.hidden = sesTamam;
      if (!url) sesNotu.textContent = t('Ses inemedi. Tekrar dinlemeyi dene ya da cümleyi atla.');
    });
    const cal = hiz => { seslendir(d.cumle, hiz); if (!sesTamam) sesHazirla(); };
    const ip = ipucuAlani(d.cumle, n => { ipucu = n; });
    const atla = h('button', { class: 'btn ikincil', type: 'button', onclick: () => { if (bitti) return; bitti = true; clearTimeout(otomatikSes); oynatici.pause(); i++; goster(); } }, t('Atla'));
    const geri = h('div', { 'aria-live': 'polite' });
    const devam = h('button', { class: 'btn tam', hidden: true, onclick: () => { i++; goster(); } }, t('Devam'));
    const form = h('form', { onsubmit: e => {
      e.preventDefault(); if (bitti || !sesTamam || !girdi.value.trim()) return; bitti = true;
      girdi.disabled = true; kontrol.hidden = true; ip.dugme.hidden = true; atla.hidden = true;
      // Görev testindeki dikte kuralı: "She" yerine "He" yazım hatası sayılmaz
      const { dogru, yazim: yakin } = dikteSonucu({ a: [d.cumle] }, girdi.value, bilinenKelimeler());
      const tam = dogru && !yakin;
      cevaplanan++; if (dogru) dogruSay++;
      cevapKaydet({ id: d.id, konu: d.konu }, dogru, girdi.value, 'dinle', { kutusuz: true, ipucu });
      // Eksik ya da yanlış yazılan kelimeleri işaretle
      const yazilan = new Set(ceviriNormal(girdi.value).split(' '));
      const isaretli = d.cumle.split(' ').map(w => {
        const n = ceviriNormal(w);
        return h('span', { class: !tam && n && !yazilan.has(n) && !n.split(' ').every(x => yazilan.has(x)) ? 'kacan' : '' }, w + ' ');
      });
      geri.replaceChildren(h('div', { class: 'geri-bildirim ' + (dogru ? 'dogru' : 'yanlis') },
        h('b', {}, tam ? (ipucu ? t('İpucuyla doğru!') : t('Doğru!')) : yakin ? t('Neredeyse tam! Küçük bir yazım farkı var.') : t('Cümle şuydu:')),
        h('p', { class: 'dikte' }, isaretli),
        !tam ? h('p', { class: 'kucuk soluk', style: 'margin:0' }, t('Kırmızı kelimeler senin yazdığında yok ya da farklı.')) : null));
      tepki(girdi, dogru);
      devam.hidden = false; devam.focus();
    } }, girdi, ip.yazi, sesNotu, h('div', { class: 'btnler' }, kontrol, ip.dugme, atla));
    ekrana(h('section', {},
      h('div', { class: 'soru-ust' }, h('span', {}, t('Dinle ve yaz')), h('span', { class: 'soru-ust-sag' }, h('span', {}, `${i + 1} / ${liste.length}`), kapatDugmesi(() => { clearTimeout(otomatikSes); oynatici.pause(); i = liste.length; goster(); }))),
      h('div', { class: 'ilerleme-cubuk' }, h('i', { style: `width:${(i / liste.length) * 100}%` })),
      h('div', { class: 'kart ortala dinle-kart' },
        h('button', { class: 'dinle-buyuk', type: 'button', 'aria-label': t('Cümleyi dinle'), onclick: () => cal() }, '🔊'),
        h('div', { class: 'btnler', style: 'justify-content:center;margin-top:8px' },
          h('button', { class: 'btn ikincil', type: 'button', onclick: () => cal(0.6) }, t('🐢 Yavaş dinle')))),
      form, h('div', { class: 'cevap-alt' }, geri, h('div', { class: 'btnler' }, devam))));
    sesHazirla();
    otomatikSes = setTimeout(() => { seslendir(d.cumle); girdi.focus(); }, 250);
  }
  if (!liste.length) return ekrana(h('p', { class: 'bos' }, t('Şu an dinlenecek cümle yok.')));
  goster();
}

// ---------- konuşma ----------
const TanimaSinifi = window.SpeechRecognition || window.webkitSpeechRecognition;
// Hedef cümlenin kelimelerinden kaçı doğru sırayla söylenmiş? (kısaltmalar açılarak)
// "p.m." → "pm" gibi noktalı kısaltmaları birleştirir
const noktaBirlestir = s => String(s).replace(/\b((?:[a-z]\.){2,})/gi, m => m.replace(/\./g, ''));
// Hedef kelimeler ile duyulan kelimeler arasında en uzun ortak sıra (LCS) bulunur; araya giren
// fazla kelimeler ceza almaz ama yeri değişen kelime eksik sayılır (ters sıralı cümle düşük puan alır).
function konusmaPuani(hedef, duyulan) {
  const duy = ceviriNormal(noktaBirlestir(duyulan)).split(' ').filter(Boolean);
  const kelimeler = hedef.split(' ').map(w => {
    const parcalar = ceviriNormal(noktaBirlestir(w)).split(' ').filter(Boolean);
    // "it's" hem "it is" hem "its" olarak duyulabilir
    const yapisik = w.toLowerCase().replace(/[^a-z0-9]/g, '');
    const secenek = parcalar.length ? [parcalar] : [];
    if (yapisik && parcalar.join('') !== yapisik) secenek.push([yapisik]);
    return { w, secenek, tamam: !parcalar.length };
  });
  const K = kelimeler.length, D = duy.length;
  const uyar = (k, j) => kelimeler[k].secenek.filter(s => s.length <= j && s.every((t, x) => duy[j - s.length + x] === t)).map(s => s.length);
  // e[k][j]: ilk k hedef kelimeyle ilk j duyulan kelime arasında en çok sırayla eşleşen kelime
  const e = Array.from({ length: K + 1 }, () => new Array(D + 1).fill(0));
  for (let k = 1; k <= K; k++) for (let j = 1; j <= D; j++) {
    let en = Math.max(e[k - 1][j], e[k][j - 1]);
    for (const n of uyar(k - 1, j)) en = Math.max(en, e[k - 1][j - n] + 1);
    e[k][j] = en;
  }
  for (let k = K, j = D; k > 0 && j > 0;) {
    const n = uyar(k - 1, j).find(n => e[k][j] === e[k - 1][j - n] + 1);
    if (n !== undefined) { kelimeler[k - 1].tamam = true; k--; j -= n; }
    else if (e[k][j] === e[k - 1][j]) k--; else j--;
  }
  const sayilan = kelimeler.filter(k => k.secenek.length);
  return { kelimeler, oran: sayilan.length ? sayilan.filter(k => k.tamam).length / sayilan.length : 0 };
}

function sayfaKonus() {
  if (!TanimaSinifi) return ekrana(h('div', { class: 'kart' }, h('h2', {}, t('Bu tarayıcı konuşmayı tanımıyor')),
    h('p', {}, t('Telefonda Chrome (Android) ya da Safari (iPhone) ile aç. Bilgisayarda Chrome ya da Edge çalışır.')), h('a', { class: 'btn', href: '#/' }, t('Ana sayfa'))));
  const liste = dinlemeHavuzu({ onEk: 'ks_', kaynak: 'konus', konu: 'konusma', enUzun: 60 });
  let i = 0, dogruSay = 0, cevaplanan = 0;
  function goster() {
    if (i >= liste.length) return ekrana(h('div', { class: 'kart ortala' }, h('h1', {}, t('Konuşma bitti')),
      h('div', { class: 'seviye-buyuk' }, `${dogruSay}/${cevaplanan}`),
      h('p', { class: 'soluk' }, t('Kelimelerin en az %80\'ini doğru söylediğin cümleler doğru sayıldı.')),
      h('div', { class: 'btnler' }, h('a', { class: 'btn ikincil', href: '#/', style: 'flex:1' }, t('Ana sayfa')),
        h('button', { class: 'btn', style: 'flex:1', onclick: sayfaKonus }, t('Yeni 10 cümle')))));
    const d = liste[i]; let enIyi = null, dinliyor = false, tanima = null;
    const cumle = h('p', { class: 'konus-cumle' }, d.cumle);
    const durum = h('p', { class: 'soluk kucuk ortala', style: 'min-height:1.4em;margin:8px 0 0' }, t('Mikrofona dokun ve cümleyi sesli oku.'));
    const sonucAlani = h('div', { 'aria-live': 'polite' });
    const ileri = h('button', { class: 'btn tam', onclick: () => sonraki() }, t('Atla'));
    const mikrofon = h('button', { class: 'mikrofon', type: 'button', 'aria-label': t('Söyle'), onclick: () => dinle() }, '🎤');
    function goruntule(p, duyulan) {
      cumle.replaceChildren(...p.kelimeler.map(k => h('span', { class: k.tamam ? 'soylendi' : 'soylenmedi' }, k.w + ' ')));
      const yuzde = Math.round(p.oran * 100);
      sonucAlani.replaceChildren(h('div', { class: 'geri-bildirim ' + (p.oran >= 0.8 ? 'dogru' : 'yanlis') },
        h('b', {}, p.oran === 1 ? t('Mükemmel! 🎉') : p.oran >= 0.8 ? t('Çok iyi, %{0}', [yuzde]) : t('%{0} anlaşıldı, bir daha dene', [yuzde])),
        h('div', { class: 'kucuk' }, t('Duyduğum: "'), duyulan, '"'),
        p.oran < 1 ? h('div', { class: 'kucuk soluk', style: 'margin-top:4px' }, t('Kırmızı kelimeleri dinleyip tekrar söyle.')) : null));
    }
    function dinle() {
      if (dinliyor) { tanima?.stop(); return; }
      window.speechSynthesis?.cancel?.(); oynatici.pause();
      tanima = new TanimaSinifi();
      tanima.lang = 'en-US'; tanima.interimResults = false; tanima.maxAlternatives = 3;
      let durumYazildi = false;
      tanima.onresult = e => {
        durumYazildi = true;
        const alternatifler = [...e.results[0]].map(r => r.transcript);
        const enIyiBu = alternatifler.map(t => ({ t, p: konusmaPuani(d.cumle, t) })).sort((x, y) => y.p.oran - x.p.oran)[0];
        if (!enIyi || enIyiBu.p.oran > enIyi.p.oran) enIyi = enIyiBu;
        goruntule(enIyiBu.p, enIyiBu.t);
        durum.textContent = t('İstersen tekrar söyleyebilirsin.');
        ileri.textContent = t('Sonraki');
      };
      tanima.onerror = e => {
        durumYazildi = true;
        durum.textContent = e.error === 'not-allowed' || e.error === 'service-not-allowed' ? t('Mikrofon izni verilmedi. Tarayıcı ayarlarından izin ver.')
          : e.error === 'no-speech' ? t('Ses duyamadım, tekrar dene.') : e.error === 'network' ? t('Konuşma tanıma için internet gerekiyor.') : t('Bir sorun oldu, tekrar dene.');
      };
      tanima.onend = () => { dinliyor = false; mikrofon.classList.remove('dinliyor'); if (!durumYazildi) durum.textContent = enIyi ? t('İstersen tekrar söyleyebilirsin.') : t('Ses duyamadım, tekrar dene.'); };
      dinliyor = true; mikrofon.classList.add('dinliyor'); durum.textContent = t('Dinliyorum…');
      try { tanima.start(); } catch { dinliyor = false; durumYazildi = true; mikrofon.classList.remove('dinliyor'); durum.textContent = t('Mikrofon başlatılamadı, tekrar dene.'); }
    }
    function sonraki() {
      tanima?.abort?.();
      if (enIyi) {
        const dogru = enIyi.p.oran >= 0.8; cevaplanan++; if (dogru) dogruSay++;
        cevapKaydet({ id: d.id, konu: d.konu }, dogru, enIyi.t, 'konus', { kutusuz: true });
      }
      i++; goster();
    }
    ekrana(h('section', {},
      h('div', { class: 'soru-ust' }, h('span', {}, t('Konuşma')), h('span', { class: 'soru-ust-sag' }, h('span', {}, `${i + 1} / ${liste.length}`), kapatDugmesi(() => { tanima?.abort?.(); i = liste.length; goster(); }))),
      h('div', { class: 'ilerleme-cubuk' }, h('i', { style: `width:${(i / liste.length) * 100}%` })),
      h('div', { class: 'kart ortala' },
        h('p', { class: 'soluk kucuk' }, t('Bu cümleyi sesli söyle:')),
        cumle,
        sesVar ? h('div', { class: 'btnler', style: 'justify-content:center' }, sesDugmesi(d.cumle, t('🔊 Önce dinle')), sesDugmesi(d.cumle, t('🐢 Yavaş'), 0.6)) : null,
        h('div', { style: 'margin-top:18px' }, mikrofon), durum),
      h('div', { class: 'cevap-alt' }, sonucAlani, h('div', { class: 'btnler' }, ileri))));
  }
  if (!liste.length) return ekrana(h('p', { class: 'bos' }, t('Şu an söylenecek cümle yok.')));
  goster();
}

// ---------- okuma ----------
function sayfaOkumalar() {
  const { okunan } = gununOkumasi();
  ekrana(h('section', {},
    h('a', { href: '#/', class: 'kucuk' }, t('← Bugün')),
    h('h1', { style: 'margin-top:10px' }, t('Okuma metinleri')),
    h('p', { class: 'soluk' }, t('Renkli kalıplara dokununca anlamları çıkar. Her metnin sonunda anlama soruları var.')),
    ...SEVIYELER.filter(sev => OKUMALAR.some(o => o.sev === sev)).map(sev => h('div', { class: 'kart' },
      h('h2', {}, sev, ' ', sev === S.profil.seviye ? h('span', { class: 'rozet' }, t('senin seviyen')) : null),
      h('ul', { class: 'liste' }, OKUMALAR.filter(o => o.sev === sev).map(o => h('li', {},
        h('a', { href: `#/okuma/${o.id}` }, o.baslik), h('span', { class: 'kucuk ' + (okunan.has(o.id) ? '' : 'soluk') }, okunan.has(o.id) ? t('✓ okundu') : t('yeni')))))))));
}

function sayfaOkuma(id) {
  const o = OKUMA[id];
  if (!o) return sayfaOkumalar();
  const akista = akis?.okuma === id; // günlük akışın son adımı
  const balon = h('div', { class: 'kalip-balon', hidden: true });
  const cumleler = o.metin.replace(/[[\]]/g, '').match(/[^.!?]+[.!?]+/g) || [o.metin];
  function kalipAc(kalip, dugme) {
    document.querySelectorAll('.kalip.acik').forEach(x => x.classList.remove('acik'));
    dugme.classList.add('acik');
    const cumle = (cumleler.find(c => c.includes(kalip)) || '').trim();
    const ekli = S.kelimeler.some(k => k.en.toLowerCase() === kalip.toLowerCase());
    balon.hidden = false;
    balon.replaceChildren(h('b', {}, kalip), h('div', {}, o.kaliplar[kalip] || ''),
      h('div', { class: 'btnler', style: 'margin-top:8px' },
        sesDugmesi(kalip),
        h('button', { class: 'btn' + (ekli ? ' ikincil' : ''), type: 'button', disabled: ekli, onclick: async e => {
          e.target.disabled = true;
          kelimeEkleYerel([[kalip, o.kaliplar[kalip] || '', cumle]]);
          e.target.textContent = t('✓ Kelimelerinde'); toast(t('Kelimelerine eklendi'));
        } }, ekli ? t('✓ Kelimelerinde') : t('+ Kelimelerime ekle'))));
  }
  const paragraf = h('p', { class: 'okuma-metin' });
  o.metin.split(/(\[[^\]]+\])/).forEach(parca => {
    if (parca.startsWith('[')) {
      const kalip = parca.slice(1, -1);
      const d = h('button', { class: 'kalip', type: 'button', onclick: () => kalipAc(kalip, d) }, kalip);
      paragraf.append(d);
    } else paragraf.append(parca);
  });
  const duzMetin = o.metin.replace(/[[\]]/g, '');
  const cevaplar = new Array(o.sorular.length).fill(null);
  const sonucAlani = h('div', { 'aria-live': 'polite' });
  const sorular = o.sorular.map((s, n) => {
    const sira = karistir(s.c.map((_, k) => k));
    const aciklama = h('div', { 'aria-live': 'polite' });
    const dugmeler = sira.map(k => h('button', { class: 'sik', type: 'button', onclick: e => {
      if (cevaplar[n] !== null) return;
      cevaplar[n] = k;
      e.currentTarget.classList.add('secilen');
      dugmeler.forEach((d, j) => { d.disabled = true; if (sira[j] === s.a) d.classList.add('dogru'); });
      if (k !== s.a) dugmeler[sira.indexOf(k)].classList.add('yanlis');
      cevapKaydet({ id: `ok_${o.id}_${n + 1}`, konu: 'okuma' }, k === s.a, s.c[k], 'okuma', { kutusuz: true });
      if (s.ac) aciklama.replaceChildren(h('div', { class: 'geri-bildirim ' + (k === s.a ? 'dogru' : 'yanlis') }, s.ac));
      if (cevaplar.every(x => x !== null)) {
        const d = cevaplar.filter((x, j) => x === o.sorular[j].a).length;
        const sonraki = OKUMALAR[(OKUMALAR.indexOf(o) + 1) % OKUMALAR.length];
        sonucAlani.replaceChildren(akista ? h('div', { class: 'kart ortala' },
          h('h1', {}, t('Bugünün turu bitti')),
          h('h2', {}, d === o.sorular.length ? t('Hepsi doğru!') : t('{0} / {1} doğru', [d, o.sorular.length])),
          h('p', { class: 'soluk' }, t('Beğendiğin kalıpları kelimelerine eklemeyi unutma.')),
          h('div', { class: 'btnler' }, h('a', { class: 'btn tam', href: '#/', onclick: () => { akis = null; } }, t('Ana sayfaya dön')),
            h('a', { class: 'btn hayalet tam', href: `#/okuma/${sonraki.id}`, onclick: () => { akis = null; } }, t('Bir metin daha oku'))),
          turDuraklari().every(x => x.bitti) ? turOnerisi() : null) : h('div', { class: 'kart ortala' },
          h('h2', {}, d === o.sorular.length ? t('Hepsi doğru!') : t('{0} / {1} doğru', [d, o.sorular.length])),
          h('p', { class: 'soluk' }, t('Beğendiğin kalıpları kelimelerine eklemeyi unutma.')),
          h('div', { class: 'btnler' }, h('a', { class: 'btn ikincil', href: '#/okuma', style: 'flex:1' }, t('Tüm metinler')),
            h('a', { class: 'btn', href: `#/okuma/${sonraki.id}`, style: 'flex:1' }, t('Sonraki metin')))));
      }
    } }, s.c[k]));
    return h('div', { class: 'okuma-soru' }, h('p', { style: 'font-weight:600' }, `${n + 1}. ${s.s}`), h('div', { class: 'siklar' }, dugmeler), aciklama);
  });
  ekrana(h('section', {},
    h('a', { href: akista ? '#/' : '#/okuma', class: 'kucuk' }, akista ? t('← Bugün') : t('← Okuma metinleri')),
    h('h1', { style: 'margin-top:10px' }, o.baslik),
    h('span', { class: 'rozet' }, o.sev),
    h('div', { class: 'kart', style: 'margin-top:14px' },
      paragraf, balon,
      sesVar ? h('div', { class: 'btnler' }, sesDugmesi(duzMetin, t('🔊 Metni dinle')), sesDugmesi(duzMetin, t('🐢 Yavaş'), 0.7)) : null),
    h('div', { class: 'kart' }, h('h3', {}, t('Anlama soruları')), ...sorular),
    sonucAlani));
}

// İlerleme görünümü: hem kişinin kendi sayfası hem yönetici için
function ilerlemeGorunumu(V) {
  V = { ...V, cevaplar: V.cevaplar.filter(c => c.kaynak !== 'tekrar' && c.kaynak !== GOREV_SONUC && c.kaynak !== YDS_SONUC) };
  const ist = konuIstat(V.cevaplar, V.eski?.konular);
  const cozulen = V.cevaplar.length + (V.eski?.toplam || 0);
  const oran = cozulen ? Math.round((V.cevaplar.filter(c => c.dogru).length + (V.eski?.dogru || 0)) / cozulen * 100) : 0;
  const gunSay = gunSayilari(V.cevaplar, V.eski);
  const gunler = Array.from({ length: 28 }, (_, i) => gunEkle(i - 27)).map(g => {
    const n = gunSay[g] || 0;
    return h('span', { class: n >= 30 ? 'd3' : n >= 10 ? 'd2' : n > 0 ? 'd1' : '', title: t('{0}: {1} soru', [g, n]) });
  });
  const enCokYanlis = [...V.kutular.values()].filter(k => SORU[k.soru_id] && k.yanlis_sayisi > 0).sort((a, b) => b.yanlis_sayisi - a.yanlis_sayisi).slice(0, 5);
  return [
    h('div', { class: 'istatlar' },
      h('div', { class: 'istat' }, h('b', {}, V.profil?.seviye || '–'), h('span', {}, t('seviye'))),
      h('div', { class: 'istat' }, h('b', {}, cozulen), h('span', {}, t('çözülen soru'))),
      h('div', { class: 'istat' }, h('b', {}, yuzdeYaz(oran)), h('span', {}, t('doğru oranı')))),
    h('div', { class: 'istatlar' },
      h('div', { class: 'istat' }, h('b', {}, seri(V.cevaplar, V.eski)), h('span', {}, t('gün seri'))),
      h('div', { class: 'istat' }, h('b', {}, vadesiGelen(V.kutular).length), h('span', {}, t('bekleyen tekrar'))),
      h('div', { class: 'istat' }, h('b', {}, V.kelimeler.length), h('span', {}, t('kelime')))),
    h('div', { class: 'kart' }, h('h3', {}, t('Son 4 hafta')), h('div', { class: 'gunler' }, gunler)),
    h('div', { class: 'kart' }, h('h3', {}, t('Konulara göre (son 10 cevap)')),
      Object.keys(ist).length ? h('ul', { class: 'liste' }, Object.entries(ist).sort((a, b) => a[1].oran - b[1].oran)
        .map(([id, k]) => satirCubuk(konuEtiket(id), k.oran, yuzdeYaz(Math.round(k.oran * 100))))) : h('p', { class: 'bos' }, t('Henüz cevap yok.'))),
    enCokYanlis.length ? h('div', { class: 'kart' }, h('h3', {}, t('En çok zorlanılan sorular')),
      ...enCokYanlis.map(k => { const q = SORU[k.soru_id]; return h('div', { class: 'kural-kutu' },
        h('div', {}, q.s.replace('___', '…')), h('b', {}, t('Doğrusu: {0}', [dogruCevap(q)])),
        h('div', { class: 'kucuk soluk' }, t('{0} kez yanlış · kutu {1}', [k.yanlis_sayisi, k.kutu]))); })) : null,
  ];
}

// Profil sahibi kendi PIN'ini koyar ya da değiştirir (yönetici panelden yine görür)
function pinKarti() {
  const p = S.profil;
  // PIN'siz profile PIN'i yalnız yönetici koyar (sunucu da böyle denetler)
  if (!p.pinli && !yoneticiAcik()) {
    return h('div', { class: 'kart' }, h('h2', {}, '🔒 PIN'),
      h('p', { class: 'soluk kucuk' }, t('Profilinde PIN yok. Başkası girmesin ve yazıların yedeklensin istersen yöneticiden PIN iste.')));
  }
  const pinAlani = ad => h('input', { type: 'password', inputmode: 'numeric', pattern: '[0-9]*', maxlength: '4', autocomplete: 'off', 'aria-label': ad, placeholder: ad });
  const eski = p.pinli ? pinAlani(t('Şu anki PIN')) : null;
  const yeni = pinAlani(t('Yeni PIN')); const tekrar = pinAlani(t('Yeni PIN (tekrar)'));
  const mesaj = h('p', { class: 'kucuk', role: 'status' });
  const dugme = h('button', { class: 'btn', type: 'submit' }, p.pinli ? t('PIN\'i değiştir') : t('PIN koy'));
  const form = h('form', { class: 'pin-form', onsubmit: async e => {
    e.preventDefault(); mesaj.className = 'kucuk hata';
    if (!/^[0-9]{4}$/.test(yeni.value)) { mesaj.textContent = t('Yeni PIN 4 rakam olmalı.'); return; }
    if (yeni.value !== tekrar.value) { mesaj.textContent = t('İki yeni PIN aynı değil.'); return; }
    if (eski && !/^[0-9]{4}$/.test(eski.value)) { mesaj.textContent = t('Şu anki PIN\'ini gir.'); return; }
    dugme.disabled = true; mesaj.className = 'kucuk soluk'; mesaj.textContent = t('Kaydediliyor…');
    const { data, error } = await sb.rpc('ing_pin_degistir', { p_profil: p.id, p_eski: eski?.value || null, p_yeni: yeni.value });
    dugme.disabled = false; mesaj.className = 'kucuk hata';
    if (error) { mesaj.textContent = agHatasi(error) ? t('PIN değiştirmek için internet gerekli.') : error.message; return; }
    if (!data.tamam) {
      if (eski) eski.value = '';
      mesaj.textContent = data.kilit
        ? t('Çok fazla yanlış deneme. Kilit saat {0} olunca açılır.', [new Date(data.kilit).toLocaleTimeString(dilLocale(), { hour: '2-digit', minute: '2-digit' })])
        : t('Şu anki PIN yanlış. {0} deneme hakkın kaldı.', [data.kalan]);
      return;
    }
    anahtarYaz(p.id, data);
    const ilk = !p.pinli;
    p.pinli = true;
    const yerel = S.profiller?.find(x => x.id === p.id); if (yerel) yerel.pinli = true;
    try { localStorage.setItem(PROFILLER_ANAHTAR, JSON.stringify(S.profiller)); } catch { /* yok say */ }
    YAZMA.esitle(); // PIN konunca yazı yedeği başlar
    const yeniKart = pinKarti(); kart.replaceWith(yeniKart);
    const m = yeniKart.querySelector('[role=status]'); m.className = 'kucuk basari';
    m.textContent = ilk ? t('PIN kondu. Bundan sonra bu profile girerken PIN sorulacak.') : t('PIN değişti. Diğer cihazlarda yeni PIN\'i girmen gerekecek.');
  } }, ...(eski ? [eski] : []), yeni, tekrar, dugme);
  const kart = h('div', { class: 'kart' }, h('h2', {}, '🔒 PIN'),
    h('p', { class: 'soluk kucuk' }, p.pinli ? t('PIN\'ini buradan değiştirebilirsin. Unutursan yöneticiye sor.') : t('Profiline 4 haneli bir PIN koyarsan başkası giremez.')),
    form, mesaj);
  return kart;
}

// Profil sahibi kendi profilini kaldırır. Veri silinmez; yönetici geri getirebilir ya da tamamen silebilir.
function kaldirKarti() {
  const p = S.profil;
  if (!p.pinli && !yoneticiAcik()) {
    return h('div', { class: 'kart' }, h('h2', {}, t('Profili kaldır')),
      h('p', { class: 'soluk kucuk' }, t('PIN\'siz profili yalnız yönetici kaldırabilir.')));
  }
  const mesaj = h('p', { class: 'kucuk hata', role: 'status' });
  const pin = p.pinli ? h('input', { type: 'password', inputmode: 'numeric', pattern: '[0-9]*', maxlength: '4', autocomplete: 'off', placeholder: 'PIN', 'aria-label': 'PIN' }) : null;
  const onayAlani = h('div', { class: 'pin-form', hidden: true },
    h('p', { class: 'kucuk' }, t('{0} profili listeden kalkar ve bu cihazdan çıkış yapılır. Cevapların ve kelimelerin silinmez; yönetici profili geri getirebilir.', [p.ad])),
    ...(pin ? [pin] : []),
    h('button', { class: 'btn tehlike', type: 'button', onclick: async e => {
      if (pin && !/^[0-9]{4}$/.test(pin.value)) { mesaj.textContent = t('Onaylamak için PIN\'ini gir.'); return; }
      e.target.disabled = true; mesaj.textContent = '';
      const { data, error } = await sb.rpc('ing_profil_kaldir', { p_profil: p.id, p_pin: pin?.value || null });
      e.target.disabled = false;
      if (error) { mesaj.textContent = agHatasi(error) ? t('Profili kaldırmak için internet gerekli.') : error.message; return; }
      if (!data.tamam) {
        if (pin) pin.value = '';
        mesaj.textContent = data.kilit
          ? t('Çok fazla yanlış deneme. Kilit saat {0} olunca açılır.', [new Date(data.kilit).toLocaleTimeString(dilLocale(), { hour: '2-digit', minute: '2-digit' })])
          : t('PIN yanlış. {0} deneme hakkın kaldı.', [data.kalan]);
        return;
      }
      // Bu cihazdaki izleri temizle
      kuyruktanProfilSil(p.id);
      anahtarSil(p.id); localStorage.removeItem(yedekAnahtar(p.id)); localStorage.removeItem(PROFIL_ANAHTAR);
      S.profil = null;
      await profilleriYukle().catch(() => {});
      toast(t('{0} profili kaldırıldı', [p.ad]));
      location.hash = '#/secim'; yonlendir();
    } }, t('Evet, profilimi kaldır')),
    h('button', { class: 'btn ikincil', type: 'button', onclick: () => { onayAlani.hidden = true; ac.hidden = false; mesaj.textContent = ''; } }, t('Vazgeç')));
  const ac = h('button', { class: 'btn hayalet', type: 'button', onclick: () => { onayAlani.hidden = false; ac.hidden = true; pin?.focus(); } }, t('Profili kaldır'));
  return h('div', { class: 'kart' }, h('h2', {}, t('Profili kaldır')), ac, onayAlani, mesaj);
}

// Kişinin kendi verisini cihazına indirmesi: JSON (tüm kayıtlar) ve CSV (kelimeler, Excel/Anki için)
function verimKarti() {
  const indir = (ad, icerik, tur) => {
    const a = h('a', { href: URL.createObjectURL(new Blob([icerik], { type: tur })), download: ad });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  };
  const temizle = ({ id, profil, istemci_id, ...r }) => r;
  const ad = () => `${(S.profil.ad || 'profil').toLocaleLowerCase('tr').replace(/[^a-z0-9çğıöşü]+/g, '-')}-${bugun()}`;
  const json = async () => {
    // Bellekteki liste yalnız son 1000 cevabı tutar: tümünü sunucudan sayfalayarak çek
    await kuyruguGonder();
    const { data, error } = await hepsiniCek(() => sb.from('ing_cevaplar').select('soru_id,konu,dogru,verilen,kaynak,zaman')
      .eq('profil', S.profil.id).order('zaman', { ascending: false }).order('id', { ascending: false }));
    if (error) return toast(agHatasi(error) ? t('Tüm cevapları indirmek için internet gerekli') : t('Cevaplar alınamadı'));
    const yazilar = await YAZMA.disaAktar();
    indir(`ingilizce-defterim-${ad()}.json`, JSON.stringify({
      uygulama: t('İngilizce Defterim'), surum: 1, indirme: new Date().toISOString(),
      profil: { ad: S.profil.ad, seviye: S.profil.seviye, gunluk_hedef: S.profil.gunluk_hedef },
      kelimeler: S.kelimeler.map(temizle), cevaplar: data, kutular: [...S.kutular.values()].map(temizle), yazilar,
    }, null, 2), 'application/json');
  };
  const hucre = x => '"' + String(x ?? '').replace(/"/g, '""') + '"';
  const csv = () => indir(`kelimelerim-${ad()}.csv`, '\ufeff' + [[t('English'), t('Türkçe'), t('Örnek cümle')], ...S.kelimeler.map(k => [k.en, k.tr, k.ornek])]
    .map(r => r.map(hucre).join(',')).join('\r\n'), 'text/csv;charset=utf-8');
  return h('div', { class: 'kart' }, h('h3', {}, t('Verilerim')),
    h('p', { class: 'soluk kucuk' }, t('Kendi verini cihazına indir. JSON tüm kayıtlarını (kelimeler, cevaplar, tekrar kutuları, yazılar) içerir; CSV kelimelerini Excel ya da Anki ile açmanı sağlar.')),
    h('div', { class: 'btnler' },
      h('button', { class: 'btn ikincil', type: 'button', onclick: json }, t('Tüm verimi indir (JSON)')),
      h('button', { class: 'btn ikincil', type: 'button', onclick: csv, disabled: !S.kelimeler.length }, t('Kelimelerimi indir (CSV)'))));
}

function sayfaIlerleme() {
  const k = kilitDurumu(), c = sevSira(k.simdiSev());
  const seviyeHatti = h('ol', { class: 'seviye-hat' }, SEVIYELER.map((s, i) => { const { biten, toplam } = k.sevSay(s);
    return h('li', { class: i < c ? 'gecti' : i === c ? 'simdi' : '', style: `--p:${i < c ? 100 : i === c ? Math.round(biten / toplam * 100) : 0}%` }, h('i', {}), s, h('small', { class: 'sayi' }, `${biten}/${toplam}`)); }));
  ekrana(h('section', { class: 'ilerleme' }, h('h1', {}, t('İlerleme')), seviyeHatti, ...YOL.yolParcalari(), yarisKarti(), hedefKarti(), ...ilerlemeGorunumu(S),
    h('h2', { class: 'ayar-bas' }, t('Ayarlar')), KARSILAMA.hatirlaticiKarti(), dilKarti(), verimKarti(), pinKarti(), kaldirKarti(),
    h('div', { class: 'ortala' }, h('a', { href: '#/yonetici', class: 'kucuk' }, t('Yönetici')))));
}


// ---------- Seviye Belirleme Sınavı (SBS) ----------
const SBS_ILERLEME = { g: 8, k: 6, c: 6 };         // bir üst seviyeden 20 soru
const SBS_GECME = { genel: 0.70, beceri: 0.60 };   // genel en az %70 ve her beceri en az %60
const konuAdi = k => KONULAR[k]?.ad || { kelime: t('Kelime bilgisi'), cumle: t('Cümle kurma') }[k] || k;
const tarihSaat = t => new Date(t).toLocaleString(dilLocale(), { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });

async function sbsDurumu(profil) {
  const [g, c] = await Promise.all([
    sb.from('ing_sbs').select('*').eq('profil', profil.id).order('zaman', { ascending: false }).limit(30),
    sb.from('ing_sbs_cevaplar').select('soru_id,seviye,kat,konu,dogru,zaman').eq('profil', profil.id).order('zaman', { ascending: false }).limit(2000),
  ]);
  // Hata yutulursa geçmiş boş görünür ve kişiye yanlışlıkla yerleştirme sınavı açılır
  if (g.error || c.error) throw g.error || c.error;
  const gecmis = g.data || []; const cevaplar = c.data || [];
  const tur = !gecmis.length || profil.sbs_tam_sinav ? 'yerlestirme' : 'ilerleme';
  const hedef = tur === 'ilerleme' ? SEVIYELER[sevSira(profil.seviye) + 1] || null : null;
  const kilitli = profil.sbs_acilis && new Date(profil.sbs_acilis) > new Date();
  return { gecmis, cevaplar, tur, hedef, kilitli };
}

// ekSev: yerleştirmede sınırda kalınan seviye; o seviyeden, bu sınavda sorulmamış (haric) ek sorular
function sbsSorulariSec(tur, hedef, onceki, ekSev = null, haric = []) {
  const gorulen = new Set(onceki.map(c => c.soru_id));
  const zayifKonu = new Set(onceki.filter(c => !c.dogru).map(c => c.konu));
  const sec = (sev, kat, adet) => {
    const aday = SBS_SORULAR.filter(q => q.sev === sev && q.kat === kat && !haric.includes(q));
    // Önce: görülmemiş + daha önce yanlış yapılan konudan; sonra görülmemiş; en son görülmüşler
    const puan = q => (gorulen.has(q.id) ? 0 : 10) + (zayifKonu.has(q.konu) && q.konu !== 'kelime' && q.konu !== 'cumle' ? 5 : 0) + Math.random();
    return aday.map(q => [puan(q), q]).sort((x, y) => y[0] - x[0]).slice(0, adet).map(x => x[1]);
  };
  if (tur === 'yerlestirme') return (ekSev ? [ekSev] : SEVIYELER).flatMap(sev => karistir(Object.entries(SBS_YERLESTIRME).flatMap(([k, n]) => sec(sev, k, n))));
  return karistir(Object.entries(SBS_ILERLEME).flatMap(([k, n]) => sec(hedef, k, n)));
}

function internetGerekli(baslik, aciklama) {
  ekrana(h('div', { class: 'kart ortala' }, h('h2', {}, t('{0} için internet gerekli', [baslik])), h('p', { class: 'soluk' }, aciklama),
    h('div', { class: 'btnler' },
      h('button', { class: 'btn ikincil', style: 'flex:1', onclick: () => yonlendir() }, t('Tekrar dene')),
      h('a', { class: 'btn', style: 'flex:1', href: S.profil ? '#/' : '#/secim' }, t('Ana sayfa')))));
}

// Sınav sonucu önce bu cihaza yazılır, sunucu kabul edince silinir: son soruda internet koparsa sonuç kaybolmaz.
const sbsBekleyenAnahtar = id => 'ingDefter.sbsBekleyen.' + id;
const sbsBekleyen = id => { try { return JSON.parse(localStorage.getItem(sbsBekleyenAnahtar(id)) || 'null'); } catch { return null; } };
// Dönen: { yeni } kaydedildi · { hata, bekliyor: true } sonra yeniden denenecek · { hata } sunucu kabul etmedi
async function sbsGonder(profilId) {
  const b = sbsBekleyen(profilId);
  if (!b) return null;
  const sil = () => localStorage.removeItem(sbsBekleyenAnahtar(profilId));
  try {
    if (b.denendi) {
      // Önceki denemede cevap bize ulaşmamış ama sunucu kaydetmiş olabilir: aynı sınav iki kez yazılmasın
      let s = sb.from('ing_sbs').select('seviye,onceki_seviye,tur,gecti').eq('profil', profilId).order('zaman', { ascending: false }).limit(1);
      if (b.sonSinav) s = s.gt('zaman', b.sonSinav);
      const { data, error } = await s;
      if (error) return { hata: error, bekliyor: true };
      if (data.length) {
        const k = data[0];
        sil();
        return { yeni: k.tur === 'ilerleme' && !k.gecti ? k.onceki_seviye : k.seviye };
      }
    }
    localStorage.setItem(sbsBekleyenAnahtar(profilId), JSON.stringify({ ...b, denendi: true }));
    const { data, error, status } = await sb.rpc('ing_sbs_kaydet', b.paket);
    if (!error) { sil(); return { yeni: data.yeni }; }
    // Geçici sunucu hatasında da sonuç silinmez; yalnız sunucunun kesin reddettiği sınav bırakılır
    if (agHatasi(error) || error.code === '42501' || geciciSunucuHatasi(error, status)) return { hata: error, bekliyor: true };
    sil();
    return { hata: error };
  } catch (e) { return { hata: e, bekliyor: true }; }
}

// Yarıda kalan sınav (sekme kapandı, sayfa yenilendi): sorular, cevaplar ve konum profil başına saklanır, 24 saat geçerli
const sbsYarimAnahtar = id => 'ingDefter.sbsYarim.' + id;
function sbsYarim(id, D) {
  try {
    const v = JSON.parse(localStorage.getItem(sbsYarimAnahtar(id)) || 'null');
    if (!v) return null;
    const sorular = v.sira?.map(sid => SBS_SORULAR.find(q => q.id === sid));
    if (Date.now() - v.zaman > 24 * 3600e3 || !sorular?.length || !sorular.every(Boolean) || v.i >= sorular.length || v.cevaplar.length !== v.i
      || (D && (v.tur !== D.tur || (v.hedef || null) !== (D.hedef || null)))) { localStorage.removeItem(sbsYarimAnahtar(id)); return null; }
    return { ...v, sorular };
  } catch { return null; }
}
const sbsYarimSil = id => localStorage.removeItem(sbsYarimAnahtar(id));

async function sayfaSbs() {
  ekrana(h('p', { class: 'bos' }, t('Yükleniyor…')));
  try { await profilleriYukle(); } catch { cevrimdisiOl(true); }
  if (!location.hash.startsWith('#/sbs')) return;   // bu arada başka sayfaya geçildiyse üstüne yazma
  if (cevrimdisi) return internetGerekli(t('SBS'), t('Sınavın 7 günlük kilidi ve sonucu sunucuda tutuluyor, o yüzden SBS internet ister. Bu arada günlük çalışmaya devam edebilirsin.'));
  // Gönderilememiş sınav varsa önce o gider; gitmeden yeni sınav açılmaz
  if (sbsBekleyen(S.profil.id)) {
    const r = await sbsGonder(S.profil.id);
    if (!location.hash.startsWith('#/sbs')) return;
    if (r?.hata?.code === '42501') return pinGerekti(S.profil.id);
    if (r?.bekliyor) return ekrana(h('div', { class: 'kart' }, h('h2', {}, t('Sınav sonucun bekliyor')),
      h('p', {}, t('Son sınavının sonucu bu cihazda duruyor ama henüz gönderilemedi.')),
      h('button', { class: 'btn', onclick: () => sayfaSbs() }, t('Tekrar gönder'))));
    if (r?.hata) toast(t('Sonuç kaydedilemedi: ') + r.hata.message);
    else if (r) { toast(t('Bekleyen sınav sonucun kaydedildi.')); try { await profilleriYukle(); } catch { /* seviye sonraki açılışta gelir */ } }
  }
  S.profil = S.profiller.find(p => p.id === S.profil.id); dilUygula();
  let D;
  try { D = await sbsDurumu(S.profil); } catch (err) {
    return ekrana(h('div', { class: 'kart' }, h('h2', {}, t('Sınav bilgisi alınamadı')), h('p', {}, agHatasi(err) ? t('İnternet bağlantını kontrol edip tekrar dene.') : String(err.message || err)),
      h('button', { class: 'btn', onclick: () => sayfaSbs() }, t('Tekrar dene'))));
  }
  if (!location.hash.startsWith('#/sbs')) return;
  let ust, yarimKart = null;
  if (D.kilitli) {
    ust = h('div', { class: 'kart' }, h('h3', {}, t('Bir sonraki SBS')),
      h('p', {}, t('{0} tarihinde açılacak.', [tarihSaat(S.profil.sbs_acilis)])),
      h('p', { class: 'soluk kucuk' }, S.profil.sbs_bekleme_gun ? t('SBS\'ye {0} günde bir girilebilir. O zamana kadar günlük çalışmaya devam!', [S.profil.sbs_bekleme_gun]) : t('O zamana kadar günlük çalışmaya devam!')));
  } else if (D.tur === 'ilerleme' && !D.hedef) {
    ust = h('div', { class: 'kart' }, h('h3', {}, t('En üst seviyedesin (C1)')), h('p', { class: 'soluk' }, t('Bir üst seviye sınavı yok. İstersen yönetici 40 soruluk tam sınavı yeniden açabilir.')));
  } else {
    const aciklama = D.tur === 'yerlestirme'
      ? t('40 soru: A1\'den C1\'e her seviyeden 8 tane (gramer, kelime, cümle kurma). Sınırda kaldığın seviyeden birkaç soru daha gelir. Sonuca göre seviyen belirlenir.')
      : t('{0} seviyesinden 20 soru: 8 gramer, 6 kelime, 6 cümle kurma. {1}\'e geçmek için genel doğru oranın en az %{2}, her becerinin oranı en az %{3} olmalı. Geçemezsen seviyen düşmez.', [D.hedef, D.hedef, SBS_GECME.genel * 100, SBS_GECME.beceri * 100]);
    const yarim = sbsYarim(S.profil.id, D);
    if (yarim) yarimKart = h('div', { class: 'kart' }, h('h3', {}, t('Yarım kalan sınavın var')),
      h('p', { class: 'soluk' }, t('{0} / {1} soru cevaplandı.', [yarim.i, yarim.sorular.length])),
      h('div', { class: 'btnler' },
        h('button', { class: 'btn', onclick: () => sbsSinav(D, yarim) }, t('Devam et')),
        h('button', { class: 'btn hayalet', onclick: () => { if (confirm(t('Yarım kalan sınav silinsin mi? Baştan başlarsın.'))) { sbsYarimSil(S.profil.id); sayfaSbs(); } } }, t('Baştan başla'))));
    ust = h('div', { class: 'kart vurgu' },
      h('p', {}, t('Şu anki seviyen: {0}', [S.profil.seviye])), h('p', {}, aciklama),
      h('p', { class: 'kucuk' }, t('Bilmediğin soruda tahmin etme, "Bilmiyorum" de.'), S.profil.sbs_bekleme_gun ? ' ' + t('SBS\'ye {0} günde bir girilebilir.', [S.profil.sbs_bekleme_gun]) : null),
      h('button', { class: 'btn acik', onclick: () => sbsSinav(D) }, D.tur === 'yerlestirme' ? t('Yerleştirme sınavına başla') : t('{0} sınavına başla', [D.hedef])));
  }
  ekrana(h('section', {}, h('h1', {}, t('Seviye Belirleme Sınavı')), yarimKart, ust,
    h('div', { class: 'kart' }, h('h3', {}, t('Önceki sınavların')),
      D.gecmis.length ? h('ul', { class: 'liste' }, D.gecmis.map(r => h('li', {},
        h('span', {}, new Date(r.zaman).toLocaleDateString(dilLocale()), h('span', { class: 'soluk kucuk' }, r.tur === 'ilerleme' ? t(' · {0} sınavı', [r.hedef_seviye]) : t(' · yerleştirme'))),
        h('span', { class: 'soluk kucuk' }, `${r.dogru}/${r.toplam}`),
        h('span', { class: 'rozet' + (r.tur === 'ilerleme' && !r.gecti ? ' sari' : '') },
          r.tur === 'ilerleme' ? (r.gecti ? `${r.onceki_seviye} → ${r.seviye}` : t('geçilemedi')) : r.seviye))))
        : h('p', { class: 'bos' }, t('Henüz sınava girmedin.')))));
}

function siraSorusu(q, bitti) {
  const havuz = karistir(q.kelimeler.map((k, i) => ({ k, i })));
  const secilen = [];
  const cevapAlan = h('div', { class: 'sira-cevap', 'aria-label': t('Kurduğun cümle') });
  const havuzAlan = h('div', { class: 'sira-havuz' });
  const sonraki = h('button', { class: 'btn tam', disabled: true, onclick: () => bitti(secilen.map(x => x.k).join(' ')) }, t('Sonraki'));
  function ciz() {
    cevapAlan.replaceChildren(...(secilen.length ? secilen.map((x, j) => h('button', { class: 'cip secili', type: 'button', onclick: () => { secilen.splice(j, 1); ciz(); } }, x.k)) : [h('span', { class: 'soluk kucuk' }, t('Kelimelere sırayla dokun'))]));
    havuzAlan.replaceChildren(...havuz.map(x => h('button', { class: 'cip', type: 'button', disabled: secilen.includes(x), onclick: () => { secilen.push(x); ciz(); } }, x.k)));
    sonraki.disabled = secilen.length !== q.kelimeler.length;
  }
  ciz();
  return [h('p', { class: 'soru-metin' }, t('Kelimeleri doğru sıraya diz.')), cevapAlan, havuzAlan, h('div', { class: 'btnler' }, sonraki)];
}

function sbsSinav(D, devam = null) {
  const sorular = devam ? devam.sorular.slice() : sbsSorulariSec(D.tur, D.hedef, D.cevaplar);
  const cevaplar = devam ? devam.cevaplar.map((c, j) => ({ q: sorular[j], dogru: c.dogru, verilen: c.verilen })) : [];
  let i = devam ? devam.i : 0;
  const profilId0 = S.profil.id;
  const yarimKaydet = () => { try {
    localStorage.setItem(sbsYarimAnahtar(profilId0), JSON.stringify({ tur: D.tur, hedef: D.hedef, sira: sorular.map(q => q.id), i,
      cevaplar: cevaplar.map(c => ({ dogru: c.dogru, verilen: c.verilen })), zaman: Date.now() }));
  } catch { /* yer yoksa devam kaydı tutulmaz */ } };
  if (!devam) yarimKaydet();
  const durumHesapla = () => yerlestir(cevaplar.map(c => ({ sev: c.q.sev, dogru: c.dogru })), SEVIYELER);
  // Yerleştirmede sorular bitince: sınırda kalınan seviye varsa oradan ek sorular listenin sonuna eklenir
  function ekSoruEkle() {
    if (D.tur !== 'yerlestirme' || i < sorular.length) return;
    const { ek } = durumHesapla();
    if (!ek) return;
    const yeni = sbsSorulariSec(D.tur, null, D.cevaplar, ek, sorular);
    sorular.push(...yeni);
    toast(t('Seviyeni netleştirmek için {0} soru daha var.', [yeni.length]), 3000);
  }
  function goster() {
    if (i >= sorular.length) return bitir();
    const q = sorular[i];
    const kaydet = (dogru, verilen) => { cevaplar.push({ q, dogru, verilen }); i++; ekSoruEkle(); yarimKaydet(); goster(); };
    const govde = q.t === 'sira'
      ? siraSorusu(q, metin => kaydet(q.dogrular.includes(normal(metin)), metin))
      : [soruMetni(q.s), h('div', { class: 'siklar' }, karistir(q.c.map((_, j) => j)).map(j => h('button', { class: 'sik', type: 'button', onclick: () => kaydet(j === q.a, q.c[j]) }, q.c[j])))];
    ekrana(h('section', { 'data-odak': true },
      h('div', { class: 'soru-ust' }, h('span', {}, t('SBS · {0}', [t(BECERILER[q.kat])])), h('span', {}, `${i + 1} / ${sorular.length}`)),
      h('div', { class: 'ilerleme-cubuk' }, h('i', { style: `width:${(i / sorular.length) * 100}%` })),
      ...govde,
      h('div', { class: 'btnler' }, h('button', { class: 'btn ikincil tam', onclick: () => kaydet(false, null) }, t('Bilmiyorum'))),
      h('button', { class: 'btn hayalet tam', onclick: () => { if (confirm(t('Sınavdan çıkılsın mı? Cevapların kaydedilmez ve sınav hakkın gitmez.'))) { sbsYarimSil(profilId0); if (location.hash === '#/sbs') sayfaSbs(); else location.hash = '#/sbs'; } } }, t('Sınavdan çık')),
    ));
  }

  async function bitir() {
    const oran = (liste) => liste.length ? liste.filter(c => c.dogru).length / liste.length : 0;
    const beceri = Object.fromEntries(Object.keys(BECERILER).map(k => [k, oran(cevaplar.filter(c => c.q.kat === k))]));
    const dogru = cevaplar.filter(c => c.dogru).length;
    let seviye, gecti = null, seviyeDogru = null, seviyeToplam = null;
    if (D.tur === 'yerlestirme') {
      const r = durumHesapla();
      seviye = r.seviye;
      seviyeDogru = Object.fromEntries(SEVIYELER.map(sv => [sv, r.sayim[sv].dogru]));
      seviyeToplam = Object.fromEntries(SEVIYELER.map(sv => [sv, r.sayim[sv].toplam]));
    } else {
      gecti = oran(cevaplar) >= SBS_GECME.genel && Object.values(beceri).every(o => o >= SBS_GECME.beceri);
      seviye = D.hedef;
    }
    // Daha önce yanlış yapılan konulardaki bu sınavın sonucu
    const eskiZayif = new Set(D.cevaplar.filter(c => !c.dogru && c.konu !== 'kelime' && c.konu !== 'cumle').map(c => c.konu));
    const zayifTekrar = cevaplar.filter(c => eskiZayif.has(c.q.konu));

    ekrana(h('p', { class: 'bos' }, t('Sonuç kaydediliyor…')));
    const profilId = S.profil.id;
    sbsYarimSil(profilId);
    const paket = {
      p_profil: S.profil.id, p_tur: D.tur, p_seviye: seviye, p_hedef: D.hedef, p_gecti: gecti,
      p_dogru: dogru, p_toplam: cevaplar.length, p_detay: { beceri, seviyeDogru, seviyeToplam },
      p_cevaplar: cevaplar.map(c => ({ soru_id: c.q.id, seviye: c.q.sev, kat: c.q.kat, konu: c.q.konu, dogru: c.dogru })),
    };
    localStorage.setItem(sbsBekleyenAnahtar(profilId), JSON.stringify({ paket, sonSinav: D.gecmis[0]?.zaman || null }));
    const sonuc = await sbsGonder(profilId);
    const reddedildi = !!sonuc?.hata && !sonuc.bekliyor;
    if (sonuc?.yeni) { S.profil.seviye = sonuc.yeni; dilUygula(); } // B1'e geçildiyse arayüz hemen İngilizce olur
    // Kayıt beklerken de hesaplanan seviye gösterilir, eski seviye değil. Sunucu reddettiyse seviye değişmemiştir.
    const yeniSeviye = reddedildi ? S.profil.seviye : sonuc?.yeni || (D.tur === 'yerlestirme' || gecti ? seviye : S.profil.seviye);

    const yanlislar = cevaplar.filter(c => !c.dogru);
    const konular = [...new Set(yanlislar.map(c => c.q.konu))];
    const baslik = reddedildi
      ? h('div', { class: 'kart' }, h('h3', {}, t('Sonucun kaydedilemedi')),
          h('p', {}, t('{0} sorudan {1} doğru.', [cevaplar.length, dogru])),
          h('p', {}, t('Sunucu bu sınavı kabul etmedi, seviyen değişmedi.')),
          h('p', { class: 'soluk kucuk' }, sonuc.hata.message))
      : D.tur === 'yerlestirme' ? h('div', { class: 'kart ortala' }, h('p', { class: 'soluk' }, t('Seviyen')), h('div', { class: 'seviye-buyuk' }, yeniSeviye), h('p', {}, t('{0} sorudan {1} doğru.', [cevaplar.length, dogru])))
      : h('div', { class: 'kart ortala' },
          h('p', { class: 'soluk' }, t('{0} sınavı', [D.hedef])),
          h('div', { class: 'seviye-buyuk' }, gecti ? `${yeniSeviye}!` : yuzdeYaz(Math.round(oran(cevaplar) * 100))),
          h('p', {}, gecti ? t('Tebrikler, {0} seviyesine geçtin!', [D.hedef]) : t('Bu sefer olmadı, seviyen {0} olarak kalıyor. Aşağıdaki konulara çalışıp tekrar dene.', [yeniSeviye])));
    const beklemeKarti = sonuc?.bekliyor ? h('div', { class: 'kart' }, h('h3', {}, t('Sonucun henüz gönderilemedi')),
      h('p', {}, t('Sonuç bu cihazda saklandı. İnternet gelince SBS sayfasını açman yeterli.')),
      h('a', { class: 'btn', href: '#/sbs', onclick: () => { if (location.hash === '#/sbs') sayfaSbs(); } }, t('Şimdi tekrar gönder'))) : null;
    ekrana(h('section', {}, baslik, beklemeKarti,
      h('div', { class: 'kart' }, h('h3', {}, t('Becerilere göre')),
        h('ul', { class: 'liste' }, Object.entries(BECERILER).map(([k, ad]) => satirCubuk(t(ad), beceri[k], yuzdeYaz(Math.round(beceri[k] * 100))))),
        D.tur === 'ilerleme' ? h('p', { class: 'soluk kucuk', style: 'margin:8px 0 0' }, t('Geçmek için: genel en az %{0}, her beceri en az %{1}.', [SBS_GECME.genel * 100, SBS_GECME.beceri * 100])) : null),
      seviyeDogru ? h('div', { class: 'kart' }, h('h3', {}, t('Seviyelere göre')),
        h('ul', { class: 'liste' }, SEVIYELER.map(sv => satirCubuk(sv, seviyeDogru[sv] / seviyeToplam[sv], `${seviyeDogru[sv]}/${seviyeToplam[sv]}`)))) : null,
      zayifTekrar.length ? h('div', { class: 'kart' }, h('h3', {}, t('Daha önce zorlandığın konular')),
        h('p', { class: 'soluk kucuk' }, t('Önceki sınavlarda yanlış yaptığın konulardan bu sefer yeni sorular geldi.')),
        h('ul', { class: 'liste' }, [...new Set(zayifTekrar.map(c => c.q.konu))].map(k => {
          const l = zayifTekrar.filter(c => c.q.konu === k);
          return satirCubuk(konuAdi(k), oran(l), `${l.filter(c => c.dogru).length}/${l.length}`);
        }))) : null,
      konular.length ? h('div', { class: 'kart' }, h('h3', {}, t('Çalışman gereken konular')),
        h('ul', { class: 'liste' }, konular.map(k => h('li', {}, KONULAR[k] ? h('a', { href: `#/konu/${k}` }, konuAdi(k)) : h('span', {}, konuAdi(k)))))) : null,
      yanlislar.length ? h('div', { class: 'kart' }, h('h3', {}, t('Yanlışların')),
        ...yanlislar.map(c => h('div', { class: 'kural-kutu' },
          h('div', {}, c.q.t === 'sira' ? t('Cümle kurma') : c.q.s.replace('___', '…')),
          h('b', {}, t('Doğrusu: {0}', [c.q.t === 'sira' ? c.q.kelimeler.join(' ') : c.q.c[c.q.a]])),
          c.verilen ? h('div', { class: 'kucuk soluk' }, t('Senin cevabın: {0}', [c.verilen])) : null,
          h('div', { class: 'kucuk' }, c.q.ac)))) : null,
      S.profil.sbs_bekleme_gun ? h('p', { class: 'soluk kucuk ortala' }, t('Bir sonraki SBS {0} gün sonra açılacak.', [S.profil.sbs_bekleme_gun])) : null,
      h('div', { class: 'btnler' }, h('a', { class: 'btn tam', href: '#/' }, t('Ana sayfaya dön'))),
    ));
    if (gecti && !reddedildi) konfeti(); // seviye atlandı
  }
  goster();
}

// ---------- yönetici ----------
const yoneticiAcik = () => !!S.yoneticiAnahtar && new Date(S.yoneticiBitis) > new Date();
function yoneticiCik({ sunucuda = false } = {}) {
  const anahtar = S.yoneticiAnahtar;
  S.yoneticiAnahtar = null; S.yoneticiBitis = null; S.kaldirilanlar = [];
  // Çıkışta anahtar sunucuda da iptal edilir. Yalnız bu anahtar gönderilir; internet ya da fonksiyon yoksa sessizce geçilir, çıkış beklemez.
  if (sunucuda && anahtar && navigator.onLine !== false) {
    try {
      fetch(`${SUPABASE_URL}/rest/v1/rpc/ing_yonetici_cikis`, { method: 'POST', keepalive: true,
        headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY, 'Content-Type': 'application/json', 'x-ing-anahtar': anahtar }, body: '{}' }).catch(() => {});
    } catch { /* sessiz */ }
  }
}
// Yönetici işlemleri: yetki "x-ing-anahtar" başlığındaki oturum anahtarından gelir, şifre yalnız girişte gönderilir.
async function yonRpc(ad, p = {}) {
  const r = await sb.rpc(ad, { sifre: '', ...p });
  if (r.error?.message !== 'Yönetici şifresi yanlış') return r;
  yoneticiCik(); sayfaYonetici();
  return { data: null, error: { message: 'Yönetici oturumu bitti, yeniden giriş yap.' } };
}
async function sayfaYonetici(altSayfa, bolum) {
  setKabuk(false);
  const geri = h('a', { href: S.profil ? '#/' : '#/secim', class: 'kucuk' }, S.profil ? '← Siteye dön' : '← Profil seçimi');
  if (!yoneticiAcik()) {
    yoneticiCik();
    ekrana(h('p', { class: 'bos' }, t('Yükleniyor…')));
    const { data: var_, error } = await sb.rpc('ing_yonetici_var');
    if (agHatasi(error)) { cevrimdisiOl(true); return internetGerekli('Yönetici paneli', 'Seviye, sıfırlama ve SBS ayarları sunucuda değiştiği için yönetici paneli internet ister.'); }
    if (error) return ekrana(h('p', { class: 'hata' }, error.message));
    const sifre = h('input', { type: 'password', autocomplete: var_ ? 'current-password' : 'new-password', required: true, minlength: 6 });
    const sifre2 = h('input', { type: 'password', autocomplete: 'new-password', required: true, minlength: 6 });
    const hata = h('p', { class: 'hata', role: 'alert' });
    const form = h('form', { class: 'kart', onsubmit: async e => {
      e.preventDefault(); hata.textContent = '';
      if (!var_) {
        if (sifre.value !== sifre2.value) { hata.textContent = 'Şifreler aynı değil.'; return; }
        const { error: e1 } = await sb.rpc('ing_yonetici_kur', { sifre: sifre.value });
        if (e1) { hata.textContent = e1.message; return; }
        toast('Yönetici şifresi belirlendi');
      }
      const girisBtn = form.querySelector('[type=submit]');
      girisBtn.disabled = true; // çift dokunuş iki deneme hakkı yemesin
      const { data: g, error: e2 } = await sb.rpc('ing_yonetici_giris', { sifre: sifre.value });
      girisBtn.disabled = false;
      if (e2) { hata.textContent = agHatasi(e2) ? 'Yönetici girişi için internet gerekli.' : e2.message; return; }
      if (!g.tamam) {
        sifre.value = '';
        hata.textContent = g.kilit
          ? `Çok fazla yanlış deneme. Kilit ${tarihSaat(g.kilit)} olunca açılır.`
          : `Şifre yanlış. ${g.kalan} deneme hakkın kaldı.`;
        return;
      }
      S.yoneticiAnahtar = g.anahtar; S.yoneticiBitis = g.bitis;
      sayfaYonetici(altSayfa, bolum);
    } },
      h('h2', {}, var_ ? 'Yönetici girişi' : 'Yönetici şifresini belirle'),
      var_ ? null : h('p', { class: 'soluk kucuk' }, 'İlk kez giriliyor. Bu şifreyi sadece sen bileceksin; en az 6 karakter.'),
      h('label', {}, 'Şifre'), sifre,
      var_ ? null : [h('label', {}, 'Şifre (tekrar)'), sifre2],
      hata, h('div', { class: 'btnler' }, h('button', { class: 'btn tam', type: 'submit' }, var_ ? 'Giriş' : 'Şifreyi kaydet')));
    ekrana(h('section', { style: 'padding-top:4vh' }, geri, h('div', { style: 'height:12px' }), form));
    setTimeout(() => sifre.focus(), 50);
    return;
  }

  await profilleriYukle();
  await YDS.hazirla(); // yönetici istatistikleri YDS sorularını ve kimliklerini tanısın
  // Tek bir kişinin ayrıntılı ilerlemesi
  if (altSayfa && S.profiller.some(p => p.id === altSayfa)) {
    ekrana(h('p', { class: 'bos' }, t('Yükleniyor…')));
    if (bolum === 'sbs') {
      const icerik = await SBS_ISTAT.yukle(altSayfa);
      return ekrana(h('section', {}, h('a', { href: '#/yonetici', class: 'kucuk' }, '← Yönetici paneli'),
        h('h1', { style: 'margin-top:10px' }, `${S.profiller.find(p => p.id === altSayfa).ad} · SBS`), ...icerik));
    }
    const V = await veriYukle(altSayfa);
    return ekrana(h('section', {}, h('a', { href: '#/yonetici', class: 'kucuk' }, '← Yönetici paneli'),
      h('h1', { style: 'margin-top:10px' }, `${V.profil.ad} · ilerleme`), ...ilerlemeGorunumu(V)));
  }

  const [{ data: pinListe, error: pinHata }, sbsOzet] = await Promise.all([yonRpc('ing_pin_listele'), SBS_ISTAT.hepsininOzeti()]);
  if (pinHata) toast(pinHata.message);
  if (!yoneticiAcik()) return; // oturum bu sırada bitti: giriş ekranı açıldı
  const pinler = new Map((pinListe || []).map(x => [x.profil, x]));
  const pinKaydet = async (p, yeni, mesaj) => {
    const { error } = await yonRpc('ing_pin_ayarla', { p_profil: p.id, p_pin: yeni });
    if (error) return toast(error.message);
    toast(mesaj); sayfaYonetici();
  };
  const pinKutusu = p => {
    const x = pinler.get(p.id);
    const gizli = h('b', { class: 'pin-goster' }, x ? '••••' : '');
    const yeni = h('input', { type: 'text', inputmode: 'numeric', pattern: '[0-9]{4}', maxlength: 4, placeholder: '4 rakam', style: 'width:110px', 'aria-label': `${p.ad} için yeni PIN`, autocomplete: 'off' });
    return h('div', { class: 'kural-kutu', style: 'margin-top:14px' },
      h('b', {}, 'PIN'),
      x ? h('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:6px' },
        h('span', {}, 'PIN: '), gizli,
        h('button', { class: 'btn hayalet', type: 'button', onclick: e => {
          const acik = gizli.textContent === '••••'; gizli.textContent = acik ? x.pin : '••••'; e.target.textContent = acik ? 'Gizle' : 'Göster';
        } }, 'Göster'))
        : h('p', { class: 'soluk kucuk', style: 'margin:6px 0 0' }, 'PIN yok: profil PIN sormadan açılır.'),
      x?.kilit ? h('p', { class: 'hata', style: 'margin:6px 0 0' }, `Çok fazla yanlış deneme yüzünden kilitli (açılış: ${tarihSaat(x.kilit)}).`) : null,
      h('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px' },
        yeni,
        h('button', { class: 'btn ikincil', type: 'button', onclick: () => {
          if (!/^[0-9]{4}$/.test(yeni.value)) return toast('PIN 4 rakam olmalı');
          pinKaydet(p, yeni.value, x ? `${p.ad}: PIN değişti` : `${p.ad}: PIN kondu`);
        } }, x ? t('PIN\'i değiştir') : t('PIN koy'))),
      x ? h('div', { class: 'btnler' },
        x.kilit ? h('button', { class: 'btn ikincil', type: 'button', onclick: () => pinKaydet(p, x.pin, `${p.ad}: kilit açıldı`) }, 'Kilidi aç') : null,
        h('button', { class: 'btn hayalet', type: 'button', onclick: () => {
          if (confirm(`${p.ad} profilinden PIN kaldırılsın mı? Profil PIN sormadan açılır.`)) pinKaydet(p, null, `${p.ad}: PIN kaldırıldı`);
        } }, 'PIN\'i kaldır')) : null,
      h('p', { class: 'soluk kucuk', style: 'margin:8px 0 0' }, 'PIN değişince o profilin açık olduğu cihazlar yeni PIN\'i sorar.'));
  };
  const meslekiKutusu = p => h('label', { class: 'onay-satir' },
    h('input', { type: 'checkbox', checked: p.mesleki !== false, onchange: async e => {
      const { error } = await yonRpc('ing_mesleki_ayarla', { p_profil: p.id, p_acik: e.target.checked });
      if (error) { e.target.checked = !e.target.checked; return toast(error.message); }
      p.mesleki = e.target.checked; if (S.profil?.id === p.id) S.profil.mesleki = p.mesleki;
      toast(`${p.ad}: mesleki dil ${p.mesleki ? 'görünür' : 'gizli'}`);
    } }), ' Mesleki dil bölümü görünsün');

  const kartlar = S.profiller.map(p => {
    const sec = h('select', { 'aria-label': `${p.ad} seviyesi`, onchange: async e => {
      const { error } = await yonRpc('ing_seviye_ayarla', { p_profil: p.id, p_seviye: e.target.value });
      if (error) return toast(error.message);
      p.seviye = e.target.value; if (S.profil?.id === p.id) S.profil.seviye = p.seviye;
      toast(`${p.ad}: seviye ${p.seviye}`);
    } }, p.seviye ? null : h('option', { value: '', selected: true, disabled: true }, 'Henüz seçmedi'),
      SEVIYELER.map(s => h('option', { value: s, selected: s === p.seviye }, s)));
    const gun = h('input', { type: 'number', min: 0, max: 365, value: p.sbs_bekleme_gun, style: 'width:90px', 'aria-label': `${p.ad} SBS bekleme günü` });
    const acilisMetni = h('p', { class: 'soluk kucuk', style: 'margin:6px 0 0' },
      p.sbs_acilis && new Date(p.sbs_acilis) > new Date() ? `Sonraki SBS: ${tarihSaat(p.sbs_acilis)}` : 'SBS şu an açık.',
      p.sbs_tam_sinav ? ' Sonraki sınav 40 soruluk tam sınav.' : '');
    const sbsKutu = h('div', { class: 'kural-kutu', style: 'margin-top:14px' },
      h('b', {}, 'SBS ayarları'),
      h('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:6px' },
        h('span', {}, 'Kaç günde bir:'), gun,
        h('button', { class: 'btn ikincil', type: 'button', onclick: async () => {
          const { error } = await yonRpc('ing_sbs_sure_ayarla', { p_profil: p.id, p_gun: Number(gun.value) });
          if (error) return toast(error.message);
          toast(`${p.ad}: SBS ${gun.value} günde bir`); sayfaYonetici();
        } }, t('Kaydet'))),
      acilisMetni,
      h('div', { class: 'btnler' },
        h('button', { class: 'btn ikincil', type: 'button', onclick: async () => {
          const { error } = await yonRpc('ing_sbs_sifirla', { p_profil: p.id, p_tam: false });
          if (error) return toast(error.message);
          toast(`${p.ad}: SBS şimdi açık`); sayfaYonetici();
        } }, "SBS'yi şimdi aç"),
        h('button', { class: 'btn hayalet', type: 'button', onclick: async () => {
          const { error } = await yonRpc('ing_sbs_sifirla', { p_profil: p.id, p_tam: true });
          if (error) return toast(error.message);
          toast(`${p.ad}: sonraki SBS 40 soruluk tam sınav`); sayfaYonetici();
        } }, 'Aç + tam sınav yap')),
      h('p', { class: 'soluk kucuk', style: 'margin:10px 0 0' }, sbsOzet.error ? 'SBS sonuçları okunamadı.' : SBS_ISTAT.ozet(sbsOzet.sinavlar.get(p.id) || [])),
      h('a', { class: 'btn ikincil', style: 'margin-top:8px', href: `#/yonetici/${p.id}/sbs` }, 'SBS istatistikleri'));
    return h('div', { class: 'kart' },
      h('h2', {}, p.ad, p.pinli ? ' 🔒' : ''),
      h('label', {}, 'Seviye'), sec,
      p.kendi_seviye ? h('p', { class: 'soluk kucuk', style: 'margin:6px 0 0' }, 'Seviyesini kendisi seçer; çok zorlanırsa bir alt seviyeye dönmesi önerilir.') : null,
      pinKutusu(p), meslekiKutusu(p), YDS.yoneticiKutusu(p, (pr, v) => yonRpc('ing_yds_ayarla', { p_profil: pr.id, p_deger: v })), sbsKutu,
      h('div', { class: 'btnler' },
        h('a', { class: 'btn', href: `#/yonetici/${p.id}` }, 'İlerlemesine bak'),
        h('button', { class: 'btn hayalet', onclick: async () => {
          if (!confirm(`${p.ad} adlı kişinin tüm cevapları ve tekrar kutusu silinecek (kelimeleri kalır). Geri alınamaz. Emin misin?`)) return;
          const { error } = await yonRpc('ing_ilerleme_sifirla', { p_profil: p.id });
          if (error) return toast(error.message);
          if (S.profil?.id === p.id) Object.assign(S, await veriYukle(p.id));
          toast(`${p.ad}: ilerleme sıfırlandı`);
        } }, t('İlerlemeyi sıfırla')),
        h('button', { class: 'btn hayalet', onclick: async () => {
          if (!confirm(`${p.ad} profili listeden kaldırılsın mı? Verisi silinmez, aşağıdaki "Kaldırılan profiller" bölümünden geri alabilirsin.`)) return;
          await profilYonet(p, 'kaldir', `${p.ad} kaldırıldı`);
        } }, t('Profili kaldır'))));
  });
  // Kaldırılan profiller: geri al ya da tamamen sil
  async function profilYonet(p, islem, mesaj) {
    const { error } = await yonRpc('ing_profil_yonet', { p_profil: p.id, p_islem: islem });
    if (error) return toast(agHatasi(error) ? 'İnternet gerekli' : error.message);
    if (islem !== 'geri' && S.profil?.id === p.id) { localStorage.removeItem(PROFIL_ANAHTAR); S.profil = null; }
    toast(mesaj); sayfaYonetici();
  }
  const kaldirilanKart = (S.kaldirilanlar || []).length ? h('div', { class: 'kart' },
    h('h2', {}, 'Kaldırılan profiller'),
    h('p', { class: 'soluk kucuk' }, `Bunlar listede görünmez ama verileri duruyor. "Tamamen sil" cevapları, kelimeleri ve PIN'i kalıcı olarak siler.`),
    ...S.kaldirilanlar.map(p => h('div', { class: 'kural-kutu', style: 'margin-top:10px' },
      h('b', {}, p.ad), h('span', { class: 'soluk kucuk' }, ` · kaldırıldı: ${tarihSaat(p.silindi)}`),
      h('div', { class: 'btnler' },
        h('button', { class: 'btn ikincil', onclick: () => profilYonet(p, 'geri', `${p.ad} geri geldi`) }, 'Geri al'),
        h('button', { class: 'btn tehlike', onclick: () => {
          if (!confirm(`${p.ad} profili ve TÜM verisi (cevaplar, kelimeler, SBS, PIN) kalıcı olarak silinecek. Bu geri alınamaz. Emin misin?`)) return;
          profilYonet(p, 'kalici', `${p.ad} tamamen silindi`);
        } }, 'Tamamen sil'))))) : null;
  // Yeni profil: seviyesini kişi ilk girişte kendisi seçer
  const yAd = h('input', { type: 'text', maxlength: 30, required: true, placeholder: 'ör. Annem', autocomplete: 'off' });
  const yPin = h('input', { type: 'text', inputmode: 'numeric', pattern: '[0-9]{4}', maxlength: 4, placeholder: '4 rakam (isteğe bağlı)', autocomplete: 'off' });
  const yMes = h('input', { type: 'checkbox', checked: true });
  const yeniProfil = h('form', { class: 'kart', onsubmit: async e => {
    e.preventDefault();
    const pin = yPin.value.trim();
    if (pin && !/^[0-9]{4}$/.test(pin)) return toast('PIN 4 rakam olmalı');
    const { error } = await yonRpc('ing_profil_ekle', { p_ad: yAd.value.trim(), p_pin: pin || null, p_mesleki: yMes.checked });
    if (error) return toast(error.message);
    toast(`${yAd.value.trim()} eklendi. İlk girişte seviyesini kendisi seçecek.`); sayfaYonetici();
  } },
    h('h2', {}, 'Yeni profil ekle'),
    h('p', { class: 'soluk kucuk' }, 'Kişi ilk girişte seviyesini kendisi seçer. PIN koyarsan profil PIN ile açılır.'),
    h('label', {}, 'Ad'), yAd, h('label', {}, 'PIN'), yPin,
    h('label', { class: 'onay-satir' }, yMes, ' Mesleki dil bölümü görünsün'),
    h('div', { class: 'btnler' }, h('button', { class: 'btn tam', type: 'submit' }, 'Profili ekle')));
  ekrana(h('section', {}, geri,
    h('h1', { style: 'margin-top:10px' }, 'Yönetici paneli'),
    yarisKarti(), ...kartlar, yeniProfil, kaldirilanKart,
    h('button', { class: 'btn ikincil tam', onclick: () => { yoneticiCik({ sunucuda: true }); location.hash = S.profil ? '#/' : '#/secim'; } }, 'Yönetici çıkışı')));
}

// ---------- yol haritası ve tekrar (yol.js) ----------
const YOL = yolKur({ S, h, ekrana, oturum, toast, karistir, sevSira, konuSev, SORU, HAVUZ, KONULAR, SEVIYELER, GOREVLER, BOLUMLER, GOREV, soruGorevi, gorevDurumu,
  gorevIlerleme: () => window.ingKopru.gorevIlerleme(), cevapKaydet, asilCevaplar, satirCubuk, OKUMA, DESTELER, MESLEKI_ALANLAR, bugun, tarihStr, GOREV_SONUC, SBS_GECME, t, dilLocale, yuzdeYaz });

// ---------- karşılama ve günlük hatırlatıcı (karsilama.js) ----------
const KARSILAMA = karsilamaKur({ h, S, toast, t });

// ---------- YDS hazırlık (yds.js) ----------
const YDS = ydsKur({ yuklendi: () => { bilinenKume = null; }, S, h, ekrana, toast, karistir, t, cevapKaydet, SORU, DESTE, sb, yaz, yeniKimlik, sevSira, satirCubuk, dilLocale,
  ekliSayi: d => { const ekli = ekliCiftler(); return d.kelimeler.filter(k => ekli.has(ciftAnahtar(k[0], k[1]))).length; } });

// ---------- yazma ve mülakat (yazma.js) ----------
const YAZMA = yazmaKur({ S, h, ekrana, toast, sevSira, SEVIYELER, sesDugmesi, t, sb });

// ---------- yönetici: SBS istatistikleri (sbs-istatistik.js) ----------
const SBS_ISTAT = sbsIstatistikKur({ h, sb, hepsiniCek, satirCubuk, konuAdi, SBS_SORULAR, BECERILER, SEVIYELER, SBS_GECME });

// ---------- yönlendirme ----------
function yonlendir() {
  if (menuAcik) menuKapat({ gecmis: false, odak: false });
  const [r, p, alt] = location.hash.replace(/^#\/?/, '').split('/');
  if (r === 'yonetici') { dilUygula('tr'); return sayfaYonetici(p, alt); }
  dilUygula();
  if (r === 'secim' || !S.profil) return sayfaSecim();
  if (!S.profil.seviye) return seviyeSecEkrani();
  setKabuk(true);
  if (r !== 'okuma') akis = null; // günlük akıştan başka sayfaya çıkıldı
  const aktifRota = r === 'konular' || r === 'konu' || r === 'mesleki' ? 'konular'
    : r === 'kelimeler' || r === 'kelime-tekrar' || r === 'deste' ? 'kelimeler'
    : MENU_ROTA.has(r) ? r
    : '';
  const menuSecili = MENU_ROTA.has(aktifRota);
  document.querySelectorAll('[data-r=yds]').forEach(e => { e.hidden = !YDS.acik(); });
  document.querySelectorAll('#alt a').forEach(a => {
    const secili = a.dataset.r === aktifRota;
    a.classList.toggle('aktif', secili);
    if (secili) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  menuDugme.classList.toggle('aktif', menuSecili);
  if (menuSecili) menuDugme.setAttribute('aria-current', 'true'); else menuDugme.removeAttribute('aria-current');
  document.querySelectorAll('#menu-panel a').forEach(a => {
    const secili = a.dataset.r === aktifRota;
    a.classList.toggle('aktif', secili);
    if (secili) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  if (r === 'konular') return sayfaGorevKitabi();
  if (r === 'yds') return YDS.sayfa(p);
  if (r === 'yol') { location.replace('#/ilerleme'); return; } // yol haritası İlerleme'nin içinde
  if (r === 'tekrar') return YOL.sayfaTekrar();
  if (r === 'yazma') return YAZMA.sayfa(p);
  if (r === 'konu') return sayfaKonu(p);
  if (r === 'mesleki') return sayfaMesleki();
  if (r === 'kelimeler') return sayfaKelimeler();
  if (r === 'kelime-tekrar') return kelimeTekrar();
  if (r === 'ilerleme') return sayfaIlerleme();
  if (r === 'sbs') return sayfaSbs();
  if (r === 'dinle') return sayfaDinle();
  if (r === 'konus') return sayfaKonus();
  if (r === 'deste') return String(p).startsWith('yds_') ? YDS.hazirla().then(() => sayfaDeste(p)) : sayfaDeste(p);
  if (r === 'okuma') return p ? sayfaOkuma(p) : sayfaOkumalar();
    return sayfaBugun();
}
window.addEventListener('hashchange', yonlendir);
window.addEventListener('popstate', () => { if (menuAcik) menuKapat({ gecmis: false, odak: true }); });
menuDugme.addEventListener('click', () => (menuAcik ? menuKapat({ gecmis: true, odak: true }) : menuAc()));
document.getElementById('menu-kapat').addEventListener('click', () => menuKapat({ gecmis: true, odak: true }));
menuPerde.addEventListener('click', e => { if (e.target === menuPerde) menuKapat({ gecmis: true, odak: true }); });
menuPanel.addEventListener('click', e => {
  const a = e.target.closest?.('a[href^="#"]');
  if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  const hedef = a.getAttribute('href'), simdi = location.hash || '#/';
  const ayni = hedef === simdi || (hedef === '#/' && simdi === '#');
  const gecmiste = menuAcik && !!history.state?.menu;
  menuKapat({ gecmis: false, odak: false });
  if (ayni) {
    if (gecmiste) history.back();
    yonlendir();
  } else if (gecmiste) {
    location.replace(hedef);
  } else {
    location.hash = hedef;
  }
});
document.addEventListener('keydown', e => {
  if (!menuAcik) return;
  if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); menuKapat({ gecmis: true, odak: true }); return; }
  if (e.key !== 'Tab') return;
  const odaklar = [...menuPanel.querySelectorAll('a, button')].filter(el => !el.hidden && !el.disabled);
  if (!odaklar.length) return;
  const ilk = odaklar[0], son = odaklar[odaklar.length - 1];
  if (e.shiftKey) {
    if (document.activeElement === ilk || !menuPanel.contains(document.activeElement)) { e.preventDefault(); son.focus(); }
  } else if (document.activeElement === son || !menuPanel.contains(document.activeElement)) {
    e.preventDefault(); ilk.focus();
  }
}, true);
// Zaten o adresteyken aynı adrese giden bağlantı (ör. oturum sonunda "Ana sayfaya dön", alt menüde "Bugün")
// hashchange üretmez; sayfa takılı kalırdı. Burada elle yeniden çizilir.
document.addEventListener('click', e => {
  const a = e.target.closest?.('a[href^="#"]');
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const hedef = a.getAttribute('href'), simdi = location.hash || '#/';
  if (hedef === simdi || (hedef === '#/' && simdi === '#')) setTimeout(yonlendir, 0);
});

document.getElementById('degistir').addEventListener('click', async () => {
  const gecmiste = menuAcik && !!history.state?.menu;
  menuKapat({ gecmis: false, odak: false });
  const id = S.profil?.id;
  localStorage.removeItem(PROFIL_ANAHTAR);
  const yazi = YAZMA.esitle(); // S.profil boşalmadan başlar
  S.profil = null; dilUygula();
  if (gecmiste) location.replace('#/secim'); else location.hash = '#/secim';
  // Aynı cihazı kullanan biri başka profile PIN'siz geçemesin: anahtar unutulur.
  // Gönderilmemiş kaydı varsa anahtar, kayıtlar gidene kadar kalır (internet gelince kuyruk gidip anahtar silinir).
  // Profil listesi internetsiz yüklenemediyse anahtarın varlığı PIN'li olduğunu gösterir.
  if (id && (S.profiller.find(p => p.id === id)?.pinli || localStorage.getItem(ANAHTAR_ON + id))) {
    cikisListesiYaz([...new Set([...cikisBekleyen(), id])]);
    yaziGonderilen.add(id);
    await yazi;
    yaziGonderilen.delete(id);
    if (kuyrukOku().length) await kuyruguGonder();
    cikisAnahtarlariniTemizle();
  }
});

// ---------- görünüm (açık / koyu) ----------
function temaDegistir() {
  const yeni = document.documentElement.dataset.tema === 'koyu' ? 'acik' : 'koyu';
  document.documentElement.dataset.tema = yeni;
  temaRengi();
  try { localStorage.setItem('ingDefterTema', yeni); } catch { /* özel mod */ }
}
// Telefonun üst çubuğu görünümle aynı renkte: style.css'teki --zemin
function temaRengi() {
  const renk = getComputedStyle(document.documentElement).getPropertyValue('--zemin').trim();
  if (renk) document.querySelector('meta[name=theme-color]')?.setAttribute('content', renk);
}
temaRengi();
document.querySelectorAll('[data-is]').forEach(b => b.addEventListener('click', () => {
  if (b.dataset.is === 'tema') return temaDegistir();
  if (b.dataset.is === 'profil') return document.getElementById('degistir').click();
}));
simgeleriYerlestir();

(async function basla() {
  ekrana(h('p', { class: 'bos' }, t('Yükleniyor…')));
  await reddedilenleriKurtar();
  cikisAnahtarlariniTemizle();
  try { await profilleriYukle(); } catch (err) {
    return ekrana(h('div', { class: 'kart' }, h('h2', {}, 'Bağlanılamadı'),
      h('p', {}, agHatasi(err) ? 'İnternet yok. Siteyi bu cihazda bir kez internetle açman gerekiyor, sonra internetsiz de çalışır.' : String(err.message || err)),
      h('button', { class: 'btn', onclick: () => location.reload() }, t('Tekrar dene'))));
  }
  const kayitli = localStorage.getItem(PROFIL_ANAHTAR);
  if (kayitli && S.profiller.some(p => p.id === kayitli) && !location.hash.startsWith('#/yonetici')) return profilSec(kayitli);
  yonlendir();
})();
