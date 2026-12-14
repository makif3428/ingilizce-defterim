// Görev dersleri (#15): testten önce kart kart anlatım.
// Her kartta tek fikir. [[...]] içindeki kısım renkli vurgulanır.
// Kart alanları: baslik, metin, ornekler [{tr, en}], tablo [{ozne, fiil, tr, ornek}],
//   not, hatalar [{yanlis, dogru, neden}], dene [{s, c, a, ipucu}]
// Yazan: Claude (2026-12-14), deneme dersi: am / is / are.
export const DERSLER = {
  be_olumlu: [
    {
      baslik: 'Türkçede ek, İngilizcede kelime',
      metin: 'Türkçede "Ben öğrenciyim" deriz. "Öğrenci" kelimesine -yim eki eklenir, başka kelime gerekmez. İngilizcede bu ek yoktur. Onun yerine ayrı bir kelime yazılır: [[am]], [[is]] ya da [[are]].',
      ornekler: [
        { tr: 'Ben öğrenci[[yim]].', en: 'I [[am]] a student.' },
        { tr: 'O yorgun[[dur]].', en: 'She [[is]] tired.' },
        { tr: 'Biz hazır[[ız]].', en: 'We [[are]] ready.' },
      ],
    },
    {
      baslik: 'Hangisini seçeceğim?',
      metin: 'Seçimi cümlenin başındaki kişi yapar. Bu kişiye "özne" denir. Üç kelime var, özneler üç gruba ayrılır:',
      tablo: [
        { ozne: 'I', fiil: 'am', tr: 'ben', ornek: 'I [[am]] happy.' },
        { ozne: 'he · she · it', fiil: 'is', tr: 'o (tek kişi ya da tek şey)', ornek: 'He [[is]] tall. It [[is]] cold.' },
        { ozne: 'you · we · they', fiil: 'are', tr: 'sen, siz, biz, onlar', ornek: 'We [[are]] friends.' },
      ],
      not: 'Özne bir isim olabilir. O zaman ismi zamire çevir: "my sister" = she → [[is]]. "my parents" = they → [[are]].',
    },
    {
      baslik: 'Konuşurken kısaltılır',
      metin: 'Günlük konuşmada bu kelimeler özneye yapışık ve kısa söylenir. Araya kesme işareti (\') girer. Anlam değişmez.',
      ornekler: [
        { tr: 'I am → I[[\'m]]', en: 'I[[\'m]] hungry.' },
        { tr: 'she is → she[[\'s]]', en: 'She[[\'s]] at school.' },
        { tr: 'they are → they[[\'re]]', en: 'They[[\'re]] late.' },
      ],
    },
    {
      baslik: 'En sık yapılan iki hata',
      hatalar: [
        { yanlis: 'I happy.', dogru: 'I [[am]] happy.', neden: 'Türkçede "Ben mutluyum" derken ayrı bir kelime yok. Bu yüzden İngilizcede de unutulur. İngilizce cümle bu kelime olmadan eksik kalır.' },
        { yanlis: 'My brother are a doctor.', dogru: 'My brother [[is]] a doctor.', neden: '"My brother" tek kişidir, yani he. He ile [[is]] gelir.' },
      ],
    },
    {
      baslik: 'Kendin dene',
      metin: 'Bu iki soru puana sayılmaz. Isınmak için.',
      dene: [
        { s: 'They ___ my friends.', c: ['am', 'is', 'are'], a: 2, ipucu: 'They = onlar. Onlar üçüncü gruptadır, yani are.' },
        { s: 'My cat ___ black.', c: ['am', 'is', 'are'], a: 1, ipucu: 'My cat = it (tek hayvan). It ile is gelir.' },
      ],
    },
  ],
};
