// Yazma ve mülakat bölümü (#4, `#/yazma`): kişi yazar, sonra örnek cevapları ve kontrol listesini görüp
// kendini değerlendirir. Yapay zekâ ve otomatik doğru/yanlış yok. Yazılanlar bu cihazda (localStorage,
// profil başına) durur. Yalnız PIN'li profilin yazıları sunucuya da yedeklenir (ing_yazmalar) ve başka
// cihaza gelir; PIN'siz profilinkiler cihazdan çıkmaz.
// Cevap tablosuna yazılmaz: günlük hedefe ve seriye sayılmaz. app.js'ten `yazmaKur(ctx)` ile bağımlılık alır.
import { YAZMA_GOREVLERI } from './yazma_gorevleri.js?v=1';

export const EN_AZ_KELIME = 5; // örnekler bundan az yazılmışken açılmaz
export const kelimeSay = metin => String(metin).split(/\s+/).filter(k => /[\p{L}\p{N}]/u.test(k)).length;

// ---------- kayıt ve sunucu yedeği (saf işlevler; testler tests/yazma-yedek.test.mjs) ----------
export const METIN_SINIRI = 10000; // ing_yazmalar kısıtı ile aynı
const anahtarAdi = profil => 'ingDefter.yazma.' + profil;
const bosKayit = () => ({ metin: '', bitti: false, isaret: [] });

export function kayitlariOku(depo, profil) {
  try { return JSON.parse(depo.getItem(anahtarAdi(profil))) || {}; } catch { return {}; }
}
export function kayitYaz(depo, profil, id, kayit) {
  try {
    const hepsi = kayitlariOku(depo, profil);
    hepsi[id] = kayit;
    depo.setItem(anahtarAdi(profil), JSON.stringify(hepsi));
    return true;
  } catch { return false; }
}

// Sunucuya giden alanlar
const icerik = k => ({ metin: k.metin || '', bitti: !!k.bitti, isaret: k.isaret || [], bittiMetin: k.bittiMetin ?? null, kopyalar: k.kopyalar || [] });
function imza(k) {
  const s = JSON.stringify(icerik(k));
  let x = 5381;
  for (let i = 0; i < s.length; i++) x = (x * 33 ^ s.charCodeAt(i)) >>> 0;
  return s.length + ':' + x;
}
const dolu = k => !!(k.metin?.trim() || k.bitti || k.kopyalar?.length);
// Gönderilmeyi bekliyor mu? Ayrı bir bayrak yok, içerikten bakılır: eski sürümün (önbellekteki sayfa)
// yaptığı değişiklik de fark edilir. Yedekten önce yazılmış metinlerde `esit` olmadığı için hepsi gider.
export const bekliyor = k => (!!k.surum || dolu(k)) && k.esit !== imza(k);

// Farklı metinlerden kaybolmaması gerekenler: boş, gösterilen metnin ya da başka bir kopyanın başı olanlar atılır.
export function kopyaListesi(metin, adaylar) {
  const hepsi = [...new Set(adaylar.map(a => String(a || '').trim()).filter(Boolean))];
  const asil = String(metin || '').trim();
  return hepsi.filter(a => !asil.startsWith(a) && !hepsi.some(b => b !== a && b.startsWith(a)));
}

const sunucudan = s => ({ metin: s.metin || '', bitti: !!s.bitti, isaret: s.isaret || [], bittiMetin: s.bitti_metin ?? null, kopyalar: s.kopyalar || [] });

// Cihazdaki kayıt + sunucu satırı → cihazda duracak kayıt. Hiçbir metin sessizce silinmez.
export function birlestir(yerel, satir) {
  const uzak = sunucudan(satir);
  const sunucuHali = { surum: satir.surum, esit: imza(uzak) };
  if (!yerel || !bekliyor(yerel)) return { ...uzak, ...sunucuHali };
  if (yerel.surum === satir.surum) return yerel; // yalnız henüz gönderilmemiş
  // İki yerde de değişmiş: bu cihazdaki metin gösterilir, öteki `kopyalar`a girer.
  const metin = yerel.metin?.trim() ? yerel.metin : uzak.metin;
  return {
    metin,
    bitti: !!yerel.bitti || uzak.bitti,
    isaret: yerel.bittiMetin != null ? yerel.isaret || [] : uzak.isaret,
    bittiMetin: yerel.bittiMetin ?? uzak.bittiMetin,
    kopyalar: kopyaListesi(metin, [...(yerel.kopyalar || []), ...uzak.kopyalar, yerel.metin, uzak.metin]),
    ...sunucuHali,
  };
}

// Sunucudakini alır, birleştirir, bekleyenleri gönderir. `degisince(id)` cihazdaki kayıt değiştiği anda çağrılır.
// Tablo henüz yoksa, internet ya da PIN yoksa sessizce false döner; metinler cihazda bekler.
export async function yazmaEsitle({ sb, depo, profil, degisince = () => {}, hazir = () => {} }) {
  const yerel = id => kayitlariOku(depo, profil)[id];
  const sakla = (id, k) => {
    const eski = yerel(id);
    if (!kayitYaz(depo, profil, id, k)) return false;
    if (!eski || imza(eski) !== imza(k)) degisince(id);
    return true;
  };
  try {
    const { data, error } = await sb.from('ing_yazmalar')
      .select('gorev_id,metin,bitti,isaret,bitti_metin,kopyalar,surum').eq('profil', profil);
    if (error) return false;
    hazir(); // tablo var: sayfadaki not artık "yedekleniyor" diyebilir
    for (const satir of data) sakla(satir.gorev_id, birlestir(yerel(satir.gorev_id), satir));

    let tamam = true;
    for (const id of Object.keys(kayitlariOku(depo, profil))) {
      for (let deneme = 0; deneme < 3; deneme++) {
        const k = yerel(id);
        if (!k || !bekliyor(k)) break;
        const giden = icerik(k);
        const { data: sonuc, error: hata } = await sb.rpc('ing_yazma_kaydet', { p_profil: profil, p_gorev: id, p_kayit: giden, p_taban: k.surum || 0 });
        // Bağlantı ya da PIN hatası hepsini etkiler; başka hata (ör. sınır) yalnız bu kaydı
        if (hata) { if (!hata.code || hata.code === '42501') return false; tamam = false; break; }
        if (sonuc.tamam) { sakla(id, { ...yerel(id), surum: sonuc.surum, esit: imza(giden) }); continue; }
        if (!sonuc.satir) { tamam = false; break; }
        sakla(id, birlestir(yerel(id), sonuc.satir));
      }
    }
    return tamam;
  } catch { return false; }
}

// Sunucuda yedek tablosu görüldü mü (migration uygulanmadan sayfa yedek var demesin)
const YEDEK_VAR = 'ingDefter.yazmaYedek';

export function yazmaKur(ctx) {
  const { S, h, ekrana, toast, sevSira, SEVIYELER, sesDugmesi, t, sb } = ctx;

  const kayitlar = () => kayitlariOku(localStorage, S.profil.id);
  const kayit = id => kayitlar()[id] || bosKayit();
  const kaydet = (id, degisen) => kayitYaz(localStorage, S.profil.id, id, { ...kayit(id), ...degisen });

  // ---------- sunucu yedeği (yalnız PIN'li profil) ----------
  let acik = null;       // ekrandaki görev ya da liste: { id, tazele }
  let zaman = null;
  const suren = new Map(), yeniden = new Set(); // profil başına: profil değişirken öncekinin gönderimi karışmasın
  const yedeklenir = () => !!(sb && S.profil?.pinli);
  function esitle() {
    clearTimeout(zaman);
    if (!yedeklenir()) return Promise.resolve(false);
    const profil = S.profil.id;
    if (suren.has(profil)) { yeniden.add(profil); return suren.get(profil); }
    const is = yazmaEsitle({ sb, depo: localStorage, profil, hazir: () => {
      try { localStorage.setItem(YEDEK_VAR, '1'); } catch { /* özel mod */ }
      if (S.profil?.id === profil) notlariTazele();
    }, degisince: id => {
      if (S.profil?.id === profil && acik && (acik.id === null || acik.id === id)) acik.tazele();
    } }).finally(() => {
      suren.delete(profil);
      if (yeniden.delete(profil) && S.profil?.id === profil) esitle();
    });
    suren.set(profil, is);
    return is;
  }
  const esitlePlanla = () => { if (sb) { clearTimeout(zaman); zaman = setTimeout(esitle, 4000); } };
  if (sb && typeof window !== 'undefined') {
    window.addEventListener('online', esitle);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') esitle(); });
  }
  function yerNotu() {
    let yedekVar = false;
    try { yedekVar = !!localStorage.getItem(YEDEK_VAR); } catch { /* özel mod */ }
    if (!S.profil.pinli) return t('Yazdıkların yalnız bu cihazda durur. Yedeklenmesi için yöneticiden PIN iste.');
    return yedekVar && sb ? t('Yazdıkların bu cihazda durur, internet varken profiline de yedeklenir.') : t('Yazdıkların yalnız bu cihazda durur.');
  }
  let notlar = []; // ekrandaki not satırları: { el, ek }
  const notEl = (ek = '') => {
    const el = h('p', { class: 'soluk kucuk' }, yerNotu() + ek);
    notlar.push({ el, ek });
    return el;
  };
  const notlariTazele = () => { for (const n of notlar) n.el.textContent = yerNotu() + n.ek; };

  // "Tüm verimi indir" için
  async function disaAktar() {
    await esitle();
    return Object.entries(kayitlar()).filter(([, k]) => dolu(k)).map(([id, k]) => ({
      gorev: id, baslik: YAZMA_GOREVLERI.find(g => g.id === id)?.baslik || id,
      metin: k.metin || '', bitti: !!k.bitti, diger_metinler: k.kopyalar || [],
    }));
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
        notEl(),
        seviyeler.map(sev => {
          const liste = YAZMA_GOREVLERI.filter(g => g.sev === sev);
          if (!liste.length) return null;
          if (sev === benim) return h('div', { class: 'kart' }, h('h3', {}, t('Senin seviyen: {0}', [sev])), gorevListesi(liste));
          return h('details', { class: 'kart yazma-acilir' }, h('summary', {}, t('{0} görevleri', [sev])), gorevListesi(liste));
        })));
    // Yedekten durum rozeti değişirse liste yenilenir
    const kok = document.querySelector('.yazma');
    acik = { id: null, tazele: () => { if (kok?.isConnected) sayfaListe(); } };
  }

  // ---------- görev ----------
  function sayfaGorev(g) {
    const [enAz, enCok] = g.uzunluk;
    let duzenle = false;
    const sonuclar = h('div', {});
    const yazmaAlani = h('div', {});
    const digerAlani = h('div', {});

    const alan = h('textarea', { id: 'yazma-metin', rows: 7, maxlength: METIN_SINIRI, lang: 'en', autocapitalize: 'sentences', placeholder: t('İngilizce yaz…') });
    // gorulen: bu ekranın son gördüğü saklı metin. Saklanan arkadan değiştiyse (başka sekme) üstüne yazmadan kopyalanır.
    let gorulen = kayit(g.id).metin;
    alan.value = gorulen;
    const sayac = h('p', { class: 'kucuk soluk yazma-sayac' });
    const uyari = h('p', { class: 'hata', role: 'alert', hidden: true }, t('Metin kaydedilemedi: tarayıcı depolaması dolu ya da kapalı.'));
    const sayacYaz = () => { sayac.textContent = t('{0} kelime', [kelimeSay(alan.value)]) + ' · ' + t('hedef: {0}-{1} kelime', [enAz, enCok]); };
    const metniKaydet = degisen => {
      const eski = kayit(g.id);
      const kopyalar = eski.metin === gorulen ? eski.kopyalar : kopyaListesi(alan.value, [...(eski.kopyalar || []), eski.metin]);
      const oldu = kaydet(g.id, { ...degisen, metin: alan.value, ...(kopyalar && { kopyalar }) });
      if (oldu) gorulen = alan.value;
      return oldu;
    };
    alan.addEventListener('input', () => { uyari.hidden = metniKaydet({}); sayacYaz(); esitlePlanla(); });
    sayacYaz();

    const bitir = () => {
      if (kelimeSay(alan.value) < EN_AZ_KELIME) { alan.focus(); return toast(t('Önce kendi cevabını yaz (en az {0} kelime).', [EN_AZ_KELIME])); }
      // Metin değişmiş olabilir: kontrol listesi yeniden işaretlenir
      const eski = kayit(g.id);
      uyari.hidden = metniKaydet({ bitti: true, isaret: eski.bittiMetin === alan.value ? eski.isaret : [], bittiMetin: alan.value });
      duzenle = false;
      ciz(true);
      esitle();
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
            esitlePlanla();
          } });
          kutu.checked = !!isaret[i];
          return h('label', { class: 'yazma-madde' }, kutu, h('span', {}, madde));
        }));
    }

    // Başka cihazdaki ya da sekmedeki farklı metinler: kişi seçer; silmek için onay gerekir
    function digerMetinler() {
      const k = kayit(g.id);
      const degistirVeCiz = (degisen) => {
        uyari.hidden = kaydet(g.id, degisen);
        gorulen = alan.value = kayit(g.id).metin;
        sayacYaz(); ciz(); esitle();
      };
      digerAlani.replaceChildren(...(k.kopyalar || []).map(kopya => h('div', { class: 'kart' },
        h('h3', {}, t('Bu görev için başka bir metnin daha var')),
        h('p', { class: 'soluk kucuk' }, t('Başka bir cihazda ya da sekmede farklı yazılmış. Silmeden ikisi de saklanır.')),
        h('p', { class: 'yazma-metin', lang: 'en' }, kopya),
        h('div', { class: 'btnler' },
          h('button', { class: 'btn ikincil', type: 'button', onclick: () => {
            const simdi = kayit(g.id);
            degistirVeCiz({ metin: kopya, kopyalar: [...(simdi.kopyalar || []).filter(x => x !== kopya), simdi.metin].filter(x => x.trim()) });
          } }, t('Bunu kullan')),
          h('button', { class: 'btn hayalet', type: 'button', onclick: () => {
            if (confirm(t('Bu metin kalıcı olarak silinsin mi?'))) degistirVeCiz({ kopyalar: (kayit(g.id).kopyalar || []).filter(x => x !== kopya) });
          } }, t('Bu metni sil'))))));
    }

    // Yedekten yeni bir hâl geldi. Yazarken alan yeniden kurulmaz (odak kaybolmasın).
    function tazele() {
      if (!yazmaAlani.isConnected) return;
      const k = kayit(g.id);
      if (k.metin !== alan.value) { alan.value = k.metin; sayacYaz(); }
      gorulen = k.metin;
      if (document.activeElement === alan) digerMetinler(); else ciz();
    }

    function ciz(odakla = false) {
      const bitti = kayit(g.id).bitti;
      const yaziyor = !bitti || duzenle;
      // Yazma alanı yalnız durum değişince yeniden kurulur; yazarken odak kaybolmaz
      yazmaAlani.replaceChildren(yaziyor
        ? h('div', { class: 'kart' },
          h('label', { for: 'yazma-metin' }, t('Senin metnin')),
          alan, sayac, uyari,
          notEl(bitti ? '' : ' ' + t('Site metnini düzeltmez; bitirince örneklerle karşılaştırıp kendin kontrol edeceksin.')),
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
      digerMetinler();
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
      digerAlani,
      sonuclar));
    ciz();
    acik = { id: g.id, tazele };
  }

  function sayfa(id) {
    const g = YAZMA_GOREVLERI.find(x => x.id === id);
    acik = null;
    notlar = [];
    if (g) sayfaGorev(g); else sayfaListe();
    esitle();
  }

  return { sayfa, esitle, disaAktar };
}
