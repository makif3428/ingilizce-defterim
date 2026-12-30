import { EK } from './pratik_ek.js?v=5';
import { CEVIRI } from './ceviri.js?v=13';
import { EK2 } from './pratik_ek2.js?v=4';
import { EK3 } from './pratik_ek3.js?v=5';
import { EK4 } from './pratik_ek4.js?v=4';
import { YAZMALI } from './pratik_ek5.js?v=3';
// Soru bankası.
// t: 'mc' (şıklı) ya da 'yaz' (cevabı yaz). a: mc'de doğru şıkkın sırası (0'dan), yaz'da kabul edilen cevaplar.
// ac: cevaptan sonra gösterilen kısa Türkçe açıklama.

export const SEVIYELER = ['A1', 'A2', 'B1', 'B2', 'C1'];

export const KONULAR = {
  // A1
  tobe:            { ad: 'To be (am / is / are)', sev: 'A1', kural: 'I → am, he/she/it → is, you/we/they → are. Olumsuz: is not (isn\'t), are not (aren\'t). Soru: Is she…? Are you…?' },
  present_simple:  { ad: 'Geniş zaman (Present Simple)', sev: 'A1', kural: 'Alışkanlık ve genel gerçekler. He/she/it ile fiile -s gelir (works, goes, watches). Olumsuz ve soruda do/does kullanılır, fiil yalın kalır: She doesn\'t like… / Does he work…?' },
  articles:        { ad: 'A / an / the', sev: 'A1', kural: 'a: sessiz harf sesiyle başlayan tekil sayılabilir isim (a car). an: sesli harf sesi (an apple, an hour). the: bilinen, daha önce geçen ya da tek olan şey (the sun, the book I bought).' },
  there_plural:    { ad: 'There is / are, çoğullar', sev: 'A1', kural: 'There is + tekil, There are + çoğul. Çoğul: -s (books), -es (boxes), düzensizler: man→men, child→children, person→people.' },
  possessive:      { ad: 'İyelik (my, his, \'s)', sev: 'A1', kural: 'my, your, his, her, its, our, their + isim. Sahiplik: Ali\'s car. it\'s = it is, its = onun (cansız).' },
  prepositions:    { ad: 'In / on / at (zaman, yer)', sev: 'A1', kural: 'Zaman: at + saat (at 5), on + gün/tarih (on Monday), in + ay/yıl/mevsim (in May, in 2020). Yer: at (nokta: at the door), on (yüzey: on the table), in (içinde: in the box, in Ankara).' },
  sorular:         { ad: 'Soru kelimeleri', sev: 'A1', kural: 'What (ne), Where (nerede), When (ne zaman), Who (kim), Why (neden), How (nasıl), How many (kaç tane, sayılabilir), How much (ne kadar, sayılamaz / fiyat).' },
  // A2
  past_simple:     { ad: 'Geçmiş zaman (Past Simple)', sev: 'A2', kural: 'Bitmiş geçmiş olay: -ed (worked) ya da düzensiz (go→went, see→saw). Olumsuz ve soruda did + yalın fiil: I didn\'t go. Did you see…?' },
  present_continuous: { ad: 'Şimdiki zaman (Present Continuous)', sev: 'A2', kural: 'Şu an olan şey: am/is/are + fiil-ing (She is reading). "Look!", "now", "at the moment" ipucudur. like, know, want gibi durum fiilleri genelde -ing almaz.' },
  comparatives:    { ad: 'Karşılaştırma (-er / the -est)', sev: 'A2', kural: 'Kısa sıfat: big → bigger → the biggest. Uzun sıfat: more beautiful → the most beautiful. Düzensiz: good → better → the best, bad → worse → the worst. Karşılaştırmada "than" kullanılır.' },
  countable:       { ad: 'Much / many / some / any', sev: 'A2', kural: 'many + sayılabilir çoğul (many books), much + sayılamaz (much water, much money). some: olumlu cümle ve ikram; any: olumsuz ve soru. a few (sayılabilir), a little (sayılamaz).' },
  future:          { ad: 'Will / be going to', sev: 'A2', kural: 'be going to: önceden verilmiş karar ya da kanıtı görülen tahmin (Look at the clouds, it\'s going to rain). will: o an verilen karar, söz, genel tahmin (I\'ll help you).' },
  modals:          { ad: 'Can / have to / must / should', sev: 'A2', kural: 'can: yapabilmek/izin. have to: dış zorunluluk (kural). must: güçlü zorunluluk; mustn\'t: yasak. don\'t have to: gerek yok. should: tavsiye. Hepsinden sonra fiil yalın gelir.' },
  // B1
  present_perfect: { ad: 'Present Perfect', sev: 'B1', kural: 'have/has + V3. Geçmişten şimdiye süren (I have lived here since 2020), deneyim (Have you ever been…?), sonucu şimdi önemli olan (I\'ve lost my keys). since + başlangıç noktası, for + süre. Belli bir geçmiş zamanla (yesterday, in 2019) kullanılmaz.' },
  past_continuous: { ad: 'Past Continuous', sev: 'B1', kural: 'was/were + -ing: geçmişte belli bir anda süren olay. Uzun olay past continuous, araya giren kısa olay past simple: I was cooking when he called.' },
  conditionals:    { ad: 'If cümleleri (0, 1, 2)', sev: 'B1', kural: '1. tip (gerçek olasılık): If + present, will + fiil. 2. tip (hayali/şimdiki): If + past, would + fiil (If I were you, I would…). If kısmında will/would kullanılmaz.' },
  passive:         { ad: 'Edilgen yapı (Passive)', sev: 'B1', kural: 'be + V3. Zamanı "be" taşır: is made, was built, has been sold, will be done. Yapan önemliyse "by" ile eklenir.' },
  gerund_inf:      { ad: '-ing mi to mu?', sev: 'B1', kural: '-ing alanlar: enjoy, finish, avoid, mind, suggest, keep. to alanlar: want, decide, hope, plan, refuse, need. Edatlardan sonra hep -ing: interested in learning, good at swimming.' },
  relative:        { ad: 'Who / which / that / where / whose', sev: 'B1', kural: 'who: insan, which: nesne/hayvan, that: ikisi de (virgülsüz cümlede), where: yer, whose: sahiplik (the man whose car…).' },
  // B2
  conditionals_ileri: { ad: '3. tip ve karışık if cümleleri', sev: 'B2', kural: '3. tip (geçmişe pişmanlık): If + had V3, would have V3. Karışık: geçmiş koşul → şimdiki sonuç: If I had studied, I would be a doctor now.' },
  reported:        { ad: 'Dolaylı anlatım (Reported Speech)', sev: 'B2', kural: 'Zaman bir geri kayar: am/is → was, will → would, can → could, past → had V3. Sorular düz cümle sırasına döner: She asked where I lived. Tell + kişi (told me), say + kişisiz (said that).' },
  modals_past:     { ad: 'Must have / should have / can\'t have', sev: 'B2', kural: 'must have V3: geçmişe dair güçlü tahmin. can\'t have V3: imkânsız. might/could have V3: olası. should have V3: yapmalıydın ama yapmadın (eleştiri/pişmanlık).' },
  used_to:         { ad: 'Used to / be used to', sev: 'B2', kural: 'used to + fiil: eskiden yapardım, artık yok (I used to smoke). be used to + -ing: alışkın olmak (I\'m used to waking up early). get used to: alışmak.' },
  linking:         { ad: 'Although / despite / however', sev: 'B2', kural: 'although / even though + tam cümle (özne+fiil). despite / in spite of + isim ya da -ing. however: iki cümle arasında, genelde noktadan sonra ve virgülle.' },
  phrasal:         { ad: 'Phrasal verbs', sev: 'B2', kural: 'look after (bakmak), look for (aramak), give up (bırakmak), find out (öğrenmek), put off (ertelemek), turn down (reddetmek), get on with (iyi geçinmek), run out of (tükenmek).' },
  causative:       { ad: 'Have something done', sev: 'B2', kural: 'Bir işi başkasına yaptırmak: have/get + nesne + V3. I had my car repaired. She is going to get her hair cut.' },
  wish:            { ad: 'Wish / if only', sev: 'B2', kural: 'Şimdiki dilek: wish + past (I wish I had more time). Geçmişe pişmanlık: wish + had V3 (I wish I had studied). Başkasından şikâyet: wish + would (I wish you would stop).' },
  // C1
  inversion:       { ad: 'Devrik yapı (Inversion)', sev: 'C1', kural: 'Olumsuz/kısıtlayıcı ifade başa gelince yardımcı fiil özneden önce gelir: Never have I seen… / Not only was he late, but… / Hardly had we arrived when… / No sooner had… than…' },
  collocations:    { ad: 'Kelime öbekleri (Collocations)', sev: 'C1', kural: 'Bazı kelimeler kalıp halinde gider: make a decision, do research, draw criticism, pay attention, take into account, raise awareness, a compelling argument, heavy traffic.' },
  cleft:           { ad: 'Vurgu cümleleri (It was … that / What …)', sev: 'C1', kural: 'Bir bilgiyi öne çıkarmak için: It was Ali who/that called. / What I need is rest. / All I want is … / It wasn\'t until … that … The reason why … is … / The place where … is … What ile başlayan kısım genellikle tekil sayılır: What surprised me was … (çoğul tümleçte are de olur).' },
  reporting_passive: { ad: 'It is said that / He is said to', sev: 'C1', kural: 'Söylenti ve genel kanı: It is said/believed/reported that + cümle. Ya da özne başa: He is said to be (şimdi) / to have V3 (geçmiş) / to be -ing (süren) / to have been -ing (geçmişte süren). There is said to be …' },
  word_formation:  { ad: 'Kelime türetme', sev: 'C1', kural: 'Ön ekler: un-, in-, im- (p/m önünde), ir- (r önünde), il- (l önünde), dis-, mis-. Son ekler: isim -tion, -ment, -ness, -ity, -ance/-ence, -al; sıfat -able, -ive, -ful, -less, -ous; fiil -en, -ise/-ize, -ify; zarf -ly.' },
  ileri_yapilar:   { ad: 'İleri yapılar', sev: 'C1', kural: 'Participle clause: Having finished the report, she left. Subjunctive: It is essential that he be/submit… (fiil yalın). It\'s high time we left (past ile).' },
};

// ---------- Seviye testi (40 soru, her seviyeden 8) ----------
export const SEVIYE_TESTI = [
  // A1
  { id: 'p1', konu: 'tobe', sev: 'A1', t: 'mc', s: 'My sister ___ a teacher.', c: ['am', 'is', 'are', 'be'], a: 1, ac: 'Tekil üçüncü kişi (my sister = she) ile "is" kullanılır.' },
  { id: 'p2', konu: 'present_simple', sev: 'A1', t: 'mc', s: 'He ___ coffee every morning.', c: ['drink', 'drinks', 'drinking', 'is drink'], a: 1, ac: 'Geniş zamanda he/she/it ile fiile -s gelir: drinks.' },
  { id: 'p3', konu: 'articles', sev: 'A1', t: 'mc', s: 'I have ___ umbrella.', c: ['a', 'an', 'the', '-'], a: 1, ac: '"umbrella" sesli harf sesiyle başlar, bu yüzden "an".' },
  { id: 'p4', konu: 'there_plural', sev: 'A1', t: 'mc', s: 'There ___ two books on the table.', c: ['is', 'are', 'be', 'am'], a: 1, ac: '"two books" çoğul, bu yüzden "There are".' },
  { id: 'p5', konu: 'possessive', sev: 'A1', t: 'mc', s: 'This is Ali\'s car. It\'s ___ car.', c: ['he', 'his', 'him', 'he\'s'], a: 1, ac: 'Sahiplik bildiren sıfat: his car (onun arabası).' },
  { id: 'p6', konu: 'prepositions', sev: 'A1', t: 'mc', s: 'My birthday is ___ May.', c: ['on', 'at', 'in', 'to'], a: 2, ac: 'Aylarla "in" kullanılır: in May.' },
  { id: 'p7', konu: 'present_simple', sev: 'A1', t: 'mc', s: 'They ___ like fish.', c: ['doesn\'t', 'don\'t', 'isn\'t', 'aren\'t'], a: 1, ac: '"They" ile olumsuz geniş zaman: don\'t + yalın fiil.' },
  { id: 'p8', konu: 'sorular', sev: 'A1', t: 'mc', s: '"___ do you live?" "In Ankara."', c: ['What', 'Who', 'Where', 'When'], a: 2, ac: 'Cevap bir yer, bu yüzden "Where".' },
  // A2
  { id: 'p9', konu: 'past_simple', sev: 'A2', t: 'mc', s: 'We ___ to Izmir last summer.', c: ['go', 'went', 'gone', 'goes'], a: 1, ac: '"last summer" bitmiş geçmiş: go → went.' },
  { id: 'p10', konu: 'present_continuous', sev: 'A2', t: 'mc', s: 'Look! It ___.', c: ['rains', 'is raining', 'rain', 'rained'], a: 1, ac: '"Look!" şu an olduğunu gösterir: is raining.' },
  { id: 'p11', konu: 'comparatives', sev: 'A2', t: 'mc', s: 'My house is ___ than yours.', c: ['big', 'bigger', 'biggest', 'more big'], a: 1, ac: 'Kısa sıfat + than: bigger than.' },
  { id: 'p12', konu: 'countable', sev: 'A2', t: 'mc', s: 'How ___ money do you have?', c: ['many', 'much', 'few', 'lot'], a: 1, ac: '"money" sayılamaz, bu yüzden "much".' },
  { id: 'p13', konu: 'future', sev: 'A2', t: 'mc', s: 'Look at those dark clouds! It ___ rain.', c: ['will to', 'is going to', 'going', 'shall to'], a: 1, ac: 'Kanıtı görülen tahmin: be going to.' },
  { id: 'p14', konu: 'modals', sev: 'A2', t: 'mc', s: 'You ___ wear a seatbelt. It\'s the law.', c: ['can', 'have to', 'might', 'would'], a: 1, ac: 'Kural/yasa kaynaklı zorunluluk: have to.' },
  { id: 'p15', konu: 'past_simple', sev: 'A2', t: 'mc', s: 'I ___ see him yesterday.', c: ['didn\'t', 'don\'t', 'wasn\'t', 'haven\'t'], a: 0, ac: 'Geçmişte olumsuz: didn\'t + yalın fiil.' },
  { id: 'p16', konu: 'comparatives', sev: 'A2', t: 'mc', s: 'This is the ___ film I have ever seen.', c: ['good', 'better', 'best', 'most good'], a: 2, ac: 'good → better → the best (düzensiz).' },
  // B1
  { id: 'p17', konu: 'present_perfect', sev: 'B1', t: 'mc', s: 'I ___ in this city since 2020.', c: ['live', 'lived', 'have lived', 'am living'], a: 2, ac: '"since 2020" geçmişten şimdiye süren durum: have lived.' },
  { id: 'p18', konu: 'past_continuous', sev: 'B1', t: 'mc', s: 'I ___ TV when the phone rang.', c: ['watched', 'was watching', 'am watching', 'have watched'], a: 1, ac: 'Süren olay (TV izliyordum) past continuous, araya giren olay past simple.' },
  { id: 'p19', konu: 'conditionals', sev: 'B1', t: 'mc', s: 'If it rains tomorrow, we ___ at home.', c: ['stay', 'will stay', 'would stay', 'stayed'], a: 1, ac: '1. tip: If + present, will + fiil.' },
  { id: 'p20', konu: 'conditionals', sev: 'B1', t: 'mc', s: 'If I ___ rich, I would travel the world.', c: ['am', 'were', 'will be', 'have been'], a: 1, ac: '2. tip hayali durum: If + past (I were), would + fiil.' },
  { id: 'p21', konu: 'passive', sev: 'B1', t: 'mc', s: 'This bridge ___ in 1973.', c: ['built', 'was built', 'has built', 'is building'], a: 1, ac: 'Köprü kendi yapmadı, yapıldı: edilgen geçmiş, was built.' },
  { id: 'p22', konu: 'gerund_inf', sev: 'B1', t: 'mc', s: 'I enjoy ___ books.', c: ['read', 'to read', 'reading', 'reads'], a: 2, ac: '"enjoy" -ing alır.' },
  { id: 'p23', konu: 'relative', sev: 'B1', t: 'mc', s: 'The woman ___ lives next door is a doctor.', c: ['which', 'who', 'whose', 'where'], a: 1, ac: 'İnsan için "who".' },
  { id: 'p24', konu: 'present_perfect', sev: 'B1', t: 'mc', s: 'Have you ever ___ sushi?', c: ['eat', 'ate', 'eaten', 'eating'], a: 2, ac: 'Have + V3: eaten.' },
  // B2
  { id: 'p25', konu: 'conditionals_ileri', sev: 'B2', t: 'mc', s: 'If you had told me, I ___ you.', c: ['would had helped', 'would have helped', 'will help', 'had helped'], a: 1, ac: '3. tip: If + had V3, would have V3.' },
  { id: 'p26', konu: 'reported', sev: 'B2', t: 'mc', s: 'She said, "I am tired." → She said that she ___ tired.', c: ['am', 'was', 'has been', 'be'], a: 1, ac: 'Dolaylı anlatımda am → was.' },
  { id: 'p27', konu: 'modals_past', sev: 'B2', t: 'mc', s: 'The ground is wet. It ___ rained last night.', c: ['must have', 'should have', 'can\'t have', 'would have'], a: 0, ac: 'Kanıta dayalı güçlü geçmiş tahmini: must have V3.' },
  { id: 'p28', konu: 'used_to', sev: 'B2', t: 'mc', s: 'I ___ play football every day when I was a child.', c: ['use to', 'used to', 'was used to', 'am used to'], a: 1, ac: 'Eskiden yapılan, artık yapılmayan alışkanlık: used to + fiil.' },
  { id: 'p29', konu: 'linking', sev: 'B2', t: 'mc', s: '___ the rain, we went out.', c: ['Although', 'Despite', 'However', 'Even'], a: 1, ac: '"the rain" bir isim; isimden önce despite. Although tam cümle ister.' },
  { id: 'p30', konu: 'phrasal', sev: 'B2', t: 'mc', s: 'Can you ___ my cat while I\'m on holiday?', c: ['look after', 'look for', 'look up', 'look into'], a: 0, ac: 'look after = bakmak, ilgilenmek.' },
  { id: 'p31', konu: 'causative', sev: 'B2', t: 'mc', s: 'I\'m going to ___ my hair cut tomorrow.', c: ['make', 'have', 'let', 'do'], a: 1, ac: 'Başkasına yaptırmak: have + nesne + V3.' },
  { id: 'p32', konu: 'wish', sev: 'B2', t: 'mc', s: 'I wish I ___ more free time.', c: ['have', 'had', 'will have', 'am having'], a: 1, ac: 'Şimdiki durumla ilgili dilek: wish + past.' },
  // C1
  { id: 'p33', konu: 'inversion', sev: 'C1', t: 'mc', s: 'Not only ___ late, but he also forgot the tickets.', c: ['he was', 'was he', 'he is', 'did he be'], a: 1, ac: '"Not only" başa gelince devrik: was he.' },
  { id: 'p34', konu: 'inversion', sev: 'C1', t: 'mc', s: 'Hardly ___ arrived when it started to rain.', c: ['we had', 'had we', 'we have', 'did we'], a: 1, ac: 'Hardly had + özne + V3 … when …' },
  { id: 'p35', konu: 'collocations', sev: 'C1', t: 'mc', s: 'The new law has ___ a lot of criticism.', c: ['drawn', 'made', 'done', 'put'], a: 0, ac: 'Kalıp: draw criticism (eleştiri toplamak).' },
  { id: 'p36', konu: 'conditionals_ileri', sev: 'C1', t: 'mc', s: 'If I had studied medicine, I ___ a doctor now.', c: ['would be', 'would have been', 'will be', 'am'], a: 0, ac: 'Karışık tip: geçmiş koşul, şimdiki sonuç ("now"): would be.' },
  { id: 'p37', konu: 'ileri_yapilar', sev: 'C1', t: 'mc', s: 'It is essential that every student ___ the form by Friday.', c: ['submit', 'to submit', 'submitting', 'will submit'], a: 0, ac: 'essential/important that … yapısında fiil yalın kalır (subjunctive).' },
  { id: 'p38', konu: 'modals_past', sev: 'C1', t: 'mc', s: 'You ___ told me earlier! Now it\'s too late.', c: ['should have', 'must have', 'could', 'would'], a: 0, ac: 'Yapılması gerekip yapılmayan şey: should have V3.' },
  { id: 'p39', konu: 'collocations', sev: 'C1', t: 'mc', s: 'Her argument was so ___ that everyone was convinced.', c: ['compelling', 'compelled', 'complying', 'compiled'], a: 0, ac: 'a compelling argument = ikna edici argüman.' },
  { id: 'p40', konu: 'ileri_yapilar', sev: 'C1', t: 'mc', s: '___ the report, she sent it to her boss.', c: ['Having finished', 'Finished', 'Having finishing', 'To have finished'], a: 0, ac: 'Önce biten eylem: Having + V3.' },
];

// ---------- Konu pratik soruları ----------
export const PRATIK = [
  // tobe
  { id: 'tb1', konu: 'tobe', t: 'mc', s: 'We ___ from Turkey.', c: ['is', 'am', 'are', 'be'], a: 2, ac: 'We ile "are".' },
  { id: 'tb2', konu: 'tobe', t: 'yaz', s: 'I ___ (be) very happy today.', a: ['am', '\'m'], ac: 'I ile "am".' },
  { id: 'tb3', konu: 'tobe', t: 'mc', s: '___ your parents at home?', c: ['Is', 'Am', 'Are', 'Do'], a: 2, ac: 'your parents = they → Are … ?' },
  { id: 'tb4', konu: 'tobe', t: 'yaz', s: 'The weather ___ (not / be) cold today.', a: ['is not', 'isn\'t'], ac: 'Tekil özne, olumsuz: isn\'t.' },
  // present simple
  { id: 'ps1', konu: 'present_simple', t: 'yaz', s: 'She ___ (work) in a bank.', a: ['works'], ac: 'She ile fiile -s: works.' },
  { id: 'ps2', konu: 'present_simple', t: 'mc', s: '___ he speak English?', c: ['Do', 'Does', 'Is', 'Has'], a: 1, ac: 'He ile soru: Does + yalın fiil.' },
  { id: 'ps3', konu: 'present_simple', t: 'yaz', s: 'My brother ___ (watch) football every weekend.', a: ['watches'], ac: '-ch ile biten fiil: -es alır (watches).' },
  { id: 'ps4', konu: 'present_simple', t: 'mc', s: 'She doesn\'t ___ meat.', c: ['eats', 'eat', 'eating', 'ate'], a: 1, ac: 'doesn\'t sonrası fiil yalın: eat.' },
  // articles
  { id: 'ar1', konu: 'articles', t: 'mc', s: 'It takes ___ hour to get there.', c: ['a', 'an', 'the', '-'], a: 1, ac: '"hour" h okunmaz, sesli harf sesiyle başlar: an hour.' },
  { id: 'ar2', konu: 'articles', t: 'mc', s: '___ sun rises in the east.', c: ['A', 'An', 'The', '-'], a: 2, ac: 'Tek olan şeyler "the" alır.' },
  { id: 'ar3', konu: 'articles', t: 'mc', s: 'She is ___ engineer.', c: ['a', 'an', 'the', '-'], a: 1, ac: 'Meslekler a/an alır; engineer sesliyle başlar: an.' },
  { id: 'ar4', konu: 'articles', t: 'mc', s: 'I bought a book and a pen. ___ book is very interesting.', c: ['A', 'An', 'The', '-'], a: 2, ac: 'Daha önce bahsedilen şey: the.' },
  // there / plural
  { id: 'tp1', konu: 'there_plural', t: 'yaz', s: 'There are three ___ (child) in the garden.', a: ['children'], ac: 'child → children (düzensiz çoğul).' },
  { id: 'tp2', konu: 'there_plural', t: 'mc', s: 'There ___ some milk in the fridge.', c: ['is', 'are', 'be', 'have'], a: 0, ac: 'milk sayılamaz, tekil gibi: There is.' },
  { id: 'tp3', konu: 'there_plural', t: 'yaz', s: 'I need two ___ (box).', a: ['boxes'], ac: '-x ile biten: -es (boxes).' },
  { id: 'tp4', konu: 'there_plural', t: 'mc', s: 'How many ___ are there in your class?', c: ['person', 'peoples', 'people', 'a people'], a: 2, ac: 'person → people.' },
  // possessive
  { id: 'po1', konu: 'possessive', t: 'mc', s: 'The dog is eating ___ food.', c: ['it\'s', 'its', 'it', 'itself'], a: 1, ac: 'its = onun (sahiplik). it\'s = it is.' },
  { id: 'po2', konu: 'possessive', t: 'mc', s: 'We love ___ new house.', c: ['us', 'our', 'we', 'ours'], a: 1, ac: 'we → our + isim.' },
  { id: 'po3', konu: 'possessive', t: 'mc', s: 'This is ___ bag.', c: ['Ayşe', 'Ayşe\'s', 'Ayşes', 'of Ayşe'], a: 1, ac: 'İnsanla sahiplik: \'s.' },
  { id: 'po4', konu: 'possessive', t: 'yaz', s: 'They love ___ (they) children very much.', a: ['their'], ac: 'they → their.' },
  // prepositions
  { id: 'pr1', konu: 'prepositions', t: 'mc', s: 'The meeting is ___ 3 o\'clock.', c: ['in', 'on', 'at', 'by'], a: 2, ac: 'Saatlerle "at".' },
  { id: 'pr2', konu: 'prepositions', t: 'mc', s: 'I was born ___ 25th May.', c: ['in', 'on', 'at', 'to'], a: 1, ac: 'Tarihlerle "on".' },
  { id: 'pr3', konu: 'prepositions', t: 'mc', s: 'The keys are ___ the table.', c: ['in', 'on', 'at', 'of'], a: 1, ac: 'Yüzeyin üstü: on.' },
  { id: 'pr4', konu: 'prepositions', t: 'mc', s: 'We usually go on holiday ___ summer.', c: ['in', 'on', 'at', 'by'], a: 0, ac: 'Mevsimlerle "in".' },
  // sorular
  { id: 'so1', konu: 'sorular', t: 'mc', s: '"___ is that man?" "He\'s my uncle."', c: ['What', 'Who', 'Which', 'Whose'], a: 1, ac: 'Kişi soruluyor: Who.' },
  { id: 'so2', konu: 'sorular', t: 'mc', s: '"___ does this jacket cost?" "50 dollars."', c: ['How many', 'How much', 'How long', 'What'], a: 1, ac: 'Fiyat: How much.' },
  { id: 'so3', konu: 'sorular', t: 'mc', s: '"___ are you late?" "Because I missed the bus."', c: ['Why', 'When', 'How', 'Where'], a: 0, ac: '"Because" cevabı: Why.' },
  { id: 'so4', konu: 'sorular', t: 'mc', s: '"___ brothers do you have?" "Two."', c: ['How much', 'How many', 'How old', 'Which'], a: 1, ac: 'Sayılabilir çoğul: How many.' },
  // past simple
  { id: 'pa1', konu: 'past_simple', t: 'yaz', s: 'I ___ (see) a great film last night.', a: ['saw'], ac: 'see → saw (düzensiz).' },
  { id: 'pa2', konu: 'past_simple', t: 'yaz', s: 'She ___ (buy) a new phone yesterday.', a: ['bought'], ac: 'buy → bought.' },
  { id: 'pa3', konu: 'past_simple', t: 'mc', s: 'Did you ___ your homework?', c: ['finished', 'finish', 'finishing', 'finishes'], a: 1, ac: 'did sonrası fiil yalın.' },
  { id: 'pa4', konu: 'past_simple', t: 'yaz', s: 'We ___ (stop) at a café on the way.', a: ['stopped'], ac: 'Kısa fiilde son sessiz harf ikizlenir: stop → stopped.' },
  // present continuous
  { id: 'pc1', konu: 'present_continuous', t: 'yaz', s: 'Be quiet! The baby ___ (sleep).', a: ['is sleeping', '\'s sleeping'], ac: 'Şu an: is sleeping.' },
  { id: 'pc2', konu: 'present_continuous', t: 'mc', s: 'I ___ this soup. It\'s delicious.', c: ['am loving', 'love', 'loving', 'am love'], a: 1, ac: 'love gibi durum fiilleri genelde -ing almaz.' },
  { id: 'pc3', konu: 'present_continuous', t: 'mc', s: 'What ___ you doing right now?', c: ['do', 'are', 'is', 'does'], a: 1, ac: 'Şimdiki zaman sorusu: are you doing.' },
  { id: 'pc4', konu: 'present_continuous', t: 'yaz', s: 'They ___ (swim) in the lake at the moment.', a: ['are swimming', '\'re swimming'], ac: 'swim → swimming (m ikizlenir).' },
  // comparatives
  { id: 'co1', konu: 'comparatives', t: 'yaz', s: 'Today is ___ (hot) than yesterday.', a: ['hotter'], ac: 'hot → hotter (t ikizlenir).' },
  { id: 'co2', konu: 'comparatives', t: 'mc', s: 'This exam was ___ than the last one.', c: ['more difficult', 'difficulter', 'most difficult', 'more difficulter'], a: 0, ac: 'Uzun sıfat: more difficult.' },
  { id: 'co3', konu: 'comparatives', t: 'yaz', s: 'That was the ___ (bad) day of my life.', a: ['worst'], ac: 'bad → worse → the worst.' },
  { id: 'co4', konu: 'comparatives', t: 'mc', s: 'My sister is as tall ___ me.', c: ['than', 'as', 'like', 'that'], a: 1, ac: 'Eşitlik: as … as.' },
  // countable
  { id: 'cn1', konu: 'countable', t: 'mc', s: 'There aren\'t ___ apples left.', c: ['some', 'any', 'much', 'a little'], a: 1, ac: 'Olumsuz cümlede any.' },
  { id: 'cn2', konu: 'countable', t: 'mc', s: 'I have ___ friends in London.', c: ['a few', 'a little', 'much', 'any'], a: 0, ac: 'Sayılabilir çoğul, olumlu: a few.' },
  { id: 'cn3', konu: 'countable', t: 'mc', s: 'Would you like ___ tea?', c: ['any', 'some', 'many', 'a few'], a: 1, ac: 'İkramda soru olsa da some.' },
  { id: 'cn4', konu: 'countable', t: 'mc', s: 'How ___ people came to the party?', c: ['much', 'many', 'lot', 'little'], a: 1, ac: 'people sayılabilir: many.' },
  // future
  { id: 'fu1', konu: 'future', t: 'mc', s: '"The phone is ringing." "I ___ answer it."', c: ['\'ll', '\'m going to', 'am', 'would'], a: 0, ac: 'O an verilen karar: will.' },
  { id: 'fu2', konu: 'future', t: 'mc', s: 'We ___ visit my grandmother next weekend. We planned it last month.', c: ['will', 'are going to', 'would', 'go'], a: 1, ac: 'Önceden verilmiş karar/plan: going to.' },
  { id: 'fu3', konu: 'future', t: 'mc', s: 'I promise I ___ tell anyone.', c: ['won\'t', 'am not going', 'don\'t', 'not'], a: 0, ac: 'Söz vermek: will / won\'t.' },
  { id: 'fu4', konu: 'future', t: 'yaz', s: 'She has bought the tickets. She ___ (travel) to Rome. (be going to)', a: ['is going to travel', '\'s going to travel'], ac: 'Plan: is going to travel.' },
  // modals
  { id: 'mo1', konu: 'modals', t: 'mc', s: 'You ___ smoke here. It\'s forbidden.', c: ['mustn\'t', 'don\'t have to', 'shouldn\'t to', 'can'], a: 0, ac: 'Yasak: mustn\'t.' },
  { id: 'mo2', konu: 'modals', t: 'mc', s: 'Tomorrow is Sunday, so I ___ get up early.', c: ['mustn\'t', 'don\'t have to', 'can\'t', 'shouldn\'t'], a: 1, ac: 'Gerek yok: don\'t have to (yasak değil).' },
  { id: 'mo3', konu: 'modals', t: 'mc', s: 'You look tired. You ___ go to bed.', c: ['should', 'must to', 'can to', 'have'], a: 0, ac: 'Tavsiye: should.' },
  { id: 'mo4', konu: 'modals', t: 'mc', s: 'She can ___ three languages.', c: ['speaks', 'to speak', 'speak', 'speaking'], a: 2, ac: 'Modal sonrası fiil yalın.' },
  // present perfect
  { id: 'pp1', konu: 'present_perfect', t: 'mc', s: 'I have worked here ___ five years.', c: ['since', 'for', 'ago', 'during'], a: 1, ac: 'Süre: for.' },
  { id: 'pp2', konu: 'present_perfect', t: 'mc', s: 'I ___ him yesterday.', c: ['have seen', 'saw', 'have saw', 'seen'], a: 1, ac: '"yesterday" belli geçmiş zaman: past simple (saw).' },
  { id: 'pp3', konu: 'present_perfect', t: 'yaz', s: 'She ___ (never / be) to Paris.', a: ['has never been', '\'s never been'], ac: 'Deneyim: has never been.' },
  { id: 'pp4', konu: 'present_perfect', t: 'mc', s: 'I haven\'t finished my work ___.', c: ['already', 'yet', 'still', 'ago'], a: 1, ac: 'Olumsuz present perfect cümlede "yet" cümlenin sonuna gelir: haven\'t finished ... yet.' },
  // past continuous
  { id: 'pq1', konu: 'past_continuous', t: 'yaz', s: 'At 8 pm yesterday, we ___ (have) dinner.', a: ['were having'], ac: 'Belli bir geçmiş anda süren: were having.' },
  { id: 'pq2', konu: 'past_continuous', t: 'mc', s: 'While she ___, she cut her finger.', c: ['cooked', 'was cooking', 'is cooking', 'cooks'], a: 1, ac: 'While + süren olay: was cooking.' },
  { id: 'pq3', konu: 'past_continuous', t: 'mc', s: 'I was walking home when I ___ an old friend.', c: ['was meeting', 'met', 'meet', 'have met'], a: 1, ac: 'Araya giren kısa olay: past simple.' },
  { id: 'pq4', konu: 'past_continuous', t: 'mc', s: 'What ___ you doing when I called?', c: ['did', 'were', 'was', 'are'], a: 1, ac: 'you ile: were you doing.' },
  // conditionals
  { id: 'cd1', konu: 'conditionals', t: 'yaz', s: 'If you heat ice, it ___ (melt).', a: ['melts'], ac: 'Genel gerçek (0. tip): present + present.' },
  { id: 'cd2', konu: 'conditionals', t: 'mc', s: 'If I ___ you, I would accept the offer.', c: ['am', 'was being', 'were', 'will be'], a: 2, ac: 'Tavsiye kalıbı: If I were you.' },
  { id: 'cd3', konu: 'conditionals', t: 'mc', s: 'If she ___ hard, she will pass the exam.', c: ['studies', 'will study', 'studied', 'would study'], a: 0, ac: 'If kısmında will kullanılmaz: studies.' },
  { id: 'cd4', konu: 'conditionals', t: 'mc', s: 'What would you do if you ___ the lottery?', c: ['win', 'won', 'will win', 'have won'], a: 1, ac: '2. tip: If + past.' },
  // passive
  { id: 'pv1', konu: 'passive', t: 'yaz', s: 'English ___ (speak) all over the world.', a: ['is spoken'], ac: 'Geniş zaman edilgen: is spoken.' },
  { id: 'pv2', konu: 'passive', t: 'mc', s: 'The letters ___ yesterday.', c: ['were sent', 'sent', 'are sent', 'have sent'], a: 0, ac: 'Geçmiş edilgen, çoğul: were sent.' },
  { id: 'pv3', konu: 'passive', t: 'mc', s: 'The new hospital ___ next year.', c: ['will build', 'will be built', 'is built', 'built'], a: 1, ac: 'Gelecek edilgen: will be built.' },
  { id: 'pv4', konu: 'passive', t: 'mc', s: 'My bike ___ stolen!', c: ['has been', 'has', 'is being', 'have been'], a: 0, ac: 'Sonucu şimdi önemli: has been stolen.' },
  // gerund / inf
  { id: 'gi1', konu: 'gerund_inf', t: 'mc', s: 'She decided ___ a new job.', c: ['finding', 'to find', 'find', 'found'], a: 1, ac: 'decide + to.' },
  { id: 'gi2', konu: 'gerund_inf', t: 'mc', s: 'I\'m interested in ___ photography.', c: ['learn', 'to learn', 'learning', 'learned'], a: 2, ac: 'Edattan (in) sonra -ing.' },
  { id: 'gi3', konu: 'gerund_inf', t: 'mc', s: 'Would you mind ___ the window?', c: ['to open', 'opening', 'open', 'opened'], a: 1, ac: 'mind + -ing.' },
  { id: 'gi4', konu: 'gerund_inf', t: 'mc', s: 'He refused ___ the question.', c: ['answering', 'to answer', 'answer', 'answered'], a: 1, ac: 'refuse + to.' },
  // relative
  { id: 're1', konu: 'relative', t: 'mc', s: 'This is the house ___ I grew up.', c: ['which', 'who', 'where', 'whose'], a: 2, ac: 'Yer: where.' },
  { id: 're2', konu: 'relative', t: 'mc', s: 'That\'s the man ___ car was stolen.', c: ['who', 'whose', 'which', 'that'], a: 1, ac: 'Sahiplik: whose.' },
  { id: 're3', konu: 'relative', t: 'mc', s: 'The book ___ you gave me is great.', c: ['who', 'where', 'which', 'whose'], a: 2, ac: 'Bir şey (book) için: which ya da that.' },
  { id: 're4', konu: 'relative', t: 'mc', s: 'My brother, ___ lives in Berlin, is visiting us.', c: ['that', 'who', 'which', 'whom he'], a: 1, ac: 'Virgüllü cümlede "that" kullanılmaz; insan: who.' },
  // conditionals ileri
  { id: 'ci1', konu: 'conditionals_ileri', t: 'mc', s: 'If we had left earlier, we ___ the train.', c: ['would catch', 'wouldn\'t miss', 'wouldn\'t have missed', 'didn\'t miss'], a: 2, ac: '3. tip: would have V3.' },
  { id: 'ci2', konu: 'conditionals_ileri', t: 'yaz', s: 'If she ___ (know) about the party, she would have come.', a: ['had known', '\'d known'], ac: '3. tip If kısmı: had V3.' },
  { id: 'ci3', konu: 'conditionals_ileri', t: 'mc', s: 'If I hadn\'t eaten so much, I ___ sick now.', c: ['wouldn\'t feel', 'wouldn\'t have felt', 'won\'t feel', 'didn\'t feel'], a: 0, ac: 'Karışık tip: "now" → would + fiil.' },
  { id: 'ci4', konu: 'conditionals_ileri', t: 'mc', s: '___ I known, I would have helped. (resmî)', c: ['Had', 'If', 'Have', 'Should'], a: 0, ac: 'Had I known = If I had known (devrik).' },
  // reported
  { id: 'rp1', konu: 'reported', t: 'mc', s: '"I will call you." → He said he ___ call me.', c: ['would to', 'would', 'can', 'shall'], a: 1, ac: 'will → would.' },
  { id: 'rp2', konu: 'reported', t: 'mc', s: '"Where do you live?" → She asked me where ___.', c: ['do I live', 'I lived', 'did I live', 'lived I'], a: 1, ac: 'Soru düz sıraya döner, zaman geri kayar: I lived.' },
  { id: 'rp3', konu: 'reported', t: 'mc', s: 'He ___ me that he was busy.', c: ['said', 'told', 'spoke', 'talked'], a: 1, ac: 'Kişi varsa: told me.' },
  { id: 'rp4', konu: 'reported', t: 'mc', s: '"I saw the film." → She said she ___ the film.', c: ['had see', 'has seen', 'had seen', 'sees'], a: 2, ac: 'Dolaylı anlatımda Past Simple (saw) genellikle Past Perfect\'e (had seen) kayar; günlük dilde saw kalması da kabul edilir.' },
  // modals past
  { id: 'mp1', konu: 'modals_past', t: 'mc', s: 'She ___ been at home. I saw her at the cinema.', c: ['must have', 'can\'t have', 'should have', 'might have'], a: 1, ac: 'İmkânsız: can\'t have.' },
  { id: 'mp2', konu: 'modals_past', t: 'mc', s: 'I don\'t know where my phone is. I ___ left it in the taxi.', c: ['might have', 'should have', 'can\'t have', 'must'], a: 0, ac: 'Olasılık: might have.' },
  { id: 'mp3', konu: 'modals_past', t: 'yaz', s: 'You failed. You ___ (study) harder. (should)', a: ['should have studied', 'should\'ve studied'], ac: 'Eleştiri: should have + V3.' },
  { id: 'mp4', konu: 'modals_past', t: 'mc', s: 'He looks very happy. He ___ passed the exam.', c: ['must have', 'can\'t have', 'shouldn\'t have', 'needn\'t have'], a: 0, ac: 'Güçlü tahmin: must have.' },
  // used to
  { id: 'ut1', konu: 'used_to', t: 'mc', s: 'I\'m not ___ to driving on the left.', c: ['use', 'used', 'using', 'uses'], a: 1, ac: 'be used to + -ing = alışkın olmak.' },
  { id: 'ut2', konu: 'used_to', t: 'mc', s: 'Did you ___ have long hair?', c: ['used to', 'use to', 'using to', 'uses to'], a: 1, ac: 'Did sonrası: use to (d düşer).' },
  { id: 'ut3', konu: 'used_to', t: 'mc', s: 'It took me months to get used to ___ in a big city.', c: ['live', 'living', 'lived', 'lives'], a: 1, ac: 'get used to + -ing.' },
  { id: 'ut4', konu: 'used_to', t: 'yaz', s: 'There ___ (used to / be) a cinema here, but now it\'s a bank.', a: ['used to be'], ac: 'Eskiden vardı: used to be.' },
  // linking
  { id: 'li1', konu: 'linking', t: 'mc', s: '___ she was tired, she kept working.', c: ['Despite', 'Although', 'However', 'In spite of'], a: 1, ac: 'Tam cümle (she was tired) → Although.' },
  { id: 'li2', konu: 'linking', t: 'mc', s: 'The plan was good. ___, it was too expensive.', c: ['Although', 'Despite', 'However', 'Even though'], a: 2, ac: 'İki ayrı cümle arasında: However,' },
  { id: 'li3', konu: 'linking', t: 'mc', s: 'In spite of ___ hard, he failed.', c: ['he studied', 'studying', 'study', 'to study'], a: 1, ac: 'In spite of + -ing.' },
  { id: 'li4', konu: 'linking', t: 'mc', s: 'I\'ll go out ___ it\'s raining.', c: ['even though', 'despite', 'however', 'in spite'], a: 0, ac: 'Tam cümle → even though.' },
  // phrasal
  { id: 'ph1', konu: 'phrasal', t: 'mc', s: 'I\'m trying to ___ smoking.', c: ['give up', 'give in', 'give away', 'give out'], a: 0, ac: 'give up = bırakmak.' },
  { id: 'ph2', konu: 'phrasal', t: 'mc', s: 'We\'ve ___ milk. Can you buy some?', c: ['run out of', 'run into', 'run over', 'run away'], a: 0, ac: 'run out of = tükenmek.' },
  { id: 'ph3', konu: 'phrasal', t: 'mc', s: 'The meeting was ___ until next week.', c: ['put off', 'put on', 'put up', 'put out'], a: 0, ac: 'put off = ertelemek.' },
  { id: 'ph4', konu: 'phrasal', t: 'mc', s: 'She ___ the job offer because the salary was low.', c: ['turned down', 'turned up', 'turned off', 'turned into'], a: 0, ac: 'turn down = reddetmek.' },
  // causative
  { id: 'ca1', konu: 'causative', t: 'yaz', s: 'I had my car ___ (repair) last week.', a: ['repaired'], ac: 'have + nesne + V3.' },
  { id: 'ca2', konu: 'causative', t: 'mc', s: 'She ___ her house painted every two years.', c: ['has', 'makes', 'lets', 'does'], a: 0, ac: 'has + nesne + V3.' },
  { id: 'ca3', konu: 'causative', t: 'mc', s: 'Where did you get your nails ___?', c: ['do', 'did', 'done', 'doing'], a: 2, ac: 'get + nesne + V3: done.' },
  { id: 'ca4', konu: 'causative', t: 'mc', s: 'We are going to ___ a new kitchen installed.', c: ['have', 'make', 'do', 'be'], a: 0, ac: 'have + nesne + V3.' },
  // wish
  { id: 'wi1', konu: 'wish', t: 'mc', s: 'I wish I ___ to the party last night.', c: ['went', 'had gone', 'would go', 'go'], a: 1, ac: 'Geçmişe pişmanlık: wish + had V3.' },
  { id: 'wi2', konu: 'wish', t: 'mc', s: 'I wish you ___ making that noise!', c: ['stopped', 'would stop', 'had stopped', 'stop'], a: 1, ac: 'Başkasından şikâyet: wish + would.' },
  { id: 'wi3', konu: 'wish', t: 'yaz', s: 'If only I ___ (can) speak French.', a: ['could'], ac: 'Şimdiki dilek: can → could.' },
  { id: 'wi4', konu: 'wish', t: 'mc', s: 'She wishes she ___ taller.', c: ['is', 'were', 'will be', 'has been'], a: 1, ac: 'wish + were (her özne için).' },
  // inversion
  { id: 'in1', konu: 'inversion', t: 'mc', s: 'Never ___ such a beautiful view.', c: ['I have seen', 'have I seen', 'I saw', 'did I saw'], a: 1, ac: 'Never başta → have I seen.' },
  { id: 'in2', konu: 'inversion', t: 'mc', s: 'No sooner had she left ___ it started to snow.', c: ['when', 'than', 'that', 'then'], a: 1, ac: 'No sooner … than.' },
  { id: 'in3', konu: 'inversion', t: 'mc', s: 'Rarely ___ such dedication.', c: ['we see', 'do we see', 'we do see', 'see we'], a: 1, ac: 'Rarely başta → do we see.' },
  { id: 'in4', konu: 'inversion', t: 'mc', s: 'Only after the meeting ___ the truth.', c: ['I realised', 'did I realise', 'I did realise', 'realised I'], a: 1, ac: 'Only after … → did I realise.' },
  // collocations
  { id: 'cl1', konu: 'collocations', t: 'mc', s: 'We need to ___ a decision today.', c: ['do', 'make', 'take on', 'have'], a: 1, ac: 'make a decision.' },
  { id: 'cl2', konu: 'collocations', t: 'mc', s: 'The campaign aims to ___ awareness of climate change.', c: ['rise', 'raise', 'arise', 'grow'], a: 1, ac: 'raise awareness (rise nesne almaz).' },
  { id: 'cl3', konu: 'collocations', t: 'mc', s: 'You should take his age ___ account.', c: ['into', 'in', 'on', 'to'], a: 0, ac: 'take into account.' },
  { id: 'cl4', konu: 'collocations', t: 'mc', s: 'She is ___ research on renewable energy.', c: ['making', 'doing', 'taking', 'giving'], a: 1, ac: 'do research.' },
  // ileri yapılar
  { id: 'iy1', konu: 'ileri_yapilar', t: 'mc', s: 'It\'s high time we ___ home.', c: ['go', 'went', 'will go', 'have gone'], a: 1, ac: 'It\'s high time + past.' },
  { id: 'iy2', konu: 'ileri_yapilar', t: 'mc', s: '___ in 1990, the company now has 500 employees.', c: ['Founding', 'Founded', 'Having founded', 'To found'], a: 1, ac: 'Edilgen anlam (kuruldu): Founded.' },
  { id: 'iy3', konu: 'ileri_yapilar', t: 'mc', s: 'The doctor recommended that he ___ more exercise.', c: ['does', 'do', 'did', 'will do'], a: 1, ac: 'recommend that + yalın fiil.' },
  { id: 'iy4', konu: 'ileri_yapilar', t: 'mc', s: '___ from the hill, the town looks beautiful.', c: ['Seeing', 'Seen', 'Having seen', 'To see'], a: 1, ac: 'Kasaba "görülüyor": edilgen, Seen.' },
];

// #3: YAZMALI'daki şıklı sorular yazmalıya çevrilir (kimlik aynı kalır)
const yazmaliyaCevir = q => {
  const y = q.t === 'mc' && YAZMALI[q.id];
  if (!y) return q;
  const { c, ...kalan } = q;
  return { ...kalan, t: 'yaz', s: y.s, a: y.a };
};
export const TUM_SORULAR = [...SEVIYE_TESTI, ...PRATIK, ...EK, ...EK2, ...EK3, ...EK4, ...CEVIRI].map(yazmaliyaCevir);
export const SORU = Object.fromEntries(TUM_SORULAR.map(q => [q.id, q]));
