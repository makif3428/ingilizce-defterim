// #3: şıklı soruların bir kısmı yazmalıya çevrildi (1. parti, 30 soru).
// Soru kimliği aynı kalır, yani geçmiş cevaplar ve tekrar kutusu korunur.
// Cümle aynı kaldığı için Kokoro sesi de aynı (parantezdeki ipucu okunmaz).
// s: ipuçlu yeni metin, a: kabul edilen cevaplar (ilki doğru cevap olarak gösterilir).
export const YAZMALI = {
  // a / an / the
  ar1:         { s: 'It takes ___ (a / an / the) hour to get there.', a: ['an'] },
  ar2:         { s: '___ (A / An / The) sun rises in the east.', a: ['The'] },
  ar3:         { s: 'She is ___ (a / an / the) engineer.', a: ['an'] },
  ar4:         { s: 'I bought a book and a pen. ___ (A / An / The) book is very interesting.', a: ['The'] },
  k_ar3:       { s: 'He wants to be ___ (a / an / the) university student.', a: ['a'] },
  k_ar7:       { s: '___ (A / An / The) moon is very bright tonight.', a: ['The'] },
  k_ar8:       { s: 'My brother has ___ (a / an / the) new car.', a: ['a'] },
  g_articles1: { s: 'Antalya is ___ (a / an / the) exciting place for tourists.', a: ['an'] },
  g_articles2: { s: 'Please turn off ___ (a / an / the) light before you leave the room.', a: ['the'] },
  // in / on / at
  pr1:         { s: "The meeting is ___ (in / on / at) 3 o'clock.", a: ['at'] },
  pr2:         { s: 'I was born ___ (in / on / at) 25th May.', a: ['on'] },
  pr3:         { s: 'The keys are ___ (in / on / at) the table.', a: ['on'] },
  pr4:         { s: 'We usually go on holiday ___ (in / on / at) summer.', a: ['in'] },
  k_pr1:       { s: "The film starts ___ (in / on / at) 8 o'clock.", a: ['at'] },
  k_pr2:       { s: 'My birthday is ___ (in / on / at) October.', a: ['in'] },
  k_pr3:       { s: 'We have English class ___ (in / on / at) Tuesday.', a: ['on'] },
  k_pr6:       { s: 'She lives ___ (in / on / at) Istanbul.', a: ['in'] },
  k_pr7:       { s: "I'll meet you ___ (in / on / at) the bus stop.", a: ['at'] },
  g_prepositions2: { s: 'The pharmacy closes ___ (in / on / at) 7:30 every evening.', a: ['at'] },
  k_pr10:      { s: 'The milk is ___ (in / on / at) the fridge.', a: ['in'] },
  // soru kelimeleri (ipucu Türkçe anlam)
  so1:         { s: '"___ (kim) is that man?" "He\'s my uncle."', a: ['Who'] },
  so3:         { s: '"___ (neden) are you late?" "Because I missed the bus."', a: ['Why'] },
  so4:         { s: '"___ (kaç tane) brothers do you have?" "Two."', a: ['How many'] },
  so2:         { s: '"___ (ne kadar) does this jacket cost?" "50 dollars."', a: ['How much'] },
  k_so2:       { s: '"___ (ne zaman) is your birthday?" "In May."', a: ['When'] },
  k_so8:       { s: '"___ (nasıl) are you?" "I\'m fine, thanks."', a: ['How'] },
  g_sorular1:  { s: '"___ (ne zaman) does the bank open?" "At nine o\'clock."', a: ['When', 'What time'] },
  g_sorular3:  { s: '"___ (nasıl) do you get to work?" "By train."', a: ['How'] },
  // much / many
  g_countable3: { s: 'How ___ (much / many) languages does your English teacher speak?', a: ['many'] },
  cn4:         { s: 'How ___ (much / many) people came to the party?', a: ['many'] },
};
