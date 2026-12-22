// Kilit değişiklikleri ilerleme kaybettirmesin: eski kilitlerde (eski-gorevler.json, #15 denetimi öncesi)
// açık ya da bitmiş olan her görev, yeni veride de açık ya da bitmiş kalmalı.
import test from 'node:test';
import assert from 'node:assert/strict';
import { yukle, oku, sorunYoksa } from './yardimci.mjs';

const { GOREVLER, kilitAcik } = await yukle('agac-veri.js');
const { SEVIYELER } = await yukle('sorular.js');
const ESKI = JSON.parse(oku('tests/eski-gorevler.json'));
const YENI = Object.fromEntries(GOREVLER.map(g => [g.id, g]));
const ESKI_G = Object.fromEntries(ESKI.map(g => [g.id, g]));

// agac.js durum() ve app.js gorevDurumu() ile aynı kural
const acik = (tablo, id, bitti, profil, kural) => {
  const altta = o => !!profil && SEVIYELER.indexOf(tablo[o].sev) < SEVIYELER.indexOf(profil);
  return bitti.has(id) || altta(id) || kural(tablo[id], o => bitti.has(o) || altta(o));
};
const eskiKural = (g, gecildi) => g.on.every(([o, tur]) => tur !== 's' || gecildi(o));

// Tekrarlanabilir rastgele sayı
let tohum = 7;
const rast = () => (tohum = (tohum * 48271) % 2147483647) / 2147483647;

// Örnek ilerlemeler: hiç, hepsi, tek tek her görev, her görevin ön koşul zinciri, rastgele kümeler
function ornekler() {
  const idler = ESKI.map(g => g.id);
  const zincir = (id, s = new Set()) => { s.add(id); for (const [o] of ESKI_G[id].on) if (!s.has(o)) zincir(o, s); return s; };
  const liste = [new Set(), new Set(idler), ...idler.map(id => new Set([id])), ...idler.map(id => zincir(id))];
  for (let i = 0; i < 2000; i++) {
    const p = rast();
    liste.push(new Set(idler.filter(() => rast() < p)));
  }
  return liste;
}

test('eski görevlerin hiçbiri kaybolmadı', () => {
  assert.deepEqual(ESKI.filter(g => !YENI[g.id]).map(g => g.id), []);
});

test('eskiden açık olan görev hiçbir seviye ve ilerlemede kilitlenmiyor', () => {
  const s = new Set();
  for (const bitti of ornekler()) {
    for (const profil of [null, ...SEVIYELER]) {
      for (const g of ESKI) {
        if (acik(ESKI_G, g.id, bitti, profil, eskiKural) && !acik(YENI, g.id, bitti, profil, kilitAcik)) {
          s.add(`${g.id} (profil ${profil}, biten: ${[...bitti].slice(0, 6).join(',')})`);
        }
      }
    }
  }
  sorunYoksa(assert, [...s], 'Kilitlenen görev');
});

test('yeni görevler eski görevlere sert ön koşul değil', () => {
  const s = [];
  for (const g of GOREVLER.filter(x => ESKI_G[x.id])) {
    for (const [o, tur] of g.on) if (tur === 's' && !ESKI_G[o]) s.push(`${g.id} → ${o}`);
  }
  sorunYoksa(assert, s, 'Yeni göreve sert kilit');
});

test('eskiOn tanımlı bir göreve bağlı', () => {
  assert.deepEqual(GOREVLER.filter(g => g.eskiOn && !YENI[g.eskiOn]).map(g => g.id), []);
});

test('birden çok göreve bölünen eski konuların her sorusu bir göreve eşlenmiş', async () => {
  const { TUM_SORULAR } = await yukle('sorular.js');
  const { ESLEME } = await yukle('agac-esleme.js');
  const say = {};
  for (const g of GOREVLER) if (g.eski) say[g.eski] = (say[g.eski] || 0) + 1;
  assert.deepEqual(TUM_SORULAR.filter(q => say[q.konu] > 1 && !ESLEME[q.id]).map(q => q.id), []);
});

test('sonradan eklenen (ek) görev iki kapılı kilitte hiçbir görevi kapatmıyor', async () => {
  const { kilitKur, SEVIYE_ORANI } = await yukle('kilit.js');
  // İki kapılı kilit geldiğinde var olan 98 görev; karşılaştırma kuralı yalnız bunlarla hesaplar.
  // Sonradan eklenen her görev `ek: true` taşımalı, yoksa bu test kapanan görevleri listeler.
  const PR93 = ['kelime_sirasi', 'this_that', 'iyelik_zamir', 'ozne_sorusu', 'ed_ing'];
  const asil = GOREVLER.filter(g => ESKI_G[g.id] || PR93.includes(g.id));
  assert.equal(asil.length, 98);
  const eskiDurum = (bitti, profil) => {
    const sira = s => SEVIYELER.indexOf(s), taban = Math.max(0, sira(profil));
    const sevAcik = sev => {
      if (sira(sev) <= taban) return true;
      const alt = SEVIYELER[sira(sev) - 1], l = asil.filter(g => g.sev === alt);
      return l.filter(g => bitti.has(g.id)).length >= Math.ceil(l.length * SEVIYE_ORANI) && sevAcik(alt);
    };
    const c = SEVIYELER.filter(sevAcik).pop();
    const hatBitti = b => { const l = asil.filter(g => g.b === b && g.sev === c); return l.length > 0 && l.every(g => bitti.has(g.id)); };
    const altta = id => sira(YENI[id].sev) < taban;
    return g => bitti.has(g.id) || ((sevAcik(g.sev) || (sira(g.sev) === sira(c) + 1 && hatBitti(g.b))) &&
      (altta(g.id) || kilitAcik(g, o => bitti.has(o) || altta(o))));
  };
  const s = new Set(), idler = asil.map(g => g.id);
  const liste = ornekler();
  // Her seviye ve konu için tam biten kümeler (kapı sınırları)
  for (const sev of SEVIYELER) {
    const alt = asil.filter(g => SEVIYELER.indexOf(g.sev) <= SEVIYELER.indexOf(sev)).map(g => g.id);
    for (let n = 0; n <= alt.length; n++) liste.push(new Set(alt.slice(0, n)));
    for (const g of asil.filter(x => x.sev === sev)) liste.push(new Set(asil.filter(x => x.b === g.b && x.sev === sev).map(x => x.id)));
  }
  for (const bitti of liste.map(x => new Set([...x].filter(id => idler.includes(id))))) {
    for (const profil of SEVIYELER) {
      const once = eskiDurum(bitti, profil), k = kilitKur({ tamamMi: id => bitti.has(id), profilSeviye: () => profil });
      for (const g of asil) if (once(g) && k.durum(g.id) === 'kilitli') s.add(`${g.id} (profil ${profil})`);
    }
  }
  sorunYoksa(assert, [...s], 'Kilitlenen görev');
});
