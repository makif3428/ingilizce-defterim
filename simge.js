// Çizim simgeler (tek kalınlık). Metinlerdeki emojiler simgeli() ile bunlara çevrilir ya da düşer.
const YOL = {
  bugun: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  gorevler: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H14a4 4 0 0 1 0 8h-4a2 2 0 0 0 0 4h5.5"/>',
  kelimeler: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', ileri: '<path d="m9 5 7 7-7 7"/>', geri: '<path d="m15 5-7 7 7 7"/>',
  kapat: '<path d="M6 6l12 12M18 6 6 18"/>', tik: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  kilit: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  ses: '<path d="M4 10v4h4l5 4V6L8 10zM16.5 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>',
  ilerleme: '<path d="M4 20V4M4 20h16M8 16l4-5 3 3 5-7"/>', tekrar: '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"/>',
  yaz: '<path d="M4 20l1-4L16 5l3 3L8 19zM13 8l3 3"/>', dinle: '<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z"/>',
  konus: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', sinav: '<path d="M6 3h9l4 4v14H6zM9 12l2 2 4-4M9 18h6"/>',
  tema: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>', kisi: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  sil: '<path d="M9 5h11v14H9l-6-7zM12 9.500l5 5M17 9.500l-5 5"/>',
};
export function simge(ad) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('class', 'ikon'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
  s.innerHTML = YOL[ad] || '';
  return s;
}
export function simgeleriYerlestir(kok = document) { kok.querySelectorAll('[data-simge]').forEach(e => { if (!e.querySelector('.ikon')) e.prepend(simge(e.dataset.simge)); }); }
const ESLES = { '🔊': 'ses', '🔒': 'kilit', '✕': 'kapat', '✎': 'yaz', '✓': 'tik', '✗': 'kapat', '🎤': 'konus', '⌫': 'sil', '←': 'geri' };
const AYIR = /(🔊|🔒|✕|✎|✓|✗|🎤|⌫|^← )/u;
const AT = /[\u{1F300}-\u{1FAFF}\u{23E9}-\u{23FA}\u{25B6}\u{2600}-\u{26FF}\u{2728}\u{FE0F}]\s?/gu;
// "🔊 Dinle" → [svg, "Dinle"]; süs emojileri kaldırılır. Dönen: append'e verilecek parçalar
export function simgeli(metin) {
  const m = String(metin);
  if (!/[^\u0000-\u024F]/.test(m)) return [m];
  return m.split(AYIR).map(p => (ESLES[p.trim()] && p ? simge(ESLES[p.trim()]) : p.replace(AT, ''))).filter(p => p !== '');
}
