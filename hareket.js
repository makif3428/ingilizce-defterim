// Hareket: soru ve sayfa geçişi, doğru/yanlış tepkisi, puan sayacı, konfeti. app.js ve agac.js ortak kullanır.
// Hiçbiri girişi bekletmez; "hareketi azalt" açıkken hepsi kapalıdır ve son hal hemen görünür.
// Basma hissi ve şık tepkisi CSS'tedir (style.css / agac.css "hareket" bölümü).

const azalt = window.matchMedia('(prefers-reduced-motion: reduce)');
const oynar = () => !azalt.matches;
const EGRI = 'cubic-bezier(.16, 1, .3, 1)';

// iPhone'da :active (basınca küçülme) ancak bir dokunma dinleyicisi varsa çalışır
document.addEventListener('touchstart', () => {}, { passive: true });

// ---------- geçişler ----------
const gir = (el, x, y) => el.animate([{ opacity: 0, transform: `translate(${x}px, ${y}px)` }, { opacity: 1, transform: 'none' }], { duration: 220, delay: 70, easing: EGRI, fill: 'backwards' });

// Eski ekran hayalet olarak sola çıkar: tıklanamaz, ekran okuyucudan gizlidir ve kısa sürede silinir
function cikar(hayalet, ic, yon) {
  hayalet.setAttribute('aria-hidden', 'true');
  hayalet.setAttribute('inert', '');
  hayalet.classList.add('hayalet-ekran');
  ic.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-40 * yon}px)` }], { duration: 130, easing: 'ease-out', fill: 'forwards' });
  setTimeout(() => hayalet.remove(), 140);
}

// İlerleme çubuğu her ekranda yeniden çizilir: eski doluluktan yenisine uzar
export function cubukKaydir(eski, yeni) {
  const e = parseFloat(eski?.style.width), y = parseFloat(yeni?.style.width);
  if (!oynar() || !(y > 0) || !Number.isFinite(e) || e === y) return;
  yeni.style.transformOrigin = 'left';
  yeni.animate([{ transform: `scaleX(${e / y})` }, { transform: 'none' }], { duration: 300, easing: EGRI });
}

const UST = '.soru-ust, .yds-ust';
const SABIT = '.soru-ust, .yds-ust, .ilerleme-cubuk'; // soru değişirken yerinde kalır
let sonRota = null;

// ana'ya yeni ekranı koyar (koy) ve uygun geçişi oynatır
export function ekranGecisi(ana, koy) {
  document.querySelectorAll('body > .hayalet-ekran').forEach(x => x.remove());
  if (!oynar()) { koy(); sonRota = location.hash; return; }
  const soruMu = () => !!ana.querySelector(UST);
  const sonucMu = () => !!ana.querySelector('.seviye-buyuk');
  const eskiSoru = soruMu(), eskiSonuc = sonucMu();
  const eskiNo = ana.firstElementChild?.dataset.soru;
  const eskiCubuk = ana.querySelector('.ilerleme-cubuk i');
  // Eski ekranın yeri, içerik değişmeden ölçülür
  let kopya = null;
  if (eskiSoru || eskiSonuc) {
    const yer = ana.getBoundingClientRect(), bicim = getComputedStyle(ana);
    const bolum = ana.firstElementChild;
    const bb = bolum && getComputedStyle(bolum);
    kopya = { yer, dolgu: bicim.padding, bolum, stil: bb && { display: bb.display, flexDirection: bb.flexDirection, minHeight: bb.minHeight }, cocuklar: [...ana.childNodes] };
  }
  koy();
  const yukleniyor = ana.children.length === 1 && ana.firstElementChild.matches('p.bos');
  if (yukleniyor) return;
  const yeniSoru = soruMu(), yeniSonuc = sonucMu();
  const yeniNo = ana.firstElementChild?.dataset.soru;
  const rotaDegisti = location.hash !== sonRota;
  sonRota = location.hash;
  const soruGecisi = (eskiSoru && (yeniSoru || yeniSonuc)) || (eskiSonuc && yeniSoru);

  if (soruGecisi) {
    // Aynı sorunun yeniden çizimi (YDS denemesinde şık seçmek) geçiş sayılmaz
    if (eskiNo !== undefined && eskiNo === yeniNo) return;
    const yon = Number(yeniNo) < Number(eskiNo) ? -1 : 1;
    const hayalet = document.createElement('div');
    const ic = document.createElement('main');
    Object.assign(ic.style, { position: 'absolute', margin: '0', maxWidth: 'none', left: kopya.yer.left + 'px', top: kopya.yer.top + 'px', width: kopya.yer.width + 'px', padding: kopya.dolgu });
    ic.append(...kopya.cocuklar);
    if (kopya.stil) Object.assign(kopya.bolum.style, kopya.stil);
    hayalet.append(ic);
    if (yeniSoru) ic.querySelectorAll(SABIT).forEach(x => { x.style.visibility = 'hidden'; });
    document.body.append(hayalet);
    cikar(hayalet, ic, yon);
    const bolum = ana.firstElementChild;
    for (const c of bolum?.children || []) if (!yeniSoru || !eskiSoru || !c.matches(SABIT)) gir(c, 24 * yon, 0);
    cubukKaydir(eskiCubuk, ana.querySelector('.ilerleme-cubuk i'));
    return;
  }
  // Sayfa geçişi: başka adrese ya da sayfadan soruya/sonuca. Bugün sayfasının kendi giriş hareketi varsa karışılmaz.
  if ((rotaDegisti || (yeniSoru && !eskiSoru)) && !ana.querySelector(':scope > .gir')) for (const c of ana.children) gir(c, 0, 10);
}

// Tam ekran (görev testi, gölge kök): önceki soru sola çıkar; yeni soru kendi CSS hareketiyle sağdan gelir
export function tamEkranGecisi(kok, kap, koy) {
  kok.querySelectorAll('.hayalet-ekran').forEach(x => x.remove());
  const eski = kap.firstElementChild, ust = kap.scrollTop;
  const eskiCubuk = kap.querySelector('.tam-ust .cubuk i');
  const soruydu = !!eski?.querySelector('.test');
  koy();
  if (!oynar() || !soruydu || !kap.querySelector('.test, .sonuc')) return;
  const hayalet = document.createElement('div');
  hayalet.className = 'ekran';
  hayalet.append(eski);
  eski.querySelector('.tam-ust').style.visibility = 'hidden';
  kok.append(hayalet);
  hayalet.scrollTop = ust;
  cikar(hayalet, eski, 1);
  cubukKaydir(eskiCubuk, kap.querySelector('.tam-ust .cubuk i'));
}

// ---------- doğru / yanlış ----------
// Yazmalı soruda giriş kutusu: doğruysa zıplar ve tik çizilir, yanlışsa sallanır
export function tepki(girdi, dogru) {
  if (!girdi) return;
  girdi.classList.add(dogru ? 'tepki-dogru' : 'tepki-yanlis');
  if (!dogru || !girdi.offsetParent) return;
  const tik = document.createElement('span');
  tik.className = 'tik-uc';
  tik.setAttribute('aria-hidden', 'true');
  girdi.parentElement.style.position = 'relative';
  Object.assign(tik.style, { left: girdi.offsetLeft + girdi.offsetWidth - 50 + 'px', top: girdi.offsetTop + girdi.offsetHeight / 2 - 20 + 'px' });
  girdi.after(tik);
}

// ---------- puan sayacı ----------
// "7/10", "%80", "80%" sıfırdan sayarak yükselir; sayı ile başlamayan ("B1") olduğu gibi kalır.
// Ekran okuyucu yalnız son hâli okur.
export function say(el) {
  const son = el?.textContent || '';
  const m = son.match(/^(%?)(\d+)([\s\S]*)$/);
  if (!oynar() || !m || !Number(m[2])) return;
  const gorunen = document.createElement('span'), gizli = document.createElement('span');
  gorunen.setAttribute('aria-hidden', 'true');
  gorunen.textContent = `${m[1]}0${m[3]}`;
  gizli.className = 'gizli-yazi';
  gizli.textContent = son;
  el.replaceChildren(gorunen, gizli);
  const sure = 800;
  let basla = null;
  const bitir = () => { if (gorunen.parentNode === el) el.textContent = son; };
  const adim = zaman => {
    if (gorunen.parentNode !== el) return;
    basla ??= zaman;
    const o = Math.min(1, (zaman - basla) / sure);
    if (o >= 1) return bitir();
    gorunen.textContent = `${m[1]}${Math.round(Number(m[2]) * (1 - (1 - o) ** 3))}${m[3]}`;
    requestAnimationFrame(adim);
  };
  requestAnimationFrame(adim);
  setTimeout(bitir, sure + 150); // sekme arkadaysa kare gelmez
}

// ---------- konfeti ----------
const RENKLER = ['--ana', '--dogru', '--h2', '--h8', '--h6', '--h3'];
export function konfeti(kap = document.body) {
  if (!oynar()) return;
  const kutu = document.createElement('div');
  kutu.setAttribute('aria-hidden', 'true');
  kutu.style.cssText = 'position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:90';
  kap.append(kutu);
  const g = window.innerWidth, y = window.innerHeight;
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('i');
    p.style.cssText = `position:absolute;left:50%;top:32%;width:8px;height:12px;border-radius:2px;background:var(${RENKLER[i % RENKLER.length]})`;
    kutu.append(p);
    const x = (Math.random() - 0.5) * Math.min(g, 560), tepe = -(40 + Math.random() * 150), don = (Math.random() - 0.5) * 720;
    p.animate([
      { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
      { transform: `translate(${x * 0.7}px, ${tepe}px) rotate(${don / 2}deg)`, opacity: 1, offset: 0.35, easing: 'cubic-bezier(.4, 0, 1, 1)' },
      { transform: `translate(${x}px, ${tepe + y * 0.4}px) rotate(${don}deg)`, opacity: 0 },
    ], { duration: 1100 + Math.random() * 500, delay: Math.random() * 120, easing: 'cubic-bezier(.2, .7, .4, 1)', fill: 'both' });
  }
  setTimeout(() => kutu.remove(), 1900);
}
