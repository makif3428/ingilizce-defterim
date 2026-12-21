// Tekrar kutusu (Leitner) hesabı ve günlük tur payı: arayüzden bağımsız, saf işlevler (testler tests/kutu.test.mjs).
// app.js bunları içe alır; tarih ve zaman dışarıdan verilir, işlev kendi başına saat okumaz.

// Leitner kutuları: kutu numarası → kaç gün sonra tekrar
export const ARALIK = { 1: 1, 2: 3, 3: 7, 4: 14, 5: 30, 6: 60 };
export const OTURUM_BOYU = 15;

// Leitner kutu hesabı (saf işlev). Vadesi gelmemiş (eski.sonraki > bugunTarih) soruda doğru cevap
// (ipuçlu olsa da) kutuyu ve sonraki tarihini değiştirmez; yanlış her zaman 1. kutuya ve yarına alır.
export function kutuHesapla(eski, dogru, { profil, soru_id, konu, ipucu = 0, yalnizYanlis = false, bugunTarih, gunEkleFn, zaman }) {
  if (eski) {
    if (!dogru) {
      return { ...eski, kutu: 1, sonraki: gunEkleFn(1), yanlis_sayisi: eski.yanlis_sayisi + 1, guncelleme: zaman };
    }
    if (eski.sonraki > bugunTarih) {
      return { ...eski, dogru_sayisi: eski.dogru_sayisi + 1, guncelleme: zaman };
    }
    if (ipucu) {
      // İpucuyla bilinen soru kutuda ilerlemez, yakında tekrar sorulur
      return { ...eski, sonraki: gunEkleFn(ARALIK[eski.kutu]), dogru_sayisi: eski.dogru_sayisi + 1, guncelleme: zaman };
    }
    const kutu = Math.min(eski.kutu + 1, 6);
    return { ...eski, kutu, sonraki: gunEkleFn(ARALIK[kutu]), dogru_sayisi: eski.dogru_sayisi + 1, guncelleme: zaman };
  }
  if (dogru && ipucu) {
    // İpucuyla bilinen soru kutuda ilerlemez, yakında tekrar sorulur
    return { profil, soru_id, konu, kutu: 1, sonraki: gunEkleFn(1), yanlis_sayisi: 0, dogru_sayisi: 1, guncelleme: zaman };
  }
  if (dogru && yalnizYanlis) {
    // YDS: ilk seferde doğru bilinen soru kutuya girmez, yalnız yanlışlar tekrar edilir
    return null;
  }
  if (!dogru) {
    // İlk kez yanlış yapılan soru tekrar kutusuna girer
    return { profil, soru_id, konu, kutu: 1, sonraki: gunEkleFn(1), yanlis_sayisi: 1, dogru_sayisi: 0, guncelleme: zaman };
  }
  // İlk seferde doğru bilinen soru da 2. kutuya girer: 3 gün sonra bir kez daha sorulur,
  // böylece şıkta şansla bilinen yapı da yeniden sınanır (hakem raporu 2026-12-14)
  return { profil, soru_id, konu, kutu: 2, sonraki: gunEkleFn(ARALIK[2]), yanlis_sayisi: 0, dogru_sayisi: 1, guncelleme: zaman };
}

// #70: günün gramer turu OTURUM_BOYU soru olarak kalır. Vadesi gelen tekrar GECIKEN_ESIK'e kadar eskisi gibi
// (en çok 10 tekrar, en az 5 yeni); eşiği aşınca tekrar payı 13'e kadar çıkar, yeni soru buna göre azalır.
// Yeni soru hiç sıfırlanmaz (en az 2): tamamen kesilirse yeni konu öğrenilmez ve çalışma tekrar yığınından ibaret kalır;
// 2 soru akışı canlı tutar, yığın yine de her gün erir.
export const GECIKEN_ESIK = 10, TEKRAR_TAVAN = 13, EN_AZ_YENI = 2;
export function gunlukPay(bekleyen) {
  if (bekleyen <= GECIKEN_ESIK) { const tekrar = bekleyen; return { tekrar, yeni: Math.max(OTURUM_BOYU - tekrar, 5) }; }
  const tekrar = Math.min(bekleyen, TEKRAR_TAVAN);
  return { tekrar, yeni: Math.max(OTURUM_BOYU - tekrar, EN_AZ_YENI) };
}
