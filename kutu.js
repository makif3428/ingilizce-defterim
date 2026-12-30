// Tekrar kutusu (Leitner) hesabı ve günlük tur payı: arayüzden bağımsız, saf işlevler (testler tests/kutu.test.mjs).
// app.js bunları içe alır; tarih ve zaman dışarıdan verilir, işlev kendi başına saat okumaz.

// Leitner kutuları: kutu numarası → kaç gün sonra tekrar
export const ARALIK = { 1: 1, 2: 3, 3: 7, 4: 14, 5: 30, 6: 60 };
export const OTURUM_BOYU = 15;
// Mezuniyet: son kutuda (6) vadesi gelip doğru bilinen kart bir daha sorulmaz. Şemada ayrı sütun yok,
// sonraki tarihi erişilmeyecek bir güne alınır; kart kutuda kalır, başka yerde yanlış yapılırsa 1. kutuya döner.
export const MEZUN_TARIHI = '9999-12-31';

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
    if (eski.kutu >= 6) return { ...eski, sonraki: MEZUN_TARIHI, dogru_sayisi: eski.dogru_sayisi + 1, guncelleme: zaman };
    const kutu = eski.kutu + 1;
    return { ...eski, kutu, sonraki: gunEkleFn(ARALIK[kutu]), dogru_sayisi: eski.dogru_sayisi + 1, guncelleme: zaman };
  }
  if (dogru && ipucu) {
    // İpucuyla bilinen soru kutuda ilerlemez, yakında tekrar sorulur
    return { profil, soru_id, konu, kutu: 1, sonraki: gunEkleFn(1), yanlis_sayisi: 0, dogru_sayisi: 1, guncelleme: zaman };
  }
  if (dogru && yalnizYanlis) {
    // YDS ve görev testi: ilk seferde doğru bilinen soru kutuya girmez, yalnız yanlışlar tekrar edilir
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

// #70: günün gramer turu OTURUM_BOYU soru. Vadesi gelen tekrar GECIKEN_ESIK'e kadar en çok 10 tekrar, en az 5 yeni;
// aşınca tekrar payı 13'e çıkar, en az 2 yeni kalır. Tekrar BIRIKME_ESIK'i (iki tur) aşarsa yeni soru gelmez,
// turun tamamı tekrar olur (Akif, 2026-12-30). Eşik simülasyonla seçildi.
export const GECIKEN_ESIK = 10, TEKRAR_TAVAN = 13, EN_AZ_YENI = 2, BIRIKME_ESIK = 30;
export function gunlukPay(bekleyen) {
  if (bekleyen > BIRIKME_ESIK) return { tekrar: OTURUM_BOYU, yeni: 0 };
  if (bekleyen <= GECIKEN_ESIK) { const tekrar = bekleyen; return { tekrar, yeni: Math.max(OTURUM_BOYU - tekrar, 5) }; }
  const tekrar = Math.min(bekleyen, TEKRAR_TAVAN);
  return { tekrar, yeni: Math.max(OTURUM_BOYU - tekrar, EN_AZ_YENI) };
}

// Kelime tekrarında kutu: doğru bir üst kutu, ipuçlu doğru aynı kutu, yanlış 1. kutu ve yarın.
// 6. kutuda vadesi gelmiş kelime ipucusuz bilinirse mezun olur.
export function kelimeKutusu(eski, dogru, { ipucu = 0, bugunTarih, gunEkleFn }) {
  const onceki = eski.kutu || 1;
  if (!dogru) return { kutu: 1, sonraki: gunEkleFn(1) };
  if (ipucu) return { kutu: onceki, sonraki: gunEkleFn(ARALIK[onceki]) };
  if (onceki >= 6) return { kutu: 6, sonraki: eski.sonraki <= bugunTarih ? MEZUN_TARIHI : eski.sonraki };
  return { kutu: onceki + 1, sonraki: gunEkleFn(ARALIK[onceki + 1]) };
}
