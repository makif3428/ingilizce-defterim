// Görevler: seviye > konu hattı > görev durağı (hat haritası). Ders, detaylı ders ve test tam ekran açılır.
// Tek başına (agac.html) ya da sitenin Görevler sekmesinde (kitapAc, app.js) çalışır.
import { t, dilKod } from './dil.js?v=11';
import { KAYNAKLAR, BOLUMLER, GOREVLER } from './agac-veri.js?v=3';
import { kilitKur } from './kilit.js?v=5';
import { simge, simgeli } from './simge.js?v=1';
import { ESLEME } from './agac-esleme.js?v=3';
import { YENI_SORULAR } from './agac-sorular.js?v=15';
import { DERSLER } from './agac-dersler.js?v=8';
import { DETAYLI_DERSLER } from './agac-detayli.js?v=7';
import { DINLEME_SORULARI } from './agac-dinleme.js?v=2';
import { turKur, sonucEkle, soruAtla, testSonucu, enIyiSec, dikteSonucu } from './agac-test.js?v=3';
import { SEVIYELER, TUM_SORULAR } from './sorular.js?v=21';
import { ceviriNormal, ceviriEsit, yazNormal, yakinCevap, yazimHatasi, bilinenKur, cumleyeBenziyor, kesinGramerHatasi } from './ceviri.js?v=13';
import { DESTELER } from './desteler.js?v=7';
import { MESLEKI_DESTELER } from './mesleki.js?v=6';
import { tamEkranGecisi, tepki, say, konfeti } from './hareket.js?v=1';

// ---------- yardımcılar ----------
function h(etiket, ozellik = {}, ...cocuklar) {
  const el = document.createElement(etiket);
  for (const [k, v] of Object.entries(ozellik)) {
    if (v === null || v === undefined || v === false) continue;
    if (k.startsWith('on')) {
      el.addEventListener(k.slice(2), v);
    } else {
      el.setAttribute(k, v);
    }
  }
  for (const c of cocuklar.flat()) {
    if (c === null || c === undefined || c === false) continue;
    el.append(...(c.nodeType ? [c] : simgeli(c)));
  }
  return el;
}
const GOREV = Object.fromEntries(GOREVLER.map(g => [g.id, g]));
const BOLUM = Object.fromEntries(BOLUMLER.map(b => [b.id, b]));

// ---------- soruları görevlere dağıt ----------
const gramerSorulari = [
  ...TUM_SORULAR.map(q => ({ ...q, kay: 'pratik' })),
];
// Seviye sınavının (SBS) soruları görevlere girmez: sınavda sorulan soru önceden görülmüş olmasın.
const gorevSorulari = Object.fromEntries(GOREVLER.map(g => [g.id, []]));
for (const q of gramerSorulari) {
  const hedef = GOREV[ESLEME[q.id]] ? ESLEME[q.id] : GOREVLER.find(g => g.eski === q.konu)?.id;
  if (hedef) gorevSorulari[hedef].push(q);
}
// Sitede olmayan görevler için yazılan sorular (agac-sorular.js, her biri kendi görevini taşır)
for (const q of YENI_SORULAR) {
  if (gorevSorulari[q.gorev]) gorevSorulari[q.gorev].push({ ...q, kay: 'yeni' });
}

// Sesli dinleme soruları (#64): yalnız ses köprüsü varken (sitede) teste girer
const dinlemeSorulari = Object.fromEntries(GOREVLER.map(g => [g.id, []]));
for (const q of DINLEME_SORULARI) dinlemeSorulari[q.gorev]?.push({ ...q, kay: 'dinleme' });

// ---------- ilerleme ----------
// ilerleme[gorevId] = { tamam, enIyi, son, toplam, tarih }
// Sitede: cevaplar ve görev sonuçları window.ingKopru üzerinden sitenin kendi kaydına gider. Tek başına: bu tarayıcıda.
let kopru = null;
const ILERLEME_ANAHTAR = 'agacTaslak.ilerleme';
let ilerleme = {}, izler = {};
let yeniBiten = null; // testi az önce geçilen görev: durağı bir kez canlanır
let profilSeviye = null;
const tamamMi = id => !!ilerleme[id]?.tamam;
const kilit = kilitKur({ tamamMi, profilSeviye: () => profilSeviye });
const durum = kilit.durum;
function ilerlemeKaydet() { if (!kopru) localStorage.setItem(ILERLEME_ANAHTAR, JSON.stringify(ilerleme)); }

// ---------- seçim ----------
// secim = { sev, hat, acik }: görünen seviye, açık konu hattı, açık görev kutusu.
// Dışarıdan (İlerleme, Tekrar, Bugün) { tur: 'gorev', id } yazılır; o görevin hattı ve kutusu açılır.
const ESKI_ANAHTAR = 'agacTaslak.secim2';
const secimAnahtari = () => { const pid = kopru?.profilId?.(); return pid ? `${ESKI_ANAHTAR}.${pid}` : ESKI_ANAHTAR; };
let secim = {};
const GENIS = window.matchMedia('(min-width: 960px)');
const hatNo = b => BOLUMLER.findIndex(x => x.id === b) + 1;
const hatRengi = b => `--hat:var(--h${hatNo(b)})`;
const rozet = b => h('span', { class: 'rozet-hat', style: hatRengi(b) }, String(hatNo(b)));
const izCiz = l => (l?.length ? h('span', { class: 'iz', role: 'img', 'aria-label': t('Son {0} cevabın {1} tanesi doğru', [l.length, l.filter(Boolean).length]) }, l.map(d => h('i', { class: d ? '' : 'y' }))) : null);
const biten = l => l.filter(g => tamamMi(g.id)).length;
const siradaki = (b, sev) => kilit.hat(b, sev).find(g => durum(g.id) === 'acik')?.id || null;
// Seviyede açık duracak hat: yarım kalmış olan, yoksa bitmemiş ilk hat
function ilkHat(sev) {
  const tum = BOLUMLER.map(b => [b.id, kilit.hat(b.id, sev)]).filter(x => x[1].length), acik = tum.filter(x => kilit.hatAcik(x[0], sev)), l = acik.length ? acik : tum;
  return (l.find(x => biten(x[1]) && biten(x[1]) < x[1].length) || l.find(x => biten(x[1]) < x[1].length) || l[0])[0];
}
function sec(yeni, odak = null) {
  secim = { ...secim, ...yeni };
  localStorage.setItem(secimAnahtari(), JSON.stringify(secim));
  ciz();
  if (odak) kok.querySelector(odak)?.focus({ preventScroll: true });
}
const goreveGit = (id, kaydir = true) => {
  sec({ sev: GOREV[id].sev, hat: GOREV[id].b, acik: id });
  if (kaydir) kok.querySelector(`[data-gorev-id="${id}"]`)?.scrollIntoView({ block: 'center' });
};

// ---------- Görevler ekranı ----------
let kok, liste, ekranKap;

// Durağın kutusu: ders, test, detaylı ders
function gorevKutusu(g, kapali) {
  const d = durum(g.id), kayit = ilerleme[g.id], onKosul = kapali ? [] : kilit.sebep(g.id);
  const oneri = d === 'acik' ? g.on.filter(([o, tur]) => tur !== 's' && !kilit.gecildi(o)).map(([o]) => o) : [];
  const dugme = (ad, is, sinif = '') => h('button', { type: 'button', class: ('btn ' + sinif).trim(), onclick: is }, ad);
  // Kilitli ön koşulun da ön koşulu varsa zincirin çözülebilen ilk görevi
  const ilkAcik = id => { const s = kilit.sebep(id); return s.length ? ilkAcik(s[0]) : id; };
  const onu = onKosul.length ? ilkAcik(onKosul[0]) : null;
  return h('div', { class: 'ayrinti' },
    h('p', {}, g.ogretir), h('p', { class: 'ornek', lang: 'en' }, g.ornek),
    kayit ? h('p', { class: 'ikinci sayi' }, d === 'tamam' ? t('En iyi {0}/{1}', [kayit.enIyi, kayit.enIyiToplam || kayit.toplam]) : t('Son deneme {0}/{1}', [kayit.son, kayit.toplam])) : null,
    onu ? h('div', { class: 'aktarma' }, h('span', {}, t('Önce:')), rozet(GOREV[onu].b), h('span', {}, GOREV[onu].ad), dugme(t('Ona git'), () => goreveGit(onu), 'ikincil')) : null,
    oneri.length ? h('p', { class: 'ikinci' }, t('Şunu önce çözersen kolaylaşır: ') + oneri.map(o => GOREV[o].ad).join(', ')) : null,
    d === 'kilitli' ? null : h('div', { class: 'dugmeler' }, d === 'tamam'
      ? [dugme(t('Tekrar çöz'), () => testBaslat(g.id)), dugme(t('Dersi gör'), () => dersGoster(g, 0), 'ikincil')]
      : [dugme(t('Derse başla'), () => dersGoster(g, 0)), dugme(t('Teste geç'), () => testBaslat(g.id), 'ikincil')]),
    h('button', { type: 'button', class: 'bag detay-ac', onclick: () => detayGoster(g) }, t('Detaylı ders'), simge('ileri')));
}

function duraklar(b, sev) {
  const l = kilit.hat(b, sev), kapali = !kilit.hatAcik(b, sev), c = kilit.simdiSev();
  const ust = SEVIYELER[SEVIYELER.indexOf(sev) + 1], alt = kilit.hat(b, c), sira = siradaki(b, sev);
  const yolDugmesi = (yazi, hedefSev, ek) => h('button', { type: 'button', class: 'bag konu-yol', onclick: () => sec({ sev: hedefSev, hat: b, acik: null }) }, yazi, ek, simge('ileri'));
  const yol = kapali && alt.length && !kilit.hatBitti(b, c) && SEVIYELER.indexOf(sev) === SEVIYELER.indexOf(c) + 1
    ? yolDugmesi(t('Önce {0} konusu: ', [c]), c, h('span', { class: 'sayi' }, `${biten(alt)}/${alt.length}`))
    : ust && kilit.hatBitti(b, sev) && kilit.hatAcik(b, ust) && kilit.hat(b, ust).length && !kilit.hatBitti(b, ust) ? yolDugmesi(t('{0} ile devam et', [ust]), ust) : null;
  return [kapali ? yol : null, h('div', { class: 'istasyonlar', style: hatRengi(b) }, l.map((g, i) => {
    const d = durum(g.id), acik = secim.acik === g.id, s = g.id === sira ? 'siradaki' : d;
    return h('div', { class: `ist ${s}${i ? '' : ' ilk-ist'}${i === l.length - 1 ? ' son-ist' : ''}${g.id === yeniBiten ? ' yeni' : ''}`, style: '--i:' + i },
      h('button', { type: 'button', class: 'ist-dugme', 'data-gorev-id': g.id, 'aria-expanded': String(acik), onclick: () => sec({ acik: acik ? '' : g.id }, `[data-gorev-id="${g.id}"]`) },
        h('span', { class: 'ist-im' }, d === 'tamam' ? simge('tik') : null),
        h('span', {}, h('b', {}, g.ad), h('span', { class: 'gizli-yazi' }, ' ' + { tamam: t('bitti'), siradaki: t('sıradaki'), kilitli: t('kilitli'), acik: t('açık') }[s])),
        d === 'kilitli' ? (kapali ? null : simge('kilit')) : izCiz(izler[g.id])),
      acik ? gorevKutusu(g, kapali) : null);
  })), kapali ? null : yol];
}

const EK = { in: { A1: "'in", A2: "'nin", B1: "'in", B2: "'nin", C1: "'in" }, e: { A1: "'e", A2: "'ye", B1: "'e", B2: "'ye", C1: "'e" } };
const ekli = (sev, ek) => (dilKod() === 'en' ? sev : sev + EK[ek][sev]);

function ciz() {
  const genis = GENIS.matches, sevler = SEVIYELER.filter(s => GOREVLER.some(g => g.sev === s));
  const c = kilit.simdiSev();
  if (!sevler.includes(secim.sev)) secim.sev = c;
  const sev = secim.sev;
  if (secim.hat == null || (genis && !secim.hat) || (secim.hat && !kilit.hat(secim.hat, sev).length)) { secim.hat = ilkHat(sev); secim.acik = null; }
  if (genis && secim.acik == null) secim.acik = siradaki(secim.hat, sev) || '';
  const hatlar = BOLUMLER.filter(b => kilit.hat(b.id, sev).length);
  const kapali = !kilit.sevAcik(sev), acikVar = kapali && hatlar.some(b => kilit.erken(b.id, sev)), say = kilit.sevSay(c);
  liste.replaceChildren(...[
    h('h1', {}, t('Görevler')),
    h('div', { class: 'seviyeler', role: 'group', 'aria-label': t('Seviye') }, sevler.map(x => {
      const l = GOREVLER.filter(g => g.sev === x), n = biten(l), k = !kilit.sevAcik(x) && !n && !BOLUMLER.some(b => kilit.hat(b.id, x).length && kilit.erken(b.id, x));
      return h('button', { type: 'button', 'data-sev': x, 'aria-current': x === sev ? 'true' : null, 'aria-label': t('{0}, {1} görevden {2} tanesi bitti', [x, l.length, n]) + (k ? ', ' + t('kilitli') : ''),
        onclick: () => sec({ sev: x, hat: null, acik: null }, `[data-sev="${x}"]`) }, h('b', {}, x), k ? simge('kilit') : h('span', { class: 'sayi' }, `${n}/${l.length}`), h('i', { style: '--p:' + n / l.length }));
    })),
    kapali ? h('div', { class: 'sev-kilit' }, h('span', {}, acikVar ? t('{0} tamamı için {1}: ', [ekli(sev, 'in'), c]) : t('Önce {0}: ', [c]), h('b', { class: 'sayi' }, `${say.biten}/${say.gerek}`)),
      h('button', { type: 'button', class: 'btn ikincil', onclick: () => sec({ sev: c, hat: null, acik: null }) }, dilKod() === 'en' ? t('{0} seviyesine git', [c]) : `${ekli(c, 'e')} git`)) : null,
    h('div', { class: 'gorev-duzen' },
      h('ul', { class: 'satirlar hat-liste' }, hatlar.map((x, i) => {
        const l = kilit.hat(x.id, sev), acik = secim.hat === x.id, kp = !kilit.hatAcik(x.id, sev), er = !kp && kapali, sira = siradaki(x.id, sev);
        return h('li', { class: kp ? 'kapali' : '', style: hatRengi(x.id) + ';--i:' + i },
          h('button', { type: 'button', class: 'hat-satir', 'data-hat': x.id, 'aria-current': genis && acik ? 'true' : null, 'aria-expanded': genis ? null : String(acik),
            onclick: () => sec({ hat: acik && !genis ? '' : x.id, acik: null }, `[data-hat="${x.id}"]`) },
            rozet(x.id), h('b', {}, x.ad),
            h('span', { class: 'ikinci sag' }, er ? h('span', { class: 'ust-etiket' }, t('Bir üst seviye')) : null, kp ? [simge('kilit'), h('span', { class: 'gizli-yazi' }, t('kilitli'))] : null,
              kp && !biten(l) ? null : h('span', { class: 'sayi' }, `${biten(l)}/${l.length}`)),
            acik && !genis ? null : h('span', { class: 'serit' + (l.length === 1 ? ' tekli' : ''), 'aria-hidden': 'true' }, l.map(g => h('i', { class: 'nokta ' + (g.id === sira ? 'siradaki' : durum(g.id)) })))),
          acik && !genis ? duraklar(x.id, sev) : null);
      })),
      genis ? h('div', { class: 'hat-ayrinti' + (kilit.hatAcik(secim.hat, sev) ? '' : ' kapali') }, h('div', { class: 'hat-bas' }, rozet(secim.hat), h('h2', {}, BOLUM[secim.hat].ad)), duraklar(secim.hat, sev)) : null),
    h('section', { class: 'diger' }, h('h2', {}, t('Diğer')), h('ul', { class: 'satirlar' },
      [['#/okuma', 'kelimeler', t('Okuma metinleri')], ['#/kelimeler', 'kelimeler', t('Kelime desteleri')], !kopru?.meslekiAcik || kopru.meslekiAcik() ? ['#/mesleki', 'gorevler', t('Mesleki dil')] : null].filter(Boolean)
        .map(([adres, s, ad]) => h('li', {}, h('a', { class: 'satir', href: adres }, h('span', { class: 'orta' }, h('b', {}, ad)), simge('ileri'))))),
      h('details', {}, h('summary', { class: 'satir' }, h('span', { class: 'orta' }, h('b', {}, t('Kaynaklar')))),
        h('ul', { class: 'kaynaklar' }, Object.entries(KAYNAKLAR).map(([kisa, k]) => h('li', {}, h('b', {}, kisa), ' ', k.url ? h('a', { href: k.url, target: '_blank', rel: 'noopener' }, k.ad) : k.ad, h('div', { class: 'ikinci' }, k.ne)))))),
  ].flat().filter(Boolean));
}

// ---------- tam ekran: ders, detaylı ders, test, sonuç ----------
let testSuruyor = false, acanGorev = null;
const ekranAcik = () => !!ekranKap?.isConnected && !ekranKap.hidden;
document.addEventListener('keydown', e => { if (e.key === 'Escape' && ekranAcik()) ekranKapat(); });
// Telefonun geri tuşu sayfadan çıkarmaz, yalnız bu ekranı kapatır
window.addEventListener('popstate', () => { if (ekranAcik() && !ekranKapat(true)) history.pushState({ kitap: true }, ''); });
GENIS.addEventListener('change', () => { if (liste?.isConnected) ciz(); });

function ekranKapat(geriTusu = false) {
  if (testSuruyor && !confirm(t('Testten çıkmak istediğine emin misin? Bu deneme kaydedilmez.'))) return false;
  testSuruyor = false;
  kopru?.ses?.sus();
  ekranKap.hidden = true;
  ekranKap.replaceChildren();
  liste.inert = false;
  document.documentElement.style.overflow = '';
  if (!geriTusu && history.state?.kitap) history.back();
  izler = kopru?.sonCevaplar?.() || {};
  ciz();
  const hedef = acanGorev && kok.querySelector(`[data-gorev-id="${acanGorev}"]`);
  hedef?.focus({ preventScroll: true });
  hedef?.scrollIntoView({ block: 'nearest' });
  setTimeout(() => { yeniBiten = null; }, 1500);
  return true;
}
function tamEkran(g, { orta = null, sag = null, govde, alt = null, altKap = null, sinif = '' }) {
  kopru?.ses?.sus();
  if (ekranKap.hidden) { ekranKap.hidden = false; history.pushState({ kitap: true }, ''); }
  acanGorev = g.id;
  liste.inert = true;
  document.documentElement.style.overflow = 'hidden';
  const pencere = h('div', { class: ('tam ' + sinif).trim(), role: 'dialog', 'aria-modal': 'true', 'aria-label': g.ad, tabindex: '-1', style: hatRengi(g.b) },
    h('div', { class: 'tam-ust' }, h('button', { type: 'button', class: 'kapat', 'aria-label': t('Kapat'), onclick: () => ekranKapat() }, simge('kapat')), orta || h('span', { class: 'bosluk-doldur' }), sag),
    h('div', { class: 'tam-govde' }, govde),
    altKap || (alt ? h('div', { class: 'tam-alt' }, alt) : null));
  tamEkranGecisi(kok, ekranKap, () => {
    ekranKap.replaceChildren(pencere);
    ekranKap.scrollTop = 0;
  });
  if (!pencere.contains(kok.activeElement)) pencere.focus({ preventScroll: true });
}
// Odak açık ekranın içinde kalır
function odakTuzagi(e) {
  if (e.key !== 'Tab') return;
  const l = [...ekranKap.querySelectorAll('a[href], button, input, textarea')].filter(el => !el.disabled && !el.hidden && el.offsetParent !== null);
  if (!l.length) return e.preventDefault();
  const ilk = l[0], son = l[l.length - 1], simdi = kok.activeElement;
  if (e.shiftKey && (simdi === ilk || !l.includes(simdi))) { e.preventDefault(); son.focus(); }
  else if (!e.shiftKey && (simdi === son || !l.includes(simdi))) { e.preventDefault(); ilk.focus(); }
}

function karistir(dizi) {
  const a = dizi.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
// Sitenin İngilizce cevaplarında ve kelime destelerinde geçen kelimeler (ilk kullanımda kurulur).
// Çeviride "beatiful" yazım hatasıdır, ama "like" yerine "likes" gerçek bir kelimedir: hoş görülmez.
let bilinenKume = null;
const bilinenKelimeler = () => (bilinenKume ||= bilinenKur([...TUM_SORULAR, ...YENI_SORULAR], [...DESTELER, ...MESLEKI_DESTELER]));
const ceviriYazim = (q, cevap) => (q.t === 'cevir' ? yazimHatasi(cevap, q.a, ceviriNormal, true, bilinenKelimeler()) : null);
function dogruMu(q, cevap) {
  if (q.t === 'mc') return cevap === q.a;
  if (q.t === 'cevir') return q.a.some(k => ceviriEsit(k, cevap)) || !!ceviriYazim(q, cevap);
  return q.a.some(k => yazNormal(k) === yazNormal(cevap));
}
const dogruMetin = q => (q.t === 'mc' ? q.c[q.a] : q.a[0]);


function soruCumlesi(s) {
  const p = h('p', { class: 'soru-metin' });
  String(s).split('___').forEach((parca, i, l) => { p.append(parca); if (i < l.length - 1) p.append(h('span', { class: 'bosluk' }, '\u00a0')); });
  return p;
}

// Detaylı ders (agac-detayli.js): kendi sayfası
function detayGoster(g) {
  testSuruyor = false;
  const d = DETAYLI_DERSLER[g.id], kilitli = durum(g.id) === 'kilitli';
  const govde = h('article', { class: 'detay' },
    h('div', { class: 'hat-bas' }, rozet(g.b), h('h1', {}, g.ad)),
    (d?.bolumler || []).map(b => h('section', {},
      h('h2', {}, b.baslik),
      b.metin ? String(b.metin).split(/\n\n+/).map(p => h('p', { class: 'ders-metin' }, vurgula(p))) : null,
      b.ornekler?.length ? h('div', { class: 'ders-ornekler' }, b.ornekler.map(o => h('div', { class: 'ders-ornek' }, h('span', { class: 'tr' }, vurgula(o.tr)), h('span', { class: 'en' }, vurgula(o.en))))) : null,
      b.not ? h('p', { class: 'ders-not' }, vurgula(b.not)) : null)),
    d ? null : h('p', {}, t('Bu görevin detaylı dersi yakında burada olacak. Şimdilik kural özetiyle ve görevin kendi dersiyle çalışabilirsin.')));
  tamEkran(g, { govde, alt: h('div', { class: 'dugmeler' }, h('button', { type: 'button', class: 'btn ikincil', onclick: () => ekranKapat() }, t('Görevlere dön')), h('span', { class: 'bosluk-doldur' }),
    kilitli ? null : h('button', { type: 'button', class: 'btn', onclick: () => testBaslat(g.id) }, t('Teste geç'))) });
}

// Ders: testten önce kart kart anlatım (agac-dersler.js)
// [[...]] içini renkli vurgular
function vurgula(metin) {
  return String(metin).split(/\[\[(.+?)\]\]/).map((p, i) => (i % 2 ? h('mark', { class: 'vurgu' }, p) : p));
}
function dersGoster(g, i) {
  testSuruyor = false;
  const ders = DERSLER[g.id];
  const kart = ders[i];
  const son = i === ders.length - 1;
  const ileri = h('button', { type: 'button', class: 'btn', onclick: () => (son ? testBaslat(g.id) : dersGoster(g, i + 1)) }, son ? t('Teste başla') : t('Devam'));
  let deneKalan = kart.dene ? kart.dene.length : 0;
  if (deneKalan) ileri.disabled = true;
  const deneSorusu = q => {
    const ipucu = h('div', { class: 'geri-bildirim', 'aria-live': 'polite' });
    const siklar = h('div', { class: 'siklar-btn yan' }, karistir(q.c.map((_, j) => j)).map(j => h('button', {
      type: 'button',
      class: 'sik',
      onclick: e => {
        const dogru = j === q.a;
        e.currentTarget.classList.add('secilen', dogru ? 'dogru' : 'yanlis');
        if (dogru) {
          siklar.querySelectorAll('.sik').forEach(b => { b.disabled = true; });
          ipucu.className = 'geri-bildirim dogru';
          ipucu.replaceChildren(h('b', {}, t('Doğru. ')), q.ipucu);
          if (--deneKalan === 0) { ileri.disabled = false; ileri.focus(); }
        } else {
          e.currentTarget.disabled = true;
          ipucu.className = 'geri-bildirim yanlis';
          ipucu.replaceChildren(h('b', {}, t('Bir daha dene. ')), q.ipucu);
        }
      },
    }, q.c[j])));
    return h('div', { class: 'dene' }, soruCumlesi(q.s), siklar, ipucu);
  };
  const govde = h('div', { class: 'ders' },
    h('h1', { class: 'ders-baslik' }, kart.baslik),
    kart.metin ? h('p', { class: 'ders-metin' }, vurgula(kart.metin)) : null,
    kart.ornekler ? h('div', { class: 'ders-ornekler' }, kart.ornekler.map(o => h('div', { class: 'ders-ornek' },
      h('span', { class: 'tr' }, vurgula(o.tr)), h('span', { class: 'en' }, vurgula(o.en))))) : null,
    kart.tablo ? h('div', { class: 'ders-tablo' }, kart.tablo.map(r => h('div', { class: 'ders-satir' },
      h('div', { class: 'ozne' }, h('b', {}, r.ozne), h('small', {}, r.tr)),
      h('div', { class: 'fiil' }, r.fiil),
      h('div', { class: 'en' }, vurgula(r.ornek))))) : null,
    kart.not ? h('p', { class: 'ders-not' }, vurgula(kart.not)) : null,
    kart.hatalar ? h('div', { class: 'ders-hatalar' }, kart.hatalar.map(x => h('div', { class: 'ders-hata' },
      h('div', { class: 'yanlis-cumle' }, h('span', { class: 'isaret' }, '✕'), h('span', {}, x.yanlis)),
      h('div', { class: 'dogru-cumle' }, h('span', { class: 'isaret' }, '✓'), h('span', {}, vurgula(x.dogru))),
      h('p', { class: 'kucuk' }, vurgula(x.neden))))) : null,
    kart.dene ? kart.dene.map(deneSorusu) : null,
    null);
  tamEkran(g, {
    orta: h('ol', { class: 'duraklar', style: hatRengi(g.b), 'aria-label': t('Ders · {0}/{1}', [i + 1, ders.length]) },
      ders.map((_, j) => h('li', { class: j < i ? 'gecti' : j === i ? 'simdi' : '' }, h('i', {}))), h('li', { class: 'test-durak' }, h('i', {}), h('span', {}, t('Test')))),
    govde,
    alt: h('div', { class: 'dugmeler' },
      i > 0 ? h('button', { type: 'button', class: 'btn ikincil', onclick: () => dersGoster(g, i - 1) }, t('Geri')) : null,
      !son ? h('button', { type: 'button', class: 'bag', onclick: () => testBaslat(g.id) }, t('Dersi atla')) : null,
      h('span', { class: 'bosluk-doldur' }), ileri),
  });
  if (!ileri.disabled) ileri.focus({ preventScroll: true });
}

// 2. Test: sorular tek tek, yanlışlar sonda bir kez daha
function testBaslat(id) {
  testSuruyor = true;
  const g = GOREV[id];
  soruGoster(g, turKur(gorevSorulari[id], kopru?.ses ? dinlemeSorulari[id] : [], karistir));
}

function soruGoster(g, ts) {
  const q = ts.sira[ts.i];
  const kalan = ts.sira.length;
  let cevaplandi = false, kararBekliyor = false;
  const geri = h('div', { class: 'geri-bildirim', 'aria-live': 'polite' });
  const ileri = h('button', { type: 'button', class: 'btn', hidden: '', onclick: () => sonraki() }, t('Devam'));
  let kontrolBtn = null;

  function kaydetVeGoster(dogru, cevap, girdi, yazim = null) {
    if (cevaplandi) return;
    cevaplandi = true;
    kararBekliyor = false;
    const azKaldi = !dogru && q.t === 'yaz' && !q.ses && yakinCevap(cevap, q.a, yazNormal, false);
    if (kopru) kopru.cevap(q, dogru, q.t === 'mc' ? q.c[cevap] : cevap, { tekrar: ts.tekrar, gorev: g.id });
    sonucEkle(ts, q, dogru);
    if (atlaDugmesi) atlaDugmesi.hidden = true;
    if (girdi) girdi.disabled = true;
    if (kontrolBtn) kontrolBtn.hidden = true;
    tepki(girdi, dogru);
    govde.querySelectorAll('.sik').forEach((b, yer) => {
      const i = sira[yer];
      b.disabled = true;
      if (i === cevap) b.classList.add('secilen');
      if (i === q.a) b.classList.add('dogru');
      else if (i === cevap) b.classList.add('yanlis');
    });
    cubuk.className = `tam-alt ${dogru ? 'd' : 'y'}`;
    geri.className = `geri-bildirim ${dogru ? 'dogru' : 'yanlis'}`;
    geri.replaceChildren(...[
      h('b', { class: 'sonuc-bas' }, simge(dogru ? 'tik' : 'kapat'), dogru ? t('Doğru') : t('Yanlış')),
      !dogru && !(q.ses && q.t === 'yaz') ? h('div', {}, t('Doğrusu: '), h('b', {}, dogruMetin(q))) : null,
      q.ses ? h('div', {}, t('Cümle: '), h('b', { lang: 'en' }, q.ses)) : null,
      yazim ? h('div', { class: 'kucuk' }, t('Küçük bir yazım farkı var. Doğru yazımı: '), h('b', {}, yazim)) : null,
      azKaldi ? h('div', { class: 'kucuk' }, t('Çok yaklaştın! Ama burada tek harf bile kuralın kendisi olabiliyor (began / begun gibi), o yüzden yanlış sayıldı.')) : null,
      q.ac ? h('div', { class: 'kucuk' }, q.ac) : null].filter(Boolean));
    ileri.hidden = false;
    ileri.focus();
  }

  function bitir(cevap, girdi) {
    if (cevaplandi || kararBekliyor) return;
    if (q.ses && q.t === 'yaz') {
      const s = dikteSonucu(q, cevap, bilinenKelimeler());
      return kaydetVeGoster(s.dogru, cevap, girdi, s.yazim);
    }
    if (q.t === 'cevir') {
      if (q.a.some(k => ceviriEsit(k, cevap))) return kaydetVeGoster(true, cevap, girdi);
      const yazim = ceviriYazim(q, cevap);
      if (yazim) return kaydetVeGoster(true, cevap, girdi, yazim);
      if (kesinGramerHatasi(cevap, q.a) || !cumleyeBenziyor(cevap, q.a)) return kaydetVeGoster(false, cevap, girdi);
      kararBekliyor = true;
      if (girdi) girdi.disabled = true;
      if (kontrolBtn) kontrolBtn.hidden = true;
      geri.className = 'geri-bildirim';
      cubuk.className = 'tam-alt k';
      geri.replaceChildren(...[
        h('b', {}, t('Bu cevap listemde yok. Örnek doğru cevap:')),
        h('div', { class: 'ornek-cevap' }, q.a[0]),
        q.a.length > 1 ? h('div', { class: 'kucuk soluk' }, t('Başka doğrular: ') + q.a.slice(1, 3).join(' · ')) : null,
        h('p', { class: 'kucuk', style: 'margin:8px 0 0' }, t('Senin cevabın da aynı anlamda ve dilbilgisi doğru mu?')),
        h('div', { class: 'dugmeler', style: 'margin-top:10px' },
          h('button', { type: 'button', class: 'btn ikincil', style: 'flex:1', onclick: () => kaydetVeGoster(false, cevap, girdi) }, t('Yanlış yaptım')),
          h('button', { type: 'button', class: 'btn', style: 'flex:1', onclick: () => kaydetVeGoster(true, cevap, girdi) }, t('Benimki de doğruydu'))),
      ].filter(Boolean));
      return;
    }
    kaydetVeGoster(dogruMu(q, cevap), cevap, girdi);
  }

  function sonraki() {
    ts.i++;
    devamEt();
  }

  // Sıradaki soru; tur bittiyse yanlış turu ya da sonuç
  function devamEt() {
    if (ts.i >= ts.sira.length) {
      // İlk tur bitti: yanlışlar bir kez daha (puanı değiştirmez)
      if (!ts.tekrar && ts.yanlislar.length) {
        ts.tekrar = true;
        ts.sira = karistir(ts.yanlislar);
        ts.i = 0;
        soruGoster(g, ts);
        return;
      }
      sonucGoster(g, ts);
      return;
    }
    soruGoster(g, ts);
  }

  let cevapAlani;
  // Şıklar her gösterimde karışır; sira[ekrandaki yer] = sorudaki asıl şık
  const sira = q.t === 'mc' ? karistir(q.c.map((_, i) => i)) : [];
  if (q.t === 'mc') {
    cevapAlani = h('div', { class: 'siklar-btn' }, sira.map(i => h('button', { type: 'button', class: 'sik', onclick: () => bitir(i) }, q.c[i])));
  } else {
    const girdi = h('input', { type: 'text', class: 'girdi', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: q.ses ? t('Duyduğunu yaz') : q.t === 'cevir' ? t('İngilizcesini yaz') : t('Boşluğa geleni yaz') });
    const gonder = () => {
      if (cevaplandi || kararBekliyor || !girdi.value.trim()) return;
      bitir(girdi.value, girdi);
    };
    girdi.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (cevaplandi) sonraki();
        else if (!kararBekliyor) gonder();
      }
    });
    kontrolBtn = h('button', { type: 'button', class: 'btn', onclick: gonder }, t('Kontrol et'));
    cevapAlani = h('div', { class: 'yaz-alani' }, girdi, kontrolBtn);
    // Dinlemede klavye kendiliğinden açılıp Dinle düğmesini örtmesin
    if (!q.ses) setTimeout(() => girdi.focus(), 0);
  }

  // Sesli soru (#64): ses inene kadar ya da inemezse cevap alanı kapalı; soru her an atlanabilir
  let sesKutusu = null, atlaDugmesi = null;
  if (q.ses) {
    const durumYazisi = h('p', { class: 'ikinci ses-durum', 'aria-live': 'polite' });
    const cevapKilidi = kapali => {
      if (cevaplandi) return;
      cevapAlani.querySelectorAll('button, input').forEach(el => { el.disabled = kapali; });
      cevapAlani.classList.toggle('bekliyor', kapali);
    };
    const sesYok = () => {
      cevapKilidi(true);
      durumYazisi.replaceChildren(h('span', {}, t('Ses yüklenemedi. İnterneti kontrol et ya da bu soruyu atla.')),
        h('button', { type: 'button', class: 'bag', onclick: () => yukle() }, t('Tekrar dene')));
    };
    const sesVar = () => { cevapKilidi(false); durumYazisi.replaceChildren(); };
    const yukle = () => {
      cevapKilidi(true);
      durumYazisi.textContent = t('Ses yükleniyor…');
      kopru.ses.hazirla(q.ses).then(tamam => (tamam ? sesVar() : sesYok()), sesYok);
    };
    const cal = hiz => kopru.ses.cal(q.ses, hiz).then(tamam => (tamam ? sesVar() : sesYok()), sesYok);
    sesKutusu = h('div', { class: 'dinleme' },
      h('div', { class: 'dinle-dugmeler' },
        h('button', { type: 'button', class: 'btn', onclick: () => cal(0.95) }, t('🔊 Dinle')),
        h('button', { type: 'button', class: 'btn ikincil', onclick: () => cal(0.6) }, t('🐢 Yavaş dinle'))),
      durumYazisi);
    atlaDugmesi = h('button', { type: 'button', class: 'bag atla', onclick: () => {
      if (cevaplandi) return;
      cevaplandi = true;
      soruAtla(ts);
      devamEt();
    } }, t('Şu an dinleyemiyorum'));
    yukle();
  }
  const tipAd = (q.ses ? { mc: t('Dinle, doğru şıkkı seç'), yaz: t('Dinle, duyduğunu yaz') } : { mc: t('Doğru şıkkı seç'), yaz: t('Boşluğu doldur'), cevir: t('İngilizceye çevir') })[q.t] || '';
  const govde = h('div', { class: 'test' },
    h('p', { class: 'yonerge' }, ts.tekrar ? t('🔁 Bu soruyu az önce yanlış yaptın, bir daha dene.') : tipAd),
    sesKutusu,
    q.ses && q.t === 'yaz' ? null : soruCumlesi(q.s),
    cevapAlani,
    atlaDugmesi);
  const cubuk = h('div', { class: 'tam-alt' }, h('div', {}, geri, ileri));
  tamEkran(g, {
    orta: h('div', { class: 'cubuk' }, h('i', { style: `width:${ts.tekrar ? 100 : (ts.i / ts.toplam) * 100}%` })),
    sag: h('span', { class: 'sayi' }, ts.tekrar ? `${t('Tekrar')} ${ts.i + 1}/${kalan}` : `${ts.i + 1}/${ts.toplam}`),
    govde, altKap: cubuk, sinif: 'sorulu',
  });
}

// 3. Sonuç: geçtiyse görev biter, açılanlar gösterilir
function sonucGoster(g, ts) {
  testSuruyor = false;
  const onceAcik = new Set(GOREVLER.filter(x => durum(x.id) !== 'kilitli').map(x => x.id)), onceSev = kilit.simdiSev();
  const { gerek, gecti } = testSonucu(ts);
  const eski = ilerleme[g.id] || {};
  if (kopru) kopru.gorevSonuc(g.id, gecti, ts.ilkDogru, ts.toplam);
  ilerleme[g.id] = { tamam: !!(eski.tamam || gecti), ...enIyiSec(eski, ts.ilkDogru, ts.toplam), son: ts.ilkDogru, toplam: ts.toplam, tarih: new Date().toISOString() };
  ilerlemeKaydet();
  if (gecti && !eski.tamam) yeniBiten = g.id;
  const yeniSev = kilit.simdiSev() !== onceSev ? kilit.simdiSev() : null;
  const acilan = GOREVLER.filter(x => !onceAcik.has(x.id) && durum(x.id) !== 'kilitli' && !(yeniSev && x.sev === yeniSev));
  const sonraki = gecti ? siradaki(g.b, g.sev) : null;
  const git = x => { ekranKapat(); goreveGit(x); };
  tamEkran(g, {
    govde: h('div', { class: 'sonuc ' + (gecti ? 'gecti' : 'kaldi') },
      h('div', { class: 'sonuc-sayi sayi' }, `${ts.ilkDogru}/${ts.toplam}`),
      h('h1', {}, gecti ? t('Görev tamamlandı') : t('Geçmek için en az {0} doğru gerekiyor', [gerek])),
      yeniSev ? h('p', { class: 'yeni-seviye' }, t('{0} seviyesi açıldı', [yeniSev])) : null,
      acilan.length ? h('section', {}, h('h2', {}, t('Yeni açılan görevler')), h('ul', { class: 'satirlar' }, acilan.slice(0, 4).map(x => h('li', {},
        h('button', { type: 'button', class: 'satir', onclick: () => git(x.id) }, rozet(x.b), h('span', { class: 'orta' }, h('b', {}, x.ad)), h('span', { class: 'ikinci' }, x.sev), simge('ileri')))))) : null),
    alt: h('div', { class: 'dugmeler' },
      h('button', { type: 'button', class: 'btn ikincil', onclick: () => testBaslat(g.id) }, t('Tekrar çöz')), h('span', { class: 'bosluk-doldur' }),
      gecti ? null : h('button', { type: 'button', class: 'bag', onclick: () => dersGoster(g, 0) }, t('Dersi gör')),
      h('button', { type: 'button', class: 'btn', onclick: () => (sonraki ? git(sonraki) : ekranKapat()) }, sonraki ? t('Sıradaki görev') : t('Görevlere dön'))),
  });
  say(ekranKap.querySelector('.sonuc-sayi'));
  if (gecti) konfeti(kok);
}

// Görevleri bir kapsayıcının içine kurar. Stiller gölge kökte (shadow DOM) kalır, sitenin stillerine karışmaz;
// renkler ve yazı tipi sitenin değişkenlerinden gelir. kopruNesnesi: sitedeyse window.ingKopru, tek başına null.
export function kitapAc(kapsayici, kopruNesnesi = null) {
  kopru = kopruNesnesi;
  testSuruyor = false; yeniBiten = null;
  document.documentElement.style.overflow = '';
  ilerleme = kopru ? kopru.gorevIlerleme() : JSON.parse(localStorage.getItem(ILERLEME_ANAHTAR) || '{}');
  izler = kopru?.sonCevaplar?.() || {};
  profilSeviye = kopru?.profilSeviye?.() || null;
  let kayit = null;
  try { kayit = JSON.parse(localStorage.getItem(secimAnahtari()) || 'null'); } catch { /* bozuk kayıt */ }
  const hedef = kayit?.tur === 'gorev' && GOREV[kayit.id] ? kayit.id : null;
  secim = hedef ? {} : { sev: kayit?.sev, hat: BOLUM[kayit?.hat || kayit?.id] ? kayit.hat || kayit.id : null, acik: null };
  kok = kapsayici.shadowRoot || kapsayici.attachShadow({ mode: 'open' });
  liste = h('div', { class: 'gorevler ciziliyor' });
  ekranKap = h('div', { class: 'ekran', hidden: '' });
  ekranKap.addEventListener('keydown', odakTuzagi);
  const stil = h('link', { rel: 'stylesheet', href: 'agac.css?v=17' });
  kok.replaceChildren(stil, liste, ekranKap);
  // Stil gelmeden konum hesaplanmaz
  if (hedef) { goreveGit(hedef, false); stil.addEventListener('load', () => kok.querySelector(`[data-gorev-id="${hedef}"]`)?.scrollIntoView({ block: 'center' }), { once: true }); } else ciz();
  setTimeout(() => liste.classList.remove('ciziliyor'), 900);
}

const tekBasina = document.getElementById('kitap-tek');
if (tekBasina) kitapAc(tekBasina);
