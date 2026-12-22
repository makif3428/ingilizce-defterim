// Sesli dinleme soruları (#64): A1 ve A2 görev testlerinde görev başına 3 soru. Gemini yazdı, Claude denetledi.
// `ses` yalnız seslendirilir, yazısı cevaptan sonra görünür. Sesi: ing-sesler kovasında <sha256(küçük harf ses)>.mp3
// (metin değişirse ses yeniden üretilir). Bu sorular günlük havuza ve tekrar kutusuna girmez.
// S: doğru şıkkı seç (a doğru şık sırası, 0'dan). Y: duyduğunu yaz (ses metninin kendisi + öteki kabul edilen yazılışlar).
const S = (id, gorev, ses, s, c, a, ac) => ({ id, gorev, t: 'mc', ses, s, c, a, ac });
const Y = (id, gorev, ses, baska, ac) => ({ id, gorev, t: 'yaz', ses, s: 'Duyduğun cümleyi yaz.', a: [ses, ...baska], ac });

export const DINLEME_SORULARI = [
  // be_olumlu
  S('din_be_olumlu_1', 'be_olumlu', 'They are ready for the trip.', 'Gezi için hazır olan kim?', ['Sadece konuşan', 'Konuşanın kardeşi', 'Bahsedilen kişiler'], 2, '\'They are\' yapısı çoğul özne için kullanılır ve birden fazla kişiyi anlatır.'),
  S('din_be_olumlu_2', 'be_olumlu', 'He is very busy at work.', 'İşte çok meşgul olan kim?', ['Bir erkek', 'Konuşan kişi', 'Bir kadın'], 0, '\'He is\' ifadesi tekil erkek özneyle \'be\' fiilinin olumlu kullanımını gösterir.'),
  Y('din_be_olumlu_3', 'be_olumlu', 'We are very happy today.', ['We\'re very happy today'], 'Çoğul \'we\' öznesiyle \'be\' fiili \'are\' olarak kullanılır.'),
  // be_olumsuz_soru
  S('din_be_olumsuz_soru_1', 'be_olumsuz_soru', 'The museum isn\'t open today.', 'Müze bugün ne durumda?', ['Bugün açık', 'Bugün kapalı', 'Bugün kalabalık'], 1, '\'isn\'t\' yapısı \'be\' fiilinin olumsuzudur ve müzenin açık olmadığını bildirir.'),
  S('din_be_olumsuz_soru_2', 'be_olumsuz_soru', 'Is your office near the park?', 'Konuşan kişi ofisle ilgili ne yapıyor?', ['Parkın yanında olduğunu söylüyor', 'Parkın yanında mı diye soruyor', 'Parktan uzak olduğunu söylüyor'], 1, '\'Is\' fiili özneden önce gelerek \'be\' ile evet/hayır sorusu oluşturur.'),
  Y('din_be_olumsuz_soru_3', 'be_olumsuz_soru', 'She isn\'t angry with us.', ['She is not angry with us', 'She\'s not angry with us'], 'Tekil özneyle \'be\' fiilinin olumsuzu \'isn\'t\' veya \'is not\' biçiminde kurulur.'),
  // kelime_sirasi
  S('din_kelime_sirasi_1', 'kelime_sirasi', 'The boy helps the old man.', 'Bu cümlede yardım eden kim?', ['Çocuk', 'Yaşlı adam', 'İkisi de'], 0, 'İngilizcede özne fiilden önce geldiği için eylemi yapan \'the boy\'dur.'),
  S('din_kelime_sirasi_2', 'kelime_sirasi', 'We eat dinner in the kitchen every evening.', 'Konuşanlar akşam yemeğini nerede yiyor?', ['Bahçede', 'Salonda', 'Mutfakta'], 2, 'Özne + fiil + nesne sırasından sonra yer ifadesi \'in the kitchen\' gelir.'),
  Y('din_kelime_sirasi_3', 'kelime_sirasi', 'We cook dinner in the kitchen.', [], 'Cümle özne, fiil, nesne ve yer sırasıyla doğru dizilmiştir.'),
  // cogul
  S('din_cogul_1', 'cogul', 'Many children play in the park.', 'Parkta kaç çocuk oynuyor?', ['Tek bir çocuk', 'Birçok çocuk', 'Hiç çocuk yok'], 1, '\'children\' düzensiz çoğuldur ve \'many\' ile birden fazla çocuğu belirtir.'),
  S('din_cogul_2', 'cogul', 'The women carry heavy boxes.', 'Ağır kutuları kim taşıyor?', ['Sadece bir kadın', 'Birkaç yaşlı adam', 'Birden fazla kadın'], 2, '\'women\' düzensiz çoğul isimdir ve birden fazla kadını ifade eder.'),
  Y('din_cogul_3', 'cogul', 'The children have clean dishes.', [], '\'children\' düzensiz çoğul, \'dishes\' ise \'-es\' eki alan düzenli çoğuldur.'),
  // there_is
  S('din_there_is_1', 'there_is', 'There is a small bakery on this street.', 'Bu sokakta ne var?', ['Küçük bir fırın', 'Birkaç büyük fırın', 'Büyük bir market'], 0, '\'There is a\' yapısı tekil bir şeyin var olduğunu anlatır.'),
  S('din_there_is_2', 'there_is', 'There are five chairs around the table.', 'Masanın etrafında ne var?', ['Tek bir sandalye', 'Hiç sandalye yok', 'Beş sandalye'], 2, '\'There are\' yapısı çoğul isimlerin varlığını bildirmek için kullanılır.'),
  Y('din_there_is_3', 'there_is', 'There is a warm blanket on the bed.', ['There\'s a warm blanket on the bed'], 'Tekil isimle var olma anlamı \'There is\' yapısıyla verilir.'),
  // this_that
  S('din_this_that_1', 'this_that', 'That house across the street is very old.', 'Gösterilen ev konuşana göre nasıl konumda ve kaç tane?', ['Yakında, tek bir ev', 'Uzakta, tek bir ev', 'Uzakta, birden fazla ev'], 1, '\'That\' uzaktaki tekil bir nesneyi veya yeri işaret eder.'),
  S('din_this_that_2', 'this_that', 'These apples in my hand are sweet.', 'Elmalar konuşana göre nasıl konumda?', ['Yakında ve birden fazla', 'Uzakta ve tek bir tane', 'Yakında ve tek bir tane'], 0, '\'These\' yakındaki çoğul nesneleri göstermek için kullanılır.'),
  Y('din_this_that_3', 'this_that', 'Those green cups are very clean.', [], '\'Those\' uzaktaki çoğul nesneleri belirtir ve \'are\' ile kullanılır.'),
  // iyelik_sifat
  S('din_iyelik_sifat_1', 'iyelik_sifat', 'Her coat is on the chair.', 'Sandalyenin üzerindeki palto kime ait?', ['Bir erkeğe', 'Konuşan kişiye', 'Bir kadına'], 2, '\'Her\' iyelik sıfatı nesnenin bir kadına ait olduğunu gösterir.'),
  S('din_iyelik_sifat_2', 'iyelik_sifat', 'Our train leaves in ten minutes.', 'On dakika sonra kimin treni kalkıyor?', ['Konuşanın ve yanındakilerin', 'Yalnızca dinleyen kişinin', 'Sadece başka yolcuların'], 0, '\'Our\' iyelik sıfatı \'bizim\' anlamını verir.'),
  Y('din_iyelik_sifat_3', 'iyelik_sifat', 'Her keys are in my bag.', [], '\'Her\' ve \'my\' iyelik sıfatları isimlerden önce gelerek sahiplik bildirir.'),
  // iyelik_s
  S('din_iyelik_s_1', 'iyelik_s', 'My sister\'s husband works at a hospital downtown.', 'Hastanede çalışan kişi kimdir?', ['Konuşanın kız kardeşi', 'Kız kardeşinin eşi', 'Konuşanın erkek kardeşi'], 1, '\'my sister\'s husband\' kız kardeşimin eşi demektir; \'s sahiplik bildirir.'),
  S('din_iyelik_s_2', 'iyelik_s', 'The children\'s toys are all over the living room.', 'Oturma odasına dağılmış oyuncaklar kime ait?', ['Tek bir çocuğa', 'Komşunun köpeğine', 'Çocuklara'], 2, 'Düzensiz çoğul \'children\' ismine apostroflu -s eklenerek sahiplik bildirilir.'),
  Y('din_iyelik_s_3', 'iyelik_s', 'I found the child\'s warm hat.', [], 'Tekil isme gelen apostroflu -s eki şapkanın çocuğa ait olduğunu gösterir.'),
  // zamir
  S('din_zamir_1', 'zamir', 'He invited her to the party.', 'Partiye davet edilen kişi kim?', ['Bir kadın', 'Bir erkek', 'Konuşan kişi'], 0, '\'He\' özne zamiri davet edeni, \'her\' nesne zamiri ise davet edileni belirtir.'),
  S('din_zamir_2', 'zamir', 'They thanked us after the meal.', 'Yemekten sonra kime teşekkür edildi?', ['Bahsedilen kişilere', 'Yemeği yapan aşçılara', 'Konuşana ve arkadaşlarına'], 2, '\'us\' nesne zamiri eylemden etkilenen kişilerin \'biz\' olduğunu gösterir.'),
  Y('din_zamir_3', 'zamir', 'She helps him at work.', [], 'Özne konumunda \'She\', nesne konumunda ise \'him\' zamiri kullanılır.'),
  // iyelik_zamir
  S('din_iyelik_zamir_1', 'iyelik_zamir', 'Our car is broken, so we borrowed theirs.', 'Konuşanlar kimin arabasını ödünç aldı?', ['Kendi arabalarını', 'Başkalarının arabasını', 'Dinleyenin arabasını'], 1, '\'theirs\' iyelik zamiri isim tekrar etmeden \'onlarınki\' anlamını verir.'),
  S('din_iyelik_zamir_2', 'iyelik_zamir', 'You took my umbrella by mistake; the blue one is yours.', 'Dinleyen kişiye ait olan şemsiye hangisi?', ['Mavi olan', 'Konuşanın aldığı', 'Kayıp olan'], 0, '\'yours\' iyelik zamiri mavi şemsiyenin dinleyene ait olduğunu belirtir.'),
  Y('din_iyelik_zamir_3', 'iyelik_zamir', 'The dark coat on the bench is hers.', [], '\'hers\' iyelik zamiri isim eklenmeden \'onunki\' anlamında kullanılır.'),
  // emir
  S('din_emir_1', 'emir', 'Don\'t forget your passport at home.', 'Konuşan kişi dinleyene ne yapmamasını söylüyor?', ['Evden erken çıkmamasını', 'Pasaportunu yanında taşımamasını', 'Pasaportunu evde unutmamasını'], 2, 'Olumsuz emir \'Don\'t + yalın fiil\' ile yasak veya uyarı bildirir.'),
  S('din_emir_2', 'emir', 'Close the window before you leave.', 'Dinleyenden çıkmadan önce ne yapması isteniyor?', ['Pencereyi kapatması', 'Kapıyı kilitlemesi', 'Işıkları söndürmesi'], 0, 'Olumlu emir cümlesi yalın \'Close\' fiiliyle doğrudan istek bildirir.'),
  Y('din_emir_3', 'emir', 'Don\'t drink that cold water.', ['Do not drink that cold water'], 'Olumsuz emir cümlesi \'Don\'t\' ve ardından yalın fiille kurulur.'),
  // soru_kelime
  S('din_soru_kelime_1', 'soru_kelime', 'When does the library close?', 'Konuşan kişi kütüphane hakkında neyi öğrenmek istiyor?', ['Nerede olduğunu', 'Ne zaman kapandığını', 'Kimin çalıştığını'], 1, '\'When\' soru kelimesi kapanma zamanını sorar.'),
  S('din_soru_kelime_2', 'soru_kelime', 'Why are you sad today?', 'Konuşan kişi neyi soruyor?', ['Üzgün olmanın sebebini', 'Nereye gidileceğini', 'Kimin geleceğini'], 0, '\'Why\' soru kelimesi bir durumun nedenini öğrenmek için kullanılır.'),
  Y('din_soru_kelime_3', 'soru_kelime', 'When do you eat lunch?', [], 'Geniş zamanda soru kelimesinden sonra \'do + özne + yalın fiil\' gelir.'),
  // how_soru
  S('din_how_soru_1', 'how_soru', 'How far is the airport from your hotel?', 'Konuşan kişi havaalanıyla ilgili neyi soruyor?', ['Yolculuğun süresini', 'Günlük uçuş sayısını', 'Otelden uzaklığını'], 2, '\'How far\' iki yer arasındaki mesafeyi sormak için kullanılır.'),
  S('din_how_soru_2', 'how_soru', 'How long does the bus trip usually take?', 'Konuşan kişi otobüs yolculuğunun neyini merak ediyor?', ['Bilet fiyatını', 'Yolculuk süresini', 'Sefer sıklığını'], 1, '\'How long\' bir eylemin ne kadar sürdüğünü sorar.'),
  Y('din_how_soru_3', 'how_soru', 'How often do you visit your parents?', [], '\'How often\' bir eylemin yapılma sıklığını soran soru kalıbıdır.'),
  // ozne_sorusu
  S('din_ozne_sorusu_1', 'ozne_sorusu', 'Who invited your sister to the dinner?', 'Bu soru hangi kişiyi öğrenmek istiyor?', ['Davet eden kişiyi', 'Davet edilen kişiyi', 'Yemeği pişiren kişiyi'], 0, '\'Who invited\' özne sorusudur; yardımcı fiil olmadan eylemi yapanı sorar.'),
  S('din_ozne_sorusu_2', 'ozne_sorusu', 'Who gave the manager the wrong address?', 'Konuşan kişi kimi öğrenmek istiyor?', ['Yanlış adresi alan kişiyi', 'Yanlış adresi bilen kişiyi', 'Yanlış adresi veren kişiyi'], 2, 'Özne sorusunda \'did\' kullanılmaz ve eylemi gerçekleştiren kişi sorulur.'),
  Y('din_ozne_sorusu_3', 'ozne_sorusu', 'Who painted your house?', [], 'Özneyi soran \'Who\' sorusunda yardımcı fiil kullanılmaz, fiil doğrudan çekimlenir.'),
  // gecmis_soru
  S('din_gecmis_soru_1', 'gecmis_soru', 'Where did they stay during their holiday?', 'Konuşan kişi tatille ilgili neyi soruyor?', ['Gelecek tatilde nerede kalacaklarını', 'Tatil boyunca nerede kaldıklarını', 'Tatile neden erken çıktıklarını'], 1, '\'Where did + yalın fiil\' geçmişte kalınan yeri sorar.'),
  S('din_gecmis_soru_2', 'gecmis_soru', 'Why did you leave the meeting so early?', 'Konuşan kişi toplantıyla ilgili ne soruyor?', ['Toplantıdan neden erken çıktığını', 'Toplantının ne zaman bittiğini', 'Toplantının neden geç başladığını'], 0, '\'Why did\' kalıbı geçmişteki bir eylemin sebebini sorar.'),
  Y('din_gecmis_soru_3', 'gecmis_soru', 'When did you finish the project?', [], 'Geçmiş zamanda soru kelimesinden sonra \'did + özne + yalın fiil\' kullanılır.'),
  // ps_olumlu
  S('din_ps_olumlu_1', 'ps_olumlu', 'My uncle drives a taxi every day.', 'Amca hakkında ne söyleniyor?', ['Şu anda taksi beklediği', 'Dün taksi çağırdığı', 'Her gün taksi kullandığı'], 2, 'Geniş zaman \'drives\' ve \'every day\' düzenli bir alışkanlığı anlatır.'),
  S('din_ps_olumlu_2', 'ps_olumlu', 'The bakery opens early in the morning.', 'Fırınla ilgili hangi bilgi doğru?', ['Sabahları erken açılır', 'Sadece akşamları açılır', 'Bugün hiç açılmadı'], 0, 'Tekil özneyle \'-s\' alan \'opens\' fiili düzenli açılış zamanını belirtir.'),
  Y('din_ps_olumlu_3', 'ps_olumlu', 'My cousin teaches music at school.', [], 'Geniş zamanda tekil özneyle \'teach\' fiili \'-es\' eki alarak \'teaches\' olur.'),
  // ps_olumsuz_soru
  S('din_ps_olumsuz_soru_1', 'ps_olumsuz_soru', 'My brother doesn\'t eat spicy food.', 'Erkek kardeşin acı yemeklerle arası nasıl?', ['Acı yemekleri çok sever', 'Acı yemek yemez', 'Sadece acı yemek yer'], 1, '\'doesn\'t + yalın fiil\' geniş zamanda olumsuz alışkanlık bildirir.'),
  S('din_ps_olumsuz_soru_2', 'ps_olumsuz_soru', 'Does your mother work on weekends?', 'Konuşan kişi anneyle ilgili ne soruyor?', ['Hafta sonu çalışıyor mu', 'Hangi işte çalışıyor', 'İşe saat kaçta gidiyor'], 0, '\'Does\' ile başlayan cümle geniş zamanda evet/hayır sorusu kurar.'),
  Y('din_ps_olumsuz_soru_3', 'ps_olumsuz_soru', 'She doesn\'t drink sweet juice.', ['She does not drink sweet juice'], 'Geniş zaman olumsuzda \'doesn\'t\' kullanıldığında ana fiil yalın kalır.'),
  // siklik
  S('din_siklik_1', 'siklik', 'He rarely eats fast food.', 'Bahsedilen kişi ne sıklıkla hazır yiyecek yer?', ['Her gün', 'Hiçbir zaman', 'Çok nadiren'], 2, '\'rarely\' sıklık zarfı bir eylemin çok nadiren yapıldığını anlatır.'),
  S('din_siklik_2', 'siklik', 'The trains here are always on time.', 'Buradaki trenler için ne söyleniyor?', ['Bazen gecikirler', 'Her zaman zamanındadırlar', 'Hiç zamanında gelmezler'], 1, '\'always\' zarfı \'be\' fiilinden sonra gelerek \'her zaman\' anlamını verir.'),
  Y('din_siklik_3', 'siklik', 'I sometimes walk home after work.', [], '\'sometimes\' sıklık zarfı cümlede ana fiilden önce yerleştirilir.'),
  // pc
  S('din_pc_1', 'pc', 'The baby is sleeping in the bedroom.', 'Bebek şu anda ne yapıyor?', ['Yatak odasında uyuyor', 'Mutfakta yemek yiyor', 'Salonda oyun oynuyor'], 0, '\'is sleeping\' şimdiki zaman yapısı şu anda süren eylemi anlatır.'),
  S('din_pc_2', 'pc', 'We are waiting for the bus right now.', 'Konuşanlar şu an ne yapıyor?', ['Otobüsten iniyorlar', 'Otobüste oturuyorlar', 'Otobüsü bekliyorlar'], 2, '\'are waiting\' ifadesi konuşma anında devam eden durumu bildirir.'),
  Y('din_pc_3', 'pc', 'He is washing the dirty dishes.', ['He\'s washing the dirty dishes'], 'Şimdiki zaman \'is + fiil-ing\' kalıbıyla şu an yapılan işi anlatır.'),
  // ps_pc_fark
  S('din_ps_pc_fark_1', 'ps_pc_fark', 'I normally drink coffee, but I am having tea today.', 'Konuşan kişi bugün ne içiyor?', ['Kahve', 'Çay', 'Meyve suyu'], 1, 'Geniş zaman alışkanlığı, şimdiki zaman \'am having\' ise bugünkü geçici durumu gösterir.'),
  S('din_ps_pc_fark_2', 'ps_pc_fark', 'He usually wears a suit, but today he is wearing jeans.', 'Bahsedilen kişinin genel alışkanlığı nedir?', ['Kot pantolon giymek', 'Spor kıyafet giymek', 'Takım elbise giymek'], 2, '\'usually wears\' geniş zamanla genel alışkanlığı, \'is wearing\' ise bugünü anlatır.'),
  Y('din_ps_pc_fark_3', 'ps_pc_fark', 'I need a rest because I am working hard.', ['I need a rest because I\'m working hard'], 'Durum fiili \'need\' -ing almaz, süren eylem ise \'am working\' ile kurulur.'),
  // pc_gelecek
  S('din_pc_gelecek_1', 'pc_gelecek', 'I am meeting my dentist tomorrow afternoon.', 'Dişçi randevusu ne zaman?', ['Yarın öğleden sonra', 'Şu anda', 'Dün öğleden sonra'], 0, 'Şimdiki zaman \'tomorrow afternoon\' ile ayarlanmış gelecek planı anlatır.'),
  S('din_pc_gelecek_2', 'pc_gelecek', 'They are moving into their new apartment next month.', 'Yeni daireye taşınma ne zaman gerçekleşecek?', ['Geçen ay taşındılar', 'Gelecek ay taşınacaklar', 'Şu an taşınıyorlar'], 1, '\'are moving ... next month\' kesinleşmiş gelecek planını bildirir.'),
  Y('din_pc_gelecek_3', 'pc_gelecek', 'We are having dinner with friends tomorrow.', ['We\'re having dinner with friends tomorrow'], 'Ayarlanmış yakın gelecek planları şimdiki zamanla ifade edilir.'),
  // was_were
  S('din_was_were_1', 'was_were', 'The soup was cold and salty.', 'Çorba hakkında ne söyleniyor?', ['Şu an çok sıcak', 'Çok lezzetliydi', 'Soğuk ve tuzluydu'], 2, '\'was\' fiili tekil özne için \'be\' fiilinin geçmiş zamanıdır.'),
  S('din_was_were_2', 'was_were', 'Were you at the concert last night?', 'Konuşan kişi dinleyene ne soruyor?', ['Dün gece konserde olup olmadığını', 'Bu gece konsere gidip gitmeyeceğini', 'Konserin nasıl geçtiğini'], 0, '\'Were\' fiili özneden önce gelerek geçmiş zamanda yer/durum sorusu sorar.'),
  Y('din_was_were_3', 'was_were', 'The streets were quiet last night.', [], 'Çoğul özneyle \'be\' fiilinin geçmiş zamanı \'were\' olarak kullanılır.'),
  // past_olumlu
  S('din_past_olumlu_1', 'past_olumlu', 'She bought a warm coat at the market yesterday.', 'Dün pazarda ne oldu?', ['Sıcak tutan bir palto sattı', 'Sıcak tutan bir palto aldı', 'Paltosunu pazarda unuttu'], 1, '\'bought\' fiili \'buy\' fiilinin düzensiz geçmiş zaman halidir.'),
  S('din_past_olumlu_2', 'past_olumlu', 'We left the office early and walked home together.', 'Konuşanlar ofisten çıktıktan sonra eve nasıl gitti?', ['Otobüsle', 'Arabayla', 'Yürüyerek'], 2, '\'left\' ve \'-ed\' alan \'walked\' geçmişte tamamlanan eylemleri anlatır.'),
  Y('din_past_olumlu_3', 'past_olumlu', 'He drank fresh juice and finished his breakfast.', [], 'Cümlede düzensiz \'drank\' ve düzenli \'-ed\' alan \'finished\' fiilleri geçmiş zamanı gösterir.'),
  // past_olumsuz_soru
  S('din_past_olumsuz_soru_1', 'past_olumsuz_soru', 'He didn\'t answer his phone all morning.', 'Bahsedilen kişi sabah boyunca ne yaptı?', ['Telefonunu açmadı', 'Sürekli telefonla konuştu', 'Telefonunu kapattı'], 0, '\'didn\'t + yalın fiil\' geçmişte yapılmayan bir eylemi bildirir.'),
  S('din_past_olumsuz_soru_2', 'past_olumsuz_soru', 'Did you lock the front door before leaving?', 'Konuşan kişi çıkmadan önce yapılan hangi işi soruyor?', ['Pencerenin kapatılıp kapatılmadığını', 'Ön kapının kilitlenip kilitlenmediğini', 'Anahtarın alınıp alınmadığını'], 1, 'Geçmiş zamanda evet/hayır sorusu \'Did + özne + yalın fiil\' ile kurulur.'),
  Y('din_past_olumsuz_soru_3', 'past_olumsuz_soru', 'We didn\'t enjoy the loud music.', ['We did not enjoy the loud music'], 'Geçmiş zaman olumsuz cümlede \'didn\'t\' ardından fiil yalın kalır.'),
  // past_cont
  S('din_past_cont_1', 'past_cont', 'At noon, the workers were eating lunch outside.', 'Öğle vakti işçiler ne yapıyordu?', ['İşe yeni başlıyorlardı', 'Eve dönüyorlardı', 'Dışarıda öğle yemeği yiyorlardı'], 2, '\'were eating\' geçmişte belli bir anda sürmekte olan eylemi anlatır.'),
  S('din_past_cont_2', 'past_cont', 'Yesterday evening, she was studying in the quiet library.', 'Dün akşam bahsedilen kişi ne yapıyordu?', ['Kütüphanede ders çalışıyordu', 'Kütüphaneden kitap alıyordu', 'Evde film izliyordu'], 0, '\'was studying\' geçmişte belirli bir zaman diliminde devam eden olayı gösterir.'),
  Y('din_past_cont_3', 'past_cont', 'They were cleaning the kitchen yesterday evening.', [], 'Past continuous yapısı çoğul öznede \'were + fiil-ing\' şeklinde kurulur.'),
  // when_while
  S('din_when_while_1', 'when_while', 'While I was walking to work, I found a wallet.', 'Cüzdan ne zaman bulundu?', ['İşten eve döndükten sonra', 'İşe yürürken', 'Evden çıkmadan önce'], 1, '\'While + past continuous\' uzun eylemi, \'found\' ise o sırada olan kısa eylemi gösterir.'),
  S('din_when_while_2', 'when_while', 'They were having breakfast when the lights went out.', 'Elektrikler kesildiğinde ne yapıyorlardı?', ['Kahvaltı yapıyorlardı', 'Akşam yemeği hazırlıyorlardı', 'Uyumak üzereydiler'], 0, 'Süren kahvaltı past continuous ile, araya giren kesinti ise \'when + past simple\' ile anlatılır.'),
  Y('din_when_while_3', 'when_while', 'She was driving home when the storm started.', [], 'Süren olay \'was driving\', araya giren kısa olay \'when + started\' ile bağlanır.'),
  // pp_deneyim
  S('din_pp_deneyim_1', 'pp_deneyim', 'Have you ever tried traditional Japanese soup?', 'Konuşan kişi dinleyene neyi soruyor?', ['Şu an çorba içip içmediğini', 'Yarın çorba pişirip pişirmeyeceğini', 'Hiç o çorbayı deneyip denemediğini'], 2, '\'Have you ever + V3\' hayat boyu edinilen deneyimleri sormak için kullanılır.'),
  S('din_pp_deneyim_2', 'pp_deneyim', 'He has broken his arm, so he cannot drive.', 'Bahsedilen kişi neden araba kullanamıyor?', ['Kolu kırıldığı için', 'Arabası bozulduğu için', 'Ehliyetini unuttuğu için'], 0, '\'has broken\' etkisi şimdi de süren geçmiş bir olayı anlatır.'),
  Y('din_pp_deneyim_3', 'pp_deneyim', 'We have never visited that island.', ['We\'ve never visited that island'], 'Present perfect ve \'never\' hiç yaşanmamış bir deneyimi ifade eder.'),
  // going_to
  S('din_going_to_1', 'going_to', 'Watch out, that glass is going to fall!', 'Konuşan kişi ne olacağını tahmin ediyor?', ['Bardağın dolacağını', 'Bardağın düşeceğini', 'Bardağın temizleneceğini'], 1, '\'is going to\' o an görülen kanıta dayalı bir tahmini bildirir.'),
  S('din_going_to_2', 'going_to', 'We are going to paint the kitchen.', 'Konuşanların planı nedir?', ['Mutfağı temizlemek', 'Mutfağı kiralamak', 'Mutfağı boyamak'], 2, '\'are going to\' önceden karar verilmiş gelecek planını anlatır.'),
  Y('din_going_to_3', 'going_to', 'She is going to study medicine.', ['She\'s going to study medicine'], 'Önceden yapılmış planlar \'be + going to + yalın fiil\' ile söylenir.'),
  // will
  S('din_will_1', 'will', 'Those bags look heavy; I will carry them for you.', 'Konuşan kişi bu sözle ne yapıyor?', ['Yardım teklif ediyor', 'Geçmiş bir olayı anlatıyor', 'Çantalardan şikâyet ediyor'], 0, '\'will\' yapısı anlık karar ve yardım teklifi bildirmek için kullanılır.'),
  S('din_will_2', 'will', 'Don\'t worry, I won\'t tell anyone your secret.', 'Konuşan kişi neye söz veriyor?', ['Sırrı herkese anlatacağına', 'Sırrı kimseye söylemeyeceğine', 'Sırrı hemen unutacağına'], 1, '\'won\'t\' gelecekte bir şeyi yapmama sözü verirken kullanılır.'),
  Y('din_will_3', 'will', 'I will bring fresh bread tomorrow.', ['I\'ll bring fresh bread tomorrow'], 'Söz ve teklif bildirirken \'will + yalın fiil\' yapısı kullanılır.'),
  // can
  S('din_can_1', 'can', 'Could you pass the salt, please?', 'Konuşan kişi bu cümleyle ne yapıyor?', ['Geçmişteki bir yeteneğini anlatıyor', 'Yemeğin tuzsuz olduğunu söylüyor', 'Kibarca tuzu uzatmasını istiyor'], 2, '\'Could you...?\' kalıbı kibar rica bildirmek için kullanılır.'),
  S('din_can_2', 'can', 'Sorry, you cannot park your car here.', 'Konuşan kişi sürücüye ne bildiriyor?', ['Buraya araba park edemeyeceğini', 'Buraya park etmenin serbest olduğunu', 'Burada ücretsiz otopark bulunduğunu'], 0, '\'cannot\' ifadesi bir şeye izin olmadığını açıkça belirtir.'),
  Y('din_can_3', 'can', 'My brother could run very fast.', [], '\'could\' geçmişteki bir yeteneği anlatmak için kullanılır.'),
  // would_like
  S('din_would_like_1', 'would_like', 'I would like a glass of orange juice.', 'Konuşan kişi kibarca ne istiyor?', ['Bir fincan sıcak çay', 'Bir bardak portakal suyu', 'Bir şişe soğuk su'], 1, '\'would like + isim\' kibarca bir şey istemek için kullanılır.'),
  S('din_would_like_2', 'would_like', 'Would you like to sit near the window?', 'Konuşan kişi ne teklif ediyor?', ['Pencereyi açmayı', 'Dışarı çıkmayı', 'Pencere kenarına oturmayı'], 2, '\'Would you like to + fiil\' kibar teklif kalıbıdır.'),
  Y('din_would_like_3', 'would_like', 'We would like a table inside.', ['We\'d like a table inside'], '\'would like\' yapısı kibar istek cümlesi kurar ve kısaltılabilir.'),
  // must_have_to
  S('din_must_have_to_1', 'must_have_to', 'You don\'t have to pay today; you can pay later.', 'Bugün ödeme yapmakla ilgili kural nedir?', ['Bugün ödeme yapmaya gerek yok', 'Bugün ödeme yapmak yasak', 'Bugün ödeme yapmak zorunlu'], 0, '\'don\'t have to\' yasak değil, zorunluluk olmadığını anlatır.'),
  S('din_must_have_to_2', 'must_have_to', 'Visitors mustn\'t take photos inside this historic room.', 'Bu odada fotoğraf çekmekle ilgili durum nedir?', ['Fotoğraf çekmek isteğe bağlı', 'Fotoğraf çekmek kesinlikle yasak', 'Fotoğraf çekmek zorunlu'], 1, '\'mustn\'t\' bir eylemin kesinlikle yasak olduğunu bildirir.'),
  Y('din_must_have_to_3', 'must_have_to', 'You mustn\'t shout in the library.', ['You must not shout in the library'], 'Yasak bildirmek için \'mustn\'t\' veya \'must not\' kullanılır.'),
  // should
  S('din_should_1', 'should', 'You shouldn\'t drink strong coffee late at night.', 'Konuşan kişi dinleyene ne tavsiye ediyor?', ['Sadece gece saatinde kahve içmesini', 'Sabah kahvaltısında kahve içmesini', 'Geç saatte sert kahve içmemesini'], 2, '\'shouldn\'t\' bir şeyin yapılmamasını öneren tavsiye kalıbıdır.'),
  S('din_should_2', 'should', 'She looks pale, so she should get some rest.', 'Konuşan kişi solgun görünen kadın için ne öneriyor?', ['Biraz dinlenmesini', 'Hemen işe dönmesini', 'Dışarıda koşmasını'], 0, '\'should + yalın fiil\' olumlu tavsiye vermek için kullanılır.'),
  Y('din_should_3', 'should', 'You should bring a warm jacket.', [], 'Tavsiye verirken \'should\' ardından yalın fiil gelir.'),
  // a_an
  S('din_a_an_1', 'a_an', 'My aunt bought an orange scarf.', 'Teyze ne satın aldı?', ['Birkaç turuncu atkı', 'Bir tane turuncu atkı', 'Bir tane turuncu çanta'], 1, '\'an\' artikeli tekil sayılabilir bir nesneyi belirtir ve ünlü sesten önce gelir.'),
  S('din_a_an_2', 'a_an', 'Take an umbrella with you today.', 'Konuşan kişi yanına ne almanı istiyor?', ['Bir palto', 'Bir şapka', 'Bir şemsiye'], 2, 'Ünlü sesle başlayan tekil \'umbrella\' kelimesiyle \'an\' kullanılır.'),
  Y('din_a_an_3', 'a_an', 'We found an old coin.', [], 'Ünlü sesle başlayan \'old\' sıfatının önünde \'a\' yerine \'an\' kullanılır.'),
  // the
  S('din_the_1', 'the', 'I found a cat outside. The cat was very hungry.', 'İkinci cümlede bahsedilen kedi hangisidir?', ['Az önce dışarıda bulunan kedi', 'Komşunun bahçesindeki başka bir kedi', 'Sokakta dolaşan herhangi bir kedi'], 0, 'Daha önce sözü geçen kediye yeniden gönderme yapılırken \'the\' kullanılır.'),
  S('din_the_2', 'the', 'Please close the front door before it gets cold.', 'Konuşan kişi hangi kapıdan söz ediyor?', ['Evdeki herhangi bir kapıdan', 'İkisinin bildiği ön kapıdan', 'Yeni alınacak bir kapıdan'], 1, 'Konuşan ve dinleyen tarafından bilinen belirli bir kapı için \'the\' kullanılır.'),
  Y('din_the_3', 'the', 'The moon looks bright tonight.', [], 'Dünyada tek olan varlıklardan söz ederken \'the\' artikeli kullanılır.'),
  // much_many
  S('din_much_many_1', 'much_many', 'We don\'t have much time before the train leaves.', 'Tren kalkmadan önce ne kadar vakitleri var?', ['Çok fazla vakitleri var', 'Hiç aceleleri yok', 'Pek vakitleri yok'], 2, 'Sayılamayan \'time\' ile kullanılan \'don\'t have much\' zamanın az olduğunu gösterir.'),
  S('din_much_many_2', 'much_many', 'How many guests are coming to the wedding?', 'Konuşan kişi düğünle ilgili neyi öğrenmek istiyor?', ['Kaç misafir geleceğini', 'Düğünün ne kadar tutacağını', 'Düğünün ne kadar süreceğini'], 0, '\'How many\' sayılabilen çoğul isimlerin sayısını sormak için kullanılır.'),
  Y('din_much_many_3', 'much_many', 'He doesn\'t have much free time.', ['He does not have much free time'], 'Sayılamayan \'time\' kelimesi olumsuz cümlede \'much\' ile kullanılır.'),
  // some_any
  S('din_some_any_1', 'some_any', 'Would you like some fresh fruit after dinner?', 'Konuşan kişi akşam yemeğinden sonra ne yapıyor?', ['Meyve kalmadığını söylüyor', 'Meyve ikram ediyor', 'Meyve satın alıyor'], 1, 'Teklif sorularında \'any\' yerine \'some\' kullanılır.'),
  S('din_some_any_2', 'some_any', 'I looked in the fridge, but there isn\'t any cheese.', 'Buzdolabında peynir durumu nedir?', ['Biraz peynir var', 'Çok fazla peynir var', 'Hiç peynir yok'], 2, 'Olumsuz cümlede \'any\' hiç kalmadığını ifade eder.'),
  Y('din_some_any_3', 'some_any', 'Do you have any clean spoons?', [], 'Bilgi isteyen soru cümlelerinde çoğul isimle \'any\' kullanılır.'),
  // karsilastirma
  S('din_karsilastirma_1', 'karsilastirma', 'The train is faster than the bus.', 'Hangi ulaşım aracı daha hızlı?', ['Tren', 'Otobüs', 'İkisi aynı hızda'], 0, 'Kısa sıfata eklenen \'-er\' ve \'than\' trenin daha hızlı olduğunu bildirir.'),
  S('din_karsilastirma_2', 'karsilastirma', 'This green chair is more comfortable than the wooden one.', 'Hangi sandalye daha rahat?', ['Ahşap sandalye', 'Yeşil sandalye', 'İkisi de rahatsız'], 1, 'Uzun sıfatla \'more ... than\' kullanılarak yeşil sandalyenin daha rahat olduğu söylenir.'),
  Y('din_karsilastirma_3', 'karsilastirma', 'This jacket is warmer than that coat.', [], 'Kısa sıfat \'warm\' karşılaştırma yaparken \'-er\' alır ve \'than\' ile bağlanır.'),
  // enustun
  S('din_enustun_1', 'enustun', 'That small shop sells the cheapest vegetables in town.', 'O küçük dükkânın sebzeleri diğerlerine göre nasıl?', ['En pahalı', 'En taze', 'En ucuz'], 2, '\'the cheapest\' üstünlük derecesiyle sebzelerin en ucuz olduğunu belirtir.'),
  S('din_enustun_2', 'enustun', 'This was the worst storm of the entire winter.', 'Bu fırtına kış boyunca yaşananlar arasında nasıldı?', ['En kötüsüydü', 'En hafifiydi', 'En kısa süreniydi'], 0, '\'bad\' sıfatının düzensiz üstünlük hali \'the worst\' olarak kullanılır.'),
  Y('din_enustun_3', 'enustun', 'She is the tallest person in my family.', ['She\'s the tallest person in my family'], 'Kısa sıfatta üstünlük \'the + sıfat-est\' yapısıyla kurulur.'),
  // ed_ing
  S('din_ed_ing_1', 'ed_ing', 'The long walk up the hill was really tiring.', 'Bu cümleye göre yorucu olan nedir?', ['Tepedeki manzara', 'Tepeye yapılan uzun yürüyüş', 'Yürüyüş yapan kişi'], 1, '\'-ing\' eki alan \'tiring\' sıfatı yorgunluk hissi veren olayı tanımlar.'),
  S('din_ed_ing_2', 'ed_ing', 'The students were surprised by the sudden news.', 'Öğrenciler beklenmedik haber karşısında ne hissetti?', ['Korktular', 'Sıkıldılar', 'Şaşırdılar'], 2, '\'-ed\' eki alan \'surprised\' sıfatı öğrencilerin hissettiği duyguyu anlatır.'),
  Y('din_ed_ing_3', 'ed_ing', 'We were excited about the trip.', [], 'Kişilerin yaşadığı heyecan duygusu \'-ed\' eki alan \'excited\' ile ifade edilir.'),
  // sifat_zarf
  S('din_sifat_zarf_1', 'sifat_zarf', 'The exam was easy, so we finished it quickly.', 'Sınavla ilgili hangisi doğru?', ['Sınav oldukça zordu ve onu yavaş bitirdik.', 'Sınav kolaydı ama onu çok geç bitirdik.', 'Sınav kolaydı ve onu çabuk bitirdik.'], 2, '\'Easy\' sıfatı sınavı anlatır; \'-ly\' alan \'quickly\' zarfı bitirme eylemini anlatır.'),
  S('din_sifat_zarf_2', 'sifat_zarf', 'She swims very well because she practises hard every morning.', 'Bahsedilen kişi hakkında ne söyleniyor?', ['Her sabah sıkı çalışıyor ve iyi yüzüyor.', 'Çalışmak çok zor olduğu için iyi yüzemiyor.', 'Hiç çalışmadan her sabah çok hızlı yüzüyor.'], 0, '\'Good\' zarf olunca \'well\' olur; \'hard\' ise ek almadan fiili niteler ve \'sıkı\' anlamı taşır.'),
  Y('din_sifat_zarf_3', 'sifat_zarf', 'I don\'t sleep well in a noisy room.', ['I do not sleep well in a noisy room'], '\'Well\' zarfı \'sleep\' fiilini, \'noisy\' sıfatı ise \'room\' ismini anlatır.'),
  // yer_edat
  S('din_yer_edat_1', 'yer_edat', 'Your wallet is in the top drawer.', 'Cüzdan tam olarak nerede?', ['Üst çekmecenin içinde', 'Üst çekmecenin altında', 'Üst çekmecenin yanında'], 0, '\'in\' yer edatı bir nesnenin kapalı bir alanın içinde olduğunu gösterir.'),
  S('din_yer_edat_2', 'yer_edat', 'He is waiting at the station entrance.', 'Bahsedilen kişi nerede bekliyor?', ['İstasyonun çatısında', 'İstasyon girişinde', 'Trenin içinde'], 1, '\'at\' yer edatı belirli bir buluşma veya bekleme noktasını belirtir.'),
  Y('din_yer_edat_3', 'yer_edat', 'The clock is on the kitchen wall.', [], 'Bir yüzeye temas eden konumlar için \'on\' yer edatı kullanılır.'),
  // zaman_edat
  S('din_zaman_edat_1', 'zaman_edat', 'The dentist can see you at half past three.', 'Dişçi randevusu saat kaçta?', ['Üçü çeyrek geçe', 'Dörde çeyrek kala', 'Üç buçukta'], 2, 'Saatlerden önce \'at\' zaman edatı kullanılır ve \'half past three\' üç buçuktur.'),
  S('din_zaman_edat_2', 'zaman_edat', 'The flowers in our garden bloom in spring.', 'Bahçedeki çiçekler ne zaman açıyor?', ['İlkbaharda', 'Yazın', 'Sonbaharda'], 0, 'Mevsim isimleriyle \'in\' zaman edatı kullanılır.'),
  Y('din_zaman_edat_3', 'zaman_edat', 'We drink warm soup in winter.', [], 'Mevsimlerden önce zaman edatı olarak \'in\' getirilir.'),
  // because_so
  S('din_because_so_1', 'because_so', 'We took a taxi because it was raining heavily.', 'Neden taksiye bindiler?', ['Otobüsü kaçırdıkları için', 'Yağmur çok yağdığı için', 'Toplantıya geç kaldıkları için'], 1, '\'because\' bağlacı kendisinden sonra eylemin nedenini açıklar.'),
  S('din_because_so_2', 'because_so', 'The restaurant was full, so we ate at home.', 'Restoranın dolu olması neyle sonuçlandı?', ['Başka bir restorana gitmeleriyle', 'Dışarıda uzun süre beklemeleriyle', 'Yemeği evde yemeleriyle'], 2, '\'so\' bağlacı ilk durumun sonucunu belirtmek için kullanılır.'),
  Y('din_because_so_3', 'because_so', 'He went home early because he felt sick.', [], '\'because\' bağlacı eve erken gitmenin nedenini cümleye bağlar.'),
  // ing_fiil
  S('din_ing_fiil_1', 'ing_fiil', 'He avoids driving in heavy traffic whenever possible.', 'Bahsedilen kişi yoğun trafikte araba kullanmaya nasıl bakar?', ['Bundan kaçınır', 'Bundan keyif alır', 'Buna mecbur kalır'], 0, '\'avoid\' fiili kendisinden sonra \'-ing\' biçimini alır ve kaçınma anlamı verir.'),
  S('din_ing_fiil_2', 'ing_fiil', 'Would you mind closing the door behind you?', 'Konuşan kişi dinleyenden ne rica ediyor?', ['Kapıyı açık bırakmasını', 'Kapıyı kapatmasını', 'Kapıda beklemesini'], 1, '\'mind\' fiilinden sonra gelen eylem \'-ing\' eki alır ve kibar rica oluşturur.'),
  Y('din_ing_fiil_3', 'ing_fiil', 'We enjoy cooking fresh meals together.', [], '\'enjoy\' fiilinden sonra gelen ikinci fiil mutlaka \'-ing\' eki alır.'),
  // to_fiil
  S('din_to_fiil_1', 'to_fiil', 'They decided to sell their old house next year.', 'Eski evleriyle ilgili neye karar verdiler?', ['Onarmaya', 'Kiraya vermeye', 'Satmaya'], 2, '\'decide\' fiili kendisinden sonra \'to + yalın fiil\' yapısıyla kullanılır.'),
  S('din_to_fiil_2', 'to_fiil', 'She went to the pharmacy to buy some medicine.', 'Eczaneye hangi amaçla gitti?', ['İlaç almak için', 'Arkadaşını görmek için', 'İş başvurusu yapmak için'], 0, '\'to buy\' yapısı eylemin yapılma amacını bildirir.'),
  Y('din_to_fiil_3', 'to_fiil', 'They plan to visit the museum.', [], '\'plan\' fiilinden sonra gelen eylem \'to + yalın fiil\' biçiminde yazılır.'),
  // if0_1
  S('din_if0_1_1', 'if0_1', 'If you heat ice, it melts into water.', 'Bu cümle hangi genel gerçeği anlatıyor?', ['Su dondurulunca buza dönüşür', 'Buz ısıtılınca suya dönüşür', 'Su kaynatılınca buharlaşır'], 1, 'Her iki tarafta geniş zaman kullanan \'if\' cümlesi genel bir gerçeği anlatır.'),
  S('din_if0_1_2', 'if0_1', 'If we hurry, we will catch the earlier train.', 'Daha erken olan trene yetişmenin koşulu nedir?', ['Biletleri önceden almak', 'Taksiye binmek', 'Acele etmek'], 2, '\'If + geniş zaman, will\' yapısı gerçekleşebilir bir koşul ve sonucu bildirir.'),
  Y('din_if0_1_3', 'if0_1', 'We will call you if we arrive early.', ['We\'ll call you if we arrive early'], 'Gerçek olasılık koşulunda \'if\' yan cümlesi geniş zaman, ana cümle \'will\' alır.'),
  // say_tell
  S('din_say_tell_1', 'say_tell', 'The manager told us that the meeting moved online.', 'Müdür kime bilgi verdi?', ['Konuşana ve ekibine', 'Sadece şirketin sekreterine', 'Toplantıdaki müşterilere'], 0, '\'tell\' fiili ardından kişi nesnesi alır; \'told us\' bilginin bize verildiğini gösterir.'),
  S('din_say_tell_2', 'say_tell', 'He said that the shop closes early on Sundays.', 'Bahsedilen kişi dükkân hakkında ne söyledi?', ['Pazar günleri hiç açılmadığını', 'Pazar günleri erken kapandığını', 'Pazar günleri geç kapandığını'], 1, '\'say\' aktarma fiili kişi belirtmeden doğrudan söylenen sözü aktarır.'),
  Y('din_say_tell_3', 'say_tell', 'She told me the ticket was cheap.', [], '\'tell\' aktarma fiilinden hemen sonra kime söylendiğini belirten \'me\' zamiri gelir.'),
];
