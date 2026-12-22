// Ek pratik soruları 2 (2026-12-14): soru sayısı az olan A1 ve B2 konuları.
// A1 konuları 15'e, B2 konuları 13'e çıkarıldı. Özgün sorular; tipler yaygın kurs alıştırmalarından esinlenildi.
const M = (id, konu, s, c, a, ac) => ({ id, konu, t: 'mc', s, c, a, ac });
const Y = (id, konu, s, a, ac) => ({ id, konu, t: 'yaz', s, a, ac });
const D = 'Doğru cümle hangisi?';

export const EK2 = [
  // ---------- A1 ----------
  // tobe
  M('k_tb1', 'tobe', 'My parents ___ at home now.', ['is', 'are', 'am', 'be'], 1, 'Çoğul özne (my parents) → are.'),
  M('k_tb2', 'tobe', 'I ___ not hungry.', ['is', 'are', 'am', 'be'], 2, 'I → am.'),
  Y('k_tb3', 'tobe', '___ your brother a student? (be)', ['is'], 'Tekil özne (your brother) → Is …?'),
  M('k_tb4', 'tobe', 'The weather ___ very cold today.', ['are', 'is', 'am', 'be'], 1, '"The weather" tekil → is.'),
  M('k_tb5', 'tobe', 'We ___ from Giresun.', ['is', 'am', 'are', 'be'], 2, 'We → are.'),
  Y('k_tb6', 'tobe', 'She ___ (be, olumsuz) a teacher. She is a doctor.', ['isn\'t', 'is not'], 'Olumsuz: is not = isn\'t.'),
  M('k_tb7', 'tobe', '"Are you tired?" "Yes, I ___."', ['am', 'are', 'is', 'I\'m'], 0, 'Kısa olumlu cevapta kısaltma yapılmaz: Yes, I am.'),
  M('k_tb8', 'tobe', 'Where ___ my keys?', ['is', 'are', 'am', 'be'], 1, 'keys çoğul → are.'),
  M('k_tb9', 'tobe', D, ['They is my friends.', 'They are my friends.', 'They am my friends.', 'They be my friends.'], 1, 'They → are.'),
  Y('k_tb10', 'tobe', 'It ___ (be) ten o\'clock.', ['is'], 'It → is.'),
  // present_simple
  Y('k_ps1', 'present_simple', 'My father ___ (work) in an office.', ['works'], 'He/she/it ile fiile -s gelir.'),
  M('k_ps2', 'present_simple', 'She ___ coffee in the morning.', ['drink', 'drinks', 'drinking', 'is drink'], 1, 'he/she/it ile -s: drinks.'),
  Y('k_ps3', 'present_simple', 'I ___ (not / like) fish.', ['don\'t like', 'do not like'], 'I ile olumsuz: don\'t + yalın fiil.'),
  M('k_ps4', 'present_simple', '___ your sister live in Istanbul?', ['Do', 'Does', 'Is', 'Are'], 1, 'she/he ile soru: Does … + yalın fiil.'),
  M('k_ps5', 'present_simple', 'He ___ TV every evening.', ['watch', 'watchs', 'watches', 'watching'], 2, '-ch ile biten fiil -es alır: watches.'),
  Y('k_ps6', 'present_simple', 'My mother ___ (go) to the market on Saturdays.', ['goes'], 'go → goes.'),
  M('k_ps7', 'present_simple', D, ['He don\'t speak English.', 'He doesn\'t speaks English.', 'He doesn\'t speak English.', 'He not speak English.'], 2, 'doesn\'t\'tan sonra fiil yalın kalır: doesn\'t speak.'),
  M('k_ps8', 'present_simple', 'We usually ___ dinner at seven.', ['have', 'has', 'having', 'to have'], 0, 'We ile fiil yalın: have.'),
  Y('k_ps9', 'present_simple', 'The baby ___ (cry) at night.', ['cries'], 'Sessiz harf + y → -ies: cry → cries.'),
  // articles
  Y('y_ar1', 'articles', '___ capital of France is Paris. (a / an / the)', ['The', 'the'], 'Tek ve belirli bir yerden (Fransa\'nın başkenti) söz edildiği için \'the\' kullanılır.'), // k_ar1 sorular.js'teki bir soruyla aynıydı, 2026-12-14 değiştirildi
  M('k_ar2', 'articles', 'I saw ___ dog in the park. ___ dog was very big.', ['a / The', 'the / A', 'an / The', 'a / A'], 0, 'İlk kez geçen: a. Tekrar geçince bilinen: the.'),
  M('k_ar3', 'articles', 'He wants to be ___ university student.', ['a', 'an', 'the', '-'], 0, 'university "yu" sesiyle başlar, yani sessiz harf sesi → a.'),
  M('k_ar4', 'articles', 'Can you close ___ door, please?', ['a', 'an', 'the', '-'], 2, 'İki kişinin de bildiği kapı → the.'),
  M('k_ar5', 'articles', 'I don\'t like ___ coffee.', ['a', 'an', 'the', '-'], 3, 'Genel anlamda sayılamaz isim: tanımlık gelmez.'),
  Y('k_ar6', 'articles', 'It is ___ old house. (a / an / the)', ['an'], 'old sesli harfle başlar → an.'),
  M('k_ar7', 'articles', '___ moon is very bright tonight.', ['A', 'An', 'The', '-'], 2, 'Tek olan şeyler the alır.'),
  M('k_ar8', 'articles', 'My brother has ___ new car.', ['a', 'an', 'the', '-'], 0, 'new sessiz harfle başlar ve araba ilk kez geçiyor → a.'),
  Y('k_ar9', 'articles', 'Wait ___ minute, please. (a / an / the)', ['a'], 'Kalıp: wait a minute.'),
  M('k_ar10', 'articles', D, ['I am a honest person.', 'I am an honest person.', 'I am the honest person.', 'I am honest a person.'], 1, 'honest\'te h okunmaz → an honest.'),
  // there_plural
  M('k_th1', 'there_plural', 'There ___ a cat under the table.', ['is', 'are', 'am', 'be'], 0, 'Tekil → There is.'),
  M('k_th2', 'there_plural', 'There ___ three bedrooms in our flat.', ['is', 'are', 'be', 'has'], 1, 'Çoğul → There are.'),
  Y('k_th3', 'there_plural', 'one child → two ___', ['children'], 'Düzensiz çoğul: child → children.'),
  Y('k_th4', 'there_plural', 'one box → three ___', ['boxes'], '-x ile biten isim -es alır.'),
  M('k_th5', 'there_plural', '___ there any milk in the fridge?', ['Is', 'Are', 'Do', 'Has'], 0, 'milk sayılamaz, tekil gibi davranır: Is there …?'),
  Y('k_th6', 'there_plural', 'one woman → two ___', ['women'], 'Düzensiz çoğul: woman → women.'),
  M('k_th7', 'there_plural', D, ['There are a book on the desk.', 'There is two books on the desk.', 'There are two books on the desk.', 'There is books on the desk.'], 2, 'two books çoğul → There are.'),
  Y('k_th8', 'there_plural', 'one city → many ___', ['cities'], 'Sessiz harf + y → -ies: cities.'),
  M('k_th9', 'there_plural', 'There ___ many people at the party.', ['is', 'are', 'am', 'be'], 1, 'people çoğuldur (person → people) → are.'),
  Y('k_th10', 'there_plural', 'one tooth → two ___', ['teeth'], 'Düzensiz çoğul: tooth → teeth.'),
  // possessive
  M('k_po1', 'possessive', 'This is my sister. ___ name is Elif.', ['His', 'Her', 'Its', 'Their'], 1, 'Kadın için her.'),
  M('k_po2', 'possessive', 'We love ___ teacher.', ['our', 'us', 'we', 'ours'], 0, 'we → our.'),
  Y('y_po3', 'possessive', 'I always drink tea from ___ (I) favourite mug.', ['my'], '\'I\' öznesinin bir ismin önünde kullanılan iyelik sıfatı \'my\' (benim) olur.'), // k_po3 sorular.js'teki bir soruyla aynıydı, 2026-12-14 değiştirildi
  Y('k_po4', 'possessive', 'the car of my father → my ___ car', ['father\'s'], 'Sahiplik: father\'s.'),
  M('k_po5', 'possessive', 'They live with ___ grandparents.', ['their', 'there', 'they\'re', 'them'], 0, 'their = onların. there = orada, they\'re = they are.'),
  Y('y_po6', 'possessive', 'We are staying at ___ (Zeynep) flat this weekend.', ['Zeynep\'s'], 'Bir kişiye ait olma durumunu belirtmek için ismin sonuna kesme işaretiyle \'-s\' (Zeynep\'s) eklenir.'), // k_po6 sorular.js'teki bir soruyla aynıydı, 2026-12-14 değiştirildi
  M('k_po7', 'possessive', D, ['It\'s a nice house. It\'s garden is big.', 'It\'s a nice house. Its garden is big.', 'Its a nice house. Its garden is big.', 'It is a nice house. It is garden is big.'], 1, 'İlki it is → It\'s, ikincisi sahiplik → Its.'),
  Y('k_po8', 'possessive', 'I have a brother. ___ name is Emre. (onun)', ['His'], 'Erkek için his.'),
  M('k_po9', 'possessive', 'My parents bought a house. ___ house is near the sea.', ['Their', 'His', 'Her', 'Our'], 0, 'parents çoğul → their.'),
  M('k_po10', 'possessive', 'These are the ___ toys.', ['children\'s', 'childrens\'', 'childs\'', 'children'], 0, '-s ile bitmeyen çoğulda \'s gelir: children\'s.'),
  // prepositions
  M('k_pr1', 'prepositions', 'The film starts ___ 8 o\'clock.', ['in', 'on', 'at', 'to'], 2, 'Saat → at.'),
  M('k_pr2', 'prepositions', 'My birthday is ___ October.', ['in', 'on', 'at', 'to'], 0, 'Ay → in.'),
  M('k_pr3', 'prepositions', 'We have English class ___ Tuesday.', ['in', 'on', 'at', 'to'], 1, 'Gün → on.'),
  Y('k_pr4', 'prepositions', 'I was born ___ 2002. (in / on / at)', ['in'], 'Yıl → in.'),
  Y('y_pr5', 'prepositions', 'The library is ___ the second floor. (in / on / at)', ['on'], 'Bina katlarını belirtirken \'on\' edatı kullanılır (on the second floor).'), // k_pr5 sorular.js'teki bir soruyla aynıydı, 2026-12-14 değiştirildi
  M('k_pr6', 'prepositions', 'She lives ___ Istanbul.', ['in', 'on', 'at', 'to'], 0, 'Şehir → in.'),
  M('k_pr7', 'prepositions', 'I\'ll meet you ___ the bus stop.', ['in', 'on', 'at', 'into'], 2, 'Belli bir nokta → at.'),
  Y('k_pr8', 'prepositions', 'We go skiing ___ winter. (in / on / at)', ['in'], 'Mevsim → in.'),
  M('k_pr9', 'prepositions', 'I sleep ___ night and work ___ the morning.', ['at / in', 'in / at', 'on / in', 'at / on'], 0, 'Kalıplar: at night, in the morning.'),
  M('k_pr10', 'prepositions', 'The milk is ___ the fridge.', ['on', 'in', 'at', 'to'], 1, 'İçinde → in.'),
  // sorular
  Y('y_so1', 'sorular', '"___ is the nearest pharmacy?" "Next to the post office."', ['Where', 'where'], 'Cevap bir yer belirttiği için \'nerede\' anlamına gelen \'Where\' soru kelimesi kullanılır.'), // k_so1 sorular.js'teki bir soruyla aynıydı, 2026-12-14 değiştirildi
  M('k_so2', 'sorular', '"___ is your birthday?" "In May."', ['Where', 'When', 'Who', 'How'], 1, 'Zaman → When.'),
  Y('y_so3', 'sorular', '"___ do you walk to school?" "Because it is very close to my house."', ['Why', 'why'], 'Cevap \'because\' ile bir neden açıkladığı için \'neden\' anlamına gelen \'Why\' kullanılır.'), // k_so3 sorular.js'teki bir soruyla aynıydı, 2026-12-14 değiştirildi
  Y('y_so4', 'sorular', '"___ do you usually have for dinner?" "Soup and salad."', ['What', 'what'], 'Akşam yemeğinde ne yenildiğini sormak için \'ne\' anlamına gelen \'What\' kullanılır.'), // k_so4 sorular.js'teki bir soruyla aynıydı, 2026-12-14 değiştirildi
  M('k_so5', 'sorular', '"___ is this jacket?" "It\'s 500 lira."', ['How many', 'How much', 'How old', 'What'], 1, 'Fiyat → How much.'),
  Y('k_so6', 'sorular', '"___ are you?" "I\'m 20." (yaş sorusu)', ['How old'], 'Yaş → How old.'),
  Y('y_so7', 'sorular', '"___ chairs are there in the dining room?" "Six."', ['How many', 'how many'], 'Sayılabilir çoğul isimlerin (chairs) adedini sormak için \'How many\' kullanılır.'), // k_so7 sorular.js'teki bir soruyla aynıydı, 2026-12-14 değiştirildi
  M('k_so8', 'sorular', '"___ are you?" "I\'m fine, thanks."', ['What', 'How', 'Who', 'Where'], 1, 'Hal hatır → How are you?'),
  Y('k_so9', 'sorular', '"___ is your favourite colour?" "Blue."', ['What'], 'Ne → What.'),
  M('k_so10', 'sorular', '"___ water do you drink a day?" "Two litres."', ['How many', 'How much', 'How long', 'How often'], 1, 'water sayılamaz → How much.'),

  // ---------- B2 ----------
  // conditionals_ileri
  M('k_ci1', 'conditionals_ileri', 'If I had known, I ___ you.', ['will help', 'would had helped', 'would have helped', 'had helped'], 2, '3. tip sonuç: would have V3.'),
  M('k_ci2', 'conditionals_ileri', 'If she ___ the bus, she wouldn\'t have been late.', ['didn\'t miss', 'hadn\'t missed', 'wouldn\'t miss', 'doesn\'t miss'], 1, 'If kısmında had V3.'),
  Y('y_ci3', 'conditionals_ileri', 'If the factory had switched to renewable energy earlier, production ___ (cost) far less today. (would)', ['would cost'], 'Geçmişteki bir koşulun bugünkü (today) sonucunu anlatan karışık if cümlesinde temel cümle \'would + fiil\' ile kurulur.'), // k_ci3 sorular.js'teki bir soruyla aynıydı, 2026-12-14 değiştirildi
  Y('y_ci4', 'conditionals_ileri', 'The bridge would have collapsed if the engineers ___ (not / reinforce) the pillars in time.', ['hadn\'t reinforced', 'had not reinforced'], 'Geçmişe dair 3. tip koşul cümlesinin \'if\' kısmında Past Perfect (hadn\'t reinforced) kullanılır.'), // k_ci4 sorular.js'teki bir soruyla aynıydı, 2026-12-14 değiştirildi
  M('k_ci5', 'conditionals_ileri', D, ['If I would have seen him, I would have told him.', 'If I had seen him, I would have told him.', 'If I saw him, I would have told him.', 'If I had seen him, I would told him.'], 1, 'If kısmında would kullanılmaz.'),
  M('k_ci6', 'conditionals_ileri', 'We ___ lost if we hadn\'t used the GPS.', ['would get', 'would have got', 'had got', 'will have got'], 1, '3. tip sonuç: would have got.'),
  M('k_ci7', 'conditionals_ileri', 'If he weren\'t so lazy, he ___ the job last year.', ['would get', 'would have got', 'will get', 'gets'], 1, 'Karışık: şimdiki özellik → geçmiş sonuç (last year): would have got.'),
  // reported
  Y('y_rp1', 'reported', '"We are renovating the kitchen," the couple explained. → The couple explained that they ___ (renovate) the kitchen.', ['were renovating'], 'Dolaylı anlatımda Present Continuous (are renovating) bir zaman geri kayarak Past Continuous (were renovating) olur.'), // k_rp1 sorular.js'teki bir soruyla aynıydı, 2026-12-14 değiştirildi
  Y('y_rp2', 'reported', '"I have to renew my visa," Deniz remarked. → Deniz remarked that she ___ (have to) renew her visa.', ['had to'], 'Dolaylı anlatımda \'have to\' yapısı geçmişe kayarak \'had to\' biçimine dönüşür.'), // k_rp2 sorular.js'teki bir soruyla aynıydı, 2026-12-14 değiştirildi
  Y('k_rp3', 'reported', '"Where do you live?" he asked. → He asked me where I ___.', ['lived'], 'Soru düz cümle sırasına döner, zaman geri kayar: lived.'),
  M('k_rp4', 'reported', 'She ___ me that she was leaving.', ['said', 'told', 'spoke', 'talked'], 1, 'Kişi varsa tell: told me.'),
  M('k_rp5', 'reported', '"I can swim," Ali said. → Ali said he ___ swim.', ['can to', 'could', 'could have', 'was able'], 1, 'can → could (aktarma fiili geçmişte olduğunda kaydırılır).'),
  M('k_rp6', 'reported', '"Have you seen the film?" she asked. → She asked me ___ the film.', ['if I had seen', 'have I seen', 'if had I seen', 'did I see'], 0, 'Evet/hayır sorusu: if/whether + düz cümle, have seen → had seen.'),
  M('k_rp7', 'reported', '"Don\'t touch it," the teacher said. → The teacher told us ___ it.', ['don\'t touch', 'not touch', 'not to touch', 'to not touching'], 2, 'Olumsuz emir: told + kişi + not to.'),
  Y('k_rp8', 'reported', '"I have finished," he said. → He said he ___ finished.', ['had'], 'have finished → had finished.'),
  // modals_past
  Y('y_mp1', 'modals_past', 'All the lights in the stadium are off and the car park is empty. The match ___ (finish) hours ago. (must)', ['must have finished', 'must\'ve finished'], 'Geçmişe dair kanıta dayalı güçlü bir çıkarım yapmak için \'must have + V3\' (must have finished) kullanılır.'), // k_mp1 sorular.js'teki bir soruyla aynıydı, 2026-12-14 değiştirildi
  M('k_mp2', 'modals_past', 'He ___ the exam. He didn\'t study at all.', ['must have passed', 'can\'t have passed', 'should have passed', 'must pass'], 1, 'İmkânsız: can\'t have V3.'),
  M('k_mp3', 'modals_past', 'You ___ me. I would have helped you.', ['should have told', 'must have told', 'can\'t have told', 'should tell'], 0, 'Yapılmayan şeye sitem: should have V3.'),
  Y('k_mp4', 'modals_past', 'I\'m not sure where my keys are. I ___ have left them at work. (might / must)', ['might'], 'Emin değilsen: might have V3.'),
  M('k_mp5', 'modals_past', 'She ___ the email. She replied an hour ago.', ['can\'t have read', 'must have read', 'should have read', 'might not read'], 1, 'Kanıt var (cevap yazmış) → must have read.'),
  M('k_mp6', 'modals_past', D, ['You should have came earlier.', 'You should have come earlier.', 'You should came earlier.', 'You should had come earlier.'], 1, 'should have + V3: come.'),
  M('k_mp7', 'modals_past', 'We ___ taken a taxi. The bus was very slow.', ['should have', 'must have', 'can\'t have', 'mustn\'t have'], 0, 'Pişmanlık: should have V3.'),
  // used_to
  Y('y_ut1', 'used_to', 'Since switching to a standing desk, I am still trying to get used to ___ (type) without sitting down.', ['typing'], '\'Get used to\' yapısından sonra gelen fiil \'-ing\' (typing) eki alır.'), // k_ut1 sorular.js'teki bir soruyla aynıydı, 2026-12-14 değiştirildi
  M('k_ut2', 'used_to', 'She ___ to living alone now.', ['used', 'is used', 'use', 'uses'], 1, 'Alışkın olmak: be used to + -ing.'),
  Y('k_ut3', 'used_to', 'Did you ___ to live in Ankara? (use / used)', ['use'], 'Soruda did\'den sonra -d düşer: Did you use to …?'),
  M('k_ut4', 'used_to', 'It took me a long time to get used to ___ on the left.', ['drive', 'driving', 'drove', 'be driving'], 1, 'get used to + -ing.'),
  M('k_ut5', 'used_to', D, ['I\'m used to get up early.', 'I used to getting up early.', 'I\'m used to getting up early.', 'I use to getting up early.'], 2, 'be used to + -ing.'),
  Y('y_ut6', 'used_to', 'Mert has been a lifeguard for eight summers, so he ___ (be / used to) swimming in rough waves.', ['is used to', '\'s used to'], 'Bir şeye alışkın olmayı anlatmak için \'be used to + -ing\' kullanılır; \'he\' öznesiyle \'is used to\' gelir.'), // k_ut6 sorular.js'teki bir soruyla aynıydı, 2026-12-14 değiştirildi
  Y('k_ut7', 'used_to', 'He ___ (not / use) to like vegetables, but now he loves them.', ['didn\'t use', 'did not use'], 'Olumsuz: didn\'t use to.'),
  M('k_ut8', 'used_to', 'You will soon ___ used to the noise.', ['be', 'get', 'have', 'do'], 1, 'Alışmak (süreç): get used to.'),
  // linking
  M('k_li1', 'linking', '___ it was raining, we went out.', ['Despite', 'Although', 'However', 'In spite of'], 1, 'Tam cümle (it was raining) → Although.'),
  Y('y_li2', 'linking', 'The hikers reached the summit safely ___ the sudden fog. (although / despite)', ['despite'], 'Boşluktan sonra tam cümle değil bir isim tamlaması (the sudden fog) geldiği için \'despite\' kullanılır.'), // k_li2 sorular.js'teki bir soruyla aynıydı, 2026-12-14 değiştirildi
  M('k_li3', 'linking', 'The hotel was cheap. ___, it was very clean.', ['Although', 'Despite', 'However', 'Even though'], 2, 'İki ayrı cümle arasında zıtlık: However,'),
  M('k_li4', 'linking', 'She passed the exam ___ not studying much.', ['although', 'despite', 'however', 'but'], 1, '-ing yapısı → despite.'),
  Y('k_li5', 'linking', 'In spite ___ the traffic, we arrived on time.', ['of'], 'in spite of + isim.'),
  M('k_li6', 'linking', D, ['Despite he was ill, he went to work.', 'Although being ill, he went to work.', 'Despite being ill, he went to work.', 'However he was ill, he went to work.'], 2, 'despite + -ing.'),
  M('k_li7', 'linking', 'I like my job. ___, the salary is low.', ['Although', 'However', 'Despite', 'Even though'], 1, 'Noktadan sonra zıtlık: However,'),
  M('k_li8', 'linking', '___ though he is rich, he is not happy.', ['Even', 'Despite', 'However', 'In spite'], 0, 'even though + tam cümle.'),
  // phrasal
  Y('y_ph1', 'phrasal', 'She called the embassy to ___ (find) whether her passport was ready for collection.', ['find out'], 'Bir bilgiyi araştırıp öğrenmek anlamında \'find out\' öbek fiili kullanılır.'), // k_ph1 sorular.js'teki bir soruyla aynıydı, 2026-12-14 değiştirildi
  M('k_ph2', 'phrasal', 'I\'m ___ my glasses. Have you seen them?', ['looking after', 'looking for', 'giving up', 'finding out'], 1, 'look for = aramak.'),
  M('k_ph3', 'phrasal', 'He decided to ___ smoking.', ['give up', 'put off', 'turn down', 'run out'], 0, 'give up = bırakmak.'),
  Y('y_ph4', 'phrasal', 'Could you help me ___ (look) my charging cable? I must have dropped it somewhere in the living room.', ['look for'], 'Kaybolan bir şeyi aramak anlamında \'look for\' öbek fiili kullanılır.'), // k_ph4 sorular.js'teki bir soruyla aynıydı, 2026-12-14 değiştirildi
  M('k_ph5', 'phrasal', 'Don\'t ___ until tomorrow what you can do today.', ['put off', 'turn down', 'find out', 'look after'], 0, 'put off = ertelemek.'),
  Y('y_ph6', 'phrasal', 'Even though the two neighbours have very different hobbies, they ___ (get) each other remarkably well.', ['get on with', 'get along with'], 'Biriyle iyi geçinmek anlamında \'get on with\' (veya \'get along with\') öbek fiili kullanılır.'), // k_ph6 sorular.js'teki bir soruyla aynıydı, 2026-12-14 değiştirildi
  Y('k_ph7', 'phrasal', 'I need to find ___ what time the train leaves.', ['out'], 'find out = öğrenmek.'),
  M('k_ph8', 'phrasal', 'Do you ___ well with your colleagues?', ['get on', 'get up', 'get off', 'get over'], 0, 'get on (with) = iyi geçinmek.'),
  // causative
  M('k_ca1', 'causative', 'I ___ my hair cut yesterday.', ['had', 'have', 'did', 'made'], 0, 'have + nesne + V3; geçmiş → had.'),
  Y('k_ca2', 'causative', 'We are going to have our house ___ (paint).', ['painted'], 'have + nesne + V3: painted.'),
  M('k_ca3', 'causative', 'She got her phone ___.', ['repair', 'repairing', 'repaired', 'to repair'], 2, 'get + nesne + V3.'),
  M('k_ca4', 'causative', D, ['I had repaired my car by a mechanic.', 'I had my car repaired.', 'I had my car repair.', 'I have my car repairing.'], 1, 'Yaptırma: had + my car + repaired.'),
  M('k_ca5', 'causative', 'You should ___ your eyes tested.', ['have', 'make', 'do', 'be'], 0, 'should + have + nesne + V3.'),
  Y('k_ca6', 'causative', 'Where do you usually get your car ___ (wash)?', ['washed'], 'get + nesne + V3.'),
  M('k_ca7', 'causative', '"Did you cut your hair yourself?" "No, I ___."', ['had it cut', 'cut it', 'had cut it', 'have it cutting'], 0, 'Başkasına yaptırdım: had it cut.'),
  M('k_ca8', 'causative', 'They are having a new kitchen ___ next week.', ['install', 'installed', 'installing', 'to install'], 1, 'having + nesne + V3.'),
  // wish
  M('k_wi1', 'wish', 'I wish I ___ taller.', ['am', 'were', 'will be', 'have been'], 1, 'Şimdiki dilek: wish + past (were).'),
  M('k_wi2', 'wish', 'I wish I ___ harder for the exam last week. I failed it.', ['studied', 'had studied', 'would study', 'study'], 1, 'Geçmişe pişmanlık: wish + had V3 (had studied).'),
  Y('k_wi3', 'wish', 'I wish I ___ (have) a car. I have to take the bus every day.', ['had'], 'Şimdiki dilek: wish + past (had).'),
  Y('y_wi4', 'wish', 'The glass teapot cracked during the move; I wish I ___ (wrap) it more carefully before packing.', ['had wrapped', '\'d wrapped'], 'Geçmişte yapılan veya yapılmayan bir şeyden duyulan pişmanlık için \'wish + had + V3\' (had wrapped) kullanılır.'), // k_wi4 sorular.js'teki bir soruyla aynıydı, 2026-12-14 değiştirildi
  M('k_wi5', 'wish', 'If only I ___ more time!', ['have', 'had', 'will have', 'am having'], 1, 'If only + past = wish + past.'),
  M('k_wi6', 'wish', D, ['I wish I can speak French.', 'I wish I could speak French.', 'I wish I will speak French.', 'I wish I could spoke French.'], 1, 'wish ile can → could.'),
  Y('k_wi7', 'wish', 'She wishes she ___ (not / say) that yesterday.', ['hadn\'t said', 'had not said'], 'Geçmişe pişmanlık: hadn\'t said.'),
  M('k_wi8', 'wish', 'I wish it ___ raining. I want to go out.', ['stops', 'would stop', 'has stopped', 'had stopped'], 1, 'Değişmesini istediğin şu anki durum: wish + would.'),
];
