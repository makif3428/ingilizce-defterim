// Türkçe → İngilizce çeviri soruları (A2-C1 konuları, konu başına 4; B2-C1 2026-12-14'te eklendi).
// a: kabul edilen cevaplar (ilki örnek cevap olarak gösterilir). Kısaltmalar ve noktalama otomatik eşitlenir.
// Listede olmayan bir cevapta kişi örnek cevaba bakıp kendi cevabını doğru/yanlış diye işaretler.
const C = (id, konu, s, a, ac) => ({ id, konu, t: 'cevir', s, a, ac });

export const CEVIRI = [
  // past_simple
  C('cv1', 'past_simple', 'Dün akşam annemi aradım.', ['I called my mother last night', 'I called my mom last night', 'I called my mum last night', 'I phoned my mother last night', 'I called my mother yesterday evening', 'Last night I called my mother'], 'Bitmiş geçmiş: called (call + -ed).'),
  C('cv2', 'past_simple', 'Geçen yaz İzmir\'e gittik.', ['We went to Izmir last summer', 'Last summer we went to Izmir'], 'go → went; "last summer" cümlenin sonunda ya da başında.'),
  C('cv3', 'past_simple', 'Filmi beğenmedim.', ['I didn\'t like the film', 'I didn\'t like the movie'], 'Olumsuz geçmiş: didn\'t + yalın fiil.'),
  C('cv4', 'past_simple', 'Ne zaman geldin?', ['When did you come', 'When did you arrive', 'When did you get here'], 'Soru: When + did + you + yalın fiil.'),
  // present_continuous
  C('cv5', 'present_continuous', 'Şu anda kitap okuyorum.', ['I am reading a book now', 'I am reading a book right now', 'I am reading a book at the moment', 'Right now I am reading a book'], 'Şu an: am + -ing.'),
  C('cv6', 'present_continuous', 'Ne yapıyorsun?', ['What are you doing'], 'What + are + you + -ing.'),
  C('cv7', 'present_continuous', 'Yağmur yağıyor.', ['It is raining'], 'Hava durumu için özne "it": It is raining.'),
  C('cv8', 'present_continuous', 'Bu hafta evden çalışıyoruz.', ['We are working from home this week', 'This week we are working from home'], 'Geçici durum: are working.'),
  // comparatives
  C('cv9', 'comparatives', 'Kardeşim benden daha uzun.', ['My brother is taller than me', 'My sister is taller than me', 'My brother is taller than I am', 'My sister is taller than I am', 'My sibling is taller than me'], 'tall → taller + than.'),
  C('cv10', 'comparatives', 'Burası dünyanın en güzel şehri.', ['This is the most beautiful city in the world', 'This is the most beautiful city in the whole world', 'This is the most beautiful city on earth', 'This place is the most beautiful city in the world', 'It is the most beautiful city in the world', 'This is the world\'s most beautiful city', 'This is the prettiest city in the world', 'This is the loveliest city in the world'], 'Uzun sıfat: the most beautiful; "dünyada" → in the world.'),
  C('cv11', 'comparatives', 'Bugün dünden daha soğuk.', ['Today is colder than yesterday', 'It is colder today than yesterday', 'It is colder today than it was yesterday'], 'cold → colder + than.'),
  C('cv12', 'comparatives', 'O benim kadar hızlı değil.', ['He is not as fast as me', 'She is not as fast as me', 'He is not as fast as I am', 'She is not as fast as I am', 'He is not so fast as me', 'She is not so fast as me'], 'Eşitlik: (not) as … as.'),
  // countable
  C('cv13', 'countable', 'Buzdolabında hiç süt yok.', ['There is not any milk in the fridge', 'There is no milk in the fridge', 'There is not any milk in the refrigerator', 'There is no milk in the refrigerator'], 'Sayılamaz + olumsuz: not any / no.'),
  C('cv14', 'countable', 'Kaç kardeşin var?', ['How many brothers and sisters do you have', 'How many siblings do you have', 'How many brothers and sisters have you got', 'How many siblings have you got'], 'Sayılabilir: How many.'),
  C('cv15', 'countable', 'Çok zamanımız yok.', ['We do not have much time', 'We have not got much time', 'We do not have a lot of time'], 'time sayılamaz: much.'),
  C('cv16', 'countable', 'Birkaç sorum var.', ['I have a few questions', 'I have got a few questions', 'I have some questions'], 'Sayılabilir: a few.'),
  // future
  C('cv17', 'future', 'Yarın seni arayacağım.', ['I will call you tomorrow', 'I will phone you tomorrow', 'Tomorrow I will call you', 'I am going to call you tomorrow'], 'will + yalın fiil (söz/karar).'),
  C('cv18', 'future', 'Gelecek yıl evleneceğiz. (planlandı)', ['We are going to get married next year', 'We are getting married next year', 'Next year we are going to get married'], 'Plan: be going to (ya da şimdiki zaman).'),
  C('cv19', 'future', 'Bu akşam ne yapacaksın?', ['What are you going to do tonight', 'What are you doing tonight', 'What are you going to do this evening', 'What are you doing this evening', 'What will you do tonight', 'What will you do this evening'], 'Plan sorusu: What are you going to do…'),
  C('cv20', 'future', 'Merak etme, kimseye söylemeyeceğim.', ['Do not worry I will not tell anyone', 'Do not worry I will not tell anybody'], 'Söz: won\'t + yalın fiil.'),
  // modals
  C('cv21', 'modals', 'İngilizce konuşabiliyor musun?', ['Can you speak English', 'Do you speak English'], 'Yetenek: Can you + yalın fiil.'),
  C('cv22', 'modals', 'Burada sigara içemezsin. (yasak)', ['You must not smoke here', 'You cannot smoke here', 'You mustn\'t smoke here', 'You can\'t smoke here'], 'Yasak: mustn\'t / can\'t.'),
  C('cv23', 'modals', 'Yarın erken kalkmak zorunda değilim.', ['I do not have to get up early tomorrow', 'I do not have to wake up early tomorrow', 'Tomorrow I do not have to get up early', 'Tomorrow I do not have to wake up early', 'I do not need to get up early tomorrow', 'I do not need to wake up early tomorrow', 'Tomorrow I do not need to get up early', 'Tomorrow I do not need to wake up early', 'I need not get up early tomorrow'], 'Gerek yok: don\'t have to.'),
  C('cv24', 'modals', 'Doktora gitmelisin.', ['You should go to the doctor', 'You should see a doctor', 'You should go to a doctor', 'You should go to the doctor\'s'], 'Tavsiye: should.'),
  // present_perfect
  C('cv25', 'present_perfect', 'Hiç Paris\'e gittin mi?', ['Have you ever been to Paris', 'Have you ever been to Paris before', 'Have you been to Paris before', 'Have you ever visited Paris', 'Have you visited Paris before'], 'Deneyim: Have you ever been to…'),
  C('cv26', 'present_perfect', 'Anahtarlarımı kaybettim. (hâlâ bulamadım)', ['I have lost my keys'], 'Sonucu şimdi önemli: have lost.'),
  C('cv27', 'present_perfect', '2020\'den beri burada yaşıyorum.', ['I have lived here since 2020', 'I have been living here since 2020'], 'since + başlangıç, present perfect.'),
  C('cv28', 'present_perfect', 'Henüz ödevimi bitirmedim.', ['I have not finished my homework yet', 'I have not done my homework yet', 'I have not finished my homework'], 'Olumsuz + yet (sonda).'),
  // past_continuous
  C('cv29', 'past_continuous', 'Telefon çaldığında yemek pişiriyordum.', ['I was cooking when the phone rang', 'When the phone rang I was cooking', 'I was making dinner when the phone rang', 'I was cooking dinner when the phone rang'], 'Süren olay was + -ing, araya giren olay past simple.'),
  C('cv30', 'past_continuous', 'Dün saat sekizde ne yapıyordun?', ['What were you doing at eight yesterday', 'What were you doing at 8 yesterday', 'What were you doing yesterday at eight', 'What were you doing at eight o\'clock yesterday', 'What were you doing at 8 o\'clock yesterday'], 'Geçmişte belli bir an: were you doing.'),
  C('cv31', 'past_continuous', 'Yürürken eski bir arkadaşımı gördüm.', ['While I was walking I saw an old friend', 'I saw an old friend while I was walking', 'I saw an old friend while walking', 'While walking I saw an old friend', 'I saw an old friend of mine while I was walking'], 'While + süren olay.'),
  C('cv32', 'past_continuous', 'Onlar televizyon izliyordu.', ['They were watching TV', 'They were watching television'], 'They + were + -ing.'),
  // conditionals
  C('cv33', 'conditionals', 'Yağmur yağarsa evde kalacağız.', ['If it rains we will stay at home', 'If it rains we will stay home', 'We will stay at home if it rains', 'We will stay home if it rains'], '1. tip: If + present, will.'),
  C('cv34', 'conditionals', 'Senin yerinde olsam onu alırdım.', ['If I were you I would buy it', 'If I were you I would take it', 'If I was you I would buy it', 'I would buy it if I were you'], 'If I were you, I would…'),
  C('cv35', 'conditionals', 'Zengin olsaydım dünyayı gezerdim.', ['If I were rich I would travel the world', 'If I were rich I would travel around the world', 'If I was rich I would travel the world', 'If I was rich I would travel around the world', 'I would travel the world if I were rich'], '2. tip: If + past, would.'),
  C('cv36', 'conditionals', 'Acele etmezsen otobüsü kaçıracaksın.', ['If you do not hurry you will miss the bus', 'Unless you hurry you will miss the bus', 'You will miss the bus if you do not hurry', 'You will miss the bus unless you hurry'], '1. tip; if not = unless.'),
  // passive
  C('cv37', 'passive', 'Bu köprü 1973\'te yapıldı.', ['This bridge was built in 1973', 'The bridge was built in 1973', 'This bridge was constructed in 1973', 'In 1973 this bridge was built', 'In 1973 the bridge was built', 'This bridge was built in the year 1973'], 'Edilgen geçmiş: was built.'),
  C('cv38', 'passive', 'Peynir sütten yapılır.', ['Cheese is made from milk'], 'Genel edilgen: is made from.'),
  C('cv39', 'passive', 'Arabam çalındı.', ['My car was stolen', 'My car has been stolen'], 'Edilgen: was / has been stolen.'),
  C('cv40', 'passive', 'Sonuçlar yarın açıklanacak.', ['The results will be announced tomorrow', 'The results are going to be announced tomorrow'], 'Gelecek edilgen: will be + V3.'),
  // gerund_inf
  C('cv41', 'gerund_inf', 'Kitap okumayı severim.', ['I like reading books', 'I like to read books', 'I love reading books', 'I enjoy reading books', 'I like reading'], 'like + -ing (ya da to).'),
  C('cv42', 'gerund_inf', 'Yeni bir iş bulmaya karar verdi.', ['She decided to find a new job', 'He decided to find a new job', 'She decided to look for a new job', 'He decided to look for a new job'], 'decide + to.'),
  C('cv43', 'gerund_inf', 'Seni görmeyi dört gözle bekliyorum.', ['I am looking forward to seeing you', 'I look forward to seeing you'], 'look forward to + -ing.'),
  C('cv44', 'gerund_inf', 'Sigarayı bırakmaya çalışıyorum.', ['I am trying to quit smoking', 'I am trying to give up smoking', 'I am trying to stop smoking'], 'try + to; quit/give up + -ing.'),
  // relative
  C('cv45', 'relative', 'Yan evde yaşayan kadın bir doktor.', ['The woman who lives next door is a doctor', 'The woman that lives next door is a doctor'], 'İnsan: who/that.'),
  C('cv46', 'relative', 'Bana verdiğin kitap çok güzel.', ['The book you gave me is very nice', 'The book that you gave me is very nice', 'The book which you gave me is very nice', 'The book you gave me is very good', 'The book that you gave me is very good', 'The book which you gave me is very good', 'The book you gave me is great', 'The book you gave me is beautiful'], 'Nesne: (that/which) you gave me.'),
  C('cv47', 'relative', 'Arabası çalınan adam polisi aradı.', ['The man whose car was stolen called the police', 'The man whose car had been stolen called the police', 'The man whose car was stolen phoned the police'], 'Sahiplik: whose car.'),
  C('cv48', 'relative', 'Burası doğduğum şehir.', ['This is the city where I was born', 'This is the town where I was born', 'This is the city I was born in', 'This is the city that I was born in', 'This is the town I was born in'], 'Yer: where I was born.'),
  // conditionals_ileri
  C('cv49', 'conditionals_ileri', 'Burak dün daha erken çıksaydı uçağı kaçırmazdı.', ['If Burak had left earlier yesterday, he wouldn\'t have missed the flight', 'If Burak had left earlier yesterday, he wouldn\'t have missed the plane', 'If Burak had left earlier yesterday, he wouldn\'t have missed his flight', 'If Burak had left earlier yesterday, he wouldn\'t have missed his plane', 'Burak wouldn\'t have missed the flight if he had left earlier yesterday', 'Burak wouldn\'t have missed the plane if he had left earlier yesterday', 'If Burak had set off earlier yesterday, he wouldn\'t have missed the flight', 'Had Burak left earlier yesterday, he wouldn\'t have missed the flight', 'Burak wouldn\'t have missed his flight if he had left earlier yesterday', 'Burak wouldn\'t have missed the flight had he left earlier yesterday'], 'Geçmişe dönük gerçekleşmemiş varsayım için 3. tip koşul (If + had V3, would not have V3) kullanılır.'),
  C('cv50', 'conditionals_ileri', 'Elif dün daha çok çalışsaydı sınavı geçerdi.', ['If Elif had studied harder yesterday, she would have passed the exam', 'If Elif had studied more yesterday, she would have passed the exam', 'If Elif had studied harder yesterday, she would have passed the test', 'If Elif had studied more yesterday, she would have passed the test', 'Elif would have passed the exam if she had studied harder yesterday', 'Elif would have passed the exam if she had studied more yesterday', 'Elif would have passed the test if she had studied harder yesterday', 'Had Elif studied harder yesterday, she would have passed the exam', 'Elif would have passed the test if she had studied more yesterday', 'If Elif had worked harder yesterday, she would have passed the exam'], 'Geçmişteki bir koşulun geçmişteki hayali sonucunu anlatmak için 3. tip (If + had V3, would have V3) kullanılır.'),
  C('cv51', 'conditionals_ileri', 'Üniversitede tıp okusaydım şimdi doktor olurdum.', ['If I had studied medicine at university, I would be a doctor now', 'If I had studied medicine in college, I would be a doctor now', 'If I had studied medicine at college, I would be a doctor now', 'I would be a doctor now if I had studied medicine at university', 'I would be a doctor now if I had studied medicine in college', 'I would be a doctor now if I had studied medicine at college', 'Had I studied medicine at university, I would be a doctor now', 'If I had studied medicine at university, I would now be a doctor', 'If I had read medicine at university, I would be a doctor now', 'I would now be a doctor if I had studied medicine at university'], 'Karışık koşul (geçmiş koşul → şimdiki sonuç) için If + had V3, would + yalın fiil (now) kullanılır.'),
  C('cv52', 'conditionals_ileri', 'Dün gece geç yatmasaydım şimdi bu kadar yorgun olmazdım.', ['If I hadn\'t gone to bed late last night, I wouldn\'t be so tired now', 'If I hadn\'t gone to bed late last night, I wouldn\'t be this tired now', 'If I hadn\'t stayed up late last night, I wouldn\'t be so tired now', 'If I hadn\'t stayed up late last night, I wouldn\'t be this tired now', 'I wouldn\'t be so tired now if I hadn\'t gone to bed late last night', 'I wouldn\'t be this tired now if I hadn\'t gone to bed late last night', 'I wouldn\'t be so tired now if I hadn\'t stayed up late last night', 'If I hadn\'t gone to bed so late last night, I wouldn\'t be so tired now', 'If I hadn\'t stayed up so late last night, I wouldn\'t be so tired now', 'I wouldn\'t be so tired right now if I hadn\'t stayed up late last night', 'I wouldn\'t be this tired now if I hadn\'t stayed up late last night', 'Had I not gone to bed late last night, I wouldn\'t be so tired now'], 'Geçmişteki bir durumun bugünkü sonucunu belirtmek için karışık koşul (If + hadn\'t V3, wouldn\'t be) kullanılır.'),
  // reported
  C('cv53', 'reported', 'Selin çok yorgun olduğunu ve eve gitmek istediğini söyledi.', ['Selin said that she was very tired and that she wanted to go home', 'Selin said she was very tired and wanted to go home', 'Selin said that she was very tired and wanted to go home', 'Selin said she was very tired and that she wanted to go home', 'Selin said she was really tired and wanted to go home', 'Selin said that she was really tired and that she wanted to go home', 'Selin said she was very tired and wanted to go back home', 'Selin said she was so tired and wanted to go home'], 'Dolaylı anlatımda said (that) kullanılır; am/want gibi şimdiki zaman fiilleri bir derece geriye kayarak was/wanted olur.'),
  C('cv54', 'reported', 'Mert bana yeni bir araba satın alacağını söyledi.', ['Mert told me that he would buy a new car', 'Mert told me he would buy a new car', 'Mert said to me that he would buy a new car', 'Mert said to me he would buy a new car', 'Mert told me that he was going to buy a new car', 'Mert told me he was going to buy a new car', 'Mert told me that he would purchase a new car', 'Mert told me he was going to get a new car', 'Mert told me that he would get a new car'], 'Dinleyen kişi belirtildiğinde told me (that) kullanılır ve gelecek zaman will bir geri kayarak would olur.'),
  C('cv55', 'reported', 'Zeynep o filmi daha önce izlediğini söyledi.', ['Zeynep said that she had seen that film before', 'Zeynep said she had seen that film before', 'Zeynep said that she had watched that film before', 'Zeynep said she had watched that film before', 'Zeynep said that she had seen that movie before', 'Zeynep said she had seen that movie before', 'Zeynep said that she had watched that movie before', 'Zeynep said she had watched that movie before', 'Zeynep said she had seen the film before', 'Zeynep said that she had seen the film before', 'Zeynep said she had watched the film before', 'Zeynep said she had seen the movie before', 'Zeynep said she had watched the movie before'], 'Dolaylı anlatımda geçmiş zaman (saw/watched) bir derece geri kayarak Past Perfect (had V3) biçimini alır.'),
  C('cv56', 'reported', 'Ece bana nerede yaşadığımı ve orada ne kadar süredir yaşadığımı sordu.', ['Ece asked me where I lived and how long I had lived there', 'Ece asked me where I lived and how long I had been living there', 'Ece asked me where I was living and how long I had lived there', 'Ece asked me where I was living and how long I had been living there', 'Ece asked where I lived and how long I had lived there', 'Ece asked where I lived and how long I had been living there'], 'Dolaylı sorularda düz cümle sırasına dönülür (where I lived) ve zaman bir geri kayar; present perfect (have lived) Past Perfect (had lived) olur.'),
  // modals_past
  C('cv57', 'modals_past', 'Ali bu sabah anahtarlarını evde unutmuş olmalı.', ['Ali must have left his keys at home this morning', 'This morning Ali must have left his keys at home', 'Ali must have left his keys behind at home this morning'], 'Geçmişe dair güçlü bir tahminde bulunmak için must have + V3 yapısı kullanılır. Yer söylenince forget değil leave denir: left his keys at home.'),
  C('cv58', 'modals_past', 'Kerem bütün ödevi bir saatte bitirmiş olamaz.', ['Kerem can\'t have finished all the homework in an hour', 'Kerem couldn\'t have finished all the homework in an hour', 'Kerem can\'t have finished all the homework in one hour', 'Kerem can\'t have completed all the homework in an hour', 'Kerem couldn\'t have completed all the homework in an hour', 'Kerem can\'t have finished all of the homework in an hour', 'Kerem can\'t have done all the homework in an hour', 'Kerem can\'t have finished all the homework within an hour', 'Kerem couldn\'t have finished all of the homework in an hour'], 'Geçmişte bir olayın imkânsız olduğunu ifade etmek için can\'t have + V3 (veya couldn\'t have + V3) kullanılır.'),
  C('cv59', 'modals_past', 'Melis dün telefonunu ofiste bırakmış olabilir.', ['Melis might have left her phone at the office yesterday', 'Melis could have left her phone at the office yesterday', 'Melis may have left her phone at the office yesterday', 'Melis might have left her phone in the office yesterday', 'Melis could have left her phone in the office yesterday', 'Melis may have left her phone in the office yesterday', 'Yesterday Melis might have left her phone at the office', 'Melis may have left her phone behind at the office yesterday', 'Yesterday Melis may have left her phone at the office', 'Yesterday Melis could have left her phone at the office'], 'Geçmişteki bir olasılığı anlatmak için might/could/may have + V3 yapısı kullanılır.'),
  C('cv60', 'modals_past', 'Toplantıdan önce bu raporu dikkatlice okumalıydın.', ['You should have read this report carefully before the meeting', 'You ought to have read this report carefully before the meeting', 'Before the meeting, you should have read this report carefully', 'You should have carefully read this report before the meeting', 'You should have read through this report carefully before the meeting'], 'Geçmişte yapılması gereken ama yapılmayan bir işi eleştirmek için should have + V3 kullanılır.'),
  // used_to
  C('cv61', 'used_to', 'Eskiden bu mahallede çok güzel bir kütüphane vardı.', ['There used to be a very nice library in this neighbourhood', 'There used to be a very nice library in this neighborhood', 'There used to be a lovely library in this neighborhood', 'There used to be a lovely library in this neighbourhood', 'There used to be a really nice library in this neighborhood', 'There used to be a beautiful library in this neighborhood', 'There used to be a very nice library in this area', 'This neighborhood used to have a very nice library', 'This neighbourhood used to have a very nice library', 'There used to be a great library in this neighborhood'], 'Eskiden var olan ancak artık bulunmayan durumlar için used to + yalın fiil (There used to be) kullanılır.'),
  C('cv62', 'used_to', 'Eskiden kahve içmezdim ama şimdi her sabah içiyorum.', ['I didn\'t use to drink coffee, but now I drink it every morning', 'I didn\'t use to drink coffee, but I drink it every morning now', 'I never used to drink coffee, but now I drink it every morning', 'I never used to drink coffee, but I drink it every morning now', 'I used not to drink coffee, but now I drink it every morning', 'I used to not drink coffee, but now I drink it every morning', 'I didn\'t use to drink coffee, but these days I drink it every morning', 'I didn\'t use to drink coffee, but now I drink coffee every morning', 'I never used to drink coffee, but now I drink coffee every morning'], 'Geçmişte olmayan bir alışkanlığı belirtmek için olumsuz biçim didn\'t use to + yalın fiil kullanılır.'),
  C('cv63', 'used_to', 'Zeynep her sabah çok erken kalkmaya alışkın.', ['Zeynep is used to waking up very early every morning', 'Zeynep is used to getting up very early every morning', 'Zeynep is accustomed to waking up very early every morning', 'Zeynep is accustomed to getting up very early every morning', 'Zeynep is used to waking up really early every morning', 'Zeynep is used to getting up really early every morning'], 'Bir şeye alışkın olma durumunu ifade etmek için be used to + V-ing yapısı kullanılır.'),
  C('cv64', 'used_to', 'Arda yurt dışında tek başına yaşamaya alışıyor.', ['Arda is getting used to living alone abroad', 'Arda is getting used to living abroad alone', 'Arda is getting used to living on his own abroad', 'Arda is getting used to living by himself abroad', 'Arda is getting accustomed to living alone abroad', 'Arda is getting used to living overseas alone', 'Arda is getting used to living abroad on his own', 'Arda is getting used to living abroad by himself', 'Arda is getting used to living alone overseas', 'Arda is getting used to living alone in a foreign country'], 'Bir şeye alışma sürecini anlatmak için get used to + V-ing yapısı kullanılır.'),
  // linking
  C('cv65', 'linking', 'Hava çok soğuk olmasına rağmen çocuklar parkta oynadı.', ['Although the weather was very cold, the children played in the park', 'Even though the weather was very cold, the children played in the park', 'Though the weather was very cold, the children played in the park', 'Although it was very cold, the children played in the park', 'Even though it was very cold, the children played in the park', 'The children played in the park although the weather was very cold', 'The children played in the park even though it was very cold', 'The children played in the park although it was very cold', 'Though it was very cold, the children played in the park', 'The children played in the park even though the weather was very cold', 'The children played in the park though it was very cold', 'Despite the very cold weather, the children played in the park'], 'Özne ve fiilden oluşan tam bir yan cümleyle zıtlık kurmak için although veya even though kullanılır.'),
  C('cv66', 'linking', 'Şiddetli yağmura rağmen dün akşam yürüyüşe çıktık.', ['Despite the heavy rain, we went for a walk yesterday evening', 'Despite the heavy rain, we went for a walk last night', 'In spite of the heavy rain, we went for a walk last night', 'We went for a walk last night despite the heavy rain', 'We went for a walk last night in spite of the heavy rain', 'In spite of the heavy rain, we went for a walk yesterday evening', 'Despite the heavy rain, we went out for a walk last night', 'We went for a walk yesterday evening despite the heavy rain', 'We went for a walk yesterday evening in spite of the heavy rain', 'Even though it was raining heavily, we went for a walk yesterday evening', 'Although it was raining heavily, we went for a walk yesterday evening', 'Despite the heavy rain, we took a walk yesterday evening'], 'Bir isim öbeğinden (the heavy rain) önce zıtlık kurmak için despite veya in spite of kullanılır.'),
  C('cv67', 'linking', 'Çok yorgun olmasına rağmen Ece toplantıya katıldı.', ['Despite being very tired, Ece attended the meeting', 'In spite of being very tired, Ece attended the meeting', 'Despite feeling very tired, Ece attended the meeting', 'Ece attended the meeting despite being very tired', 'Ece attended the meeting in spite of being very tired', 'Although she was very tired, Ece attended the meeting', 'Even though she was very tired, Ece attended the meeting', 'Ece attended the meeting although she was very tired', 'Despite being very tired, Ece went to the meeting', 'Ece went to the meeting despite being very tired', 'In spite of being very tired, Ece went to the meeting', 'Despite being really tired, Ece attended the meeting', 'Though she was very tired, Ece attended the meeting'], 'Despite ve in spite of bağlaçlarından sonra fiil geldiğinde -ing takısı (Despite being...) alır.'),
  C('cv68', 'linking', 'Otel çok pahalıydı. Ancak tüm odalar çok temizdi.', ['The hotel was very expensive. However, all the rooms were very clean', 'The hotel was really expensive. However, all the rooms were really clean', 'The hotel was very expensive. However, all rooms were very clean', 'The hotel was very expensive. However, all the rooms were really clean', 'The hotel was really expensive. However, all the rooms were very clean', 'The hotel was very expensive, but all the rooms were very clean', 'The hotel was very expensive. Nevertheless, all the rooms were very clean', 'The hotel was very expensive. Nonetheless, all the rooms were very clean', 'The hotel was very expensive. All the rooms, however, were very clean', 'The hotel was very expensive. However, all of the rooms were very clean'], 'İki ayrı cümle arasında zıtlık kurmak için noktadan veya noktalı virgülden sonra virgülle however kullanılır.'),
  // phrasal
  C('cv69', 'phrasal', 'Bu hafta sonu Elif\'in kedisine bakacağım.', ['I will look after Elif\'s cat this weekend', 'I am going to look after Elif\'s cat this weekend', 'I will take care of Elif\'s cat this weekend', 'I am going to take care of Elif\'s cat this weekend', 'This weekend I will look after Elif\'s cat', 'This weekend I am going to look after Elif\'s cat', 'I will be looking after Elif\'s cat this weekend', 'This weekend I will be looking after Elif\'s cat', 'I will take care of Elif\'s cat at the weekend'], 'Birine ya da bir hayvana göz kulak olmak, bakmak anlamında look after phrasal verb\'ü kullanılır.'),
  C('cv70', 'phrasal', 'Müdür bugünkü toplantıyı gelecek haftaya erteledi.', ['The manager put off today\'s meeting until next week', 'The manager put off today\'s meeting to next week', 'The manager put today\'s meeting off until next week', 'The manager postponed today\'s meeting until next week', 'The manager postponed today\'s meeting to next week', 'The director put off today\'s meeting until next week', 'The manager put today\'s meeting off to next week', 'The manager has put off today\'s meeting until next week', 'The manager has postponed today\'s meeting until next week', 'The manager pushed back today\'s meeting to next week', 'The director postponed today\'s meeting until next week'], 'Bir etkinliği veya toplantıyı ileri bir tarihe ertelemek için put off phrasal verb\'ü kullanılır.'),
  C('cv71', 'phrasal', 'Hakan yeni iş arkadaşlarıyla çok iyi geçiniyor.', ['Hakan gets on very well with his new colleagues', 'Hakan gets along very well with his new colleagues', 'Hakan gets on very well with his new coworkers', 'Hakan gets along very well with his new coworkers', 'Hakan gets on really well with his new colleagues', 'Hakan gets along really well with his new colleagues', 'Hakan is getting on very well with his new colleagues', 'Hakan is getting along very well with his new colleagues', 'Hakan gets on very well with his new co-workers', 'Hakan gets along very well with his new co-workers', 'Hakan gets on very well with his new workmates'], 'Biriyle iyi anlaşmak ve geçinmek için get on (well) with (veya get along with) kullanılır.'),
  C('cv72', 'phrasal', 'Bu sabah toplantı sırasında kahvemiz tükendi.', ['We ran out of coffee during the meeting this morning', 'This morning we ran out of coffee during the meeting', 'We ran out of coffee in the meeting this morning', 'During the meeting this morning, we ran out of coffee', 'Our coffee ran out during the meeting this morning', 'The coffee ran out during the meeting this morning', 'Our coffee ran out in the meeting this morning', 'We ran out of coffee during this morning\'s meeting', 'This morning during the meeting we ran out of coffee'], 'Bir kaynağın bitip tükenmesini ifade etmek için run out of (geçmiş: ran out of) kullanılır.'),
  // causative
  C('cv73', 'causative', 'Babam geçen hafta eski arabasını tamir ettirdi.', ['My father had his old car repaired last week', 'My father got his old car repaired last week', 'My dad had his old car repaired last week', 'My dad got his old car repaired last week', 'My father had his old car fixed last week', 'My father got his old car fixed last week', 'My dad had his old car fixed last week', 'My dad got his old car fixed last week', 'Last week my father had his old car repaired', 'Last week my father got his old car repaired'], 'Geçmişte bir işi başkasına yaptırmak için ettirgen yapı had/got + nesne + V3 kullanılır.'),
  C('cv74', 'causative', 'Selin yarın öğleden sonra saçını kestirecek.', ['Selin is going to have her hair cut tomorrow afternoon', 'Selin is going to get her hair cut tomorrow afternoon', 'Selin will have her hair cut tomorrow afternoon', 'Selin will get her hair cut tomorrow afternoon', 'Selin is having her hair cut tomorrow afternoon', 'Selin is getting her hair cut tomorrow afternoon', 'Tomorrow afternoon Selin is going to have her hair cut', 'Tomorrow afternoon Selin will have her hair cut', 'Tomorrow afternoon Selin is having her hair cut'], 'Gelecekte bir işi başkasına yaptırmak için be going to / will + have/get + nesne + V3 kullanılır.'),
  C('cv75', 'causative', 'Ece şu anda yeni dairesini boyatıyor.', ['Ece is having her new apartment painted right now', 'Ece is getting her new apartment painted right now', 'Ece is having her new flat painted right now', 'Ece is getting her new flat painted right now', 'Ece is having her new apartment painted now', 'Ece is getting her new apartment painted now', 'Ece is having her new flat painted now', 'Ece is getting her new flat painted now', 'Ece is having her new apartment painted at the moment', 'Ece is having her new flat painted at the moment', 'Ece is getting her new apartment painted at the moment', 'Right now Ece is having her new apartment painted'], 'Şu an başkasına yaptırılan bir iş için şimdiki zamanda is having/getting + nesne + V3 kullanılır.'),
  C('cv76', 'causative', 'Annem her yıl gözlerini kontrol ettirir.', ['My mother has her eyes checked every year', 'My mother gets her eyes checked every year', 'Every year my mother has her eyes checked', 'Every year my mother gets her eyes checked', 'My mother has her eyes tested every year', 'My mother gets her eyes tested every year', 'My mother has her eyes checked once a year', 'My mother has her eyes examined every year'], 'Düzenli olarak başkasına yaptırılan işler için geniş zamanda has/gets + nesne + V3 kullanılır.'),
  // wish
  C('cv77', 'wish', 'Keşke şu anda daha fazla boş zamanım olsaydı.', ['I wish I had more free time right now', 'If only I had more free time right now', 'I wish I had more free time now', 'If only I had more free time now', 'I wish I had more spare time right now', 'I wish I had more spare time now', 'I wish I had more free time at the moment', 'I wish I had more free time', 'If only I had more free time at the moment', 'If only I had more spare time right now', 'I wish I had more spare time at the moment', 'I wish that I had more free time right now'], 'Şimdiki zamana dair gerçek dışı bir dilek için I wish / If only + Past Simple (had) kullanılır.'),
  C('cv78', 'wish', 'Keşke İngilizceyi akıcı bir şekilde konuşabilseydim.', ['I wish I could speak English fluently', 'If only I could speak English fluently', 'I wish that I could speak English fluently', 'I wish I were able to speak English fluently', 'I wish I was able to speak English fluently', 'I wish I could speak fluent English', 'If only I could speak fluent English', 'I wish I spoke English fluently', 'If only I spoke English fluently'], 'Şu an sahip olunmayan bir yetenekle ilgili dileklerde I wish / If only + could + yalın fiil kullanılır.'),
  C('cv79', 'wish', 'Keşke dün gece o kadar çok kahve içmeseydim.', ['I wish I hadn\'t drunk so much coffee last night', 'If only I hadn\'t drunk so much coffee last night', 'I wish I hadn\'t had so much coffee last night', 'If only I hadn\'t had so much coffee last night', 'I wish that I hadn\'t drunk so much coffee last night', 'I wish I hadn\'t drunk that much coffee last night', 'If only I hadn\'t drunk that much coffee last night', 'I wish I hadn\'t had that much coffee last night', 'I wish that I hadn\'t had so much coffee last night'], 'Geçmişte yapılan bir eylemden duyulan pişmanlık için I wish / If only + Past Perfect (hadn\'t V3) kullanılır.'),
  C('cv80', 'wish', 'Keşke ben ders çalışırken gürültü yapmayı bıraksan.', ['I wish you would stop making noise while I am studying', 'If only you would stop making noise while I am studying', 'I wish that you would stop making noise while I am studying', 'I wish you would stop making noise when I am studying', 'If only you would stop making noise when I am studying', 'I wish you would stop making noise while I study', 'I wish you would stop making noise when I study'], 'Başkasının rahatsız edici bir davranışını değiştirmesini isterken I wish + özne + would + yalın fiil kullanılır.'),
  // inversion
  C('cv81', 'inversion', 'Hayatımda hiç bu kadar güzel bir şehir görmedim. (devrik yapı kullan)', ['Never have I seen such a beautiful city in my life', 'Never in my life have I seen such a beautiful city', 'Never have I seen a city this beautiful in my life', 'Never have I seen so beautiful a city in my life', 'Never in my life have I seen a city so beautiful', 'Never in my life have I seen a city this beautiful', 'Never before have I seen such a beautiful city', 'Never before have I seen a city this beautiful'], 'Olumsuz ifade (Never) cümle başına gelince devrik yapı kullanılır: Never + have + özne + V3. (Düz hâli: I have never seen…)'),
  C('cv82', 'inversion', 'Mert sadece derse geç kalmakla kalmadı, ödevini de unuttu. (devrik yapı kullan)', ['Not only was Mert late for class, but he also forgot his homework', 'Not only was Mert late to class, but he also forgot his homework', 'Not only was Mert late for the lesson, but he also forgot his homework', 'Not only was Mert late for class, he also forgot his homework', 'Not only was Mert late for class, but he forgot his homework too', 'Not only was Mert late for class, but he forgot his homework as well', 'Not only did Mert arrive late for class, but he also forgot his homework', 'Not only did Mert come late to class, but he also forgot his homework'], '\'Not only\' başa gelince ilk cümlecik devrik kurulur: Not only + was + Mert + late (fiil olsaydı Not only did Mert arrive…).'),
  C('cv83', 'inversion', 'Otele yeni varmıştık ki yağmur yağmaya başladı. (devrik yapı kullan)', ['Hardly had we arrived at the hotel when it started to rain', 'Hardly had we arrived at the hotel when it started raining', 'Hardly had we arrived at the hotel when it began to rain', 'Hardly had we arrived at the hotel when it began raining', 'Hardly had we reached the hotel when it started to rain', 'Scarcely had we arrived at the hotel when it started to rain', 'No sooner had we arrived at the hotel than it started to rain', 'Hardly had we reached the hotel when it started raining', 'No sooner had we arrived at the hotel than it started raining', 'Scarcely had we arrived at the hotel when it began to rain'], '\'Hardly ... when\' ve \'No sooner ... than\' başa gelince devrik Past Perfect kullanılır: Hardly had we arrived… (Düz hâli: We had just arrived when…)'),
  C('cv84', 'inversion', 'Emre ofisten çıkar çıkmaz patronu onu aradı. (devrik yapı kullan)', ['No sooner had Emre left the office than his boss called him', 'No sooner had Emre left the office than his manager called him', 'No sooner had Emre left the office than his boss phoned him', 'Hardly had Emre left the office when his boss called him', 'Hardly had Emre left the office when his manager called him', 'Scarcely had Emre left the office when his boss called him', 'No sooner had Emre left the office than his boss rang him', 'Hardly had Emre left the office when his boss phoned him'], '\'No sooner ... than\' ve \'Hardly ... when\' başa gelince yardımcı fiil özneden önce gelir: No sooner had Emre left. (Düz hâli: As soon as Emre left…)'),
  // cleft
  C('cv85', 'cleft', 'Dün bilgisayarımı tamir eden kişi Can\'dı.', ['It was Can who fixed my computer yesterday', 'It was Can that fixed my computer yesterday', 'It was Can who repaired my computer yesterday', 'It was Can that repaired my computer yesterday', 'The person who fixed my computer yesterday was Can', 'The person who repaired my computer yesterday was Can', 'The one who fixed my computer yesterday was Can', 'Can was the one who fixed my computer yesterday', 'Can was the person who fixed my computer yesterday', 'The person that fixed my computer yesterday was Can'], 'İşi yapan kişiyi vurgulamak için \'It was + kişi + who/that\' vurgu cümlesi kullanılır.'),
  C('cv86', 'cleft', 'Beni en çok şaşırtan şey Elif\'in tepkisiydi.', ['What surprised me most was Elif\'s reaction', 'What surprised me the most was Elif\'s reaction', 'The thing that surprised me most was Elif\'s reaction', 'The thing that surprised me the most was Elif\'s reaction', 'What surprised me most of all was Elif\'s reaction', 'Elif\'s reaction was what surprised me most', 'What surprised me most was Elif\'s response'], '\'What\' ile başlayan vurgu cümleciği tekil özne kabul edilir ve ardından tekil fiil (was) alır.'),
  C('cv87', 'cleft', 'Tek istediğim şey sınavdan sonra kısa bir tatil.', ['All I want is a short holiday after the exam', 'All I want is a short vacation after the exam', 'All that I want is a short holiday after the exam', 'All that I want is a short vacation after the exam', 'The only thing I want is a short holiday after the exam', 'The only thing I want is a short vacation after the exam', 'The only thing that I want is a short holiday after the exam', 'All I want after the exam is a short holiday', 'All I want after the exam is a short vacation', 'All I want is to have a short holiday after the exam', 'All I want is to have a short vacation after the exam'], '\'Tek istediğim şey\' vurgusunu vermek için \'All (that) I want is ...\' vurgu yapısı kullanılır.'),
  C('cv88', 'cleft', 'Burak gerçeği ancak ertesi gün öğrendi.', ['It wasn\'t until the next day that Burak learned the truth', 'It wasn\'t until the next day that Burak learnt the truth', 'It wasn\'t until the next day that Burak found out the truth', 'It wasn\'t until the following day that Burak learned the truth', 'It wasn\'t until the following day that Burak found out the truth', 'It was only the next day that Burak learned the truth', 'Burak didn\'t learn the truth until the next day', 'Burak didn\'t find out the truth until the next day', 'Burak only learned the truth the next day', 'Burak only found out the truth the next day', 'Burak only learned the truth on the following day'], 'Bir durumun ancak belirli bir zamandan sonra gerçekleştiğini vurgulamak için \'It wasn\'t until ... that ...\' kullanılır.'),
  // reporting_passive
  C('cv89', 'reporting_passive', 'Kerem\'in çok yetenekli bir mühendis olduğu söyleniyor.', ['Kerem is said to be a very talented engineer', 'It is said that Kerem is a very talented engineer', 'Kerem is said to be a very skilled engineer', 'It is said that Kerem is a very skilled engineer', 'Kerem is said to be a highly talented engineer', 'It is said that Kerem is a highly talented engineer', 'They say that Kerem is a very talented engineer', 'People say Kerem is a very talented engineer', 'Kerem is said to be a really talented engineer', 'Kerem is said to be a very gifted engineer'], 'Şimdiki duruma dair söylentide özne başa alınarak \'is said to be\' ya da \'It is said that\' yapısı kullanılır.'),
  C('cv90', 'reporting_passive', 'Hakan\'ın geçen yıl yurt dışına taşındığına inanılıyor.', ['Hakan is believed to have moved abroad last year', 'It is believed that Hakan moved abroad last year', 'Hakan is thought to have moved abroad last year', 'It is thought that Hakan moved abroad last year', 'Hakan is believed to have relocated abroad last year', 'It is believed that Hakan relocated abroad last year', 'Hakan is believed to have moved overseas last year', 'It is believed that Hakan moved overseas last year'], 'Geçmişte gerçekleşmiş bir eylemi bildirirken özneli edilgen yapıda \'is believed to have + V3\' kullanılır.'),
  C('cv91', 'reporting_passive', 'Şirketin yeni bir proje üzerinde çalıştığı bildiriliyor.', ['The company is reported to be working on a new project', 'It is reported that the company is working on a new project', 'The firm is reported to be working on a new project', 'It is reported that the firm is working on a new project', 'The company is said to be working on a new project', 'It is said that the company is working on a new project', 'The company is reportedly working on a new project', 'Reportedly, the company is working on a new project'], 'Şu anda sürmekte olan bir eylem bildirilirken \'is reported to be + V-ing\' yapısı kullanılır.'),
  C('cv92', 'reporting_passive', 'Bu eski binanın altında gizli bir tünel olduğu söyleniyor.', ['There is said to be a secret tunnel under this old building', 'There is said to be a secret tunnel beneath this old building', 'There is said to be a hidden tunnel under this old building', 'There is said to be a secret tunnel underneath this old building', 'It is said that there is a secret tunnel under this old building', 'It is said that there is a hidden tunnel under this old building', 'It is said that there is a secret tunnel beneath this old building', 'It is said that there is a secret tunnel underneath this old building', 'People say there is a secret tunnel under this old building', 'There is said to be a hidden tunnel beneath this old building'], 'Bir şeyin varlığına dair söylentilerde \'There is said to be ...\' veya \'It is said that there is ...\' kullanılır.'),
  // ileri_yapilar
  C('cv93', 'ileri_yapilar', 'Bütün belgeleri imzaladıktan sonra Ali ofisten ayrıldı.', ['Having signed all the documents, Ali left the office', 'After having signed all the documents, Ali left the office', 'After signing all the documents, Ali left the office', 'Having signed all the papers, Ali left the office', 'After he had signed all the documents, Ali left the office', 'Ali left the office after signing all the documents', 'Ali left the office after having signed all the documents', 'Ali left the office after he had signed all the documents', 'Having signed all of the documents, Ali left the office'], 'Diğer eylemden önce tamamlanan durumu kısaltarak bağlamak için perfect participle clause (Having + V3) kullanılır.'),
  C('cv94', 'ileri_yapilar', 'Emre\'nin raporu Cuma gününe kadar teslim etmesi şart.', ['It is essential that Emre submit the report by Friday', 'It is essential that Emre should submit the report by Friday', 'It is essential that Emre hand in the report by Friday', 'It is essential that Emre turn in the report by Friday', 'It is vital that Emre submit the report by Friday', 'It is necessary that Emre submit the report by Friday', 'It is essential for Emre to submit the report by Friday', 'It is imperative that Emre submit the report by Friday', 'It is crucial that Emre submit the report by Friday', 'It is vital that Emre should submit the report by Friday'], '\'It is essential that\' ile kurulan subjunctive yapısında özne tekil olsa da fiil yalın (submit) kalır.'),
  C('cv95', 'ileri_yapilar', 'Öğretmen, Kerem\'in sınavda daha dikkatli olmasını önerdi.', ['The teacher suggested that Kerem be more careful in the exam', 'The teacher suggested that Kerem should be more careful in the exam', 'The teacher recommended that Kerem be more careful in the exam', 'The teacher recommended that Kerem should be more careful in the exam', 'The teacher suggested that Kerem be more careful during the exam', 'The teacher suggested that Kerem be more careful on the exam', 'The teacher suggested Kerem be more careful in the exam', 'The teacher suggested that Kerem be more careful in the test', 'The teacher advised Kerem to be more careful in the exam', 'The teacher recommended Kerem be more careful in the exam'], '\'Suggest/recommend that\' ile kurulan subjunctive yapısında \'be\' fiili çekimlenmeden yalın (be) kullanılır.'),
  C('cv96', 'ileri_yapilar', 'Artık yeni bir araba almamızın tam zamanı.', ['It\'s high time we bought a new car', 'It\'s high time that we bought a new car', 'It\'s about time we bought a new car', 'It\'s time we bought a new car', 'It\'s time for us to buy a new car', 'It\'s high time for us to buy a new car', 'It\'s high time we got a new car', 'It is about time that we bought a new car'], '\'It\'s high time\' yapısı şimdiki zaman için aciliyet bildirir ancak ardından geçmiş zaman (bought) alır.'),
  // ---------- #65 (2026-12-22): A1-B2 çeviri soruları ----------
  C('cv97', 'tobe', 'Bu elmalar taze ve ucuz.', ['These apples are fresh and cheap', 'These apples are fresh and inexpensive', 'These apples are fresh and they are cheap'], '"Bu elmalar" çoğul olduğu için "These apples" kullanılır ve "to be" fiili "are" olur.'),
  C('cv98', 'tobe', 'Mert bugün hasta mı?', ['Is Mert sick today', 'Is Mert ill today'], 'Tekil özneyle (he) "to be" sorusu "Is" ile başlar; "hasta" için "sick" veya "ill" kullanılır.'),
  C('cv99', 'present_simple', 'Defne her akşam piyano çalar.', ['Defne plays the piano every evening', 'Defne plays piano every evening', 'Defne plays the piano each evening', 'Every evening Defne plays the piano', 'Every evening Defne plays piano', 'Defne plays the piano every night', 'Defne plays piano every night'], '"Defne" tekil (she) olduğu için geniş zamanda fiile "-s" eklenir: "plays".'),
  C('cv100', 'present_simple', 'Ben kışın dondurma yemem.', ['I don\'t eat ice cream in winter', 'I do not eat ice cream in winter', 'I don\'t eat ice cream in the winter', 'I do not eat ice cream in the winter'], '"I" öznesiyle geniş zamanda olumsuz cümle "don\'t" (do not) + yalın fiil ile kurulur; mevsimlerden önce "in" kullanılır.'),
  C('cv101', 'articles', 'Teyzem bir sanatçı.', ['My aunt is an artist', 'My aunt\'s an artist', 'My auntie is an artist'], 'Mesleklerden önce "a/an" kullanılır; "artist" sesli harf sesiyle başladığı için "an" gelir.'),
  C('cv102', 'there_plural', 'Köyde eski bir köprü var.', ['There is an old bridge in the village', 'There\'s an old bridge in the village'], 'Tekil bir şeyin varlığını anlatırken "There is" (There\'s) kullanılır; "old" sesli sesle başladığı için "an" alır.'),
  C('cv103', 'there_plural', 'Sepette beş muz var.', ['There are five bananas in the basket', 'There are 5 bananas in the basket'], 'Çoğul isimlerle "var" demek için "There are" kullanılır ve isme "-s" çoğul eki gelir.'),
  C('cv104', 'possessive', 'Deniz\'in kuşu mavi.', ['Deniz\'s bird is blue'], 'Kişiye ait bir şeyi söylerken ismin sonuna "\'s" gelir: "Deniz\'s bird".'),
  C('cv105', 'prepositions', 'Sınav çarşamba günü.', ['The exam is on Wednesday', 'The test is on Wednesday', 'The exam\'s on Wednesday', 'The test\'s on Wednesday'], 'Haftanın günlerinden önce her zaman "on" edatı kullanılır: "on Wednesday".'),
  C('cv106', 'prepositions', 'Cüzdanım sandalyenin üzerinde.', ['My wallet is on the chair', 'My wallet\'s on the chair', 'My wallet is on top of the chair'], 'Bir yüzeyin üzerinde anlamında "on" edatı kullanılır: "on the chair".'),
  C('cv107', 'sorular', 'İngilizce öğretmenin kim?', ['Who is your English teacher', 'Who\'s your English teacher'], 'Bir kişiyi sorarken "Who" (kim) kullanılır; "Who is" kısaca "Who\'s" şeklinde yazılabilir.'),
  C('cv108', 'past_simple', 'Dün akşam pizza yedik.', ['We ate pizza last night', 'We had pizza last night', 'We ate pizza yesterday evening', 'We had pizza yesterday evening', 'Last night we ate pizza', 'Last night we had pizza', 'Yesterday evening we ate pizza', 'Yesterday evening we had pizza'], '\'eat\' fiilinin geçmiş zamanı düzensizdir ve \'ate\' olur; yemek için \'had\' de kullanılır. \'Dün akşam\' için \'last night\' veya \'yesterday evening\' denir.'),
  C('cv109', 'past_simple', 'Dün okulda mıydın?', ['Were you at school yesterday', 'Were you in school yesterday', 'Were you at the school yesterday'], '\'be\' fiili geçmiş zaman sorusunda \'you\' öznesiyle \'Were you...?\' olur. \'okulda\' ifadesi İngilizcede \'at school\' şeklinde söylenir.'),
  C('cv110', 'present_continuous', 'Nereye gidiyorsun?', ['Where are you going', 'Where are you going to'], 'Şimdiki zaman sorusunda soru kelimesinden sonra \'am/is/are + özne + fiil-ing\' gelir. \'you\' ile \'are\' kullanılır: \'Where are you going?\'.'),
  C('cv111', 'present_continuous', 'Otobüsü bekliyoruz.', ['We are waiting for the bus', 'We\'re waiting for the bus'], 'Şu an yapılan eylem için \'we are + fiil-ing\' kullanılır. \'wait\' fiili bir şeyi beklerken \'for\' ile birlikte kullanılır: \'wait for\'.'),
  C('cv112', 'comparatives', 'İngilizce matematikten daha kolay.', ['English is easier than maths', 'English is easier than math', 'English is easier than mathematics'], '\'easy\' sıfatının karşılaştırma hali \'easier\' olur ve ardından \'than\' gelir. İngilizcede \'matematik\' için \'maths\' veya \'math\' kullanılır.'),
  C('cv113', 'comparatives', 'Şubat yılın en kısa ayı.', ['February is the shortest month of the year', 'February is the shortest month in the year'], 'Kısa sıfatların en üstünlük hali \'the + sıfat-est\' ile yapılır: \'the shortest\'. \'yılın\' anlamı için genellikle \'of the year\' kullanılır.'),
  C('cv114', 'countable', 'Günde ne kadar su içiyorsun?', ['How much water do you drink a day', 'How much water do you drink every day', 'How much water do you drink per day', 'How much water do you drink each day', 'How much water do you drink in a day', 'How much water do you drink daily', 'How much water do you drink in one day'], '\'water\' sayılamayan bir isim olduğu için miktar sorarken \'How many\' değil \'How much\' kullanılır. \'günde\' ifadesi için \'a day\' veya \'every day\' denir.'),
  C('cv115', 'countable', 'Masada biraz ekmek var.', ['There is some bread on the table', 'There\'s some bread on the table', 'There is a little bread on the table', 'There\'s a little bread on the table', 'There is a bit of bread on the table'], '\'bread\' sayılamayan bir isimdir, bu yüzden tekil olarak \'There is\' ile kullanılır. Olumlu cümlede \'biraz\' için \'some\' veya \'a little\' kullanılır.'),
  C('cv116', 'future', 'Kapıyı ben açacağım.', ['I\'ll open the door', 'I will open the door', 'I\'ll answer the door', 'I will answer the door', 'I\'ll get the door', 'I will get the door'], 'O an verilen karar ve gönüllü olma durumlarında \'will\' (\'ll) + yalın fiil kullanılır. Konuşmada genellikle kısaltmalı \'I\'ll\' tercih edilir.'),
  C('cv117', 'future', 'Bu hafta sonu odamı boyayacağım. (planlandı)', ['I\'m going to paint my room this weekend', 'I am going to paint my room this weekend', 'This weekend I\'m going to paint my room', 'This weekend I am going to paint my room'], 'Önceden planlanmış işler için \'be going to + yalın fiil\' kullanılır. \'I\' öznesiyle \'I\'m going to\' (I am going to) olur.'),
  C('cv118', 'modals', 'Araba kullanamıyorum.', ['I can\'t drive', 'I cannot drive', 'I can\'t drive a car', 'I cannot drive a car', 'I am not able to drive', 'I don\'t know how to drive', 'I am not able to drive a car', 'I don\'t know how to drive a car', 'I am unable to drive'], 'Yetenek veya yapamama durumlarında \'can\'t\' (cannot) + yalın fiil kullanılır. İngilizcede \'drive\' tek başına araba kullanmak anlamına gelir.'),
  C('cv119', 'modals', 'Bu akşam ders çalışmak zorundayım.', ['I have to study tonight', 'I have to study this evening', 'I must study tonight', 'I must study this evening', 'I\'ve got to study tonight', 'I\'ve got to study this evening', 'I need to study tonight', 'I need to study this evening'], 'Zorunluluk anlatırken \'have to\' + yalın fiil kullanılır (\'must\' da doğrudur). \'bu akşam\' için \'tonight\' veya \'this evening\' denir.'),
  C('cv120', 'present_perfect', 'Hiç çadırda uyudun mu?', ['Have you ever slept in a tent', 'Have you ever slept inside a tent'], 'Hayat deneyimi sorarken Present Perfect ve \'ever\' (hiç) kullanılır. \'Sleep\' fiilinin üçüncü hâli \'slept\' olur.'),
  C('cv121', 'present_perfect', 'İki gündür hastayım.', ['I have been sick for two days', 'I\'ve been sick for two days', 'I have been ill for two days', 'I\'ve been ill for two days', 'I have been sick for 2 days', 'I\'ve been sick for 2 days', 'I have been ill for 2 days', 'I\'ve been ill for 2 days'], 'Geçmişte başlayıp şimdi de süren durumlar için Present Perfect (have/has been) kullanılır. Süre belirtirken \'for\' (for two days) eklenir.'),
  C('cv122', 'past_continuous', 'Dün öğleden sonra yağmur yağıyordu.', ['It was raining yesterday afternoon', 'Yesterday afternoon, it was raining', 'Yesterday afternoon it was raining'], 'Geçmişte belli bir zaman diliminde süren hava olaylarını anlatmak için Past Continuous (was + -ing) kullanılır.'),
  C('cv123', 'past_continuous', 'Otobüsü beklerken müzik dinliyordum.', ['I was listening to music while I was waiting for the bus', 'I was listening to music while waiting for the bus', 'While I was waiting for the bus, I was listening to music', 'While I was waiting for the bus I was listening to music', 'While waiting for the bus, I was listening to music', 'While waiting for the bus I was listening to music'], 'Geçmişte aynı anda devam eden iki eylemi anlatırken her ikisinde de Past Continuous (was/were + -ing) ve bağlaç olarak \'while\' kullanılır.'),
  C('cv124', 'conditionals', 'Beni davet edersen partiye geleceğim.', ['If you invite me, I will come to the party', 'If you invite me, I\'ll come to the party', 'If you invite me I will come to the party', 'If you invite me I\'ll come to the party', 'I will come to the party if you invite me', 'I\'ll come to the party if you invite me'], 'Gerçekleşmesi mümkün durumlar için 1. tip If cümlesi kullanılır: \'If\' kısmında geniş zaman (invite), ana cümlede \'will + fiil\' (will come) yer alır.'),
  C('cv125', 'conditionals', 'Daha uzun olsaydım basketbol oynardım.', ['If I were taller, I would play basketball', 'If I were taller, I\'d play basketball', 'If I was taller, I would play basketball', 'If I was taller, I\'d play basketball', 'If I were taller I would play basketball', 'If I were taller I\'d play basketball', 'If I was taller I would play basketball', 'If I was taller I\'d play basketball', 'I would play basketball if I were taller', 'I\'d play basketball if I were taller', 'I would play basketball if I was taller', 'I\'d play basketball if I was taller'], 'Şu an gerçek olmayan hayali bir durum için 2. tip If cümlesi kullanılır: \'If\' tarafında Past Simple (were/was), ana cümlede \'would + fiil\' (would play) gelir.'),
  C('cv126', 'passive', 'Eski evimiz geçen yıl satıldı.', ['Our old house was sold last year', 'Last year, our old house was sold', 'Last year our old house was sold'], 'Geçmiş zamanda edilgen yapı \'was/were + V3\' ile kurulur. \'Our old house\' tekil olduğu için \'was sold\' (satıldı) kullanılır.'),
  C('cv127', 'gerund_inf', 'Şarkı söylemekte çok iyiyim.', ['I am very good at singing', 'I\'m very good at singing', 'I am really good at singing', 'I\'m really good at singing'], '\'Good at\' bir edat (at) ile bittiği için ardından gelen fiil \'-ing\' alır (good at singing).'),
  C('cv128', 'gerund_inf', 'Önümüzdeki yaz İspanya\'ya gitmeyi planlıyoruz.', ['We are planning to go to Spain next summer', 'We\'re planning to go to Spain next summer', 'We plan to go to Spain next summer', 'Next summer, we are planning to go to Spain', 'Next summer, we\'re planning to go to Spain', 'Next summer we are planning to go to Spain', 'Next summer we\'re planning to go to Spain', 'Next summer, we plan to go to Spain', 'Next summer we plan to go to Spain', 'We are planning on going to Spain next summer'], '\'Plan\' (planlamak) fiilinden sonra gelen fiil her zaman \'to + fiil\' (to go) şeklinde kullanılır.'),
  C('cv129', 'relative', 'Dün aldığım telefon çok pahalıydı.', ['The phone that I bought yesterday was very expensive', 'The phone I bought yesterday was very expensive', 'The phone which I bought yesterday was very expensive', 'The phone that I bought yesterday was really expensive', 'The phone I bought yesterday was really expensive', 'The phone which I bought yesterday was really expensive', 'The phone I got yesterday was very expensive', 'The phone that I got yesterday was very expensive'], 'Nesneleri tanımlarken \'which\' veya \'that\' kullanılır. Nesne konumundaki bu bağlaç günlük İngilizcede atılabilir.'),
  C('cv130', 'relative', 'Burası annemin çalıştığı hastane.', ['This is the hospital where my mother works', 'This is the hospital where my mom works', 'This is the hospital where my mum works', 'This is the hospital that my mother works at', 'This is the hospital that my mom works at', 'This is the hospital that my mum works at', 'This is the hospital my mother works at', 'This is the hospital my mom works at', 'This is the hospital my mum works at', 'This is the hospital that my mother works in', 'This is the hospital that my mom works in', 'This is the hospital that my mum works in', 'This is the hospital my mother works in', 'This is the hospital my mom works in', 'This is the hospital my mum works in', 'This is the hospital in which my mother works'], 'Bir yerden bahsederken ve o yerde ne yapıldığını anlatırken \'where\' kullanılır: \'the hospital where my mother works\'.'),
  C('cv131', 'conditionals_ileri', 'Seda beni dün davet etseydi konsere giderdim.', ['If Seda had invited me yesterday, I would have gone to the concert', 'If Seda had invited me yesterday, I\'d have gone to the concert', 'If Seda had invited me yesterday, I would\'ve gone to the concert', 'I would have gone to the concert if Seda had invited me yesterday', 'I\'d have gone to the concert if Seda had invited me yesterday', 'I would\'ve gone to the concert if Seda had invited me yesterday'], 'Geçmişe yönelik hayali bir durum olduğu için 3. tip if yapısı kullanılır: \'If + had V3, would have V3\'.'),
  C('cv132', 'conditionals_ileri', 'Geçen yaz yeni bir bilgisayar almasaydım şimdi daha fazla param olurdu.', ['If I hadn\'t bought a new computer last summer, I would have more money now', 'If I had not bought a new computer last summer, I would have more money now', 'If I hadn\'t bought a new computer last summer, I\'d have more money now', 'If I had not bought a new computer last summer, I\'d have more money now', 'I would have more money now if I hadn\'t bought a new computer last summer', 'I would have more money now if I had not bought a new computer last summer', 'I\'d have more money now if I hadn\'t bought a new computer last summer', 'I\'d have more money now if I had not bought a new computer last summer'], 'Koşul geçmişte (\'hadn\'t bought\'), sonuç ise şimdide (\'would have ... now\') olduğu için karışık if cümlesi kurulur.'),
  C('cv133', 'reported', 'Ceren bana pikniğe gelemeyeceğini söyledi.', ['Ceren told me that she couldn\'t come to the picnic', 'Ceren told me she couldn\'t come to the picnic', 'Ceren told me that she could not come to the picnic', 'Ceren told me she could not come to the picnic', 'Ceren told me that she wouldn\'t be able to come to the picnic', 'Ceren told me she wouldn\'t be able to come to the picnic', 'Ceren told me that she would not be able to come to the picnic', 'Ceren told me she would not be able to come to the picnic', 'Ceren said to me that she couldn\'t come to the picnic', 'Ceren said to me she couldn\'t come to the picnic'], 'Kişi belirtildiği için \'told me\' kullanılır. Dolaylı anlatımda \'can\'t\' geçmişe kayarak \'couldn\'t\' olur.'),
  C('cv134', 'reported', 'Berna bana yeni işimi sevip sevmediğimi sordu.', ['Berna asked me if I liked my new job', 'Berna asked me whether I liked my new job', 'Berna asked me if I enjoyed my new job', 'Berna asked me whether I enjoyed my new job', 'Berna asked me if I liked my new job or not', 'Berna asked me whether I liked my new job or not', 'Berna asked me whether or not I liked my new job'], 'Evet/hayır sorularını aktarırken \'asked me if/whether\' yapısı kullanılır ve fiil geçmiş zamana (\'liked\') kayar.'),
  C('cv135', 'modals_past', 'Mina dün gece çok iyi uyumuş olmalı.', ['Mina must have slept very well last night', 'Mina must\'ve slept very well last night', 'Mina must have slept really well last night', 'Mina must\'ve slept really well last night'], 'Geçmişle ilgili güçlü tahmin yaparken \'must have + V3\' kullanılır. \'Sleep\' fiilinin 3. hâli \'slept\' olur.'),
  C('cv136', 'used_to', 'Emre eskiden her hafta sonu gitar çalardı.', ['Emre used to play the guitar every weekend', 'Emre used to play guitar every weekend', 'Every weekend Emre used to play the guitar', 'Every weekend Emre used to play guitar'], 'Eskiden yapılan ama artık bırakılmış alışkanlıklar için \'used to + fiil\' yapısı kullanılır.'),
  C('cv137', 'linking', 'Saat geç olmasına rağmen müze hâlâ açıktı.', ['Although it was late, the museum was still open', 'Even though it was late, the museum was still open', 'Though it was late, the museum was still open', 'The museum was still open although it was late', 'The museum was still open even though it was late', 'The museum was still open though it was late', 'Despite the late hour, the museum was still open', 'Despite it being late, the museum was still open', 'The museum was still open despite the late hour'], '\'Although\' ve \'even though\' bağlaçlarından sonra özne ve fiil içeren tam bir cümle (\'it was late\') gelir.'),
  C('cv138', 'phrasal', 'Ebru geçen yıl fast food yemeyi bıraktı.', ['Ebru gave up eating fast food last year', 'Ebru stopped eating fast food last year', 'Ebru quit eating fast food last year', 'Last year Ebru gave up eating fast food', 'Last year Ebru stopped eating fast food', 'Last year Ebru quit eating fast food', 'Ebru gave up fast food last year', 'Ebru quit fast food last year'], '\'Give up\' bir alışkanlığı bırakmak demektir ve ardından gelen fiil \'-ing\' takısı alır (\'eating\').'),
  C('cv139', 'phrasal', 'Bu paketi kimin gönderdiğini öğrenmek istiyorum.', ['I want to find out who sent this package', 'I want to find out who sent this parcel', 'I\'d like to find out who sent this package', 'I would like to find out who sent this package', 'I\'d like to find out who sent this parcel', 'I would like to find out who sent this parcel', 'I want to learn who sent this package', 'I want to learn who sent this parcel', 'I want to know who sent this package', 'I want to know who sent this parcel'], 'Bir bilgiyi araştırıp öğrenmek için \'find out\' kullanılır. \'Who sent\' kısmı soru değil düz cümle sırasındadır.'),
  C('cv140', 'causative', 'Derya geçen hafta bütün halıları yıkattı.', ['Derya had all the carpets washed last week', 'Derya got all the carpets washed last week', 'Derya had all the carpets cleaned last week', 'Derya got all the carpets cleaned last week', 'Derya had all the rugs washed last week', 'Derya got all the rugs washed last week', 'Derya had all the rugs cleaned last week', 'Derya got all the rugs cleaned last week', 'Last week Derya had all the carpets washed', 'Last week Derya got all the carpets washed', 'Last week Derya had all the carpets cleaned', 'Last week Derya got all the carpets cleaned'], 'Bir işi başkasına yaptırdığımızı geçmiş zamanda anlatmak için \'had / got + nesne + V3\' yapısı kullanılır.'),
  C('cv141', 'wish', 'Keşke dün senin tavsiyeni dinleseydim.', ['I wish I had listened to your advice yesterday', 'I wish I\'d listened to your advice yesterday', 'If only I had listened to your advice yesterday', 'If only I\'d listened to your advice yesterday', 'I wish I had taken your advice yesterday', 'I wish I\'d taken your advice yesterday', 'If only I had taken your advice yesterday', 'If only I\'d taken your advice yesterday', 'I wish I had followed your advice yesterday', 'I wish I\'d followed your advice yesterday', 'If only I had followed your advice yesterday', 'If only I\'d followed your advice yesterday'], 'Geçmişe dair pişmanlık bildirirken \'I wish / If only + had + V3\' yapısı kullanılır.'),
];

// İngiliz ve Amerikan yazımı aynı kelimedir: ikisi de kabul edilir (realise = realize, colour = color).
// Yalnız listedeki kelimeler eşlenir; "advise", "exercise" gibi tek yazımı olanlara dokunulmaz.
const YAZIM = [
  [/\b(real|organ|recogn|apolog|memor|special|critic|summar|emphas|priorit|modern|final|minim|maxim|util|general|civil|revital|conceptual|scrutin|jeopard|energ|fossil|author|visual|harmon|stabil|standard|optim|categor|character|symbol|sympath|mobil|local|social|normal|popular|central|neutral|industrial|commercial|legal|global)is(e|es|ed|er|ers|ing|ation|ations)\b/g, '$1iz$2'],
  [/\b(anal|paral)ys(e|es|ed|ing)\b/g, '$1yz$2'],
  [/\b(col|fav|flav|neighb|harb|behavi|hon|lab|hum|rum|tum|vap|od|arm|endeav|rig|vig|sav|splend)our/g, '$1or'],
  [/\b(cent|theat|lit|kilomet|centimet|millimet|met|fib|calib)re(s?)\b/g, '$1er$2'],
  [/\b(travel|cancel|model|label|fuel|signal|counsel|marvel)l(ed|ing|er|ers)\b/g, '$1$2'],
  [/\b(defen|offen|preten|licen)ce(s?)\b/g, '$1se$2'],
  [/\bpractis(e|es|ed|ing)\b/g, 'practic$1'],
  [/\b(catalog|dialog|analog)ue(s?)\b/g, '$1$2'],
  [/\b(fulfil|enrol|instil|distil)l(s|ment|ments)?\b/g, '$1$2'],
  [/\b(instal|skil)l(ment|ments|ful|fully)\b/g, '$1$2'],
  [/\bsceptic/g, 'skeptic'], [/\btyre(s?)\b/g, 'tire$1'], [/\baluminium\b/g, 'aluminum'], [/\bcheque(s?)\b/g, 'check$1'],
  [/\bgrey/g, 'gray'], [/\bjewellery\b/g, 'jewelry'], [/\bprogramme(s?)\b/g, 'program$1'],
  [/\b(learn|dream|burn)t\b/g, '$1ed'],
];
const yazimBirle = s => YAZIM.reduce((x, [r, y]) => x.replace(r, y), s);

// Yazmalı cevap: harf büyüklüğü, kesme işareti, sondaki noktalama ve İngiliz/Amerikan yazımı fark etmez
export const yazNormal = s => yazimBirle(String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.!?]+$/, '').replace(/\s+/g, ' ').trim());

// Kısaltmaları açar, noktalamayı siler: "Don't worry, I'll" → "do not worry i will"
const KISALTMA = [
  [/\bcan't\b/g, 'cannot'], [/\bcan not\b/g, 'cannot'], [/\bwon't\b/g, 'will not'], [/\bshan't\b/g, 'shall not'],
  [/\b(\w+)n't\b/g, '$1 not'], [/\bi'm\b/g, 'i am'], [/'re\b/g, ' are'], [/'ve\b/g, ' have'], [/'ll\b/g, ' will'],
];
const IS_HAS = /\b(it|he|she|that|there|what|where|who)'s\b/;
function temelNormal(s) {
  let x = String(s).toLowerCase().replace(/[’‘`´]/g, "'");
  for (const [r, y] of KISALTMA) x = x.replace(r, y);
  return yazimBirle(x.replace(/\bmum\b|\bmom\b/g, 'mother').replace(/[.,!?;:"]/g, ' ').replace(/\s+/g, ' ').trim());
}
// 'd hem would hem had, 's hem is hem has olabilir: bütün okunuşları üretir
function okunuslar(s) {
  let liste = [temelNormal(s)];
  for (const [r, acilim] of [[/'d\b/, [' would', ' had']], [IS_HAS, ['$1 is', '$1 has']]]) {
    // En çok 4 kısaltma açılır (16 okunuş), uzun metinde liste büyümesin
    for (let n = 0; n < 4 && liste.some(x => r.test(x)); n++) {
      liste = liste.flatMap(x => (r.test(x) ? acilim.map(a => x.replace(r, a)) : [x]));
    }
  }
  return liste;
}
// Tek metin gereken yerler (yazım hatası ölçümü, dikte) için ilk okunuş: 'd → would, 's → is
export const ceviriNormal = s => okunuslar(s)[0];
// İki cümle aynı mı: "I'd seen it" = "I had seen it", "He's gone" = "He has gone"
export function ceviriEsit(a, b) {
  const x = okunuslar(a);
  return okunuslar(b).some(y => x.includes(y));
}

// ---------- yazım hatası toleransı ----------
// Harf farkı sayısı (Damerau-Levenshtein: yan yana iki harfin yer değişmesi 1 fark sayılır)
function harfFarki(a, b) {
  const m = a.length, n = b.length;
  const d = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) d[i][0] = i;
  for (let j = 0; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const mly = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + mly);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[m][n];
}
// Küçük yazım hatasına tolerans: kelimede 4+ harfte 1, 8+ harfte 2; cümlede (kelime sayısı aynıysa) 12+ harfte 1, 30+ harfte 2
export function yakinCevap(verilen, kabuller, normalize, cumle) {
  const v = normalize(verilen);
  for (const k of kabuller) {
    const n = normalize(k);
    const tol = cumle ? (n.length >= 30 ? 2 : n.length >= 12 ? 1 : 0) : (n.length >= 8 ? 2 : n.length >= 4 ? 1 : 0);
    if (cumle && v.split(' ').length !== n.split(' ').length) continue; // eksik/fazla kelime yazım hatası değildir
    if (tol && harfFarki(v, n) <= tol) return k;
  }
  return null;
}

// Kelime tekrarı: İngiliz/Amerikan yazımı aynı sayılır, küçük yazım hatası geçer ama başka bir kelime geçmez
export function kelimeSonucu(verilen, kabuller, bilinen) {
  const v = yazNormal(verilen);
  if (kabuller.some(k => yazNormal(k) === v)) return { dogru: true, yakin: false };
  const yakin = !!yazimHatasi(verilen, kabuller, yazNormal, false, bilinen);
  return { dogru: yakin, yakin };
}

// Kabul listesinde olmayan cevap cümleye benziyor mu? Benziyorsa kişiye "seninki de doğru mu?" diye sorulur,
// benzemiyorsa ("a", "xx", alakasız cümle) sormadan yanlış sayılır. Eşik bilerek gevşek: en az bir kabul
// cevabının yarısı kadar (en az 2) kelime yazılmış ve o cevabın kelimelerinin üçte biri cevapta geçiyor olmalı.
export function cumleyeBenziyor(verilen, kabuller) {
  const kelimeler = s => ceviriNormal(s).split(' ').filter(w => /[a-z]/.test(w));
  const v = kelimeler(verilen);
  return kabuller.some(k => {
    const n = kelimeler(k);
    if (v.length < Math.max(2, Math.ceil(n.length / 2))) return false;
    const kalan = [...v]; // her yazılan kelime bir kez eşleşir
    const ortak = n.filter(w => {
      // 4+ harfli kelimede tek harflik yazım hatası da ortak sayılır
      const i = kalan.findIndex(x => x === w || (w.length >= 4 && harfFarki(x, w) <= 1));
      if (i >= 0) kalan.splice(i, 1);
      return i >= 0;
    }).length;
    return ortak >= Math.ceil(n.length / 3);
  });
}

const OLUMSUZ_EK = ['ir', 'un', 'in', 'im', 'il', 'dis', 'non', 'mis'];
function olumsuzEkFarki(a, b) {
  if (a === b) return false;
  const [kisa, uzun] = a.length < b.length ? [a, b] : [b, a];
  return kisa.length > 0 && OLUMSUZ_EK.some(ek => uzun === ek + kisa || uzun === ek + '-' + kisa);
}

// Sorular ve kelime destelerinden bilinen İngilizce kelimeler kümesini kurar.
export function bilinenKur(sorular = [], desteler = []) {
  const kume = new Set();
  const tr = /[çğıöşüİÇĞÖŞÜ]/;
  const ekle = (m, trAtla) => {
    if (!m || (trAtla && tr.test(m))) return;
    for (const w of ceviriNormal(m).split(' ')) if (w && !tr.test(w)) kume.add(w);
  };
  for (const q of sorular) {
    const liste = q.t === 'mc' ? q.c : q.a;
    if (Array.isArray(liste)) for (const c of liste) ekle(c, true);
  }
  for (const d of desteler) {
    if (!Array.isArray(d.kelimeler)) continue;
    for (const [en, , ornek] of d.kelimeler) { ekle(en, false); ekle(ornek, false); }
  }
  return kume;
}

// Çeviri veya kelime tekrarında küçük yazım hatasını kabul eder, ama bilinen başka bir kelimeyi
// ("rain" ↔ "rains", "seek" ↔ "week") ya da baştaki olumsuzluk eki farkını ("reversible" ↔ "irreversible") reddeder.
export function yazimHatasi(verilen, kabuller, normalize, cumle, bilinen) {
  const v = normalize(verilen);
  if (!v) return null;
  // Kesin gramer hatası yazım hatası sayılmaz ("I writed" → "I write" 1 harf)
  if (cumle && kesinGramerHatasi(verilen, kabuller)) return null;
  const vk = v.split(' ');
  const biliniyor = w => !!bilinen && (bilinen.has(w) || bilinen.has(ceviriNormal(w)));
  for (const k of kabuller) {
    const n = normalize(k);
    if (v === n || !yakinCevap(verilen, [k], normalize, cumle)) continue;
    const nk = n.split(' ');
    if (vk.length === nk.length) {
      if (vk.every((w, i) => w === nk[i] || (!olumsuzEkFarki(w, nk[i]) && !biliniyor(w)))) return k;
    } else if (!olumsuzEkFarki(v, n) && !biliniyor(v) && !(bilinen && vk.every(biliniyor))) {
      return k;
    }
  }
  return null;
}

// ---------- kesin gramer hatası (Akif, 2026-12-30) ----------
// Özne-fiil uyumu, a/an ve aşağıdaki kalıplar: bu hatalarda "Benimki de doğruydu" sorulmadan yanlış sayılır. Yalnız emin olunan
// durum true döner: fiil çifti kabul cevaplarından doğrulanır, özne cümlenin (ya da because/when'li parçanın) başında olmalı
// ("Does he go", "He can go", "made her cry", "that Emre submit" dışarıda kalır). Emin değilse kişiye sorulur.
const TEKIL_OZNE = new Set(['he', 'she', 'it']);
const COGUL_OZNE = new Set(['we', 'you', 'they']);
const KISI_TEKIL = new Set('brother sister mother father mum mom friend teacher boss manager dog cat son daughter wife husband aunt uncle grandmother grandfather neighbour neighbor doctor man woman boy girl baby'.split(' '));
const KISI_COGUL = new Set('brothers sisters parents friends teachers bosses managers dogs cats sons daughters children people men women boys girls grandparents neighbours neighbors'.split(' '));
const BELIRTEC = new Set('a an the my your his her our their this that these those'.split(' '));
const SIKLIK = new Set('always usually often sometimes never also still really'.split(' '));
const BAGLAC = new Set(['because', 'but', 'when', 'while', 'if']);
const SORU_SOZU = new Set(['what', 'where', 'when', 'why', 'how', 'who']);
const YARDIMCI = new Set(['do', 'does', 'is', 'are', 'am', 'has', 'have']);
const OZNE_OLMAZ = new Set('the a an my your his her our their this that these those i you we they he she it there here what who where when why how if but because while everyone'.split(' '));

// Aynı fiilin iki çekimi mi (go/goes, study/studies, is/are, have/has, was/were)
function cekimCifti(a, b) {
  if (a === b) return false;
  const grup = [['am', 'is', 'are'], ['was', 'were'], ['have', 'has']];
  if (grup.some(g => g.includes(a))) return grup.some(g => g.includes(a) && g.includes(b));
  const ucuncu = (y, u) => u === y + 's' || u === y + 'es' || (/[^aeiou]y$/.test(y) && u === y.slice(0, -1) + 'ies');
  return ucuncu(a, b) || ucuncu(b, a);
}
// Fiil bu özneye uymuyor mu? tekil: he/she/it ya da tekil ad; yoksa I, we/you/they ya da çoğul ad
function uymaz(ozne, tekil, fiil) {
  if (fiil === 'was') return !tekil && ozne !== 'i';
  if (fiil === 'were') return false; // "I wish he were" doğru olabilir
  if (fiil === 'am') return ozne !== 'i';
  if (fiil === 'is' || fiil === 'has' || fiil === 'does') return !tekil;
  if (fiil === 'are') return tekil || ozne === 'i';
  if (fiil === 'have' || fiil === 'do') return tekil;
  // Öteki fiiller: çifti doğrulandığı için "-s" ile bitip bitmediği yeter ("goes"/"go", "misses"/"miss")
  const ucuncu = /(?:[^s]s|sses)$/.test(fiil);
  return ucuncu ? !tekil : tekil;
}
// Cümledeki özne + fiil çiftleri: [{ ozne, tekil, fiil }]; ozne karşılaştırma anahtarıdır ("my sister")
function ozneFiil(k, adlar) {
  const sonuc = [];
  for (let i = 0; i < k.length; i++) {
    if (i > 0 && !BAGLAC.has(k[i - 1])) continue;
    let j = i, ozne = k[i], tekil = null;
    if (TEKIL_OZNE.has(ozne)) { tekil = true; j++; }
    else if (COGUL_OZNE.has(ozne) || ozne === 'i') { tekil = false; j++; }
    else if (BELIRTEC.has(ozne) && (KISI_TEKIL.has(k[i + 1]) || KISI_COGUL.has(k[i + 1]))) { tekil = KISI_TEKIL.has(k[i + 1]); ozne += ' ' + k[i + 1]; j += 2; }
    else if (adlar.has(ozne)) { tekil = true; j++; }
    if (tekil === null) continue;
    while (SIKLIK.has(k[j])) j++;
    if (k[j]) sonuc.push({ ozne, tekil, fiil: k[j] });
  }
  // Soru: "Do he …", "Where is you …"
  const y = SORU_SOZU.has(k[0]) ? 1 : 0, ozne = k[y + 1];
  if (YARDIMCI.has(k[y]) && (TEKIL_OZNE.has(ozne) || COGUL_OZNE.has(ozne))) sonuc.push({ ozne: '?' + ozne, tekil: TEKIL_OZNE.has(ozne), fiil: k[y] });
  return sonuc;
}

// ---------- kesin kalıp hataları (Akif, 2026-12-31) ----------
// did + geçmiş hâl, uydurma düzenli geçmiş, modal + to, more/most + kısa sıfat, there is + çoğul.
// Her kural bilerek dar: doğru cümlede de görülebilecek biçim kişiye sorulur. Zaman uyumu ve soru sırası burada yok.
const kelimeKumesi = s => new Set(s.split(' '));
const ZAMIR = kelimeKumesi('i you he she it we they');
const ARA_SOZ = kelimeKumesi('not even really ever actually also never always still just only probably');
// Düzensiz geçmiş hâller. Yalın fiil de olabilenler (saw, found, felt, fell) BELIRSIZ_GECMIS'te.
const GECMIS = kelimeKumesi('went ate came took gave made got bought brought thought taught caught knew wrote drove rode spoke broke woke chose stole drank swam sang ran began stood understood met left lost paid said told sold sent spent slept kept meant heard held built lent won wore threw grew drew blew flew forgot hid shook became had did was were swore tore froze sank rang hung dug stuck struck fought sought led fed fled slid spun swept wept dealt shot');
const BELIRSIZ_GECMIS = { saw: 'see', found: 'find', felt: 'feel', fell: 'fall' }; // yalnız kabul cevabında yalın hâli varsa
// Geçmiş hâli üçüncü hâlden ayrı olanlar: "Did the man arrested…" gibi bir ortaç olamaz
const YALNIZ_GECMIS = kelimeKumesi('went ate came took saw gave knew wrote drove rode spoke broke woke chose drank swam sang ran began forgot wore threw grew drew blew flew became was were did');
const DUZENLI = 'like love want need watch play call phone visit work study help listen open close start finish ask answer arrive stay live walk talk cook clean wash move try cry enjoy decide look learn wait travel rain snow dance smile laugh agree remember invite happen check paint repair fix rent borrow hate prefer miss pass fail believe change order push pull return save reach enter follow explain offer promise join jump climb carry marry'.split(' ');
const ed = y => (y.endsWith('e') ? y + 'd' : /[^aeiou]y$/.test(y) ? y.slice(0, -1) + 'ied' : y + 'ed');
const DUZENLI_GECMIS = new Set([...DUZENLI.map(ed), 'stopped', 'planned', 'dropped']);
const ED_YALIN = kelimeKumesi('need seed feed bleed breed speed succeed proceed exceed embed shred shed wed bed red'); // yalın hâli -ed ile biter
// Düzensiz fiile -ed: hiçbiri İngilizce kelime değil ("seed", "singed", "lied", "costed" gibi gerçek olanlar yok)
const UYDURMA = kelimeKumesi('goed wented eated ated buyed bringed thinked teached catched maked taked gived getted comed camed becomed drinked swimmed swimed runned beginned speaked breaked choosed stealed drived rided writed knowed growed throwed drawed blowed flyed flied forgetted forgived keeped sleeped sweeped weeped feeled finded selled sended spended telled sayed standed understanded holded builded meeted meaned losed hitted letted cutted shutted sitted winned weared sweared freezed rised shaked shooted sinked stinked swinged spinned splitted spreaded sticked striked digged dealed fighted feeded bleeded seeked slided hurted readed beated falled leaved lended bited');

const MODAL = kelimeKumesi('can cannot could should must may might will would shall');
const YALIN_FIIL = kelimeKumesi('be go come swim speak play read write see do get make take give buy eat drink sleep work study visit help call watch wake stay leave meet tell say ask drive run walk learn wear bring pay open close start finish stop use find know think send sit stand cook travel dance sing ride fly smoke have like love wait listen look try clean wash move live talk answer arrive enter join carry change check fix paint');
// "as much as I can to help", "all I could to…", "what you must to…" doğrudur
const GORELI = kelimeKumesi('as what all everything anything whatever best most than way much');

// Yalnız tek heceli, "-er/-est" alan sıfatlar (clever, simple, quiet, happy gibileri iki türlü de olur)
const KISA = 'tall big small old young fast slow cold hot cheap large long short high low weak strong deep wide thick thin nice new rich poor dark'.split(' ');
const cekimli = ek => KISA.map(a => (a === 'big' || a === 'hot' || a === 'thin' ? a + a.at(-1) : a.endsWith('e') ? a.slice(0, -1) : a) + ek);
const KISA_YALIN = new Set(KISA);
const KISA_ER = new Set([...cekimli('er'), 'easier', 'happier']);
const KISA_EST = new Set([...cekimli('est'), 'easiest', 'happiest']);
const BAG_FIIL = kelimeKumesi('am is are was were be been being get gets got getting become becomes became look looks looked feel feels felt seem seems seemed');
const DERECE = kelimeKumesi('much even far a bit little lot not so');
const THAN_SONRASI = kelimeKumesi('i you he she it we they me him her us them my your his our their the this that yesterday today before ever usual');
const TEKIL_AD = kelimeKumesi('boy girl man woman person student city town country building house mountain river car dog cat animal problem');

const SAYI = /^(two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|hundred|many|several|[2-9]|[1-9]\d+)$/;
// Tek miktar sayılan ölçüler ("There is five pounds in my pocket") ve -s ile biten tekiller
const COGUL_SAYILMAZ = kelimeKumesi('dollars pounds liras euros cents pence seconds minutes hours days weeks months years miles kilometres kilometers metres meters centimetres centimeters litres liters kilos grams tons degrees percent thirds quarters fifths tenths times news series species means physics maths gas lens always perhaps its this yes');
const cogulAd = w => /^(people|children|men|women|feet|teeth|mice)$/.test(w) || (/^[a-z]{2,}[^su'i]s$|^[a-z]+(ie|ue)s$/.test(w) && !COGUL_SAYILMAZ.has(w));

// Bir parçadaki (noktalama arası) hatalı kelime aralıkları: [başlangıç, bitiş]
function kalipHatalari(k, adlar, kabulde, kabulKelime) {
  const bulunan = [];
  const ekle = (i, j) => bulunan.push([i, j]);
  const atla = j => { while (ARA_SOZ.has(k[j])) j++; return j; };
  const geldiYer = w => GECMIS.has(w) || DUZENLI_GECMIS.has(w) || kabulKelime.has(BELIRSIZ_GECMIS[w])
    || (/ed$/.test(w || '') && !ED_YALIN.has(w) && [w.slice(0, -1), w.slice(0, -2), w.slice(0, -3) + 'y'].some(y => y.length > 2 && kabulKelime.has(y) && ed(y) === w));
  // Özne: zamir, ad ya da "my brother". [özneden sonraki yer, türü]
  const ozneSonu = j => (ZAMIR.has(k[j]) || adlar.has(k[j]) ? [j + 1, 'kesin']
    : BELIRTEC.has(k[j]) && (KISI_TEKIL.has(k[j + 1]) || KISI_COGUL.has(k[j + 1])) ? [j + 2, 'ad'] : null);

  for (let i = 0; i < k.length; i++) {
    const w = k[i];
    if (UYDURMA.has(w)) ekle(i, i);

    if (w === 'did') {
      // "did not went"
      if (k[i + 1] === 'not') { const j = atla(i + 2); if (geldiYer(k[j])) ekle(i, j); }
      // Soru: "Did you went", "Why did she left". Cümle içindeki "did" soru sayılmaz
      // ("What I did it changed", "The man who did it left"): başta, ya da baştaki soru sözünden hemen sonra olmalı
      const yer = k[i + 1] === 'not' ? i + 2 : i + 1;
      const soru = i === 0 || i === 1 && (/^(and|but|so|who|what|where|when|why|how)$/.test(k[0]))
        || i === 2 && /^how (long|many|much|often|far|old)$|^what (time|kind)$/.test(k[0] + ' ' + k[1]);
      // "What did it was his smile" (onu yapan şey) doğru olabilir
      const ozne = soru && !(/^(who|what)$/.test(k[0]) && k[yer] === 'it') && ozneSonu(yer);
      if (ozne) {
        const j = atla(ozne[0]);
        if (geldiYer(k[j]) && (ozne[1] === 'kesin' || YALNIZ_GECMIS.has(k[j]))) ekle(i, j);
      }
    }

    if (MODAL.has(w)) {
      const fiilli = t => k[t] === 'to' && (YALIN_FIIL.has(k[t + 1]) || kabulde([w, k[t + 1]]) || kabulde([w, 'not', k[t + 1]]));
      // "I should to go": özne parçanın başında ya da and/but/because/so'dan sonra
      let j = i - 1;
      while (j >= 0 && ARA_SOZ.has(k[j])) j--;
      const bas = [j, j - 1].find(b => b >= 0 && (b === 0 || /^(and|but|because|so|if)$/.test(k[b - 1])) && ozneSonu(b)?.[0] === j + 1);
      if (bas !== undefined && !k.slice(0, bas).some(x => GORELI.has(x)) && fiilli(atla(i + 1))) ekle(i, atla(i + 1) + 1);
      // Soru: "Can you to swim", "What can I to do"
      const soru = i === 0 || i === 1 && SORU_SOZU.has(k[0]) && k[0] !== 'who';
      const ozne = soru && ozneSonu(k[i + 1] === 'not' ? i + 2 : i + 1);
      if (ozne && fiilli(ozne[0])) ekle(i, ozne[0] + 1);
    }

    // "more tall", "more taller": yalnız sıfat fiilin ardındaysa ve arkasından ad gelmiyorsa ("more cold water" miktar)
    if (w === 'more' && (KISA_YALIN.has(k[i + 1]) || KISA_ER.has(k[i + 1]))) {
      let j = i - 1;
      while (j >= 0 && DERECE.has(k[j])) j--;
      if (BAG_FIIL.has(k[0]) && ozneSonu(1)?.[0] === j + 1) j = 0; // "Is he more tall than you"
      const son = k[i + 2];
      const bitti = son === undefined || /^(today|now|yesterday|here)$/.test(son)
        || son === 'than' && (THAN_SONRASI.has(k[i + 3]) || adlar.has(k[i + 3]));
      if (BAG_FIIL.has(k[j]) && k[j - 1] !== 'there' && k[j + 1] !== 'there' && bitti) ekle(i, i + 1);
    }
    // "the most biggest" her zaman yanlış; "the most big" yalnız miktar anlamı olamayacaksa ("the most old coins" doğru)
    if (w === 'most' && /^(the|my|your|his|her|our|their)$/.test(k[i - 1] || '')) {
      if (KISA_EST.has(k[i + 1])) ekle(i - 1, i + 1);
      else if (KISA_YALIN.has(k[i + 1]) && (TEKIL_AD.has(k[i + 2]) || BAG_FIIL.has(k[i - 2]) && /^(in|of|$)/.test(k[i + 2] || ''))) ekle(i - 1, i + 1);
    }

    // "There is five bananas". "There is a table and two chairs" sayıyla başlamadığı için dışarıda kalır
    if (w === 'there' && k[i + 1] === 'is') {
      const j = k[i + 2] === 'not' ? i + 3 : i + 2;
      if (SAYI.test(k[j] || '')) {
        for (let n = j + 1; n <= j + 3 && k[n] && !/^(and|or|of|in|on|a|an|the)$/.test(k[n]); n++) {
          if (COGUL_SAYILMAZ.has(k[n])) break;
          if (cogulAd(k[n])) { ekle(i, n); break; }
        }
      }
    }
  }
  return bulunan;
}

export function kesinGramerHatasi(verilen, kabuller) {
  const v = ceviriNormal(verilen).split(' ');
  const hepsi = kabuller.flatMap(k => okunuslar(k).map(x => x.split(' ')));
  // Kabul cevaplarından birinde aynı kelime dizisi varsa hata sayılmaz
  const kabulde = dizi => hepsi.some(k => k.some((_, i) => dizi.every((w, j) => k[i + j] === w)));
  const ikili = (a, b) => kabulde([a, b]);
  // a / an: kabul cevabı aynı kelimenin önünde öteki artikeli kullanıyor ("an historic" iki türlü de yazılır)
  for (let i = 0; i < v.length - 1; i++) {
    if ((v[i] === 'a' || v[i] === 'an') && !/^(histor|hotel)/.test(v[i + 1]) && !ikili(v[i], v[i + 1]) && ikili(v[i] === 'a' ? 'an' : 'a', v[i + 1])) return true;
  }
  // Özel adlar: kabul cevabının büyük harfle başlayan ilk kelimesi ("Defne plays")
  const adlar = new Set(kabuller.map(k => /^[A-Z][a-z]+(?= )/.exec(k)?.[0].toLowerCase()).filter(a => a && !OZNE_OLMAZ.has(a)));
  const kabulKelime = new Set(hepsi.flat());
  // Kalıplar noktalama arasında aranır ("Those who did not, left early")
  const kalip = String(verilen).split(/[.!?;,:]+(?=\s|$)/).some(parca => {
    const k = ceviriNormal(parca).split(' ');
    return kalipHatalari(k, adlar, kabulde, kabulKelime).some(([i, j]) => !kabulde(k.slice(i, j + 1)));
  });
  if (kalip) return true;
  const dogrular = hepsi.flatMap(k => ozneFiil(k, adlar));
  return ozneFiil(v, adlar).some(x => uymaz(x.ozne.replace('?', ''), x.tekil, x.fiil)
    && !dogrular.some(d => d.ozne === x.ozne && d.fiil === x.fiil)
    && dogrular.some(d => d.ozne === x.ozne && cekimCifti(x.fiil, d.fiil) && !uymaz(d.ozne.replace('?', ''), d.tekil, d.fiil)));
}
