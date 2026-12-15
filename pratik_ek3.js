// Ek pratik soruları 3 (2026-12-14): C1.
// Mevcut üç C1 konusu (devrik yapı, collocations, ileri yapılar) 15'er soruya çıkarıldı;
// üç yeni C1 konusu eklendi: vurgu cümleleri (cleft), "It is said that" yapıları, kelime türetme.
// Konu ve kelime seçimi Cambridge English Grammar Profile ve English Vocabulary Profile'ın C1 düzeyine,
// collocation'lar Pearson Academic Collocation List'e göre yapıldı. Sorular özgündür, hiçbir bankadan kopyalanmadı.
const M = (id, konu, s, c, a, ac) => ({ id, konu, t: 'mc', s, c, a, ac });
const Y = (id, konu, s, a, ac) => ({ id, konu, t: 'yaz', s, a, ac });
const D = 'Doğru cümle hangisi?';

export const EK3 = [
  // ---------- inversion (devrik yapı) ----------
  M('c1_in1', 'inversion', 'Under no circumstances ___ the door unlocked.', ['you should leave', 'should you leave', 'you leave', 'leave you'], 1, 'Under no circumstances başa gelince devrik: should you leave.'),
  M('c1_in2', 'inversion', 'Little ___ that the surprise party was for her.', ['she knew', 'did she know', 'she did know', 'knew she'], 1, 'Little başta (hiç farkında değildi) → did she know.'),
  M('c1_in3', 'inversion', '___ I known about the problem, I would have helped.', ['If', 'Had', 'Have', 'Should'], 1, '3. tip if cümlesinde "if" düşer, devrik olur: Had I known … = If I had known …'),
  M('c1_in4', 'inversion', '___ you need any help, just call me.', ['Should', 'Would', 'Had', 'Were'], 0, '1. tip resmî devrik: Should you need … = If you need …'),
  M('c1_in5', 'inversion', '___ I in your position, I would accept the offer.', ['Was', 'Were', 'Had', 'Am'], 1, '2. tip devrik: Were I … = If I were …'),
  M('c1_in6', 'inversion', 'Not until the next morning ___ how serious the damage was.', ['we realised', 'did we realise', 'we did realise', 'had realised we'], 1, 'Not until … başta → yardımcı fiil özneden önce: did we realise.'),
  M('c1_in7', 'inversion', 'Seldom ___ a performance as moving as this one.', ['I have seen', 'have I seen', 'I saw', 'saw I'], 1, 'Seldom (nadiren) başta → have I seen.'),
  M('c1_in8', 'inversion', D, ['Only then I understood the risk.', 'Only then did I understand the risk.', 'Only then I did understand the risk.', 'Only then understood I the risk.'], 1, 'Only then başta → did + özne + yalın fiil.'),
  Y('c1_in9', 'inversion', 'No sooner ___ we sat down than the phone rang. (have, geçmiş)', ['had'], 'No sooner had + özne + V3 … than …'),

  // ---------- collocations ----------
  M('c1_cl1', 'collocations', 'The study ___ light on the causes of the disease.', ['shed', 'made', 'gave', 'put'], 0, 'shed/throw light on = aydınlatmak, açıklığa kavuşturmak.'),
  M('c1_cl2', 'collocations', 'The results are ___ significant, so we can trust them.', ['statistically', 'statistic', 'statistical', 'statistics'], 0, 'statistically significant = istatistiksel olarak anlamlı (zarf + sıfat).'),
  M('c1_cl3', 'collocations', 'There is a ___ chance that it will rain tomorrow.', ['strong', 'powerful', 'heavy', 'hard'], 0, 'a strong chance / possibility (powerful chance denmez).'),
  M('c1_cl4', 'collocations', 'The company has ___ a new policy on remote work.', ['adopted', 'adapted', 'admitted', 'adjusted'], 0, 'adopt a policy = bir politikayı benimsemek (adapt: uyarlamak).'),
  M('c1_cl5', 'collocations', 'She ___ a valid point in the meeting.', ['did', 'raised', 'rose', 'got'], 1, 'raise a point / an issue = bir konuyu gündeme getirmek.'),
  M('c1_cl6', 'collocations', 'We must ___ steps to reduce energy costs.', ['make', 'do', 'take', 'give'], 2, 'take steps / measures / action = önlem almak.'),
  M('c1_cl7', 'collocations', 'His explanation was ___ inadequate.', ['widely', 'wholly', 'heavily', 'strongly'], 1, 'wholly / entirely inadequate = tamamen yetersiz.'),
  M('c1_cl8', 'collocations', 'The new evidence ___ doubt on his story.', ['casts', 'throws out', 'makes', 'puts up'], 0, 'cast doubt on = şüphe uyandırmak.'),
  Y('c1_cl9', 'collocations', 'The project played a key ___ in the company\'s success. (rol)', ['role', 'part'], 'play a key role / part in = kilit rol oynamak.'),

  // ---------- ileri yapılar ----------
  M('c1_iy1', 'ileri_yapilar', '___ by the noise, the baby started to cry.', ['Frightening', 'Frightened', 'Having frightened', 'To frighten'], 1, 'Bebek korkutuldu (edilgen): Frightened by …'),
  M('c1_iy2', 'ileri_yapilar', '___ no money left, we had to walk home.', ['Having', 'Had', 'To have', 'Have'], 0, 'Sebep bildiren participle: Having no money = parası olmadığı için.'),
  M('c1_iy3', 'ileri_yapilar', 'I\'d rather you ___ smoke in the house.', ['don\'t', 'didn\'t', 'won\'t', 'not'], 1, 'would rather + başka özne + past: I\'d rather you didn\'t …'),
  M('c1_iy4', 'ileri_yapilar', 'He talks as if he ___ the boss.', ['being', 'were', 'be', 'has been'], 1, 'Gerçek olmayan durum: as if + were.'),
  M('c1_iy5', 'ileri_yapilar', 'It is vital that the patient ___ informed.', ['being', 'be', 'was', 'will be'], 1, 'vital/essential that + yalın fiil (subjunctive): be informed. (İngiliz İngilizcesinde is / should be da kullanılır.)'),
  M('c1_iy6', 'ileri_yapilar', '___ the work, they went out for dinner.', ['Having completed', 'Completing', 'Completed', 'To complete'], 0, 'Önce biten iş: Having + V3.'),
  M('c1_iy7', 'ileri_yapilar', D, ['Walking down the street, a car nearly hit me.', 'Walking down the street, I was nearly hit by a car.', 'Walked down the street, I was nearly hit by a car.', 'Having walking down the street, a car hit me.'], 1, 'Participle cümlesinin öznesi ana cümlenin öznesiyle aynı olmalı: yürüyen "ben".'),
  M('c1_iy8', 'ileri_yapilar', 'Suppose you ___ the lottery, what would you do?', ['win', 'won', 'will win', 'had win'], 1, 'Suppose / Supposing + past (hayali durum).'),
  Y('c1_iy9', 'ileri_yapilar', 'It\'s about time you ___ a job. (get, geçmiş)', ['got'], 'It\'s (about/high) time + past.'),

  // ---------- cleft (vurgu cümleleri) ----------
  M('c1_cf1', 'cleft', 'It was my brother ___ broke the window.', ['who', 'which', 'what', 'whom'], 0, 'It was + kişi + who …: vurgulanan kişi.'),
  M('c1_cf2', 'cleft', '___ I need is a long holiday.', ['That', 'What', 'Which', 'It'], 1, 'What I need is … = İhtiyacım olan şey …'),
  M('c1_cf3', 'cleft', 'It was in 2019 ___ we first met.', ['who', 'that', 'which', 'what'], 1, 'Zaman/yer vurgusunda da bağlaç that: It was in 2019 that we first met.'),
  M('c1_cf4', 'cleft', 'What surprised me ___ his calm reaction.', ['were', 'was', 'is being', 'had'], 1, 'What … kısmı tekil sayılır: What surprised me was …'),
  M('c1_cf5', 'cleft', 'All I want ___ a cup of tea.', ['are', 'is', 'be', 'were'], 1, 'All I want is … (tek istediğim).'),
  M('c1_cf6', 'cleft', 'The reason ___ I called is to apologise.', ['why', 'what', 'which', 'because'], 0, 'The reason why … is …'),
  M('c1_cf7', 'cleft', D, ['It is the price what worries me.', 'It is the price that worries me.', 'It is the price who worries me.', 'What is the price worries me.'], 1, 'It is + vurgulanan şey + that …'),
  M('c1_cf8', 'cleft', 'What he did ___ call the police.', ['is', 'was', 'were', 'did'], 1, 'What he did was (to) + fiil: yaptığı şey polisi aramaktı.'),
  M('c1_cf9', 'cleft', 'The place ___ I feel most relaxed is my grandmother\'s garden.', ['where', 'which', 'what', 'when'], 0, 'Yer: The place where …'),
  M('c1_cf10', 'cleft', 'It wasn\'t until midnight ___ they arrived.', ['when', 'that', 'than', 'then'], 1, 'It wasn\'t until … that … = ancak … -de.'),
  Y('c1_cf11', 'cleft', 'It was Ayşe ___ told me the news. (kişi, ilgi zamiri)', ['who', 'that'], 'Kişi vurgusunda who ya da that.'),
  Y('c1_cf12', 'cleft', '___ I like about this city is the food. (ne)', ['what'], 'What I like about … is …'),

  // ---------- It is said that / He is said to ----------
  M('c1_rp1', 'reporting_passive', 'It ___ that the company will close next year.', ['says', 'is said', 'said', 'is saying'], 1, 'Genel söylenti: It is said that …'),
  M('c1_rp2', 'reporting_passive', 'The thieves are believed ___ through a back window last night.', ['to get in', 'to have got in', 'getting in', 'that they got in'], 1, 'Geçmişte olan iş: be believed to have V3.'),
  M('c1_rp3', 'reporting_passive', 'The suspect is thought ___ in Ankara now.', ['to be', 'to have been', 'being', 'be'], 0, 'Şu anki durum: be thought to be.'),
  M('c1_rp4', 'reporting_passive', 'The painting ___ to be worth millions.', ['estimates', 'is estimated', 'has estimated', 'estimated'], 1, 'Özne + is estimated + to …'),
  M('c1_rp5', 'reporting_passive', 'It is reported that the minister ___ resigned.', ['has', 'is', 'to have', 'having'], 0, 'It is reported that + tam cümle: the minister has resigned.'),
  M('c1_rp6', 'reporting_passive', 'The minister is reported ___ resigned.', ['to have', 'that he has', 'having', 'to'], 0, 'Özne başta: is reported to have V3.'),
  M('c1_rp7', 'reporting_passive', 'Turkish coffee is known ___ a long history.', ['to have', 'having', 'that it has', 'to having'], 0, 'be known to + yalın fiil.'),
  M('c1_rp8', 'reporting_passive', D, ['It is expected the prices to rise.', 'Prices are expected to rise.', 'Prices are expected rising.', 'It expects that prices rise.'], 1, 'Özne + are expected + to + fiil; ya da It is expected that prices will rise.'),
  M('c1_rp9', 'reporting_passive', 'The ship is said ___ sailing near the coast when the storm hit.', ['to be', 'to have been', 'to', 'that it was'], 1, 'Geçmişte süren olay: be said to have been + -ing.'),
  M('c1_rp10', 'reporting_passive', 'There ___ to be over a thousand people at the concert.', ['are said', 'say', 'said', 'is saying'], 0, 'There is/are said to be … = … olduğu söyleniyor.'),
  Y('c1_rp11', 'reporting_passive', 'It is ___ that he is the richest man in town. (believe, edilgen)', ['believed'], 'It is believed that …'),
  Y('c1_rp12', 'reporting_passive', 'She is said ___ speak five languages. (1 kelime)', ['to'], 'be said to + yalın fiil.'),

  // ---------- kelime türetme ----------
  M('c1_wf1', 'word_formation', 'The ___ of the new bridge took three years.', ['construct', 'construction', 'constructive', 'constructively'], 1, 'Belirli tanımlıktan sonra isim: construction.'),
  M('c1_wf2', 'word_formation', 'Her answer was completely ___. (relevant)', ['unrelevant', 'irrelevant', 'disrelevant', 'inrelevant'], 1, 'r ile başlayan sıfatlarda olumsuz ön ek ir-: irrelevant.'),
  M('c1_wf3', 'word_formation', 'The plan is ___ with our budget, so we must change it. (compatible)', ['incompatible', 'compatible', 'uncompatible', 'discompatible'], 0, 'Plan bütçeye uymuyor: incompatible (in- ön eki).'),
  M('c1_wf4', 'word_formation', 'He showed great ___ in difficult times. (patient)', ['patient', 'patience', 'patiently', 'patients'], 1, 'show + isim: patience (sabır).'),
  M('c1_wf5', 'word_formation', 'This decision will ___ the company. (strong)', ['strong', 'strongly', 'strengthen', 'strength'], 2, 'Fiil gerekiyor: strengthen (-en ile fiil yapma).'),
  M('c1_wf6', 'word_formation', 'The instructions were ___ confusing. (need)', ['needless', 'needlessly', 'needed', 'needing'], 1, 'Sıfatı niteleyen zarf: needlessly.'),
  M('c1_wf7', 'word_formation', 'The ___ of the two systems surprised the engineers. (similar)', ['similar', 'similarly', 'similarity', 'similarness'], 2, 'İsim: similarity.'),
  M('c1_wf8', 'word_formation', 'I strongly ___ with your opinion. (agree → olumsuz)', ['disagree', 'unagree', 'misagree', 'inagree'], 0, 'agree → disagree.'),
  M('c1_wf9', 'word_formation', 'The company is looking for ___ staff. (rely)', ['reliable', 'reliant', 'reliance', 'reliably'], 0, 'İsimden önce sıfat: reliable (güvenilir).'),
  M('c1_wf10', 'word_formation', 'There was a serious ___ in the data. (consistent → olumsuz isim)', ['inconsistency', 'unconsistency', 'consistency', 'disconsistency'], 0, 'consistent → inconsistent → inconsistency.'),
  Y('c1_wf11', 'word_formation', 'The ___ of the project depends on teamwork. (succeed, isim)', ['success'], 'succeed (fiil) → success (isim) → successful (sıfat).'),
  Y('c1_wf12', 'word_formation', 'His ___ to help surprised everyone. (refuse, isim)', ['refusal'], 'refuse → refusal (-al ile isim).'),
];
