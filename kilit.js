// Görev kilidi: iki kapı (Akif, 2026-12-22). agac.js ve app.js aynı işlevleri kullanır.
// 1) konu: bulunduğun seviyede bir konuyu bitirince o konunun yalnız bir üst seviyesi açılır
// 2) seviye: bir seviyenin %80'i bitince bir üst seviyeye geçilir, oradaki bütün konular açılır
// Seviye sınavıyla gelen kişi kendi seviyesinden başlar; altındaki her şey açıktır. Eski sert ön koşullar durur.
import { GOREVLER, BOLUMLER, kilitAcik } from './agac-veri.js?v=3';
import { SEVIYELER } from './sorular.js?v=22';

export const SEVIYE_ORANI = 0.8;
const GOREV = Object.fromEntries(GOREVLER.map(g => [g.id, g]));
const sira = s => SEVIYELER.indexOf(s);

// tamamMi(id): görev bitti mi · profilSeviye(): kişinin seviyesi
export function kilitKur({ tamamMi, profilSeviye }) {
  const taban = () => Math.max(0, sira(profilSeviye()));
  const hat = (b, sev) => GOREVLER.filter(g => g.b === b && g.sev === sev);
  // Sonradan eklenen görev (ek: true) kapıları zorlaştırmaz: %80 hedefine ve "konu bitti"ye girmez,
  // bitirilirse sayıya eklenir. Böylece yeni görev açık olan hiçbir şeyi kilitlemez.
  const sevSay = sev => {
    const l = GOREVLER.filter(g => g.sev === sev);
    return { biten: l.filter(g => tamamMi(g.id)).length, gerek: Math.ceil(l.filter(g => !g.ek).length * SEVIYE_ORANI), toplam: l.length };
  };
  const sevAcik = sev => {
    const i = sira(sev);
    if (i <= taban()) return true;
    const s = sevSay(SEVIYELER[i - 1]);
    return s.biten >= s.gerek && sevAcik(SEVIYELER[i - 1]);
  };
  const simdiSev = () => SEVIYELER.filter(sevAcik).pop();
  const hatBitti = (b, sev) => { const l = hat(b, sev).filter(g => !g.ek); return l.length > 0 && l.every(g => tamamMi(g.id)); };
  const erken = (b, sev) => { const c = simdiSev(); return sira(sev) === sira(c) + 1 && hatBitti(b, c); };
  const hatAcik = (b, sev) => sevAcik(sev) || erken(b, sev);
  const altta = id => sira(GOREV[id].sev) < taban();
  const gecildi = id => tamamMi(id) || altta(id);
  // Bitmemiş sert ön koşullar (yoksa boş)
  const sebep = id => (altta(id) || kilitAcik(GOREV[id], gecildi) ? [] : GOREV[id].on.filter(([o, t]) => t === 's' && !gecildi(o)).map(([o]) => o));
  const durum = id => (tamamMi(id) ? 'tamam' : hatAcik(GOREV[id].b, GOREV[id].sev) && !sebep(id).length ? 'acik' : 'kilitli');
  // Görevler sayfasında "sıradaki" işaretlenen görev: hattın ilk açık görevi
  const siradaki = (b, sev) => hat(b, sev).find(g => durum(g.id) === 'acik')?.id || null;
  // Seviyenin hatları, bakılacak sırayla: yarım kalan, bitmemiş, biten (ilki Görevler sayfasında açık durur)
  const hatSirasi = sev => {
    const tum = BOLUMLER.map(b => [b.id, hat(b.id, sev)]).filter(x => x[1].length), acik = tum.filter(x => hatAcik(x[0], sev));
    const oncelik = ([, l]) => { const n = l.filter(g => tamamMi(g.id)).length; return n === l.length ? 2 : n ? 0 : 1; };
    return (acik.length ? acik : tum).sort((x, y) => oncelik(x) - oncelik(y)).map(x => x[0]);
  };
  // Bugün sayfasındaki "Sıradaki ders": bulunulan seviye, sonra kişinin seviyesine kadar geride kalanlar,
  // sonra erken açılan üst hat. Açık görev kalmadıysa null.
  const sonrakiDers = () => {
    const c = simdiSev(), i = sira(c);
    for (const sev of [c, ...SEVIYELER.slice(taban(), i).reverse(), SEVIYELER[i + 1]].filter(Boolean)) {
      for (const b of hatSirasi(sev)) { const id = siradaki(b, sev); if (id) return id; }
    }
    return null;
  };
  return { hat, sevSay, sevAcik, simdiSev, hatBitti, erken, hatAcik, altta, gecildi, sebep, durum, siradaki, hatSirasi, sonrakiDers };
}
