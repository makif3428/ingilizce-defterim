// İlk açılış karşılaması ve günlük hatırlatıcı (takvim dosyası).
// Hiçbir şey içe almaz; app.js `karsilamaKur({ h, S, toast, t })` ile bağımlılıkları verir.

// Android Chrome bu olayı sayfa açılır açılmaz atar; kart sonradan çizildiği için burada yakalanır.
let kurulumOlayi = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); kurulumOlayi = e; });
window.addEventListener('appinstalled', () => { kurulumOlayi = null; });

const kurulu = () => window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true;
const iphone = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const telefon = () => /android|iphone|ipad|ipod/i.test(navigator.userAgent) || iphone();

// ---------- .ics ----------
const iki = n => String(n).padStart(2, '0');
// RFC 5545: satırlar 75 sekizliyi aşarsa katlanır (devam satırı boşlukla başlar). Türkçe harfler UTF-8'de 2 sekizlik.
function katla(satir) {
  const bayt = new TextEncoder(); const parcalar = []; let akim = '';
  for (const ch of satir) {
    const sinir = parcalar.length ? 74 : 75;
    if (bayt.encode(akim + ch).length > sinir) { parcalar.push(akim); akim = ''; }
    akim += ch;
  }
  parcalar.push(akim);
  return parcalar.join('\r\n ');
}
const kacis = s => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

// saat: 'SS:DD' (Türkiye saati). Türkiye yıl boyu UTC+3 olduğundan VTIMEZONE sabittir.
export function hatirlaticiIcs(saat, adres, simdi = new Date()) {
  const [ss, dd] = saat.split(':').map(Number);
  // Başlangıç: bugün Türkiye saatiyle o saat geçtiyse yarın (tekrar zaten her gün)
  const tr = new Date(simdi.getTime() + 3 * 3600e3);
  const gecti = tr.getUTCHours() * 60 + tr.getUTCMinutes() >= ss * 60 + dd;
  const bas = new Date(Date.UTC(tr.getUTCFullYear(), tr.getUTCMonth(), tr.getUTCDate() + (gecti ? 1 : 0)));
  const tarih = `${bas.getUTCFullYear()}${iki(bas.getUTCMonth() + 1)}${iki(bas.getUTCDate())}`;
  const damga = simdi.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const satirlar = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ingilizce Defterim//Gunluk Hatirlatici//TR', 'CALSCALE:GREGORIAN',
    'BEGIN:VTIMEZONE', 'TZID:Europe/Istanbul',
    'BEGIN:STANDARD', 'DTSTART:19700101T000000', 'TZOFFSETFROM:+0300', 'TZOFFSETTO:+0300', 'TZNAME:+03', 'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT', 'UID:gunluk-hatirlatici@ingilizce-defterim', `DTSTAMP:${damga}`,
    `DTSTART;TZID=Europe/Istanbul:${tarih}T${iki(ss)}${iki(dd)}00`,
    'DURATION:PT10M',
    'RRULE:FREQ=DAILY',
    `SUMMARY:${kacis('İngilizce çalışma vakti 📒')}`,
    `DESCRIPTION:${kacis('Bugünkü çalışmayı başlat: ' + adres)}`,
    `URL:${adres}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${kacis('İngilizce çalışma vakti')}`, 'TRIGGER:PT0S', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR',
  ];
  return satirlar.map(katla).join('\r\n') + '\r\n';
}

function icsIndir(saat) {
  const adres = location.origin + location.pathname;
  const blob = new Blob([hatirlaticiIcs(saat, adres)], { type: 'text/calendar;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'ingilizce-hatirlatici.ics';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

export function karsilamaKur({ h, S, toast, t }) {
  const hatAnahtar = () => 'ingDefter.hatirlatici.' + S.profil?.id;
  const karsAnahtar = () => 'ingDefter.karsilandi.' + S.profil?.id;
  const oku = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const yaz = (k, v) => { try { localStorage.setItem(k, v); } catch { /* özel mod */ } };

  // İlerleme sayfasında duran kart
  function hatirlaticiKarti() {
    const giris = h('input', { type: 'time', value: oku(hatAnahtar()) || '20:00', 'aria-label': t('Hatırlatma saati'), style: 'width:auto;min-width:130px' });
    return h('div', { class: 'kart' },
      h('h3', {}, t('⏰ Günlük hatırlatıcı kur')),
      h('p', { class: 'soluk kucuk' }, t('Saati seç; telefonunun takvimine her gün tekrarlanan, alarmlı bir etkinlik eklenir. Alarm çalınca dokununca siteyi açarsın. Saat Türkiye saatidir.')),
      h('div', { class: 'btnler', style: 'align-items:center' }, giris,
        h('button', { class: 'btn ikincil', type: 'button', style: 'flex:1', onclick: () => {
          if (!giris.value) return toast(t('Önce bir saat seç.'));
          yaz(hatAnahtar(), giris.value); icsIndir(giris.value);
          toast(t('Takvim dosyası indirildi; açıp takvimine ekle.'), 4500);
        } }, t('Takvime ekle (.ics)'))),
      h('p', { class: 'soluk kucuk' }, t('Dosyayı açınca takvim uygulaman "Ekle" diye sorar. Saati değiştirmek istersen takvimdeki etkinliği silip yenisini kur.')));
  }

  // Ana sayfada ilk girişte bir kez çıkan karşılama; yoksa null
  function karsilamaKarti() {
    if (!S.profil || oku(karsAnahtar())) return null;
    const kart = h('div', { class: 'kart vurgu-sari' });
    const kapat = () => { yaz(karsAnahtar(), '1'); kart.remove(); };
    const satir = (ikon, baslik, metin) => h('li', {}, h('b', {}, `${ikon} ${baslik}`), ' ' + metin);

    kart.append(
      h('h2', {}, t('Hoş geldin {0} 👋', [S.profil.ad])),
      h('p', {}, t('Burası İngilizce defterin. Üç yeri bilmen yeter:')),
      h('ul', { style: 'padding-left:18px;margin:8px 0;line-height:1.5' },
        satir('▶️', t('Bugünkü çalışmayı başlat:'), t('Her gün buradan başla; soru, kelime ve okuma sırayla gelir.')),
        satir('📒', t('Kelime defteri:'), t('Aşağıdaki menüden; öğrendiğin kelimeleri biriktirir, tekrar zamanı gelince sorar.')),
        satir('🧭', t('Görevler:'), t('Konu konu ders ve test. Nereden başlayacağını bilmiyorsan baştan başla.'))));

    // "Ana ekrana ekle": yalnız telefonda ve site henüz uygulama olarak açılmadıysa
    if (telefon() && !kurulu()) {
      if (kurulumOlayi && !iphone()) {
        kart.append(h('div', { class: 'btnler' }, h('button', { class: 'btn ikincil', type: 'button', style: 'flex:1', onclick: async () => {
          const o = kurulumOlayi; if (!o) return; kurulumOlayi = null; o.prompt();
          try { await o.userChoice; } catch { /* kapattı */ }
        } }, t('📲 Ana ekrana ekle'))));
      } else if (iphone()) {
        kart.append(h('p', { class: 'kucuk' }, t('📲 Ana ekrana ekle: Safari\'de alttaki '), h('b', {}, t('Paylaş')), t(' düğmesine, sonra '), h('b', {}, t('Ana Ekrana Ekle')), t('\'ye dokun. Böylece uygulama gibi açılır.')));
      } else {
        kart.append(h('p', { class: 'kucuk' }, t('📲 Ana ekrana ekle: tarayıcı menüsünden (⋮) '), h('b', {}, t('Ana ekrana ekle')), t(' ya da '), h('b', {}, t('Uygulamayı yükle')), t(' seç.')));
      }
    }

    kart.append(
      h('p', { class: 'kucuk' }, t('⏰ Her gün hatırlatsın ister misin? '), h('a', { href: '#/ilerleme', onclick: () => yaz(karsAnahtar(), '1') }, t('Günlük hatırlatıcı kur'))),
      h('div', { class: 'btnler' }, h('button', { class: 'btn', type: 'button', style: 'flex:1', onclick: kapat }, t('Anladım'))));
    return kart;
  }

  return { karsilamaKarti, hatirlaticiKarti };
}
