// Bugün sayfasının ve ilerlemenin saf hesapları: ekrana, saate ve ağa dokunmaz (testler tests/gunluk.test.mjs).
import { OTURUM_BOYU } from './kutu.js?v=2';

// ---------- günün kelime ve gramer turu ----------
export const KELIME_TURU = 12;
// Bekleyen kelime tekrarı bunu aşınca tura yeni (hiç sorulmamış) kelime girmez (Akif, 2026-12-31)
export const KELIME_BIRIKME_ESIK = 12;
export const GUNLUK_YENI_KELIME = 5;
// Cevap kaydındaki soru_id en çok 40 karakter
export const kelimeCevapKimligi = en => `kelime:${en}`.slice(0, 40);

// Turda sorulabilecek kelimeler, sorulma sırasıyla. Sayaçlar, düğmeler ve turun kendisi bunu kullanır.
// Vadesi gelen tekrarların hepsi sorulabilir. Yeni kelime (kutu 1'de ve cevap geçmişinde hiç yok; yanlış yapılıp
// 1. kutuya dönen yeni sayılmaz) günde en çok GUNLUK_YENI_KELIME tanedir ve tekrar birikmişken gelmez.
// Frenlenen kelimenin tarihi değişmez, sırada bekler; fren açılınca da günlük sınır geçerlidir.
// cevaplar: bellekteki son cevaplar; eskiSorular: S.eski.sorular (daha eskilerin özeti); gunu: zaman → 'YYYY-MM-DD'
export function kelimeTurSecimi(kelimeler, { bugun, cevaplar = [], eskiSorular = null, gunu, enCok = Infinity, karistir = l => [...l] }) {
  const once = new Set(Object.keys(eskiSorular || {})), bugunku = new Set();
  for (const c of cevaplar) if (String(c.soru_id).startsWith('kelime:')) (gunu(c.zaman) < bugun ? once : bugunku).add(c.soru_id);
  const bugunYeni = [...bugunku].filter(id => !once.has(id)).length;
  const sorulmus = k => { const id = kelimeCevapKimligi(k.en); return (k.kutu || 1) > 1 || once.has(id) || bugunku.has(id); };
  // Küçük kutu önce, aynı kutuda en eski vade önce, eşitlikte rastgele
  const sirala = l => l.sort((a, b) => (a.kutu || 1) - (b.kutu || 1) || (a.sonraki < b.sonraki ? -1 : a.sonraki > b.sonraki ? 1 : 0));
  const vadeli = sirala(karistir(kelimeler.filter(k => k.sonraki <= bugun)));
  const tekrar = vadeli.filter(sorulmus);
  const hak = tekrar.length > KELIME_BIRIKME_ESIK ? 0 : Math.max(0, GUNLUK_YENI_KELIME - bugunYeni);
  const tekrarlar = tekrar.slice(0, Math.max(0, enCok));
  const yeniler = vadeli.filter(k => !sorulmus(k)).slice(0, Math.max(0, Math.min(hak, enCok - tekrarlar.length)));
  return sirala([...tekrarlar, ...yeniler]);
}

// Kelime durağı: günün turu (KELIME_TURU) çözülünce ya da sorulabilecek kelime kalmayınca biter. n: bugün cevaplanan kelime
export const kelimeTuruBitti = (n, vade) => n >= KELIME_TURU || (n > 0 && !vade);

// Gramer durağı. kayit: bu cihazda bugün başlayan turun kaydı { gun, bitti }; yalnız sorularının hepsi
// cevaplanınca bitti olur (yarıda bırakmak bitirmez). Kayıt yoksa (tur başka cihazda çözülmüş olabilir)
// bugünkü günlük cevap sayısı tam bir tur kadarsa bitmiş sayılır.
export const gramerTuruBitti = (kayit, gun, n) => (kayit?.gun === gun ? !!kayit.bitti : n >= OTURUM_BOYU);

// ---------- yarım kalan oturum ----------
// Günlük tur ayrı kayıtta durur: başka bir oturum açmak onu silmez.
const yarimAnahtari = (profil, gunluk) => (gunluk ? 'ingDefter.yarimGunluk.' : 'ingDefter.yarim.') + profil;
export const yarimYaz = (depo, profil, v) => depo.setItem(yarimAnahtari(profil, v.gunluk), JSON.stringify(v));
// Günlük turun kaydı eskiden tek anahtardaydı; o kayıt günlük tur sayılmayı sürdürür.
export function yarimOku(depo, profil, gunluk) {
  const oku = a => { try { return JSON.parse(depo.getItem(a) || 'null'); } catch { return null; } };
  const v = oku(yarimAnahtari(profil, gunluk));
  if (v) return v;
  const eski = gunluk ? oku(yarimAnahtari(profil, false)) : null;
  return eski?.gunluk ? eski : null;
}
export function yarimKaldir(depo, profil, gunluk) {
  if (!gunluk) { // eski anahtarda günlük tur duruyorsa silmeden önce yeni yerine taşınır
    const v = yarimOku(depo, profil, true);
    if (v && !depo.getItem(yarimAnahtari(profil, true))) yarimYaz(depo, profil, v);
  }
  depo.removeItem(yarimAnahtari(profil, gunluk));
  if (gunluk && yarimOku(depo, profil, true)) depo.removeItem(yarimAnahtari(profil, false));
}

// ---------- seviye ----------
// Görevi olan soruda görevin seviyesi geçerlidir; görevsizde sorunun, o da yoksa konusunun seviyesi.
export const soruSeviyesi = (q, gorev, konular) => gorev?.sev || q.sev || konular[q.konu]?.sev || 'A1';

// ---------- okuma sırası ----------
// Önce kendi seviyesi, bitince yukarı doğru; üstte metin kalmayınca aşağı doğru.
export function okumaSirala(metinler, seviye, sevSira) {
  const sira = o => { const fark = sevSira(o.sev) - sevSira(seviye); return fark >= 0 ? fark : 100 - fark; };
  return [...metinler].sort((x, y) => sira(x) - sira(y));
}

// ---------- zorlanılan konu → görev ----------
// Aynı eski konuyu birkaç görev paylaşır. Konunun son 10 cevabında en çok yanlış yapılan görevi verir
// (eşitlikte en son yanlış yapılan). cevaplar en yeniden eskiye; gorevBul: soru_id → görev kimliği.
export function zayifGorev(cevaplar, konu, gorevBul) {
  const yanlis = new Map();
  for (const c of cevaplar.filter(x => x.konu === konu).slice(0, 10)) {
    const id = !c.dogru && gorevBul(c.soru_id);
    if (id) yanlis.set(id, (yanlis.get(id) || 0) + 1);
  }
  return [...yanlis].sort((a, b) => b[1] - a[1])[0]?.[0] || null;
}

// Görev testindeki dinleme sorusunun kimliği görevini taşır: din_<görev>_<n>
export const dinlemeGorevi = soruId => /^din_(.+)_\d+$/.exec(soruId)?.[1] || null;

// ---------- kelimenin cümledeki biçimi ----------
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
export function cumledeKelime(en, cumle) {
  if (!en || !cumle) return null;
  const k = en.trim().split(/\s+/);
  const ilk = kelimeBicimleri(k[0]).map(reKacis).join('|');
  const orta = k.slice(1, -1).map(reKacis);
  const son = k.length > 1 ? kelimeBicimleri(k[k.length - 1]).map(reKacis).join('|') : null;
  const desen = '(' + ilk + ')' + orta.map(x => '\\s+' + x).join('') + (son ? '\\s+(?:' + son + ')' : '');
  const m = new RegExp('(^|[^A-Za-z\'’-])(' + desen + ')(?=[^A-Za-z\'’-]|$)', 'i').exec(cumle);
  return m ? { bas: m.index + m[1].length, son: m.index + m[1].length + m[2].length, bicim: m[2] } : null;
}


// Boşluğa beklenen biçimin adı: kökü söylemeden ne yazılacağını anlatır. Emin olunamazsa 'cekimli'.
// Dönüş: 'cogul' | 'gecmis' | 'ing' | 'v3' | 'ucuncu' | 'cekimli' | null (biçim kelimenin kendisi)
const V3_YARDIMCI = new Set('have has had having be am is are was were been being get gets got gotten getting'.split(' '));
const ZARF = new Set('not never just already ever also always recently finally still long been'.split(' '));
const TAMLAYICI = new Set(('a an the this that these those my your his her its our their some any no many few several ' +
  'two three four five six seven eight nine ten twenty hundred of with for in on at from').split(' '));
const UCUNCU_OZNE = new Set(['he', 'she', 'it']);
// Sonu -mek/-mak ile biten ama fiil olmayan Türkçe karşılıklar
const AD_MAK = new Set('yemek ekmek emek parmak ırmak damak yumak kaymak çakmak yamak tokmak oymak'.split(' '));
// Kelimenin Türkçesindeki anlamlar: 'fiil' (hepsi -mek/-mak), 'ad' (hiçbiri) ya da 'karisik'
function anlamTuru(tr) {
  const anlamlar = String(tr || '').toLocaleLowerCase('tr').replace(/\([^)]*\)/g, '').split(/[,;/]/).map(x => x.trim()).filter(Boolean);
  const fiil = anlamlar.filter(x => { const son = x.split(/\s+/).pop(); return /m[ea]k$/.test(son) && !AD_MAK.has(son); }).length;
  return !anlamlar.length ? 'karisik' : fiil === anlamlar.length ? 'fiil' : fiil ? 'karisik' : 'ad';
}
const DUZENSIZ_GECMIS = new Map(), DUZENSIZ_V3 = new Map();
for (const [kok, liste] of Object.entries(DUZENSIZ_FIIL)) {
  if (kok === 'be' || kok === 'have' || kok === 'do' || kok === 'go' || kok === 'get') continue;
  const [g, v] = liste.split(' ');
  DUZENSIZ_GECMIS.set(kok, g); DUZENSIZ_V3.set(kok, v || g);
}
for (const [kok, g, v] of [['be', 'was were', 'been'], ['have', 'had', 'had'], ['do', 'did', 'done'], ['go', 'went', 'gone'], ['get', 'got', 'got gotten']]) {
  DUZENSIZ_GECMIS.set(kok, g); DUZENSIZ_V3.set(kok, v);
}

// en: kelime; bicim: cümlede geçen biçim; tr: Türkçesi; once: cümlenin boşluktan önceki kısmı
export function kelimeBicimAdi(en, bicim, tr, once = '') {
  const kokler = String(en).trim().toLowerCase().split(/\s+/), yeni = String(bicim).trim().toLowerCase().split(/\s+/);
  const i = kokler.findIndex((k, n) => k !== yeni[n]);
  if (i < 0) return null;
  const kok = kokler[i], w = yeni[i] || '';
  const oncekiler = (String(once).toLowerCase().replace(/’/g, "'").split(/[.!?;:,]/).pop().match(/[a-z']+/g) || []);
  if (i > 0) oncekiler.push(...yeni.slice(0, i));
  const onceki = oncekiler[oncekiler.length - 1] || '';
  let j = oncekiler.length - 1;
  while (j >= 0 && (ZARF.has(oncekiler[j]) && oncekiler[j] !== 'been' || /ly$/.test(oncekiler[j]))) j--;
  const yardimci = V3_YARDIMCI.has(oncekiler[j] || '') || /'(ve|s|re|m|d)$/.test(oncekiler[j] || '');
  const tur = anlamTuru(tr);

  if (w.endsWith('ing') && w.length > kok.length) return 'ing';
  const gecmisler = (DUZENSIZ_GECMIS.get(kok) || '').split(' '), ucler = (DUZENSIZ_V3.get(kok) || '').split(' ');
  if (DUZENSIZ_GECMIS.has(kok)) {
    const g = gecmisler.includes(w), v = ucler.includes(w);
    if (g && v) return yardimci ? 'v3' : TAMLAYICI.has(onceki) ? 'cekimli' : 'gecmis';
    if (g) return 'gecmis';
    if (v) return 'v3';
  }
  if (w.endsWith('ed') || (w === kok + 'd')) {
    if (yardimci) return 'v3';
    // "the dried fruit" gibi sıfat kullanımı geçmiş zaman değildir
    return TAMLAYICI.has(onceki) || tur === 'ad' ? 'cekimli' : 'gecmis';
  }
  if (w.endsWith('s') && !kok.endsWith('ss') || w === kok + 'es') {
    if (kok === 'be') return 'cekimli';
    if (UCUNCU_OZNE.has(onceki)) return 'ucuncu';
    if (tur === 'ad') return 'cogul';
    if (TAMLAYICI.has(onceki)) return tur === 'karisik' ? 'cogul' : 'cekimli';
    return tur === 'fiil' ? 'ucuncu' : 'cekimli';
  }
  return 'cekimli';
}
