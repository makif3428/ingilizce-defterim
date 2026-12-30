// Bugün sayfasının ve ilerlemenin saf hesapları: ekrana, saate ve ağa dokunmaz (testler tests/gunluk.test.mjs).
import { OTURUM_BOYU } from './kutu.js?v=2';

// ---------- günün kelime ve gramer turu ----------
export const KELIME_TURU = 8;
// Kelime durağı: günün turu (8 kelime) çözülünce ya da vadeli kelime kalmayınca biter. n: bugün cevaplanan kelime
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
