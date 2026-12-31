// Günün turu bitince çıkan tek, isteğe bağlı öneri (Akif, 2026-12-31). Durak değildir: turu, seriyi ve hedefi
// etkilemez. Saf işlevler; testler tests/oneri.test.mjs. Ders seçimi kilit.js'teki sonrakiDers()'tedir.

// Haftanın sabit günleri (Date.getDay(): 0 pazar): öneri gün içinde ve yenilemede değişmesin
export const YAZMA_GUNU = 3; // çarşamba
export const KONUSMA_GUNU = 6; // cumartesi

// ders: sıradaki görevin kimliği (açık ders kalmadıysa null) · konusmaVar: tarayıcı konuşmayı tanıyor mu
export function oneriTuru({ haftaGunu, konusmaVar, ders }) {
  if (haftaGunu === KONUSMA_GUNU) return konusmaVar ? 'konus' : 'yazma';
  if (haftaGunu === YAZMA_GUNU || !ders) return 'yazma';
  return 'ders';
}

// Kişinin seviyesindeki (o seviyede görev yoksa en yakın seviyedeki) ilk bitmemiş yazma görevi.
// Hepsi bittiyse null: öneri yazma listesine gider. kayitlar: yazma.js kayitlariOku()
export function yazmaGorevi(gorevler, kayitlar, seviye, seviyeler) {
  const uzaklik = g => Math.abs(seviyeler.indexOf(g.sev) - seviyeler.indexOf(seviye));
  const enYakin = Math.min(...gorevler.map(uzaklik));
  const sev = gorevler.find(g => uzaklik(g) === enYakin)?.sev;
  return gorevler.find(g => g.sev === sev && !kayitlar[g.id]?.bitti) || null;
}
