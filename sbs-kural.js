// Yerleştirme sınavının (SBS) kuralı: saf işlevler, testleri tests/sbs-kural.test.mjs.
// Her seviyeden 8 soru sorulur. Alttan yukarı gidilir; seviye soruların en az %62,5'iyle (8'de 5, 16'da 10) geçilir, ilk kalınan yerde durulur.
// 8 soruda 4 ya da 5 doğru sınırda sayılır: o seviyeden 8 soru daha sorulur, karar 16 sorunun toplamıyla verilir (Akif, 2026-12-22).
export const SBS_YERLESTIRME = { g: 3, k: 3, c: 2 }; // seviye başına, ek turda da aynı dağılım
const ILK_TUR = Object.values(SBS_YERLESTIRME).reduce((a, b) => a + b, 0);
const GECME = 0.625, SINIR = [4, 5];

// cevaplar: [{ sev, dogru }]. Dönen: { seviye, sayim: { A1: { dogru, toplam }, ... }, ek }
// ek: önce bu seviyeden ek soru sorulmalı (null ise sonuç kesin)
export function yerlestir(cevaplar, seviyeler) {
  const sayim = Object.fromEntries(seviyeler.map(sv => {
    const l = cevaplar.filter(c => c.sev === sv);
    return [sv, { dogru: l.filter(c => c.dogru).length, toplam: l.length }];
  }));
  let seviye = seviyeler[0];
  for (const sv of seviyeler) {
    const { dogru, toplam } = sayim[sv];
    if (toplam === ILK_TUR && SINIR.includes(dogru)) return { seviye, sayim, ek: sv };
    if (!toplam || dogru < Math.ceil(toplam * GECME)) break;
    seviye = sv;
  }
  return { seviye, sayim, ek: null };
}
