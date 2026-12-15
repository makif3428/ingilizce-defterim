// Görev kitabı: "Detaylı ders" içeriği (veri; mantık yok). Render agac.js'te (detayliDers).
// Görevin kısa dersi (agac-dersler.js, kart kart) ve Özet sekmesindeki kuralın yanında, her görev için
// uzun ve ayrıntılı anlatım. Şimdilik boş: bir görevin kaydı yoksa sekmede "yakında" yazısı görünür.
//
// Biçim (anahtar: agac-veri.js GOREVLER içindeki görev id'si):
//   DETAYLI_DERSLER = {
//     '<gorevId>': {
//       guncelleme: 'YYYY-MM-DD',          // içeriğin son düzenlendiği gün
//       bolumler: [
//         {
//           baslik: 'Bölüm başlığı',
//           metin: 'Anlatım. [[Vurgulanacak kısım]] çift köşeli parantezle yazılır.',
//           ornekler: [ { en: 'She [[is]] a doctor.', tr: 'O bir doktor.' } ],   // isteğe bağlı
//           not: 'Kısa ipucu ya da uyarı.',                                       // isteğe bağlı
//         },
//       ],
//     },
//   };
// metin, en, tr ve not alanlarında [[...]] vurgu olur (agac.js vurgula()). Paragraf ayırmak için metinde "\n\n" kullan.
// Bu dosya değişince onu import eden yerdeki ?v=N artırılır (agac.js).
export const DETAYLI_DERSLER = {};
