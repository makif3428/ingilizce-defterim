// Türkçe → İngilizce çeviri soruları (A2 ve B1 konuları, konu başına 4).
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
  C('cv10', 'comparatives', 'Burası dünyanın en güzel şehri.', ['This is the most beautiful city in the world'], 'Uzun sıfat: the most beautiful; "dünyada" → in the world.'),
  C('cv11', 'comparatives', 'Bugün dünden daha soğuk.', ['Today is colder than yesterday', 'It is colder today than yesterday', 'It is colder today than it was yesterday'], 'cold → colder + than.'),
  C('cv12', 'comparatives', 'O benim kadar hızlı değil.', ['He is not as fast as me', 'She is not as fast as me', 'He is not as fast as I am', 'She is not as fast as I am', 'He is not so fast as me', 'She is not so fast as me'], 'Eşitlik: (not) as … as.'),
  // countable
  C('cv13', 'countable', 'Buzdolabında hiç süt yok.', ['There is not any milk in the fridge', 'There is no milk in the fridge', 'There is not any milk in the refrigerator', 'There is no milk in the refrigerator'], 'Sayılamaz + olumsuz: not any / no.'),
  C('cv14', 'countable', 'Kaç kardeşin var?', ['How many brothers and sisters do you have', 'How many siblings do you have', 'How many brothers and sisters have you got', 'How many siblings have you got'], 'Sayılabilir: How many.'),
  C('cv15', 'countable', 'Çok zamanımız yok.', ['We do not have much time', 'We have not got much time', 'We do not have a lot of time'], 'time sayılamaz: much.'),
  C('cv16', 'countable', 'Birkaç sorum var.', ['I have a few questions', 'I have got a few questions', 'I have some questions'], 'Sayılabilir: a few.'),
  // future
  C('cv17', 'future', 'Yarın seni arayacağım.', ['I will call you tomorrow', 'I will phone you tomorrow', 'Tomorrow I will call you', 'I am going to call you tomorrow'], 'will + yalın fiil (söz/karar).'),
  C('cv18', 'future', 'Gelecek yıl evleneceğiz. (planlandı)', ['We are going to get married next year', 'We are getting married next year', 'We will get married next year', 'Next year we are going to get married'], 'Plan: be going to (ya da şimdiki zaman).'),
  C('cv19', 'future', 'Bu akşam ne yapacaksın?', ['What are you going to do tonight', 'What are you doing tonight', 'What are you going to do this evening', 'What are you doing this evening', 'What will you do tonight', 'What will you do this evening'], 'Plan sorusu: What are you going to do…'),
  C('cv20', 'future', 'Merak etme, kimseye söylemeyeceğim.', ['Do not worry I will not tell anyone', 'Do not worry I will not tell anybody'], 'Söz: won\'t + yalın fiil.'),
  // modals
  C('cv21', 'modals', 'İngilizce konuşabiliyor musun?', ['Can you speak English'], 'Yetenek: Can you + yalın fiil.'),
  C('cv22', 'modals', 'Burada sigara içmemelisin. (yasak)', ['You must not smoke here', 'You cannot smoke here', 'You should not smoke here'], 'Yasak: mustn\'t / can\'t.'),
  C('cv23', 'modals', 'Yarın erken kalkmak zorunda değilim.', ['I do not have to get up early tomorrow', 'I do not have to wake up early tomorrow', 'Tomorrow I do not have to get up early'], 'Gerek yok: don\'t have to.'),
  C('cv24', 'modals', 'Doktora gitmelisin.', ['You should go to the doctor', 'You should see a doctor', 'You should go to a doctor', 'You should go to the doctor\'s'], 'Tavsiye: should.'),
  // present_perfect
  C('cv25', 'present_perfect', 'Hiç Paris\'e gittin mi?', ['Have you ever been to Paris'], 'Deneyim: Have you ever been to…'),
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
  C('cv37', 'passive', 'Bu köprü 1973\'te yapıldı.', ['This bridge was built in 1973'], 'Edilgen geçmiş: was built.'),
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
];

// Kısaltmaları açar, noktalamayı siler: "Don't worry, I'll" → "do not worry i will"
const KISALTMA = [
  [/\bcan't\b/g, 'cannot'], [/\bcan not\b/g, 'cannot'], [/\bwon't\b/g, 'will not'], [/\bshan't\b/g, 'shall not'],
  [/\b(\w+)n't\b/g, '$1 not'], [/\bi'm\b/g, 'i am'], [/'re\b/g, ' are'], [/'ve\b/g, ' have'], [/'ll\b/g, ' will'], [/'d\b/g, ' would'],
  [/\b(it|he|she|that|there|what|where|who)'s\b/g, '$1 is'],
];
export function ceviriNormal(s) {
  let x = String(s).toLowerCase().replace(/[’‘`´]/g, "'");
  for (const [r, y] of KISALTMA) x = x.replace(r, y);
  return x.replace(/\bmum\b|\bmom\b/g, 'mother').replace(/[.,!?;:"]/g, ' ').replace(/\s+/g, ' ').trim();
}
