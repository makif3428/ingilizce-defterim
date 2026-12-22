// Yazma ve mülakat bölümü (#4, `#/yazma`): kişi yazar, sonra örnek cevapları ve kontrol listesini görüp
// kendini değerlendirir. Yapay zekâ, dış istek ve otomatik doğru/yanlış yok; yazılanlar yalnız bu cihazda
// (localStorage, profil başına) durur. app.js'ten `yazmaKur(ctx)` ile bağımlılık alır (yol.js kalıbı).
import { YAZMA_GOREVLERI } from './yazma_gorevleri.js?v=1';

export const EN_AZ_KELIME = 5; // örnekler bundan az yazılmışken açılmaz
export const kelimeSay = metin => String(metin).split(/\s+/).filter(k => /[\p{L}\p{N}]/u.test(k)).length;

export function yazmaKur(ctx) {
  const { S, h, ekrana, toast, sevSira, SEVIYELER, sesDugmesi, t } = ctx;

  // ---------- kayıt ----------
  const anahtar = () => 'ingDefter.yazma.' + S.profil.id;
  function kayitlar() {
    try { return JSON.parse(localStorage.getItem(anahtar())) || {}; } catch { return {}; }
  }
  const kayit = id => kayitlar()[id] || { metin: '', bitti: false, isaret: [] };
  function kaydet(id, degisen) {
    try {
      const hepsi = kayitlar();
      hepsi[id] = { ...kayit(id), ...degisen };
      localStorage.setItem(anahtar(), JSON.stringify(hepsi));
      return true;
    } catch { return false; }
  }

  // Çeviri kullanım yerinde: modül yüklenirken dil henüz seçilmemiştir
  const turAdi = tur => (tur === 'mulakat' ? t('Mülakat') : t('Serbest yazma'));
  const durumRozeti = k => (k?.bitti ? h('span', { class: 'rozet' }, t('Bitti'))
    : k?.metin?.trim() ? h('span', { class: 'rozet sari' }, t('Taslak')) : null);

  // ---------- liste ----------
  function gorevListesi(liste) {
    const tumu = kayitlar();
    return ['serbest', 'mulakat'].flatMap(tur => {
      const l = liste.filter(g => g.tur === tur);
      if (!l.length) return [];
      return [h('h3', { class: 'yazma-tur' }, turAdi(tur)),
        h('ul', { class: 'liste' }, l.map(g => h('li', {},
          h('a', { href: '#/yazma/' + g.id }, h('span', {}, g.baslik,
            g.soru ? h('span', { class: 'kucuk soluk yazma-alt', lang: 'en' }, g.soru) : null)),
          durumRozeti(tumu[g.id]))))];
    });
  }

  function sayfaListe() {
    const benim = S.profil.seviye;
    const seviyeler = [benim, ...SEVIYELER.filter(s => s !== benim).sort((a, b) => Math.abs(sevSira(a) - sevSira(benim)) - Math.abs(sevSira(b) - sevSira(benim)) || sevSira(a) - sevSira(b))];
    ekrana(
      h('div', { class: 'yazma' },
        h('h1', {}, t('Yazma ve mülakat')),
        h('p', { class: 'soluk' }, t('Bir görev seç, kendi cümlelerinle yaz, sonra örnek cevaplarla karşılaştır.')),
        h('p', { class: 'soluk kucuk' }, t('Yazdıkların yalnız bu cihazda durur.')),
        seviyeler.map(sev => {
          const liste = YAZMA_GOREVLERI.filter(g => g.sev === sev);
          if (!liste.length) return null;
          if (sev === benim) return h('div', { class: 'kart' }, h('h3', {}, t('Senin seviyen: {0}', [sev])), gorevListesi(liste));
          return h('details', { class: 'kart yazma-acilir' }, h('summary', {}, t('{0} görevleri', [sev])), gorevListesi(liste));
        })));
  }

  // ---------- görev ----------
  function sayfaGorev(g) {
    const [enAz, enCok] = g.uzunluk;
    let duzenle = false;
    const sonuclar = h('div', {});
    const yazmaAlani = h('div', {});

    const alan = h('textarea', { id: 'yazma-metin', rows: 7, lang: 'en', autocapitalize: 'sentences', placeholder: t('İngilizce yaz…') });
    alan.value = kayit(g.id).metin;
    const sayac = h('p', { class: 'kucuk soluk yazma-sayac' });
    const uyari = h('p', { class: 'hata', role: 'alert', hidden: true }, t('Metin kaydedilemedi: tarayıcı depolaması dolu ya da kapalı.'));
    const sayacYaz = () => { sayac.textContent = t('{0} kelime', [kelimeSay(alan.value)]) + ' · ' + t('hedef: {0}-{1} kelime', [enAz, enCok]); };
    alan.addEventListener('input', () => { uyari.hidden = kaydet(g.id, { metin: alan.value }); sayacYaz(); });
    sayacYaz();

    const bitir = () => {
      if (kelimeSay(alan.value) < EN_AZ_KELIME) { alan.focus(); return toast(t('Önce kendi cevabını yaz (en az {0} kelime).', [EN_AZ_KELIME])); }
      // Metin değişmiş olabilir: kontrol listesi yeniden işaretlenir
      const eski = kayit(g.id);
      uyari.hidden = kaydet(g.id, { metin: alan.value, bitti: true, isaret: eski.bittiMetin === alan.value ? eski.isaret : [], bittiMetin: alan.value });
      duzenle = false;
      ciz(true);
    };

    function kontrolListesi() {
      const isaret = kayit(g.id).isaret || [];
      return h('div', { class: 'kart' },
        h('h3', {}, t('Kendini kontrol et')),
        h('p', { class: 'soluk kucuk' }, t('Site metnini düzeltmez ve doğru ya da yanlış demez. Örneklerle karşılaştır, her maddeyi kendin kontrol et.')),
        g.kontrol.map((madde, i) => {
          const kutu = h('input', { type: 'checkbox', onchange: e => {
            const yeni = g.kontrol.map((_, j) => !!(kayit(g.id).isaret || [])[j]);
            yeni[i] = e.target.checked;
            kaydet(g.id, { isaret: yeni });
          } });
          kutu.checked = !!isaret[i];
          return h('label', { class: 'yazma-madde' }, kutu, h('span', {}, madde));
        }));
    }

    function ciz(odakla = false) {
      const bitti = kayit(g.id).bitti;
      const yaziyor = !bitti || duzenle;
      // Yazma alanı yalnız durum değişince yeniden kurulur; yazarken odak kaybolmaz
      yazmaAlani.replaceChildren(yaziyor
        ? h('div', { class: 'kart' },
          h('label', { for: 'yazma-metin' }, t('Senin metnin')),
          alan, sayac, uyari,
          h('p', { class: 'soluk kucuk' }, t('Yazdıkların yalnız bu cihazda durur.') + ' ' + (bitti ? '' : t('Site metnini düzeltmez; bitirince örneklerle karşılaştırıp kendin kontrol edeceksin.'))),
          h('button', { class: 'btn tam', type: 'button', onclick: bitir }, bitti ? t('Yeniden kaydet') : t('Bitirdim')))
        : h('div', { class: 'kart' },
          h('h3', { tabindex: '-1', id: 'yazma-senin' }, t('Senin metnin')),
          h('p', { class: 'yazma-metin', lang: 'en' }, kayit(g.id).metin),
          h('p', { class: 'kucuk soluk' }, t('{0} kelime', [kelimeSay(kayit(g.id).metin)]) + ' · ' + t('hedef: {0}-{1} kelime', [enAz, enCok])),
          h('button', { class: 'btn ikincil', type: 'button', onclick: () => { duzenle = true; alan.value = kayit(g.id).metin; sayacYaz(); ciz(); alan.focus(); } }, t('Metnimi düzelt'))));

      sonuclar.replaceChildren(...(bitti ? [
        ...g.ornekler.map((o, i) => h('div', { class: 'kart' },
          h('h3', {}, i === 0 ? t('Örnek cevap 1 (daha sade)') : t('Örnek cevap 2')),
          h('p', { class: 'yazma-metin', lang: 'en' }, o))),
        kontrolListesi(),
        h('a', { class: 'btn ikincil tam', href: '#/yazma' }, t('Görev listesine dön')),
      ] : []));
      if (odakla) yazmaAlani.querySelector('#yazma-senin')?.focus();
    }

    ekrana(h('div', { class: 'yazma' },
      h('a', { href: '#/yazma', class: 'kucuk' }, t('← Yazma ve mülakat')),
      h('div', { class: 'kart' },
        h('span', { class: 'rozet' }, g.sev + ' · ' + turAdi(g.tur)),
        h('h1', { class: 'yazma-baslik' }, g.baslik),
        h('p', {}, g.aciklama),
        g.soru ? [h('p', { class: 'soru-metin', lang: 'en' }, g.soru), sesDugmesi(g.soru)] : null),
      h('details', { class: 'kart yazma-acilir' },
        h('summary', {}, t('İşe yarar kalıplar')),
        h('ul', { class: 'liste' }, g.kaliplar.map(([en, tr]) => h('li', {},
          h('span', {}, h('b', { lang: 'en' }, en), h('span', { class: 'kucuk soluk yazma-alt' }, tr)))))),
      yazmaAlani,
      sonuclar));
    ciz();
  }

  function sayfa(id) {
    const g = YAZMA_GOREVLERI.find(x => x.id === id);
    return g ? sayfaGorev(g) : sayfaListe();
  }

  return { sayfa };
}
