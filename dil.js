// Arayüz dili (#25). Metinler Türkçe yazılır; Türkçe metnin kendisi anahtardır: t('Kontrol et').
// Tür tablosu yok, anahtar zaten Türkçedir. İngilizce karşılıklar dil-en.js'te (anahtar → İngilizce).
// İngilizcesi eksik anahtar Türkçe kalır (güvenlik ağı); tools/dil-kontrol.py eksik bırakmaz.
//
// Değişkenler: t('Doğrusu: {0}', [cevap]) ya da t('Merhaba {ad}', { ad }).
// Çoğul: İngilizce metinde "tekil|çoğul" yazılır, ilk değişken 1 ise tekil seçilir:
//   'Review {0} word|Review {0} words'.
// Kapsam dışı (bilerek Türkçe): sorular, konu anlatımları, ders kartları, çeviri istemleri, yönetici paneli,
// profil seçilmeden önceki ekranlar.
import { EN } from './dil-en.js?v=10';

const SEVIYE_EN = ['B1', 'B2', 'C1'];
let kod = 'tr';

export const dilKod = () => kod;
export const dilLocale = () => (kod === 'en' ? 'en-GB' : 'tr-TR');
export function dilAyarla(yeni) {
  kod = yeni === 'en' ? 'en' : 'tr';
  try { document.documentElement.lang = kod; } catch { /* belge yok */ }
}

// Profil başına seçim: 'otomatik' | 'tr' | 'en' (localStorage). Otomatik: A1-A2 Türkçe, B1 ve üstü İngilizce.
export const DIL_SECENEKLERI = ['otomatik', 'tr', 'en'];
const secimAnahtari = id => 'ingDefter.dil.' + id;
export function dilSecimi(profilId) {
  try {
    const s = localStorage.getItem(secimAnahtari(profilId));
    return DIL_SECENEKLERI.includes(s) ? s : 'otomatik';
  } catch { return 'otomatik'; }
}
export function dilSecimiYaz(profilId, secim) {
  try { localStorage.setItem(secimAnahtari(profilId), secim); } catch { /* özel mod */ }
}
// Seçime ve seviyeye göre geçerli dil kodu
export function dilBelirle(secim, seviye) {
  if (secim === 'tr' || secim === 'en') return secim;
  return SEVIYE_EN.includes(seviye) ? 'en' : 'tr';
}

// Yüzde: Türkçede %45, İngilizcede 45%
export const yuzdeYaz = n => (kod === 'en' ? `${n}%` : `%${n}`);

export function t(anahtar, degisken) {
  let s = anahtar;
  if (kod === 'en') {
    const e = EN[anahtar];
    if (e) {
      s = e;
      if (s.includes('|')) {
        const [tekil, cogul] = s.split('|');
        const ilk = Array.isArray(degisken) ? degisken[0] : degisken && typeof degisken === 'object' ? Object.values(degisken)[0] : degisken;
        s = Number(ilk) === 1 ? tekil : cogul;
      }
    }
  }
  if (degisken == null) return s;
  return s.replace(/\{(\w+)\}/g, (m, ad) => (degisken[ad] ?? m));
}
