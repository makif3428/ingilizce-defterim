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
export const DETAYLI_DERSLER = {
  'be_olumlu': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Neden am, is ve are gerekir?',
        metin: 'Türkçede bir kişinin kim olduğunu, nasıl hissettiğini ya da nerede bulunduğunu anlatırken ayrı bir eylem kelimesi kullanmayız. [[Ben öğrenciyim]] ya da [[O yorgun]] deriz; anlam kelimenin sonundaki ekle tamamlanır, hatta üçüncü tekil kişide ek bile düşebilir.\n\nİngilizcede ise her tam cümlenin mutlaka bir fiili olmak zorundadır. Cümlede koşmak, yazmak gibi bir hareket yoksa bağlantıyı kuran kelime [[be]] fiilidir. Geniş zamanda bu fiil özneye göre üç farklı biçime girer: [[am]], [[is]] ve [[are]]. Bu üç kelimeyi koymadan kurulan İngilizce isim ve sıfat cümleleri eksik sayılır; bu yüzden cümleye başlarken öznenin hemen yanına doğru biçimi yerleştirmeyi alışkanlık hâline getirmek gerekir.',
        ornekler: [
          { en: 'I [[am]] a student.', tr: 'Ben bir [[öğrenciyim]].' },
          { en: 'She [[is]] tired today.', tr: 'O bugün [[yorgun]].' },
          { en: 'We [[are]] in Ankara.', tr: 'Biz [[Ankara\'dayız]].' },
          { en: 'The coffee [[is]] hot.', tr: 'Kahve [[sıcak]].' },
        ],
        not: 'Türkçede cümlede hareket yoksa İngilizcede neredeyse her zaman [[am]], [[is]] veya [[are]] gerekir.',
      },
      {
        baslik: 'Özneye göre doğru kelimeyi seçmek',
        metin: 'Hangi biçimin geleceğine her zaman cümlenin öznesi karar verir. Özneler üç net gruba ayrılır. Birinci tekil kişi [[I]] her zaman [[am]] alır; bu kelime yalnızca [[I]] ile kullanılır. Üçüncü tekil kişiler olan [[he]] (erkek), [[she]] (kadın) ve [[it]] (cansız varlık ya da hayvan) ise [[is]] alır. Çoğul özneler [[we]] ve [[they]] ile hem sen hem siz anlamına gelen [[you]] her zaman [[are]] alır.\n\nÖzne bir zamir değil de isim olduğunda onu zihninde zamire çevirmek işi çok kolaylaştırır. Örneğin [[My brother]] tek erkek olduğu için [[he]] gibidir ve [[is]] alır. [[The books]] birden fazla olduğu için [[they]] gibidir ve [[are]] alır. İki isim [[and]] ile birleştiğinde de özne çoğul olur.',
        ornekler: [
          { en: 'You [[are]] very kind.', tr: 'Sen çok [[naziksin]].' },
          { en: 'My sister [[is]] a nurse.', tr: 'Kız kardeşim bir [[hemşire]].' },
          { en: 'Ali and Mert [[are]] friends.', tr: 'Ali ve Mert [[arkadaş]].' },
          { en: 'It [[is]] a sunny day.', tr: 'Güneşli bir [[gün]].' },
        ],
        not: '[[You]] tek bir kişiye söyleniyor olsa bile daima [[are]] ile kullanılır.',
      },
      {
        baslik: 'Kullanım alanları ve günlük kısaltmalar',
        metin: '[[am]], [[is]] ve [[are]] günlük yaşamda en çok dört bilgiyi verirken kullanılır: meslek ve kimlik, duygu ve özellikler, yer bilgisi ve yaş. Özellikle yaş söylerken Türkçedeki [[25 yaşındayım]] mantığıyla doğrudan [[am / is / are]] kullanılır; [[years old]] kısmı çoğu zaman eklenmeden de söylenebilir.\n\nGünlük konuşmada ve samimi yazışmalarda bu üç kelime özneye yapışarak kısalır ve düşen harfin yerine kesme işareti konur: [[I\'m]], [[you\'re]], [[he\'s]], [[she\'s]], [[it\'s]], [[we\'re]], [[they\'re]]. Kısaltma anlamı hiç değiştirmez, yalnızca cümleyi daha doğal ve akıcı yapar. Tekil bir isimden sonra [[is]] de kısalabilir: [[The bus\'s late]] yerine daha çok [[The tea\'s ready]] gibi basit ifadelerde görülür.',
        ornekler: [
          { en: '[[I\'m]] twenty-four years old.', tr: 'Yirmi dört [[yaşındayım]].' },
          { en: '[[He\'s]] at home right now.', tr: 'O şu an [[evde]].' },
          { en: '[[They\'re]] happy with the result.', tr: 'Sonuçtan [[memnunlar]].' },
          { en: '[[She\'s]] an English teacher.', tr: 'O bir İngilizce [[öğretmeni]].' },
        ],
        not: 'Kısaltmada kesme işareti tam olarak düşen harfin yerine konur: [[I am]] → [[I\'m]], [[she is]] → [[she\'s]].',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Türkçe konuşan öğrencilerin en sık yaptığı ilk hata [[am]], [[is]] veya [[are]] kelimesini tamamen unutmaktır. [[I happy]] ya da [[She at work]] gibi cümleler Türkçeden birebir çevrildiği için kulağa yakın gelse de İngilizcede yanlıştır; doğrusu [[I am happy]] ve [[She is at work]] olur.\n\nİkinci yaygın hata [[you]] kelimesini tekil sanıp [[You is]] demektir; oysa [[you]] her zaman [[are]] ister. Üçüncü hata yaş söylerken sahip olmak anlamındaki [[have]] fiilini kullanmaktır; [[I have 20]] değil, [[I am 20]] denir. Son olarak, başka bir hareket fiilinin önüne gereksiz yere [[am / is / are]] koymaktan kaçın: geniş zamanda [[I am live in Izmir]] değil, [[I live in Izmir]] kullanılır.',
        ornekler: [
          { en: 'I [[am]] ready now.', tr: 'Şimdi [[hazırım]]. (I ready değil)' },
          { en: 'You [[are]] right.', tr: 'Sen [[haklısın]]. (You is değil)' },
          { en: 'My brother [[is]] ten.', tr: 'Erkek kardeşim [[on yaşında]]. (has ten değil)' },
          { en: 'The rooms [[are]] clean.', tr: 'Odalar [[temiz]]. (The rooms is değil)' },
        ],
        not: 'Başka bir fiil yokken meslek, sıfat ya da yer anlatıyorsan [[am / is / are]] kullanılmalıdır.',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: 'Tekil sayılabilir meslek ya da kimlik isimlerinden önce [[a]] veya [[an]] kelimesini unutmamak gerekir. Türkçede [[Ben öğretmenim]] derken [[bir]] demesek de olur; ancak İngilizcede [[I am a teacher]] ve [[He is an engineer]] şeklinde belirtmek zorunludur. Sıfat tek başınaysa [[a / an]] konmaz: [[She is tall]] doğrudur.\n\nAyrıca su, süt, para, hava gibi sayılamayan isimler ve [[English]] gibi dil adları tekil kabul edilir, bu yüzden [[is]] alır. Özetle: [[I → am]], [[he / she / it / tekil isim → is]], [[you / we / they / çoğul isim → are]]. Bu eşleşmeyi doğru kurduğunda İngilizce cümlelerin en sağlam temelini atmış olursun.',
        ornekler: [
          { en: 'She [[is]] [[an]] architect.', tr: 'O [[bir]] mimar.' },
          { en: 'Water [[is]] very important.', tr: 'Su çok [[önemlidir]].' },
          { en: 'English [[is]] useful at work.', tr: 'İngilizce işte [[faydalıdır]].' },
          { en: '[[We\'re]] ready for the lesson.', tr: 'Derse [[hazırız]].' },
        ],
        not: 'Tekil meslek isimlerinde [[a / an]] ekle, tek başına duran sıfatlarda ekleme: [[a doctor]] ama [[happy]].',
      },
    ],
  },

  'be_olumsuz_soru': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Olumsuz cümle: Türkçede \'değil\', İngilizcede \'not\'',
        metin: 'Türkçede bir isim ya da sıfat cümlesini olumsuz yapmak için cümlenin sonuna [[değil]] ekleriz ve kişi ekini ona bağlarız: [[Hazır değilim]], [[Evde değil]]. İngilizcede ise sistem son derece düzenlidir. Olumlu cümledeki [[am]], [[is]] veya [[are]] kelimesinin hemen arkasına [[not]] eklenir ve cümle olumsuz olur.\n\nBu yapıda başka hiçbir yardımcı kelimeye ihtiyaç yoktur. Özne en başta kalır, ardından [[am not]], [[is not]] ya da [[are not]] gelir, sonra sıfat, isim ya da yer bilgisi devam eder. Cümle sırasını bozmadan yalnız tek bir [[not]] ekleyerek anlamı tamamen tersine çevirebilirsin.',
        ornekler: [
          { en: 'I [[am not]] hungry.', tr: 'Ben aç [[değilim]].' },
          { en: 'He [[is not]] in the office.', tr: 'O ofiste [[değil]].' },
          { en: 'They [[are not]] late.', tr: 'Onlar geç [[değil]].' },
          { en: 'This bag [[is not]] heavy.', tr: 'Bu çanta ağır [[değil]].' },
        ],
        not: 'Düz olumsuz cümlede [[not]], [[am]], [[is]] veya [[are]] kelimesinden hemen sonra gelir; öncesine konmaz.',
      },
      {
        baslik: 'Olumsuz kısaltmalar ve \'am not\' istisnası',
        metin: 'Günlük İngilizcede olumsuz yapılar çoğunlukla kısaltılarak kullanılır. [[is not]] ifadesi [[isn\'t]], [[are not]] ifadesi ise [[aren\'t]] biçimine dönüşür. İstersen özne ile fiili birleştirip [[not]] kelimesini ayrı bırakmak da tamamen doğrudur: [[he\'s not]], [[she\'s not]], [[you\'re not]], [[they\'re not]]. İki biçim arasında anlam farkı yoktur.\n\nAncak birinci tekil kişi olan [[I am not]] için çok önemli bir istisna vardır. [[am]] ve [[not]] hiçbir zaman birbirine yapışmaz; yani [[amn\'t]] diye bir kelime yoktur. Olumsuz kısaltma yalnızca özneyle birleşerek [[I\'m not]] biçiminde yapılır. Resmi yazılarda ise kısaltma yerine uzun hâller tercih edilir.',
        ornekler: [
          { en: '[[I\'m not]] tired at all.', tr: 'Hiç yorgun [[değilim]].' },
          { en: 'She [[isn\'t]] from Izmir.', tr: 'O İzmirli [[değil]].' },
          { en: 'We [[aren\'t]] busy today.', tr: 'Bugün meşgul [[değiliz]].' },
          { en: '[[It\'s not]] cold outside.', tr: 'Dışarısı soğuk [[değil]].' },
        ],
        not: 'Unutma: [[is not → isn\'t]], [[are not → aren\'t]], ama [[I am not → I\'m not]].',
      },
      {
        baslik: 'Evet/Hayır sorusu: Fiil başa geçer',
        metin: 'Türkçede soru kurmak için cümleye [[mı, mi, mu, mü]] soru ekini ekleriz: [[Hazır mısın?]], [[O doktor mu?]]. İngilizcede ayrı bir soru eki yoktur. Bunun yerine olumlu cümledeki [[am]], [[is]] ya da [[are]] kelimesi yerinden kalkıp öznenin önüne, yani cümlenin en başına geçer. Örneğin [[You are ready]] cümlesi [[Are you ready?]] hâline gelir.\n\nBu sorulara yalnızca [[Yes]] ya da [[No]] demek çoğu zaman kısa ve sert kalır. Bunun yerine özne ve [[be]] fiiliyle kısa cevap verilir: [[Yes, I am]], [[No, I\'m not]], [[Yes, she is]], [[No, they aren\'t]]. Burada altın bir kural vardır: olumsuz kısa cevaplar kısaltılır ama olumlu kısa cevaplar asla kısaltılmaz.',
        ornekler: [
          { en: '[[Are]] you ready?', tr: 'Hazır [[mısın]]?' },
          { en: '[[Is]] he your brother? — Yes, he [[is]].', tr: 'O senin erkek kardeşin [[mi]]? — Evet, [[öyle]].' },
          { en: '[[Am]] I late? — No, you [[aren\'t]].', tr: 'Geç [[mi]] kaldım? — Hayır, [[kalmadın]].' },
          { en: '[[Are]] the shops open today?', tr: 'Dükkânlar bugün açık [[mı]]?' },
        ],
        not: 'Olumlu kısa cevapta kısaltma yapılmaz: [[Yes, I am]] doğrudur, [[Yes, I\'m]] yanlıştır.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Bu konuda en yaygın hata, geniş zamanda eylem fiilleriyle kullanılan [[do]], [[does]] ve [[don\'t]] kelimelerini [[am / is / are]] ile karıştırmaktır. [[I don\'t am tired]] ya da [[Do you are a student?]] gibi cümleler yanlıştır; çünkü [[be]] fiili kendi olumsuzunu ve kendi sorusunu tek başına yapar.\n\nİkinci sık hata, soruda fiili başa almayı unutup cümleyi düz sırada bırakmaktır. [[She is here?]] yerine [[Is she here?]] yazılmalıdır. Üçüncü hata ise olumlu kısa cevabı kısaltmaktır: [[Is it hot?]] sorusuna [[Yes, it\'s]] değil, [[Yes, it is]] diye cevap verilir. Son olarak, [[Are you...?]] sorusuna cevap verirken özneyi [[I]] ya da [[we]] yapmayı unutma.',
        ornekler: [
          { en: 'I [[am not]] a doctor.', tr: 'Doktor [[değilim]]. (I don\'t am değil)' },
          { en: '[[Is]] she at school?', tr: 'O okulda [[mı]]? (Does she is değil)' },
          { en: '[[Are]] they hungry? — Yes, they [[are]].', tr: 'Onlar aç [[mı]]? — Evet, [[aç]]. (Yes, they\'re değil)' },
          { en: 'He [[isn\'t]] angry with you.', tr: 'Sana kızgın [[değil]]. (He no is değil)' },
        ],
        not: '[[be]] fiili güçlüdür; olumsuzda da soruda da [[do / does / don\'t]] yardımına hiç ihtiyaç duymaz.',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: 'Bazen [[Isn\'t it cold?]] veya [[Aren\'t you tired?]] gibi olumsuz sorularla karşılaşabilirsin. Bu yapı şaşkınlık belirtmek ya da karşındakinden onay almak için kullanılır ve Türkçedeki [[Hava soğuk değil mi?]] anlamına gelir. Cevap verirken yine gerçeğe göre [[Yes, it is]] (evet, soğuk) ya da [[No, it isn\'t]] (hayır, değil) denir.\n\nAyrıca [[Are you...?]] sorusu tek bir kişiye soruluyorsa cevap [[Yes, I am]], bir gruba soruluyorsa [[Yes, we are]] olur. Özetlemek gerekirse: olumsuzda [[am / is / are + not]], soruda [[Am / Is / Are + özne?]] sırasını koru. Bu iki basit kuralı yerleştirdiğinde her türlü isim ve sıfat cümlesinde rahatça soru sorup cevap verebilirsin.',
        ornekler: [
          { en: '[[Isn\'t]] this cake delicious?', tr: 'Bu kek nefis [[değil mi]]?' },
          { en: '[[Aren\'t]] you from Bursa?', tr: 'Sen Bursalı [[değil misin]]?' },
          { en: '[[Are]] you students? — Yes, [[we are]].', tr: 'Öğrenci [[misiniz]]? — Evet, [[öyleyiz]].' },
          { en: '[[Is]] your phone new? — No, it [[isn\'t]].', tr: 'Telefonun yeni [[mi]]? — Hayır, [[değil]].' },
        ],
        not: 'Soru [[Are you...?]] olduğunda tek kişiysen [[I]], birden çok kişiysen [[we]] ile cevap ver.',
      },
    ],
  },

  'cogul': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Türkçede sayı varken ek yok, İngilizcede hep var',
        metin: 'Türkçede birden fazla nesneyi göstermek için ismin sonuna [[-ler]] ya da [[-lar]] ekleriz: [[kitaplar]], [[masalar]]. Ancak ismin önüne bir sayı ya da [[birçok]], [[birkaç]] gibi miktar kelimesi geldiğinde çoğul ekini düşürürüz; [[üç kitaplar]] değil, [[üç kitap]] deriz.\n\nİngilizcede durum tam tersidir. Bir isim sayılabiliyorsa ve birden fazlaysa, önünde sayı olsa bile sonuna çoğul eki gelir. [[two book]] demek dilbilgisi açısından yanlıştır; doğrusu [[two books]] olur. Aynı kural [[many]], [[a few]] ve [[some]] gibi çoğul miktar kelimelerinden sonra da geçerlidir. Bu farkı en baştan kavramak konuşma ve yazmada çok büyük doğruluk kazandırır.',
        ornekler: [
          { en: 'I have three [[books]] on my desk.', tr: 'Masamda üç [[kitap]] var.' },
          { en: 'There are two [[cats]] in the yard.', tr: 'Bahçede iki [[kedi]] var.' },
          { en: 'She bought five [[apples]].', tr: 'O beş [[elma]] aldı.' },
          { en: 'We need four [[chairs]].', tr: 'Dört [[sandalyeye]] ihtiyacımız var.' },
        ],
        not: 'İngilizcede 1\'den fazla sayıda sayılabilir isim çoğul biçimde yazılır.',
      },
      {
        baslik: 'Düzenli çoğullar: -s, -es ve -ies kuralları',
        metin: 'İngilizcede isimlerin büyük çoğunluğu yalnız [[-s]] alarak çoğul olur: [[pen → pens]], [[car → cars]], [[table → tables]]. Ancak bazı harf bitişlerinde okunuşu kolaylaştırmak için ek biraz değişir.\n\nSonu [[-s]], [[-ss]], [[-x]], [[-ch]] veya [[-sh]] ile biten isimlere [[-es]] eklenir: [[bus → buses]], [[class → classes]], [[box → boxes]], [[watch → watches]], [[dish → dishes]]. Ayrıca [[tomato → tomatoes]] ve [[potato → potatoes]] gibi yaygın [[-o]] bitişli isimler de [[-es]] alır. Sonu bir ünsüz harf ve [[y]] ile biten kelimelerde [[y]] düşer, yerine [[-ies]] gelir: [[city → cities]], [[baby → babies]]. Ancak [[y]] harfinden önce ünlü harf varsa [[y]] korunur ve yalnız [[-s]] gelir: [[day → days]], [[boy → boys]].',
        ornekler: [
          { en: 'Please carry these two [[boxes]].', tr: 'Lütfen bu iki [[kutuyu]] taşı.' },
          { en: 'Istanbul and Ankara are big [[cities]].', tr: 'İstanbul ve Ankara büyük [[şehirlerdir]].' },
          { en: 'Wash the [[dishes]] after dinner.', tr: 'Akşam yemeğinden sonra [[bulaşıkları]] yıka.' },
          { en: 'We have three [[days]] left.', tr: 'Üç [[günümüz]] kaldı.' },
        ],
        not: 'Ünsüz + [[y]] → [[-ies]] ([[story → stories]]); ünlü + [[y]] → yalnız [[-s]] ([[key → keys]]).',
      },
      {
        baslik: '-f/-fe bitişleri ve düzensiz çoğullar',
        metin: 'Sonu [[-f]] veya [[-fe]] ile biten pek çok günlük isimde bu harfler çoğul olurken [[-ves]] biçimine dönüşür: [[knife → knives]], [[leaf → leaves]], [[wife → wives]], [[shelf → shelves]]. Elbette birkaç istisna vardır; örneğin [[roof → roofs]] yalnızca [[-s]] alır.\n\nBunun yanında günlük dilde çok sık geçen bir grup isim [[-s]] kuralına hiç uymaz; kelimenin kökü değişir. Bunları tekil ve çoğul çiftleri hâlinde ezberlemek gerekir: [[man → men]], [[woman → women]], [[child → children]], [[person → people]], [[foot → feet]], [[tooth → teeth]], [[mouse → mice]]. Ayrıca [[fish]] ve [[sheep]] gibi bazı hayvan adları hem tekilde hem çoğulda aynı kalır: [[one sheep]], [[five sheep]].',
        ornekler: [
          { en: 'The [[children]] are playing outside.', tr: '[[Çocuklar]] dışarıda oynuyor.' },
          { en: 'Many [[people]] use the metro.', tr: 'Birçok [[insan]] metroyu kullanır.' },
          { en: 'Put the sharp [[knives]] in the drawer.', tr: 'Keskin [[bıçakları]] çekmeceye koy.' },
          { en: 'Brush your [[teeth]] twice a day.', tr: '[[Dişlerini]] günde iki kez fırçala.' },
        ],
        not: '[[child → children]], [[man → men]], [[woman → women]] ve [[person → people]] en sık çıkan dört düzensiz çoğuldur.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'En yaygın hataların başında düzensiz çoğullara bir de [[-s]] eklemek gelir. [[childrens]], [[peoples]] veya [[mens]] biçimleri yanlıştır; çünkü [[children]], [[people]] ve [[men]] zaten çoğul kelimelerdir. İkinci sık hata sayıdan sonra çoğul ekini unutmaktır: [[ten minute]] değil, [[ten minutes]] yazılır.\n\nÜçüncü önemli hata [[y]] kuralını her kelimeye uygulamaktır. [[boy]] ve [[toy]] kelimelerinde [[y]] harfinden önce ünlü olduğu için [[boies]] değil [[boys]], [[toies]] değil [[toys]] doğrudur. Dördüncü hata ise İngilizcede sıfatlara çoğul eki koymaktır. Türkçede olduğu gibi İngilizcede de sıfatlar asla çoğul eki almaz: [[greens apples]] yanlış, [[green apples]] doğrudur.',
        ornekler: [
          { en: 'Three [[women]] are waiting at the door.', tr: 'Kapıda üç [[kadın]] bekliyor. (womans değil)' },
          { en: 'The [[children]] are very quiet.', tr: '[[Çocuklar]] çok sakin. (childrens değil)' },
          { en: 'These [[keys]] are mine.', tr: 'Bu [[anahtarlar]] benim. (keies değil)' },
          { en: 'They have [[new]] cars.', tr: 'Onların [[yeni]] arabaları var. (news cars değil)' },
        ],
        not: 'Düzensiz çoğullar zaten çoğuldur; sonlarına asla ikinci bir [[-s]] ekleme.',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: '[[people]] kelimesi Türkçeye bazen [[insan]] gibi tekil çevrilse de İngilizcede çoğul sayılır ve bu anlamda fiili çoğul alır: [[People are friendly here]]. Ayrıca gözlük, pantolon, makas gibi iki parçadan oluşan eşyalar İngilizcede genellikle çoğul kabul edilir: [[glasses]], [[jeans]], [[trousers]], [[scissors]]. Bunlar için [[is]] değil [[are]] kullanılır: [[My glasses are on the table]].\n\nDiğer yandan su, süt, bilgi, para gibi sayılamayan isimler çoğul olmaz: [[waters]] veya [[informations]] denmez. Özetle: genel kural [[-s]], hışırtılı bitişlerde [[-es]], ünsüz + [[y]] bitişinde [[-ies]] ve yaygın düzensizleri ([[men, women, children, people]]) olduğu gibi kullanmaktır.',
        ornekler: [
          { en: '[[People are]] very helpful in this town.', tr: 'Bu kasabada [[insanlar]] çok yardımsever.' },
          { en: 'My [[glasses are]] in my bag.', tr: '[[Gözlüğüm]] çantamda.' },
          { en: 'These [[jeans are]] comfortable.', tr: 'Bu [[kot pantolon]] rahat.' },
          { en: 'There are ten [[fish]] in the tank.', tr: 'Akvaryumda on [[balık]] var.' },
        ],
        not: '[[glasses]], [[jeans]] ve [[scissors]] genellikle çoğul kabul edilir ve [[are]] ile kullanılır.',
      },
    ],
  },

  'there_is': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Türkçede \'var\', İngilizcede \'There is / There are\'',
        metin: 'Türkçede bir yerde bir şeyin bulunduğunu söylemek için genellikle yerle başlar, cümlenin sonuna [[var]] kelimesini koyarız: [[Masada bir lamba var]]. İngilizcede ise bu yapı tam tersi sırayla kurulur. Cümle [[There is]] ya da [[There are]] kalıbıyla başlar, ardından bulunan nesne gelir, yer bilgisi ise çoğu zaman en sonda yer alır.\n\nBurada çok önemli bir ayrıntı vardır: [[There is]] içindeki [[there]] kelimesi [[orada]] demek değildir. Yalnızca [[var]] anlamını kuran giriş sözcüğüdür. Yani [[There is a park near my house]] cümlesinde [[orada]] anlamı yoktur; doğrudan [[Evimin yakınında bir park var]] demektir.',
        ornekler: [
          { en: '[[There is]] a café on this street.', tr: 'Bu sokakta bir kafe [[var]].' },
          { en: '[[There are]] two sofas in the living room.', tr: 'Oturma odasında iki koltuk [[var]].' },
          { en: '[[There is]] a bank near the station.', tr: 'İstasyonun yakınında bir banka [[var]].' },
          { en: '[[There are]] many trees in the park.', tr: 'Parkta birçok ağaç [[var]].' },
        ],
        not: 'Cümle sonundaki yer bilgisini ([[in the room]], [[on the table]]) Türkçedeki gibi başa çekmek zorunda değilsin.',
      },
      {
        baslik: 'Tekil, çoğul ve sayılamayan isimlerle seçim',
        metin: '[[There is]] ile [[There are]] arasındaki seçimi hemen arkadan gelen isim belirler. İsim tekil ve sayılabilir bir şeyse [[There is]] (kısaca [[There\'s]]) kullanılır ve tekil ismin önüne genellikle [[a]], [[an]] ya da [[one]] konur. İsim birden fazlaysa, yani çoğulsa mutlaka [[There are]] kullanılır; [[There are]] yazılı dilde genellikle kısaltılmadan açık yazılır.\n\nSu, süt, ekmek, peynir, şeker, para, zaman gibi tek tek sayılamayan isimler İngilizcede daima tekil gibi davranır. Bu yüzden çoğul eki almazlar ve her zaman [[There is]] ile kullanılırlar. Miktar belirtmek için önlerine [[some]] (biraz) ya da [[a lot of]] (çok) getirilebilir.',
        ornekler: [
          { en: '[[There\'s]] an apple in the fridge.', tr: 'Buzdolabında bir elma [[var]].' },
          { en: '[[There are]] five students in the class.', tr: 'Sınıfta beş öğrenci [[var]].' },
          { en: '[[There is]] some milk in the bottle.', tr: 'Şişede biraz süt [[var]].' },
          { en: '[[There is]] a lot of traffic today.', tr: 'Bugün çok trafik [[var]].' },
        ],
        not: 'Sayılamayan isimlerde ([[water]], [[milk]], [[money]], [[time]]) daima [[There is]] kullan.',
      },
      {
        baslik: 'Olumsuz (\'yok\') ve soru (\'var mı?\') kalıpları',
        metin: 'Bir şeyin bulunmadığını, yani [[yok]] anlamını vermek için [[is]] ve [[are]] kelimelerine [[not]] eklenir: tekil ve sayılamayan isimlerde [[There isn\'t]], çoğul isimlerde [[There aren\'t]] kullanılır. [[Var mı?]] diye sorarken ise fiil en başa geçer: tekil ve sayılamayanlarda [[Is there...?]], çoğullarda [[Are there...?]] biçimi kurulur.\n\nÇoğul ve sayılamayan isimlerle olumlu cümlede [[some]] kullanılırken, olumsuz ve soru cümlelerinde genellikle [[any]] (hiç) tercih edilir. Kısa cevaplar [[Yes, there is]], [[No, there isn\'t]], [[Yes, there are]], [[No, there aren\'t]] şeklindedir. Olumlu kısa cevapta [[Yes, there\'s]] diye kısaltma yapılmaz.',
        ornekler: [
          { en: '[[There isn\'t]] a pharmacy here.', tr: 'Burada eczane [[yok]].' },
          { en: '[[There aren\'t]] any chairs in the hall.', tr: 'Koridorda hiç sandalye [[yok]].' },
          { en: '[[Is there]] any sugar in the jar?', tr: 'Kavanozda hiç şeker [[var mı]]?' },
          { en: '[[Are there]] any good films on tonight? — Yes, [[there are]].', tr: 'Bu akşam güzel film [[var mı]]? — Evet, [[var]].' },
        ],
        not: 'Olumlu cümlede [[some]], olumsuz ve soru cümlesinde [[any]] kullanmak cümleyi doğal kılar.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Türkçe konuşanların en sık düştüğü tuzak [[var]] anlamında [[have]] fiilini kullanmaktır. [[have]] sahiplik bildirir ([[I have a car]]); bir yerde bir şeyin bulunduğunu anlatırken [[In my city has a museum]] denmez, doğrusu [[There is a museum in my city]] olur.\n\nİkinci yaygın hata [[There is]] ile [[It is]] yapılarını karıştırmaktır. Bir şeyin varlığından ilk kez söz ederken [[There is]] kullanılır; aynı şeyi tarif ederken artık [[It is]] kullanılır: [[There is a cat outside. It is black]]. Üçüncü hata ise sayılamayan bir isimle [[There are]] veya [[a]] kullanmaktır: [[There are some water]] yerine [[There is some water]] doğrudur.',
        ornekler: [
          { en: '[[There is]] a big park in our town.', tr: 'Kasabamızda büyük bir park [[var]]. (In our town has değil)' },
          { en: '[[There is]] a note on the desk. [[It is]] for you.', tr: 'Masada bir not [[var]]. [[O]] senin için.' },
          { en: '[[There is]] some bread on the plate.', tr: 'Tabakta biraz ekmek [[var]]. (There are değil)' },
          { en: '[[There are]] three windows in this room.', tr: 'Bu odada üç pencere [[var]]. (There is değil)' },
        ],
        not: 'İlk kez varlığını tanıtırken [[There is / are]], tanıtılmış olanı anlatırken [[It is / They are]] kullan.',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: 'Bir cümlede birden fazla şeyi arka arkaya sayarken günlük İngilizcede fiil genellikle hemen arkasından gelen ilk isme uyum sağlar. Örneğin [[There is a pen and two notebooks on the desk]] cümlesinde ilk isim tekil olduğu için [[is]], [[There are two notebooks and a pen]] cümlesinde ilk isim çoğul olduğu için [[are]] tercih edilir.\n\nİlginç bir nokta da şudur: aynı cümlede hem [[There is]] kalıbı hem de [[orada]] anlamındaki [[there]] yer alabilir: [[There is a seat over there]] (Şurada boş bir yer var). Özetle: tekil ve sayılamayanlarda [[There is / isn\'t / Is there?]], çoğullarda [[There are / aren\'t / Are there?]] kalıbını kullan.',
        ornekler: [
          { en: '[[There is]] a book and two pens in my bag.', tr: 'Çantamda bir kitap ve iki kalem [[var]].' },
          { en: '[[There are]] two pens and a book in my bag.', tr: 'Çantamda iki kalem ve bir kitap [[var]].' },
          { en: '[[There is]] a bakery over [[there]].', tr: '[[Orada]] bir fırın [[var]].' },
          { en: '[[Is there]] a bus stop nearby? — Yes, [[there is]].', tr: 'Yakında otobüs durağı [[var mı]]? — Evet, [[var]].' },
        ],
        not: 'Sıralı listelerde fiili hemen arkasından gelen ilk isme uydurmak günlük İngilizcede en doğal kullanımdır.',
      },
    ],
  },

  'iyelik_sifat': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Türkçede ek, İngilizcede ismin önündeki kelime',
        metin: 'Türkçede bir şeyin kime ait olduğunu ismin sonuna getirdiğimiz iyelik ekleriyle gösteririz: [[telefonum]], [[çantan]], [[evimiz]]. İstersek başına [[benim]], [[senin]] kelimelerini de koyarız ama çoğu zaman sondaki ek tek başına yeterlidir.\n\nİngilizcede ismin sonuna kime ait olduğunu gösteren böyle ekler gelmez. Bunun yerine sahip olan kişiyi gösteren ayrı bir kelime ismin hemen önüne yerleştirilir: [[my phone]], [[your bag]], [[our house]]. Bu kelimelere iyelik sıfatı denir. İyelik sıfatları tek başına kullanılmaz; arkalarından mutlaka bir isim gelmelidir. Ayrıca önlerinde ya da arkalarında [[a]], [[an]] veya [[the]] kullanılmaz.',
        ornekler: [
          { en: 'This is [[my]] phone.', tr: 'Bu [[benim]] telefonum.' },
          { en: 'Where is [[your]] coat?', tr: '[[Senin]] montun nerede?' },
          { en: '[[Our]] apartment is on the third floor.', tr: '[[Bizim]] dairemiz üçüncü katta.' },
          { en: 'I like [[their]] garden.', tr: '[[Onların]] bahçesini seviyorum.' },
        ],
        not: 'İyelik sıfatından sonra mutlaka bir isim gelir: [[my key]], [[your name]], [[our class]].',
      },
      {
        baslik: 'Yedi iyelik sıfatı ve \'onun\' ayrımı',
        metin: 'Her kişi zamirinin kendine karşılık gelen bir iyelik sıfatı vardır: [[I → my]] (benim), [[you → your]] (senin/sizin), [[he → his]] (onun - erkek), [[she → her]] (onun - kadın), [[it → its]] (onun - hayvan/cansız), [[we → our]] (bizim), [[they → their]] (onların).\n\nTürkçe konuşanlar için en önemli nokta [[onun]] karşılığıdır. Türkçede cinsiyet ayrımı olmadığı için erkek, kadın ve eşya için hep [[onun]] deriz. İngilizcede ise sahip olan varlığa bakılır: sahip erkekse [[his]], kadınsa [[her]], hayvan ya da cansız bir nesneyse [[its]] seçilir. Seçimi sahip olunan şey değil, her zaman sahip olan kişi belirler.',
        ornekler: [
          { en: 'Mert is driving [[his]] car.', tr: 'Mert [[kendi]] arabasını sürüyor.' },
          { en: 'Zeynep lost [[her]] umbrella.', tr: 'Zeynep [[şemsiyesini]] kaybetti.' },
          { en: 'The bird is in [[its]] nest.', tr: 'Kuş [[yuvasında]].' },
          { en: 'Ayşe called [[her]] father.', tr: 'Ayşe [[babasını]] aradı.' },
        ],
        not: 'Sahip olunan kişiye değil, sahibe bak: Ayşe\'nin babası [[her father]], Ali\'nin annesi [[his mother]] olur.',
      },
      {
        baslik: 'Sıfatlarla kullanım ve günlük kalıplar',
        metin: 'İyelik sıfatı bir isim tamlamasında diğer tüm sıfatlardan önce gelir. Örneğin [[benim yeni telefonum]] derken önce [[my]], sonra [[new]], en sonda isim bulunur: [[my new phone]]. Aynı şekilde [[her blue eyes]], [[our small kitchen]] kalıpları kurulur. İsim tekil de olsa çoğul da olsa iyelik sıfatının biçimi hiç değişmez: [[my friend]] ve [[my friends]] aynı [[my]] kelimesini kullanır.\n\nİngilizcede vücut parçaları, giysiler, eşyalar ve yakın akrabalar söz konusu olduğunda iyelik sıfatları Türkçeye göre çok daha sık kullanılır. Türkçede [[Ellerini yıka]] ya da kısaca [[Elini yıka]] deriz; İngilizcede [[Wash your hands]], [[Put on your jacket]] gibi iyelik sıfatlı ifadeler tercih edilir.',
        ornekler: [
          { en: 'I love [[my]] new shoes.', tr: 'Yeni [[ayakkabılarımı]] çok seviyorum.' },
          { en: 'Please wash [[your]] hands.', tr: 'Lütfen [[ellerini]] yıka.' },
          { en: 'He left [[his]] keys at home.', tr: '[[Anahtarlarını]] evde unuttu.' },
          { en: 'We visited [[our]] old teacher.', tr: 'Eski [[öğretmenimizi]] ziyaret ettik.' },
        ],
        not: 'İsim çoğul olsa bile iyelik sıfatı değişmez: [[my book]] → [[my books]], [[our car]] → [[our cars]].',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'En sık yapılan ilk hata, iyelik sıfatının yanına [[a / an]] veya [[the]] eklemektir. [[the my house]] ya da [[a her bag]] yanlıştır; çünkü iyelik sıfatı zaten o ismi belirlediği için başka bir tanımlayıcıya gerek kalmaz. Doğrusu [[my house]] ve [[her bag]] olur.\n\nİkinci yaygın hata [[his]] ile [[her]] kelimelerini sahip olunan kişinin cinsiyetine göre seçmektir. Örneğin [[Zeynep ve erkek kardeşi]] derken sahip Zeynep olduğu için [[his brother]] değil, [[her brother]] kullanılır. Üçüncü hata ise çoğul isimlerden önce iyelik sıfatına [[-s]] takmaktır: [[ours friends]] veya [[theirs bags]] yanlıştır. Son olarak [[your]] (senin) ile [[you\'re]] (sen ...sın) ve [[their]] (onların) ile [[they\'re]] (onlar ...lar) yazımlarını karıştırmamaya dikkat et.',
        ornekler: [
          { en: 'That is [[my]] brother.', tr: 'O [[benim]] erkek kardeşim. (the my değil)' },
          { en: 'Ali loves [[his]] mother.', tr: 'Ali [[annesini]] çok sever. (her mother değil)' },
          { en: '[[Our]] friends are waiting.', tr: '[[Arkadaşlarımız]] bekliyor. (Ours friends değil)' },
          { en: 'Is that [[your]] notebook?', tr: 'O [[senin]] defterin mi? (you\'re değil)' },
        ],
        not: 'İyelik sıfatının yanında asla [[a]], [[an]] veya [[the]] kullanılmaz.',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: 'Birden fazla kişiye (onlara), hayvana ya da cansız eşyaya ait bir şeyden söz ediyorsak [[their]] kullanılır. Yani [[its]] kelimesinin çoğulu [[their]] olur: [[The dogs are eating their food]] ya da [[The rooms have their own keys]]. Evcil bir hayvanın cinsiyeti biliniyorsa konuşmada sıcak bir ifade olarak [[his]] veya [[her]] kullanılabilir; ancak genel dilbilgisi kuralı hayvanlar ve eşyalar için [[its]] kullanmaktır.\n\nÖzetle: [[my, your, his, her, its, our, their]] daima bir ismin önünde durur, isim çoğul olsa da değişmez ve [[onun]] için sahibe göre [[his / her / its]] ayrımı yapılır. Bu yedi kelimeyi doğru yerleştirdiğinde günlük konuşmaların büyük bölümünde sahipliği hatasız ifade edersin.',
        ornekler: [
          { en: 'The cats are drinking [[their]] milk.', tr: 'Kediler [[sütlerini]] içiyor.' },
          { en: 'The hotel is famous for [[its]] view.', tr: 'Otel [[manzarasıyla]] ünlü.' },
          { en: 'Both flats have [[their]] own balconies.', tr: 'İki dairenin de [[kendi]] balkonu var.' },
          { en: 'What is [[your]] favourite colour?', tr: '[[Senin]] en sevdiğin renk ne?' },
        ],
        not: 'Çoğul hayvanlar ve çoğul eşyalar için de sahiplik sıfatı [[their]] olur.',
      },
    ],
  },

  'iyelik_s': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'İsimle sahiplik: Türkçedeki \'-in/-nın\' karşılığı',
        metin: 'Türkçede bir şeyin kime ait olduğunu isimle söylerken iki tarafa da ek getiririz: [[Ali\'nin arabası]], [[öğretmenin kitabı]]. Sahip olan isim [[-nin]], sahip olunan şey ise [[-sı]] ekini alır. İngilizcede yapı çok daha kısadır: sahip olan kişi ya da canlı en başta yazılır ve sonuna [[\'s]] eklenir; sahip olunan şey ise hiçbir ek almadan hemen arkadan gelir: [[Ali\'s car]].\n\nBu yapı yalnızca eşyalar için değil, aile ilişkileri, kişisel özellikler ve hatta zaman ifadeleri için de sıkça kullanılır: [[Ayşe\'s sister]], [[the manager\'s decision]], [[today\'s newspaper]]. Sahip olunan isimden önce [[the]] kullanılmaz; çünkü [[\'s]] zaten o ismi belirli hâle getirir.',
        ornekler: [
          { en: 'This is [[Ali\'s]] car.', tr: 'Bu [[Ali\'nin]] arabası.' },
          { en: 'Where is [[Ayşe\'s]] office?', tr: '[[Ayşe\'nin]] ofisi nerede?' },
          { en: 'The [[dog\'s]] name is Pamuk.', tr: '[[Köpeğin]] adı Pamuk.' },
          { en: 'Did you read [[today\'s]] news?', tr: '[[Bugünün]] haberlerini okudun mu?' },
        ],
        not: 'Sıralama Türkçeyle aynıdır: önce sahip + [[\'s]], sonra sahip olunan şey.',
      },
      {
        baslik: 'Tekil, çoğul ve düzensiz isimlerde kesme işareti',
        metin: 'Kesme işaretinin yeri cümledeki sahip sayısını tamamen değiştirir. Tekil bir isimde [[\'s]] eklenir: [[my friend\'s house]] (bir arkadaşımın evi). Sahip zaten [[-s]] ile biten düzenli çoğul bir isimse, ikinci bir [[s]] eklenmez; yalnızca [[s]] harfinin sağına kesme işareti konur: [[my friends\' house]] (arkadaşlarımın evi), [[my parents\' car]] (anne babamın arabası).\n\nAncak [[children]], [[men]], [[women]], [[people]] gibi [[-s]] ile bitmeyen düzensiz çoğullarda kesme işareti tekil gibi [[\'s]] biçiminde konur: [[children\'s books]], [[women\'s clothes]]. İki kişi bir şeye ortak sahipse [[\'s]] yalnızca son isme eklenir ([[Ali and Ece\'s flat]]); ayrı ayrı sahiplerse ikisine de eklenir ([[Ali\'s and Ece\'s bags]]).',
        ornekler: [
          { en: 'The [[student\'s]] bag is blue.', tr: '[[Öğrencinin]] çantası mavi. (tekil)' },
          { en: 'The [[students\']] bags are in the hall.', tr: '[[Öğrencilerin]] çantaları koridorda. (çoğul)' },
          { en: 'These are [[children\'s]] shoes.', tr: 'Bunlar [[çocuk]] ayakkabıları.' },
          { en: 'We visited [[Mert and Zeynep\'s]] new home.', tr: '[[Mert ve Zeynep\'in]] yeni evini ziyaret ettik.' },
        ],
        not: 'Düzenli çoğulda kesme [[s]] harfinden sonra gelir ([[parents\']]), düzensiz çoğulda önce gelir ([[children\'s]]).',
      },
      {
        baslik: 'its mi, it\'s mi? En yaygın yazım tuzağı',
        metin: 'İngilizce öğrenenlerin, hatta ana dili İngilizce olanların bile en çok karıştırdığı ikili [[its]] ve [[it\'s]] kelimeleridir. İkisi de birebir aynı okunur ama görevleri bambaşkadır. Kesme işaretli [[it\'s]] hiçbir zaman sahiplik bildirmez; her zaman [[it is]] (ya da üst seviyelerde [[it has]]) ifadesinin kısaltmasıdır.\n\nKesme işaretsiz [[its]] ise [[onun]] anlamına gelen iyelik sıfatıdır; tıpkı [[his]], [[her]] ve [[our]] gibi kesme işareti almaz. Hangi biçimi yazacağından emin olamadığında çok pratik bir test uygula: cümlede o kelimenin yerine [[it is]] (ya da [[it has]]) koy. Cümle anlamlı oluyorsa [[it\'s]], anlamsız oluyorsa [[its]] doğrudur.',
        ornekler: [
          { en: 'The dog wagged [[its]] tail.', tr: 'Köpek [[kuyruğunu]] salladı.' },
          { en: '[[It\'s]] raining outside.', tr: 'Dışarıda yağmur [[yağıyor]]. (It is)' },
          { en: 'The shop changed [[its]] opening hours.', tr: 'Dükkan [[açılış]] saatlerini değiştirdi.' },
          { en: 'Look at that café; [[it\'s]] very crowded.', tr: 'Şu kafeye bak; [[çok]] kalabalık. (it is)' },
        ],
        not: 'Hızlı kontrol: [[it is]] (ya da [[it has]]) yerine uyuyorsa [[it\'s]], uymuyorsa kesmesiz [[its]] yaz.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Birinci büyük hata [[its]] kelimesine sahiplik eki sanarak kesme işareti koymaktır: [[The cat drank it\'s milk]] yanlıştır, doğrusu [[The cat drank its milk]] olur. İkinci yaygın hata sahip ile sahip olunanın yerini karıştırmaktır; [[car\'s Ali]] değil, [[Ali\'s car]] yazılır.\n\nÜçüncü sık hata, cansız nesnelerin parçaları için gereksiz yere [[\'s]] kullanmaktır. İnsanlar ve hayvanlar için [[\'s]] doğal olsa da cansız nesnelerde genellikle [[of]] yapısı ya da iki ismi yan yana getiren tamlama tercih edilir: [[the table\'s leg]] yerine [[the leg of the table]] veya [[the table leg]] daha doğaldır. Son olarak, düzenli çoğul isimlerde kesme işaretini yanlış yere koymak anlamı tekile çevirir.',
        ornekler: [
          { en: 'The phone lost [[its]] signal.', tr: 'Telefon [[sinyalini]] kaybetti. (it\'s değil)' },
          { en: 'Close [[the door of the room]].', tr: '[[Odanın kapısını]] kapat. (room\'s door değil)' },
          { en: 'My [[parents\']] garden is huge.', tr: '[[Anne babamın]] bahçesi çok büyük. (parent\'s değil)' },
          { en: 'I borrowed [[my sister\'s]] laptop.', tr: '[[Kız kardeşimin]] dizüstü bilgisayarını ödünç aldım.' },
        ],
        not: 'Cansız nesnelerde çoğu zaman [[of]] kalıbı ([[the end of the film]]) [[\'s]] yerine tercih edilir.',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: 'Bir ismin sonundaki [[\'s]] eki her zaman sahiplik anlamına gelmez; bazen [[is]] fiilinin kısaltmasıdır. Örneğin [[Ali\'s a teacher]] cümlesi [[Ali is a teacher]] demektir, oysa [[Ali\'s teacher]] ifadesi [[Ali\'nin öğretmeni]] anlamına gelir. Arkadan [[a / an]], tek başına bir sıfat ya da [[-ing]] fiili geliyorsa o [[\'s]] büyük olasılıkla [[is]] kısaltmasıdır.\n\nAyrıca ev, ofis veya dükkan gibi iyi bilinen yerlerde sahip olunan kelime bazen düşebilir: [[at my aunt\'s]] (teyzemin evinde), [[at the baker\'s]] (fırında). Özetle: tekilde [[\'s]], [[-s]] ile biten çoğulda yalnız [[\']], düzensiz çoğulda [[\'s]]; [[it\'s = it is]], [[its = onun]].',
        ornekler: [
          { en: '[[Ece\'s]] a doctor, and [[Ece\'s]] clinic is nearby.', tr: '[[Ece]] bir doktor ve [[Ece\'nin]] kliniği yakında.' },
          { en: 'We had dinner at [[my uncle\'s]].', tr: 'Akşam yemeğini [[amcamlarda]] yedik.' },
          { en: 'I need to go to [[the chemist\'s]].', tr: '[[Eczaneye]] gitmem gerekiyor.' },
          { en: '[[It\'s]] a nice flat, and [[its]] kitchen is bright.', tr: 'Güzel bir [[daire]] ve [[mutfağı]] aydınlık.' },
        ],
        not: 'İsim + [[\'s]] gördüğünde arkasına bak: isim geliyorsa sahiplik, [[a / an]] veya tek başına sıfat geliyorsa [[is]] kısaltmasıdır.',
      },
    ],
  },

  'zamir': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'İşi yapan (özne) ve işten etkilenen (nesne)',
        metin: 'Türkçede [[ben]] kelimesi cümledeki görevine göre sonuna hâl ekleri alır: işi yapıyorsa [[ben]], işten etkileniyorsa [[beni]], [[bana]], [[bende]], [[benden]] olur. Kelimenin kökü çoğunlukla aynı kalır, sonuna ekler gelir.\n\nİngilizcede ise isimlerin ve zamirlerin sonuna böyle hâl ekleri eklenmez. Bunun yerine ismin yerini tutan zamirin kendisi biçim değiştirir. Eylemi yapan kişi için [[özne zamiri]] kullanılır ve fiilden önce yazılır. Eylemden etkilenen kişi için [[nesne zamiri]] kullanılır ve fiilden sonra yazılır. Bu iki grubu net biçimde ayırmak, A1 seviyesinde anlaşılır cümle kurmanın temel taşlarından biridir.',
        ornekler: [
          { en: '[[I]] called Ali, and Ali called [[me]].', tr: '[[Ben]] Ali\'yi aradım ve Ali [[beni]] aradı.' },
          { en: '[[She]] knows [[him]] from school.', tr: '[[O]], [[onu]] okuldan tanıyor.' },
          { en: '[[We]] invited [[them]] to dinner.', tr: '[[Biz]], [[onları]] yemeğe davet ettik.' },
          { en: '[[He]] helped [[us]] yesterday.', tr: '[[O]], dün [[bize]] yardım etti.' },
        ],
        not: 'Fiil bir sınır çizgisidir: fiilden önce özne zamiri, fiilden sonra nesne zamiri kullanılır.',
      },
      {
        baslik: 'Özne ve nesne zamirlerinin tam karşılıkları',
        metin: 'İngilizcede yedi özne zamirinin yedi nesne karşılığı vardır: [[I → me]], [[you → you]], [[he → him]], [[she → her]], [[it → it]], [[we → us]], [[they → them]]. Bu tablo dikkatle incelendiğinde güzel bir kolaylık görülür: [[you]] ve [[it]] her iki konumda da aynı kalır, hiç değişmez.\n\nDeğişen beş çifti ise cümle içinde bolca tekrar ederek oturtmak gerekir: [[I / me]], [[he / him]], [[she / her]], [[we / us]], [[they / them]]. Türkçede [[onu]] ve [[ona]] aynı İngilizce nesne zamiriyle karşılanır; yani [[I saw him]] (Onu gördüm) ve [[I gave him a book]] (Ona bir kitap verdim) cümlelerinin ikisinde de [[him]] kullanılır.',
        ornekler: [
          { en: 'Can [[you]] hear [[me]]?', tr: '[[Sen]] [[beni]] duyabiliyor musun?' },
          { en: 'I like this song. I play [[it]] every day.', tr: 'Bu şarkıyı seviyorum. [[Onu]] her gün çalıyorum.' },
          { en: 'They are my cousins. I see [[them]] on Sundays.', tr: 'Onlar kuzenlerim. [[Onları]] pazar günleri görürüm.' },
          { en: 'Give [[her]] the keys, please.', tr: 'Lütfen anahtarları [[ona]] ver.' },
        ],
        not: '[[you]] ve [[it]] özne de olsa nesne de olsa değişmez; diğer beş zamir mutlaka biçim değiştirir.',
      },
      {
        baslik: 'Edatlardan sonra daima nesne zamiri gelir',
        metin: 'Nesne zamirleri yalnızca fiillerin hemen arkasında kullanılmaz. İngilizcede [[with]] (ile), [[for]] (için), [[to]] (-e/-a), [[from]] (-den), [[at]] (-e/-de) ve [[about]] (hakkında) gibi edatlardan sonra gelen zamirler de her zaman nesne biçiminde olur.\n\nTürkçede [[benimle]], [[onun için]], [[bize]] gibi eklerle anlattığımız bu ilişkiler, İngilizcede [[edat + nesne zamiri]] kalıbıyla kurulur: [[with me]], [[for him]], [[to us]], [[about them]]. Kısacası bir zamir cümlenin öznesi değilse, hele bir edatın arkasında duruyorsa, mutlaka nesne zamiri seçilmelidir.',
        ornekler: [
          { en: 'Come [[with me]] to the market.', tr: '[[Benimle]] markete gel.' },
          { en: 'This gift is [[for her]].', tr: 'Bu hediye [[onun için]].' },
          { en: 'Please write [[to us]] soon.', tr: 'Lütfen yakında [[bize]] yaz.' },
          { en: 'Everyone is talking [[about him]].', tr: 'Herkes [[onun hakkında]] konuşuyor.' },
        ],
        not: '[[with]], [[for]], [[to]], [[from]], [[at]], [[about]] gibi edatlardan sonra daima [[me, him, her, us, them]] gelir.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'En sık yapılan hata, fiilden sonra ya da edattan sonra özne zamiri kullanmaktır. [[She likes I]], [[Call he]] veya [[Sit next to we]] cümleleri yanlıştır; doğruları [[She likes me]], [[Call him]] ve [[Sit next to us]] olmalıdır.\n\nİkinci yaygın hata, iyelik sıfatı ile nesne zamirini karıştırmaktır. [[her]] kelimesi şans eseri iki grupta da aynıdır ([[her bag]] / [[I saw her]]), ancak erkek için durum farklıdır: [[his]] iyelik bildirir ([[his bag]]), nesne zamiri olarak kullanılmaz; nesne zamiri [[him]] olur ([[I saw him]]). Üçüncü hata ise cümle başında nesne zamiri kullanmaktır: [[Me and Ali went out]] günlük konuşmada duyulsa da doğru dilbilgisi [[Ali and I went out]] biçimidir.',
        ornekler: [
          { en: 'I saw [[him]] at the bus stop.', tr: '[[Onu]] otobüs durağında gördüm. (saw his değil)' },
          { en: 'Wait for [[us]] at the gate.', tr: 'Kapıda [[bizi]] bekle. (for we değil)' },
          { en: '[[Ali and I]] work together.', tr: '[[Ali ve ben]] birlikte çalışıyoruz. (Me and Ali değil)' },
          { en: 'The teacher thanked [[them]].', tr: 'Öğretmen [[onlara]] teşekkür etti. (thanked they değil)' },
        ],
        not: '[[his]] arkasında isim ister ([[his car]]), [[him]] ise tek başına nesne olur ([[call him]]).',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: '[[and]] ile iki kişi yan yana geldiğinde özne mi nesne mi seçeceğini anlamak için çok basit bir yöntem vardır: diğer ismi zihninden sil ve cümleyi tek zamirle oku. Örneğin [[They invited Zeynep and ___]] cümlesinde [[Zeynep and]] kısmını çıkarırsan [[They invited me]] kalır; demek ki doğrusu [[Zeynep and me]] olur. [[Zeynep and ___ went home]] cümlesinde ise [[I went home]] kaldığı için [[Zeynep and I]] doğrudur.\n\nAyrıca kısa tek kelimelik cevaplarda günlük İngilizcede nesne zamiri kullanılır: [[Who wants coffee?]] — [[Me!]] (daha resmi hâli: [[I do]]). Özetle: fiilden önce özne ([[I, he, she, we, they]]), fiilden ve edattan sonra nesne ([[me, him, her, us, them]]) kullan.',
        ornekler: [
          { en: 'She emailed [[Mert and me]].', tr: '[[Mert\'e ve bana]] e-posta gönderdi.' },
          { en: '[[Mert and I]] replied quickly.', tr: '[[Mert ve ben]] hızlıca yanıt verdik.' },
          { en: 'Who broke the cup? — [[Me]], sorry!', tr: 'Bardağı kim kırdı? — [[Ben]], üzgünüm!' },
          { en: 'That message is between [[you and me]].', tr: 'Bu mesaj [[seninle benim]] aramızda.' },
        ],
        not: 'İki kişili ifadelerde diğer ismi çıkarıp dene; doğru zamir kendiliğinden ortaya çıkar.',
      },
    ],
  },

  'emir': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Emir cümlesi nerelerde kullanılır?',
        metin: 'Adı [[emir cümlesi]] olsa da bu yapı yalnızca sert talimat vermek için kullanılmaz. Günlük İngilizcede yol tarif ederken, yemek tarifi verirken, arkadaşımıza öneride bulunurken, uyarı yaparken ve hatta iyi dilek söylerken sürekli bu yapıyı kullanırız. [[Turn left]] (Sola dön), [[Watch out!]] (Dikkat et!) ve [[Have a nice weekend!]] (İyi hafta sonları!) cümlelerinin hepsi birer emir cümlesidir.\n\nTürkçede birine bir şey yapmasını söylerken özneyi yazmadan doğrudan fiili kullanırız: [[Kapıyı aç]], [[Buraya gel]]. İngilizcede de mantık birebir aynıdır: cümlenin başına [[you]] yazılmaz, cümle doğrudan fiilin yalın (eksiz) hâliyle başlar.',
        ornekler: [
          { en: '[[Open]] the window, please.', tr: 'Lütfen pencereyi [[aç]].' },
          { en: '[[Turn]] right at the corner.', tr: 'Köşeden sağa [[dön]].' },
          { en: '[[Have]] a great trip!', tr: 'Harika bir yolculuk [[geçir]]!' },
          { en: '[[Wash]] the tomatoes first.', tr: 'Önce domatesleri [[yıka]].' },
        ],
        not: 'Emir cümlesi hem tek bir kişiye (sen) hem de bir gruba (siz) aynı biçimde söylenir.',
      },
      {
        baslik: 'Olumlu ve olumsuz emir: Fiil yalın, yasakta Don\'t',
        metin: 'Olumlu emir kurmak İngilizcenin en kolay yapılarından biridir: fiili hiçbir ek olmadan, sözlükteki yalın hâliyle cümlenin en başına koyarsın. Fiile [[-s]], [[-ing]], [[-ed]] ya da başına [[to]] eklenmez: [[Sit down]], [[Close the door]], [[Read page ten]].\n\nTürkçede bir şeyi yasaklarken fiilin içine [[-me / -ma]] eki getiririz: [[Dokunma]], [[Koşma]]. İngilizcede ise olumsuz emir kurmak için fiilin en başına [[Don\'t]] getirilir ve fiil yine yalın kalır: [[Don\'t touch it]], [[Don\'t run]]. Resmi tabelalarda, sınav yönergelerinde ya da yazılı uyarılarda [[Don\'t]] yerine açık biçimi olan [[Do not]] sıkça görülür.',
        ornekler: [
          { en: '[[Sit]] down and relax.', tr: '[[Otur]] ve rahatla.' },
          { en: '[[Don\'t touch]] the wet paint.', tr: 'Islak boyaya [[dokunma]].' },
          { en: '[[Don\'t forget]] your umbrella.', tr: 'Şemsiyeni [[unutma]].' },
          { en: '[[Do not]] enter this room.', tr: 'Bu odaya [[girmeyiniz]].' },
        ],
        not: 'Hem olumlu hem olumsuz emirde fiil her zaman yalın kalır: [[Don\'t open]], [[Don\'t go]].',
      },
      {
        baslik: 'Kibar rica, \'Be\' ile emir ve \'Let\'s\' önerisi',
        metin: 'Tek başına söylenen bir emir bazen kaba ya da fazla sert gelebilir. Bunu yumuşatıp kibar bir ricaya çevirmek için cümlenin başına ya da sonuna [[please]] eklenir: [[Please wait here]] ya da [[Pass me the water, please]]. Sona eklediğinde önüne virgül konur.\n\nBirinden dikkatli, sabırlı ya da sakin olmasını isterken sıfatın önüne mutlaka yalın [[Be]] getirilir; asla [[Am / Is / Are]] kullanılmaz: [[Be careful!]], [[Be patient]], [[Don\'t be late!]]. Konuşmacının da dâhil olduğu [[Haydi yapalım]] anlamındaki öneriler için ise [[Let\'s + yalın fiil]] (olumsuzda [[Let\'s not + yalın fiil]]) kalıbı kullanılır.',
        ornekler: [
          { en: '[[Please]] close the door.', tr: '[[Lütfen]] kapıyı kapat.' },
          { en: '[[Be]] careful on the icy road!', tr: 'Buzlu yolda dikkatli [[ol]]!' },
          { en: '[[Don\'t be]] afraid to ask.', tr: 'Sormaktan [[korkma]].' },
          { en: '[[Let\'s]] take a short break.', tr: '[[Haydi]] kısa bir mola verelim.' },
        ],
        not: 'Sıfatla "ol" anlamında emir verirken [[am / is / are]] yerine yalın [[Be]] kullanılır: [[Be quiet]], [[Don\'t be shy]].',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Türkçe konuşanların en sık yaptığı hatalardan biri olumsuz emirde [[Don\'t]] yerine [[No]] veya [[Not]] kullanmaktır. [[No smoke!]] ya da [[Not open the box]] yanlıştır; doğrusu [[Don\'t smoke!]] ve [[Don\'t open the box]] olmalıdır. (Tabelalardaki [[No parking]] gibi kalıplar fiil değil, isimleşmiş yasak başlıklarıdır.)\n\nİkinci hata emir cümlesinin başına gereksiz yere [[You]] eklemektir; normal bir yönerge ya da ricada [[You sit down]] yerine [[Sit down]] denir. Üçüncü hata fiilin önüne [[to]] koymak ([[To come here]] yanlış), dördüncü hata ise [[be]] fiilini çekimlemektir: [[Are ready!]] yerine [[Be ready!]] kullanılır.',
        ornekler: [
          { en: '[[Don\'t park]] in front of the gate.', tr: 'Kapının önüne [[park etme]]. (No park değil)' },
          { en: '[[Come]] here for a second.', tr: 'Bir saniye buraya [[gel]]. (To come değil)' },
          { en: '[[Be]] polite to the guests.', tr: 'Misafirlere nazik [[ol]]. (Are polite değil)' },
          { en: '[[Don\'t worry]], everything is fine.', tr: '[[Endişelenme]], her şey yolunda. (Not worry değil)' },
        ],
        not: 'Fiille yasak kurarken [[No]] veya [[Not]] değil, [[Don\'t]] (veya resmi dilde [[Do not]]) kullan.',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: '[[Always]] (her zaman) ve [[Never]] (asla) zarfları emir cümlesinin en başına gelerek güçlü bir tavsiye ya da kesin bir yasak anlatır: [[Always check your bags]], [[Never give up!]]. Burada dikkat edilmesi gereken nokta şudur: [[Never]] zaten olumsuz anlam taşıdığı için yanında asla [[Don\'t]] kullanılmaz; [[Don\'t never]] yanlıştır.\n\nAyrıca [[Let\'s]] kalıbının olumsuzunda [[don\'t]] değil [[Let\'s not]] kullanılır: [[Let\'s not wait here]]. Özetlemek gerekirse: olumlu emirde [[yalın fiil]], olumsuzda [[Don\'t + yalın fiil]], sıfatla kurulan emirlerde [[Be / Don\'t be + sıfat]] kullan; kibar ricada ise [[please]] ekle.',
        ornekler: [
          { en: '[[Always]] wear your seatbelt.', tr: 'Emniyet kemerini [[her zaman]] tak.' },
          { en: '[[Never]] leave your bag unattended.', tr: 'Çantanı [[asla]] başıboş bırakma.' },
          { en: '[[Let\'s not]] go out in this rain.', tr: 'Bu yağmurda dışarı [[çıkmayalım]].' },
          { en: 'Take your time, [[please]].', tr: 'Acele etme, [[lütfen]].' },
        ],
        not: '[[Never]] tek başına olumsuzluk verir; önüne asla [[Don\'t]] koyma.',
      },
    ],
  },

  'soru_kelime': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Soru kelimesi cümlenin en başında',
        metin: 'Türkçede soru kelimesi cümlenin ortasında, çoğu zaman fiilin hemen önünde durur: [[Sen nerede yaşıyorsun?]], [[Dükkân saat kaçta açılıyor?]]. Cümleye kişiyle başlayıp soru kelimesini araya yerleştirmek Türkçede çok doğaldır.\n\nİngilizcede ise temel kural şudur: [[What]], [[Where]], [[Who]], [[When]], [[Why]] gibi soru kelimeleri doğrudan bilgi sorularında cümlenin EN BAŞINA gider. Soru kelimesini başa almak tek başına yetmez; genellikle arkasından İngilizcenin standart soru sırası, yani yardımcı fiil veya [[be]] fiili ve ardından özne gelir. Bu düzeni kavradığında her türlü bilgi sorusunu hatasız kurabilirsin.',
        ornekler: [
          { en: '[[Where]] do you live?', tr: '[[Nerede]] yaşıyorsun?' },
          { en: '[[Who]] is that woman?', tr: 'Şu kadın [[kim]]?' },
          { en: '[[What]] does he want?', tr: 'O [[ne]] istiyor?' },
          { en: '[[When]] are the exams?', tr: 'Sınavlar [[ne zaman]]?' },
        ],
        not: 'İngilizcede bilgi sorusu kurarken önce soru kelimesini en başa koy, sonra normal soru sırasını ekle.',
      },
      {
        baslik: 'Temel soru kelimeleri ve sordukları bilgiler',
        metin: 'Öğrenmek istediğin bilgiye göre cümlenin başına gelen kelime değişir. [[What]] (ne) nesne, iş veya genel bilgi sorar. [[Where]] (nerede / nereye) yer ve yön sorar. [[When]] (ne zaman) gün, ay, yıl gibi zaman bilgisi ister. [[Who]] (kim) kişi sorar. [[Why]] (neden / niçin) sebep sorar ve cevabı genellikle [[Because...]] ile başlar.\n\nBunlara ek olarak [[How]] (nasıl) durum ya da yöntem sorar; [[Which]] (hangi) ise sınırlı seçenekler arasından seçim ister: [[Which bus goes to Kadıköy?]]. Bu temel kelimeleri netleştirmek, duyduğun ya da okuduğun bir sorunun senden tam olarak hangi bilgiyi istediğini anında anlamanı sağlar.',
        ornekler: [
          { en: '[[What]] is your job?', tr: 'Mesleğin [[ne]]?' },
          { en: '[[Where]] are my keys?', tr: 'Anahtarlarım [[nerede]]?' },
          { en: '[[Why]] are you smiling? — [[Because]] I passed!', tr: '[[Neden]] gülümsüyorsun? — [[Çünkü]] geçtim!' },
          { en: '[[Which]] colour do you prefer?', tr: '[[Hangi]] rengi tercih edersin?' },
        ],
        not: '[[What]] geniş seçeneklerde, [[Which]] ise sınırlı ve belirli seçeneklerde kullanılır.',
      },
      {
        baslik: 'İki temel kalıp: \'be\' ile ve \'do / does\' ile soru',
        metin: 'Soru kelimesinden sonra hangi kelimenin geleceğini cümlede bir hareket fiili olup olmaması belirler. Cümlede eylem yoksa, yani isim, sıfat ya da yer soruyorsan [[am / is / are]] gelir. Kalıp şöyledir: [[Soru kelimesi + am / is / are + özne?]] ([[Where is Ali?]], [[How are you?]]).\n\nCümlede [[live]], [[work]], [[go]], [[like]] gibi bir eylem varsa geniş zamanda [[do]] veya [[does]] yardımcı fiili kullanılır. Kalıp şöyledir: [[Soru kelimesi + do / does + özne + yalın fiil?]]. Özne [[I, you, we, they]] ise [[do]], [[he, she, it]] ya da tekil isimse [[does]] seçilir ve [[does]] varken asıl fiil yalın kalır.',
        ornekler: [
          { en: 'Where [[is]] the nearest pharmacy?', tr: 'En yakın eczane [[nerede]]?' },
          { en: 'What [[do]] you eat for breakfast?', tr: 'Kahvaltıda [[ne]] yersin?' },
          { en: 'Where [[does]] your brother work?', tr: 'Erkek kardeşin [[nerede]] çalışıyor?' },
          { en: 'When [[does]] the train arrive?', tr: 'Tren [[ne zaman]] varıyor?' },
        ],
        not: 'Eylem yoksa [[am / is / are]], geniş zamanda eylem varsa [[do / does]] + yalın fiil kullan.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'En yaygın birinci hata, Türkçe söz dizimini koruyup soru kelimesini ortaya ya da sona koymaktır: [[You go where?]] yerine [[Where do you go?]] denir. İkinci çok sık hata eylem cümlelerinde [[do]] veya [[does]] kelimesini atlamaktır: [[What you do?]] yanlıştır, doğrusu [[What do you do?]] olur.\n\nÜçüncü hata [[does]] kullandıktan sonra ana fiile hâlâ [[-s]] eklemektir: [[Where does she lives?]] değil, [[Where does she live?]] doğrudur; çünkü [[-s]] görevini [[does]] üstlenmiştir. Dördüncü hata ise [[be]] ile [[do / does]] yapılarını aynı soruda birleştirmektir: [[Why do you are tired?]] yerine [[Why are you tired?]] yazılır.',
        ornekler: [
          { en: 'What [[do]] you want to drink?', tr: 'Ne içmek [[istiyorsun]]? (What you want değil)' },
          { en: 'Where [[does]] he [[live]]?', tr: 'O nerede [[yaşıyor]]? (does he lives değil)' },
          { en: 'Why [[are]] they late?', tr: 'Onlar neden [[geç]]? (do they are değil)' },
          { en: 'Who [[is]] your English teacher?', tr: 'İngilizce öğretmenin [[kim]]? (Your teacher is who değil)' },
        ],
        not: '[[does]] geldiğinde asıl fiildeki [[-s]] düşer: [[does she work]], [[does it cost]].',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: '[[What]] kelimesi tek başına [[ne]] demek olsa da yanına bir isim alarak daha kesin sorular kurabilir: [[What time]] (saat kaç / saat kaçta), [[What colour]] (ne renk), [[What kind of]] (ne tür). Bu kalıplarda soru kelimesi ve yanındaki isim ayrılmaz bir blok hâlinde en başta durur: [[What time does the lesson start?]].\n\nAyrıca [[Who]] ile bazen doğrudan işi yapan özneyi sorarız; bu özel durumda araya [[do / does]] girmez ve fiil tekil gibi çekimlenir: [[Who lives here?]] (Burada kim yaşıyor?). Özetle: soru kelimesini en başa koy, eylem yoksa [[am / is / are]], geniş zamanda eylem varsa [[do / does + özne + yalın fiil]] sırasını izle.',
        ornekler: [
          { en: '[[What time]] does the bank open?', tr: 'Banka [[saat kaçta]] açılıyor?' },
          { en: '[[What kind of]] music do you like?', tr: '[[Ne tür]] müzik seversin?' },
          { en: '[[What colour]] is your new bag?', tr: 'Yeni çantan [[ne renk]]?' },
          { en: '[[Who]] knows the answer?', tr: 'Cevabı [[kim]] biliyor?' },
        ],
        not: '[[What time]] ve [[What colour]] gibi ikili ifadeler parçalanmadan cümlenin en başında birlikte durur.',
      },
    ],
  },

  'how_soru': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Tek bir \'How\', pek çok farklı soru',
        metin: 'Türkçede [[kaç tane]], [[ne kadar]], [[ne sıklıkla]], [[ne kadar süre]] ya da [[ne kadar uzak]] diye sorarken birbirinden tamamen farklı sözcükler kullanırız. İngilizcede ise bu soruların tamamı [[How]] kelimesiyle başlar. [[How]] tek başına [[nasıl]] anlamına gelir; ancak yanına bir sıfat ya da zarf aldığında bambaşka ölçü ve miktar soruları üretir.\n\nBu kalıplarda [[How]] ve yanındaki sözcük (hatta bazen ilgili isim) tek bir soru grubu gibi cümlenin en başında birlikte durur. Hemen arkalarından daha önce öğrendiğin soru sırası gelir: eylem yoksa [[am / is / are]], geniş zamanda eylem varsa [[do / does + özne + yalın fiil]].',
        ornekler: [
          { en: '[[How often]] do you go to the gym?', tr: 'Spor salonuna [[ne sıklıkla]] gidersin?' },
          { en: '[[How many]] languages do you speak?', tr: '[[Kaç]] dil konuşuyorsun?' },
          { en: '[[How long]] is the film?', tr: 'Film [[ne kadar sürüyor]]?' },
          { en: '[[How far]] is the airport from here?', tr: 'Havaalanı buradan [[ne kadar uzak]]?' },
        ],
        not: '[[How]] ve yanındaki kelimeyi asla ayırma; ikisi birlikte en başta durur.',
      },
      {
        baslik: 'How many mi, How much mı?',
        metin: 'Hem [[How many]] hem de [[How much]] miktar sorar ama aralarında çok net bir ayrım vardır. [[How many]] (kaç tane) tek tek sayabildiğimiz isimlerle kullanılır ve isimle kullanıldığında hemen arkasına çoğul bir isim gelir: [[How many rooms]], [[How many cousins]]. Bu ikili parça cümlenin en başında birlikte yer alır.\n\n[[How much]] (ne kadar) ise su, kahve, şeker, zaman, para gibi tek tek sayılamayan isimlerle kullanılır: [[How much coffee do you drink?]]. Ayrıca [[How much]] fiyat sormanın en temel yoludur; bu kullanımda isim olmadan doğrudan [[How much is...?]] (tekil) ya da [[How much are...?]] (çoğul) biçiminde sorulur.',
        ornekler: [
          { en: '[[How many]] brothers do you have?', tr: '[[Kaç]] erkek kardeşin var?' },
          { en: '[[How much]] water do you drink a day?', tr: 'Günde [[ne kadar]] su içersin?' },
          { en: '[[How much]] is this jacket?', tr: 'Bu ceket [[ne kadar]]?' },
          { en: '[[How much]] are these apples?', tr: 'Bu elmalar [[ne kadar]]?' },
        ],
        not: 'Sayılabilen çoğul isimle [[How many]], sayılamayan isimle ve fiyat sorarken [[How much]] kullan.',
      },
      {
        baslik: 'Sıklık, süre ve mesafe: How often, How long, How far',
        metin: 'Günlük sohbetlerde en çok kullanılan üç ölçü sorusu sıklık, süre ve mesafe sorularıdır. [[How often]] bir eylemin ne aralıklarla yapıldığını sorar; cevabında [[every day]], [[twice a week]], [[sometimes]], [[never]] gibi sıklık ifadeleri gelir.\n\n[[How long]] bir işin ya da etkinliğin ne kadar sürdüğünü sorar (nesnelerin fiziksel uzunluğunu da sorabilir); cevabında [[two hours]], [[twenty minutes]], [[three days]] gibi süre ifadeleri bulunur. [[How far]] ise iki nokta arasındaki uzaklığı sorar; cevabı [[five kilometres]] ya da [[ten minutes on foot]] gibi mesafe bildirir. Üçü de cümlenin en başında durur.',
        ornekler: [
          { en: '[[How often]] do you visit your grandparents?', tr: 'Büyükanneni ve büyükbabanı [[ne sıklıkla]] ziyaret edersin?' },
          { en: '[[How long]] does the bus ride take?', tr: 'Otobüs yolculuğu [[ne kadar sürer]]?' },
          { en: '[[How far]] is your office from home?', tr: 'Ofisin evden [[ne kadar uzak]]?' },
          { en: '[[How often]] does the ferry leave?', tr: 'Vapur [[ne sıklıkla]] kalkıyor?' },
        ],
        not: '[[How often]] = ne sıklıkla / ne aralıkla, [[How long]] = ne kadar süre, [[How far]] = ne kadar mesafe.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Bu konuda en sık yapılan hata [[money]] ve [[time]] gibi kelimeleri Türkçedeki [[kaç para]] mantığıyla sayılabilir sanıp [[How many money?]] demektir. İngilizcede [[money]] ve zaman anlamındaki [[time]] sayılamayan isimlerdir; bu yüzden [[How much money?]] ve [[How much time?]] denir (ama [[How many liras?]] ya da [[How many hours?]] sayılabilir olduğu için doğrudur).\n\nİkinci yaygın hata [[How many]] sonrasında ismi tekil bırakmaktır: [[How many book do you have?]] yanlış, [[How many books do you have?]] doğrudur. Üçüncü hata ise [[How many]] ile ismi birbirinden ayırmaktır: [[How many do you have cats?]] yerine [[How many cats do you have?]] yazılmalıdır. Fiyat sorarken de asla [[How many is this?]] denmez.',
        ornekler: [
          { en: '[[How much time]] do we have left?', tr: '[[Ne kadar zamanımız]] kaldı? (How many time değil)' },
          { en: '[[How many hours]] do you sleep?', tr: '[[Kaç saat]] uyursun? (How many hour değil)' },
          { en: '[[How many pets]] does she have?', tr: 'Onun [[kaç evcil hayvanı]] var? (How many does she have pets değil)' },
          { en: '[[How much]] is a ticket to Ankara?', tr: 'Ankara\'ya bir bilet [[ne kadar]]? (How many değil)' },
        ],
        not: '[[How many + çoğul isim]] ve [[How much + sayılamayan isim]] blokları parçalanmaz.',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: '[[How]] yalnızca bu beş kalıpla sınırlı değildir; yanına neredeyse her ölçü sıfatını alarak yeni sorular kurabilir: [[How old]] (kaç yaşında), [[How tall]] (boyu kaç), [[How big]] (ne kadar büyük), [[How fast]] (ne kadar hızlı), [[How heavy]] (ne kadar ağır). Örneğin [[How old are you?]] kalıbı da aslında bu kuralın bir örneğidir.\n\nAyrıca [[How long]] ile [[How often]] kelimelerini karıştırmamaya özen göster: [[How long do you study?]] (Ne kadar süre çalışırsın? — [[Two hours]]) ile [[How often do you study?]] (Ne sıklıkla çalışırsın? — [[Every day]]) bambaşka sorular sorar. Özetle: ölçmek istediğin şeye göre [[How + sıfat/zarf]] bloğunu en başa koy ve arkasına doğru soru sırasını getir.',
        ornekler: [
          { en: '[[How old]] is your younger brother?', tr: 'Küçük kardeşin [[kaç yaşında]]?' },
          { en: '[[How tall]] is that building?', tr: 'Şu bina [[ne kadar yüksek]]?' },
          { en: '[[How long]] do you study each evening?', tr: 'Her akşam [[ne kadar süre]] çalışırsın?' },
          { en: '[[How big]] is your new kitchen?', tr: 'Yeni mutfağın [[ne kadar büyük]]?' },
        ],
        not: 'Yaş, boy, hız, büyüklük gibi pek çok ölçü sorusu [[How + sıfat]] kalıbıyla kurulur.',
      },
    ],
  },
  'gecmis_soru': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Geçmişte bilgi sormak neden farklıdır?',
        metin: 'Günlük hayatta başkalarının dün ne yaptığını, bir yere ne zaman gittiğini, tatilde nerede kaldığını ya da bir eşyayı kaça aldığını sormak için geçmiş zamanlı bilgi sorularına ihtiyaç duyarız. Türkçede "Dün nereye gittin?" derken soru kelimesi cümlenin ortasında durabilir ve geçmiş zaman eki (-di) fiilin sonuna yapışır. Bu yüzden geçmiş anlamını fiilin kendisinden hemen anlarız.\n\nİngilizcede ise düzen bambaşkadır. Soru kelimesi genellikle cümlenin en başına gelir. Eylem fiillerinde geçmiş zaman yükünü fiil değil, çoğu zaman soru kelimesinden hemen sonra gelen [[did]] yardımcı fiili taşır. Böylece karşıdaki kişi daha cümlenin ikinci kelimesinde sorunun geçmişle ilgili olduğunu hemen kavrar ve iletişim çok daha akıcı hâle gelir.',
        ornekler: [
          { en: '[[Where did]] you go yesterday?', tr: 'Dün [[nereye]] gittin?' },
          { en: '[[What did]] she eat for lunch?', tr: 'Öğle yemeğinde [[ne]] yedi?' },
          { en: '[[When did]] they arrive in Ankara?', tr: 'Ankara\'ya [[ne zaman]] vardılar?' },
          { en: '[[Why did]] he leave early?', tr: '[[Neden]] erken ayrıldı?' },
        ],
        not: 'Türkçede geçmiş eki fiilin sonundadır; İngilizcede ise cümlenin başındaki [[did]] kelimesindedir.',
      },
      {
        baslik: 'Altın formül: Soru kelimesi + did + özne + yalın fiil',
        metin: 'Geçmişte bilgi sorusu kurmanın sırası neredeyse hiç değişmez: [[Soru kelimesi + did + özne + yalın fiil]]. Geniş zamanda özneye göre do ve does arasında seçim yapman gerekirken geçmiş zamanda işin çok daha kolaydır. Özne I, you, he, she, it, we ya da they olsun, bütün özneler için tek bir yardımcı fiil kullanılır: [[did]].\n\nBuradaki en kritik kural asıl fiilin hâlidir. Cümlede [[did]] zaten geçmiş zamanı gösterdiği için fiil ikinci hâline (went, ate, saw, worked) geçmez; her zaman birinci yani [[yalın]] hâlinde (go, eat, see, work) kalır. İngilizcede aynı eylem için iki ayrı kelimeye geçmiş zaman yükü verilmez; [[did]] geldiği anda fiil üzerindeki tüm ekler düşer.',
        ornekler: [
          { en: 'What [[did]] you [[buy]] at the market?', tr: 'Marketten ne [[satın aldın]]?' },
          { en: 'Where [[did]] he [[work]] last year?', tr: 'Geçen yıl nerede [[çalıştı]]?' },
          { en: 'How [[did]] they [[travel]] to Izmir?', tr: 'İzmir\'e nasıl [[seyahat ettiler]]?' },
          { en: 'When [[did]] the film [[start]]?', tr: 'Film ne zaman [[başladı]]?' },
        ],
        not: 'Yardımcı fiil olarak [[did]] kullandığın her yerde asıl fiili [[yalın]] hâlde bırak.',
      },
      {
        baslik: 'Soru kelimeleri ve How many / How much ayrımı',
        metin: 'Temel soru kelimelerini tam anlamlarıyla bilmek doğru soru kurmanı sağlar: [[What]] (ne), [[Where]] (nerede/nereye), [[When]] (ne zaman), [[Who]] (kim), [[Why]] (neden) ve [[How]] (nasıl). Ayrıca [[What time]] (saat kaçta) gibi ikili kalıplar da tek bir soru öbeği gibi cümlenin en başında yer alır ve hemen ardından [[did]] gelir.\n\nMiktar ve fiyat sorarken [[How many]] ile [[How much]] ayrımına dikkat etmelisin. Sayılabilen çoğul isimlerle [[How many]] kullanılır ve isim hemen arkasına gelir (How many books did you read?). Sayılamayan isimlerle ve bir şeyin fiyatını sorarken ise [[How much]] seçilir (How much water did you drink? / How much did it cost?).',
        ornekler: [
          { en: '[[How many]] emails did you send yesterday?', tr: 'Dün [[kaç tane]] e-posta gönderdin?' },
          { en: '[[How much]] money did she spend?', tr: '[[Ne kadar]] para harcadı?' },
          { en: '[[How much]] did the ticket cost?', tr: 'Bilet [[ne kadara]] mal oldu?' },
          { en: '[[What time]] did you wake up this morning?', tr: 'Bu sabah [[saat kaçta]] uyandın?' },
          { en: '[[Who]] did you meet at the cafe?', tr: 'Kafede [[kiminle]] buluştun?' },
        ],
        not: '[[How many]] + sayılabilen çoğul isim; [[How much]] + sayılamayan isim veya fiyat sorusu.',
      },
      {
        baslik: 'Sık yapılan hatalar ve sorudan cevaba geçiş',
        metin: 'Öğrencilerin en sık yaptığı iki hata vardır. Birincisi, soruda [[did]] varken fiili tekrar geçmiş hâlde yazmaktır. "Where did you went?" ya da "What did she ate?" yanlıştır; doğrusu [[Where did you go?]] ve [[What did she eat?]] olmalıdır. İkinci yaygın hata ise Türkçenin etkisiyle [[did]] kelimesini tamamen unutup "What you bought?" demektir; İngilizcede yardımcı fiilsiz bu soru kurulamaz.\n\nSorudan cevaba geçerken fiilin hâli değişir. Olumlu cevap verirken [[did]] cümleden kalkar, bu yüzden geçmiş zaman yükü tekrar asıl fiile geçer ve fiil [[ikinci hâline]] (V2) döner. Olumsuz cevapta ise [[didn\'t]] geldiği için fiil yeniden yalın kalır. Bu geçişi bol örnekle pekiştirmek konuşurken duraksamanı önler.',
        ornekler: [
          { en: 'Where did you [[go]]? — I [[went]] to the park.', tr: 'Nereye [[gittin]]? — Parka [[gittim]].' },
          { en: 'What did she [[say]]? — She [[said]] hello.', tr: 'Ne [[dedi]]? — Merhaba [[dedi]].' },
          { en: 'When did they [[finish]]? — They [[finished]] at six.', tr: 'Ne zaman [[bitirdiler]]? — Altıda [[bitirdiler]].' },
          { en: 'What did he [[buy]]? — He [[didn\'t buy]] anything.', tr: 'Ne [[aldı]]? — Hiçbir şey [[almadı]].' },
        ],
        not: 'Soruda [[did + yalın fiil]], olumlu cevapta [[geçmiş fiil]], olumsuz cevapta [[didn\'t + yalın fiil]].',
      },
      {
        baslik: 'İnce noktalar: was/were ve özneyi soran Who',
        metin: 'A2 düzeyinde bilmen gereken iki önemli istisna vardır. Birincisi: cümlede bir hareket fiili değil de "olmak" ([[be]]) fiili varsa [[did]] asla kullanılmaz. Onun yerine özneye göre [[was]] veya [[were]] gelir. Örneğin "Dün gece neredeydin?" sorusu "Where did you be?" değil, [[Where were you last night?]] şeklinde kurulur.\n\nİkinci istisna [[Who]] sorularındadır. Eğer işi yapan kişiyi yani [[özneyi]] soruyorsan araya [[did]] girmez ve fiil doğrudan geçmiş hâliyle yazılır: [[Who broke the glass?]] (Camı kim kırdı?). Buna karşılık kime, kimi ya da kiminle sorularında yani [[nesneyi]] sorarken normal kural işler ve [[did]] kullanılır: [[Who did you call?]] (Kimi aradın?).',
        ornekler: [
          { en: 'Where [[were]] you last night?', tr: 'Dün gece nerede[[ydin]]?' },
          { en: 'How [[was]] your holiday?', tr: 'Tatilin nasıl[[dı]]?' },
          { en: '[[Who called]] you this morning?', tr: 'Bu sabah seni [[kim aradı]]?' },
          { en: '[[Who did]] you [[call]] this morning?', tr: 'Bu sabah [[kimi aradın]]?' },
        ],
        not: 'Özne soran [[Who]] cümlesinde [[did]] yoktur (Who saw you?); nesne soran [[Who]] cümlesinde [[did]] vardır (Who did you see?).',
      },
    ],
  },

  'question_tag': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Kuyruk soru nedir ve ne işe yarar?',
        metin: 'Günlük konuşmada bildiğimiz bir şeyi karşıdakine onaylatmak, ortak bir gözlemi paylaşmak ya da doğal bir sohbet başlatmak için cümlenin sonuna kısa bir soru ekleriz. Türkçede bu işi her zaman tek bir kalıp görür: "değil mi?". Hava soğuk olduğunda da, birinin Ankara\'da yaşadığını hatırladığımızda da cümlenin sonuna aynı "değil mi?" ifadesini koyarız.\n\nİngilizcede bu kısa eklere [[kuyruk soru]] (question tag) denir ve ana cümleden her zaman bir [[virgül]] ile ayrılır. Ancak İngilizcede herkese uyan tek bir kalıp yoktur. Kuyruk soru, ana cümledeki zamana, yardımcı fiile ve özneye göre her seferinde yeniden kurulur. Bu yüzden doğru kuyruğu seçmek için önce ana cümlenin yapısını dikkatle okuman gerekir.',
        ornekler: [
          { en: 'It\'s a lovely day, [[isn\'t it]]?', tr: 'Güzel bir gün, [[değil mi]]?' },
          { en: 'You live in Ankara, [[don\'t you]]?', tr: 'Ankara\'da yaşıyorsun, [[değil mi]]?' },
          { en: 'She wasn\'t angry, [[was she]]?', tr: 'Kızgın değildi, [[değil mi]]?' },
          { en: 'They have finished the report, [[haven\'t they]]?', tr: 'Raporu bitirdiler, [[değil mi]]?' },
        ],
        not: 'Kuyruk sorudan önce mutlaka [[virgül]], sonuna ise [[soru işareti]] konur.',
      },
      {
        baslik: 'Ters işaret kuralı ve yardımcı fiil seçimi',
        metin: 'Kuyruk soruların ana mantığı [[ters işaret]] kuralına dayanır: ana cümle olumluysa kuyruk olumsuz olur, ana cümle olumsuzsa kuyruk olumlu olur. Kuyruğu kurarken ilk bakacağın şey ana cümlede hangi yardımcı fiilin bulunduğudur. Cümlede zaten [[am, is, are, was, were]], [[have/has]] (perfect zamanlarda) veya [[can, will, should, must]] gibi bir kip fiili varsa aynı yardımcı fiil kuyrukta aynen tekrarlanır.\n\nAna cümle geniş zamanda (Present Simple) veya geçmiş zamanda (Past Simple) olumlu bir cümleyse görünür bir yardımcı fiil yoktur. Bu durumda zamana ve özneye uygun olarak kuyruğa [[do, does]] ya da [[did]] getirilir. Örneğin "She works here" cümlesinde görünmeyen yardımcı fiil does olduğu için kuyruk [[doesn\'t she?]] şeklinde kurulur.',
        ornekler: [
          { en: 'He [[can]] swim well, [[can\'t]] he?', tr: 'İyi yüzebilir, [[değil mi]]?' },
          { en: 'You [[won\'t]] forget the keys, [[will]] you?', tr: 'Anahtarları unutmayacaksın, [[değil mi]]?' },
          { en: 'She [[works]] in a bank, [[doesn\'t]] she?', tr: 'Bir bankada çalışıyor, [[değil mi]]?' },
          { en: 'They [[went]] to Izmir yesterday, [[didn\'t]] they?', tr: 'Dün İzmir\'e gittiler, [[değil mi]]?' },
          { en: 'We [[haven\'t]] met before, [[have]] we?', tr: 'Daha önce tanışmadık, [[değil mi]]?' },
        ],
        not: 'Olumlu cümle + [[olumsuz kuyruk]]; olumsuz cümle + [[olumlu kuyruk]].',
      },
      {
        baslik: 'Özne zamire döner ve kısaltma kuralı',
        metin: 'Kuyruk sorunun ikinci parçası her zaman bir [[kişi zamiri]] (I, you, he, she, it, we, they) ya da [[there]] olur. Ana cümlede özel bir isim, bir nesne ya da uzun bir isim tamlaması olsa bile kuyrukta o isim asla tekrar edilmez; mutlaka uygun zamire çevrilir. Örneğin "Your brother" yerine [[he]], "The train" yerine [[it]], "Ali and Elif" yerine [[they]] yazılır.\n\nAyrıca [[this]] ve [[that]] özneleri kuyrukta [[it]] zamirine, [[these]] ve [[those]] ise [[they]] zamirine döner. Bir diğer önemli kural da kısaltmadır: olumsuz kuyruklarda neredeyse her zaman birleşik kısa biçim kullanılır. Yani "is not it?" yerine [[isn\'t it?]], "did not they?" yerine [[didn\'t they?]] yazılır.',
        ornekler: [
          { en: '[[Your sister]] likes coffee, doesn\'t [[she]]?', tr: 'Kız kardeşin kahve sever, [[değil mi]]?' },
          { en: '[[The weather]] was terrible, wasn\'t [[it]]?', tr: 'Hava berbattı, [[değil mi]]?' },
          { en: '[[There]] is a pharmacy nearby, isn\'t [[there]]?', tr: 'Yakında bir eczane var, [[değil mi]]?' },
          { en: '[[This book]] isn\'t yours, is [[it]]?', tr: 'Bu kitap senin değil, [[değil mi]]?' },
        ],
        not: 'Kuyrukta asla isim kullanma; özneyi mutlaka [[I, you, he, she, it, we, they]] veya [[there]] ile değiştir.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Türk öğrencilerin kuyruk sorularda en çok düştüğü tuzak, "değil mi?" alışkanlığıyla her cümlenin sonuna [[isn\'t it?]] eklemektir. "You like tea, isn\'t it?" veya "He went home, isn\'t it?" yanlıştır; çünkü bu cümlelerde be fiili değil iş fiili vardır. Doğrusu [[don\'t you?]] ve [[didn\'t he?]] olmalıdır.\n\nİkinci yaygın hata [[have]] fiilini karıştırmaktır. "They have finished" cümlesinde have bir yardımcı fiildir, bu yüzden kuyruk [[haven\'t they?]] olur. Ancak "She has a car" cümlesinde have "sahip olmak" anlamında ana fiildir; bu nedenle kuyruk [[doesn\'t she?]] şeklinde kurulur. Eğer cümlede [[have got / has got]] kalıbı varsa o zaman kuyruk [[haven\'t / hasn\'t]] ile yapılır.',
        ornekler: [
          { en: 'You play tennis on Sundays, [[don\'t you]]?', tr: 'Pazar günleri tenis oynarsın, [[değil mi]]?' },
          { en: 'She [[has]] a new laptop, [[doesn\'t she]]?', tr: 'Yeni bir dizüstü bilgisayarı var, [[değil mi]]?' },
          { en: 'They [[have got]] two cats, [[haven\'t they]]?', tr: 'İki kedileri var, [[değil mi]]?' },
          { en: 'The students [[were]] ready, [[weren\'t they]]?', tr: 'Öğrenciler hazırdı, [[değil mi]]?' },
        ],
        not: 'Sahiplik bildiren [[have/has]] için [[don\'t/doesn\'t]]; [[have got]] veya Present Perfect için [[haven\'t/hasn\'t]] kullan.',
      },
      {
        baslik: 'Önemli istisnalar ve özel durumlar',
        metin: 'B1 seviyesinde karşına sık çıkacak dört özel kuralı mutlaka bilmelisin. Birincisi: [[I am]] ile başlayan olumlu cümlelerin kuyruğu "amn\'t I?" değil, [[aren\'t I?]] olur. Ancak cümle olumsuzsa normal kural işler: "I\'m not late, [[am I?]]". İkincisi: [[Let\'s]] ile başlayan öneri cümlelerinin kuyruğu her zaman [[shall we?]] olur.\n\nÜçüncüsü: cümlede [[never, hardly, rarely, nobody, nothing]] gibi anlamca olumsuz kelimeler varsa o cümle olumsuz sayılır ve kuyruğu [[olumlu]] kurulur. Ayrıca [[nobody, everybody, someone]] gibi belgisiz zamirler kuyrukta [[they]] olarak karşılanır. Dördüncüsü: emir cümlelerinden sonra daha nazik bir rica yapmak için kuyruğa [[will you?]] eklenir.',
        ornekler: [
          { en: '[[I\'m]] right about this, [[aren\'t I]]?', tr: 'Bu konuda haklıyım, [[değil mi]]?' },
          { en: '[[Let\'s]] take a short break, [[shall we]]?', tr: 'Kısa bir mola verelim, [[olur mu]]?' },
          { en: 'He [[never]] eats fast food, [[does he]]?', tr: 'Hiç hazır yemek yemez, [[değil mi]]?' },
          { en: '[[Nobody]] called today, [[did they]]?', tr: 'Bugün kimse aramadı, [[değil mi]]?' },
          { en: 'Open the window, [[will you]]?', tr: 'Pencereyi açar mısın, [[olur mu]]?' },
        ],
        not: '[[I am → aren\'t I?]], [[Let\'s → shall we?]], [[never/nobody]] içeren cümlelerde kuyruk her zaman [[olumlu]] olur.',
      },
    ],
  },

  'dolayli_soru': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Dolaylı soru neden kullanılır?',
        metin: 'Sokakta tanımadığın birine ya da bir otel görevlisine doğrudan "Where is the station?" veya "What time does the bank close?" diye sormak dilbilgisi açısından doğrudur; ancak İngilizcede özellikle yabancılarla konuşurken biraz fazla keskin ve doğrudan duyulabilir. Türkçede de daha kibar olmak için "İstasyon nerede?" yerine "İstasyonun nerede olduğunu söyleyebilir misiniz?" deriz.\n\nİngilizcede bir soruyu [[Can you tell me…]], [[Could you tell me…]], [[Do you know…]], [[I\'d like to know…]] ya da [[I wonder…]] gibi bir giriş kalıbının içine yerleştirdiğimizde [[dolaylı soru]] (indirect question) kurmuş oluruz. Bu yapı hem nezaketi artırır hem de B1 düzeyinde daha doğal ve olgun bir İngilizce kullanmanı sağlar.',
        ornekler: [
          { en: '[[Can you tell me]] where the station is?', tr: 'İstasyonun nerede olduğunu [[söyleyebilir misiniz]]?' },
          { en: '[[Could you tell me]] what time the museum opens?', tr: 'Müzenin saat kaçta açıldığını [[söyleyebilir misiniz]]?' },
          { en: '[[Do you know]] how much this jacket costs?', tr: 'Bu ceketin ne kadar olduğunu [[biliyor musunuz]]?' },
          { en: '[[I wonder]] why he left so early.', tr: 'Neden bu kadar erken ayrıldığını [[merak ediyorum]].' },
        ],
        not: '[[Could you tell me…]] kalıbı, [[Can you tell me…]] kalıbından bir adım daha kibardır.',
      },
      {
        baslik: 'Temel kural: İçerideki soru düz cümle sırasına döner',
        metin: 'Dolaylı soruların en önemli kuralı sözcük sırasıdır. Cümlenin başında zaten bir soru kalıbı (Can you tell me, Do you know) bulunduğu için ikinci bölümde tekrar soru sırası yapılmaz. Yani yardımcı fiil öznenin önüne geçmez; içerideki bölüm her zaman [[özne + fiil]] şeklinde düz cümle sırasıyla kurulur.\n\nDoğrudan soruda özneden önce duran [[is, are, was, were, can, will, have]] gibi yardımcı fiiller, dolaylı soruda öznenin arkasına taşınır. Örneğin "Where is the exit?" sorusu içeri girince [[where the exit is]] olur. Aynı mantıkla "When will she arrive?" sorusu [[when she will arrive]], "What are they doing?" sorusu ise [[what they are doing]] hâline gelir.',
        ornekler: [
          { en: 'Do you know where [[the nearest bus stop is]]?', tr: 'En yakın otobüs durağının nerede [[olduğunu]] biliyor musunuz?' },
          { en: 'Could you tell me when [[the train will arrive]]?', tr: 'Trenin ne zaman [[varacağını]] söyleyebilir misiniz?' },
          { en: 'Can you tell me who [[that woman is]]?', tr: 'O kadının kim [[olduğunu]] söyleyebilir misiniz?' },
          { en: 'Do you know what [[they are planning]]?', tr: 'Ne [[planladıklarını]] biliyor musunuz?' },
        ],
        not: 'İçerideki cümleyi kurarken kendi kendine "bunu düz cümle gibi yazsam nasıl olurdu?" diye sor.',
      },
      {
        baslik: 'do, does ve did yardımcı fiillerinin düşmesi',
        metin: 'Geniş zaman ve geçmiş zamanda kurulan doğrudan sorularda [[do, does]] ve [[did]] yardımcı fiilleri bulunur: "Where does she live?", "What time did they arrive?". Bu soruları dolaylı hâle getirirken içerideki bölüm düz cümleye döndüğü için olumlu anlamdaki [[do, does, did]] yardımcı fiilleri tamamen düşer.\n\nAncak dikkat etmen gereken çok önemli bir nokta vardır: bu yardımcı fiiller düşerken taşıdıkları zaman ve kişi bilgisi kaybolmaz, doğrudan ana fiile geçer. Yani [[does]] düştüğünde ana fiile [[-s / -es]] eki geri gelir (where she [[lives]]), [[did]] düştüğünde ise ana fiil [[geçmiş zaman]] hâline geçer (when they [[arrived]]). İçerideki soru olumsuzsa [[don\'t, doesn\'t, didn\'t]] düşmez, özneden sonra yerinde kalır.',
        ornekler: [
          { en: 'Do you know where she [[lives]]?', tr: 'Nerede [[yaşadığını]] biliyor musun?' },
          { en: 'Can you tell me what time the film [[starts]]?', tr: 'Filmin saat kaçta [[başladığını]] söyleyebilir misin?' },
          { en: 'Could you tell me when they [[arrived]]?', tr: 'Ne zaman [[vardıklarını]] söyleyebilir misiniz?' },
          { en: 'Do you know why he [[didn\'t come]]?', tr: 'Neden [[gelmediğini]] biliyor musun?' },
        ],
        not: '[[does]] düşerse fiile [[-s]] gelir; [[did]] düşerse fiil [[geçmiş hâle]] geçer.',
      },
      {
        baslik: 'Evet/Hayır sorularında if ve whether kullanımı',
        metin: 'Bazı sorular What, Where, When ya da How gibi bir soru kelimesiyle başlamaz; "Is the bank open?" ya da "Did the bus leave?" gibi doğrudan evet veya hayır cevabı ister. Bu tür soruları dolaylı yaparken iki parçayı birbirine bağlayacak bir soru kelimesi olmadığı için araya [[if]] ya da daha resmî olan [[whether]] koyarız.\n\nBu bağlaçlar Türkçedeki "-ıp -madığını" anlamına karşılık gelir. [[if]] veya [[whether]] kelimesinden sonraki bölümde de aynı altın kural geçerlidir: cümle [[özne + fiil]] düz sırasıyla yazılır ve olumlu [[do, does, did]] yardımcı fiilleri yine düşer. Günlük konuşmada [[if]] çok yaygındır, yazışmalarda ise [[whether]] sık tercih edilir.',
        ornekler: [
          { en: 'Do you know [[if]] the bank is open today?', tr: 'Bankanın bugün açık [[olup olmadığını]] biliyor musunuz?' },
          { en: 'Could you tell me [[whether]] this seat is free?', tr: 'Bu koltuğun boş [[olup olmadığını]] söyleyebilir misiniz?' },
          { en: 'Can you tell me [[if]] the bus stops here?', tr: 'Otobüsün burada [[durup durmadığını]] söyleyebilir misiniz?' },
          { en: 'I wonder [[whether]] they enjoyed the concert.', tr: 'Konserden keyif [[alıp almadıklarını]] merak ediyorum.' },
        ],
        not: 'Soru kelimesi yoksa bağlaç olarak [[if]] veya [[whether]] ekle, ardından düz cümle sırası kur.',
      },
      {
        baslik: 'Sık yapılan hatalar ve noktalama ipucu',
        metin: 'Dolaylı sorularda en sık yapılan hata, giriş kalıbından sonra içerideki soruyu eski soru sırasında bırakmaktır. "Can you tell me where is the bank?" ve "Do you know what time does the train leave?" yanlıştır; doğrusu [[where the bank is]] ve [[what time the train leaves]] olmalıdır. İkinci yaygın hata ise [[does]] veya [[did]] düştükten sonra fiili çekimlemeyi unutmaktır ("Do you know where she live?" yerine [[where she lives]]).\n\nNoktalama işaretinde de basit bir kural vardır: cümle [[Can you tell me]] veya [[Do you know]] gibi soru biçiminde bir girişle başlıyorsa sonuna soru işareti (?) konur. Ancak [[I wonder]] veya [[I\'d like to know]] gibi düz bir ifadeyle başlıyorsa sonuna soru işareti değil [[nokta (.)]] konur.',
        ornekler: [
          { en: 'Could you tell me where [[the post office is]]?', tr: 'Postanenin nerede [[olduğunu]] söyleyebilir misiniz?' },
          { en: 'Do you know how long [[the flight takes]]?', tr: 'Uçuşun ne kadar [[sürdüğünü]] biliyor musun?' },
          { en: '[[I\'d like to know]] if breakfast is included[[.]]', tr: 'Kahvaltının dahil olup olmadığını [[öğrenmek istiyorum]].' },
          { en: '[[I wonder]] where they went last weekend[[.]]', tr: 'Geçen hafta sonu nereye gittiklerini [[merak ediyorum]].' },
        ],
        not: 'Giriş soruysa [[?]], giriş [[I wonder / I\'d like to know]] ise cümlenin sonuna [[.]] konur.',
      },
    ],
  },

  'ps_olumlu': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Geniş zamanı ne zaman kullanırız?',
        metin: 'İngilizcede geniş zaman ([[Present Simple]]), düzenli olarak yaptığımız alışkanlıkları, günlük rutinleri, kalıcı durumları ve her zaman doğru olan genel gerçekleri anlatır. Örneğin her sabah kahve içmeni, hangi şehirde yaşadığını, hangi mesleği yaptığını ya da güneşin doğudan doğduğunu bu zamanla söylersin.\n\nTürkçe ile burada önemli bir fark vardır. Türkçede "Ankara\'da yaşıyorum" ya da "Bir bankada çalışıyorum" derken çoğu zaman -yor eki kullanırız. İngilizcede ise bir iş şu anki kısa bir anı değil de genel ve kalıcı bir durumu anlatıyorsa şimdiki zaman değil [[geniş zaman]] seçilir. Yani her gün yaptığın veya uzun süredir devam eden her şeyde ilk durağın bu zamandır.',
        ornekler: [
          { en: 'I [[drink]] coffee every morning.', tr: 'Her sabah kahve [[içerim]].' },
          { en: 'We [[live]] in Istanbul.', tr: 'İstanbul\'da [[yaşıyoruz]].' },
          { en: 'The sun [[rises]] in the east.', tr: 'Güneş doğudan [[doğar]].' },
          { en: 'She [[speaks]] Turkish and English.', tr: 'Türkçe ve İngilizce [[konuşur]].' },
        ],
        not: 'Alışkanlıklar, rutinler, meslekler ve kalıcı durumlar için [[geniş zaman]] kullanılır.',
      },
      {
        baslik: 'Özne grupları: Kimde -s var, kimde yok?',
        metin: 'Türkçede geniş zamanda her kişi için fiilin sonu değişir: çalışırım, çalışırsın, çalışır, çalışırız, çalışırlar. İngilizcede olumlu geniş zaman cümlesi bu açıdan çok daha kolaydır çünkü bütün özneler yalnızca iki gruba ayrılır.\n\nBirinci grupta [[I, you, we, they]] ve çoğul isimler (my friends, the children) yer alır; bu öznelerle fiil hiç ek almaz, sözlükteki yalın hâliyle yazılır. İkinci grupta ise tekil üçüncü kişiler, yani [[he, she, it]] ve bunların yerine geçen tekil isimler (Ali, Ayşe, my brother, the bus) bulunur. Bu ikinci grupta olumlu cümle kurarken fiilin sonuna [[-s]] (-es/-ies) eki eklenir.',
        ornekler: [
          { en: 'I [[work]] in a school.', tr: 'Bir okulda [[çalışırım]].' },
          { en: 'They [[play]] football on Saturdays.', tr: 'Cumartesileri futbol [[oynarlar]].' },
          { en: 'He [[works]] in a hospital.', tr: 'Bir hastanede [[çalışır]].' },
          { en: 'My sister [[lives]] near the sea.', tr: 'Kız kardeşim denize yakın [[yaşar]].' },
        ],
        not: 'Yalnızca [[he, she, it]] ve tekil isimlerde fiile [[-s]] eklenir; diğer öznelerde fiil yalındır.',
      },
      {
        baslik: 'Yazılışta üç küçük kural: -s, -es ve -ies',
        metin: 'He, she ve it özneleriyle çoğu fiilin sonuna doğrudan [[-s]] eklemek yeterlidir: works, reads, eats, likes. Ancak bazı fiillerin son harfine göre üç kolay yazım kuralı uygulanır. Birincisi: sonu [[-ch, -sh, -s, -x, -o]] harfleriyle biten fiiller [[-es]] alır (watch → watches, wash → washes, kiss → kisses, fix → fixes, go → goes, do → does).\n\nİkincisi: fiil [[ünsüz harf + y]] ile bitiyorsa y harfi düşer ve yerine [[-ies]] gelir (study → studies, try → tries, cry → cries). Üçüncüsü ise bunun tam tersidir: y harfinden önce ünlü bir harf (a, e, o, u) varsa y harfi düşmez, sadece [[-s]] eklenir (play → plays, buy → buys, stay → stays).',
        ornekler: [
          { en: 'She [[watches]] TV after dinner.', tr: 'Akşam yemeğinden sonra televizyon [[izler]].' },
          { en: 'He [[goes]] to work by train.', tr: 'İşe trenle [[gider]].' },
          { en: 'Ali [[studies]] English every evening.', tr: 'Ali her akşam İngilizce [[çalışır]].' },
          { en: 'The baby [[cries]] a lot at night.', tr: 'Bebek geceleri çok [[ağlar]].' },
          { en: 'My dad [[plays]] chess on Sundays.', tr: 'Babam pazar günleri satranç [[oynar]].' },
        ],
        not: 'Ünsüz + y → [[-ies]] (studies); ünlü + y → sadece [[-s]] (plays).',
      },
      {
        baslik: 'Özel fiil: have yerine has',
        metin: 'Geniş zaman olumlu cümlelerde standart -s kuralına uymayan en önemli fiil "sahip olmak" anlamındaki [[have]] fiilidir. Özne I, you, we veya they olduğunda fiil [[have]] olarak kalır. Ancak özne he, she, it ya da tekil bir isim olduğunda "haves" diye bir biçim yoktur; fiil tamamen değişerek [[has]] olur.\n\nBu fiili bilmek çok önemlidir çünkü [[have]] İngilizcede sadece sahip olduğumuz eşyaları anlatmaz. Günlük rutinde [[have breakfast]] (kahvaltı yapmak), [[have lunch]] (öğle yemeği yemek), [[have a shower]] (duş almak) ve [[have a class]] (dersi olmak) gibi çok yaygın kalıplarda da karşımıza çıkar. Bu kalıplarda da he/she/it ile [[has]] kullanılır.',
        ornekler: [
          { en: 'I [[have]] two brothers.', tr: 'İki erkek kardeşim [[var]].' },
          { en: 'She [[has]] a small white cat.', tr: 'Küçük beyaz bir kedisi [[var]].' },
          { en: 'He [[has breakfast]] at eight o\'clock.', tr: 'Saat sekizde [[kahvaltı yapar]].' },
          { en: 'Our house [[has]] a big garden.', tr: 'Evimizin büyük bir bahçesi [[var]].' },
        ],
        not: 'I/you/we/they + [[have]]; he/she/it + [[has]]. "Haves" diye bir fiil biçimi yoktur.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'A1 seviyesinde en sık yapılan hata, he, she ve it özneleriyle fiilin sonundaki [[-s]] ekini unutmaktır. Özellikle özne doğrudan "he" veya "she" değil de "my mother", "my teacher" ya da "the train" gibi bir isim olduğunda bu ek kolayca atlanır. Bunu önlemek için özneyi zihninde zamire çevir: "my mother" aslında [[she]] demektir, o hâlde fiil [[-s]] (-es/-ies) almalıdır.\n\nİkinci yaygın hata ise iş fiilinin önüne gereksiz yere [[am, is, are]] koymaktır. "I am work in a bank" yanlıştır; doğrusu [[I work in a bank]] olmalıdır. Özetle: alışkanlık ve genel gerçeklerde [[I/you/we/they + yalın fiil]], [[he/she/it + fiil-s/-es/-ies]] ve [[have → has]] kurallarını hatırlaman yeterlidir.',
        ornekler: [
          { en: 'My mother [[cooks]] delicious soup.', tr: 'Annem lezzetli çorba [[pişirir]].' },
          { en: 'The train [[leaves]] at nine every morning.', tr: 'Tren her sabah dokuzda [[kalkar]].' },
          { en: 'I [[read]] a book before bed.', tr: 'Yatmadan önce kitap [[okurum]].' },
          { en: 'They [[like]] Turkish tea.', tr: 'Türk çayını [[severler]].' },
        ],
        not: 'İş fiilleriyle geniş zamanda [[am/is/are]] kullanılmaz: "She is works" değil, [[She works]].',
      },
    ],
  },

  'ps_olumsuz_soru': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Neden do ve does yardımcı kelimeleri gerekir?',
        metin: 'Türkçede geniş zamanda bir cümleyi olumsuz yapmak için fiilin içine -me/-ma eki koyarız (sevmem, çalışmaz), soru yapmak için de cümleye "mi" ekleriz (sever misin, çalışır mı?). Yani tüm değişiklik fiilin etrafında eklerle çözülür.\n\nİngilizcede geniş zamandaki iş fiilleri (work, like, eat, play, go) tek başına olumsuz ya da soru olamaz. "I not like coffee" veya "Play you football?" gibi cümleler kurulamaz. Bu yüzden cümleye dışarıdan iki yardımcı kelime girer: [[do]] ve [[does]]. Bu kelimelerin burada "yapmak" anlamı yoktur; yalnızca cümlenin geniş zamanda olumsuz ya da soru olduğunu gösteren gramer yardımcılarıdır.',
        ornekler: [
          { en: 'I [[don\'t]] drink milk.', tr: 'Süt [[içmem]].' },
          { en: 'She [[doesn\'t]] like cold weather.', tr: 'Soğuk havayı [[sevmez]].' },
          { en: '[[Do]] you live near here?', tr: 'Buralara yakın [[mı]] yaşıyorsun?' },
          { en: '[[Does]] he play the guitar?', tr: 'Gitar [[çalar mı]]?' },
        ],
        not: 'Buradaki [[do]] ve [[does]] "yapmak" anlamına gelmez; sadece olumsuz ve soru kurmaya yarar.',
      },
      {
        baslik: 'Olumsuz cümle: don\'t ve doesn\'t',
        metin: 'Geniş zamanda olumsuz cümle kurarken özneden hemen sonra [[do not (don\'t)]] ya da [[does not (doesn\'t)]] getiririz. Günlük konuşmada ve çoğu yazışmada neredeyse her zaman kısa biçimler olan [[don\'t]] ve [[doesn\'t]] kullanılır. Özne [[I, you, we, they]] veya çoğul bir isimse [[don\'t]]; özne [[he, she, it]] veya tekil bir isimse [[doesn\'t]] seçilir.\n\nBurada asla unutmaman gereken altın bir kural vardır: [[doesn\'t]] zaten -s ekini kendi üzerine aldığı için arkasından gelen asıl fiildeki -s/-es eki tamamen düşer. Yani [[don\'t]] ve [[doesn\'t]] sonrasında fiil her zaman [[yalın]] (eksiz, birinci) hâlinde yazılır.',
        ornekler: [
          { en: 'We [[don\'t work]] on Sundays.', tr: 'Pazar günleri [[çalışmayız]].' },
          { en: 'He [[doesn\'t eat]] meat.', tr: 'Et [[yemez]].' },
          { en: 'My sister [[doesn\'t drive]] a car.', tr: 'Kız kardeşim araba [[kullanmaz]].' },
          { en: 'They [[don\'t watch]] TV in the morning.', tr: 'Sabahları televizyon [[izlemezler]].' },
        ],
        not: '[[doesn\'t]] geldiği anda fiildeki -s eki düşer: "He doesn\'t likes" değil, [[He doesn\'t like]].',
      },
      {
        baslik: 'Soru cümlesi ve kısa cevaplar',
        metin: 'Geniş zamanda evet/hayır sorusu sormak için [[Do]] veya [[Does]] cümlenin en başına getirilir. Sıra son derece nettir: [[Do / Does + özne + yalın fiil?]]. Özne I, you, we, they ise başa [[Do]]; özne he, she, it veya tekil bir isimse başa [[Does]] gelir. Tıpkı olumsuz cümlede olduğu gibi, başa [[Does]] geldiğinde asıl fiil yine kesinlikle yalın kalır, sonuna -s almaz.\n\nBu sorulara sadece "Yes" ya da "No" demek yerine İngilizcede kısa cevap vermek çok daha doğal ve kibardır. Kısa cevapta özne zamiri ve soruda kullanılan yardımcı kelime tekrarlanır: [[Yes, I do / No, I don\'t]] veya [[Yes, he does / No, he doesn\'t]].',
        ornekler: [
          { en: '[[Do]] you [[speak]] Spanish? — Yes, I [[do]].', tr: 'İspanyolca [[konuşur musun]]? — Evet.' },
          { en: '[[Does]] he [[work]] on Saturday? — No, he [[doesn\'t]].', tr: 'Cumartesi [[çalışır mı]]? — Hayır.' },
          { en: '[[Do]] they [[live]] in Izmir? — Yes, they [[do]].', tr: 'İzmir\'de [[mi yaşıyorlar]]? — Evet.' },
          { en: '[[Does]] the shop [[open]] at nine? — No, it [[doesn\'t]].', tr: 'Dükkân dokuzda [[mı açılır]]? — Hayır.' },
        ],
        not: 'Kısa cevapta asıl fiil tekrar edilmez: "Yes, I speak" yerine [[Yes, I do]] denir.',
      },
      {
        baslik: 'Soru kelimeleriyle (What, Where, When) soru sorma',
        metin: 'Sadece evet/hayır cevabı değil de yer, zaman, neden ya da nesne sormak istediğinde mevcut yapıyı hiç bozmadan en başa bir soru kelimesi eklemen yeterlidir. Formül şöyledir: [[Soru kelimesi + do / does + özne + yalın fiil?]]. Örneğin [[What]] (ne), [[Where]] (nerede), [[When]] (ne zaman), [[Why]] (neden) ve [[How]] (nasıl) kelimeleri her zaman do veya does yardımcı fiilinden önce gelir.\n\n"Do you work?" sorusunun başına "Where" eklediğinde [[Where do you work?]] elde edersin. Aynı şekilde he, she ve it için de [[does]] kullanılır ve fiil yine yalın kalır. Bu kalıp günlük tanışma ve sohbet sorularının neredeyse temelini oluşturur.',
        ornekler: [
          { en: '[[Where do]] you [[work]]?', tr: '[[Nerede]] çalışıyorsun?' },
          { en: '[[What does]] she [[do]] in her free time?', tr: 'Boş zamanlarında [[ne]] yapar?' },
          { en: '[[When does]] the bus [[arrive]]?', tr: 'Otobüs [[ne zaman]] varır?' },
          { en: '[[Why do]] they [[get up]] so early?', tr: '[[Neden]] bu kadar erken kalkarlar?' },
        ],
        not: 'Soru kelimesinden sonra hemen [[do]] veya [[does]] gelir; özne yardımcı fiilden önceye alınmaz.',
      },
      {
        baslik: 'Sık yapılan hatalar ve be fiiliyle farkı',
        metin: 'En sık yapılan birinci hata, [[doesn\'t]] ya da [[Does]] bulunan cümlelerde fiile tekrar -s eklemektir ("Does she works?" yanlıştır, doğrusu [[Does she work?]]). İkinci sık hata ise [[have]] fiilini he/she/it ile olumsuz yaparken veya sorarken "has" biçiminde bırakmaktır. "He doesn\'t has a car" ve "Does she has a sister?" yanlıştır; fiil yalın hâline dönerek [[doesn\'t have]] ve [[Does she have?]] olur.\n\nÜçüncü önemli nokta da [[be]] fiili (am, is, are) ayrımıdır. Cümlede bir iş fiili yoksa, sadece sıfat, isim ya da yer anlatıyorsan [[do / does]] asla kullanılmaz. "Do you ready?" yanlıştır, doğrusu [[Are you ready?]] olur.',
        ornekler: [
          { en: 'She [[doesn\'t have]] a bicycle.', tr: 'Onun bir bisikleti [[yok]].' },
          { en: '[[Does]] your father [[have]] a car?', tr: 'Babanın bir arabası [[var mı]]?' },
          { en: '[[Are]] you hungry right now?', tr: 'Şu an aç [[mısın]]?' },
          { en: 'He [[isn\'t]] at home on Mondays.', tr: 'Pazartesileri evde [[değildir]].' },
        ],
        not: 'Geniş zamanda [[has]] olumlu düz cümlede kullanılır; olumsuz ve soruda [[doesn\'t have]] / [[Does … have?]] olur.',
      },
    ],
  },

  'siklik': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Sıklık zarfları ne işe yarar?',
        metin: 'Alışkanlıklarımızdan ve günlük düzenimizden bahsederken bir işi ne kadar sık yaptığımızı belirtmek isteriz. Türkçede "her zaman", "genellikle", "sık sık", "bazen", "nadiren" ve "asla" gibi kelimeleri cümlenin farklı yerlerine rahatça koyabiliriz: "Ben bazen yürürüm" de diyebiliriz, "Bazen ben yürürüm" de.\n\nİngilizcede bir eylemin sıklığını gösteren bu kelimelere [[sıklık zarfı]] (adverbs of frequency) denir. Ancak Türkçeden farklı olarak İngilizcede bu kelimelerin cümle içindeki yeri rastgele seçilmez; belirli ve düzenli bir kurala bağlıdır. Bu kelimeler çoğunlukla geniş zamanla (Present Simple) birlikte kullanılır çünkü tekrarlanan rutinleri ve karakter özelliklerini anlatırlar.',
        ornekler: [
          { en: 'I [[always]] brush my teeth before bed.', tr: 'Yatmadan önce [[her zaman]] dişlerimi fırçalarım.' },
          { en: 'She [[usually]] drinks tea at breakfast.', tr: 'Kahvaltıda [[genellikle]] çay içer.' },
          { en: 'We [[sometimes]] go to the cinema.', tr: '[[Bazen]] sinemaya gideriz.' },
          { en: 'He is [[never]] late for class.', tr: 'Derse [[asla]] geç kalmaz.' },
        ],
        not: 'İngilizcede sıklık zarflarının yeri serbest değildir; cümledeki fiilin türüne göre belirlenir.',
      },
      {
        baslik: 'Yüzde 100\'den yüzde 0\'a temel sıklık zarfları',
        metin: 'A1 seviyesinde en çok kullanacağın altı temel sıklık zarfını bir sıklık ölçeği gibi aklında tutabilirsin. En tepede [[always]] (her zaman, %100) yer alır. Onu [[usually]] (genellikle, yaklaşık %80) ve [[often]] (sık sık, yaklaşık %60-70) izler. Ortada [[sometimes]] (bazen, yaklaşık %50) bulunur.\n\nÖlçeğin alt tarafında ise bir işin çok az yapıldığını gösteren [[rarely]] (nadiren, yaklaşık %10-20) ve hiç yapılmadığını bildiren [[never]] (asla / hiç, %0) yer alır. Bu altı kelimeyi doğru anlamlarıyla öğrendiğinde kendi günlük hayatını, hobilerini ve sevmediğin alışkanlıkları İngilizcede kolayca anlatabilirsin.',
        ornekler: [
          { en: 'I [[always]] wake up at seven.', tr: '[[Her zaman]] yedide uyanırım.' },
          { en: 'They [[usually]] eat lunch at work.', tr: 'Öğle yemeğini [[genellikle]] işte yerler.' },
          { en: 'She [[often]] visits her grandmother.', tr: 'Büyükannesini [[sık sık]] ziyaret eder.' },
          { en: 'We [[rarely]] eat fast food.', tr: '[[Nadiren]] hazır yemek yeriz.' },
          { en: 'I [[never]] drink coffee at night.', tr: 'Geceleri [[asla]] kahve içmem.' },
        ],
        not: 'Sıralamayı kısaca aklında tut: [[always]] > [[usually]] > [[often]] > [[sometimes]] > [[rarely]] > [[never]].',
      },
      {
        baslik: 'Cümlede tam olarak nereye konur?',
        metin: 'Sıklık zarfını doğru yere koymak için yalnızca cümledeki fiile bakman yeterlidir. Öğrenmen gereken sadece iki temel kural vardır. Birinci kural: cümlede work, go, eat, read, play gibi normal bir [[iş fiili]] varsa sıklık zarfı bu fiilden [[önce]] gelir (I [[usually get up]] at 7). He, she ve it ile fiildeki -s eki yine yerinde kalır (She [[always walks]] to school).\n\nİkinci kural: cümlede [[am, is, are]] (be fiili) varsa sıklık zarfı bu kelimelerden [[sonra]] gelir (She [[is never]] late). Olumsuz cümlelerde ve sorularda da zarf yine ana fiilin hemen önünde durur: "I don\'t [[often]] go out" ve "Do you [[always]] walk to work?".',
        ornekler: [
          { en: 'He [[always walks]] to the office.', tr: 'Ofise [[her zaman yürür]].' },
          { en: 'My parents [[are usually]] at home on Sundays.', tr: 'Annemle babam pazarları [[genellikle]] evdedir.' },
          { en: 'I don\'t [[often]] watch horror films.', tr: '[[Sık sık]] korku filmi izlemem.' },
          { en: 'Does she [[usually]] study in the library?', tr: '[[Genellikle]] kütüphanede mi ders çalışır?' },
        ],
        not: 'Kısa kural: normal fiilden [[önce]], [[am/is/are]] kelimesinden [[sonra]].',
      },
      {
        baslik: 'Sık yapılan hatalar: never ve yer yanlışları',
        metin: 'Türkçe konuşanların yaptığı en yaygın hata, [[never]] kelimesini olumsuz bir yardımcı fiille birlikte kullanmaktır. Türkçede "Asla sigara içmem" derken hem "asla" kelimesi hem de "-mem" olumsuzluk eki aynı cümlede bulunur. İngilizcede ise bir cümlede iki olumsuzluk yan yana gelmez. [[never]] tek başına olumsuz anlam taşır; bu yüzden cümlenin fiili [[olumlu]] bırakılır. "I don\'t never smoke" yanlıştır, doğrusu [[I never smoke]] olur.\n\nİkinci sık hata ise sıklık zarfını cümlenin sonuna ya da am/is/are kelimesinden önceye koymaktır. "I drink tea always" ve "She never is late" yanlıştır; doğrusu [[I always drink tea]] ve [[She is never late]] olmalıdır.',
        ornekler: [
          { en: 'He [[never drinks]] soda.', tr: '[[Asla]] gazlı içecek [[içmez]].' },
          { en: 'She [[is never]] angry with her students.', tr: 'Öğrencilerine [[asla]] kızgın [[değildir]].' },
          { en: 'I [[always do]] my homework after school.', tr: 'Okuldan sonra ödevimi [[her zaman yaparım]].' },
          { en: 'They [[are always]] happy to help.', tr: 'Yardım etmekten [[her zaman]] mutludurlar.' },
        ],
        not: '[[never]] ile birlikte [[don\'t / doesn\'t / isn\'t]] kullanma; fiili olumlu bırak.',
      },
      {
        baslik: 'İnce noktalar: sometimes ve every day ifadeleri',
        metin: 'Sıklık anlatırken işini kolaylaştıracak iki faydalı ayrıntı vardır. Birincisi: [[sometimes]] ve [[usually]] kelimeleri, özellikle vurgu yapmak istediğinde cümlenin en başında da kullanılabilir ([[Sometimes]] I read in bed). Ancak [[always]] ve [[never]] normal düz cümlelerin başına getirilmez; kendi yerlerinde kalırlar.\n\nİkincisi: tek kelimeli sıklık zarflarının yanında [[every day]] (her gün), [[every morning]] (her sabah), [[once a week]] (haftada bir) ve [[twice a month]] (ayda iki kez) gibi çok kelimeli sıklık ifadeleri de vardır. Bu ifadeler fiilin önüne konmaz; cümlenin [[sonuna]] yazılır. Böylece "I always walk" ile "I walk every day" arasındaki farkı kolayca ayırabilirsin.',
        ornekler: [
          { en: '[[Sometimes]] I take a taxi to work.', tr: '[[Bazen]] işe taksiyle giderim.' },
          { en: 'I go for a walk [[every morning]].', tr: '[[Her sabah]] yürüyüşe çıkarım.' },
          { en: 'She visits her dentist [[twice a year]].', tr: 'Diş hekimini [[yılda iki kez]] ziyaret eder.' },
          { en: 'We have an English lesson [[once a week]].', tr: '[[Haftada bir]] İngilizce dersimiz var.' },
        ],
        not: '[[every day]], [[once a week]], [[twice a month]] gibi ifadeler fiilin önüne değil, cümlenin [[sonuna]] yazılır.',
      },
    ],
  },

  'pc': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Şimdiki zaman ne zaman kullanılır?',
        metin: 'Türkçede şu an yaptığımız işleri fiilin sonuna [[-yor]] eki getirerek anlatırız: okuyorum, oynuyor, yağmur yağıyor. İngilizcede bu anlamı [[Present Continuous]] (şimdiki zaman) karşılar. Bu zamanın A1 seviyesinde bilmen gereken iki temel kullanım alanı vardır.\n\nİlk kullanım, tam konuşma anında gözümüzün önünde gerçekleşen eylemlerdir; cümlede sıkça [[now]], [[right now]], [[at the moment]] veya [[Look!]] gibi ipuçları bulunur. İkinci kullanım ise tam o saniyede yapmasan bile sadece [[bugünlerde, bu hafta veya bu ay]] devam eden geçici durumlardır (this week, these days, today). Örneğin bir kafede otururken "Bu hafta yeni bir roman okuyorum" derken de yine bu zamanı kullanırsın.',
        ornekler: [
          { en: 'Look! It [[is raining]] outside.', tr: 'Bak! Dışarıda yağmur [[yağıyor]].' },
          { en: 'She [[is reading]] a book right now.', tr: 'Şu an bir kitap [[okuyor]].' },
          { en: 'I [[am learning]] English these days.', tr: 'Bugünlerde İngilizce [[öğreniyorum]].' },
          { en: 'They [[are staying]] at a hotel this week.', tr: 'Bu hafta bir otelde [[kalıyorlar]].' },
        ],
        not: '[[now]], [[at the moment]], [[Look!]] (şu an) ve [[this week]], [[these days]] (geçici durum) şimdiki zaman ipuçlarıdır.',
      },
      {
        baslik: 'Olumlu, olumsuz ve soru yapısı',
        metin: 'İngilizcede şimdiki zaman her zaman [[iki parçadan]] oluşur: özneye göre seçilen [[am / is / are]] yardımcı fiili ve sonuna [[-ing]] almış ana fiil. Bu iki parçadan biri eksik kalırsa cümle yanlış olur. [[I]] ile [[am]], [[he, she, it]] ve tekil isimlerle [[is]], [[you, we, they]] ve çoğul isimlerle [[are]] kullanılır. Konuşurken genellikle kısaltılır: I\'m, he\'s, she\'s, we\'re, they\'re.\n\nOlumsuz yapmak için yardımcı fiilin yanına [[not]] eklenir: [[I\'m not]], [[isn\'t]], [[aren\'t]]. Soru sorarken ise [[Am, Is, Are]] öznenin önüne, cümlenin başına taşınır. Bilgi sorusu kurmak istersen What, Where gibi soru kelimesini bunların en başına koyman yeterlidir.',
        ornekler: [
          { en: 'I [[am cooking]] dinner now.', tr: 'Şu an akşam yemeği [[pişiriyorum]].' },
          { en: 'He [[isn\'t sleeping]] at the moment.', tr: 'Şu anda [[uyumuyor]].' },
          { en: 'We [[aren\'t watching]] TV right now.', tr: 'Şu an televizyon [[izlemiyoruz]].' },
          { en: '[[Are]] you [[working]] now? — Yes, I [[am]].', tr: 'Şu an [[çalışıyor musun]]? — Evet.' },
          { en: 'What [[is]] she [[doing]] in the kitchen?', tr: 'Mutfakta ne [[yapıyor]]?' },
        ],
        not: 'Şimdiki zaman = [[am / is / are]] + [[fiil-ing]]. İki parça her zaman bir arada olmalıdır.',
      },
      {
        baslik: '-ing eklerken yazım kuralları',
        metin: 'Çoğu fiilin sonuna hiçbir değişiklik yapmadan doğrudan [[-ing]] eklenir: play → playing, read → reading, work → working, study → studying. Ancak yazım hatası yapmamak için üç küçük kuralı bilmen gerekir.\n\nBirincisi: fiil okunmayan tek bir [[-e]] harfiyle bitiyorsa e düşer ve -ing gelir (make → [[making]], write → [[writing]], come → [[coming]]). İkincisi: tek heceli kısa bir fiil [[ünsüz + tek ünlü + tek ünsüz]] ile bitiyorsa (w, x, y hariç) son ünsüz harf çift yazılır (sit → [[sitting]], run → [[running]], swim → [[swimming]], stop → [[stopping]]). Üçüncüsü: sonu [[-ie]] ile biten kısa fiillerde ie düşer ve [[-ying]] gelir (lie → [[lying]]).',
        ornekler: [
          { en: 'She is [[writing]] an email right now.', tr: 'Şu an bir e-posta [[yazıyor]].' },
          { en: 'The children are [[running]] in the garden.', tr: 'Çocuklar bahçede [[koşuyor]].' },
          { en: 'He is [[swimming]] in the pool.', tr: 'Havuzda [[yüzüyor]].' },
          { en: 'They are [[sitting]] near the window.', tr: 'Pencerenin yanında [[oturuyorlar]].' },
        ],
        not: 'Sonu y ile biten fiillerde (play, study) -ing eklerken y harfi asla düşmez: [[playing]], [[studying]].',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Şimdiki zamanda A1 düzeyinde en sık yapılan hata, [[am, is, are]] parçasını unutup yalnızca -ing ile cümle kurmaktır. "She reading now" ya da "I going home" yanlıştır; doğrusu [[She is reading now]] ve [[I am going home]] olmalıdır. Çünkü İngilizcede -ing tek başına zaman çekimi yapamaz, mutlaka be fiilinden destek almalıdır.\n\nİkinci yaygın hata ise olumsuz ya da soru cümlesinde [[do / does]] kullanmaya çalışmaktır. "Do you playing?" veya "He doesn\'t working" yanlıştır. Şimdiki zamanın kendi yardımcı fiili zaten [[am, is, are]] olduğu için cümleye asla do veya does girmez. Doğrusu [[Are you playing?]] ve [[He isn\'t working]] şeklindedir.',
        ornekler: [
          { en: 'I [[am waiting]] for the bus.', tr: 'Otobüsü [[bekliyorum]].' },
          { en: '[[Are]] you [[watching]] a film?', tr: 'Bir film [[mi izliyorsun]]?' },
          { en: 'He [[isn\'t wearing]] a coat today.', tr: 'Bugün palto [[giymiyor]].' },
          { en: 'She [[is studying]] for her exam.', tr: 'Sınavı için [[ders çalışıyor]].' },
        ],
        not: 'Şimdiki zamanda asla [[do / does]] kullanma; olumsuz ve soru her zaman [[am / is / are]] ile yapılır.',
      },
      {
        baslik: 'Dikkat: Her -yor şimdiki zaman değildir',
        metin: 'Türkçede "Seni seviyorum", "Cevabı biliyorum", "Bir çay istiyorum" veya "Seni anlıyorum" derken hep -yor eki kullanırız. Bu yüzden öğrenciler İngilizcede de bu fiillere -ing getirme eğiliminde olur. Ancak İngilizcede önemli bir ayrım vardır.\n\n[[like, love, want, know, understand, need]] gibi fiziksel bir hareket değil de duygu, düşünce veya ihtiyaç anlatan fiillere [[durum fiili]] (state verb) denir. Bu fiiller tam şu an için konuşuyor olsan bile genellikle [[-ing]] almaz; onun yerine geniş zamanla kullanılır. Yani "I am wanting water" değil [[I want water]], "She is knowing him" değil [[She knows him]] denir.',
        ornekler: [
          { en: 'I [[want]] a cup of tea right now.', tr: 'Şu an bir fincan çay [[istiyorum]].' },
          { en: 'She [[knows]] the answer.', tr: 'Cevabı [[biliyor]].' },
          { en: 'Do you [[understand]] this word?', tr: 'Bu kelimeyi [[anlıyor musun]]?' },
          { en: 'We [[need]] some help at the moment.', tr: 'Şu anda biraz yardıma [[ihtiyacımız var]].' },
        ],
        not: '[[like, love, want, know, understand, need]] fiillerini şimdiki zamanda değil, geniş zamanda kullan.',
      },
    ],
  },

  'ps_pc_fark': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Türkçedeki tek -yor, İngilizcede iki ayrı zaman',
        metin: 'Türkçede hem düzenli alışkanlıklarımızı hem de tam şu an yaptığımız işleri çoğu zaman aynı ekle, yani [[-yor]] ekiyle anlatırız: "Her gün işe yürüyerek gidiyorum" ve "Bugün yağmur yağıyor, otobüse biniyorum." Biz Türkçede bağlamdan hangisinin alışkanlık, hangisinin anlık durum olduğunu zahmetsizce anlarız.\n\nİngilizcede ise bu iki anlam kesin bir çizgiyle ayrılır. Alışkanlıklar, düzenli rutinler ve kalıcı gerçekler için [[geniş zaman]] (Present Simple); yalnızca konuşma anında ya da geçici bir süreliğine gerçekleşen işler için [[şimdiki zaman]] (Present Continuous) kullanılır. Bu iki zamanı doğru ayırmak, A2 seviyesinde cümlelerinin doğal ve hatasız olmasını sağlar.',
        ornekler: [
          { en: 'I usually [[walk]] to work, but today I [[am taking]] the bus.', tr: 'Genellikle işe [[yürürüm]], ama bugün otobüse [[biniyorum]].' },
          { en: 'She [[teaches]] maths, and right now she [[is checking]] homework.', tr: 'Matematik [[öğretir]] ve şu an ödevleri [[kontrol ediyor]].' },
          { en: 'We [[live]] in Izmir, but this month we [[are staying]] in Bursa.', tr: 'İzmir\'de [[yaşıyoruz]], ama bu ay Bursa\'da [[kalıyoruz]].' },
          { en: 'He normally [[drinks]] tea, but at the moment he [[is drinking]] coffee.', tr: 'Normalde çay [[içer]], ama şu anda kahve [[içiyor]].' },
        ],
        not: 'Genel düzen ve alışkanlık = [[geniş zaman]]; şu anki eylem ve geçici istisna = [[şimdiki zaman]].',
      },
      {
        baslik: 'Zaman ipuçlarını doğru okumak',
        metin: 'Hangi zamanı seçeceğine karar verirken cümledeki zaman ifadeleri sana çok net ipuçları verir. Geniş zaman, işin düzenli aralıklarla tekrarlandığını gösteren kelimelerle birlikte kullanılır: [[every day]], [[always]], [[usually]], [[often]], [[sometimes]], [[never]], [[on Mondays]], [[once a week]].\n\nŞimdiki zamanın ipuçları ise odağı tam konuşma anına ya da sınırlı bir döneme çeker: [[now]], [[right now]], [[at the moment]], [[today]], [[this week]], [[these days]], [[Look!]]. Bir cümlede alışkanlık ile bugünkü istisna "but" bağlacıyla karşılaştırılıyorsa ilk taraf geniş zaman, istisna olan ikinci taraf ise şimdiki zamanla kurulur.',
        ornekler: [
          { en: 'He [[plays]] tennis [[every Saturday]].', tr: '[[Her cumartesi]] tenis [[oynar]].' },
          { en: '[[Look!]] They [[are playing]] tennis in the park.', tr: '[[Bak!]] Parkta tenis [[oynuyorlar]].' },
          { en: 'I [[usually finish]] work at five.', tr: 'İşi [[genellikle]] beşte [[bitiririm]].' },
          { en: 'I [[am working]] late [[this week]].', tr: '[[Bu hafta]] geç saatlere kadar [[çalışıyorum]].' },
        ],
        not: '[[every day / usually]] görürsen geniş zaman; [[now / today / this week]] görürsen şimdiki zaman seç.',
      },
      {
        baslik: 'Kalıcı durum mu, geçici durum mu?',
        metin: 'Her cümlede "always" ya da "now" gibi açık bir zaman kelimesi bulunmaz; bazen hangi zamanı seçtiğin doğrudan cümlenin anlamını değiştirir. Örneğin [[She works at a bank]] dediğinde bunun onun kalıcı mesleği olduğunu söylersin. Buna karşılık [[She is working at a cafe this summer]] dediğinde bu işin geçici olduğunu, yaz bitince sona ereceğini vurgularsın.\n\nAynı fark günlük sorularda da karşımıza çıkar. [[Where do you live?]] sorusu kalıcı olarak yaşadığın şehri sorarken, [[Where are you staying?]] sorusu bir tatil veya iş gezisi sırasında geçici olarak nerede kaldığını sorar. Yani geniş zaman "kalıcı", şimdiki zaman "geçici" çerçevesi çizer.',
        ornekler: [
          { en: 'My brother [[works]] as an engineer.', tr: 'Ağabeyim mühendis olarak [[çalışıyor]].' },
          { en: 'He [[is working]] on a short project in Ankara.', tr: 'Ankara\'da kısa bir proje üzerinde [[çalışıyor]].' },
          { en: 'Where [[do]] you [[live]]? — I [[live]] in Eskişehir.', tr: 'Nerede [[yaşıyorsun]]? — Eskişehir\'de [[yaşıyorum]].' },
          { en: 'Where [[are]] you [[staying]]? — I\'m [[staying]] with my aunt.', tr: 'Nerede [[kalıyorsun]]? — Teyzemde [[kalıyorum]].' },
        ],
        not: 'Kalıcı meslek ve yaşam düzeni için [[geniş zaman]], kısa süreli ve geçici durumlar için [[şimdiki zaman]] kullan.',
      },
      {
        baslik: 'Durum fiilleri (State verbs) neden -ing almaz?',
        metin: 'İki zaman arasındaki en önemli istisna [[durum fiilleri]] (state verbs) grubudur. Bu fiiller koşmak, yemek yemek ya da yazmak gibi fiziksel bir hareket anlatmaz; bunun yerine zihinsel bir durumu, duyguyu ya da sahipliği ifade eder. Düşünce fiilleri ([[know, believe, remember, understand, mean]]), duygu ve istek fiilleri ([[like, love, hate, want, prefer, need]]) ve sahiplik fiilleri ([[have, own, belong]]) bu gruba girer.\n\nBu fiillerle anlatılan durum tam şu an için geçerli olsa bile şimdiki zaman kurulmaz, [[geniş zaman]] kullanılır. Örneğin bir kuralı tam o anda anladığında "I am understanding now" değil, [[I understand now]] dersin.',
        ornekler: [
          { en: 'I [[know]] the answer right now.', tr: 'Cevabı şu an [[biliyorum]].' },
          { en: 'She [[doesn\'t like]] spicy food.', tr: 'Baharatlı yemekleri [[sevmez]].' },
          { en: 'Do you [[remember]] his name?', tr: 'Onun adını [[hatırlıyor musun]]?' },
          { en: 'They [[want]] to go home now.', tr: 'Şu an eve gitmek [[istiyorlar]].' },
          { en: 'This umbrella [[belongs]] to me.', tr: 'Bu şemsiye bana [[ait]].' },
        ],
        not: 'Cümlede [[now]] olsa bile [[know, want, like, understand, need, remember]] fiilleri geniş zamanda kalır.',
      },
      {
        baslik: 'İnce noktalar ve sık yapılan hatalar',
        metin: 'Bazı fiiller farklı anlamlarda kullanıldığında hem durum hem de hareket fiili olabilir. En güzel örnek [[have]] fiilidir. "Sahip olmak" anlamında bir durumdur ve -ing almaz: [[I have a car]]. Ancak "kahvaltı yapmak, öğle yemeği yemek, duş almak" anlamında bir eylemdir ve şimdiki zamanda kullanılabilir: [[I am having lunch now]]. Benzer şekilde [[think]] "fikir belirtmek" anlamında geniş zamandadır ([[I think it\'s great]]), "zihninde bir konuyu düşünmek" anlamında şimdiki zaman alabilir ([[I\'m thinking about the holiday]]).\n\nEn sık yapılan hata ise alışkanlıklarda "I am going to school every day" demektir; doğrusu [[I go to school every day]] olmalıdır.',
        ornekler: [
          { en: 'She [[has]] two dogs at home.', tr: 'Evde iki köpeği [[var]].' },
          { en: 'She [[is having]] lunch with her friends now.', tr: 'Şu an arkadaşlarıyla öğle yemeği [[yiyor]].' },
          { en: 'I [[think]] this book is very interesting.', tr: 'Bu kitabın çok ilginç olduğunu [[düşünüyorum]].' },
          { en: 'Be quiet, please. I [[am thinking]] about the question.', tr: 'Sessiz ol lütfen. Soru hakkında [[düşünüyorum]].' },
        ],
        not: '[[have]] sahiplikte şimdiki zaman almaz (has a car), eylem kalıplarında şimdiki zaman alabilir (is having lunch).',
      },
    ],
  },

  'pc_gelecek': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Şimdiki zamanla gelecek nasıl anlatılır?',
        metin: 'Türkçede gelecekle ilgili kesinleşmiş bir planımızdan bahsederken çoğu zaman "-ecek" yerine şimdiki zaman ekini kullanırız: "Yarın doktorla görüşüyorum", "Cuma günü İzmir\'e uçuyoruz" ya da "Bu akşam arkadaşlarla buluşuyoruz." Bunu dediğimizde olayın sadece bir niyet olmadığını, çoktan ayarlandığını hissettiririz.\n\nİngilizcede de birebir aynı kural vardır. Gününü, saatini, yerini ya da kiminle yapacağını önceden ayarladığın [[kesin gelecek planları]] (arrangements) için şimdiki zaman, yani [[am / is / are + fiil-ing]] kullanılır. Biletini aldığın bir yolculuk, saatini belirlediğin bir randevu ya da misafir davet ettiğin bir akşam yemeği bu yapının en doğal kullanım alanlarıdır.',
        ornekler: [
          { en: 'I\'m [[meeting]] Ali tomorrow afternoon.', tr: 'Yarın öğleden sonra Ali ile [[buluşuyorum]].' },
          { en: 'We\'re [[flying]] to Izmir on Friday.', tr: 'Cuma günü İzmir\'e [[uçuyoruz]].' },
          { en: 'She is [[seeing]] the dentist at three o\'clock.', tr: 'Saat üçte diş hekimine [[gidiyor]].' },
          { en: 'They are [[having]] dinner with us tonight.', tr: 'Bu akşam bizimle akşam yemeği [[yiyorlar]].' },
        ],
        not: 'Ajandaya yazılmış, saat ve kişi olarak ayarlanmış gelecek planlar için [[am/is/are + fiil-ing]] kullanılır.',
      },
      {
        baslik: 'Gelecek zaman ifadesi neden şarttır?',
        metin: 'Şimdiki zaman yapısı tek başına hem "tam şu an" hem de "ayarlanmış gelecek planı" anlamına gelebilir. Bu yüzden cümlenin gelecekten bahsettiğini netleştirmek için neredeyse her zaman bir [[gelecek zaman ifadesi]] eklenir (ya da konuşmanın konusu zaten gelecek bir gün olmalıdır).\n\nÖrneğin tek başına "I am flying to Izmir" dersen karşındaki kişi senin şu an uçakta olduğunu düşünebilir. Ancak cümlenin sonuna [[tomorrow]] (yarın), [[tonight]] (bu gece), [[this evening]] (bu akşam), [[this weekend]] (bu hafta sonu), [[next week]] (gelecek hafta) veya [[on Friday]] (cuma günü) eklediğinde anlam anında geleceğe döner ve hiçbir belirsizlik kalmaz.',
        ornekler: [
          { en: 'He is starting his new job [[next Monday]].', tr: 'Yeni işine [[gelecek pazartesi]] başlıyor.' },
          { en: 'Are you doing anything [[this weekend]]?', tr: '[[Bu hafta sonu]] bir şey yapıyor musun?' },
          { en: 'We aren\'t working [[tomorrow]].', tr: '[[Yarın]] çalışmıyoruz.' },
          { en: 'She is arriving at the airport [[at eight tonight]].', tr: '[[Bu akşam sekizde]] havaalanına varıyor.' },
        ],
        not: 'Gelecek anlamı vermek için cümleye [[tomorrow, tonight, next week, on Friday]] gibi bir zaman ifadesi ekle.',
      },
      {
        baslik: 'Olumlu, olumsuz ve soru kalıpları',
        metin: 'Bu konunun en güzel yanlarından biri, yeni bir dilbilgisi formülü ezberlemene gerek olmamasıdır. Bildiğin normal şimdiki zamanın tüm kuralları burada aynen geçerlidir. Olumlu cümlede [[özne + am/is/are + fiil-ing]], olumsuzda [[am not / isn\'t / aren\'t + fiil-ing]], soruda ise [[Am/Is/Are + özne + fiil-ing?]] kullanılır.\n\nGünlük İngilizcede bir arkadaşının planlarını sormak ya da bir daveti konuşmak için bu sorular çok sık kullanılır. Özellikle [[What are you doing tonight?]] (Bu akşam ne yapıyorsun?) ve [[Are you coming on Saturday?]] (Cumartesi geliyor musun?) kalıpları gerçek konuşmalarda hemen her gün karşına çıkar.',
        ornekler: [
          { en: 'What [[are]] you [[doing]] tomorrow evening?', tr: 'Yarın akşam ne [[yapıyorsun]]?' },
          { en: '[[Are]] they [[coming]] to the meeting next week?', tr: 'Gelecek hafta toplantıya [[geliyorlar mı]]?' },
          { en: 'I\'m [[not going]] out tonight.', tr: 'Bu gece dışarı [[çıkmıyorum]].' },
          { en: '[[Is]] she [[taking]] the early train on Sunday?', tr: 'Pazar günü erken trene [[mi biniyor]]?' },
        ],
        not: 'Birinin gelecek planını sormanın en doğal yolu: [[What are you doing + gelecek zaman?]]',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'A2 öğrencilerinin bu konuda yaptığı birinci hata, yardımcı fiil olan [[am, is, are]] parçasını unutmak ya da fiile -ing eklememektir. "I meeting him tomorrow" ve "We are fly on Friday" yanlıştır; doğrusu [[I\'m meeting him tomorrow]] ve [[We are flying on Friday]] olmalıdır.\n\nİkinci ve daha ince bir hata ise kendi kontrolümüz dışındaki olaylar ya da hava tahminleri için bu yapıyı kullanmaktır. Yağmurun yağması senin başkasıyla ayarladığın bir randevu değildir; bu yüzden "It is raining tomorrow" denmez. Hava tahmini veya genel gelecek öngörüleri için "It is going to rain" ya da "It will rain" kullanılır; gelecek anlamında şimdiki zaman yalnızca [[insanların ayarladığı planlar]] içindir.',
        ornekler: [
          { en: 'I\'m [[visiting]] my parents this Sunday.', tr: 'Bu pazar annemle babamı [[ziyaret ediyorum]].' },
          { en: 'We [[are moving]] to a new flat next month.', tr: 'Gelecek ay yeni bir daireye [[taşınıyoruz]].' },
          { en: 'He [[isn\'t playing]] in tomorrow\'s match.', tr: 'Yarınki maçta [[oynamıyor]].' },
          { en: '[[Are]] you [[staying]] in Izmir next week?', tr: 'Gelecek hafta İzmir\'de [[mi kalıyorsun]]?' },
        ],
        not: 'Gelecekteki hava durumu ve tahmini olaylar için şimdiki zaman kullanılmaz; bu kullanım yalnızca [[ayarlanmış planlar]] içindir.',
      },
      {
        baslik: 'İnce nokta: Kişisel plan mı, sabit çizelge mi?',
        metin: 'Gelecekten bahsederken iki yakın kullanım arasındaki farkı bilmek seni bir adım öne taşır. Kendi ayarladığın kişisel planlar, randevular, buluşmalar ve yolculuklar için [[şimdiki zaman]] kullanılır: [[We\'re catching the nine o\'clock train tomorrow]] (Yarın dokuz trenine biniyoruz).\n\nBuna karşılık senin kişisel kararın olmayan, resmî olarak önceden belirlenmiş [[tren ve uçak saatleri, ders programları, sinema seansları]] gibi sabit takvimler için İngilizcede genellikle [[geniş zaman]] tercih edilir: [[The train leaves at nine o\'clock]] (Tren saat dokuzda kalkar). Kısacası: kişisel plan ve randevuda şimdiki zaman, sabit tarifede geniş zaman.',
        ornekler: [
          { en: 'We\'re [[catching]] the nine o\'clock train tomorrow.', tr: 'Yarın saat dokuz trenine [[biniyoruz]].' },
          { en: 'The train [[leaves]] at nine o\'clock.', tr: 'Tren saat dokuzda [[kalkar]].' },
          { en: 'I\'m [[taking]] my driving test on Tuesday.', tr: 'Salı günü ehliyet sınavına [[giriyorum]].' },
          { en: 'My new classes [[start]] next Monday.', tr: 'Yeni derslerim gelecek pazartesi [[başlıyor]].' },
        ],
        not: 'Kişisel planın: [[I\'m leaving tomorrow]]; tren/uçak tarifesi: [[The train leaves at 9]].',
      },
    ],
  },

  'was_were': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'was ve were ne işe yarar?',
        metin: 'Türkçede geçmişteki bir durumu, duyguyu, mesleği ya da bir kişinin nerede bulunduğunu anlatırken kelimenin sonuna -dim, -din, -di, -dik gibi ekler getiririz: "Dün evdeydim", "Hava çok soğuktu", "Çok mutlulardı." Dikkat edersen bu cümlelerde "gitmek, yemek, çalışmak" gibi bir hareket fiili yoktur; yalnızca geçmişteki bir hâl veya konum anlatılır.\n\nİngilizcede bu tür durum cümleleri [[be]] (olmak) fiilinin geçmiş hâli olan [[was]] ve [[were]] ile kurulur. Yani şimdiki zamanda kullandığın [[am, is, are]] kelimeleri, geçmiş zamana geçince yerini [[was]] ve [[were]] kelimelerine bırakır. Dün nerede olduğunu, tatilinin nasıl geçtiğini ya da çocukken nasıl biri olduğunu anlatmak için bu iki kelime vazgeçilmezdir.',
        ornekler: [
          { en: 'I [[was]] at home yesterday.', tr: 'Dün evde[[ydim]].' },
          { en: 'The weather [[was]] cold last week.', tr: 'Geçen hafta hava soğuk[[tu]].' },
          { en: 'They [[were]] very happy.', tr: 'Çok mutlu[[lardı]].' },
          { en: 'We [[were]] in Antalya last summer.', tr: 'Geçen yaz Antalya\'da[[ydık]].' },
        ],
        not: '[[am / is / are]] şimdiki durumlar içindir; [[was / were]] geçmişteki durumlar içindir.',
      },
      {
        baslik: 'Hangisini seçeceğim: was mı, were mi?',
        metin: 'İngilizcede was ve were arasında seçim yapmak çok kolaydır; kararı her zamanki gibi cümlenin başındaki [[özne]] verir. Şimdiki zamandaki üçlü yapı (am, is, are) geçmiş zamanda yalnızca ikiye iner.\n\n[[I, he, she, it]] özneleri ve bunların yerine geçen bütün tekil isimler (Ali, my mother, the film, the weather) için [[was]] kullanılır. [[you, we, they]] özneleri ve bütün çoğul isimler (my friends, the students, the shops) için ise [[were]] kullanılır. Kısaca şu eşleşmeyi aklında tutabilirsin: [[am]] ve [[is]] geçmişte [[was]] olur; [[are]] ise geçmişte [[were]] olur.',
        ornekler: [
          { en: 'I [[was]] tired after work.', tr: 'İşten sonra yorgun[[dum]].' },
          { en: 'She [[was]] a teacher ten years ago.', tr: 'On yıl önce öğretmen[[di]].' },
          { en: 'The exam [[was]] very easy.', tr: 'Sınav çok kolay[[dı]].' },
          { en: 'You [[were]] right about the address.', tr: 'Adres konusunda haklı[[ydın]].' },
          { en: 'My friends [[were]] at the cafe.', tr: 'Arkadaşlarım kafede[[ydi]].' },
        ],
        not: '[[I / he / she / it]] + [[was]]; [[you / we / they]] + [[were]].',
      },
      {
        baslik: 'Olumsuz cümle, soru ve kısa cevaplar',
        metin: 'Olumsuz cümle kurmak için [[was]] ve [[were]] kelimelerinin hemen arkasına [[not]] eklenir. Günlük konuşmada neredeyse her zaman birleşik kısa biçimler kullanılır: [[wasn\'t]] (was not) ve [[weren\'t]] (were not). Başka hiçbir yardımcı kelimeye gerek yoktur.\n\nSoru sorarken ise [[Was]] ya da [[Were]] öznenin önüne, cümlenin en başına taşınır. Kısa cevap verirken de sorudaki yapı kullanılır: [[Yes, I was / No, I wasn\'t]] veya [[Yes, they were / No, they weren\'t]]. Eğer yer, zaman veya neden sormak istersen [[Where, When, Why, Who, How]] soru kelimelerini Was/Were\'in önüne eklemen yeterlidir.',
        ornekler: [
          { en: 'I [[wasn\'t]] at school yesterday.', tr: 'Dün okulda [[değildim]].' },
          { en: 'They [[weren\'t]] ready for the trip.', tr: 'Gezi için hazır [[değillerdi]].' },
          { en: '[[Was]] she angry? — No, she [[wasn\'t]].', tr: 'Kızgın [[mıydı]]? — Hayır, [[değildi]].' },
          { en: '[[Were]] you at home last night? — Yes, I [[was]].', tr: 'Dün gece evde [[miydin]]? — Evet, [[evdeydim]].' },
          { en: 'Where [[were]] you yesterday morning?', tr: 'Dün sabah nerede[[ydin]]?' },
        ],
        not: 'Soru sorarken sadece [[Was / Were]] kelimesini öznenin önüne al: "You were…" → [[Were you…?]]',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'A1 seviyesinde en sık yapılan iki hata vardır. Birincisi, geçmiş zaman anlatırken [[was / were]] bulunan cümlelere [[did]] ya da [[didn\'t]] karıştırmaktır. "Did you were at home?" veya "I didn\'t was tired" kesinlikle yanlıştır. Çünkü [[was]] ve [[were]] kendi başına hem olumsuz hem de soru yapabilen güçlü fiillerdir; yanlarına asla did gelmez.\n\nİkinci yaygın hata ise tek bir kişiye "sen" diye hitap ederken "you was" demektir. İngilizcede [[you]] zamiri ister tek bir kişiyi ("sen") ister birden çok kişiyi ("siz") anlatsın, dilbilgisi açısından her zaman [[were]] ile kullanılır. Yani doğrusu daima [[You were]] ve [[Were you?]] olur.',
        ornekler: [
          { en: '[[Were you]] busy yesterday?', tr: 'Dün meşgul [[müydün]]?' },
          { en: 'I [[wasn\'t]] hungry at lunch.', tr: 'Öğle yemeğinde aç [[değildim]].' },
          { en: '[[You were]] very helpful today.', tr: 'Bugün çok yardımsever[[din]].' },
          { en: 'The shop [[wasn\'t]] open on Sunday.', tr: 'Dükkân pazar günü açık [[değildi]].' },
        ],
        not: '[[was / were]] olan cümlede asla [[did / didn\'t]] kullanma ve [[you]] ile her zaman [[were]] seç.',
      },
      {
        baslik: 'Geçmişte "vardı / yoktu": There was ve There were',
        metin: 'Şimdiki zamanda bir yerde bir şeyin bulunduğunu söylemek için kullandığımız "There is" ve "There are" kalıpları geçmiş zamanda [[There was]] ve [[There were]] olur. Tekil isimlerle ve sayılamayan isimlerle [[There was]] (vardı) veya [[There wasn\'t]] (yoktu) kullanılır.\n\nÇoğul isimlerle ise [[There were]] (vardı) veya [[There weren\'t]] (yoktu) seçilir. Soru sorarken yine sadece was/were başa alınır: [[Was there…?]] ve [[Were there…?]]. Geçmişte yaşadığın bir mahalleyi, gittiğin bir konseri ya da bir odada nelerin bulunduğunu anlatırken bu kalıp cümlelerini çok kolaylaştırır.',
        ornekler: [
          { en: '[[There was]] a big park near our old house.', tr: 'Eski evimizin yakınında büyük bir park [[vardı]].' },
          { en: '[[There were]] many people at the concert.', tr: 'Konserde çok sayıda insan [[vardı]].' },
          { en: '[[There wasn\'t]] any milk in the fridge.', tr: 'Buzdolabında hiç süt [[yoktu]].' },
          { en: '[[Were there]] any questions after the lesson?', tr: 'Dersten sonra hiç soru [[var mıydı]]?' },
        ],
        not: 'Tekil/sayılamaz isim → [[There was]]; çoğul isim → [[There were]].',
      },
    ],
  },
  'past_olumlu': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Neden geçmiş zamana ihtiyacımız var?',
        metin: 'Günlük konuşmada dün, geçen hafta ya da yıllar önce olup bitmiş olayları sıkça anlatırız. Türkçede bunun için fiilin sonuna -di, -dı, -ti gibi tek bir ek getiririz: "çalıştım", "gitti", "izledik". İngilizcede ise bitmiş geçmiş olayları anlatan [[past simple]] yapısında iki farklı yol vardır: çoğu fiile [[-ed]] eklenir, sık kullanılan bazı fiillerin ise biçimi değişir.\n\nGüzel haber şudur: geniş zamanda he, she ve it özneleri için fiile -s eklemek gerekiyordu; [[past simple]] yapısında böyle bir ayrım yoktur. İster I ister she ister they olsun, olumlu cümlede tüm özneler fiilin aynı geçmiş hâlini ([[V2]]) alır. Bu kural yalnızca be fiilinde (was / were) değişir.',
        ornekler: [
          { en: 'I [[worked]] until 6 pm yesterday.', tr: 'Dün akşam 6\'ya kadar [[çalıştım]].' },
          { en: 'She [[went]] to the library after class.', tr: 'Dersten sonra kütüphaneye [[gitti]].' },
          { en: 'We [[watched]] a great film last night.', tr: 'Dün gece harika bir film [[izledik]].' },
          { en: 'They [[played]] chess in the garden.', tr: 'Bahçede satranç [[oynadılar]].' },
        ],
        not: 'Olumlu geçmiş zaman cümlesinde (be fiili hariç) özne ne olursa olsun fiilin [[aynı ikinci hâli]] kullanılır.',
      },
      {
        baslik: 'Düzenli fiiller ve -ed yazım kuralları',
        metin: 'İngilizcede fiillerin büyük çoğunluğu düzenlidir ve geçmiş hâlini oluşturmak için sonlarına [[-ed]] alır: work → [[worked]], clean → [[cleaned]], watch → [[watched]]. Ancak yazım sırasında dikkat etmen gereken üç küçük kural vardır. İlk olarak, fiil zaten -e harfiyle bitiyorsa sonuna yalnızca [[-d]] eklenir: live → [[lived]], like → [[liked]].\n\nİkinci olarak, fiil bir ünsüz harf + y ile bitiyorsa y düşer ve [[-ied]] gelir: study → [[studied]], try → [[tried]]. Buna karşılık ünlü harf + y ile biten fiillerde y korunur: play → [[played]], stay → [[stayed]]. Üçüncü olarak, tek heceli ve tek ünlü + tek ünsüz harfle biten fiillerde (w, x, y hariç) son ünsüz çift yazılır: stop → [[stopped]], plan → [[planned]].',
        ornekler: [
          { en: 'She [[lived]] in Izmir for two years.', tr: 'İki yıl boyunca İzmir\'de [[yaşadı]].' },
          { en: 'He [[studied]] English all weekend.', tr: 'Tüm hafta sonu İngilizce [[çalıştı]].' },
          { en: 'The bus [[stopped]] in front of the school.', tr: 'Otobüs okulun önünde [[durdu]].' },
          { en: 'We [[stayed]] at a small hotel near the sea.', tr: 'Denize yakın küçük bir otelde [[kaldık]].' },
        ],
        not: 'Ünlü harf + y ile biten düzenli fiillerde y düşmez: [[play → played]], [[enjoy → enjoyed]].',
      },
      {
        baslik: 'Düzensiz fiiller (İkinci hâl)',
        metin: 'Günlük hayatta en sık kullanılan fiillerin bir kısmı [[-ed]] kuralına uymaz. Bunlara "düzensiz fiil" denir ve geçmiş zamanda kendi ikinci hâlleri ([[V2]]) kullanılır. Örneğin go → [[went]], see → [[saw]], eat → [[ate]], buy → [[bought]], take → [[took]], make → [[made]], come → [[came]] ve have → [[had]] biçiminde değişir.\n\nBazı düzensiz fiillerin yazımı ise hiç değişmez: put → [[put]], cut → [[cut]], cost → [[cost]] ve read → [[read]]. Düzensiz fiilleri tek seferde uzun listelerden ezberlemeye çalışmak yerine, her gün 5-6 tanesini kendi kurduğun kısa cümleler içinde kullanmak çok daha kalıcı bir öğrenme sağlar.',
        ornekler: [
          { en: 'I [[went]] to the market this morning.', tr: 'Bu sabah markete [[gittim]].' },
          { en: 'She [[bought]] a new notebook yesterday.', tr: 'Dün yeni bir defter [[satın aldı]].' },
          { en: 'We [[ate]] pasta for dinner.', tr: 'Akşam yemeğinde makarna [[yedik]].' },
          { en: 'He [[wrote]] three emails before noon.', tr: 'Öğleden önce üç e-posta [[yazdı]].' },
          { en: 'They [[had]] a long meeting on Monday.', tr: 'Pazartesi günü uzun bir toplantı [[yaptılar]].' },
        ],
        not: '[[put]], [[cut]] ve [[read]] gibi bazı düzensiz fiillerin birinci ve ikinci hâli aynı yazılır.',
      },
      {
        baslik: 'Zaman ifadeleri ve cümle sırası',
        metin: 'Geçmiş zaman cümlelerinde olayın ne zaman bittiğini göstermek için sıkça belirli zaman ifadeleri kullanırız: [[yesterday]] (dün), [[last night]] (dün gece), [[last week]] (geçen hafta), [[two days ago]] (iki gün önce), [[in 2022]] (2022\'de). Türkçede fiil cümlenin en sonunda durur, zaman ifadesi ise başa yakın olur. İngilizcede ise fiil özneden hemen sonra gelir.\n\nZaman ifadesi İngilizcede en doğal hâliyle cümlenin en sonunda yer alır: "I visited my uncle yesterday." Zamanı özellikle vurgulamak istersen cümlenin başına da alabilirsin; bu durumda arkasına virgül konur. Ayrıca [[ago]] kelimesinin her zaman sürenin sonunda durduğunu unutma: [[three hours ago]] (üç saat önce).',
        ornekler: [
          { en: 'We [[visited]] our grandparents [[last Sunday]].', tr: '[[Geçen pazar]] dedemleri [[ziyaret ettik]].' },
          { en: 'She [[finished]] the book [[three days ago]].', tr: 'Kitabı [[üç gün önce]] [[bitirdi]].' },
          { en: '[[Yesterday]], I [[cleaned]] my entire room.', tr: '[[Dün]] bütün odamı [[temizledim]].' },
          { en: 'He [[moved]] to Ankara [[in 2021]].', tr: '[[2021\'de]] Ankara\'ya [[taşındı]].' },
        ],
        not: '[[ago]] kelimesi her zaman sürenin ardından gelir: [[two weeks ago]], [[ten minutes ago]].',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'Öğrencilerin bu konuda en sık yaptığı ilk hata, düzensiz fiillere de [[-ed]] eklemektir: "goed" ya da "buyed" değil, mutlaka [[went]] ve [[bought]] yazmalısın. İkinci yaygın hata ise eylem fiilinin önüne fazladan [[was]] veya [[were]] koymaktır. "I was went" ya da "She was worked" kesinlikle yanlıştır; olumlu geçmiş zamanda eylem fiili tek başına ikinci hâliyle durur.\n\nÜçüncü hata, yazım değişikliklerini atlamaktır: "studyed" yerine [[studied]], "stoped" yerine [[stopped]] yazılır. Özetle: geçmişte tamamlanmış bir olayı olumlu anlatırken tüm öznelerde fiilin ikinci hâlini (düzenliyse [[-ed]], düzensizse [[V2]]) kullan, önüne was/were ekleme ve zaman ifadesini genelde cümle sonuna yerleştir.',
        ornekler: [
          { en: 'I [[went]] home early.', tr: 'Eve erken [[gittim]].' },
          { en: 'She [[studied]] hard for the exam.', tr: 'Sınav için çok [[çalıştı]].' },
          { en: 'They [[came]] to the party together.', tr: 'Partiye birlikte [[geldiler]].' },
          { en: 'He [[watched]] the match last night.', tr: 'Dün gece maçı [[izledi]].' },
        ],
        not: 'Olumlu geçmiş zaman cümlesinde eylem fiilinin önüne [[was / were]] getirme.',
      },
    ],
  },
  'past_olumsuz_soru': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Geçmiş zamanda neden did kullanılır?',
        metin: 'Türkçede geçmiş zamanı olumsuz yapmak için fiile -medi/-madı eki getiririz ("gitmedim"), soru yapmak için ise mi/mı kelimesini ekleriz ("gittin mi?"). İngilizcede eylem fiilleri doğrudan "not" almaz ve soru yapmak için cümlenin başına geçmez; "I went not" veya "Watched you?" gibi ifadeler yanlıştır.\n\nBunun yerine tüm yükü tek bir yardımcı fiil taşır: [[did]]. Olumsuz cümlede [[didn\'t]] (resmî hâliyle [[did not]]), soru cümlesinde ise öznenin önünde [[Did]] kullanılır. Geniş zamandaki don\'t / doesn\'t ayrımını hatırla; geçmiş zamanda böyle bir ayrım yoktur. I, you, he, she, it, we ve they öznelerinin tamamında yalnız [[did]] ve [[didn\'t]] kullanılır.',
        ornekler: [
          { en: 'I [[didn\'t]] watch TV last night.', tr: 'Dün gece televizyon [[izlemedim]].' },
          { en: 'She [[didn\'t]] go to work yesterday.', tr: 'Dün işe [[gitmedi]].' },
          { en: '[[Did]] you [[call]] your friend?', tr: 'Arkadaşını [[aradın mı]]?' },
          { en: '[[Did]] they [[enjoy]] the trip?', tr: 'Geziden [[keyif aldılar mı]]?' },
        ],
        not: 'Geçmiş zamanda (be fiili hariç) özneler arasında fark yoktur; he, she, it dâhil tüm öznelerde [[did / didn\'t]] gelir.',
      },
      {
        baslik: 'Olumsuz cümle: didn\'t + yalın fiil',
        metin: 'Geçmiş zamanda (be fiili hariç) olumsuz cümle kurarken kalıp aynıdır: Özne + [[didn\'t]] + yalın fiil ([[V1]]). Buradaki en kritik kural şudur: [[didn\'t]] zaten cümleye geçmiş zaman anlamını verir. Bu yüzden asıl fiil bir daha [[-ed]] almaz ve düzensiz ikinci hâliyle yazılmaz; sözlükteki eksiz ilk hâline döner.\n\nÖrneğin olumlu cümlede "I [[went]]" derken olumsuzda "I [[didn\'t go]]" deriz. Benzer biçimde "She [[worked]]" cümlesi olumsuzda "She [[didn\'t work]]" olur. Günlük konuşmada ve standart yazıda [[didn\'t]] çok yaygındır; resmî metinlerde veya güçlü bir vurgu yapmak istediğinde [[did not]] biçimini tercih edebilirsin.',
        ornekler: [
          { en: 'We [[didn\'t buy]] anything at the mall.', tr: 'Alışveriş merkezinden hiçbir şey [[almadık]].' },
          { en: 'He [[didn\'t finish]] his homework on time.', tr: 'Ödevini zamanında [[bitirmedi]].' },
          { en: 'I [[didn\'t see]] your message until evening.', tr: 'Mesajını akşama kadar [[görmedim]].' },
          { en: 'They [[did not agree]] with the new plan.', tr: 'Yeni planı [[kabul etmediler]].' },
        ],
        not: '[[didn\'t]] kelimesinden sonra gelen fiil her zaman [[yalın (V1)]] kalır: didn\'t go, didn\'t play.',
      },
      {
        baslik: 'Soru cümleleri ve kısa cevaplar',
        metin: 'Evet/hayır sorusu kurmak için cümlenin başına [[Did]] koyar, ardından özneyi ve yalın fiili ([[V1]]) getirirsin: [[Did + özne + V1?]]. Bu sorulara kısa cevap verirken asıl fiili tekrarlamak yerine yalnızca [[did]] veya [[didn\'t]] kullanılır: "Yes, I did." ya da "No, she didn\'t." ("Yes, I went." kısa cevap olarak doğal değildir.)\n\nWhat, where, when, why, how gibi soru kelimeleri kullanmak istediğinde bunları [[did]] kelimesinin hemen önüne koyarsın: "Where [[did]] you [[go]]?" Küçük ama önemli bir istisna vardır: cümlenin öznesini sorarken (örneğin "Seni kim aradı?") [[did]] kullanılmaz, fiil doğrudan ikinci hâliyle yazılır: "Who [[called]] you?"',
        ornekler: [
          { en: '[[Did]] you [[sleep]] well last night? — Yes, I [[did]].', tr: 'Dün gece iyi [[uyudun mu]]? — Evet, [[uyudum]].' },
          { en: '[[Did]] she [[like]] the gift? — No, she [[didn\'t]].', tr: 'Hediyeyi [[beğendi mi]]? — Hayır, [[beğenmedi]].' },
          { en: 'Where [[did]] they [[stay]] in Antalya?', tr: 'Antalya\'da nerede [[kaldılar]]?' },
          { en: 'What time [[did]] the train [[leave]]?', tr: 'Tren saat kaçta [[kalktı]]?' },
          { en: 'Who [[opened]] the window?', tr: 'Pencereyi kim [[açtı]]?' },
        ],
        not: 'Özne sorulurken [[did]] kullanılmaz: [[Who broke the glass?]] (Bardağı kim kırdı?).',
      },
      {
        baslik: 'Önemli istisna: was / were ile did kullanılmaz',
        metin: 'Türkçede "Okula gitmedim" ile "Evde değildim" cümlelerinin farklı kurulduğunu fark etmişsindir. İngilizcede de aynı ayrım geçerlidir. [[did]] ve [[didn\'t]] yalnızca go, eat, work, like, have gibi eylem ve durum fiilleriyle kullanılır; [[be]] fiilinin geçmiş hâli olan [[was / were]] ile asla bir araya gelmez.\n\nDurum veya yer bildirirken olumsuzluğu [[wasn\'t / weren\'t]], soruyu ise [[Was / Were]] doğrudan kendisi yapar: "I wasn\'t tired", "Were you at home?". Buna karşılık [[have]] fiili geçmiş zamanda normal bir fiil gibi davranır ve [[did / didn\'t]] ile kurulur: "Did you have breakfast?", "I didn\'t have enough time."',
        ornekler: [
          { en: 'I [[wasn\'t]] at home yesterday afternoon.', tr: 'Dün öğleden sonra evde [[değildim]].' },
          { en: '[[Were]] you tired after the long walk?', tr: 'Uzun yürüyüşten sonra yorgun [[muydun]]?' },
          { en: 'She [[didn\'t have]] enough time to eat.', tr: 'Yemek yemek için yeterli zamanı [[yoktu]].' },
          { en: '[[Did]] they [[have]] a good holiday?', tr: 'İyi bir tatil [[geçirdiler mi]]?' },
        ],
        not: '[[was / were]] varsa [[did]] kullanma; ancak [[have]] fiili için [[did / didn\'t]] kullan.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'En yaygın hata, cümlede [[did]] veya [[didn\'t]] varken fiili hâlâ ikinci hâlde bırakmaktır: "I didn\'t went" ya da "Did you watched?" kesinlikle yanlıştır; doğrusu [[didn\'t go]] ve [[Did you watch?]] biçimindedir. İkinci sık hata, geçmiş zaman için yanlışlıkla don\'t / doesn\'t kullanmaktır ("I don\'t see him yesterday" yerine [[I didn\'t see him yesterday]]).\n\nÜçüncü hata ise [[did]] ile [[was / were]] yapılarını karıştırmaktır ("Did you was late?" yerine [[Were you late?]]). Özetle: geçmiş olumsuzda [[didn\'t + V1]], soruda [[Did + özne + V1]] kullan; asıl fiile geçmiş eki koyma ve [[was / were]] cümlelerinde [[did]] kullanma.',
        ornekler: [
          { en: 'I [[didn\'t know]] the answer.', tr: 'Cevabı [[bilmiyordum]].' },
          { en: '[[Did]] you [[see]] the news?', tr: 'Haberleri [[gördün mü]]?' },
          { en: 'He [[wasn\'t]] at the office.', tr: 'Ofiste [[değildi]].' },
          { en: 'Why [[did]] she [[leave]] early?', tr: 'Neden erken [[ayrıldı]]?' },
        ],
        not: 'Altın kural: Cümlede [[did]] veya [[didn\'t]] görüyorsan asıl fiil her zaman [[yalın hâlde]] kalır.',
      },
    ],
  },
  'past_cont': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Past continuous ne anlatır?',
        metin: 'Türkçede geçmişte belli bir anda sürmekte olan bir işi anlatırken -yordu ekini kullanırız: "Saat sekizde film izliyordum", "Dün bu saatte uyuyorduk." İngilizcede tam bu anlamı [[past continuous]] zamanı verir ve [[was / were + V-ing]] kalıbıyla kurulur.\n\nBu zamanı normal geçmiş zamandan (past simple) ayıran şey odak noktasıdır. "I watched a film yesterday" dediğinde olaya başından sonuna bitmiş bir bütün olarak bakarsın. "At 8 pm yesterday, I [[was watching]] a film" dediğinde ise kamerayı saat 8\'e yakınlaştırırsın: eylem saat 8\'den önce başlamıştı ve tam o anda hâlâ devam ediyordu.',
        ornekler: [
          { en: 'At 8 pm yesterday, I [[was watching]] a film.', tr: 'Dün akşam 8\'de bir film [[izliyordum]].' },
          { en: 'She [[was sleeping]] at midnight.', tr: 'Gece yarısı [[uyuyordu]].' },
          { en: 'We [[were studying]] in the library all afternoon.', tr: 'Tüm öğleden sonra kütüphanede [[ders çalışıyorduk]].' },
          { en: 'They [[were waiting]] at the bus stop at noon.', tr: 'Öğlen otobüs durağında [[bekliyorlardı]].' },
        ],
        not: 'Past continuous olayı bitmiş değil, geçmişte belli bir anda [[sürmekteyken]] gösterir.',
      },
      {
        baslik: 'Olumlu, olumsuz ve soru kurulumu',
        metin: 'Kurulum oldukça düzenlidir. Özne [[I, he, she, it]] ise [[was]]; [[you, we, they]] ise [[were]] seçilir ve ardından sonuna [[-ing]] almış fiil gelir. Olumsuz yapmak için [[wasn\'t]] veya [[weren\'t]] kullanılır. Soru kurarken ise [[Was]] ya da [[Were]] öznenin başına alınır; bu zamanda asla [[did]] kullanılmaz.\n\nFiile [[-ing]] eklerken şimdiki zamandaki yazım kuralları aynen geçerlidir: sonu okunmayan -e ile biten fiillerde -e düşer (make → [[making]], write → [[writing]]); tek heceli ve tek ünlü + tek ünsüz harfle bitenlerde (w, x, y hariç) son harf çift yazılır (run → [[running]], sit → [[sitting]]); -ie ile bitenlerde ise -y gelir (lie → [[lying]]).',
        ornekler: [
          { en: 'He [[was writing]] a report at 10 am.', tr: 'Sabah 10\'da bir rapor [[yazıyordu]].' },
          { en: 'I [[wasn\'t reading]] the newspaper.', tr: 'Gazete [[okumuyordum]].' },
          { en: 'They [[weren\'t sitting]] near the window.', tr: 'Pencerenin yanında [[oturmuyorlardı]].' },
          { en: '[[Were]] you [[working]] yesterday evening?', tr: 'Dün akşam [[çalışıyor muydun]]?' },
          { en: 'What [[was]] she [[doing]] at 9 o\'clock?', tr: 'Saat 9\'da ne [[yapıyordu]]?' },
        ],
        not: 'Past continuous sorusu ve olumsuzu [[did]] ile değil, doğrudan [[was / were]] ile yapılır.',
      },
      {
        baslik: 'Başlıca kullanım alanları',
        metin: 'A2 düzeyinde [[past continuous]] yapısının üç temel kullanımını bilmen yeterlidir. Birincisi, geçmişte belli bir saatte veya anda devam eden eylemlerdir: "At 7 am, I [[was having]] breakfast." İkincisi, bir hikâyenin ya da anının arka planını ve ortamını çizmektir: "The sun [[was shining]] and people [[were walking]] along the beach."\n\nÜçüncüsü ise geçmişte aynı anda süren iki uzun eylemi anlatmaktır: "I [[was cooking]] while my brother [[was setting]] the table." Dikkat edersen üç durumda da Türkçede doğal olarak -yordu ekini kullanırız; olaylar o an henüz tamamlanmamıştır.',
        ornekler: [
          { en: 'At this time last week, we [[were flying]] to London.', tr: 'Geçen hafta bu saatte Londra\'ya [[uçuyorduk]].' },
          { en: 'It [[was raining]] heavily and the wind [[was blowing]].', tr: 'Şiddetli yağmur [[yağıyordu]] ve rüzgâr [[esiyordu]].' },
          { en: 'I [[was reading]] while my sister [[was drawing]].', tr: 'Kız kardeşim resim [[çizerken]] ben kitap [[okuyordum]].' },
          { en: 'Everyone [[was talking]] happily in the garden.', tr: 'Bahçede herkes neşeyle [[konuşuyordu]].' },
        ],
        not: 'Bir olayı anlatırken arka planı ve atmosferi tarif etmek için [[was / were + -ing]] kullanılır.',
      },
      {
        baslik: 'İnce nokta: durum fiilleri -ing almaz',
        metin: 'Türkçede "biliyordum", "istiyordum", "seviyordum" derken -yordu ekini rahatça kullanırız. Ancak İngilizcede fiziksel bir hareket değil de duygu, düşünce ya da sahiplik bildiren "durum fiilleri" ([[know, like, love, want, need, understand, believe, have (sahip olmak)]]) genelde [[-ing]] almaz.\n\nBu yüzden "I was knowing" ya da "She was wanting" yerine normal geçmiş zaman kullanılır: [[I knew]], [[She wanted]]. Burada [[have]] fiiline özel dikkat gerekir: "sahip olmak" anlamında -ing almaz ("We [[had]] a small car"), ama "yemek yemek" veya "duş almak" gibi eylem anlamında -ing alabilir ("We [[were having]] dinner at 8 pm").',
        ornekler: [
          { en: 'I [[wanted]] to buy a new coat.', tr: 'Yeni bir palto almak [[istiyordum]].' },
          { en: 'She [[knew]] the address well.', tr: 'Adresi iyi [[biliyordu]].' },
          { en: 'They [[had]] a small house by the sea.', tr: 'Deniz kenarında küçük bir evleri [[vardı]].' },
          { en: 'We [[were having]] dinner when you arrived.', tr: 'Sen geldiğinde akşam yemeği [[yiyorduk]].' },
        ],
        not: '[[know, want, like, need]] gibi durum fiilleriyle [[was / were + -ing]] değil, [[past simple]] kullan.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'En sık yapılan hataların başında özne ile yardımcı fiili yanlış eşleştirmek gelir: "you was" veya "they was" değil, mutlaka [[you were]] ve [[they were]] denir. İkinci yaygın hata, [[was / were]] kelimesini unutup yalnız [[-ing]] yazmaktır ("I sleeping at 10" yerine [[I was sleeping at 10]]).\n\nÜçüncü hata ise geçmişte ardı ardına olup biten kısa eylemlerde past continuous kullanmaktır; "Uyandım, kahve yaptım ve çıktım" gibi sıralı eylemler [[past simple]] ister. Özetle: geçmişte belirli bir anda süren eylem için [[was / were + V-ing]] kullan, [[did]] ekleme ve durum fiillerinde sade geçmiş zamana geç.',
        ornekler: [
          { en: '[[Were]] you [[driving]] home at 6 pm?', tr: 'Saat 6\'da eve doğru araba [[sürüyor muydun]]?' },
          { en: 'He [[wasn\'t sleeping]] yet.', tr: 'Henüz [[uyumuyordu]].' },
          { en: 'We [[were walking]] in the park.', tr: 'Parkta [[yürüyorduk]].' },
          { en: 'I [[woke up]], [[made]] coffee, and [[left]].', tr: '[[Uyandım]], kahve [[yaptım]] ve [[çıktım]].' },
        ],
        not: '[[you, we, they]] ile her zaman [[were]], diğer tekil öznelerle ([[I, he, she, it]]) [[was]] kullanılır.',
      },
    ],
  },
  'when_while': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'İki geçmiş olayı birbirine bağlamak',
        metin: 'Günlük hayatta sık sık bir iş sürerken aniden başka bir şey olduğunu anlatırız. Türkçede bunun için -ken ve -dığında eklerini kullanırız: "Yemek yaparken telefon çaldı" ya da "Telefon çaldığında yemek yapıyordum." İngilizcede bu iki olayı birbirine [[when]] ve [[while]] bağlaçları bağlar.\n\nCümlede iki farklı zaman birlikte çalışır. Arka planda sürüp giden uzun eylem [[past continuous (was/were + -ing)]], bu akışı aniden bölen kısa olay ise [[past simple (V2)]] olur. Dikkat edersen aynı sahneyi hem [[when]] hem de [[while]] kullanarak anlatabilirsin; önemli olan hangi bağlacı hangi fiilin önüne yerleştirdiğindir.',
        ornekler: [
          { en: 'I [[was cooking]] [[when]] the phone [[rang]].', tr: 'Telefon [[çaldığında]] yemek [[yapıyordum]].' },
          { en: '[[While]] I [[was cooking]], the phone [[rang]].', tr: 'Ben yemek [[yaparken]] telefon [[çaldı]].' },
          { en: 'It [[was raining]] [[when]] we [[left]] the house.', tr: 'Evden [[çıktığımızda]] yağmur [[yağıyordu]].' },
          { en: '[[While]] they [[were walking]] home, they [[met]] an old friend.', tr: 'Eve [[yürürlerken]] eski bir arkadaşla [[karşılaştılar]].' },
        ],
        not: 'Arka planda süren uzun olay [[was/were + -ing]], araya giren kısa olay [[V2]] ile kurulur.',
      },
      {
        baslik: 'When ve while nereye gelir?',
        metin: 'Kuralı akılda tutmak için çok pratik bir ipucu vardır: [[when]] genelde kısa olayın ([[past simple]]) önüne, [[while]] ise uzun olayın ([[past continuous]]) önüne gelir. Yani "[[when]] + V2" (-dığında) ve "[[while]] + was/were + -ing" (-ken) eşleşmesi çoğu durumda doğru seçimi yapmanı sağlar.\n\nİki bağlaç da hem cümlenin başında hem de ortasında kullanılabilir; anlam değişmez. Yazımda tek bir noktalama kuralına dikkat etmen yeterlidir: [[When]] veya [[While]] cümlenin başındaysa iki yarım cümlenin arasına virgül konur. Bağlaç cümlenin ortasındaysa virgül kullanılmaz.',
        ornekler: [
          { en: 'She [[was reading]] a book [[when]] the lights [[went]] out.', tr: 'Işıklar [[gittiğinde]] kitap [[okuyordu]].' },
          { en: '[[When]] the lights [[went]] out, she [[was reading]] a book.', tr: 'Işıklar [[gittiğinde]], kitap [[okuyordu]].' },
          { en: '[[While]] he [[was driving]] to work, he [[saw]] an accident.', tr: 'İşe arabayla [[giderken]] bir kaza [[gördü]].' },
          { en: 'He [[saw]] an accident [[while]] he [[was driving]] to work.', tr: 'İşe arabayla [[giderken]] bir kaza [[gördü]].' },
        ],
        not: '[[When]] veya [[while]] cümle başındaysa araya virgül koy; ortadaysa virgül koyma.',
      },
      {
        baslik: 'Uzun eylem mi, kısa eylem mi? Aynı anda süren işler',
        metin: 'Hangi fiilin uzun, hangisinin kısa olduğunu anlamak için olayı gözünde bir film sahnesi gibi canlandır. Sürüp giden, zamana yayılan eylem uzundur: yemek yapmak, uyumak, yürümek, duş almak, ders çalışmak. Bir anda olup sahneyi kesen eylem ise kısadır: kapı çaldı, bardak düştü, elektrikler kesildi, arkadaşım aradı.\n\nPeki iki uzun eylem birbirini kesmeden aynı anda sürüyorsa ne olur? Örneğin "Ben mutfağı temizlerken o sandalyeyi tamir ediyordu." Bu durumda iki eylem de uzun olduğu için her ikisi [[was/were + -ing]] ile kurulur ve araya [[while]] gelir.',
        ornekler: [
          { en: 'I [[dropped]] my cup [[while]] I [[was washing]] the dishes.', tr: 'Bulaşıkları [[yıkarken]] fincanımı [[düşürdüm]].' },
          { en: 'She [[was waiting]] for the train [[when]] she [[saw]] her cousin.', tr: 'Kuzenini [[gördüğünde]] treni [[bekliyordu]].' },
          { en: '[[While]] I [[was cleaning]] the kitchen, he [[was fixing]] the chair.', tr: 'Ben mutfağı [[temizlerken]] o sandalyeyi [[tamir ediyordu]].' },
          { en: 'They [[were talking]] loudly [[when]] the teacher [[entered]] the room.', tr: 'Öğretmen odaya [[girdiğinde]] yüksek sesle [[konuşuyorlardı]].' },
        ],
        not: 'Aynı anda süren iki uzun eylemde iki fiil de [[was/were + -ing]] olur ve [[while]] kullanılır.',
      },
      {
        baslik: 'İnce noktalar: when ile ardı ardına iki kısa olay',
        metin: 'Her [[when]] cümlesinde past continuous olmak zorunda değildir. Eğer birbiri ardına gerçekleşen iki kısa olaydan bahsediyorsan — biri diğerini ortasından kesmiyor, biri bitince öteki başlıyorsa — iki tarafta da [[past simple (V2)]] kullanılır. Örneğin "Kapıyı açınca kedi dışarı koştu" cümlesinde iki eylem de kısadır: "When I [[opened]] the door, the cat [[ran]] outside."\n\nİkinci bir ince nokta da şudur: günlük İngilizcede [[when]] bazen uzun eylemin önüne de gelebilir ("When I was walking..."), ancak zaman bağlacı olarak [[while]] ani ve kısa bir eylemin önüne gelmez ("While the phone rang" yanlıştır). Bu yüzden sınavlarda ve yazıda [[while + uzun]], [[when + kısa]] düzenine sadık kalmak en güvenli yoldur.',
        ornekler: [
          { en: '[[When]] the bell [[rang]], the students [[stood]] up.', tr: 'Zil [[çaldığında]] öğrenciler ayağa [[kalktı]].' },
          { en: '[[When]] I [[opened]] the door, the cat [[ran]] outside.', tr: 'Kapıyı [[açtığımda]] kedi dışarı [[koştu]].' },
          { en: '[[While]] she [[was waiting]], she [[checked]] her messages.', tr: '[[Beklerken]] mesajlarını [[kontrol etti]].' },
          { en: '[[When]] we [[reached]] the station, the train [[was leaving]].', tr: 'İstasyona [[vardığımızda]] tren [[kalkıyordu]].' },
        ],
        not: 'Birbiri ardına olan iki kısa olayda [[when + V2, V2]] kullanılır; [[while]] kısa eylemin önüne gelmez.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'En sık yapılan hata, [[while]] bağlacını ani ve kısa bir olayın önüne koymaktır: "While the phone rang" yerine [[When the phone rang]] demelisin. İkinci yaygın hata, araya giren kısa eylemi de [[-ing]] ile yazmaktır: "I was cooking when the phone was ringing" yerine kısa olayda [[rang]] kullanmak gerekir.\n\nÜçüncü hata ise [[while]] sonrasında yardımcı fiili unutarak "While I walking" yazmaktır; özne yazdıysan [[was / were]] mutlaka gelmelidir ("While I [[was walking]]"). Özetle: uzun arka plan eylemi [[was/were + -ing]] ve [[while]] ile, araya giren kısa eylem [[V2]] ve [[when]] ile eşleşir.',
        ornekler: [
          { en: 'I [[was taking]] a shower [[when]] you [[called]].', tr: 'Sen [[aradığında]] duş [[alıyordum]].' },
          { en: '[[While]] we [[were eating]], the doorbell [[rang]].', tr: 'Yemek [[yerken]] kapı zili [[çaldı]].' },
          { en: 'She [[fell]] asleep [[while]] she [[was watching]] the film.', tr: 'Filmi [[izlerken]] [[uyuyakaldı]].' },
          { en: '[[When]] I [[saw]] him, he [[was carrying]] two heavy bags.', tr: 'Onu [[gördüğümde]] iki ağır çanta [[taşıyordu]].' },
        ],
        not: 'Kısa formül: [[while + uzun (-ing)]], [[when + kısa (V2)]].',
      },
    ],
  },
  'used_to': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Used to ne zaman ve neden kullanılır?',
        metin: 'Türkçede geçmişte düzenli yaptığımız ama artık bıraktığımız alışkanlıkları anlatırken "Eskiden her sabah koşardım" veya "Eskiden burada küçük bir sinema vardı" deriz. İngilizcede bu anlamı tek başına [[used to + yalın fiil]] kalıbı karşılar.\n\nBu kalıbın en güçlü yanı, geçmiş ile bugün arasında sessiz bir karşıtlık kurmasıdır. "I [[used to play]] football" dediğinde karşındaki kişi iki şeyi aynı anda anlar: birincisi, geçmişte düzenli olarak futbol oynuyordun; ikincisi, artık oynamıyorsun. Cümlenin sonuna "artık değil" diye ekleme yapmasan bile bu anlam [[used to]] içinde kendiliğinden bulunur.',
        ornekler: [
          { en: 'I [[used to play]] football every weekend.', tr: '[[Eskiden]] her hafta sonu futbol [[oynardım]].' },
          { en: 'She [[used to live]] in a small town by the sea.', tr: '[[Eskiden]] deniz kenarında küçük bir kasabada [[yaşardı]].' },
          { en: 'There [[used to be]] a bakery on this corner.', tr: '[[Eskiden]] bu köşede bir fırın [[vardı]].' },
          { en: 'We [[used to have]] a dog when I was a child.', tr: 'Çocukken bir köpeğimiz [[vardı]].' },
        ],
        not: '[[used to]] kullandığında, bahsettiğin alışkanlığın veya durumun [[artık bittiği]] kendiliğinden anlaşılır.',
      },
      {
        baslik: 'Olumlu, olumsuz ve soru kurulumu',
        metin: 'Olumlu cümlede [[used to]] tüm öznelerde aynı kalır; he, she, it için hiçbir değişiklik olmaz ve ardından her zaman sözlükteki yalın fiil ([[V1]]) gelir: "He [[used to smoke]]", "They [[used to travel]] a lot."\n\nOlumsuz ve soru cümlelerinde ise bildiğin geçmiş zaman kuralı devreye girer. Cümleye [[didn\'t]] ya da [[Did]] girdiği için geçmiş zamanı artık bu yardımcı fiil taşır; bu yüzden "used" kelimesinin sonundaki -d harfi düşer ve [[use to]] yazılır: "I [[didn\'t use to]] like coffee", "[[Did]] you [[use to]] play the guitar?" Bu kural yazılı İngilizcede çok dikkat edilen bir B1 noktasıdır.',
        ornekler: [
          { en: 'He [[used to work]] at a bank before he retired.', tr: 'Emekli olmadan önce bir bankada [[çalışırdı]].' },
          { en: 'I [[didn\'t use to like]] olives, but now I love them.', tr: '[[Eskiden]] zeytin [[sevmezdim]] ama şimdi bayılıyorum.' },
          { en: 'She [[didn\'t use to wear]] glasses.', tr: '[[Eskiden]] gözlük [[takmazdı]].' },
          { en: '[[Did]] you [[use to walk]] to school?', tr: '[[Eskiden]] okula [[yürür müydün]]?' },
          { en: 'Where [[did]] they [[use to go]] on holiday?', tr: '[[Eskiden]] tatile nereye [[giderlerdi]]?' },
        ],
        not: '[[didn\'t]] ve [[Did]] varken sondaki -d düşer: [[didn\'t use to]], [[Did ... use to]].',
      },
      {
        baslik: 'Hem alışkanlıklar hem geçmiş durumlar',
        metin: '[[used to]] yalnızca tekrarlanan hareketler (koşmak, oynamak, gitmek) için değil, geçmişte uzun süre devam etmiş durumlar (olmak, sahip olmak, yaşamak, sevmek) için de kullanılır: "I [[used to be]] very shy", "She [[used to have]] long hair." Bu yönüyle İngilizcedeki başka yapılardan daha geniş bir kullanım alanına sahiptir.\n\nAncak çok önemli bir sınır vardır: [[used to]] tek seferlik geçmiş olaylar ya da belli bir sayıda gerçekleşmiş eylemler için kullanılmaz. "Geçen yıl Paris\'e iki kez gittim" derken "I used to go" diyemezsin; tekil veya sayılı geçmiş olaylarda her zaman normal geçmiş zaman ([[past simple]]) seçilir.',
        ornekler: [
          { en: 'My brother [[used to be]] very shy at school.', tr: 'Erkek kardeşim okulda [[eskiden]] çok utangaçtı.' },
          { en: 'She [[used to have]] a red bicycle.', tr: '[[Eskiden]] kırmızı bir bisikleti [[vardı]].' },
          { en: 'They [[used to visit]] their aunt every summer.', tr: '[[Eskiden]] her yaz teyzelerini [[ziyaret ederlerdi]].' },
          { en: 'I [[went]] to Istanbul twice last year. (Tekil olay: used to olmaz)', tr: 'Geçen yıl İstanbul\'a iki kez [[gittim]].' },
        ],
        not: 'Tek seferlik ya da belirli sayıda yaşanmış bir olayda [[used to]] değil, [[past simple (V2)]] kullanılır.',
      },
      {
        baslik: 'İnce nokta: bugünkü alışkanlıklar ve use fiili',
        metin: 'Türkçe konuşanların B1 düzeyinde sıkça düştüğü bir tuzak vardır: geçmiş alışkanlık için [[used to]] öğrenilince, bugünkü alışkanlıklar için de "I use to get up early" denebileceği sanılır. Oysa İngilizcede şimdiki zaman için "use to" diye bir alışkanlık kalıbı yoktur! Bugün hâlâ süren alışkanlıkları anlatmak için geniş zaman ve [[usually]] (genellikle) kelimesini kullanmalısın.\n\nAyrıca [[used to]] kalıbını, "kullanmak" anlamına gelen normal [[use]] fiilinin geçmiş hâliyle karıştırmamak gerekir. "I [[used]] a knife to cut the bread" cümlesi "Ekmek kesmek için bıçak kullandım" demektir; burada "to cut" amaç bildirir, alışkanlık değil.',
        ornekler: [
          { en: 'I [[usually]] drink tea in the morning. (Bugünkü alışkanlık)', tr: 'Sabahları [[genellikle]] çay içerim.' },
          { en: 'I [[used to]] drink five cups of coffee a day. (Eski alışkanlık)', tr: '[[Eskiden]] günde beş fincan kahve [[içerdim]].' },
          { en: 'She [[usually]] takes the metro to work.', tr: 'İşe [[genellikle]] metroyla gider.' },
          { en: 'I [[used]] this app to practise vocabulary. (kullanmak fiili)', tr: 'Kelime çalışmak için bu uygulamayı [[kullandım]].' },
        ],
        not: 'Bugünkü alışkanlıklar için "use to" yoktur; geniş zamanla [[usually]] kullan.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'Bu konuda dört hata öne çıkar. Birincisi, olumsuz ve soruda -d harfini düşürmemektir ("didn\'t used to" yerine [[didn\'t use to]]). İkincisi, [[used to]] kalıbının arkasına [[-ing]] eklemektir ("I used to playing" yerine [[I used to play]]). Üçüncüsü, bugünkü alışkanlıklar için "I use to go to the gym" demektir; doğrusu [[I usually go to the gym]] olmalıdır.\n\nDördüncüsü ise tek seferlik bir geçmiş olayı [[used to]] ile kurmaktır ("Last night I used to eat pizza" yerine [[I ate pizza]]). Özetle: [[used to + V1]] yalnız geçmişte kalmış alışkanlık ve durumları anlatır; olumsuz ve soruda [[didn\'t use to]] ve [[Did ... use to]] biçimine döner.',
        ornekler: [
          { en: 'I [[didn\'t use to]] read much.', tr: '[[Eskiden]] pek okumazdım.' },
          { en: '[[Did]] she [[use to]] live here?', tr: '[[Eskiden]] burada mı [[yaşardı]]?' },
          { en: 'We [[used to swim]] in this lake.', tr: '[[Eskiden]] bu gölde [[yüzerdik]].' },
          { en: 'He [[usually]] cooks dinner on Sundays.', tr: 'Pazarları akşam yemeğini [[genellikle]] o yapar.' },
        ],
        not: 'Kısa kontrol: Eski alışkanlık → [[used to + V1]]. Bugünkü alışkanlık → [[usually + geniş zaman]].',
      },
    ],
  },
  'be_used_to': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Eskiden yapardım değil, alışkınım',
        metin: 'B2 düzeyinde en sık karıştırılan iki yapı [[used to]] ile [[be used to]] kalıplarıdır; görünüşte çok benzerler ama anlamları tamamen farklıdır. Bildiğin "used to + V1" geçmişte kalmış bir alışkanlığı ("eskiden yapardım") anlatır. Önüne [[be (am / is / are / was / were)]] geldiğinde ise anlam tamamen değişir ve "bir şeye alışkın olmak, onu artık yadırgamamak" anlamına geçer.\n\nTürkçede "Erken kalkmaya alışkınım" ya da "Bu kalabalığa alışığım" dediğimiz cümleleri İngilizcede [[be used to]] ile kurarız. Buradaki [[used]] kelimesi bir sıfat gibi çalışır ("alışkın"), [[to]] ise fiil mastarı değil, Türkçedeki "-e / -a" yönelme ekine karşılık gelen bir edattır.',
        ornekler: [
          { en: 'I [[am used to]] waking up at 6 am.', tr: 'Sabah 6\'da kalkmaya [[alışkınım]].' },
          { en: 'She [[is used to]] the heavy traffic in Istanbul.', tr: 'İstanbul\'daki yoğun trafiğe [[alışkın]].' },
          { en: 'They [[are used to]] working under pressure.', tr: 'Baskı altında çalışmaya [[alışkınlar]].' },
          { en: 'He [[isn\'t used to]] cold weather yet.', tr: 'Henüz soğuk havaya [[alışkın değil]].' },
        ],
        not: '[[be used to]] yapısındaki [[to]] bir edattır; bu yüzden arkasına yalın fiil değil, isim veya [[-ing]] gelir.',
      },
      {
        baslik: 'Kalıp ve zaman çekimleri: be used to + isim / V-ing',
        metin: 'Bu kalıpta [[to]] bir edat olduğu için arkasından yalın fiil gelmez; ya bir isim/zamir ([[the noise]], [[spicy food]], [[it]]) ya da isimleşmiş fiil yani [[V-ing]] ([[driving]], [[living]], [[speaking]]) gelir. Örneğin "I am used to wake up" yanlıştır; doğrusu [[I am used to waking up]] biçimindedir.\n\nÜstelik bu yapı yalnız şimdiki zamanla sınırlı değildir. Baştaki [[be]] fiilini istediğin zamana çekebilirsin: geçmişte [[was / were used to]] (alışkındım), gelecekte [[will be used to]] (alışkın olacaksın). Olumsuz ve soru cümlelerini de yine [[be]] fiili yapar: "Aren\'t you used to it?", "She wasn\'t used to living alone."',
        ornekler: [
          { en: 'We [[are used to]] [[spicy food]].', tr: 'Baharatlı yemeğe [[alışkınız]].' },
          { en: '[[Are]] you [[used to]] [[living]] in a big city?', tr: 'Büyük bir şehirde yaşamaya [[alışkın mısın]]?' },
          { en: 'She [[was used to]] [[working]] long hours at her old job.', tr: 'Eski işinde uzun saatler çalışmaya [[alışkındı]].' },
          { en: 'I [[am not used to]] [[speaking]] in front of large crowds.', tr: 'Büyük kalabalıklar önünde konuşmaya [[alışkın değilim]].' },
          { en: 'It felt strange at first, but I[[\'m used to]] [[it]] now.', tr: 'Başta garip geldi ama artık [[ona alışkınım]].' },
        ],
        not: '[[be used to]] geçmişte de kurulabilir: [[I was used to living alone]] (Yalnız yaşamaya alışkındım).',
      },
      {
        baslik: 'Alışma süreci: get used to',
        metin: 'Türkçede "alışkınım" ile "alışıyorum / alıştım" arasında net bir fark vardır: ilki tamamlanmış bir durumu, ikincisi ise zaman içinde gerçekleşen bir değişim sürecini anlatır. İngilizcede de durum için [[be used to]], alışma süreci için [[get used to]] kullanılır.\n\nTıpkı [[be]] gibi, [[get]] fiili de her zamana rahatça çekilir: [[am getting used to]] (alışıyorum), [[got used to]] (alıştım), [[will get used to]] (alışacaksın), [[can\'t get used to]] (alışamıyorum). Arkasından gelen kural hiç değişmez: mutlaka bir isim, zamir ya da [[V-ing]] ekli fiil koyulur.',
        ornekler: [
          { en: 'I [[am getting used to]] my new routine slowly.', tr: 'Yeni düzenime yavaş yavaş [[alışıyorum]].' },
          { en: 'She [[got used to]] [[driving]] on the left within a month.', tr: 'Bir ay içinde soldan araba sürmeye [[alıştı]].' },
          { en: 'Don\'t worry, you [[will get used to]] the early shifts.', tr: 'Merak etme, erken vardiyalara [[alışacaksın]].' },
          { en: 'I still [[can\'t get used to]] [[living]] so far from my family.', tr: 'Ailemden bu kadar uzakta yaşamaya hâlâ [[alışamıyorum]].' },
        ],
        not: 'Alışkın olma hâli için [[be used to]], alışma süreci için [[get used to]] seçilir.',
      },
      {
        baslik: 'Üçlü karşılaştırma: used to · be used to · get used to',
        metin: 'Bu üç yapıyı aynı fiille yan yana görmek aradaki farkı bir bakışta netleştirir. "I [[used to live]] alone" geçmişte kalmış bir durumu anlatır: eskiden yalnız yaşardım, artık yaşamıyorum. "I [[am used to living]] alone" şu anki alışkınlığı anlatır: yalnız yaşamaya alışkınım, bana zor gelmiyor. "I [[am getting used to living]] alone" ise süreci anlatır: yalnız yaşamaya yeni yeni alışıyorum.\n\nCümle kurarken iki mekanik ipucuna bakman yeterlidir: [[used to]] önünde [[be]] veya [[get]] var mı? Varsa arkaya mutlaka isim ya da [[-ing]] gelir. Önünde [[be]] veya [[get]] yoksa, arkaya yalın fiil ([[V1]]) gelir ve eski bir alışkanlıktan söz edilir.',
        ornekler: [
          { en: 'He [[used to wake]] up early, but now he sleeps until ten.', tr: '[[Eskiden]] erken [[kalkardı]] ama şimdi ona kadar uyuyor.' },
          { en: 'He [[is used to waking]] up early because of his job.', tr: 'İşi yüzünden erken kalkmaya [[alışkın]].' },
          { en: 'He [[got used to waking]] up early after a few weeks.', tr: 'Birkaç hafta sonra erken kalkmaya [[alıştı]].' },
          { en: 'They [[used to eat]] fast food, so they [[aren\'t used to eating]] salads.', tr: '[[Eskiden]] hazır yemek [[yerlerdi]], bu yüzden salata yemeye [[alışkın değiller]].' },
        ],
        not: 'Baştaki [[be / get]] ile sondaki [[-ing]] bir bütündür; ikisini asla yarım bırakma.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'B2 öğrencilerinin en çok yaptığı ilk hata, [[be / get used to]] sonrasında yalın fiil kullanmaktır: "I\'m used to wake up early" değil, [[I\'m used to waking up early]] yazılmalıdır. İkinci yaygın hata, olumsuzda veya soruda "used" kelimesinin sonundaki -d harfini düşürmektir ("I\'m not use to it" yanlıştır). Unutma: -d harfi yalnız [[didn\'t use to]] ve [[Did ... use to]] kalıplarında düşer; [[be / get used to]] yapısında [[used]] bir sıfat olduğu için -d asla düşmez.\n\nÜçüncü hata ise "I was used to living there" (alışkındım) ile "I used to live there" (eskiden yaşardım) anlamlarını karıştırmaktır. Özetle: alışkın olmak için [[be used to + isim / V-ing]], alışmak için [[get used to + isim / V-ing]] kullan.',
        ornekler: [
          { en: 'I [[am used to driving]] in heavy traffic.', tr: 'Yoğun trafikte araba sürmeye [[alışkınım]].' },
          { en: 'She [[isn\'t used to]] the cold yet.', tr: 'Soğuğa henüz [[alışkın değil]].' },
          { en: 'We [[got used to working]] remotely.', tr: 'Uzaktan çalışmaya [[alıştık]].' },
          { en: '[[Are]] you [[used to]] the new system?', tr: 'Yeni sisteme [[alışkın mısın]]?' },
        ],
        not: '[[be / get used to]] kalıbında [[used]] kelimesinin sonundaki -d hiçbir zaman düşmez.',
      },
    ],
  },
  'pp_deneyim': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Geçmişte oldu ama gözümüz şimdide',
        metin: 'Türkçede "Anahtarlarımı kaybettim" ya da "Roma\'ya hiç gittin mi?" derken tek bir geçmiş zaman yeterlidir. İngilizcede ise geçmişte olan bir olayın bugünle doğrudan bir bağı varsa [[present perfect]] zamanı seçilir. Bu zaman, geçmiş ile şimdi arasında bir köprü kurar.\n\nA2 düzeyinde bu köprünün iki ana yüzünü göreceksin. Birincisi, bugüne kadar yaşadığın hayat deneyimleridir: bir şeyi hayatında hiç yapıp yapmadığın (ne zaman yaptığın değil!). İkincisi ise geçmişte olup sonucu tam şu anda seni etkileyen olaylardır: "I[[\'ve lost]] my keys" dediğinde olay geçmişte oldu ama anahtarlar şu an hâlâ kayıp ve kapıyı açamıyorsun.',
        ornekler: [
          { en: 'I [[have lost]] my keys, so I can\'t open the door.', tr: 'Anahtarlarımı [[kaybettim]], bu yüzden kapıyı açamıyorum.' },
          { en: 'She [[has broken]] her glasses.', tr: 'Gözlüğünü [[kırmış]] (şu an kırık).' },
          { en: '[[Have]] you [[ever been]] to Rome?', tr: '[[Hiç]] Roma\'ya [[gittin mi]]?' },
          { en: 'We [[have tried]] three local dishes on this trip.', tr: 'Bu gezide üç yerel yemek [[denedik]].' },
        ],
        not: 'Present perfect zamanda olayın tam ne zaman olduğu değil, [[bugünle bağlantısı]] önemlidir.',
      },
      {
        baslik: 'Kurulum: have / has + fiilin üçüncü hâli (V3)',
        metin: 'Present perfect iki parçadan oluşur: yardımcı fiil olarak [[have]] (I, you, we, they) veya [[has]] (he, she, it) ve ardından asıl fiilin üçüncü hâli ([[V3]]). Günlük konuşmada sıkça kısaltma yapılır: [[I\'ve]], [[you\'ve]], [[he\'s]], [[she\'s]]. Olumsuzda [[haven\'t / hasn\'t + V3]], soruda ise [[Have / Has + özne + V3?]] kullanılır.\n\nDüzenli fiillerde V3, ikinci hâlle birebir aynıdır ve [[-ed]] alır: work → [[worked]], finish → [[finished]]. Düzensiz fiillerde ise kendi üçüncü hâllerini kullanmak gerekir: see → [[seen]], eat → [[eaten]], write → [[written]], break → [[broken]], lose → [[lost]], be → [[been]].',
        ornekler: [
          { en: 'I[[\'ve finished]] my homework.', tr: 'Ödevimi [[bitirdim]].' },
          { en: 'He [[has cleaned]] the whole kitchen.', tr: 'Tüm mutfağı [[temizledi]].' },
          { en: 'They [[haven\'t seen]] this film before.', tr: 'Bu filmi daha önce [[görmediler]].' },
          { en: '[[Has]] she [[read]] the message? — Yes, she [[has]].', tr: 'Mesajı [[okudu mu]]? — Evet, [[okudu]].' },
          { en: 'We [[have eaten]] all the fruit.', tr: 'Bütün meyveyi [[yedik]].' },
        ],
        not: '[[he\'s]] veya [[she\'s]] ardından V3 geliyorsa bu kısaltma çoğu zaman "is" değil, [[has]] demektir.',
      },
      {
        baslik: 'Hayat deneyimleri: ever ve never',
        metin: 'Birine hayatında herhangi bir şeyi hiç yapıp yapmadığını sorarken [[ever]] ("hiç / hayatında bir kez olsun") kelimesi kullanılır ve V3\'ten hemen önce durur: "Have you [[ever]] eaten sushi?" Olumlu cevapta deneyimin kaç kez yaşandığını [[once]], [[twice]], [[three times]] veya [[before]] ile belirtebilirsin.\n\nBir şeyi hayatında hiç yapmadığını söylerken ise [[never]] ("hiç / asla") yine V3\'ten hemen önce gelir: "I have [[never]] seen snow." Burada çok kritik bir kural vardır: [[never]] kelimesi cümleye olumsuz anlamı tek başına verir, bu yüzden yardımcı fiile ayrıca "not" eklenmez ("I haven\'t never" yanlıştır).',
        ornekler: [
          { en: '[[Have]] you [[ever]] [[flown]] in a helicopter?', tr: '[[Hiç]] helikopterle [[uçtun mu]]?' },
          { en: 'I [[have never]] [[seen]] the ocean.', tr: 'Okyanusu [[hiç görmedim]].' },
          { en: 'She [[has never]] [[tried]] ice skating.', tr: 'Buz patenini [[hiç denemedi]].' },
          { en: 'We [[have visited]] Cappadocia [[twice]].', tr: 'Kapadokya\'yı [[iki kez ziyaret ettik]].' },
        ],
        not: '[[never]] zaten olumsuz anlam taşır; bu yüzden [[haven\'t never]] asla yazılmaz.',
      },
      {
        baslik: 'İnce nokta: been to mu, gone to mu?',
        metin: 'Bir yere gitmekten bahsederken [[go]] fiilinin present perfect içinde iki farklı biçimi karşımıza çıkar: [[been to]] ve [[gone to]]. Aralarındaki fark çok nettir ama anlamı tamamen değiştirir. [[been to]], bir yere gidip geri döndüğünü anlatır; yani artık orada değilsin, bu bir deneyimdir: "She [[has been to]] Paris" (Hayatında Paris\'te bulundu, şu an burada).\n\n[[gone to]] ise bir yere gittiğini ve hâlâ orada olduğunu (ya da yolda olduğunu) söyler: "She [[has gone to]] Paris" (Paris\'e gitti, şu an burada değil). İşte bu yüzden "Hiç ... gittin mi?" diye deneyim sorarken [[Have you ever been to...?]] denir; "gone to" yerine [[been to]] kullanılır.',
        ornekler: [
          { en: 'I [[have been to]] Spain three times.', tr: 'İspanya\'ya üç kez [[gittim]] (gittim ve döndüm).' },
          { en: 'My brother [[has gone to]] the bank. He\'ll be back soon.', tr: 'Kardeşim bankaya [[gitti]] (şu an orada). Yakında döner.' },
          { en: '[[Have]] you [[ever been to]] Izmir?', tr: '[[Hiç]] İzmir\'e [[gittin mi]]?' },
          { en: 'Where is our teacher? — She [[has gone to]] the library.', tr: 'Öğretmenimiz nerede? — Kütüphaneye [[gitti]].' },
        ],
        not: 'Gidip döndüysen [[been to]], hâlâ oradaysan [[gone to]] kullan.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'Öğrencilerin en sık yaptığı ilk hata, [[have / has]] sonrasında V3 yerine ikinci hâli (V2) kullanmaktır: "I have saw" değil [[I have seen]], "She has broke" değil [[She has broken]] olmalıdır. İkinci yaygın hata, present perfect cümlesine dün ya da geçen yıl gibi bitmiş bir zaman eklemektir: "I have lost my keys yesterday" yanlıştır; belirli geçmiş zaman varsa [[past simple]] (I lost my keys yesterday) kullanılır.\n\nÜçüncü hata ise [[ever / never]] konumunu karıştırmak veya "Have you ever gone to...?" demektir. Özetle: deneyim ve şimdiki sonuç için [[have / has + V3]] kullan, soruda [[ever]], olumsuz anlamda [[never]] koy ve gidip dönülen yerlerde [[been to]] seç.',
        ornekler: [
          { en: 'I [[have seen]] that film before.', tr: 'O filmi daha önce [[gördüm]].' },
          { en: 'She [[has never been]] to London.', tr: 'Londra\'ya [[hiç gitmedi]].' },
          { en: 'I [[lost]] my phone [[yesterday]]. (Belirli zaman: past simple)', tr: '[[Dün]] telefonumu [[kaybettim]].' },
          { en: 'I[[\'ve lost]] my phone. Can you call it? (Sonuç şimdi)', tr: 'Telefonumu [[kaybettim]]. Çaldırabilir misin?' },
        ],
        not: 'Cümlede [[yesterday]], [[last week]], [[in 2020]] gibi bitmiş bir zaman varsa present perfect kullanma.',
      },
    ],
  },
  'pp_sure': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Geçmişte başlayıp hâlâ süren durumlar',
        metin: 'Türkçede geçmişte başlayıp bugün hâlâ devam eden durumları şimdiki zamanla anlatırız: "Beş yıldır burada yaşıyorum" ya da "2018\'den beri onu tanıyorum." Bu yüzden İngilizce öğrenenler sık sık "I am living here for five years" ya da "I know him since 2018" gibi doğrudan çeviriler yapar; oysa ikisi de yanlıştır.\n\nİngilizcede geçmişte başlayıp tam bugüne kadar devam eden bir durumu anlatmak için [[present perfect (have / has + V3)]] kullanılır. Bir durumun ne kadar zamandır sürdüğünü sormak içinse [[How long have / has ...?]] kalıbı tercih edilir. Böylece cümle, geçmiş başlangıç noktası ile şimdiki anı tek bir yapıda birleştirir.',
        ornekler: [
          { en: 'I [[have lived]] in this flat [[for five years]].', tr: '[[Beş yıldır]] bu dairede [[yaşıyorum]].' },
          { en: 'She [[has known]] her best friend [[since 2018]].', tr: 'En yakın arkadaşını [[2018\'den beri]] [[tanıyor]].' },
          { en: '[[How long]] [[have]] you [[worked]] at this company?', tr: 'Bu şirkette [[ne zamandır]] [[çalışıyorsun]]?' },
          { en: 'We [[have had]] this car [[for three years]].', tr: '[[Üç yıldır]] bu arabaya [[sahibiz]].' },
        ],
        not: 'Türkçede "-dır / -den beri ...-yorum" dediğimiz durumlar İngilizcede [[present perfect]] ile kurulur.',
      },
      {
        baslik: 'For mu, since mi?',
        metin: 'Hem [[for]] hem de [[since]] süreyi anlatır ama baktıkları açı tamamen farklıdır. [[for]], olayın ne kadar sürdüğünü yani toplam zaman miktarını gösterir: [[for ten minutes]] (on dakikadır), [[for two weeks]] (iki haftadır), [[for six months]] (altı aydır), [[for a long time]] (uzun zamandır). Arkasından her zaman bir süre uzunluğu gelir.\n\n[[since]] ise olayın tam olarak ne zaman başladığını yani başlangıç noktasını gösterir: [[since Monday]] (pazartesiden beri), [[since 9 o\'clock]] (saat 9\'dan beri), [[since May]] (mayıstan beri), [[since 2020]] (2020\'den beri). Ayrıca [[since]] sonrasında kısa bir geçmiş zaman cümlesi de gelebilir: [[since I was a child]] (çocukluğumdan beri).',
        ornekler: [
          { en: 'He has been a teacher [[for ten years]].', tr: '[[On yıldır]] öğretmenlik yapıyor.' },
          { en: 'He has been a teacher [[since 2016]].', tr: '[[2016\'dan beri]] öğretmenlik yapıyor.' },
          { en: 'I haven\'t seen my cousin [[for two months]].', tr: 'Kuzenimi [[iki aydır]] görmedim.' },
          { en: 'She hasn\'t eaten anything [[since breakfast]].', tr: '[[Kahvaltıdan beri]] hiçbir şey yemedi.' },
          { en: 'They have lived here [[since they got married]].', tr: '[[Evlendiklerinden beri]] burada yaşıyorlar.' },
        ],
        not: 'Toplam süre için [[for]] (-dır), başlangıç noktası için [[since]] (-den beri) kullanılır.',
      },
      {
        baslik: 'Just, already ve yet: anlamları ve yerleri',
        metin: 'Present perfect içinde bir olayın ne kadar yeni ya da tamamlanmış olduğunu üç küçük zarfla anlatırız. [[just]] ("az önce / yeni") çok kısa süre önce olmuş bir işi gösterir, olumlu cümlede [[have / has]] ile [[V3]] arasında durur: "I\'ve [[just]] arrived." [[already]] ("çoktan / şimdiden") bir işin beklenenden önce bittiğini vurgular ve yine [[have / has]] ile [[V3]] arasına yerleşir: "She has [[already]] left."\n\n[[yet]] ("henüz / daha") ise beklenen bir işin hâlâ yapılmadığını veya yapılıp yapılmadığını sorar. Yalnızca [[olumsuz cümlelerde]] ve [[sorularda]] kullanılır ve her zaman cümlenin en sonunda durur: "He hasn\'t called [[yet]].", "Have you finished [[yet]]?"',
        ornekler: [
          { en: 'I[[\'ve just made]] some tea. Would you like a cup?', tr: '[[Az önce]] çay [[demledim]]. Bir fincan ister misin?' },
          { en: 'Don\'t buy bread; I[[\'ve already bought]] some.', tr: 'Ekmek alma; ben [[çoktan aldım]].' },
          { en: 'She [[hasn\'t finished]] the report [[yet]].', tr: 'Raporu [[henüz]] [[bitirmedi]].' },
          { en: '[[Have]] you [[replied]] to the email [[yet]]?', tr: 'E-postaya [[henüz]] yanıt [[verdin mi]]?' },
          { en: 'The train [[has just left]] the station.', tr: 'Tren istasyondan [[az önce ayrıldı]].' },
        ],
        not: '[[just]] ve [[already]] V3\'ten hemen önce, [[yet]] ise olumsuz ve soru cümlelerinin en sonunda yer alır.',
      },
      {
        baslik: 'İnce noktalar: soruda already ve geçmiş zamanda for',
        metin: 'B1 düzeyinde bilmen gereken iki ince nokta vardır. İlki, [[already]] kelimesinin zaman zaman soru cümlelerinde de kullanılabilmesidir; bu durumda bir işin beklenenden çok daha hızlı bittiğine duyulan şaşkınlığı ifade eder: "Have you [[already]] finished your project?" (Projeni şimdiden bitirdin mi?!)\n\nİkinci ince nokta [[for]] ile ilgilidir: [[for]] yalnızca present perfect\'e ait değildir. Eğer bahsettiğin süre geçmişte tamamen kapandıysa [[for]] normal geçmiş zamanla ([[past simple]]) kullanılır: "I [[lived]] in Izmir [[for three years]]" (Artık orada yaşamıyorum). Oysa [[since]] (-den beri anlamıyla) neredeyse her zaman şimdiye bağlanan perfect yapılarla kullanılır.',
        ornekler: [
          { en: '[[Have]] you [[already]] read the whole book? That was fast!', tr: 'Bütün kitabı [[şimdiden]] okudun mu? Ne çabuk!' },
          { en: 'I [[lived]] in Izmir [[for three years]], then I moved to Bursa.', tr: '[[Üç yıl]] İzmir\'de [[yaşadım]], sonra Bursa\'ya taşındım.' },
          { en: 'I [[have lived]] in Bursa [[for two years]] now.', tr: 'Şu an [[iki yıldır]] Bursa\'da [[yaşıyorum]].' },
          { en: 'It hasn\'t rained [[since]] last Tuesday.', tr: 'Geçen salıdan [[beri]] yağmur yağmadı.' },
        ],
        not: '[[for]] bitmiş bir süreyi anlatırken [[past simple]] ile de kullanılabilir; fark, durumun sürüp sürmemesidir.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'Bu konuda en sık yapılan hata, [[for / since]] ile birlikte şimdiki veya geniş zaman kullanmaktır: "I live here since 2020" yerine mutlaka [[I have lived here since 2020]] demelisin. İkinci yaygın hata [[for]] ile [[since]] kelimelerini karıştırmaktır: "since three years" değil [[for three years]], "for 2020" değil [[since 2020]] yazılır.\n\nÜçüncü hata ise [[yet]] kelimesini olumlu cümlede kullanmaktır ("I have finished yet" yerine [[I have already finished]]). Özetle: toplam süre için [[for]], başlangıç noktası için [[since]]; V3\'ten önce [[just]] ve [[already]], olumsuz ve soru cümlelerinin sonunda [[yet]] kullanılır.',
        ornekler: [
          { en: 'I [[have known]] him [[for five years]].', tr: 'Onu [[beş yıldır]] [[tanıyorum]].' },
          { en: 'She [[has worked]] here [[since January]].', tr: '[[Ocaktan beri]] burada [[çalışıyor]].' },
          { en: 'We [[haven\'t decided]] [[yet]].', tr: '[[Henüz]] karar [[vermedik]].' },
          { en: 'He [[has already seen]] this video.', tr: 'Bu videoyu [[çoktan izledi]].' },
        ],
        not: 'Rakamla toplam süre veriyorsan (two days, five years) mutlaka [[for]] seç; [[since]] koyma.',
      },
    ],
  },
  'ps_pp_fark': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Türkçede tek ek, İngilizcede iki farklı zaman',
        metin: 'Türkçede "Onu dün gördüm" ile "Onu bu hafta iki kez gördüm" cümlelerinin ikisi de -düm ekiyle biter. İngilizcede ise bu iki cümle farklı zamanlarla kurulur; çünkü İngilizce konuşan kişi cümleyi kurarken tek bir kritik soru sorar: "Bahsettiğim zaman dilimi bitti mi, yoksa hâlâ açık mı?"\n\nEğer zaman geçmişte tamamen kapandıysa (dün, geçen ay, 2021\'de) [[past simple (V2)]] seçilir. Eğer zaman dilimi henüz bitmediyse (bu hafta, bugün, şimdiye kadar) ya da olayın ne zaman olduğu belirtilmeden bugünkü etkisi vurgulanıyorsa [[present perfect (have / has + V3)]] kullanılır.',
        ornekler: [
          { en: 'I [[saw]] him [[yesterday]].', tr: 'Onu [[dün]] [[gördüm]] (dün bitti).' },
          { en: 'I [[have seen]] him twice [[this week]].', tr: 'Onu [[bu hafta]] iki kez [[gördüm]] (bu hafta sürüyor).' },
          { en: 'She [[graduated]] [[in 2021]].', tr: '[[2021\'de]] mezun [[oldu]] (2021 kapandı).' },
          { en: 'She [[has worked]] in three countries [[so far]].', tr: '[[Şimdiye kadar]] üç ülkede [[çalıştı]].' },
        ],
        not: 'Karar sorusu: Zaman dilimi kapandı mı ([[past simple]]), yoksa hâlâ şimdiye bağlı mı ([[present perfect]])?',
      },
      {
        baslik: 'Zaman ifadeleri seçimi kolaylaştırır',
        metin: 'Çoğu cümlede zaman ifadesi sana doğru cevabı doğrudan verir. [[Past simple]] kapalı ve belirli geçmiş zaman ifadeleriyle gider: [[yesterday]], [[last night / week / year]], [[two days ago]], [[in 2019]], [[when I was a child]]. Ayrıca bir olayın tam saatini veya tarihini soran [[When...?]] ve [[What time...?]] soruları neredeyse her zaman [[past simple]] ister.\n\n[[Present perfect]] ise henüz bitmemiş ya da belirsiz zaman ifadeleriyle kullanılır: [[ever]], [[never]], [[just]], [[already]], [[yet]], [[so far]], [[recently]], hâlâ süren [[for / since]] ve henüz bitmemiş [[today / this week / this month]]. Bu ipucu kelimeleri tanıdığında seçim yapmak hızla refleks hâline gelir.',
        ornekler: [
          { en: '[[When did]] you [[buy]] this phone?', tr: 'Bu telefonu [[ne zaman aldın]]?' },
          { en: 'We [[met]] [[five years ago]].', tr: '[[Beş yıl önce]] [[tanıştık]].' },
          { en: 'I [[haven\'t drunk]] any coffee [[today]].', tr: '[[Bugün]] hiç kahve [[içmedim]].' },
          { en: '[[Have]] you [[read]] any good books [[recently]]?', tr: '[[Son zamanlarda]] güzel kitaplar [[okudun mu]]?' },
          { en: 'They [[moved]] to a bigger house [[last month]].', tr: '[[Geçen ay]] daha büyük bir eve [[taşındılar]].' },
        ],
        not: '[[When...?]] sorusu belirli bir geçmiş anı sorduğu için [[past simple (When did...?)]] ile kurulur.',
      },
      {
        baslik: 'Aynı fiil, farklı hikâye',
        metin: 'Bazen aynı fiille her iki zaman da dilbilgisi açısından tamamen doğrudur ama anlattıkları gerçek değişir. "He [[worked]] at that school for ten years" dediğinde o kişinin artık o okulda çalışmadığını anlarız; dönem kapanmıştır. "He [[has worked]] at that school for ten years" dediğinde ise hâlâ orada çalıştığını biliriz.\n\nBenzer biçimde [[this morning]] ifadesi günün hangi saatinde konuştuğuna göre zaman değiştirir. Eğer saat sabah 10 ise sabah henüz bitmediği için "I[[\'ve had]] two coffees this morning" dersin. Saat öğleden sonra 4 olduysa sabah artık geçmişte kapandığı için "I [[had]] two coffees this morning" demen gerekir.',
        ornekler: [
          { en: 'He [[worked]] at that school for ten years.', tr: 'O okulda on yıl [[çalıştı]] (artık çalışmıyor).' },
          { en: 'He [[has worked]] at that school for ten years.', tr: 'On yıldır o okulda [[çalışıyor]] (hâlâ devam ediyor).' },
          { en: 'I [[lost]] my wallet on holiday, but someone found it.', tr: 'Tatilde cüzdanımı [[kaybettim]] ama biri buldu.' },
          { en: 'I[[\'ve lost]] my wallet! I can\'t pay for the bus.', tr: 'Cüzdanımı [[kaybettim]]! Otobüs ücretini ödeyemiyorum.' },
        ],
        not: '[[this morning]] sabah saatlerindeysen present perfect, öğleden sonra ise past simple alır.',
      },
      {
        baslik: 'Sohbette iki zamanın birlikte akışı',
        metin: 'Doğal İngilizce konuşmalarında [[present perfect]] ile [[past simple]] sıkça el ele çalışır ve çok belirgin bir düzen izler. Konuşmacı yeni bir haberi duyururken ya da bir deneyimden ilk kez söz açarken [[present perfect]] kullanır; çünkü o anda odak noktası haberin kendisi veya deneyimdir.\n\nHemen ardından ayrıntılara — ne zaman, nerede, kiminle, nasıl — geçildiğinde zaman otomatik olarak [[past simple]] olur. Örneğin: "I[[\'ve bought]] a new laptop!" (haber) → "Nice! When [[did]] you [[get]] it?" (ayrıntı) → "I [[ordered]] it on Friday." Bu geçişi kavradığında B1 düzeyinde çok daha akıcı konuşursun.',
        ornekler: [
          { en: 'I[[\'ve bought]] a new laptop! — Nice! When [[did]] you [[get]] it?', tr: 'Yeni bir dizüstü bilgisayar [[aldım]]! — Harika! Ne zaman [[aldın]]?' },
          { en: '[[Have]] you [[seen]] the new exhibition? — Yes, I [[went]] on Saturday.', tr: 'Yeni sergiyi [[gördün mü]]? — Evet, cumartesi [[gittim]].' },
          { en: 'She [[has moved]] to a new flat. She [[found]] it last week.', tr: 'Yeni bir daireye [[taşındı]]. Geçen hafta [[buldu]].' },
          { en: 'I[[\'ve hurt]] my ankle. I [[fell]] while I was running this morning.', tr: 'Bileğimi [[incittim]]. Bu sabah koşarken [[düştüm]].' },
        ],
        not: 'Haberi veya deneyimi [[present perfect]] ile aç, zaman ve yer ayrıntılarını [[past simple]] ile ver.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'En yaygın hata, [[present perfect]] cümlesine bitmiş bir geçmiş zaman ifadesi eklemektir: "I have finished it last night" yanlıştır, [[I finished it last night]] olmalıdır. İkinci sık hata "When have you arrived?" gibi [[When]] ile present perfect kurmaktır; doğrusu [[When did you arrive?]] biçimindedir.\n\nÜçüncü hata, artık hayatta olmayan kişiler veya tamamlanmış tarihî olaylar için present perfect kullanmaktır: "Shakespeare has written Hamlet" değil, [[Shakespeare wrote Hamlet]] denir. Özetle: zaman kapandıysa veya net tarih varsa [[past simple]], zaman açıksa ya da odak bugündeki sonuçsa [[present perfect]] seç.',
        ornekler: [
          { en: 'I [[finished]] the project [[last night]].', tr: 'Projeyi [[dün gece]] [[bitirdim]].' },
          { en: 'When [[did]] you [[start]] learning English?', tr: 'İngilizce öğrenmeye ne zaman [[başladın]]?' },
          { en: 'She [[has been]] a doctor [[since 2019]].', tr: '[[2019\'dan beri]] doktorluk [[yapıyor]].' },
          { en: 'Atatürk [[founded]] the Republic in 1923.', tr: 'Atatürk 1923\'te Cumhuriyeti [[kurdu]].' },
        ],
        not: '[[yesterday]], [[ago]], [[last]] veya geçmiş bir yıl görüyorsan mutlaka [[past simple]] seç.',
      },
    ],
  },
  'ppc': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Bir saattir bekliyorum: süren eylem',
        metin: 'Türkçede geçmişte başlayıp şu ana kadar kesintisiz süren bir eylemi anlatırken şimdiki zaman kullanırız: "Bir saattir otobüs bekliyorum", "Sabahtan beri yağmur yağıyor." Bu yüzden Türkçeden doğrudan çeviri yapıp "I am waiting for an hour" demek çok yaygındır; ancak İngilizcede bu cümle yanlıştır.\n\nGeçmişte başlayıp tam şu ana kadar devam eden eylemlerde [[present perfect continuous]] yani [[have / has been + V-ing]] yapısı kullanılır. Bu zaman, eylemin sonucundan çok eylemin kendisine, kesintisiz akışına ve ne kadar uzun sürdüğüne odaklanır.',
        ornekler: [
          { en: 'I [[have been waiting]] for the bus [[for an hour]].', tr: '[[Bir saattir]] otobüs [[bekliyorum]].' },
          { en: 'It [[has been raining]] [[since this morning]].', tr: '[[Sabahtan beri]] yağmur [[yağıyor]].' },
          { en: 'She [[has been studying]] English [[for three years]].', tr: '[[Üç yıldır]] İngilizce [[çalışıyor]].' },
          { en: 'We [[have been talking]] on the phone [[for forty minutes]].', tr: '[[Kırk dakikadır]] telefonda [[konuşuyoruz]].' },
        ],
        not: 'Geçmişten bugüne süren eylemlerde [[am / is / are + -ing]] değil, [[have / has been + -ing]] kullanılır.',
      },
      {
        baslik: 'Olumlu, olumsuz ve soru kurulumu',
        metin: 'Yapı her cümlede üç parçadan oluşur: [[have]] (I, you, we, they) veya [[has]] (he, she, it) + [[been]] + [[V-ing]]. Ortadaki [[been]] kelimesi tüm öznelerde aynı kalır, hiçbir zaman değişmez. Konuşma dilinde [[I\'ve been]], [[she\'s been]], [[we\'ve been]] kısaltmaları çok yaygındır.\n\nOlumsuz cümle [[haven\'t / hasn\'t been + V-ing]] ile kurulur ("I haven\'t been sleeping well lately"). Soru cümlesinde ise [[Have / Has]] öznenin önüne geçer: "[[Has]] he [[been working]] all day?" Süreyi sormak için özellikle [[How long have / has + özne + been + V-ing?]] kalıbı çok sık kullanılır.',
        ornekler: [
          { en: 'He[[\'s been working]] in the garden all afternoon.', tr: 'Bütün öğleden sonra bahçede [[çalışıyor]].' },
          { en: 'I [[haven\'t been sleeping]] well lately.', tr: 'Son zamanlarda iyi [[uyuyamıyorum]].' },
          { en: 'They [[haven\'t been practising]] enough this week.', tr: 'Bu hafta yeterince pratik [[yapmıyorlar]].' },
          { en: '[[How long]] [[have]] you [[been learning]] to drive?', tr: '[[Ne zamandır]] araba kullanmayı [[öğreniyorsun]]?' },
          { en: '[[Has]] she [[been waiting]] long?', tr: 'Uzun zamandır mı [[bekliyor]]?' },
        ],
        not: 'Üç parçayı eksiksiz yaz: [[have / has]] + [[been]] + [[V-ing]]. [[been]] her öznede aynıdır.',
      },
      {
        baslik: 'İki ana kullanım: hâlâ süren ve iz bırakan eylem',
        metin: '[[Present perfect continuous]] yapısının iki temel kullanımı vardır. Birincisi, geçmişte başlayıp tam şu anda hâlâ devam eden eylemlerdir; genelde [[for]], [[since]], [[all day]], [[lately]] gibi ifadeler eşlik eder: "She[[\'s been reading]] all morning."\n\nİkincisi ise az önce bitmiş ama şu an gözle görülen bir iz veya etki bırakmış eylemlerdir. Örneğin sokaklar ıslaksa "It[[\'s been raining]]" (Yağmur yağmış / yağıyordu) dersin. Birinin elleri boyalıysa "I[[\'ve been painting]] the room" (Odayı boyuyordum) der; nefes nefese geldiyse "[[Have]] you [[been running]]?" diye sorarsın. Burada zaman ifadesi olmasa bile mevcut kanıt bu zamanı çağırır.',
        ornekler: [
          { en: 'Your eyes are red. [[Have]] you [[been crying]]?', tr: 'Gözlerin kızarmış. [[Ağlıyor muydun]]?' },
          { en: 'My hands are dirty because I[[\'ve been fixing]] my bike.', tr: 'Ellerim kirli çünkü bisikletimi [[tamir ediyordum]].' },
          { en: 'She\'s tired because she[[\'s been working]] since 7 am.', tr: 'Yorgun çünkü sabah 7\'den beri [[çalışıyor]].' },
          { en: 'Look at the wet streets — it[[\'s been raining]].', tr: 'Islak sokaklara bak — yağmur [[yağıyormuş]].' },
        ],
        not: 'Şu an gördüğün bir izin (yorgunluk, ıslak zemin, kirli el) nedenini açıklarken [[have / has been + -ing]] kullan.',
      },
      {
        baslik: 'Present perfect simple mı, continuous mı?',
        metin: 'İki zaman da geçmişi bugüne bağladığı için ayrım noktası nettir. Eylemin [[ne kadar sürdüğüne]] veya devam eden sürece odaklanıyorsan [[have / has been + V-ing]] seç: "I\'ve been writing emails all morning." Eylemin [[tamamlanan sonucuna]] veya [[sayısına]] odaklanıyorsan sade [[have / has + V3]] seç: "I\'ve written six emails this morning."\n\nİkinci önemli kural durum fiilleridir: [[know, like, love, want, have [sahip olmak], be, understand]] gibi fiiller [[-ing]] almaz; bu yüzden "I\'ve been knowing him for five years" değil [[I\'ve known him for five years]] denir. Buna karşılık [[live]] ve [[work]] fiillerinde iki yapı da çoğu zaman neredeyse aynı anlamla kullanılabilir.',
        ornekler: [
          { en: 'I[[\'ve been writing]] emails since 9 am. (Süreç)', tr: 'Saat 9\'dan beri e-posta [[yazıyorum]].' },
          { en: 'I[[\'ve written]] six emails this morning. (Sayı ve sonuç)', tr: 'Bu sabah altı e-posta [[yazdım]].' },
          { en: 'She [[has known]] our neighbour for five years. (Durum fiili)', tr: 'Komşumuzu beş yıldır [[tanıyor]].' },
          { en: 'We [[have had]] this table since 2020. (Sahip olmak)', tr: '2020\'den beri bu masaya [[sahibiz]].' },
          { en: 'He [[has lived]] / [[has been living]] here for two years.', tr: 'İki yıldır burada [[yaşıyor]].' },
        ],
        not: 'Sayı belirtiyorsan ([[six emails]], [[three times]]) ya da durum fiili ([[know, want]]) varsa [[have / has + V3]] kullan.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'En yaygın ilk hata, [[for / since]] içeren süren eylemlerde şimdiki zaman kullanmaktır: "I am waiting here since 2 pm" yerine mutlaka [[I have been waiting here since 2 pm]] demelisin. İkinci sık hata ise ortadaki [[been]] kelimesini unutmaktır ("I have waiting" değil [[I have been waiting]]).\n\nÜçüncü hata, [[know]], [[have (sahip olmak)]] gibi durum fiillerine veya kesin sayı bildiren cümlelere [[-ing]] getirmektir ("I\'ve been drinking three cups of coffee" yerine [[I\'ve drunk three cups of coffee]]). Özetle: geçmişten bugüne süren ya da taze iz bırakan eylemde [[have / has been + V-ing]], durum fiilleri ve tamamlanan sayılarda sade [[have / has + V3]] kullanılır.',
        ornekler: [
          { en: 'I [[have been waiting]] for twenty minutes.', tr: 'Yirmi dakikadır [[bekliyorum]].' },
          { en: 'She [[has known]] the truth for a week.', tr: 'Gerçeği bir haftadır [[biliyor]].' },
          { en: 'They [[have visited]] four cities this month.', tr: 'Bu ay dört şehir [[ziyaret ettiler]].' },
          { en: '[[How long]] [[have]] you [[been studying]] today?', tr: 'Bugün [[ne zamandır]] ders [[çalışıyorsun]]?' },
        ],
        not: 'Kısa kontrol: Süreç ve "ne kadar süredir" → [[have / has been + V-ing]]; sayı veya durum fiili → [[have / has + V3]].',
      },
    ],
  },
  'past_perfect': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Neden past perfect gerekir?',
        metin: 'Geçmişte olan tek bir olayı anlatırken past simple ([[V2]]) yeterlidir. Ancak geçmişte arka arkaya ya da birbirinden önce gerçekleşmiş [[iki ayrı olaydan]] söz ediyorsak, hangisinin daha önce olduğunu netleştirmemiz gerekir. Türkçede bunu fiile [[-mişti / -mıştı]] eki ekleyerek yaparız: "Ben istasyona vardığımda tren çoktan gitmişti." Burada trenin gitmesi birinci olay, benim varmam ikinci olaydır.\n\nİngilizcede geçmişteki bu ilk olayı, yani [[geçmişin geçmişini]] göstermek için [[past perfect]] ([[had + V3]]) kullanılır. İkinci, yani daha sonra olan olay ise [[past simple]] ile kurulur. Bu zaman sayesinde cümledeki olay sırası hiç karışmaz ve anlatımın zaman çizgisi okuyan kişi için tamamen berrak hale gelir.',
        ornekler: [
          { en: 'When I arrived at the station, the train [[had left]].', tr: 'İstasyona vardığımda tren [[gitmişti]].' },
          { en: 'She wasn\'t hungry because she [[had eaten]] lunch.', tr: 'Aç değildi çünkü öğle yemeğini [[yemişti]].' },
          { en: 'When we got home, the children [[had fallen]] asleep.', tr: 'Eve döndüğümüzde çocuklar [[uyuyakalmıştı]].' },
          { en: 'I couldn\'t open the door because I [[had lost]] my key.', tr: 'Kapıyı açamadım çünkü anahtarımı [[kaybetmiştim]].' },
        ],
        not: 'Kendine hep şu soruyu sor: Geçmişteki iki olaydan [[hangisi daha önce]] oldu? İlk olana [[had + V3]] gelir.',
      },
      {
        baslik: 'Yapı nasıl kurulur?',
        metin: 'Past perfect yapısının en rahat yanı, özneye göre hiç değişmemesidir. Özne [[I, you, he, she, it, we, they]] hangisi olursa olsun yardımcı fiil her zaman [[had]] olur ve ardından fiilin üçüncü hâli ([[V3]]) gelir. Düzenli fiillerde V3 hâli [[-ed]] eklenerek yapılır ([[finished, arrived]]); düzensiz fiillerde ise üçüncü sütundaki biçim kullanılır ([[gone, seen, written]]).\n\nKonuşurken ve günlük yazıda [[had]] çoğu zaman [[\'d]] biçiminde kısaltılır: [[I\'d finished]], [[She\'d gone]]. Olumsuz cümlede [[had not]] ya da kısaca [[hadn\'t]] kullanılır. Soru sorarken [[Had]] cümlenin başına geçer ve kısa cevaplarda [[Yes, I had]] ya da [[No, I hadn\'t]] denir.',
        ornekler: [
          { en: 'They [[had finished]] the project before the deadline.', tr: 'Son teslim tarihinden önce projeyi [[bitirmişlerdi]].' },
          { en: 'She[[\'d]] never [[seen]] snow before that winter.', tr: 'O kıştan önce hiç kar [[görmemişti]].' },
          { en: 'We [[hadn\'t booked]] a hotel, so we looked for a room.', tr: 'Otel [[ayırtmamıştık]], bu yüzden oda aradık.' },
          { en: '[[Had]] you [[met]] him before the conference?', tr: 'Konferanstan önce onunla [[tanışmış mıydın]]?' },
        ],
        not: 'Düzensiz fiillerin [[V2]] ve [[V3]] biçimlerini karıştırma: [[went]] değil [[had gone]], [[wrote]] değil [[had written]].',
      },
      {
        baslik: 'Bağlaçlar ve olay sırasını kurma',
        metin: 'Past perfect neredeyse her zaman geçmişteki iki cümleyi birbirine bağlayan zaman bağlaçlarıyla birlikte görülür. En yaygın bağlaçlar [[when]] (-dığında), [[before]] (-den önce), [[after]] (-den sonra) ve [[by the time]] (-e kadar / o ana gelindiğinde) ifadeleridir. Hangi bağlacın hangi zamanla eşleştiğini anlamak cümle kurmayı çok kolaylaştırır.\n\n[[After]] bağlacından sonra genelde ilk gerçekleşen olay gelir, bu yüzden [[after + had + V3]] yaygındır. [[Before]] ve [[by the time]] bağlaçlarının hemen yanında ise ikinci olay bulunur, yani [[V2]] kullanılır; ana cümlede [[had + V3]] yer alır. Ayrıca [[already]] (çoktan), [[just]] (az önce) ve [[never]] (hiç) zarfları [[had]] ile [[V3]] arasına yerleşir.',
        ornekler: [
          { en: '[[After]] she [[had locked]] the door, she walked to the bus stop.', tr: 'Kapıyı [[kilitledikten sonra]] otobüs durağına yürüdü.' },
          { en: '[[By the time]] the ambulance arrived, the bleeding [[had stopped]].', tr: 'Ambulans [[geldiğinde]] kanama [[durmuştu]].' },
          { en: 'He [[had already left]] [[before]] I could thank him.', tr: 'Ona teşekkür edemeden [[çoktan ayrılmıştı]].' },
          { en: 'When I opened the email, they [[had just sent]] the ticket.', tr: 'E-postayı açtığımda bileti [[az önce göndermişlerdi]].' },
        ],
        not: '[[already]], [[just]] ve [[never]] her zaman [[had]] ile [[V3]] arasına girer: [[had already started]].',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Türkçe konuşan öğrencilerin en sık yaptığı ilk hata, geçmişteki tek bir olayı uzun süre önce oldu diye past perfect ile kurmaktır. Oysa "Dün sinemaya gittim" ya da "Geçen yıl mezun oldum" gibi tekil olaylarda başka bir geçmiş referans noktası yoksa sadece [[past simple]] kullanılır. Past perfect, uzak geçmiş değil [[önceki geçmiş]] demektir.\n\nİkinci yaygın hata, [[had + V3]] yapısını yanlış olaya yerleştirmektir. Örneğin "Vardığımda film başlamıştı" derken [[When I had arrived, the film started]] yazmak anlamı tersine çevirir ve "Ben vardıktan sonra film başladı" demiş olursun. Üçüncü sık hata ise [[had]] sonrasında fiilin ikinci hâlini yazmaktır; [[had saw]] veya [[had ate]] yanlıştır.',
        ornekler: [
          { en: 'I [[went]] to Izmir last summer. (had gone değil)', tr: 'Geçen yaz İzmir\'e [[gittim]].' },
          { en: 'When I [[arrived]], the meeting [[had started]].', tr: 'Ben [[vardığımda]] toplantı [[başlamıştı]].' },
          { en: 'She [[had eaten]] breakfast before she left. (had ate değil)', tr: 'Çıkmadan önce kahvaltısını [[yapmıştı]].' },
          { en: 'He didn\'t recognise her because she [[had cut]] her hair.', tr: 'Onu tanımadı çünkü saçını [[kestirmişti]].' },
        ],
        not: 'Tek bir geçmiş olayda referans noktası yoksa [[had + V3]] kullanma; [[past simple]] seç.',
      },
      {
        baslik: 'İnce noktalar ve istisnalar',
        metin: 'Cümlede [[before]] ya da [[after]] gibi bağlaçlar olayların sırasını zaten açıkça gösterdiğinde, günlük İngilizcede iki tarafta da [[past simple]] kullanıldığı sık görülür: [[After I finished work, I went home]]. Ancak ilk eylemin tamamen bittiğini vurgulamak istediğinde [[past perfect]] daha net bir anlatım sunar.\n\nDikkat edilmesi gereken bir başka ince nokta [[\'d]] kısaltmasıdır. Bu kısaltma hem [[had]] hem de [[would]] anlamına gelebilir. Aradaki farkı hemen sonraki fiilden anlarsın: [[\'d + V3]] görüyorsan bu [[had]] demektir, [[\'d + yalın fiil]] görüyorsan bu [[would]] demektir. Son olarak, ana fiil [[have]] olduğunda [[had had]] yan yana gelebilir ve tamamen doğrudur; ilki yardımcı fiil, ikincisi [[have]] fiilinin üçüncü hâlidir.',
        ornekler: [
          { en: 'She[[\'d left]] before noon. (= She [[had]] left)', tr: 'Öğleden önce [[ayrılmıştı]].' },
          { en: 'She[[\'d leave]] early every Friday. (= She [[would]] leave)', tr: 'Her cuma erken [[çıkardı]].' },
          { en: 'We [[had had]] a long day, so we went straight to bed.', tr: 'Uzun bir gün [[geçirmiştik]], bu yüzden doğruca yattık.' },
          { en: 'After he [[finished]] (veya [[had finished]]) dinner, he washed the dishes.', tr: 'Akşam yemeğini [[bitirdikten sonra]] bulaşıkları yıkadı.' },
        ],
        not: '[[had had]] kulağa tuhaf gelse de dilbilgisi açısından tamamen doğrudur: [[had]] (yardımcı) + [[had]] (V3).',
      },
      {
        baslik: 'Kısa özet',
        metin: 'Past perfect ([[had + V3]]), geçmişteki bir olaydan daha önce gerçekleşmiş başka bir olayı göstermek için kullanılır ve Türkçedeki [[-mişti / -mıştı]] anlamını taşır. Bütün öznelerde yalnızca [[had]] kullanılır; olumsuzda [[hadn\'t]], soruda ise başa gelen [[Had]] yeterlidir. Fiilin daima üçüncü hâli ([[V3]]) seçilir.\n\nBir cümlede geçmişten iki eylem yan yanaysa zaman çizelgesini kur: önce olan [[had + V3]], sonra olan [[V2]] ile yazılır. [[When, before, after, by the time]] bağlaçları ve [[already, just, never]] zarfları bu yapının en sık eşlikçileridir. Tek bir geçmiş olayda başka bir referans noktası yoksa past perfect yerine past simple kullanmayı unutma.',
        ornekler: [
          { en: 'I [[had never tried]] sushi until I visited Tokyo.', tr: 'Tokyo\'ya gidene kadar hiç suşi [[denememiştim]].' },
          { en: 'The shop [[had closed]] by the time we got there.', tr: 'Biz oraya varana kadar dükkan [[kapanmıştı]].' },
          { en: '[[Had]] they [[told]] you the news before I called?', tr: 'Ben aramadan önce sana haberi [[söylemişler miydi]]?' },
        ],
        not: 'Özet formül: [[1. olay = had + V3]] -> [[2. olay = V2]].',
      },
    ],
  },
  'would_aliskanlik': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Geçmişteki alışkanlıklar ve Türkçeyle karşılaştırma',
        metin: 'Türkçede geçmişte düzenli olarak tekrarladığımız işleri anlatırken fiilin sonuna [[-erdi / -ardı]] ekini getiririz: "Çocukken her yaz köyde bisiklete binerdik" ya da "Dedem akşamları bize hikâye anlatırdı." Bu anlatım hem bir alışkanlığı hem de o günlere duyulan tatlı bir anı havasını yansıtır.\n\nİngilizcede geçmiş alışkanlıklar için [[used to]] yapısını zaten kullanabilirsin. Bunun yanında, özellikle anı anlatırken ve geçmişteki tekrarlanan hareketleri canlandırırken [[would]] kelimesi çok doğal bir seçenektir. Genellikle konuşma veya yazı [[used to]] ile başlar, geçmiş ortam kurulur ve ardından tekrarlanan eylemler [[would]] ile sürdürülür.',
        ornekler: [
          { en: 'Every summer we [[would swim]] in the lake for hours.', tr: 'Her yaz gölde saatlerce [[yüzerdik]].' },
          { en: 'When I was a child, my grandfather [[would tell]] us stories.', tr: 'Çocukken dedem bize hikâyeler [[anlatırdı]].' },
          { en: 'On Sundays, my mother [[would bake]] fresh bread.', tr: 'Pazar günleri annem taze ekmek [[pişirirdi]].' },
          { en: 'After school, we [[would walk]] home together.', tr: 'Okuldan sonra eve birlikte [[yürürdük]].' },
        ],
        not: '[[would]] geçmişteki tekrarlanan hareketleri anlatırken Türkçedeki [[-erdi / -ardı]] tadını birebir verir.',
      },
      {
        baslik: 'Cümle nasıl kurulur ve zaman çerçevesi neden şarttır?',
        metin: 'Yapı son derece sadedir: özne kim olursa olsun [[would]] hiç değişmez ve arkasından fiilin [[yalın hâli]] (ek almamış V1) gelir. Konuşma dilinde [[would]] çoğu zaman [[\'d]] olarak kısaltılır: [[We\'d sit]], [[He\'d always bring]]. Fiilin önüne [[to]] konulmaz ve fiile [[-s]] ya da [[-ed]] eklenmez.\n\nAncak [[would]] kelimesinin İngilizcede şartlı ("giderdim, yapardım") anlamı da vardır. Bu yüzden geçmiş alışkanlık anlatırken cümlenin başında ya da bağlamında mutlaka [[geçmişi gösteren bir zaman çerçevesi]] bulunmalıdır. [[When I was young]], [[In those days]], [[Every winter]] gibi bir ifade olmazsa karşındaki kişi bunu gerçek bir geçmiş alışkanlık değil, hayali bir durum sanabilir.',
        ornekler: [
          { en: '[[When we lived]] by the sea, we[[\'d watch]] the sunset every evening.', tr: 'Deniz kenarında [[yaşarken]] her akşam gün batımını [[izlerdik]].' },
          { en: '[[In those days]], neighbours [[would visit]] each other without calling.', tr: '[[O günlerde]] komşular birbirine haber vermeden [[giderdi]].' },
          { en: '[[During the holidays]], she [[would wake]] up early and go running.', tr: '[[Tatillerde]] erken [[kalkar]] ve koşuya [[çıkardı]].' },
          { en: 'My father [[would always make]] tea after dinner.', tr: 'Babam akşam yemeğinden sonra her zaman çay [[demlerdi]].' },
        ],
        not: 'Geçmiş alışkanlıkta [[would]] kullanmadan önce mutlaka geçmiş zaman çerçevesini kur: [[When I was a kid...]].',
      },
      {
        baslik: 'Eylem fiilleri ve durum fiilleri farkı',
        metin: 'Bu konunun en kritik kuralı fiil türüdür. [[Would]] geçmiş alışkanlık anlamında [[yalnızca hareket ve eylem bildiren fiillerle]] (action verbs) kullanılır: koşmak, yüzmek, pişirmek, ziyaret etmek, oynamak gibi. Çünkü [[would]] belirli aralıklarla tekrarlanan etkinlikleri anlatır.\n\nBuna karşılık bir durumu, duyguyu, sahipliği ya da uzun süreli bir hâli anlatan [[durum fiilleriyle]] (stative verbs) [[would]] kullanılmaz. [[be]] (olmak), [[live]] (yaşamak), [[have]] (sahip olmak), [[love]] (sevmek), [[know]] (bilmek) ve [[own]] (sahip olmak) gibi fiillerle geçmiş alışkanlık veya durum anlatırken mutlaka [[used to]] (ya da past simple) seçmelisin.',
        ornekler: [
          { en: 'We [[used to live]] in a small town. (would live değil)', tr: 'Küçük bir kasabada [[yaşardık]].' },
          { en: 'She [[used to have]] a red bicycle. (would have değil)', tr: 'Kırmızı bir bisikleti [[vardı]].' },
          { en: 'Every afternoon she [[would ride]] it to the park.', tr: 'Her öğleden sonra onu parka [[sürerdi]].' },
          { en: 'I [[used to love]] cartoons, and I [[would watch]] them every morning.', tr: 'Çizgi filmleri [[çok severdim]] ve her sabah onları [[izlerdim]].' },
        ],
        not: 'Kısa kural: Durum ([[live, be, have, love]]) için [[used to]]; tekrarlanan hareket ([[play, go, cook]]) için [[used to]] veya [[would]].',
      },
      {
        baslik: 'Sık yapılan hatalar ve ince noktalar',
        metin: 'Öğrencilerin en sık yaptığı hata, [[used to]] yerine her durumda [[would]] koymaktır. "Eskiden burada bir park vardı" derken [[There would be a park here]] demek yanlıştır; doğrusu [[There used to be a park here]] olur. Bir başka yaygın hata da [[would]] kelimesinden sonra [[to]] eklemektir; [[used to]] yapısındaki [[to]], [[would]] ile kesinlikle kullanılmaz.\n\nAyrıca [[would]] geçmişte yalnızca [[bir kez]] olmuş olaylar için kullanılmaz; "Dün ekmek aldım" cümlesinde [[bought]] gerekir. Olumsuz ve soru cümlelerinde de ince bir nokta vardır: geçmiş alışkanlık sorarken ([[Did you use to...?]]) veya olumsuz söylerken ([[didn\'t use to]]) genelde [[used to]] tercih edilir; çünkü [[wouldn\'t]] çoğu zaman "inatla yapmazdı / reddederdi" anlamı verir. Geçmişte hiç yapılmayan bir alışkanlık için [[would never + V1]] doğal duyulur.',
        ornekler: [
          { en: 'There [[used to be]] a bakery on this corner. (would be değil)', tr: 'Bu köşede eskiden bir fırın [[vardı]].' },
          { en: 'He [[would never complain]] about the cold weather.', tr: 'Soğuk havadan [[asla şikâyet etmezdi]].' },
          { en: '[[Did]] you [[use to]] play football after school?', tr: 'Okuldan sonra futbol [[oynar mıydın]]?' },
          { en: 'We [[would spend]] (would to spend değil) hours on the beach.', tr: 'Sahilde saatler [[geçirirdik]].' },
        ],
        not: 'Olumsuz ve soru geçmiş alışkanlıklarında [[used to]] daha güvenlidir; [[would]] en çok olumlu anı anlatımlarında parlar.',
      },
      {
        baslik: 'Kısa özet',
        metin: 'Geçmişte düzenli tekrarlanan eylemleri anlatmak için [[would + yalın fiil]] kullanabilirsin. Yapı bütün öznelerde aynı kalır, fiil ek almaz ve konuşmada sıkça [[\'d]] diye kısalır. Bu kullanım özellikle çocukluk anılarını ve eski rutinleri canlı biçimde anlatırken çok etkilidir.\n\nHatırlaman gereken üç temel şart vardır: birincisi, geçmiş zaman bağlamını mutlaka kurmak; ikincisi, [[would]] kelimesini sadece tekrarlanan [[eylem fiilleriyle]] kullanmak; üçüncüsü, durum fiilleri ([[be, live, have, like]]) ve tek seferlik geçmiş olaylar için [[would]] yerine [[used to]] ya da [[past simple]] seçmektir. Bu üç noktaya dikkat ettiğinde cümlelerin hem doğru hem de akıcı olur.',
        ornekler: [
          { en: 'When I was ten, I [[used to live]] near the forest.', tr: 'On yaşındayken ormanın yakınında [[yaşardım]].' },
          { en: 'Every weekend, my brother and I [[would collect]] pinecones.', tr: 'Her hafta sonu ağabeyimle kozalak [[toplardık]].' },
          { en: 'In the evening, we[[\'d drink]] hot chocolate by the stove.', tr: 'Akşamları sobanın yanında sıcak çikolata [[içerdik]].' },
        ],
        not: 'Altın formül: [[Geçmiş zaman ifadesi]] + [[özne]] + [[would]] + [[yalın eylem fiili]].',
      },
    ],
  },
  'going_to': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Neden be going to kullanırız?',
        metin: 'Türkçede gelecekten söz ederken işin sonuna [[-ecek]] ya da [[-acak]] ekini koyarız: "Yarın teyzemi ziyaret edeceğim." İngilizcede ise fiilin sonuna eklenen tek bir gelecek eki yoktur. Bunun yerine, önceden karar verdiğimiz bir planı ya da gözümüzle gördüğümüz bir işarete dayanan tahmini anlatmak için [[be going to]] kalıbını kullanırız.\n\nBu kalıptaki [[going]] kelimesi burada "gitmek" anlamına gelmez; sadece gelecek zamanı kuran bir kalıp parçasıdır. Bu yüzden [[I\'m going to cook]] dediğinde "pişirmeye gidiyorum" değil, [[pişireceğim]] demiş olursun. Günlük İngilizcede planlardan bahsederken en sık duyacağın yapılardan biridir.',
        ornekler: [
          { en: 'I[[\'m going to visit]] my aunt this weekend.', tr: 'Bu hafta sonu teyzemi [[ziyaret edeceğim]].' },
          { en: 'We[[\'re going to watch]] a film tonight.', tr: 'Bu akşam bir film [[izleyeceğiz]].' },
          { en: 'Look at the sky! It[[\'s going to rain]].', tr: 'Gökyüzüne bak! Yağmur [[yağacak]].' },
          { en: 'She[[\'s going to start]] a new course next Monday.', tr: 'Gelecek pazartesi yeni bir kursa [[başlayacak]].' },
        ],
        not: '[[going to]] kalıbındaki [[going]] "gitmek" değildir; asıl işi ondan sonra gelen fiil söyler.',
      },
      {
        baslik: 'Olumlu, olumsuz ve soru cümleleri',
        metin: 'Bu yapıyı kurmak için üç parça yan yana gelir: özneye uygun [[am / is / are]], ardından sabit [[going to]] ve son olarak [[eksiz (yalın) fiil]]. [[I]] ile [[am]], [[he / she / it]] ile [[is]], [[you / we / they]] ile [[are]] seçilir. Konuşurken bunlar genelde [[\'m]], [[\'s]] ve [[\'re]] diye kısalır.\n\nOlumsuz yapmak için [[am / is / are]] sonrasına [[not]] eklenir: [[I\'m not going to]], [[He isn\'t going to]], [[They aren\'t going to]]. Soru sorarken [[Am / Is / Are]] cümlenin en başına geçer. Kısa cevaplarda ise sadece [[be]] fiili yeterlidir: [[Yes, I am]] veya [[No, she isn\'t]].',
        ornekler: [
          { en: 'He [[is going to buy]] a new bike.', tr: 'Yeni bir bisiklet [[alacak]].' },
          { en: 'I[[\'m not going to work]] tomorrow.', tr: 'Yarın [[çalışmayacağım]].' },
          { en: 'They [[aren\'t going to stay]] at this hotel.', tr: 'Bu otelde [[kalmayacaklar]].' },
          { en: '[[Are]] you [[going to cook]] dinner tonight? — Yes, I [[am]].', tr: 'Bu akşam yemek [[pişirecek misin]]? — Evet.' },
        ],
        not: '[[going to]] kısmından sonra gelen fiil hiçbir ek almaz: [[play, eat, study, buy]].',
      },
      {
        baslik: 'İki temel kullanım: plan ve kanıtlı tahmin',
        metin: '[[Be going to]] yapısının A1 seviyesinde bilmen gereken iki net görevi vardır. Birincisi, [[önceden düşünülmüş plan ve niyetlerdir]]. Yani sen bu kararı konuşmadan önce vermişsindir; örneğin tatil planın, akşam ne yapacağın ya da hafta sonu kiminle buluşacağın bu gruba girer.\n\nİkinci kullanım ise [[kanıtı şu an görülen tahminlerdir]]. Gökyüzünde kapkara bulutlar varsa yağmurun yağacağını görerek tahmin edersin. Bir arkadaşın elindeki bardağı düşürmek üzereyse [[You\'re going to drop it!]] dersin. Her iki durumda da elinde şu ana ait somut bir işaret vardır. Bu kalıpla sık kullanılan zaman kelimeleri [[tomorrow]], [[tonight]], [[this weekend]] ve [[next week]] ifadeleridir.',
        ornekler: [
          { en: 'We[[\'re going to paint]] the living room on Saturday.', tr: 'Cumartesi günü oturma odasını [[boyayacağız]].' },
          { en: 'Be careful! You[[\'re going to fall]]!', tr: 'Dikkat et! [[Düşeceksin]]!' },
          { en: 'Look at that queue. We[[\'re going to wait]] a long time.', tr: 'Şu kuyruğa bak. Uzun süre [[bekleyeceğiz]].' },
          { en: 'My sister [[is going to learn]] Spanish next year.', tr: 'Kız kardeşim gelecek yıl İspanyolca [[öğrenecek]].' },
        ],
        not: 'İki soru aklında olsun: Önceden planladın mı? Ya da gözünle bir işaret görüyor musun? Cevap evetse [[be going to]] kullan.',
      },
      {
        baslik: 'Sık yapılan hatalar ve ince noktalar',
        metin: 'Yeni başlayanların en sık yaptığı hata, [[am / is / are]] parçasını unutmaktır. [[I going to study]] ya da [[She going to call]] eksik cümlelerdir; [[be]] fiili mutlaka bulunmalıdır. İkinci yaygın hata ise [[to]] kelimesini atlamaktır: [[We are going visit]] yerine [[We are going to visit]] yazılmalıdır.\n\nÜçüncü hata, [[going to]] sonrasındaki fiile [[-s]] ya da [[-ing]] eklemektir; [[He is going to plays]] yanlıştır, doğrusu [[He is going to play]] olur. İnce bir nokta olarak, asıl fiil "gitmek" ([[go]]) olduğunda [[I\'m going to go to the park]] demek doğrudur ama insanlar kısaca [[I\'m going to the park]] demeyi de çok sever. Ayrıca çok samimi konuşmalarda [[going to]] bazen [[gonna]] gibi kısalabilir; ancak yazarken [[going to]] yazmalısın.',
        ornekler: [
          { en: 'I [[am going to study]] tonight. (I going to değil)', tr: 'Bu akşam [[ders çalışacağım]].' },
          { en: 'She [[is going to make]] a cake. (going make değil)', tr: 'Bir kek [[yapacak]].' },
          { en: 'He [[is going to play]] tennis. (going to plays değil)', tr: 'Tenis [[oynayacak]].' },
          { en: 'We[[\'re going to the beach]] (veya [[going to go to]]) tomorrow.', tr: 'Yarın sahile [[gideceğiz]].' },
        ],
        not: 'Üç parçayı eksiksiz say: [[1) am/is/are]] + [[2) going to]] + [[3) yalın fiil]].',
      },
      {
        baslik: 'Kısa özet',
        metin: '[[Be going to]] kalıbı, önceden karar verdiğin planları ve şu an gördüğün kanıtlara dayanan tahminleri anlatmak için kullanılır. Olumlu cümlede kurulumu şu sırayı izler: [[özne + am / is / are + going to + yalın fiil]]. Özne değiştikçe sadece [[am / is / are]] değişir; [[going to]] ve ana fiil sabit kalır.\n\nOlumsuzda [[am not / isn\'t / aren\'t]], soruda ise başa geçen [[Am / Is / Are]] kullanılır. Cümle kurarken [[am / is / are]] parçasını ve [[to]] kelimesini unutmadığın sürece gelecek planlarını kolayca ve doğru biçimde ifade edebilirsin.',
        ornekler: [
          { en: 'I[[\'m going to call]] my parents this evening.', tr: 'Bu akşam annemle babamı [[arayacağım]].' },
          { en: 'It [[isn\'t going to snow]] today.', tr: 'Bugün kar [[yağmayacak]].' },
          { en: '[[Is]] your brother [[going to join]] us?', tr: 'Erkek kardeşin bize [[katılacak mı]]?' },
        ],
        not: 'Kendi haftalık planından üç cümle kur: [[Tomorrow I\'m going to...]].',
      },
    ],
  },
  'will': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Will nedir ve Türkçeden nasıl ayrılır?',
        metin: 'Türkçede gelecekten söz ederken fiilin sonuna [[-ecek / -acak]] ya da bazen geniş zaman eki [[-ir / -ar]] ekleriz ve bu ek kişiye göre değişir: "yardım ederim", "geleceksin", "yağacak". İngilizcede ise [[will]] tek başına gelecek anlamını taşır ve cümledeki özne kim olursa olsun hiç değişmez.\n\n[[Will]] bir yardımcı fiildir (modal verb). Bu yüzden [[I, you, he, she, it, we, they]] ile her zaman aynı biçimde kullanılır ve ardından gelen asıl fiil tamamen [[yalın (eksiz)]] kalır. Çekim ezberlemen gerekmediği için A2 seviyesinde en hızlı öğreneceğin yapılardan biridir.',
        ornekler: [
          { en: 'I [[will help]] you with your homework.', tr: 'Ödevinde sana [[yardım edeceğim]].' },
          { en: 'It [[will be]] sunny tomorrow.', tr: 'Yarın hava güneşli [[olacak]].' },
          { en: 'She [[will call]] you later.', tr: 'Seni daha sonra [[arayacak]].' },
          { en: 'They [[will arrive]] at six o\'clock.', tr: 'Saat altıda [[varacaklar]].' },
        ],
        not: '[[will]] hiçbir öznede değişmez ve ardından her zaman eksiz fiil gelir.',
      },
      {
        baslik: 'Olumlu, olumsuz, soru ve kısaltmalar',
        metin: 'Olumlu cümlede sıra [[özne + will + yalın fiil]] şeklindedir. Günlük konuşmada [[will]] neredeyse her zaman [[\'ll]] diye kısaltılır: [[I\'ll]], [[you\'ll]], [[he\'ll]], [[she\'ll]], [[we\'ll]], [[they\'ll]]. Bu kısaltma cümleyi çok daha doğal hâle getirir.\n\nOlumsuz cümle [[will not]] ile kurulur, ancak günlük İngilizcede neredeyse her zaman [[won\'t]] kısaltması kullanılır. [[Won\'t]] kelimesinin yazımına dikkat et; [[willn\'t]] diye bir kelime yoktur. Soru sorarken [[Will]] cümlenin başına geçer: [[Will you come?]]. Kısa cevaplarda olumluysa [[Yes, I will]] denir, olumsuzsa [[No, I won\'t]] kullanılır.',
        ornekler: [
          { en: 'I[[\'ll send]] you the address right now.', tr: 'Sana adresi hemen [[göndereceğim]].' },
          { en: 'Don\'t worry, I [[won\'t forget]] your birthday.', tr: 'Merak etme, doğum gününü [[unutmayacağım]].' },
          { en: '[[Will]] the shop [[be]] open on Sunday?', tr: 'Dükkân pazar günü açık [[olacak mı]]?' },
          { en: '[[Will]] you [[join]] us? — Yes, I [[will]]. / No, I [[won\'t]].', tr: 'Bize [[katılacak mısın]]? — Evet. / Hayır.' },
        ],
        not: 'Olumlu kısa cevapta asla kısaltma yapma: [[Yes, I\'ll]] yanlıştır, doğrusu [[Yes, I will]] olur.',
      },
      {
        baslik: 'Dört temel kullanım alanı',
        metin: 'İngilizcede [[will]] özellikle dört durumda devreye girer. Birincisi, [[konuşma anında verilen anlık kararlardır]]: kapı çaldığında [[I\'ll open it]] (Ben açarım) dersin. İkincisi, [[kişisel tahmin ve görüşlerdir]]; çoğu zaman [[I think]], [[I hope]], [[probably]] (muhtemelen) veya [[maybe]] ile birlikte gelir.\n\nÜçüncü kullanım [[söz vermektir]]: [[I\'ll pay you back tomorrow]] (Sana yarın geri ödeyeceğim). Dördüncü kullanım ise [[yardım teklif etmektir]]: birinin ağır bir çanta taşıdığını görünce [[I\'ll carry that for you]] dersin. Ayrıca [[Will you...?]] kalıbı günlük ricada da kullanılır: [[Will you pass me the salt?]].',
        ornekler: [
          { en: 'It\'s cold in here. I[[\'ll close]] the window.', tr: 'Burası soğuk. Pencereyi [[kapatayım]].' },
          { en: 'I think our team [[will win]] the match.', tr: 'Bence takımımız maçı [[kazanacak]].' },
          { en: 'I promise I [[won\'t tell]] anyone your secret.', tr: 'Söz veriyorum sırrını kimseye [[söylemeyeceğim]].' },
          { en: 'Your bags look heavy. I[[\'ll help]] you carry them.', tr: 'Çantaların ağır görünüyor. Onları taşımaya [[yardım edeyim]].' },
        ],
        not: 'Dört anahtar kelimeyi hatırla: [[anlık karar]], [[tahmin]], [[söz]], [[teklif]].',
      },
      {
        baslik: 'Sık yapılan hatalar ve ince noktalar',
        metin: 'En sık yapılan hata, [[will]] sonrasında [[to]] koymaktır: [[I will to go]] yanlıştır, doğrusu [[I will go]] olur. İkinci yaygın hata, [[he / she / it]] öznelerinde fiile [[-s]] eklemektir: [[She will comes]] değil, [[She will come]] denmelidir. Olumsuzda [[I don\'t will go]] demek de sık görülür ama yanlıştır; [[I won\'t go]] (veya [[I will not go]]) kullanılır.\n\nİnce ve çok doğal bir İngilizce kuralı da [[I think]] ile olumsuz tahmin yaparken ortaya çıkar. Türkçede "Sanırım yağmur yağmayacak" deriz ve olumsuzluğu ikinci fiile koyarız. İngilizcede ise [[I think it won\'t rain]] yerine olumsuzluğu [[think]] fiiline koymak çok daha doğaldır: [[I don\'t think it will rain]].',
        ornekler: [
          { en: 'He [[will finish]] early today. (will finishes değil)', tr: 'Bugün erken [[bitirecek]].' },
          { en: 'We [[won\'t be]] late. (don\'t will be değil)', tr: 'Geç [[kalmayacağız]].' },
          { en: 'I [[don\'t think]] it [[will rain]] tonight.', tr: 'Bu akşam yağmur [[yağacağını sanmıyorum]].' },
          { en: 'She [[will travel]] by train. (will to travel değil)', tr: 'Trenle [[seyahat edecek]].' },
        ],
        not: 'Olumsuz tahminde [[I think ... won\'t]] yerine [[I don\'t think ... will]] kalıbını kullan.',
      },
      {
        baslik: 'Kısa özet',
        metin: '[[Will]] bütün öznelerle aynı kalan, arkasından yalın fiil alan sade bir gelecek zaman yardımcı fiilidir. Konuşmada [[\'ll]], olumsuzda [[won\'t]] biçimiyle kullanılır; soruda [[Will]] başa geçer. Kısa olumlu cevaplarda kısaltma yapılmaz ve [[Yes, I will]] denir.\n\nAnlık kararlarda, kişisel görüşe dayanan tahminlerde, söz verirken ve yardım teklif ederken ilk aklına gelecek yapı [[will]] olmalıdır. [[to]] eklemeden ve fiile ek getirmeden cümle kurduğunda bu yapıyı hatasız kullanabilirsin.',
        ornekler: [
          { en: 'Wait a minute, I[[\'ll get]] my coat.', tr: 'Bir dakika bekle, montumu [[alayım]].' },
          { en: 'Maybe they [[will visit]] us next month.', tr: 'Belki gelecek ay bizi [[ziyaret ederler]].' },
          { en: 'I [[won\'t be]] at home tomorrow afternoon.', tr: 'Yarın öğleden sonra evde [[olmayacağım]].' },
        ],
        not: 'Formül: [[Özne + will / won\'t + yalın fiil]] | Soru: [[Will + özne + yalın fiil?]].',
      },
    ],
  },
  'will_going_fark': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Türkçede aynı ek, İngilizcede iki farklı bakış',
        metin: 'Türkçede hem "Yarın Ankara\'ya gideceğim" hem de "Tamam, şimdi bakacağım" cümlelerinde aynı [[-ecek / -acak]] ekini kullanırız. Bu yüzden Türkçeden İngilizceye çevirirken [[will]] ile [[be going to]] arasında kararsız kalmak çok normaldir. Oysa İngilizce bu iki yapıyı seçerken konuşmacının zihnindeki duruma bakar.\n\nDoğru seçimi yapmak için kendine yalnızca iki soru sorman gerekir. Birincisi: [[Bu kararı ne zaman verdim?]] İkincisi: [[Tahminimi şu an gördüğüm bir kanıta mı dayandırıyorum?]] Bu iki sorunun cevabı, [[will]] ile [[be going to]] arasındaki sınırı net bir biçimde çizer.',
        ornekler: [
          { en: 'I[[\'m going to fly]] to Ankara tomorrow. (önceden plan)', tr: 'Yarın Ankara\'ya [[uçacağım]].' },
          { en: 'A: The phone\'s ringing. B: I[[\'ll get]] it. (anlık karar)', tr: 'A: Telefon çalıyor. B: Ben [[bakarım]].' },
          { en: 'Look at those black clouds! It[[\'s going to rain]]. (kanıtlı)', tr: 'Şu kara bulutlara bak! Yağmur [[yağacak]].' },
          { en: 'I think life [[will be]] easier in 2050. (kişisel görüş)', tr: 'Bence 2050\'de hayat daha kolay [[olacak]].' },
        ],
        not: 'Türkçede ikisi de [[-ecek]] diye çevrilir; fark, cümlenin arkasındaki [[niyet ve kanıt]] durumudur.',
      },
      {
        baslik: 'Kararı ne zaman verdin? (Plan mı, anlık karar mı?)',
        metin: 'Eğer bir şeyi yapmaya [[konuşmadan önce karar verdiysen]], yani ortada önceden düşünülmüş bir plan veya niyet varsa [[be going to]] kullanılır. Örneğin boyayı çoktan aldıysan "Hafta sonu mutfağı boyayacağız" derken [[We\'re going to paint the kitchen]] seçersin.\n\nBuna karşılık, bir olay o anda gelişiyorsa ve sen [[tam konuşurken karar veriyorsan]] mutlaka [[will]] kullanılır. Restoranda menüye bakıp o an seçim yaparken, evde süt bittiğini yeni öğrenip "Tamam, dönerken alırım" derken ya da kapı çaldığında [[I\'ll get it]] derken [[will]] devreye girer.',
        ornekler: [
          { en: 'A: Why did you buy flour and eggs? B: I[[\'m going to make]] a cake.', tr: 'A: Neden un ve yumurta aldın? B: Kek [[yapacağım]].' },
          { en: 'A: We have no bread left. B: Really? I[[\'ll buy]] some on my way home.', tr: 'A: Hiç ekmeğimiz kalmamış. B: Gerçekten mi? Eve dönerken biraz [[alırım]].' },
          { en: 'What would you like to drink? — I[[\'ll have]] an orange juice, please.', tr: 'Ne içmek istersiniz? — Bir portakal suyu [[alayım]], lütfen.' },
          { en: 'She[[\'s going to study]] medicine when she finishes high school.', tr: 'Liseyi bitirdiğinde tıp [[okuyacak]].' },
        ],
        not: 'Karar [[önceden]] verildiyse [[be going to]]; karar [[şu an]] veriliyorsa [[will]].',
      },
      {
        baslik: 'Tahminin dayanağı ne? (Kanıt mı, kişisel görüş mü?)',
        metin: 'Hem [[will]] hem de [[be going to]] geleceğe dair tahmin yaparken kullanılabilir; ancak tahminin nereden geldiği belirleyicidir. Gözünün önünde şu ana ait [[somut bir kanıt veya belirti]] varsa [[be going to]] seçilir. Trafik tamamen kilitlendiyse [[We\'re going to be late]] dersin; çünkü geç kalacağın açıkça ortadadır.\n\nÖte yandan ortada somut bir işaret yoksa, sadece kendi fikrini, inancını, umudunu ya da genel bir öngörünü paylaşıyorsan [[will]] kullanılır. Bu tür cümlelerde [[I think]], [[I\'m sure]], [[I hope]], [[I expect]] ve [[probably]] ifadeleri sıkça karşımıza çıkar.',
        ornekler: [
          { en: 'Look at that car! It[[\'s going to hit]] the tree!', tr: 'Şu arabaya bak! Ağaca [[çarpacak]]!' },
          { en: 'My sister is pregnant. She[[\'s going to have]] a baby in May.', tr: 'Kız kardeşim hamile. Mayısta bebeği [[olacak]].' },
          { en: 'I\'m sure you[[\'ll pass]] the exam easily.', tr: 'Eminim sınavı kolayca [[geçeceksin]].' },
          { en: 'I think robots [[will do]] more housework in the future.', tr: 'Bence gelecekte robotlar daha fazla ev işi [[yapacak]].' },
        ],
        not: 'Şimdiki kanıttan geleceği okuyorsan [[going to]]; aklındaki tahmini söylüyorsan [[will]].',
      },
      {
        baslik: 'Söz, teklif ve günlük diyalog kalıpları',
        metin: 'Plan ve tahmin dışında [[will]] yapısının tek başına üstlendiği çok net iletişim görevleri vardır. Birine [[söz verirken]], bir iş için gönüllü olup [[yardım teklif ederken]] ya da bir şeyi yapmayı [[reddederken]] ([[won\'t]]) [[be going to]] yerine [[will]] kullanılır.\n\nÖrneğin arkadaşın masaları taşımakta zorlanıyorsa [[I\'m going to help you]] demek doğal değildir; çünkü bu önceden yapılmış bir plan değil, o anlık bir tekliftir ve [[I\'ll help you]] denir. Aynı şekilde "Merak etme, kimseye söylemem" gibi sözlerde de her zaman [[I won\'t tell anyone]] kalıbı tercih edilir.',
        ornekler: [
          { en: 'Don\'t worry about the dishes, I[[\'ll wash]] them.', tr: 'Bulaşıkları dert etme, ben [[yıkarım]].' },
          { en: 'I[[\'ll call]] you as soon as I land, I promise.', tr: 'İner inmez seni [[arayacağım]], söz veriyorum.' },
          { en: 'The car [[won\'t start]] this morning.', tr: 'Araba bu sabah bir türlü [[çalışmıyor]].' },
          { en: '[[Will]] you [[open]] the window? It\'s really warm in here.', tr: 'Pencereyi [[açar mısın]]? Burası çok sıcak.' },
        ],
        not: 'Anlık teklif ve sözlerde [[be going to]] kullanma; her zaman [[I\'ll...]] veya [[I won\'t...]] seç.',
      },
      {
        baslik: 'Sık yapılan hatalar ve ince noktalar',
        metin: 'En sık yapılan hata, önceden yapılmış bir planı anlatırken [[will]] kullanmaktır. "Gelecek yaz İspanya\'ya gideceğiz, biletleri aldık" derken [[We will go]] yerine [[We\'re going to go]] (hatta kesin randevu/bilet vurgusuyla [[We\'re going]]) çok daha doğrudur. Tam tersi olarak, anlık bir teklifte [[I\'m going to carry your bag]] demek de yapay durur.\n\nİnce bir nokta olarak, bazen iki yapı arasındaki fark çok küçülür. Özellikle hava durumu bültenlerinde ya da genel gelecek tahminlerinde hem [[It will be cold tomorrow]] hem de [[It\'s going to be cold tomorrow]] kabul görür. Ayrıca saati ve yeri kesinleşmiş sosyal buluşmalarda [[present continuous]] ([[I\'m meeting Ali at 7]]) kullanımı da İngilizcede çok yaygındır.',
        ornekler: [
          { en: 'We\'ve bought the tickets. We[[\'re going to visit]] Rome. (We\'ll visit yerine)', tr: 'Biletleri aldık. Roma\'yı [[ziyaret edeceğiz]].' },
          { en: 'Wait, you dropped your scarf. I[[\'ll pick]] it up. (going to yerine)', tr: 'Dur, atkını düşürdün. Ben [[alayım]].' },
          { en: 'According to the forecast, it [[will]] / [[\'s going to]] rain tomorrow.', tr: 'Hava tahminine göre yarın yağmur [[yağacak]].' },
          { en: 'I[[\'m meeting]] Deniz at the cafe at five.', tr: 'Saat beşte kafede Deniz\'le [[buluşuyorum]].' },
        ],
        not: 'Bağlam verilmemiş tek cümlelerde önce [[karar anını]] ve [[kanıt olup olmadığını]] kontrol et.',
      },
      {
        baslik: 'Kısa özet',
        metin: '[[Will]] ve [[be going to]] arasındaki seçim dört kutuda özetlenir. [[Be going to]]: önceden verilmiş planlar ve şu an görülen somut kanıtlara dayanan tahminler içindir. [[Will]]: konuşma anında verilen anlık kararlar, kişisel görüşe dayalı tahminler, sözler ve yardım teklifleri içindir.\n\nTürkçede ikisini de [[-ecek / -acak]] ile çevirdiğimiz için çeviriye değil, cümlenin arkasındaki duruma bakmak en sağlıklı yöntemdir. Diyaloglarda biri yeni bir bilgi verdiğinde verdiğin tepki neredeyse her zaman [[will]], kendi hazırladığın niyeti anlatırken seçeceğin yapı ise [[be going to]] olacaktır.',
        ornekler: [
          { en: 'I\'ve decided: I[[\'m going to quit]] smoking.', tr: 'Karar verdim: sigarayı [[bırakacağım]].' },
          { en: 'Oh, you need a pen? I[[\'ll lend]] you mine.', tr: 'Ah, kaleme mi ihtiyacın var? Benimkini [[vereyim]].' },
          { en: 'Watch out! That box [[is going to fall]].', tr: 'Dikkat! O kutu [[düşecek]].' },
          { en: 'I hope everything [[will go]] well.', tr: 'Umarım her şey yolunda [[gider]].' },
        ],
        not: 'Hızlı kontrol: [[Plan + Kanıt = be going to]] | [[Anlık karar + Görüş + Söz + Teklif = will]].',
      },
    ],
  },
  'future_cont': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Gelecekte o an sürüyor olacak: temel mantık',
        metin: 'Türkçede gelecekteki belirli bir saatte tam ortasında olacağımız bir işi anlatırken [[-yor olacağım]] kalıbını kullanırız: "Yarın bu saatte uçakta uçuyor olacağım" ya da "Saat dokuzda ders çalışıyor olacağım." Bu ifade, eylemin o andan önce başlayıp o anda hâlâ devam ediyor olacağını gösterir.\n\nİngilizcede bunun birebir karşılığı [[future continuous]] ([[will be + V-ing]]) yapısıdır. [[Future simple]] ile arasındaki fark çok nettir: [[At 8 pm I\'ll have dinner]] cümlesi yemeğe saat sekizde başlayacağını anlatırken, [[At 8 pm I\'ll be having dinner]] saat sekizde masada çoktan yemek yiyor olacağını söyler.',
        ornekler: [
          { en: 'This time tomorrow, I[[\'ll be flying]] to London.', tr: 'Yarın bu saatte Londra\'ya [[uçuyor olacağım]].' },
          { en: 'Don\'t call me at nine; I[[\'ll be studying]].', tr: 'Saat dokuzda beni arama; [[ders çalışıyor olacağım]].' },
          { en: 'At midday, they[[\'ll be sitting]] in the meeting room.', tr: 'Öğlen saatinde toplantı odasında [[oturuyor olacaklar]].' },
          { en: 'Next week at this time, we[[\'ll be swimming]] in the Aegean.', tr: 'Gelecek hafta bu saatte Ege\'de [[yüzüyor olacağız]].' },
        ],
        not: '[[will be + V-ing]], gelecekteki belirli bir anda [[devam etmekte olan]] eylemi fotoğraflar.',
      },
      {
        baslik: 'Yapı nasıl kurulur?',
        metin: 'Future continuous kurulumunda özne değişikliği hiçbir şeyi etkilemez. Tüm öznelerde [[will be]] sabit kalır ve ardından ana fiilin [[-ing]] almış hâli gelir: [[I\'ll be working]], [[She\'ll be driving]], [[They\'ll be waiting]]. Konuşma dilinde [[will]] genellikle [[\'ll]] diye kısalır.\n\nOlumsuz cümlede [[won\'t be + V-ing]] kullanılır: [[I won\'t be working tomorrow morning]]. Soru sorarken yalnızca [[Will]] başa geçer, [[be]] ise özneden sonra kalır: [[Will you be working at 10?]]. Yazım kurallarını da unutma: sonu [[e]] ile biten fiillerde [[e]] düşer ([[write -> writing]]), kısa tek heceli bazı fiillerde son ünsüz çiftlenir ([[sit -> sitting]]).',
        ornekler: [
          { en: 'She[[\'ll be preparing]] her presentation all evening.', tr: 'Bütün akşam sunumunu [[hazırlıyor olacak]].' },
          { en: 'We [[won\'t be staying]] at the office after six.', tr: 'Saat altıdan sonra ofiste [[kalıyor olmayacağız]].' },
          { en: '[[Will]] you [[be waiting]] for me at the exit?', tr: 'Çıkışta beni [[bekliyor olacak mısın]]?' },
          { en: 'What [[will]] they [[be doing]] at this time next year?', tr: 'Gelecek yıl bu zamanlarda ne [[yapıyor olacaklar]]?' },
        ],
        not: 'Soruda [[Will be you]] değil, mutlaka [[Will + özne + be + V-ing]] sırasını kur.',
      },
      {
        baslik: 'Zaman ifadeleri ve diğer kullanım alanları',
        metin: 'Bu yapıyı en çok gelecekteki belirli bir noktayı gösteren ifadelerle görürüz: [[at 9 pm tonight]], [[this time tomorrow]], [[this time next week]], [[all day tomorrow]], [[in an hour]]. Ancak B2 seviyesinde [[future continuous]] yapısının iki önemli kullanımı daha vardır.\n\nBirincisi, doğal akış gereği ya da normal rutin içinde zaten gerçekleşecek gelecek olayları anlatmaktır: [[I\'ll be seeing Zeynep at the office tomorrow, so I can give her the notes]]. İkincisi ise birinin planını [[kibarca ve baskı kurmadan]] sormaktır. [[Will you use the car tonight?]] biraz doğrudan bir rica gibi duyulabilirken, [[Will you be using the car tonight?]] "Bu akşam arabayı kullanıyor olacak mısın?" diyerek çok daha nazik bir ton yaratır.',
        ornekler: [
          { en: 'I[[\'ll be passing]] the chemist\'s on my way home, so I can get your medicine.', tr: 'Eve dönerken eczanenin önünden [[geçiyor olacağım]], ilacını alabilirim.' },
          { en: '[[Will]] you [[be using]] your laptop this afternoon?', tr: 'Bu öğleden sonra dizüstü bilgisayarını [[kullanıyor olacak mısın]]?' },
          { en: 'The train [[will be arriving]] at platform four shortly.', tr: 'Tren kısa süre içinde dördüncü perona [[ulaşıyor olacak]].' },
          { en: '[[All afternoon tomorrow]], the technicians [[will be updating]] the server.', tr: '[[Yarın bütün öğleden sonra]] teknisyenler sunucuyu [[güncelliyor olacak]].' },
        ],
        not: 'Birinden bir şey istemeden önce planını yoklarken [[Will you be + V-ing?]] çok kibar bir açılıştır.',
      },
      {
        baslik: 'Sık yapılan hatalar ve ince noktalar',
        metin: 'En yaygın yapısal hata, [[be]] kelimesini unutarak [[I\'ll working]] yazmaktır; [[-ing]] ekli bir fiil tek başına [[will]] ile birleşemez, araya mutlaka [[be]] gerekir. İkinci önemli hata ise [[durum fiillerini]] (stative verbs) bu zamanla kullanmaktır. [[know, believe, own, need, understand, prefer]] gibi fiiller sürekli zaman almaz; [[By next month I\'ll be knowing the truth]] yanlıştır, doğrusu [[I\'ll know the truth]] olur.\n\nÜçüncü kritik kural zaman yan cümleleriyle ilgilidir. [[When, while, before, after, as soon as]] bağlaçlarından sonra gelen yan cümlede [[will]] kullanılmaz. Örneğin [[When I will be driving]] yerine [[While I\'m driving]] ya da [[When I arrive]] demelisin; [[future continuous]] ana cümlede yer alır.',
        ornekler: [
          { en: 'At ten o\'clock I[[\'ll be sleeping]]. (I\'ll sleeping değil)', tr: 'Saat onda [[uyuyor olacağım]].' },
          { en: 'Next week we[[\'ll know]] the final results. (will be knowing değil)', tr: 'Gelecek hafta kesin sonuçları [[öğreneceğiz]].' },
          { en: 'When you [[arrive]], I[[\'ll be cooking]] dinner. (when you will arrive değil)', tr: 'Sen [[vardığında]] ben akşam yemeğini [[pişiriyor olacağım]].' },
          { en: 'While you[[\'re sleeping]], the team [[will be working]] on the release.', tr: 'Sen [[uyurken]] ekip sürüm üzerinde [[çalışıyor olacak]].' },
        ],
        not: '[[When / while]] yan cümlesinde [[will]] kullanma; şimdiki veya geniş zaman kullan, [[will be -ing]] ana cümlede kalsın.',
      },
      {
        baslik: 'Kısa özet',
        metin: '[[Future continuous]] ([[will be + V-ing]]), gelecekte belirli bir anda devam etmekte olacak eylemleri, rutin akış içinde gerçekleşecek durumları ve birinin planına dair kibar soruları ifade eder. Bütün öznelerde aynı kurulur; olumsuzda [[won\'t be + V-ing]], soruda [[Will + özne + be + V-ing?]] şeklini alır.\n\n[[Future simple]] ile farkını unutmamak için "O saatte başlayacak mı, yoksa o saatte zaten sürüyor mu olacak?" diye sor. Ayrıca durum fiilleriyle [[-ing]] kullanmaktan ve [[when / while]] yan cümlelerine [[will]] koymaktan kaçındığında bu B2 yapısını ustalıkla kullanabilirsin.',
        ornekler: [
          { en: 'This time next month, I[[\'ll be living]] in a new flat.', tr: 'Gelecek ay bu zamanlarda yeni bir dairede [[yaşıyor olacağım]].' },
          { en: '[[Will]] you [[be going]] to the supermarket later?', tr: 'Daha sonra süpermarkete [[gidiyor olacak mısın]]?' },
          { en: 'I [[won\'t be checking]] my work emails during the holiday.', tr: 'Tatilde iş e-postalarımı [[kontrol ediyor olmayacağım]].' },
        ],
        not: 'Formül: [[Özne + will / won\'t + be + V-ing]] = Türkçede [[-yor olacağım]].',
      },
    ],
  },
  'future_perfect': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Gelecekte o ana kadar bitmiş olacak',
        metin: 'Türkçede gelecekteki bir zaman noktasına bakıp o ana gelindiğinde bir işin çoktan tamamlanmış olacağını anlatırken [[-miş olacağım]] kalıbını kullanırız: "Saat 6\'ya kadar raporu bitirmiş olacağım" ya da "Gelecek yıla kadar mezun olmuş olacak." Burada gelecekteki bir noktada durup geriye doğru bakıyoruz.\n\nİngilizcede bu bakış açısını [[future perfect]] ([[will have + V3]]) verir. Eylemin tam olarak ne zaman bittiği önemli değildir; önemli olan, belirtilen son sınırdan [[önce tamamlanmış]] olmasıdır. Özellikle teslim tarihleri, hedefler ve uzun vadeli planlar anlatılırken çok net ve profesyonel bir anlatım sağlar.',
        ornekler: [
          { en: 'By 6 pm, I[[\'ll have finished]] the report.', tr: 'Saat 6\'ya kadar raporu [[bitirmiş olacağım]].' },
          { en: 'By next summer, she [[will have graduated]] from university.', tr: 'Gelecek yaza kadar üniversiteden [[mezun olmuş olacak]].' },
          { en: 'We[[\'ll have saved]] enough money by December.', tr: 'Aralığa kadar yeterince para [[biriktirmiş olacağız]].' },
          { en: 'They [[will have built]] the new bridge by 2028.', tr: '2028\'e kadar yeni köprüyü [[inşa etmiş olacaklar]].' },
        ],
        not: 'Gelecekte bir son tarih koy ve geriye bak: o ana gelindiğinde iş bittiyse [[will have + V3]] kullan.',
      },
      {
        baslik: 'Yapı nasıl kurulur?',
        metin: 'Future perfect yapısı da tüm öznelerde aynı kalır. [[Özne + will have + V3]] sırasını izlersin. Burada çok önemli bir kural vardır: özne [[he, she, it]] olsa bile asla [[has]] kullanılmaz; [[will]] kelimesinden sonra her zaman yalın [[have]] gelir ([[She will have finished]]).\n\nKonuşmada ve günlük yazıda [[will]] genellikle [[\'ll]] diye kısalır: [[I\'ll have done]], [[He\'ll have left]]. Olumsuz cümlede [[won\'t have + V3]] kullanılır: [[They won\'t have arrived yet]]. Soru sorarken yalnızca [[Will]] en başa geçer, [[have + V3]] özneden sonra kalır: [[Will you have finished the book by Friday?]].',
        ornekler: [
          { en: 'He[[\'ll have read]] the entire book by tomorrow night.', tr: 'Yarın akşama kadar kitabın tamamını [[okumuş olacak]].' },
          { en: 'I [[won\'t have cleaned]] the whole house before the guests come.', tr: 'Misafirler gelmeden bütün evi [[temizlemiş olmayacağım]].' },
          { en: '[[Will]] you [[have sent]] the application by noon?', tr: 'Öğlene kadar başvuruyu [[göndermiş olacak mısın]]?' },
          { en: 'How many pages [[will]] she [[have written]] by the end of the week?', tr: 'Hafta sonuna kadar kaç sayfa [[yazmış olacak]]?' },
        ],
        not: '[[he / she / it]] ile bile [[will has]] olmaz; her zaman [[will have + V3]]!',
      },
      {
        baslik: 'Olmazsa olmaz zaman ifadeleri: by ve by the time',
        metin: 'Future perfect cümlelerinin neredeyse tamamında bir bitiş sınırı gösteren zaman ifadesi yer alır. En sık kullanılanı "en geç ...-e kadar" anlamına gelen [[by]] edatıdır: [[by Friday]], [[by 5 o\'clock]], [[by the end of the year]], [[by then]] (o zamana kadar).\n\nEğer bu sınır bir saat değil de başka bir eylemse [[by the time]] bağlacı kullanılır. Burada kritik bir dilbilgisi kuralı devreye girer: [[by the time]] bağlacından sonra gelecek zaman değil, [[geniş zaman (present simple)]] kullanılır: [[By the time you arrive, we\'ll have eaten]]. Ayrıca [[before]] ve [[in + süre]] (ör. [[in five years]]) ifadeleri de bu zamanla sıkça eşleşir.',
        ornekler: [
          { en: '[[By the time]] we [[get]] to the cinema, the film [[will have started]].', tr: 'Sinemaya [[vardığımızda]] film [[başlamış olacak]].' },
          { en: '[[By the end of this month]], I[[\'ll have worked]] here for three years.', tr: '[[Bu ayın sonunda]] burada üç yıldır [[çalışmış olacağım]].' },
          { en: '[[In two hours]], the plane [[will have landed]] in Rome.', tr: '[[İki saat içinde]] uçak Roma\'ya [[inmiş olacak]].' },
          { en: 'She [[will have left]] the office [[before]] five.', tr: 'Saat beşten [[önce]] ofisten [[ayrılmış olacak]].' },
        ],
        not: '[[By the time + geniş zaman]], [[will have + V3]] kalıbını bir bütün olarak ezberle.',
      },
      {
        baslik: 'Future continuous ile farkı',
        metin: 'B2 düzeyinde en çok karıştırılan ikili [[future continuous]] ([[will be + V-ing]]) ile [[future perfect]] ([[will have + V3]]) yapılarıdır. Aradaki farkı Türkçedeki iki ek hemen çözer: birincisi [[-yor olacağım]] (süreç), ikincisi [[-miş olacağım]] (tamamlanma) demektir.\n\nSaat 7\'yi referans noktası alalım. Eğer saat 7\'de hâlâ yemeğin başındaysan [[At 7 pm, I\'ll be cooking dinner]] dersin. Eğer saat 7\'ye gelindiğinde yemek çoktan masada hazırsa [[By 7 pm, I\'ll have cooked dinner]] dersin. Genellikle [[at + saat]] sürece ([[will be -ing]]), [[by + saat]] ise bitişe ([[will have + V3]]) işaret eder.',
        ornekler: [
          { en: '[[At]] 8 pm, I[[\'ll be writing]] the report. (süreç)', tr: 'Saat 8\'de raporu [[yazıyor olacağım]].' },
          { en: '[[By]] 8 pm, I[[\'ll have written]] the report. (tamamlanma)', tr: 'Saat 8\'e kadar raporu [[yazmış olacağım]].' },
          { en: 'This time next year, we[[\'ll be moving]] into our new house.', tr: 'Gelecek yıl bu zamanlarda yeni evimize [[taşınıyor olacağız]].' },
          { en: 'By next year, we[[\'ll have moved]] into our new house.', tr: 'Gelecek yıla kadar yeni evimize [[taşınmış olacağız]].' },
        ],
        not: '[[At + zaman]] -> çoğu zaman [[will be -ing]]; [[By + zaman]] -> çoğu zaman [[will have + V3]].',
      },
      {
        baslik: 'Sık yapılan hatalar ve ince noktalar',
        metin: 'İlk büyük hata, [[by]] yerine [[until]] kullanmaktır. Türkçede ikisi de "-e kadar" diye çevrilir ama İngilizcede fark büyüktür: [[until]] bir işin o ana kadar kesintisiz sürdüğünü anlatır ([[I\'ll work until 6]]), [[by]] ise o andan önce bitişi gösterir ([[I\'ll have finished by 6]]). Olumlu future perfect cümlelerinde [[until]] kullanılmaz.\n\nİkinci sık hata [[by the time]] sonrasında [[will]] koymaktır: [[By the time he will arrive]] yanlıştır, doğrusu [[By the time he arrives]] olur. Üçüncü hata ise [[will have]] sonrasında V2 kullanmak ya da [[he / she / it]] ile [[has]] yazmaktır. Düzensiz fiillerde mutlaka V3 seç: [[written, done, gone, taken]].',
        ornekler: [
          { en: 'I[[\'ll have finished]] [[by]] Friday. (until Friday değil)', tr: 'Cumaya [[kadar bitirmiş olacağım]].' },
          { en: 'By the time she [[calls]], we[[\'ll have left]]. (she will call değil)', tr: 'O [[aradığında]] biz [[çıkmış olacağız]].' },
          { en: 'He [[will have done]] his duty. (will has done / will have did değil)', tr: 'Görevini [[yapmış olacak]].' },
          { en: 'We [[won\'t have seen]] all the museums by Sunday.', tr: 'Pazara kadar bütün müzeleri [[görmüş olmayacağız]].' },
        ],
        not: 'Süreç sonuna kadar kesintisiz devam = [[until]]; o andan önce tamamlanma = [[by]].',
      },
      {
        baslik: 'Kısa özet',
        metin: '[[Future perfect]] ([[will have + V3]]), gelecekteki belirli bir noktaya kadar tamamlanmış olacak eylemleri anlatır ve Türkçedeki [[-miş olacağım]] karşılığıdır. Özne değişse de [[will have]] değişmez; olumsuzda [[won\'t have + V3]], soruda [[Will + özne + have + V3?]] kurulur.\n\nBu zamanın en güvenilir ipuçları [[by]], [[by the time + geniş zaman]] ve [[before]] ifadeleridir. Eylem o anda hâlâ sürüyorsa [[will be + V-ing]], çoktan bitmiş olacaksa [[will have + V3]] seçerek geleceğe dair zaman ilişkilerini kusursuz kurabilirsin.',
        ornekler: [
          { en: 'By midnight, the snow [[will have covered]] the streets.', tr: 'Gece yarısına kadar kar sokakları [[kaplamış olacak]].' },
          { en: '[[Will]] they [[have repaired]] the road by Monday?', tr: 'Pazartesiye kadar yolu [[onarmış olacaklar mı]]?' },
          { en: 'By the time you wake up, I[[\'ll have left]] for the airport.', tr: 'Sen uyandığında ben havalimanına doğru [[yola çıkmış olacağım]].' },
        ],
        not: 'Formül: [[By + zaman]] + [[özne + will have + V3]].',
      },
    ],
  },
  'can': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Can ve could ne işe yarar?',
        metin: 'Türkçede bir işi yapabildiğimizi ya da bir şeye iznimiz olduğunu anlatmak için fiilin sonuna [[-ebil- / -abil-]] eki ekleriz: "Yüzebilirim", "İçeri girebilir miyim?". İngilizcede fiilin sonuna böyle bir ek eklenmez. Bunun yerine fiilin önüne [[can]] kelimesini getiririz ve asıl fiil hiç değişmeden kalır.\n\n[[Could]] ise [[can]] kelimesinin iki özel görevi üstlenen kardeşidir: geçmişteki yeteneklerimizi anlatır ("Beş yaşındayken yüzebiliyordum") ve birinden [[kibarca bir şey isterken]] kullanılır ("Bana yardım edebilir misiniz?"). Günlük İngilizcede en çok kullanılan iki temel yardımcı fiildir.',
        ornekler: [
          { en: 'I [[can swim]] very well.', tr: 'Çok iyi [[yüzebilirim]].' },
          { en: 'She [[can speak]] English and Turkish.', tr: 'İngilizce ve Türkçe [[konuşabilir]].' },
          { en: 'When I was six, I [[could ride]] a bike.', tr: 'Altı yaşındayken bisiklete [[binebiliyordum]].' },
          { en: '[[Could]] you [[help]] me, please?', tr: 'Bana [[yardım edebilir misiniz]], lütfen?' },
        ],
        not: '[[can]] ve [[could]] fiilin önüne gelir ve Türkçedeki [[-ebil-]] anlamını tek başına taşır.',
      },
      {
        baslik: 'Olumlu, olumsuz ve soru nasıl kurulur?',
        metin: 'Bu iki kelimenin en güzel özelliği, hiçbir öznede değişmemesidir. [[I, you, he, she, it, we, they]] ile her zaman [[can]] veya [[could]] yazılır. Arkasından gelen fiil de daima [[eksiz (yalın)]] olur.\n\nOlumsuz yapmak için [[can]] kelimesinin sonuna [[not]] eklenir ve bitişik olarak [[cannot]] ya da günlük dilde çok daha yaygın olan [[can\'t]] yazılır. [[Could]] kelimesinin olumsuzu ise [[could not]] veya [[couldn\'t]] olur. Soru sorarken [[Can]] ya da [[Could]] doğrudan cümlenin başına geçer; [[do / does / did]] kesinlikle kullanılmaz. Kısa cevaplar [[Yes, I can]] / [[No, I can\'t]] ve [[Yes, I could]] / [[No, I couldn\'t]] biçimindedir.',
        ornekler: [
          { en: 'My brother [[can play]] the guitar.', tr: 'Erkek kardeşim gitar [[çalabilir]].' },
          { en: 'I [[can\'t drive]] a car yet.', tr: 'Henüz araba [[süremiyorum]].' },
          { en: '[[Can]] you [[cook]] pasta? — Yes, I [[can]].', tr: 'Makarna [[pişirebilir misin]]? — Evet, [[pişirebilirim]].' },
          { en: 'I [[couldn\'t sleep]] last night.', tr: 'Dün gece [[uyuyamadım]].' },
        ],
        not: 'Soru ve olumsuzda [[do / does]] yok! [[Can]] ve [[could]] kendi işini kendisi görür.',
      },
      {
        baslik: 'Yetenek, izin, geçmiş ve kibar rica',
        metin: '[[Can]] iki temel alanda kullanılır: birincisi [[şimdiki yetenek]] ([[I can run fast]]), ikincisi ise [[izin istemek veya izin vermektir]] ([[Can I sit here?]], [[You can use my pen]]). Arkadaşlarınla veya ailenle konuşurken [[Can you...?]] ile rica etmek de oldukça doğaldır.\n\n[[Could]] ise önce [[geçmişteki genel yetenekleri]] anlatır: [[My grandmother could bake amazing cakes]]. İkinci olarak, tanımadığın kişilerle, öğretmenlerle ya da mağaza çalışanlarıyla konuşurken [[kibar rica]] kurmak için kullanılır: [[Could you open the door, please?]]. Burada çok önemli bir nokta vardır: [[kibar ricadaki could geçmiş zaman değildir]], şu an için kibarca isteme yoludur.',
        ornekler: [
          { en: '[[Can]] I [[open]] the window? It\'s hot here.', tr: 'Pencereyi [[açabilir miyim]]? Burası sıcak.' },
          { en: 'You [[can park]] your car in front of the house.', tr: 'Arabanı evin önüne [[park edebilirsin]].' },
          { en: '[[Could]] I [[have]] a glass of water, please?', tr: 'Bir bardak su [[alabilir miyim]], lütfen?' },
          { en: 'When he was young, he [[could run]] ten kilometres.', tr: 'Gençken on kilometre [[koşabiliyordu]].' },
        ],
        not: 'Kibar rica olan [[Could you...?]] cümlesinde geçmiş zaman anlamı yoktur; sadece [[Can you...?]] ifadesinden daha kibardır.',
      },
      {
        baslik: 'Sık yapılan hatalar ve ince noktalar',
        metin: 'A1 düzeyinde en sık karşılaşılan hata, [[can]] ya da [[could]] sonrasına [[to]] eklemektir: [[I can to swim]] yanlıştır, doğrusu [[I can swim]] olur. İkinci yaygın hata, [[he / she / it]] öznelerinde [[can]] kelimesine veya ana fiile [[-s]] koymaktır; [[He cans swim]] ve [[He can swims]] ikisi de yanlıştır, doğrusu [[He can swim]] şeklindedir.\n\nÜçüncü sık hata, soru ve olumsuzda [[do / does]] kullanmaktır: [[Do you can swim?]] yerine [[Can you swim?]], [[I don\'t can come]] yerine [[I can\'t come]] denir. Ayrıca [[cannot]] yazarken iki kelimeyi ayırma; ya bitişik [[cannot]] ya da kısaca [[can\'t]] yaz.',
        ornekler: [
          { en: 'She [[can dance]] very well. (can dances / can to dance değil)', tr: 'Çok iyi [[dans edebilir]].' },
          { en: '[[Can]] they [[speak]] German? (Do they can değil)', tr: 'Almanca [[konuşabiliyorlar mı]]?' },
          { en: 'I [[cannot]] / [[can\'t]] find my keys. (don\'t can değil)', tr: 'Anahtarlarımı [[bulamıyorum]].' },
          { en: '[[Could]] you [[repeat]] that, please? (Could you to repeat değil)', tr: 'Bunu [[tekrar edebilir misiniz]], lütfen?' },
        ],
        not: 'Üç yasağı unutma: [[can]] sonrasında [[to]] yok, [[-s]] yok, [[do / does]] yok.',
      },
      {
        baslik: 'Kısa özet',
        metin: '[[Can]] şimdiki yetenek ve izin için, [[could]] ise geçmiş yetenek ve kibar rica için kullanılır. Her iki kelime de bütün öznelerde aynı kalır ve arkasından her zaman eksiz fiil gelir. Olumsuzda [[can\'t]] ve [[couldn\'t]], soruda ise başa geçen [[Can]] ve [[Could]] yeterlidir.\n\nGünlük hayatta yeni bir ortama girdiğinde [[Could you...?]] veya [[Could I...?]] ile kibar sorular kurmak seni her zaman daha nazik ve anlaşılır kılar. Kendi yapabildiğin ve çocukken yapabildiğin üçer beceriyi yazarak bu yapıyı kolayca pekiştirebilirsin.',
        ornekler: [
          { en: 'I [[can read]] simple English stories now.', tr: 'Artık basit İngilizce hikâyeler [[okuyabiliyorum]].' },
          { en: 'She [[couldn\'t come]] to the party yesterday.', tr: 'Dün partiye [[gelemedi]].' },
          { en: '[[Could]] you [[tell]] me the way to the station?', tr: 'Bana istasyona giden yolu [[söyleyebilir misiniz]]?' },
        ],
        not: 'Özet: [[can]] = şimdiki yetenek/izin | [[could]] = geçmiş yetenek veya kibar rica.',
      },
    ],
  },
  'would_like': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Neden I want yerine I\'d like deriz?',
        metin: 'Türkçede bir kafede ya da restoranda "Bir kahve istiyorum" demek yerine çoğu zaman daha nazikçe "Bir kahve isterim" ya da "Bir kahve alabilir miyim" deriz. İngilizcede de [[I want a coffee]] cümlesi dilbilgisi açısından doğru olsa bile garsonlara, mağaza çalışanlarına veya yeni tanıştığın insanlara karşı biraz sert ve buyurgan durabilir.\n\nİşte bu yüzden İngilizcede kibarca bir şey isterken [[would like]] kalıbını kullanırız. Konuşmada neredeyse her zaman [[\'d like]] diye kısalır: [[I\'d like a coffee, please]]. Bu ifade günlük İngilizcede kibarlığın en temel anahtarlarından biridir ve hem sipariş verirken hem de hayallerini anlatırken çok işe yarar.',
        ornekler: [
          { en: 'I[[\'d like]] a coffee, please.', tr: 'Bir kahve [[isterim]], lütfen.' },
          { en: 'We[[\'d like]] a table for two, please.', tr: 'İki kişilik bir masa [[isteriz]], lütfen.' },
          { en: 'She[[\'d like]] to visit Japan one day.', tr: 'Bir gün Japonya\'yı ziyaret etmek [[istiyor]].' },
          { en: 'I[[\'d like]] some water, please.', tr: 'Biraz su [[rica ediyorum]], lütfen.' },
        ],
        not: 'Kafede, restoranda ve mağazada [[I want]] yerine [[I\'d like..., please]] kullan.',
      },
      {
        baslik: 'İsimle ve fiille kurulum',
        metin: '[[Would like]] bütün öznelerde aynı kalır: [[I\'d like]], [[you\'d like]], [[he\'d like]], [[she\'d like]], [[we\'d like]], [[they\'d like]]. Hiçbir öznede [[-s]] eki almaz. Bu kalıptan sonra iki farklı türde kelime gelebilir ve ikisinin kuralı çok basittir.\n\nEğer arkasından bir [[isim]] (nesne, yiyecek, içecek) geliyorsa doğrudan yazılır: [[I\'d like a sandwich]]. Eğer arkasından bir [[fiil]] (yapmak istediğin bir iş) geliyorsa araya mutlaka [[to]] girer ve fiil eksiz kalır: [[I\'d like to eat a sandwich]]. Olumsuz cümle [[wouldn\'t like]] ile kurulur, soru sorarken ise [[Would]] cümlenin başına geçer.',
        ornekler: [
          { en: 'I[[\'d like]] a cup of tea. (isim)', tr: 'Bir fincan çay [[isterim]].' },
          { en: 'I[[\'d like to drink]] a cup of tea. (to + fiil)', tr: 'Bir fincan çay [[içmek isterim]].' },
          { en: 'He[[\'d like to buy]] a blue shirt.', tr: 'Mavi bir gömlek [[almak istiyor]].' },
          { en: 'I [[wouldn\'t like to live]] in a very crowded city.', tr: 'Çok kalabalık bir şehirde [[yaşamak istemem]].' },
        ],
        not: 'İki kalıbı ayır: [[would like + isim]] ama [[would like + to + yalın fiil]].',
      },
      {
        baslik: 'İkram, davet ve kibar cevap kalıpları',
        metin: 'Birine bir şey ikram ederken ya da onu bir yere davet ederken [[Would you like...?]] sorusu kullanılır. Türkçedeki "Biraz kek ister misin?" veya "Bizimle gelmek ister misin?" sorularının en nazik İngilizce karşılığıdır. İkram ettiğin şey bir isimse [[Would you like some cake?]], bir eylemse [[Would you like to sit down?]] diye sorarsın.\n\nBu sorulara cevap vermek de çok kolaydır. Bir ikramı kabul ederken [[Yes, please]], kibarca reddederken [[No, thank you]] demek yeterlidir. Bir daveti kabul ederken [[Yes, I\'d love to!]] (Evet, çok isterim!) ifadesi çok sıcak ve doğal duyulur. Kibarca reddetmek içinse [[I\'d love to, but I\'m busy]] diyebilirsin.',
        ornekler: [
          { en: '[[Would you like]] some milk in your coffee? — [[Yes, please]].', tr: 'Kahvene biraz süt [[ister misin]]? — [[Evet, lütfen]].' },
          { en: '[[Would you like]] a biscuit? — [[No, thank you]].', tr: 'Bisküvi [[ister misin]]? — [[Hayır, teşekkürler]].' },
          { en: '[[Would you like to come]] to the cinema with us? — [[Yes, I\'d love to]]!', tr: 'Bizimle sinemaya [[gelmek ister misin]]? — [[Evet, çok isterim]]!' },
          { en: 'What [[would you like to order]]?', tr: 'Ne [[sipariş etmek istersin]]?' },
        ],
        not: 'İkram sorularında [[some]] kullanımı çok doğaldır: [[Would you like some tea?]].',
      },
      {
        baslik: 'Sık yapılan hatalar: like ve would like farkı',
        metin: 'Öğrencilerin en çok karıştırdığı nokta [[like]] ile [[would like]] arasındaki anlam farkıdır. [[I like coffee]] "Kahveyi severim" demektir ve genel bir zevki anlatır. [[I\'d like a coffee]] ise "Şu an bir kahve isterim" demektir ve anlık kibar bir istektir. Bu yüzden [[Would you like some tea?]] sorusuna [[Yes, I like]] diye cevap vermek yanlıştır.\n\nİkinci yaygın hata, fiilden önce [[to]] kelimesini unutmak ya da fiile [[-ing]] eklemektir: [[I\'d like go]] ve [[I\'d like going]] yanlıştır; doğrusu [[I\'d like to go]] olur. Üçüncü hata ise soru kurarken [[do]] kullanmaktır: [[Do you would like...?]] yanlıştır, doğrusu [[Would you like...?]] şeklindedir.',
        ornekler: [
          { en: 'I [[like]] chocolate. (genel sevgi)', tr: 'Çikolatayı [[severim]].' },
          { en: 'I[[\'d like]] some chocolate, please. (şimdiki istek)', tr: 'Biraz çikolata [[isterim]], lütfen.' },
          { en: 'She[[\'d like to learn]] French. (\'d like learning / \'d like learn değil)', tr: 'Fransızca [[öğrenmek istiyor]].' },
          { en: '[[Would you like]] a glass of juice? (Do you would like değil)', tr: 'Bir bardak meyve suyu [[ister misiniz]]?' },
        ],
        not: '[[like]] = genel olarak sevmek; [[would like]] = kibarca istemek. Bu ikisini hiç karıştırma.',
      },
      {
        baslik: 'Kısa özet',
        metin: '[[Would like]] (kısaca [[\'d like]]), kibarca bir şey istemenin, ikramda bulunmanın ve davet etmenin en temel yoludur. Bütün öznelerde aynı kalır. Arkasından isim doğrudan gelir ([[I\'d like an apple]]), fiil gelirse mutlaka [[to + yalın fiil]] kullanılır ([[I\'d like to sit here]]).\n\nSoru sorarken [[Would you like...?]] kullanılır; cevaplarda [[Yes, please]], [[No, thank you]] veya [[Yes, I\'d love to]] en doğal ifadelerdir. [[like]] ile [[would like]] farkını aklında tuttuğunda günlük diyaloglarda çok daha kibar ve doğru konuşursun.',
        ornekler: [
          { en: 'I[[\'d like]] two tickets for the museum, please.', tr: 'Müze için iki bilet [[isterim]], lütfen.' },
          { en: 'We[[\'d like to check in]], please.', tr: 'Otele [[giriş yapmak isteriz]], lütfen.' },
          { en: '[[Would you like to join]] us for lunch?', tr: 'Öğle yemeğinde bize [[katılmak ister misin]]?' },
        ],
        not: 'Formül: [[Özne + \'d like + isim]] veya [[Özne + \'d like + to + yalın fiil]].',
      },
    ],
  },
  'must_have_to': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Zorunluluk anlatmanın iki yolu: must ve have to',
        metin: 'Türkçede bir işin gerekli ya da zorunlu olduğunu söylerken fiile [[-meli / -malı]] ekleriz ya da [[zorunda]] kelimesini kullanırız: "Çok çalışmalıyım", "Üniforma giymek zorundayız." İngilizcede de olumlu cümlede zorunluluk bildirmenin iki ana yolu vardır: [[must]] ve [[have to]].\n\nOlumlu cümlelerde bu iki yapı birbirine oldukça yakındır ve çoğu durumda aynı zorunluluğu anlatır. Ancak hem kurulum biçimleri hem de özellikle [[olumsuz cümledeki anlamları]] tamamen farklıdır. Bu yüzden ikisini birlikte ve karşılaştırarak öğrenmek A2 düzeyinde büyük bir adım kazandırır.',
        ornekler: [
          { en: 'I [[must study]] for tomorrow\'s exam.', tr: 'Yarınki sınav için [[çalışmalıyım]].' },
          { en: 'We [[have to wear]] a uniform at this school.', tr: 'Bu okulda üniforma giymek [[zorundayız]].' },
          { en: 'You [[mustn\'t smoke]] inside the building.', tr: 'Binanın içinde sigara [[içmemelisin]] (yasak).' },
          { en: 'You [[don\'t have to come]] if you are tired.', tr: 'Yorgunsan gelmek [[zorunda değilsin]].' },
        ],
        not: 'Olumlu cümlede [[must]] ve [[have to]] yakındır; asıl büyük ayrım [[olumsuzda]] ortaya çıkar.',
      },
      {
        baslik: 'Kurulum: değişmeyen must ve çekimlenen have to',
        metin: '[[Must]] bir yardımcı fiildir (modal verb); bu yüzden bütün öznelerde aynı kalır ve arkasından [[yalın fiil]] gelir: [[I must go]], [[She must finish]]. Olumsuzu [[must not]] ya da kısaca [[mustn\'t]] olur. [[Must]] ile soru sormak mümkündür ([[Must I go?]]) ama günlük İngilizcede zorunluluk sorarken [[Do I have to...?]] çok daha yaygındır.\n\n[[Have to]] ise normal bir fiil gibi davranır ve özneye göre değişir: [[I / you / we / they have to]], ancak [[he / she / it has to]] olur. Olumsuz ve soruda [[do / does]] yardımı gerekir: [[don\'t have to]], [[doesn\'t have to]], [[Do you have to...?]], [[Does she have to...?]]. Arkasından yine eksiz fiil gelir.',
        ornekler: [
          { en: 'She [[has to wake]] up at six every weekday.', tr: 'Hafta içi her gün altıda kalkmak [[zorunda]].' },
          { en: 'He [[doesn\'t have to work]] on Sundays.', tr: 'Pazar günleri çalışmak [[zorunda değil]].' },
          { en: '[[Do]] we [[have to bring]] our passports?', tr: 'Pasaportlarımızı getirmek [[zorunda mıyız]]?' },
          { en: 'Everyone [[must show]] an ID card at the gate.', tr: 'Herkes kapıda kimlik [[göstermelidir]].' },
        ],
        not: '[[he / she / it]] ile [[has to]] ve [[doesn\'t have to]] kullanmayı unutma; [[must]] ise hiç değişmez.',
      },
      {
        baslik: 'Olumlu cümlede ince anlam farkı',
        metin: 'Olumlu cümlelerde [[must]] ile [[have to]] arasında faydalı bir anlam farkı vardır. [[Must]] genellikle konuşmacının [[kendi kendine koyduğu iç zorunluluğu]] ("Annemi mutlaka aramalıyım") ya da yazılı, güçlü resmî kuralları ("Yolcular emniyet kemeri takmalıdır") anlatırken öne çıkar.\n\n[[Have to]] ise çoğu zaman [[dışarıdan gelen bir kural, yasa, iş düzeni ya da durum gereği]] ortaya çıkan zorunluluklarda kullanılır: "İş yerinde baret takmak zorundayız", "Otobüsü kaçırdım, yürümek zorundayım." Günlük konuşmada bu ayrım bazen yumuşasa da, dış kurallarda [[have to]] seçmek neredeyse her zaman en doğal sonucu verir.',
        ornekler: [
          { en: 'I [[must remember]] to buy Mum a birthday gift. (kişisel his)', tr: 'Anneme doğum günü hediyesi almayı [[unutmamalıyım]].' },
          { en: 'Drivers [[have to stop]] at a red light. (dış kural)', tr: 'Sürücüler kırmızı ışıkta durmak [[zorundadır]].' },
          { en: 'Passengers [[must fasten]] their seatbelts. (yazılı kural)', tr: 'Yolcular emniyet kemerlerini [[bağlamalıdır]].' },
          { en: 'My sister [[has to wear]] glasses when she reads. (durum gereği)', tr: 'Kız kardeşim okurken gözlük takmak [[zorunda]].' },
        ],
        not: 'İçten gelen güçlü gereklilik = [[must]]; dışarıdan gelen kural veya mecburiyet = [[have to]].',
      },
      {
        baslik: 'Olumsuzda büyük fark: yasak mı, gerek yok mu?',
        metin: 'Bu dersin en önemli kuralı buradadır: [[mustn\'t]] ile [[don\'t have to]] kesinlikle aynı şey değildir ve birbirinin yerine kullanılamaz. [[Mustn\'t]] [[kesin yasak]] bildirir: "Yapmamalısın, yasak, izin yok!" demektir. Örneğin bir müzede fotoğraf çekmek yasaksa [[You mustn\'t take photos here]] denir.\n\n[[Don\'t have to]] (ve [[doesn\'t have to]]) ise [[zorunluluk olmadığını, gerek olmadığını]] anlatır: "Yapmak zorunda değilsin ama istersen yapabilirsin." Giriş ücretsizse [[You don\'t have to pay]] dersin. Eğer yanlışlıkla [[You mustn\'t pay]] dersen "Ödeme yapman yasak!" gibi bambaşka bir anlam çıkar.',
        ornekler: [
          { en: 'You [[mustn\'t touch]] the paintings in the museum.', tr: 'Müzedeki tablolara [[dokunmamalısın]] (yasak).' },
          { en: 'You [[don\'t have to finish]] this today; tomorrow is fine.', tr: 'Bunu bugün bitirmek [[zorunda değilsin]]; yarın da olur.' },
          { en: 'Students [[mustn\'t use]] phones during the exam.', tr: 'Öğrenciler sınav sırasında telefon [[kullanmamalıdır]] (yasak).' },
          { en: 'It\'s a casual party, so you [[don\'t have to wear]] a suit.', tr: 'Rahat bir parti, bu yüzden takım elbise giymek [[zorunda değilsin]].' },
        ],
        not: '[[mustn\'t]] = YASAK! | [[don\'t have to]] = GEREK YOK (seçim senin).',
      },
      {
        baslik: 'Sık yapılan hatalar, geçmiş ve gelecek zaman',
        metin: 'İlk büyük hata, [[must]] sonrasında [[to]] eklemektir: [[I must to go]] yanlıştır, doğrusu [[I must go]] olur. İkinci yaygın hata, [[have to]] olumsuzunda [[I haven\'t to go]] yazmaktır; zorunluluk anlamında [[I don\'t have to go]] (veya [[I do not have to go]]) kullanılır. Üçüncü ve en tehlikeli hata ise "gerek yok" demek isterken [[mustn\'t]] seçmektir.\n\nAyrıca önemli bir zaman kuralı vardır: [[must]] kelimesinin geçmiş ya da gelecek zaman biçimi yoktur. Dün bir şey yapmak zorunda kaldığını söylemek için [[had to]] (olumsuzu [[didn\'t have to]]), gelecekte zorunda kalacağını söylemek içinse [[will have to]] kullanılır.',
        ornekler: [
          { en: 'I [[must leave]] now. (must to leave değil)', tr: 'Şimdi [[ayrılmalıyım]].' },
          { en: 'Yesterday I [[had to work]] late. (musted değil)', tr: 'Dün geç saatlere kadar çalışmak [[zorunda kaldım]].' },
          { en: 'We [[didn\'t have to wait]] long at the airport.', tr: 'Havalimanında uzun süre beklemek [[zorunda kalmadık]].' },
          { en: 'Tomorrow she [[will have to take]] the early bus.', tr: 'Yarın erken otobüse binmek [[zorunda kalacak]].' },
        ],
        not: 'Geçmiş zorunluluk için [[had to]], gelecek zorunluluk için [[will have to]] kullan.',
      },
      {
        baslik: 'Kısa özet',
        metin: 'Olumlu cümlede [[must]] ve [[have to]] ikisi de zorunluluk anlatır: [[must]] daha çok kişisel ya da güçlü yazılı kurallarda, [[have to]] ise dış kurallarda öne çıkar. [[Must]] hiç değişmez; [[have to]] ise [[he / she / it]] ile [[has to]] olur ve soruda/olumsuzda [[do / does]] alır.\n\nOlumsuzda anlam tamamen ayrılır: [[mustn\'t]] yasak bildirir, [[don\'t / doesn\'t have to]] ise "gerek yok, zorunda değilsin" demektir. Geçmişte [[had to]], gelecekte [[will have to]] kullanarak bütün zamanlarda zorunluluğu doğru biçimde anlatabilirsin.',
        ornekler: [
          { en: 'You [[mustn\'t drive]] too fast near a school.', tr: 'Okul yakınında çok hızlı [[sürmemelisin]].' },
          { en: 'You [[don\'t have to buy]] a ticket; the concert is free.', tr: 'Bilet almak [[zorunda değilsin]]; konser ücretsiz.' },
          { en: '[[Does]] he [[have to wear]] a tie at work?', tr: 'İşte kravat takmak [[zorunda mı]]?' },
        ],
        not: 'Tek bakışta: [[must / have to]] = zorunlu | [[mustn\'t]] = yasak | [[don\'t have to]] = gerek yok.',
      },
    ],
  },
  'should': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Neden "should" kullanırız?',
        metin: 'Türkçede birine dostça öneri verirken "Doktora gitmelisin", "Biraz dinlensen iyi olur" ya da "Bu filmi izlemelisin" gibi ifadeler kullanırız. İngilizcede bu tavsiye ve öneri anlamını [[should]] kelimesi verir. [[should]] karşı tarafa baskı yapmaz; bir kural ya da sert bir zorunluluk değil, sadece iyi bir fikir, doğru bir seçenek ya da kişisel bir öneri bildirir.\n\nTürkçe konuşanlar bazen "-meli / -malı" ekini gördüğünde hemen [[must]] kullanma eğilimi gösterir. Oysa [[must]] çok güçlü bir zorunluluk, [[have to]] ise dışarıdan gelen bir kural anlatır. Bir arkadaşına "Daha çok su içmelisin" derken emir vermediğin, sadece onun iyiliğini düşündüğün için [[should]] en doğal ve doğru seçimdir.',
        ornekler: [
          { en: 'You [[should]] see a doctor.', tr: 'Bir doktora [[görünmelisin]].' },
          { en: 'We [[should]] leave early to avoid traffic.', tr: 'Trafiğe kalmamak için erken [[çıkmalıyız]].' },
          { en: 'You [[should]] try this soup; it\'s delicious.', tr: 'Bu çorbayı [[denemelisin]], çok lezzetli.' },
          { en: 'He [[should]] get more sleep before the exam.', tr: 'Sınavdan önce daha çok [[uyusa iyi olur]].' },
        ],
        not: '[[should]] zorunluluk değil, iyi bir fikir ve tavsiye anlatır.',
      },
      {
        baslik: 'Olumlu, olumsuz ve soru yapısı',
        metin: '[[should]] yapısı İngilizcedeki en düzenli kalıplardan biridir çünkü cümlenin öznesi kim olursa olsun hiçbir değişiklik göstermez. [[I]], [[you]], [[he]], [[she]], [[it]], [[we]] ve [[they]] öznelerinin hepsiyle aynı biçimde kullanılır; fiilin sonuna [[-s]] ya da başka bir ek gelmez. [[should]] kelimesinden hemen sonra ana fiil her zaman [[yalın]] (ek almamış) hâlde yazılır.\n\nOlumsuz cümle kurarken [[should not]] veya günlük konuşmada çok daha yaygın olan [[shouldn\'t]] kullanılır. Bu yapı "yapmamalısın, yapmasan iyi olur" anlamı taşır. Karşındaki kişiden fikir ya da tavsiye isterken ise [[Should]] cümlenin başına alınır ve [[do / does]] gibi ek bir yardımcı fiil asla kullanılmaz.',
        ornekler: [
          { en: 'She [[should drink]] more water every day.', tr: 'Her gün daha fazla su [[içmeli]].' },
          { en: 'You [[shouldn\'t eat]] so much sugar at night.', tr: 'Gece bu kadar çok şeker [[yememelisin]].' },
          { en: '[[Should]] I [[call]] him now or wait until tomorrow?', tr: 'Onu şimdi [[mi aramalıyım]] yoksa yarına kadar beklemeli miyim?' },
          { en: 'What [[should]] we [[buy]] for her birthday?', tr: 'Doğum günü için ona ne [[almalıyız]]?' },
        ],
        not: 'Formül her öznede aynıdır: [[özne + should / shouldn\'t + yalın fiil]].',
      },
      {
        baslik: 'Günlük hayatta en sık kullanılan kalıplar',
        metin: '[[should]] tek başına kullanıldığında bazen doğrudan bir yönlendirme gibi durabilir. İngilizcede tavsiyeyi daha yumuşak ve kibar hâle getirmek için cümlenin başına [[I think]] ("Bence") getirmek çok yaygındır. Olumsuz bir tavsiye verirken ise "Bence yapmamalısın" anlamında [[I think you shouldn\'t...]] yerine [[I don\'t think you should...]] kalıbı çok daha doğal kabul edilir.\n\nAyrıca kararsız kaldığımız durumlarda soru kelimeleriyle kurulan [[What should I do?]] ("Ne yapmalıyım?"), [[Where should we go?]] ("Nereye gitmeliyiz?") gibi kalıplar günlük konuşmada sık sık karşımıza çıkar. Bu kalıpları bütün olarak öğrenmek akıcı konuşmanı kolaylaştırır.',
        ornekler: [
          { en: '[[I think]] you [[should]] apply for that job.', tr: '[[Bence]] o işe [[başvurmalısın]].' },
          { en: '[[I don\'t think]] you [[should]] buy that expensive phone.', tr: '[[Bence]] o pahalı telefonu [[almamalısın]].' },
          { en: '[[What should I do]] if I miss the last bus?', tr: 'Son otobüsü kaçırırsam [[ne yapmalıyım]]?' },
          { en: '[[Do you think]] we [[should]] invite them too?', tr: 'Sence onları da [[davet etmeli miyiz]]?' },
        ],
        not: 'Olumsuz öneride [[I don\'t think you should...]] kalıbı en doğal kullanımdır.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: '[[should]] kullanırken en sık yapılan ilk hata, arkasından gelen fiilin önüne [[to]] koymaktır. "You should to go" ya da "He should to study" gibi cümleler yanlıştır; fiil doğrudan ve ek almadan gelmelidir. İkinci yaygın hata, [[he / she / it]] öznelerinde fiile ya da [[should]] kelimesine [[-s]] eklemektir. "She shoulds rest" veya "She should rests" doğru değildir.\n\nÜçüncü sık hata ise olumsuz ve soru cümlelerinde [[do / does]] kullanmaktır. "You don\'t should smoke" ya da "Do I should wait?" yerine doğrudan [[You shouldn\'t smoke]] ve [[Should I wait?]] denir. Son olarak, yasak bildiren [[mustn\'t]] ile tavsiye bildiren [[shouldn\'t]] karıştırılmamalıdır.',
        ornekler: [
          { en: 'You [[should go]] home now.', tr: 'Şimdi eve [[gitmelisin]].' },
          { en: 'He [[should study]] harder.', tr: 'Daha sıkı [[çalışmalı]].' },
          { en: 'You [[shouldn\'t worry]] about it.', tr: 'Bunun için [[endişelenmemelisin]].' },
          { en: '[[Should I tell]] her the truth?', tr: 'Ona gerçeği [[söylemeli miyim]]?' },
        ],
        not: '[[should]] sonrasında asla [[to]] gelmez ve soru-olumsuzda [[do / does]] kullanılmaz.',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: '[[should]] sadece tavsiye vermekle kalmaz, bazen bir şeyin normalde nasıl olması gerektiğini ya da beklediğimiz bir durumu da anlatır. Örneğin "The train should arrive at six" dediğimizde trenin saat altıda gelmesini beklediğimizi ifade ederiz. Ancak A2 düzeyinde temel odağın tavsiye ve öneri anlamıdır.\n\nÖzetlemek gerekirse: kural ve dış zorunluluk için [[have to]], güçlü zorunluluk için [[must]], yasak için [[mustn\'t]], gerek olmadığını söylemek için [[don\'t have to]], tavsiye ve iyi fikir için ise [[should / shouldn\'t]] kullanılır. Bütün bu yapıların ortak noktası, tüm öznelerde biçimlerinin kolay olması ve hemen arkalarından fiilin yalın hâlinin gelmesidir.',
        ornekler: [
          { en: 'You [[should]] wear a coat; it\'s cold outside.', tr: 'Mont [[giymelisin]]; dışarısı soğuk. (Tavsiye)' },
          { en: 'You [[have to]] wear a seatbelt in the car.', tr: 'Arabada emniyet kemeri [[takmak zorundasın]]. (Kural)' },
          { en: 'You [[mustn\'t]] park here; it\'s forbidden.', tr: 'Buraya park [[etmemelisin]]; yasak. (Yasak)' },
          { en: 'The package [[should]] arrive tomorrow morning.', tr: 'Paket yarın sabah [[gelmeli / gelmesi bekleniyor]].' },
        ],
        not: 'Kural = [[have to]], yasak = [[mustn\'t]], tavsiye = [[should / shouldn\'t]].',
      },
    ],
  },
  'might_may': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Olasılık anlatmak: Türkçeden İngilizceye',
        metin: 'Türkçede geleceğe ya da şu ana dair emin olmadığımız durumlarda "Belki yağmur yağar", "Geç kalabilir" ya da "Evde olabilir" deriz. İngilizcede bu olasılığı anlatmanın en doğal yolu fiilin önüne [[might]], [[may]] veya [[could]] getirmektir. Bu üç kelime cümleye "olabilir, ihtimal var, belki" anlamı katar ve kesinlikten uzak olduğumuzu gösterir.\n\nTürkçe konuşanlar çoğu zaman her olasılık cümlesinin başına [[maybe]] koyup kalan kısmı normal zamanla kurar. [[Maybe]] yanlış değildir, ancak İngilizcede [[It might rain]] gibi tek bir yapı kullanmak çok daha akıcı ve yaygındır. Üstelik bu yapı hem şu anki hem de gelecekteki olasılıkları kolayca anlatır.',
        ornekler: [
          { en: 'It [[might rain]] later this afternoon.', tr: 'Bugün öğleden sonra yağmur [[yağabilir]].' },
          { en: 'She [[may be]] at the library right now.', tr: 'Şu anda kütüphanede [[olabilir]].' },
          { en: 'They [[could arrive]] earlier than expected.', tr: 'Beklenenden daha erken [[gelebilirler]].' },
          { en: 'Take a jacket; it [[might get]] cold tonight.', tr: 'Ceket al; bu gece hava [[soğuyabilir]].' },
        ],
        not: '[[might]], [[may]] ve [[could]] hem şimdiki hem gelecekteki olasılıklar için kullanılır.',
      },
      {
        baslik: 'might, may ve could: yapı ve ince farklar',
        metin: 'Olumlu bir olasılık cümlesinde [[might]], [[may]] ve [[could]] anlam bakımından birbirine çok yakındır. Üçü de bütün öznelerde hiç değişmeden kalır ve hemen ardından fiilin [[yalın]] hâli gelir. Bu kelimelerden sonra [[-s]] eki ya da [[to]] gelmez. Örneğin "She may come", "She might come" ve "She could come" cümlelerinin üçü de "Gelebilir" anlamını verir.\n\nAralarında yalnızca küçük ton farkları vardır. [[may]] yazılı dilde ve resmi ortamlarda biraz daha sık tercih edilir ve bazen ihtimalin bir parça daha yüksek olduğunu hissettirebilir. [[might]] günlük konuşmada en yaygın ve rahat seçimdir. [[could]] ise özellikle "olması mümkün" fikrini vurgular. Şu an süren bir olasılık anlatırken [[be + V-ing]] ile birleşirler.',
        ornekler: [
          { en: 'We [[may move]] to a bigger flat next year.', tr: 'Gelecek yıl daha büyük bir daireye [[taşınabiliriz]].' },
          { en: 'He [[might know]] the answer to this question.', tr: 'Bu sorunun cevabını [[biliyor olabilir]].' },
          { en: 'Don\'t call now; she [[might be sleeping]].', tr: 'Şimdi arama; [[uyuyor olabilir]].' },
          { en: 'That noise [[could be]] the wind outside.', tr: 'O gürültü dışarıdaki rüzgâr [[olabilir]].' },
        ],
        not: 'Şu an devam eden olasılıkta kalıp: [[might / may / could + be + V-ing]].',
      },
      {
        baslik: 'Olumsuz olasılık ve soru: kritik fark',
        metin: 'Olumsuz olasılık anlatırken, yani "Belki gelmez, olmayabilir" derken [[might not]] veya [[may not]] kullanılır. Burada en kritik nokta şudur: olumsuz olasılıkta [[couldn\'t]] kullanılmaz! Çünkü [[couldn\'t]] "belki olmaz" demek değil, "kesinlikle imkânsız, olamaz" demektir. Örneğin [[He might not be at home]] "Evde olmayabilir" anlamına gelirken, [[He couldn\'t be at home]] "Evde olması imkânsız" anlamını taşır.\n\nOlasılık hakkında soru sorarken [[May it rain?]] gibi bir yapı kullanılmaz; [[Might it...?]] ise oldukça resmidir. Günlük İngilizcede soru sormak için [[Do you think it will rain?]], [[Do you think she might come?]] veya [[Could it be true?]] kalıpları tercih edilir.',
        ornekler: [
          { en: 'I [[might not have]] enough time to finish this.', tr: 'Bunu bitirmek için yeterli zamanım [[olmayabilir]].' },
          { en: 'She [[may not want]] to join us tonight.', tr: 'Bu akşam bize katılmak [[istemeyebilir]].' },
          { en: 'They [[might not know]] about the change.', tr: 'Değişiklikten haberleri [[olmayabilir]].' },
          { en: '[[Do you think]] it [[might]] snow tomorrow?', tr: 'Sence yarın kar [[yağabilir mi]]?' },
        ],
        not: 'Olumsuz olasılık = [[might not]] / [[may not]]. [[couldn\'t]] olasılık değil imkânsızlık bildirir.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Bu konuda en sık yapılan hatalardan biri, [[maybe]] ile [[may be]] ifadelerini karıştırmaktır. Bitişik yazılan [[maybe]] "belki" anlamında bir zarftır ve genelde cümlenin başında yer alır. Ayrı yazılan [[may be]] ise [[may]] yardımcı fiili ile [[be]] ("olmak") fiilinin birleşimidir ve özneden sonra gelir.\n\nBir diğer yaygın hata, cümlede hem [[maybe]] hem de [[might / may]] kullanarak aynı anlamı iki kez vermektir. "Maybe it might rain" yerine ya [[Maybe it will rain]] ya da [[It might rain]] denmelidir. Ayrıca [[might to go]], [[he mights]] gibi ekleme hatalarına ve olumsuz olasılıkta [[couldn\'t]] kullanımına dikkat edilmelidir.',
        ornekler: [
          { en: '[[Maybe]] he is busy. (Doğru: zarf)', tr: '[[Belki]] meşguldür.' },
          { en: 'He [[may be]] busy. (Doğru: modal + fiil)', tr: 'Meşgul [[olabilir]].' },
          { en: 'She [[might come]] later.', tr: 'Daha sonra [[gelebilir]].' },
          { en: 'He [[might not pass]] the test.', tr: 'Testi [[geçemeyebilir]].' },
        ],
        not: '[[maybe]] (bitişik) = belki; [[may be]] (ayrı) = olabilir.',
      },
      {
        baslik: 'Kısa özet ve hızlı kontrol',
        metin: 'Olasılık cümlesi kurarken önce olumlu mu olumsuz mu olduğuna bakmak işini çok kolaylaştırır. Olumlu cümlede [[might]], [[may]] ve [[could]] aynı temel görevi görür ve ardından yalın fiil alır. Olumsuz cümlede elinde yalnızca iki seçenek kalır: [[might not]] ve [[may not]]. Bu ikisi günlük dilde genelde kısaltılmadan açık hâliyle yazılır.\n\nAyrıca [[will]] ile [[might / may]] arasındaki farkı unutmamak gerekir. [[It will rain]] kesin bir tahmin bildirirken [[It might rain]] sadece ihtimal belirtir. Emin olmadığın her yerde [[will]] yerine [[might]], [[may]] ya da [[could]] seçmek İngilizceni çok daha doğru ve doğal kılar.',
        ornekler: [
          { en: 'I [[will]] call you tonight. (Kesin)', tr: 'Bu gece seni [[arayacağım]].' },
          { en: 'I [[might]] call you tonight. (Olası)', tr: 'Bu gece seni [[arayabilirim]].' },
          { en: 'I [[might not]] call you tonight. (Olumsuz olasılık)', tr: 'Bu gece seni [[aramayabilirim]].' },
          { en: 'She [[could]] be waiting outside right now.', tr: 'Şu an dışarıda bekliyor [[olabilir]].' },
        ],
        not: 'Olumlu olasılık: [[might / may / could + V1]]; olumsuz olasılık: [[might not / may not + V1]].',
      },
    ],
  },
  'cikarim': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'İpucundan sonuca varmak: "must" her zaman zorunluluk değildir',
        metin: 'Bir arkadaşın on iki saattir çalışıyor ve gözleri kapanıyorsa Türkçede "Çok yorgun olmalı" dersin. Birisi sana imkânsız görünen bir fiyat söylediğinde ise "Bu doğru olamaz" dersin. İşte elindeki bir ipucuna, kanıta ya da mantığa bakarak şu anki bir durum hakkında güçlü sonuç çıkarmaya [[çıkarım]] denir.\n\nİngilizcede bu çıkarımı kurarken [[must]] ve [[can\'t]] kullanılır. Burada [[must]] "yapmak zorundasın" anlamında değil, "elimdeki kanıtlara göre kesin öyledir, -malı" anlamındadır. Bunun tam zıttı olan "kesinlikle öyle değil, olamaz" anlamını ise [[can\'t]] taşır. Yani bu iki kelime aynı terazinin iki zıt ucudur.',
        ornekler: [
          { en: 'She has been working all day. She [[must be]] exhausted.', tr: 'Bütün gün çalıştı. Çok yorgun [[olmalı]].' },
          { en: 'You just had a huge lunch. You [[can\'t be]] hungry already!', tr: 'Az önce kocaman bir öğle yemeği yedin. Şimdiden acıkmış [[olamazsın]]!' },
          { en: 'The lights are on. Someone [[must be]] inside.', tr: 'Işıklar yanıyor. İçeride biri [[olmalı]].' },
          { en: 'That [[can\'t be]] his car; his car is blue.', tr: 'Bu onun arabası [[olamaz]]; onun arabası mavi.' },
        ],
        not: 'Çıkarımda [[must]] = "kesin öyledir / olmalı", [[can\'t]] = "imkânsız / olamaz".',
      },
      {
        baslik: 'Yapı: yalnızca "be" değil, tüm fiillerle kullanım',
        metin: 'Bu konu sık sık [[must be]] ve [[can\'t be]] kalıplarıyla öğretilir çünkü sıfatlar ve yer ifadeleri [[be]] fiiliyle kurulur. Ancak çıkarım yapısı yalnızca [[be]] ile sınırlı değildir. [[must]] ve [[can\'t]] sonrasında herhangi bir fiilin [[yalın]] hâli gelebilir: [[must know]], [[must live]], [[can\'t cost]], [[can\'t mean]] gibi. Özne kim olursa olsun yapı değişmez ve fiile [[-s]] eklenmez.\n\nEğer çıkarım yaptığın şey tam şu anda devam eden bir eylemse, [[must be + V-ing]] ya da [[can\'t be + V-ing]] kalıbını kullanırsın. Örneğin telefonunu açmayan biri için "Şu an araba kullanıyor olmalı" derken [[He must be driving]] kalıbı tam olarak bu anlamı verir.',
        ornekler: [
          { en: 'They have a huge house. They [[must earn]] a lot of money.', tr: 'Kocaman bir evleri var. Çok para [[kazanıyor olmalılar]].' },
          { en: 'He [[can\'t live]] far from here; he walks to work.', tr: 'Buradan uzakta [[yaşıyor olamaz]]; işe yürüyerek geliyor.' },
          { en: 'She isn\'t answering. She [[must be sleeping]].', tr: 'Cevap vermiyor. [[Uyuyor olmalı]].' },
          { en: 'You [[can\'t be serious]]! That\'s unbelievable.', tr: 'Ciddi [[olamazsın]]! Bu inanılmaz.' },
        ],
        not: 'Durum için [[must / can\'t + V1]], şu an süren eylem için [[must / can\'t + be + V-ing]] kullanılır.',
      },
      {
        baslik: 'Neden "mustn\'t" değil de "can\'t"?',
        metin: 'Türkçe konuşan öğrencilerin bu konuda en çok takıldığı nokta olumsuz çıkarımdır. Olumlu çıkarımda [[must]] kullanıldığını görünce, olumsuzda da [[mustn\'t]] kullanılacağı düşünülür. Oysa İngilizcede [[mustn\'t]] neredeyse her zaman [[yasak]] bildirir ("yapmamalısın, yasak") ve kesin çıkarım için kullanılmaz.\n\nBir şeyin mantıken imkânsız olduğunu, eldeki ipuçlarına göre doğru olamayacağını söylerken her zaman [[can\'t]] seçilir. "He mustn\'t be at home" cümlesi "Evde olamaz" değil, "Evde olmaması gerekir (yasak)" gibi bambaşka bir anlam çağrıştırır. Doğrusu mutlaka [[He can\'t be at home]] biçimindedir. Bu çifti baştan [[must ↔ can\'t]] olarak eşleştirerek öğrenmek büyük kolaylık sağlar.',
        ornekler: [
          { en: 'That [[can\'t be]] true!', tr: 'Bu doğru [[olamaz]]!' },
          { en: 'She [[can\'t know]] my number; I never gave it to her.', tr: 'Numaramı [[biliyor olamaz]]; ona hiç vermedim.' },
          { en: 'You [[mustn\'t]] touch this wire. (Yasak)', tr: 'Bu kabloya [[dokunmamalısın]].' },
          { en: 'He [[can\'t be]] forty; he looks much younger.', tr: 'Kırk yaşında [[olamaz]]; çok daha genç görünüyor.' },
        ],
        not: 'Olumlu çıkarım [[must]], olumsuz çıkarım [[can\'t]] ile yapılır; [[mustn\'t]] yasak anlatır.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: '[[mustn\'t]] hatasından sonra en sık karşılaşılan yanlış, [[be]] fiilini özneye göre çekimlemektir. "She must is tired" ya da "They can\'t are here" yanlıştır; çünkü modal fiillerden sonra [[am / is / are]] değil her zaman yalın [[be]] kullanılır.\n\nİkinci bir hata da [[be]] fiilini gereksiz yere başka bir yalın fiilin önüne koymaktır. "He must be work now" yanlıştır; ya [[He must be working now]] ("Şu an çalışıyor olmalı") ya da durum/alışkanlık için [[He must work very hard]] ("Çok sıkı çalışıyor olmalı") denir. Ayrıca [[must]] sonrasında [[to]] eklemekten de kaçınılmalıdır.',
        ornekler: [
          { en: 'She [[must be]] very happy.', tr: 'Çok mutlu [[olmalı]].' },
          { en: 'They [[can\'t be]] at the office.', tr: 'Ofiste [[olamazlar]].' },
          { en: 'He [[must be working]] late today.', tr: 'Bugün geç saate kadar [[çalışıyor olmalı]].' },
          { en: 'It [[must cost]] a fortune.', tr: 'Bir servete [[mal oluyor olmalı]].' },
        ],
        not: '[[must]] ve [[can\'t]] sonrasında [[am / is / are]] değil her zaman yalın [[be]] gelir.',
      },
      {
        baslik: 'Kesinlik dereceleri ve kısa özet',
        metin: 'Şu ana dair tahmin yaparken elindeki kanıtın gücüne göre üç temel basamak vardır. Kanıtın çok güçlüyse ve neredeyse eminsen [[must]] kullanırsın. Emin değilsen ve sadece bir ihtimalden söz ediyorsan [[might]], [[may]] ya da [[could]] seçersin. Kanıtlar bunun mümkün olmadığını gösteriyorsa [[can\'t]] kullanırsın.\n\nÖrneğin kapı çaldığında kargo bekliyorsan "Kargo olmalı" ([[It must be the delivery]]), kimin geldiğini bilmiyorsan "Komşu olabilir" ([[It might be the neighbour]]), kardeşin başka şehirdeyse "Kardeşim olamaz" ([[It can\'t be my brother]]) dersin. Bu üç basamağı bir arada görmek çıkarım konusunu tamamen netleştirir.',
        ornekler: [
          { en: 'It [[must be]] the delivery; I got a message a minute ago.', tr: 'Kargo [[olmalı]]; bir dakika önce mesaj aldım.' },
          { en: 'It [[might be]] our neighbour; I\'m not sure.', tr: 'Komşumuz [[olabilir]]; emin değilim.' },
          { en: 'It [[can\'t be]] my brother; he is in another city.', tr: 'Kardeşim [[olamaz]]; o başka bir şehirde.' },
          { en: 'She [[must have]] a lot of experience in this field.', tr: 'Bu alanda çok deneyimi [[olmalı]].' },
        ],
        not: 'Kesin doğru: [[must]] | Belki: [[might / may / could]] | İmkânsız: [[can\'t]].',
      },
    ],
  },
  'modal_gecmis': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Geçmişteki bir olayı tahmin etmek',
        metin: 'Geçmişte yaşanmış ama gözümüzle görmediğimiz bir olayı mevcut ipuçlarına bakarak yorumlarken Türkçede "-miş olmalı", "-miş olamaz" ya da "-miş olabilir" deriz. Örneğin arkadaşın toplantıya gelmediyse "Unutmuş olmalı" ya da "Trafikte kalmış olabilir" diyebilirsin.\n\nİngilizcede bir tahmini geçmişe taşımak için tahmin bildiren modal fiilin arkasına [[have]] ve ana fiilin [[üçüncü hâli (V3)]] getirilir. Buradaki [[have]] kelimesi "sahip olmak" anlamına gelmez; yalnızca tahmini geçmiş zamana bağlayan bir köprü görevi görür. Cümlede özne değişse bile yapı bozulmaz ve geçmiş zaman eki olan [[-ed]] ya da [[V2]] yerine her zaman [[V3]] kullanılır.',
        ornekler: [
          { en: 'He isn\'t here yet. He [[must have forgotten]] about the meeting.', tr: 'Henüz burada değil. Toplantıyı [[unutmuş olmalı]].' },
          { en: 'The streets are wet. It [[must have rained]] last night.', tr: 'Sokaklar ıslak. Dün gece yağmur [[yağmış olmalı]].' },
          { en: 'She [[might have missed]] the train.', tr: 'Treni [[kaçırmış olabilir]].' },
          { en: 'He [[can\'t have finished]] the whole book in one hour.', tr: 'Koskoca kitabı bir saatte [[bitirmiş olamaz]].' },
        ],
        not: 'Geçmiş tahmin formülü: [[modal + have + V3]]. Buradaki [[have]] sahiplik anlatmaz.',
      },
      {
        baslik: 'Üç tahmin düzeyi: kesin, olası ve imkânsız',
        metin: 'Geçmiş hakkındaki tahminin ne kadar güçlü olduğuna göre baştaki kelime değişir. Eldeki kanıt seni neredeyse kesin bir sonuca götürüyorsa [[must have + V3]] ("-miş olmalı") kullanılır. Olayın geçmişte gerçekleşmiş olması imkânsız görünüyorsa [[can\'t have + V3]] ya da [[couldn\'t have + V3]] ("-miş olamaz") seçilir.\n\nEğer emin değilsen ve sadece bir olasılık dile getiriyorsan [[might have + V3]], [[may have + V3]] veya [[could have + V3]] ("-miş olabilir") kullanılır. Olumsuz olasılıkta, yani "-memiş olabilir" derken [[might not have + V3]] ve [[may not have + V3]] kullanılır. Buna karşılık [[couldn\'t have + V3]] olasılık değil, imkânsızlık anlatır.',
        ornekler: [
          { en: 'They [[must have left]] already; their coats are gone.', tr: 'Çoktan [[çıkmış olmalılar]]; montları yok.' },
          { en: 'She [[can\'t have seen]] your email; her laptop was off.', tr: 'E-postanı [[görmüş olamaz]]; bilgisayarı kapalıydı.' },
          { en: 'I [[may have left]] my keys at the cafe.', tr: 'Anahtarlarımı kafede [[bırakmış olabilirim]].' },
          { en: 'He [[might not have received]] our message yet.', tr: 'Mesajımızı henüz [[almamış olabilir]].' },
        ],
        not: 'Olumsuz olasılık: [[might not / may not have + V3]]; imkânsızlık: [[can\'t / couldn\'t have + V3]].',
      },
      {
        baslik: 'Süreklilik anlatan geçmiş tahmin: "have been + V-ing"',
        metin: 'B2 düzeyinde çok işine yarayacak bir başka yapı da geçmişte belirli bir anda devam eden bir eylem hakkında tahmin yürütmektir. Türkçede bunu "-yor olmuş olmalı" ya da daha doğal biçimde "-yordu herhâlde / -yor olmalıydı" diye karşılarız. İngilizcede kalıp [[modal + have been + V-ing]] biçimindedir.\n\nÖrneğin dün akşam seni aradığımda telefonu açmadıysan "O sırada uyuyor olmalıydın" ya da "Duş alıyor olabilir" derken [[must have been sleeping]] veya [[might have been taking a shower]] kullanılır. Tamamlanmış tek bir olayda [[have + V3]], o an sürmekte olan bir olayda ise [[have been + V-ing]] seçilir.',
        ornekler: [
          { en: 'She didn\'t answer at midnight. She [[must have been sleeping]].', tr: 'Gece yarısı cevap vermedi. [[Uyuyor olmalıydı]].' },
          { en: 'He [[might have been driving]] when you called.', tr: 'Sen aradığında araba [[kullanıyor olabilirdi]].' },
          { en: 'You [[can\'t have been listening]] carefully if you missed that.', tr: 'Bunu kaçırdıysan dikkatli [[takip ediyor olamazsın]].' },
          { en: 'They [[must have been waiting]] for hours in the cold.', tr: 'Soğukta saatlerce [[beklemiş olmalılar]].' },
        ],
        not: 'Geçmişte o an devam eden eylem tahmini: [[modal + have been + V-ing]].',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Bu konuda en sık yapılan ilk hata, [[he / she / it]] öznelerinde [[have]] yerine [[has]] yazmaktır. "He must has forgotten" kesinlikle yanlıştır; modal fiilden sonra her öznede daima yalın [[have]] gelir. İkinci büyük hata, olumsuz kesin tahminde [[mustn\'t have]] kullanmaktır. "She mustn\'t have taken it" yerine her zaman [[She can\'t have taken it]] denmelidir.\n\nÜçüncü yaygın hata, düzensiz fiillerde üçüncü hâl ([[V3]]) yerine ikinci hâl ([[V2]]) yazmaktır. "He must have went" değil [[He must have gone]], "She might have saw" değil [[She might have seen]] doğrudur. Son olarak, geçmiş tahmin olan [[must have + V3]] ile geçmiş eleştiri olan [[should have + V3]] birbirine karıştırılmamalıdır.',
        ornekler: [
          { en: 'He [[must have gone]] home.', tr: 'Eve [[gitmiş olmalı]].' },
          { en: 'She [[can\'t have written]] this.', tr: 'Bunu o [[yazmış olamaz]].' },
          { en: 'They [[might have taken]] a taxi.', tr: 'Taksiye [[binmiş olabilirler]].' },
          { en: 'It [[can\'t have been]] easy for them.', tr: 'Onlar için kolay [[olmuş olamaz]].' },
        ],
        not: 'Özne [[he / she / it]] olsa bile daima [[have + V3]] kullanılır; [[has]] asla gelmez.',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: '[[could have + V3]] yapısının bağlama göre iki farklı anlamı olabilir. Birinci anlamı geçmiş olasılıktır: "He could have missed the flight" ("Uçağı kaçırmış olabilir"). İkinci anlamı ise geçmişte gerçekleşmemiş bir potansiyeldir: "You could have warned me" ("Beni uyarabilirdin ama uyarmadın"). Hangi anlamın kastedildiği cümlenin bağlamından açıkça anlaşılır.\n\nKısa özet: Geçmişteki bir olaydan eminsek [[must have + V3]], imkânsız buluyorsak [[can\'t / couldn\'t have + V3]], emin değilsek [[might / may / could have + V3]], olmamış olabileceğini söylüyorsak [[might not / may not have + V3]] kullanırız. Düzensiz fiillerin [[V3]] biçimlerini bilmek bu yapıda hatasız cümle kurmanın anahtarıdır.',
        ornekler: [
          { en: 'Where is my wallet? I [[could have dropped]] it on the bus.', tr: 'Cüzdanım nerede? Otobüste [[düşürmüş olabilirim]]. (Olasılık)' },
          { en: 'We [[could have won]] the match, but we missed two chances.', tr: 'Maçı [[kazanabilirdik]] ama iki fırsatı kaçırdık. (Gerçekleşmemiş potansiyel)' },
          { en: 'She [[must have worked]] very hard to get that score.', tr: 'O puanı almak için çok [[çalışmış olmalı]].' },
          { en: 'He [[may not have noticed]] the mistake.', tr: 'Hatayı [[fark etmemiş olabilir]].' },
        ],
        not: '[[could have + V3]] bağlama göre hem geçmiş olasılık hem "yapabilirdi ama yapmadı" anlamı verir.',
      },
    ],
  },
  'should_have': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Geçmişe dönüp bakmak: pişmanlık ve eleştiri',
        metin: 'Geçmişte olmuş bitmiş bir olaya bakıp "Keşke daha erken çıksaydım", "Bana önceden söylemeliydin" ya da "O kadar çok kahve içmemeliydim" dediğimiz anlar olur. Burada geçmiş hakkında tahmin yürütmüyoruz; ne olduğunu zaten biliyoruz ama farklı davranılmasının daha doğru olacağını söylüyoruz.\n\nİngilizcede [[should]] tek başına şimdiki ve gelecek zamana dönük tavsiye verir. Aynı duyguyu geçmişe taşımak için [[should have + V3]] ("yapmalıydım / yapmalıydın") ve [[shouldn\'t have + V3]] ("yapmamalıydım / yapmamalıydın") kalıpları kullanılır. Böylece geçmişteki bir karar için pişmanlık ya da eleştiri ifade edilir.',
        ornekler: [
          { en: 'You [[should have told]] me about the problem earlier.', tr: 'Sorunu bana daha önce [[söylemeliydin]].' },
          { en: 'I [[should have left]] home ten minutes earlier.', tr: 'Evden on dakika daha erken [[çıkmalıydım]].' },
          { en: 'I [[shouldn\'t have stayed]] up so late last night.', tr: 'Dün gece o kadar geç saate kadar [[oturmamalıydım]].' },
          { en: 'They [[shouldn\'t have spent]] all their money on that trip.', tr: 'Bütün paralarını o geziye [[harcamamalıydılar]].' },
        ],
        not: '[[should + V1]] şimdiki/gelecek tavsiye; [[should have + V3]] geçmişe dönük pişmanlık veya eleştiridir.',
      },
      {
        baslik: 'Yapı ve anlamın tersliği',
        metin: 'Bu kalıpta cümlenin öznesi ne olursa olsun [[should have]] ve [[shouldn\'t have]] hiç değişmez; [[he / she / it]] için [[has]] kullanılmaz. Arkasından her zaman fiilin [[üçüncü hâli (V3)]] gelir. Düzenli fiiller [[-ed]] alır ([[called]], [[finished]]), düzensiz fiillerin ise üçüncü hâli seçilir ([[gone]], [[taken]], [[written]]).\n\nBurada dikkat edilmesi gereken çok önemli bir anlam ilişkisi vardır: [[should have + V3]] yapıca olumludur ama gerçekte o işin [[yapılmadığını]] anlatır. Tam tersi olarak [[shouldn\'t have + V3]] yapıca olumsuzdur ama o işin gerçekte [[yapıldığını]] anlatır. Yani cümlenin biçimi ile geçmişteki gerçek durum birbirinin zıttıdır.',
        ornekler: [
          { en: 'I [[should have studied]] harder. (Gerçek: Yeterince çalışmadım.)', tr: 'Daha sıkı [[çalışmalıydım]].' },
          { en: 'She [[should have brought]] an umbrella. (Gerçek: Şemsiye getirmedi.)', tr: 'Yanına şemsiye [[getirmeliydi]].' },
          { en: 'I [[shouldn\'t have eaten]] that last piece. (Gerçek: O son parçayı yedim.)', tr: 'O son parçayı [[yememeliydim]].' },
          { en: 'He [[shouldn\'t have spoken]] so rudely. (Gerçek: Kaba konuştu.)', tr: 'Bu kadar kaba [[konuşmamalıydı]].' },
        ],
        not: '[[should have V3]] = yapmadın ama yapsaydın iyi olurdu. [[shouldn\'t have V3]] = yaptın ama yapmasaydın iyi olurdu.',
      },
      {
        baslik: 'Pişmanlık mı, eleştiri mi, soru mu?',
        metin: 'Aynı dilbilgisi yapısı, cümlenin öznesine ve bağlama göre farklı duygular taşır. [[I]] veya [[we]] öznesiyle kullandığımızda çoğunlukla kendi yaptığımız ya da ihmal ettiğimiz bir şeyden duyduğumuz [[pişmanlığı]] anlatırız. [[You]], [[he]], [[she]] veya [[they]] ile kullandığımızda ise genellikle bir [[eleştiri]], sitem ya da hayal kırıklığı ortaya çıkar.\n\nSoru biçiminde [[Should]] cümlenin başına gelir: [[Should I have called him?]] ("Onu aramalı mıydım?"). Bu soruyla geçmişte aldığımız bir kararın doğru olup olmadığını karşımızdaki kişiye danışırız. Ayrıca kibarlık ifadesi olarak hediye alındığında söylenen [[You shouldn\'t have!]] ("Zahmet etmeseydiniz!") çok yaygın bir günlük kalıptır.',
        ornekler: [
          { en: 'I [[should have checked]] the address before leaving.', tr: 'Çıkmadan önce adresi kontrol [[etmeliydim]]. (Pişmanlık)' },
          { en: 'You [[should have asked]] for permission first.', tr: 'Önce izin [[istemeliydin]]. (Eleştiri)' },
          { en: '[[Should I have accepted]] that job offer?', tr: 'O iş teklifini kabul [[etmeli miydim]]?' },
          { en: 'Oh, flowers! Thank you, you [[shouldn\'t have]]!', tr: 'Ah, çiçekler! Teşekkür ederim, [[zahmet etmeseydiniz]]!' },
        ],
        not: 'Kendi eylemin için [[pişmanlık]], başkasının eylemi için [[eleştiri]] anlamı öne çıkar.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Öğrencilerin en sık yaptığı ilk hata [[have]] kelimesini unutup doğrudan fiilin ikinci hâlini yazmaktır. "You should told me" yanlıştır; geçmiş anlamı veren [[have]] mutlaka orada olmalıdır: [[You should have told me]]. İkinci hata, [[he / she]] öznelerinde [[has]] kullanmaktır. "She should has called" yerine [[She should have called]] denmelidir.\n\nÜçüncü sık hata [[V3]] yerine [[V2]] kullanmaktır ("I should have went" değil [[I should have gone]]). Dördüncü önemli hata ise [[should have + V3]] ile [[must have + V3]] anlamını karıştırmaktır. [[He must have studied]] "Kesin çalışmıştır" (tahmin) demektir; [[He should have studied]] ise "Çalışmalıydı ama çalışmadı" (eleştiri) demektir.',
        ornekler: [
          { en: 'You [[should have called]] me.', tr: 'Beni [[aramalıydın]].' },
          { en: 'He [[should have taken]] the train.', tr: 'Trene [[binmeliydi]].' },
          { en: 'I [[should have gone]] to bed earlier.', tr: 'Daha erken [[yatmalıydım]].' },
          { en: 'She [[should have studied]] more, so she failed.', tr: 'Daha çok [[çalışmalıydı]], bu yüzden kaldı.' },
        ],
        not: '[[must have V3]] = tahmin; [[should have V3]] = pişmanlık veya eleştiri.',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: 'Günlük konuşmada [[should have]] çoğu zaman kısaltılarak [[should\'ve]] biçiminde telaffuz edilir. Ancak yazıda, özellikle sınavlarda ve resmi metinlerde tam hâli olan [[should have]] ve [[shouldn\'t have]] yazmak çok daha güvenli ve doğrudur. Dikkat et: konuşmadaki kısaltma yüzünden bazen yanlışlıkla "should of" yazıldığı görülür; bu tamamen yanlıştır, doğrusu her zaman [[should have]] biçimindedir.\n\nÖzetle: geçmişte yapmadığın bir şey için "yapmalıydım" derken [[should have + V3]], yaptığın bir şey için "yapmamalıydım" derken [[shouldn\'t have + V3]] kullan. Özne ne olursa olsun [[have]] değişmez ve fiil daima üçüncü hâlindedir.',
        ornekler: [
          { en: 'We [[should have booked]] the tickets last week.', tr: 'Biletleri geçen hafta [[ayırtmalıydık]].' },
          { en: 'You [[shouldn\'t have left]] the window open.', tr: 'Pencereyi açık [[bırakmamalıydın]].' },
          { en: 'You [[should]] rest now. (Şimdi tavsiye)', tr: 'Şimdi [[dinlenmelisin]].' },
          { en: 'You [[should have rested]] yesterday. (Geçmiş eleştiri)', tr: 'Dün [[dinlenmeliydin]].' },
        ],
        not: 'Asla "should of" yazma; doğru biçim her zaman [[should have + V3]] kalıbıdır.',
      },
    ],
  },
  'a_an': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'İngilizcede "a" ve "an" neden şart?',
        metin: 'Türkçede "Ben öğrenciyim", "O doktor" ya da "Evde köpek var" derken çoğu zaman "bir" kelimesini söylemeyiz. İngilizcede ise durum çok farklıdır: tekil ve sayılabilir bir isim cümlede neredeyse hiçbir zaman tek başına çıplak bırakılmaz. Önünde [[my]], [[this]], [[the]] gibi bir belirleyici yoksa genellikle [[a]] ya da [[an]] gelir.\n\nÖzellikle birinin mesleğini, görevini ya da ne olduğunu söylerken [[a]] veya [[an]] kullanmak zorunludur. İkisi de "herhangi bir, bir tane" anlamına gelir ve yalnızca tekil sayılabilir isimlerle kullanılır. Yani Türkçede söylemediğimiz o "bir" kelimesini İngilizcede alışkanlık hâline getirmemiz gerekir.',
        ornekler: [
          { en: 'I am [[a]] student.', tr: 'Ben [[öğrenciyim]].' },
          { en: 'She is [[an]] engineer.', tr: 'O [[mühendis]].' },
          { en: 'We have [[a]] small garden.', tr: 'Küçük [[bir]] bahçemiz var.' },
          { en: 'He wants to buy [[a]] new bike.', tr: 'Yeni [[bir]] bisiklet almak istiyor.' },
        ],
        not: 'İngilizcede meslek söylerken [[a / an]] kullanmak zorunludur: [[a teacher]], [[an architect]].',
      },
      {
        baslik: '"a" mı, "an" mi? Temel kural',
        metin: '[[a]] ve [[an]] arasında anlam farkı yoktur; ikisi de aynı görevi görür. Hangisini seçeceğimizi hemen arkasından gelen kelimenin başlangıcı belirler. Kelime ünsüzle okunuyorsa [[a]], ünlüyle (a, e, i, o, u gibi) okunuyorsa [[an]] kullanılır. Bu kural konuşmayı akıcı ve kolay hâle getirmek için vardır.\n\nÇok önemli bir nokta: ismin önünde rengini, boyutunu ya da özelliğini anlatan bir sıfat varsa, seçimi belirleyen kelime isim değil, hemen [[a / an]] sonrasında gelen o [[sıfattır]]. Örneğin [[apple]] ünlüyle başladığı için [[an apple]] deriz, ama önüne [[red]] sıfatı gelince ünsüzle başladığı için [[a red apple]] olur.',
        ornekler: [
          { en: '[[a]] car / [[a]] book / [[a]] teacher', tr: '[[bir]] araba / [[bir]] kitap / [[bir]] öğretmen' },
          { en: '[[an]] apple / [[an]] orange / [[an]] umbrella', tr: '[[bir]] elma / [[bir]] portakal / [[bir]] şemsiye' },
          { en: '[[an]] old house -> [[a]] big old house', tr: 'eski [[bir]] ev -> büyük eski [[bir]] ev' },
          { en: '[[a]] day -> [[an]] interesting day', tr: '[[bir]] gün -> ilginç [[bir]] gün' },
        ],
        not: 'İsmin önünde sıfat varsa [[a / an]] seçimi isme değil, hemen yanındaki sıfata göre yapılır.',
      },
      {
        baslik: 'Yazılışa değil, okunuşa bak!',
        metin: 'İngilizcede bazı kelimeler yazıldığı harfle okunmaz. [[a]] ve [[an]] kuralı kelimenin ilk yazılı harfine değil, okunurken ağızdan çıkan [[ilk sese]] bakar. Örneğin [[hour]] ("saat") ve [[honest]] ("dürüst") kelimeleri yazıda [[h]] harfiyle başlar, ama baştaki [[h]] okunmaz. Kelime ünlüyle okunduğu için [[an hour]] ve [[an honest person]] deriz.\n\nBunun tam tersi de geçerlidir. [[university]], [[useful]] ve [[European]] kelimeleri yazıda [[u]] veya [[e]] ünlü harfiyle başlar, ama okunuşları Türkçedeki [[y]] ünsüzüyle ("yu...") başlar. Bu yüzden [[a university]], [[a useful book]] ve [[a European city]] denir. Aynı şekilde [[one]] kelimesi "van" gibi ünsüzle okunduğu için [[a one-way ticket]] olur.',
        ornekler: [
          { en: 'The flight takes [[an]] hour.', tr: 'Uçuş [[bir]] saat sürüyor.' },
          { en: 'She is [[an]] honest friend.', tr: 'O dürüst [[bir]] arkadaş.' },
          { en: 'He studies at [[a]] university in Ankara.', tr: 'Ankara\'da [[bir]] üniversitede okuyor.' },
          { en: 'This is [[a]] very useful website.', tr: 'Bu çok faydalı [[bir]] internet sitesi.' },
        ],
        not: 'İlk harfe değil okunuşa bak: [[an hour]], [[an honest man]], [[a university]], [[a useful tip]].',
      },
      {
        baslik: 'Ne zaman "a / an" kullanılmaz?',
        metin: '[[a]] ve [[an]] sadece "bir tane" sayılabilen tekil isimlerle kullanılır. Dolayısıyla iki büyük durumda kullanılmazlar. Birincisi [[çoğul isimlerdir]]: "a books" ya da "an apples" kesinlikle yanlıştır. Çoğul isimlerde [[a / an]] kaldırılır ya da gerekirse [[some]], [[two]] gibi miktar ifadeleri getirilir.\n\nİkincisi ise [[sayılamaz isimlerdir]]. Su ([[water]]), süt ([[milk]]), müzik ([[music]]), bilgi ([[information]]) ve tavsiye ([[advice]]) gibi "bir, iki, üç" diye tek tek sayamadığımız isimlerin önüne [[a / an]] gelmez. Sayılamaz bir şeyden tek bir birim olarak söz etmek istersen [[a glass of water]] ("bir bardak su") gibi bir ölçü birimi kullanırsın.',
        ornekler: [
          { en: 'I need [[water]].', tr: '[[Suya]] ihtiyacım var.' },
          { en: 'She gave me [[good advice]].', tr: 'Bana [[iyi bir tavsiye]] verdi.' },
          { en: 'They have [[two dogs]].', tr: 'Onların [[iki köpeği]] var.' },
          { en: 'Can I have [[a cup of]] coffee?', tr: '[[Bir fincan]] kahve alabilir miyim?' },
        ],
        not: 'Çoğul isimlerde ve [[water, advice, information]] gibi sayılamaz isimlerde [[a / an]] kullanılmaz.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'A1 düzeyinde yapılan en yaygın hata, Türkçedeki alışkanlıkla mesleklerde ve tekil isimlerde [[a / an]] kullanmayı unutmaktır. "I am teacher" yerine [[I am a teacher]], "She has car" yerine [[She has a car]] demeyi alışkanlık hâline getir. Bir diğer sık hata, sıfat eklendiğinde eski artikeli değiştirmeyi unutmaktır: [[an egg]] ama [[a fresh egg]].\n\nKısa özetle üç soruyu kontrol etmen yeterlidir: İsim tekil ve sayılabilir mi? Evetse [[a]] ya da [[an]] gerekir. Arkasından gelen kelime ünlüyle mi okunuyor? Evetse [[an]], ünsüzle mi okunuyor? Evetse [[a]] yaz. Bu üç adımı izlediğinde neredeyse hiç hata yapmazsın.',
        ornekler: [
          { en: 'My sister is [[a]] nurse.', tr: 'Kız kardeşim [[hemşire]].' },
          { en: 'I ate [[an]] egg and [[a]] banana.', tr: '[[Bir]] yumurta ve [[bir]] muz yedim.' },
          { en: 'It\'s [[a]] nice umbrella.', tr: 'Bu güzel [[bir]] şemsiye.' },
          { en: 'We waited for [[an]] hour.', tr: '[[Bir]] saat bekledik.' },
        ],
        not: 'Tekil + sayılabilir isim mi? Evetse ünsüz okunuşta [[a]], ünlü okunuşta [[an]] seç.',
      },
    ],
  },
  'the': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Türkçedeki "-i" eki ve İngilizcedeki "the"',
        metin: 'Türkçede "Kitap aldım" dediğimizde herhangi bir kitaptan, "Kitabı okudum" dediğimizde ise tam olarak belli bir kitaptan söz ederiz. İsmin sonundaki [[-ı / -i / -u / -ü]] belirtme eki, konuştuğumuz kişinin hangi nesneden bahsettiğimizi bildiğini gösterir. İngilizcede ismin sonuna gelen böyle bir ek yoktur.\n\nİngilizcede bu belirlilik anlamını ismin başına konulan [[the]] kelimesi verir. Hem sen hem de karşındaki kişi tam olarak hangi kişi, yer ya da nesneden söz edildiğini biliyorsa ismin başına [[the]] gelir. Üstelik [[the]] çok pratiktir: tekil, çoğul ve sayılamaz bütün isimlerle aynı kalır, asla şekil değiştirmez.',
        ornekler: [
          { en: 'I bought a book yesterday. [[The book]] is really interesting.', tr: 'Dün bir kitap aldım. [[Kitap]] gerçekten ilginç.' },
          { en: 'Could you close [[the window]], please?', tr: 'Lütfen [[pencereyi]] kapatabilir misin?' },
          { en: '[[The apples]] on the table are fresh.', tr: 'Masadaki [[elmalar]] taze.' },
          { en: '[[The water]] in this bottle is cold.', tr: 'Bu şişedeki [[su]] soğuk.' },
        ],
        not: '[[the]] tekil, çoğul ve sayılamaz tüm isimlerle aynı biçimde kullanılır.',
      },
      {
        baslik: '"the" ne zaman kullanılır? Üç ana durum',
        metin: 'Bir ismin başına [[the]] gelmesi gereken durumlar temelde üç grupta toplanır. Birincisi [[daha önce sözü geçen]] şeylerdir: bir nesneden ilk kez bahsederken [[a / an]], ikinci kez bahsederken artık bilindiği için [[the]] kullanırız. İkincisi [[ortamdan dolayı belli olan]] şeylerdir: aynı odadayken "kapı", "ışık", "mutfak" ya da aynı şehirdeyken "istasyon", "havaalanı" dediğinde herkes hangisini kastettiğini bilir.\n\nÜçüncüsü ise dünyada ya da içinde bulunduğumuz bağlamda [[tek olan]] şeylerdir. Güneş, ay, gökyüzü, internet ya da bir ülkenin başkenti tek olduğu için genellikle [[the]] ile kullanılır.',
        ornekler: [
          { en: 'I saw a cat outside. [[The cat]] was very friendly.', tr: 'Dışarıda bir kedi gördüm. [[Kedi]] çok cana yakındı.' },
          { en: 'She is in [[the kitchen]] making tea.', tr: '[[Mutfakta]] çay demliyor.' },
          { en: '[[The sun]] is shining brightly today.', tr: 'Bugün [[güneş]] parlak bir şekilde parlıyor.' },
          { en: 'Ankara is [[the capital]] of Turkey.', tr: 'Ankara Türkiye\'nin [[başkentidir]].' },
        ],
        not: 'İlk bahiste [[a / an]], ikinci bahiste ve ortamda belli ya da tek olan şeylerde [[the]] gelir.',
      },
      {
        baslik: '"a / an" ile "the" arasındaki anlam farkı',
        metin: 'Aynı cümlede [[a / an]] yerine [[the]] kullanmak anlamı tamamen değiştirebilir. [[a / an]] "hangisi olduğu önemli değil, herhangi biri" demektir. [[the]] ise "ikimizin de bildiği, belirli olan o tek şey" demektir. Bu farkı günlük örneklerle karşılaştırmak konuyu kalıcı olarak oturtur.\n\nÖrneğin "Can you give me a pen?" dediğinde masadaki ya da çantadaki herhangi bir kalemi istersin. Ama "Can you give me the pen?" dediğinde ikinizin de gözünün önünde duran ya da az önce sözü geçen belirli kalemi kastetmiş olursun. Aynı mantık kişi ve yerler için de geçerlidir.',
        ornekler: [
          { en: 'I need [[a]] new jacket. (Herhangi bir ceket)', tr: 'Yeni [[bir]] cekete ihtiyacım var.' },
          { en: 'I bought [[the]] jacket we saw yesterday. (Belirli ceket)', tr: 'Dün gördüğümüz [[ceketi]] aldım.' },
          { en: 'Let\'s go to [[a]] restaurant tonight. (Herhangi bir restoran)', tr: 'Bu akşam [[bir]] restorana gidelim.' },
          { en: 'Let\'s go to [[the]] restaurant near the station. (Belli restoran)', tr: 'İstasyonun yanındaki [[restorana]] gidelim.' },
        ],
        not: 'Herhangi biri = [[a / an]]; ikimizin de bildiği belirli olan = [[the]].',
      },
      {
        baslik: 'Özel kullanımlar ve sık yapılan hatalar',
        metin: '[[the]] bazı sabit yapılarda neredeyse her zaman kullanılır. "En iyi, en uzun" gibi [[en üstünlük (superlative)]] sıfatlarının önünde ([[the best]], [[the biggest]]) ve "birinci, ikinci" gibi [[sıra sayılarında]] ([[the first]], [[the second]]) [[the]] unutulmamalıdır. Ayrıca müzik aletlerinden söz ederken [[play the guitar]], [[play the piano]] gibi ifadelerde [[the]] kullanılır.\n\nEn sık yapılan hata ise çoğu ülke, şehir ve kişi adının başına [[the]] koymaktır. "the Turkey", "the Istanbul" veya "the Ali" yanlıştır. Ancak içinde [[States]], [[Kingdom]], [[Republic]] gibi kelimeler geçen ya da çoğul olan ülke adları [[the]] alır: [[the United States]], [[the UK]], [[the Netherlands]].',
        ornekler: [
          { en: 'This is [[the best]] film I have ever seen.', tr: 'Bu şimdiye kadar izlediğim [[en iyi]] film.' },
          { en: 'He lives on [[the second]] floor.', tr: '[[İkinci]] katta oturuyor.' },
          { en: 'She can play [[the piano]] very well.', tr: 'Çok iyi [[piyano]] çalabiliyor.' },
          { en: 'They travelled to [[the United States]] and France.', tr: '[[Amerika Birleşik Devletleri]]\'ne ve Fransa\'ya seyahat ettiler.' },
        ],
        not: '[[the best]], [[the first]] gibi yapılarda [[the]] gerekir; çoğu ülke ve şehir adında gelmez.',
      },
      {
        baslik: 'Kısa özet',
        metin: '[[the]] kullanıp kullanmayacağına karar verirken kendine tek bir soru sor: "Karşımdaki kişi tam olarak hangi nesneden, kişiden ya da yerden bahsettiğimi biliyor mu?" Cevabın evetse, yani bu şey daha önce geçtiyse, ortamdan belliyse, yanında onu netleştiren bir bilgi varsa ya da dünyada tekse [[the]] kullan.\n\nEğer bahsettiğin şey karşındaki kişi için yeni ve belirsizse, tekil sayılabilir isimde [[a / an]] seçersin. Çoğul ya da sayılamaz isimlerle genel konuşurken ise [[the]] kullanılmaz; bu ayrımı da bir sonraki artikelsiz kullanım dersinde ayrıntılı göreceksin.',
        ornekler: [
          { en: 'Turn off [[the light]] before you leave.', tr: 'Çıkmadan önce [[ışığı]] kapat.' },
          { en: '[[The teacher]] gave us a lot of homework.', tr: '[[Öğretmen]] bize çok ödev verdi.' },
          { en: 'Where is [[the nearest]] bus stop?', tr: '[[En yakın]] otobüs durağı nerede?' },
          { en: 'I love [[the colour]] of your coat.', tr: 'Montunun [[rengine]] bayıldım.' },
        ],
        not: 'Altın soru: "Karşımdaki kişi hangisinden söz ettiğimi biliyor mu?" Evetse [[the]] koy.',
      },
    ],
  },
  'artikelsiz': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Türkçeden gelen tuzak: genel anlamda artikel yok',
        metin: 'Türkçede "Müziği çok severim", "Kahveyi şekersiz içerim" ya da "Kedileri severim" dediğimizde ismin sonuna [[-i]] eki koyarız. Türkçe konuşanlar bu eki İngilizceye taşırken neredeyse refleks olarak ismin başına [[the]] ekler ve "I love the music" gibi cümleler kurar.\n\nOysa İngilizcede kural çok nettir: bir türden, maddeden ya da kavramdan [[genel olarak]] bahsederken ismin başına hiçbir artikel ([[a]], [[an]], [[the]]) gelmez. Buna [[artikelsiz kullanım]] (zero article) denir. Yani "genel olarak müzik", "genel olarak bütün kediler" ya da "genel olarak kahve" derken isim tamamen artikelsiz yazılır.',
        ornekler: [
          { en: 'I love [[music]].', tr: '[[Müziği]] severim.' },
          { en: '[[Cats]] are very independent animals.', tr: '[[Kediler]] çok bağımsız hayvanlardır.' },
          { en: '[[Coffee]] helps me wake up in the morning.', tr: '[[Kahve]] sabah uyanmama yardımcı olur.' },
          { en: '[[Life]] is full of surprises.', tr: '[[Hayat]] sürprizlerle doludur.' },
        ],
        not: 'Genel konuşurken Türkçedeki [[-i]] ekine aldanıp başa [[the]] koyma.',
      },
      {
        baslik: 'Hangi isimler genel anlamda artikelsizdir?',
        metin: 'Genel anlamda artikelsiz kullanılabilen isimler iki gruba ayrılır. Birinci grup [[çoğul sayılabilir isimlerdir]]: [[books]], [[children]], [[cars]], [[teachers]] gibi. "Books are expensive nowadays" dediğimizde genel olarak kitaplardan bahsederiz. İkinci grup ise [[sayılamaz isimlerdir]]: [[water]], [[time]], [[money]], [[information]], [[happiness]], [[sugar]] gibi.\n\nBurada gözden kaçırılmaması gereken önemli bir sınır vardır: [[tekil sayılabilir]] bir isim genel anlamda bile çıplak bırakılmaz. "Dog is loyal" yanlıştır. Genel bir ifade kurmak için ismi ya çoğul ve artikelsiz yaparsın ([[Dogs are loyal]]) ya da tekil kullanıp başına [[a / an]] koyarsın ([[A dog is loyal]]).',
        ornekler: [
          { en: '[[Children]] learn languages quickly.', tr: '[[Çocuklar]] dilleri hızlı öğrenir.' },
          { en: '[[Water]] is essential for all living things.', tr: '[[Su]] tüm canlılar için gereklidir.' },
          { en: '[[Money]] cannot buy [[happiness]].', tr: '[[Para]] [[mutluluğu]] satın alamaz.' },
          { en: '[[Smartphones]] have changed how we communicate.', tr: '[[Akıllı telefonlar]] iletişim kurma biçimimizi değiştirdi.' },
        ],
        not: 'Artikelsiz genel kullanım yalnızca [[çoğul]] ve [[sayılamaz]] isimler için geçerlidir.',
      },
      {
        baslik: 'Genel mi, belirli mi? "the" ile keskin fark',
        metin: 'Aynı kelime bir cümlede artikelsiz, hemen yanındaki başka bir cümlede [[the]] ile kullanılabilir. Belirleyici olan, o kelimenin genel bütünlüğü mü yoksa belirli bir bölümü mü anlattığıdır. İsmin yanında [[in this film]], [[on the table]], [[you made]] veya [[of this city]] gibi onu sınırlandıran bir ifade varsa, artık genel olmaktan çıkar ve [[the]] alır.\n\nÖrneğin [[I love music]] tüm müzik türlerini kapsayan genel bir ifadedir. Ama [[The music in this film is sad]] dediğinde yalnızca bu filmdeki müzikten söz ettiğin için [[the]] şarttır. Bu ikili karşılaştırma, artikelsiz kullanım ile [[the]] arasındaki çizgiyi kristal netliğinde gösterir.',
        ornekler: [
          { en: 'I love [[music]]. / [[The music]] in this film is sad.', tr: '[[Müziği]] severim. / Bu filmdeki [[müzik]] hüzünlü.' },
          { en: '[[Coffee]] is grown in Brazil. / [[The coffee]] you made is great.', tr: '[[Kahve]] Brezilya\'da yetişir. / Yaptığın [[kahve]] harika.' },
          { en: '[[People]] need clean air. / [[The people]] in my office are kind.', tr: '[[İnsanlar]] temiz havaya ihtiyaç duyar. / Ofisimdeki [[insanlar]] nazik.' },
          { en: '[[History]] is fascinating. / [[The history]] of this town is rich.', tr: '[[Tarih]] büyüleyicidir. / Bu kasabanın [[tarihi]] zengindir.' },
        ],
        not: 'İsmi daraltan bir bilgi ([[in this...]], [[that you...]], [[of...]]) varsa genel olmaktan çıkar ve [[the]] alır.',
      },
      {
        baslik: 'Artikelsiz kullanılan yaygın kategoriler',
        metin: 'Genel çoğul ve sayılamaz isimlerin dışında, İngilizcede günlük hayatta sürekli artikelsiz kullanılan sabit gruplar vardır. Öğün adları ([[have breakfast]], [[eat lunch]], [[make dinner]]), sporlar ([[play football]], [[play tennis]]), diller ve okul dersleri ([[speak English]], [[study biology]]) genel olarak artikelsizdir. Ayrıca [[by]] ile kurulan ulaşım ifadelerinde de artikel gelmez: [[by bus]], [[by train]], [[by plane]], [[on foot]].\n\nBir diğer önemli grup da [[go to school]], [[be in hospital]], [[go to bed]], [[at work]], [[at home]] gibi amaç odaklı yer ifadeleridir. Öğrenci olarak okula giderken [[go to school]] deriz; ama sadece bina olarak okulu ziyaret eden bir veli için [[go to the school]] kullanılır.',
        ornekler: [
          { en: 'We usually have [[breakfast]] at eight o\'clock.', tr: 'Genellikle saat sekizde [[kahvaltı]] yaparız.' },
          { en: 'She goes to [[work]] by [[bus]] every morning.', tr: 'Her sabah [[işe]] [[otobüsle]] gider.' },
          { en: 'My brother speaks [[English]] and plays [[basketball]].', tr: 'Kardeşim [[İngilizce]] konuşur ve [[basketbol]] oynar.' },
          { en: 'The kids go to [[school]] at nine and go to [[bed]] at ten.', tr: 'Çocuklar dokuzda [[okula]] gider ve onda [[yatağa]] girer.' },
        ],
        not: 'Öğünler, sporlar, diller, [[by + ulaşım]] ve [[at home / at work / go to bed]] artikelsiz kullanılır.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'B1 düzeyinde bile en sık görülen hata, soyut kavramların ve genel ifadelerin önüne [[the]] koymaktır: "The life is short", "I like the chocolate", "The technology develops fast" gibi cümleler yerine [[Life is short]], [[I like chocolate]] ve [[Technology develops fast]] denmelidir. İkinci yaygın hata ise ulaşım ve öğün ifadelerine gereksiz [[the]] eklemektir: "by the train" değil [[by train]], "have the dinner" değil [[have dinner]].\n\nKısa özet: Çoğul ya da sayılamaz bir isimle genel konuşuyorsan artikel koyma. Onu belirli bir yer, zaman ya da kişiyle sınırlandırdığın anda [[the]] ekle. Bu iki adımı uygularsan artikel seçimlerin çok daha doğal olacaktır.',
        ornekler: [
          { en: '[[Time]] is more valuable than [[money]].', tr: '[[Zaman]] [[paradan]] daha değerlidir.' },
          { en: 'I went there [[by train]].', tr: 'Oraya [[trenle]] gittim.' },
          { en: 'We had [[dinner]] at seven.', tr: 'Saat yedide [[akşam yemeği]] yedik.' },
          { en: '[[The dinner]] we had last night was amazing. (Belirli yemek)', tr: 'Dün gece yediğimiz [[akşam yemeği]] harikaydı.' },
        ],
        not: 'Genel kavram = artikel yok; sınırlandırılmış belirli örnek = [[the]].',
      },
    ],
  },
  'much_many': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Türkçede tek "çok", İngilizcede iki seçim',
        metin: 'Türkçede "çok kitap", "çok arkadaş", "çok su" ve "çok zaman" derken hepsinde aynı "çok" kelimesini kullanırız. İsmin tek tek sayılıp sayılamaması Türkçede bu kelimeyi değiştirmez. İngilizcede ise miktar belirtirken ilk baktığımız şey ismin [[sayılabilir]] mi yoksa [[sayılamaz]] mı olduğudur.\n\nTek tek "bir, iki, üç" diye sayabildiğimiz çoğul isimlerle [[many]] kullanılır. Tek tek sayamadığımız sıvılar, maddeler ve soyut kavramlarla ise [[much]] kullanılır. Bu ayrımı baştan net biçimde kavramak yalnızca [[much / many]] konusunu değil, [[a few / a little]] gibi diğer miktar ifadelerini de kolaylaştırır.',
        ornekler: [
          { en: 'There aren\'t [[many books]] on the shelf.', tr: 'Rafta [[çok kitap]] yok.' },
          { en: 'We don\'t have [[much water]] left.', tr: 'Çok [[suyumuz]] kalmadı.' },
          { en: 'Do you have [[many friends]] in this city?', tr: 'Bu şehirde [[çok arkadaşın]] var mı?' },
          { en: 'I don\'t have [[much time]] today.', tr: 'Bugün [[çok zamanım]] yok.' },
        ],
        not: 'Sayılabilir çoğul isimlerle [[many]], sayılamaz isimlerle [[much]] kullanılır.',
      },
      {
        baslik: 'Sayılabilir mi, sayılamaz mı? Temel ayrım',
        metin: 'Bir ismin sayılabilir olup olmadığını anlamanın yolu basittir: önüne sayı koyup çoğul yapabiliyorsan sayılabilirdir. [[one book, two books]], [[one apple, three apples]], [[one person, many people]] örneklerinde olduğu gibi [[many]] sonrasında gelen isim mutlaka [[çoğul]] olmalıdır.\n\nSayılamaz isimler ise tekil biçimde kalır ve sonuna [[-s]] almaz. Su ([[water]]), süt ([[milk]]), şeker ([[sugar]]), zaman ([[time]]) gibi kelimeler Türkçede de sezgiseldir. Ancak dikkat et: [[money]] (para), [[homework]] (ödev), [[information]] (bilgi), [[advice]] (tavsiye), [[bread]] (ekmek) ve [[luggage]] (bagaj) İngilizcede [[sayılamaz]] kabul edilir ve bu yüzden [[much]] ile kullanılır.',
        ornekler: [
          { en: 'How [[many people]] came to the party?', tr: 'Partiye kaç [[kişi]] geldi?' },
          { en: 'She doesn\'t have [[much homework]] tonight.', tr: 'Bu gece [[çok ödevi]] yok.' },
          { en: 'We didn\'t get [[much information]] about the delay.', tr: 'Gecikme hakkında [[çok bilgi]] alamadık.' },
          { en: 'There aren\'t [[many chairs]] in this room.', tr: 'Bu odada [[çok sandalye]] yok.' },
        ],
        not: '[[money]], [[homework]], [[information]], [[advice]] ve [[bread]] İngilizcede sayılamazdır; [[much]] alır.',
      },
      {
        baslik: '"How many?" ve "How much?" ile soru sormak',
        metin: 'Bir şeyin sayısını ya da miktarını sorarken de aynı ayrımı uygularız. Sayılabilen nesneler için "Kaç tane?" anlamında [[How many + çoğul isim]] kalıbı kullanılır. Sayılamayan maddeler ve kavramlar için ise "Ne kadar?" anlamında [[How much + sayılamaz isim]] seçilir.\n\nGünlük hayatta en sık kullanacağın kalıplardan biri fiyat sormaktır. Para İngilizcede sayılamaz bir kavram olduğu için bir ürünün fiyatını sorarken genellikle [[How much]] kullanılır. Tekil bir ürün için [[How much is this?]], çoğul ürünler için [[How much are these?]] ya da genel olarak [[How much does it cost?]] denir.',
        ornekler: [
          { en: '[[How many]] languages do you speak?', tr: '[[Kaç]] dil konuşuyorsun?' },
          { en: '[[How much]] sugar do you take in your tea?', tr: 'Çayına [[ne kadar]] şeker atarsın?' },
          { en: '[[How much]] is this jacket?', tr: 'Bu ceket [[ne kadar]]?' },
          { en: '[[How many]] bottles of water do we need?', tr: '[[Kaç]] şişe suya ihtiyacımız var?' },
        ],
        not: 'Kaç tane = [[How many + çoğul]]; Ne kadar / Fiyat = [[How much]].',
      },
      {
        baslik: 'Olumlu cümlede ince nokta: "a lot of" ve "too / so"',
        metin: 'A2 düzeyinde öğrenilmesi gereken çok faydalı bir kullanım detayı vardır: [[much]] ve [[many]] günlük İngilizcede en çok [[olumsuz]] ve [[soru]] cümlelerinde kullanılır. Olumlu bir düz cümlede tek başına "I have much money" ya da "I drank much water" demek doğal durmaz. Olumlu cümlede "çok" anlamı için hem sayılabilir hem sayılamaz isimlerle [[a lot of]] çok daha yaygındır.\n\nAncak olumlu cümlede [[too]] ("aşırı, gereğinden fazla") veya [[so]] ("o kadar çok") kelimeleriyle birlikte [[too much]], [[too many]], [[so much]] ve [[so many]] kullanmak tamamen doğal ve çok sıktır. Ayrıca [[many]] olumlu cümlede resmi yazılarda tek başına da görülebilir.',
        ornekler: [
          { en: 'She has [[a lot of]] money. (Doğal olumlu cümle)', tr: 'Onun [[çok]] parası var.' },
          { en: 'There is [[too much]] salt in this soup.', tr: 'Bu çorbada [[gereğinden fazla]] tuz var.' },
          { en: 'There were [[so many]] people at the concert!', tr: 'Konserde [[o kadar çok]] insan vardı ki!' },
          { en: 'I don\'t drink [[much]] coffee in the evening.', tr: 'Akşamları [[çok]] kahve içmem.' },
        ],
        not: 'Olumlu düz cümlede [[much]] yerine [[a lot of]] kullan; [[too much / too many]] ise her yerde doğaldır.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'En yaygın hata, Türkçede sayabildiğimiz ama İngilizcede sayılamaz olan kelimeleri çoğul yapıp [[many]] ile kullanmaktır. "many moneys", "How many homework?" ya da "many informations" yanlıştır; doğrusu [[much money]], [[How much homework?]] ve [[much information]] biçimindedir. Bir diğer sık hata, [[How many]] sonrasında ismi tekil bırakmaktır: "How many book?" değil [[How many books?]] denmelidir.\n\nKısa özet: Sayabiliyorsan [[many]] + çoğul isim ([[How many books?]]). Sayamıyorsan [[much]] + tekil sayılamaz isim ([[How much water?]]). Olumlu düz cümlelerde ise emin değilsen her iki grupla da çalışan [[a lot of]] kurtarıcı seçimindir.',
        ornekler: [
          { en: 'How [[many books]] did you read?', tr: '[[Kaç kitap]] okudun?' },
          { en: 'I don\'t have [[much money]].', tr: '[[Çok param]] yok.' },
          { en: 'How [[much time]] do we have left?', tr: '[[Ne kadar zamanımız]] kaldı?' },
          { en: 'They have [[a lot of]] free time on Sundays.', tr: 'Pazar günleri [[çok]] boş zamanları oluyor.' },
        ],
        not: '[[How many]] + çoğul isim; [[How much]] + sayılamaz isim (ek almaz).',
      },
    ],
  },
  'some_any': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Cümlenin türüne göre "some" ve "any"',
        metin: 'Türkçede miktarı tam belli olmayan şeyler için "biraz süt", "birkaç elma", "bazı kitaplar" ya da olumsuzda "hiç ekmek" gibi farklı kelimeler kullanırız. İngilizcede [[some]] ve [[any]] seçiminde baktığımız temel ölçüt, cümlenin [[olumlu]], [[olumsuz]] ya da [[soru]] olmasıdır.\n\nTemel kural oldukça açıktır: [[olumlu]] cümlelerde [[some]] ("biraz, birkaç, bazı"), [[olumsuz]] cümlelerde ve normal [[soru]] cümlelerinde ise [[any]] ("hiç") kullanılır. Bu basit kural günlük konuşmaların büyük bölümünü kapsar ve [[some / any]] seçerken sana sağlam bir başlangıç noktası verir.',
        ornekler: [
          { en: 'There\'s [[some]] milk in the fridge.', tr: 'Buzdolabında [[biraz]] süt var.' },
          { en: 'I bought [[some]] apples from the market.', tr: 'Pazardan [[birkaç]] elma aldım.' },
          { en: 'There isn\'t [[any]] bread left at home.', tr: 'Evde [[hiç]] ekmek kalmadı.' },
          { en: 'Do you have [[any]] questions?', tr: '[[Hiç]] sorunuz var mı?' },
        ],
        not: 'Temel kural: olumlu = [[some]]; olumsuz ve normal soru = [[any]].',
      },
      {
        baslik: 'Hem sayılabilir çoğul hem sayılamaz isimlerle kullanım',
        metin: '[[some]], [[any]] ve [[a lot of]] kullanırken büyük bir rahatlık vardır: üçü de hem [[sayılabilir çoğul]] isimlerle hem de [[sayılamaz]] isimlerle kullanılabilir. Yani [[much / many]] konusunda olduğu gibi her seferinde ayrı kelime seçmen gerekmez. [[some milk]] (sayılamaz) da doğrudur, [[some eggs]] (sayılabilir çoğul) da doğrudur.\n\nTek dikkat etmen gereken nokta şudur: [[some]], [[any]] ve [[a lot of]] sayılabilir bir isimle kullanıldığında o isim genellikle [[çoğul]] olur. "I have some apple" ya da "There isn\'t any chair" yerine [[some apples]] ve [[any chairs]] denir. Tek bir sayılabilir nesne için zaten [[a / an]] kullanılır.',
        ornekler: [
          { en: 'We need [[some]] sugar and [[some]] lemons.', tr: '[[Biraz]] şekere ve [[birkaç]] limona ihtiyacımız var.' },
          { en: 'Are there [[any]] empty seats on the bus?', tr: 'Otobüste [[hiç]] boş koltuk var mı?' },
          { en: 'She doesn\'t have [[any]] free time this week.', tr: 'Bu hafta [[hiç]] boş zamanı yok.' },
          { en: 'There are [[a lot of]] tourists here in summer.', tr: 'Yazın burada [[çok]] turist oluyor.' },
        ],
        not: '[[some]], [[any]] ve [[a lot of]] sayılamaz isimle tekil, sayılabilir isimle genellikle [[çoğul]] kullanılır.',
      },
      {
        baslik: 'Büyük istisna: teklif ve ricalarda "some"',
        metin: 'Soru cümlelerinde normalde [[any]] kullandığımızı gördük. Örneğin bilgi almak için "Evde hiç kahve var mı?" derken [[Is there any coffee at home?]] sorarız; çünkü cevabın evet mi hayır mı olacağını bilmeyiz.\n\nFakat iki özel soru türünde [[any]] yerine [[some]] kullanılır: birine bir şey [[ikram (teklif)]] ederken ve birinden bir şey [[rica]] ederken. Çünkü bu sorularda aklımızda belirli bir şey vardır ve karşı taraftan "evet" cevabı bekleriz. [[Would you like some tea?]] ("Biraz çay ister misin?") ve [[Can I have some water?]] ("Biraz su alabilir miyim?") bu istisnanın en sık kullanılan örnekleridir.',
        ornekler: [
          { en: 'Would you like [[some]] coffee?', tr: '[[Biraz]] kahve ister misin? (Teklif)' },
          { en: 'Can I have [[some]] more soup, please?', tr: '[[Biraz]] daha çorba alabilir miyim lütfen? (Rica)' },
          { en: 'Could you lend me [[some]] money until Friday?', tr: 'Cumaya kadar bana [[biraz]] borç para verebilir misin? (Rica)' },
          { en: 'Do you want [[some]] help with those bags?', tr: 'O çantalar için [[biraz]] yardım ister misin? (Teklif)' },
        ],
        not: 'Bilgi sorusunda [[any]], ama teklif ([[Would you like...]]) ve ricada ([[Can I have...]]) [[some]] kullanılır.',
      },
      {
        baslik: '"a lot of" ve çift olumsuzluk tuzağı',
        metin: 'Miktarın az değil de fazla olduğunu anlatırken olumlu cümlede [[a lot of]] çok sık kullanılır. Hem [[There is a lot of traffic]] gibi sayılamaz isimlerle hem de [[He has a lot of books]] gibi sayılabilir çoğul isimlerle rahatça gider. Günlük konuşmada bunun daha samimi bir alternatifi olan [[lots of]] da aynı anlamı taşır.\n\nTürkçe konuşanların çok sık düştüğü bir tuzak ise [[çift olumsuzluktur]]. Türkçede "Hiç param yok" derken iki olumsuz öğeyi yan yana kullanırız. İngilizcede tek bir cümlede iki olumsuzluk kullanılmaz. Fiil zaten olumsuzsa ([[don\'t]], [[isn\'t]], [[haven\'t]]) ardından [[no]] değil [[any]] gelir: [[I don\'t have any money]]. Eğer [[no]] kullanacaksan fiil olumlu kalır: [[I have no money]].',
        ornekler: [
          { en: 'There is [[a lot of]] snow on the mountains.', tr: 'Dağlarda [[çok]] kar var.' },
          { en: 'I [[don\'t have any]] money with me.', tr: 'Yanımda [[hiç]] param [[yok]].' },
          { en: 'I [[have no]] money with me.', tr: 'Yanımda [[hiç]] param [[yok]].' },
          { en: 'She doesn\'t eat [[a lot of]] fast food.', tr: '[[Çok]] hazır yemek yemez.' },
        ],
        not: 'İngilizcede çift olumsuzluk olmaz: "don\'t have no" yanlış; [[don\'t have any]] veya [[have no]] doğrudur.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'Bu konuda en sık karşılaşılan dört hata şunlardır: olumsuz cümlede [[some]] kullanmak ("I don\'t have some time"), çift olumsuzluk kurmak ("There isn\'t no milk"), teklif ve ricalarda [[any]] kullanmak ("Would you like any tea?") ve sayılabilir ismi tekil bırakmak ("I bought some book"). Bu dört noktayı bildiğinde hata payın büyük ölçüde ortadan kalkar.\n\nKısa özet: Olumlu cümlede [[some]], olumsuzda ve normal soruda [[any]] kullan. Birine ikramda bulunurken ya da bir şey rica ederken soruda [[some]] seç. Çok miktardan söz ederken ise hem çoğul hem sayılamaz isimlerle çalışan [[a lot of]] kalıbını rahatlıkla kullanabilirsin.',
        ornekler: [
          { en: 'I don\'t have [[any]] brothers.', tr: '[[Hiç]] erkek kardeşim yok.' },
          { en: 'She bought [[some]] flowers.', tr: '[[Birkaç]] çiçek aldı.' },
          { en: 'Could I have [[some]] salt, please? (Rica)', tr: '[[Biraz]] tuz alabilir miyim lütfen?' },
          { en: 'We still have [[a lot of]] work to do.', tr: 'Hâlâ yapacak [[çok]] işimiz var.' },
        ],
        not: 'Olumlu ve ikram/rica = [[some]]; olumsuz ve bilgi sorusu = [[any]]; çok miktar = [[a lot of]].',
      },
    ],
  },
  'few_little': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Az Miktarı Neden İki Farklı Yolla Anlatırız?',
        metin: 'Günlük hayatta her zaman "çok" ya da "hiç" demeyiz; çoğu zaman elimizde az miktarda bir şey vardır. Türkçede bu durumu anlatmak için sayabildiğimiz şeylerde "birkaç", sayamadığımız şeylerde ise "biraz" deriz. Örneğin "birkaç arkadaş" ve "biraz su" ifadeleri kulağımıza son derece doğal gelir.\n\nİngilizcede bu ayrım [[a few]] ve [[a little]] kalıplarıyla yapılır. Ancak İngilizcede Türkçede tek kelimeyle kolayca verilemeyen ince bir katman daha vardır: başındaki [[a]] kelimesini kaldırıp sadece [[few]] veya [[little]] dediğinde, cümle bir anda "yetersiz, neredeyse hiç yok" gibi olumsuz bir tona bürünür. Bu dersi iyi kavramak hem miktarı doğru söylemenizi hem de konuşmanıza istediğiniz duyguyu katmanızı sağlar.',
        ornekler: [
          { en: 'I have [[a few]] close friends in this city.', tr: 'Bu şehirde [[birkaç]] yakın arkadaşım var.' },
          { en: 'We still have [[a little]] time before the train leaves.', tr: 'Tren kalkmadan önce hâlâ [[biraz]] zamanımız var.' },
          { en: 'He has [[few]] friends, so he often feels lonely.', tr: '[[Çok az]] arkadaşı var, bu yüzden sık sık yalnız hissediyor.' },
          { en: 'There is [[little]] hope of finding the lost key.', tr: 'Kayıp anahtarı bulmak için [[neredeyse hiç]] umut yok.' },
        ],
        not: 'Önce ismin sayılabilir mi sayılamaz mı olduğuna, sonra cümlenin olumlu mu olumsuz mu bir his verdiğine bak: [[a few / a little]] olumlu, [[few / little]] olumsuzdur.',
      },
      {
        baslik: 'Sayılabilir ve Sayılamaz İsimlerle Doğru Seçim',
        metin: 'Doğru kalıbı seçmenin ilk adımı, arkasından gelen isme bakmaktır. Tane tane sayabildiğimiz ve çoğul yapabildiğimiz isimlerle [[a few]] veya [[few]] kullanılır. Bu kalıplardan sonra gelen isim mutlaka [[çoğul]] hâlde olmalıdır: "a few books", "a few days", "a few questions" gibi.\n\nSıvılar, maddeler ve soyut kavramlar gibi tek tek sayılamayan isimlerle ise [[a little]] veya [[little]] kullanılır. Sayılamaz isimler çoğul eki almaz. Burada Türkçeyle küçük bir farka dikkat etmek gerekir: Türkçede "paralar", "bilgiler", "tavsiyeler" diyebilsek de İngilizcede [[money]], [[information]], [[advice]] ve genel anlamdaki [[time]] sayılamaz kabul edilir. Bu yüzden bunlarla daima [[little]] grubu seçilir.',
        ornekler: [
          { en: 'She asked [[a few]] good [[questions]] during the meeting.', tr: 'Toplantı sırasında [[birkaç]] iyi [[soru]] sordu.' },
          { en: 'Could you give me [[a little]] [[advice]] about this job?', tr: 'Bu iş hakkında bana [[biraz]] [[tavsiye]] verebilir misin?' },
          { en: 'I need [[a few]] [[minutes]] to finish this email.', tr: 'Bu e-postayı bitirmek için [[birkaç]] [[dakikaya]] ihtiyacım var.' },
          { en: 'They have [[a little]] [[money]] saved for the summer holiday.', tr: 'Yaz tatili için biriktirdikleri [[biraz]] [[para]] var.' },
        ],
        not: '[[a few]] + sayılabilir çoğul isim; [[a little]] + sayılamaz tekil isim. [[money]] ve [[information]] daima sayılamazdır.',
      },
      {
        baslik: 'Başındaki "a" Harfi Duyguyu Nasıl Değiştirir?',
        metin: 'Aynı miktardan söz ediyor olsanız bile [[a]] kullanıp kullanmamanız dinleyicide bambaşka bir izlenim yaratır. [[a few]] ve [[a little]] bardağın dolu tarafına bakar; "az ama işimizi görür, yok değil" anlamı taşır. Türkçeye genellikle "birkaç" ve "biraz" diye çevrilir.\n\nBaşında [[a]] olmayan [[few]] ve [[little]] ise bardağın boş tarafını vurgular; "beklenenden az, yetmiyor, neredeyse yok" demektir. Günlük konuşmada yalın [[few]] ve [[little]] bazen kulağa biraz resmî gelebilir. Bu yüzden insanlar konuşurken olumsuz anlamı güçlendirmek için sık sık [[very few]] ve [[very little]] kalıplarını ya da [[not many]] ve [[not much]] yapılarını tercih eder.',
        ornekler: [
          { en: 'I know [[a few]] words in Spanish, so I can order food.', tr: 'İspanyolcada [[birkaç]] kelime biliyorum, bu yüzden yemek sipariş edebilirim.' },
          { en: 'I know [[very few]] words in Spanish, so I can\'t read the menu.', tr: 'İspanyolcada [[çok az]] kelime biliyorum, bu yüzden menüyü okuyamıyorum.' },
          { en: 'There is [[a little]] milk left; it\'s enough for two coffees.', tr: '[[Biraz]] süt kalmış; iki kahve için yeterli.' },
          { en: 'There is [[little]] milk left; we need to buy more today.', tr: '[[Çok az]] süt kalmış; bugün daha fazla almamız gerekiyor.' },
        ],
        not: '[[only a few]] ve [[only a little]] kalıpları ise "sadece birkaç / sadece biraz" diyerek azlığı vurgular: [[Only a few]] people came.',
      },
      {
        baslik: 'Sık Yapılan Hatalar',
        metin: 'Bu konuda Türkçeden İngilizceye geçerken yapılan ilk büyük hata, sayılabilir ve sayılamaz grupları karıştırmaktır. Özellikle "biraz" yerine sayılabilir bir ismin önüne [[a little]] koymak ya da [[money]] gibi sayılamaz bir isimle [[a few]] kullanmak çok yaygındır. İkinci sık hata ise [[a few]] sonrasında ismi tekil bırakmaktır; Türkçede "birkaç gün" derken "-ler" eki koymadığımız için İngilizcede de "-s" ekini unutabiliyoruz.\n\nÜçüncü önemli hata ise [[a]] harfini gereksiz sanıp atlamaktır. "Biraz İngilizce biliyorum" demek isterken "I speak little English" dersen, karşınızdaki kişi sizin neredeyse hiç İngilizce konuşamadığınızı anlar. Olumlu anlam için [[a little]] demeniz gerekir.',
        ornekler: [
          { en: '✗ Wrong: I have a few money. → ✓ Right: I have [[a little money]].', tr: 'Yanlış yerine: [[Biraz]] param var.' },
          { en: '✗ Wrong: Wait a few minute. → ✓ Right: Wait [[a few minutes]].', tr: 'Yanlış yerine: [[Birkaç dakika]] bekle.' },
          { en: '✗ Wrong: She has a little friends here. → ✓ Right: She has [[a few friends]] here.', tr: 'Yanlış yerine: Burada [[birkaç arkadaşı]] var.' },
          { en: '✗ Wrong: I speak little German, so I can help. → ✓ Right: I speak [[a little German]], so I can help.', tr: 'Yanlış yerine: [[Biraz Almanca]] konuşuyorum, bu yüzden yardım edebilirim.' },
        ],
        not: 'Türkçede "birkaç arkadaş" tekil görünür ama İngilizcede [[a few]] her zaman çoğul isim ister: [[a few friends]].',
      },
      {
        baslik: 'İnce Noktalar ve Kısa Özet',
        metin: 'İngilizcede [[little]] kelimesinin iki farklı görevi olduğunu bilmek kafa karışıklığını önler. Miktar bildirirken sayılamaz isimlerle gelir ("a little sugar"). Ancak sayılabilir tekil bir ismin önüne geldiğinde "küçük" anlamında sıfat olur: [[a little boy]] (küçük bir çocuk) veya [[a little house]] (küçük bir ev). Ayrıca [[a little]] ifadesi sıfatların ve fiillerin derecesini yumuşatmak için "biraz" anlamında da kullanılır: [[a little tired]] (biraz yorgun).\n\nÖzetle aklınızda iki basit soru tutun: İsim sayılabiliyor mu ve cümle olumlu mu? Sayılabilir çoğul isimlerle [[a few]] (olumlu) veya [[few]] (yetersiz); sayılamaz isimlerle [[a little]] (olumlu) veya [[little]] (yetersiz) kullan.',
        ornekler: [
          { en: 'I\'m [[a little]] tired after the long walk.', tr: 'Uzun yürüyüşten sonra [[biraz]] yorgunum.' },
          { en: 'They live in [[a little]] village near the sea.', tr: 'Deniz kenarında [[küçük bir]] köyde yaşıyorlar.' },
          { en: 'Can you speak [[a little]] more slowly, please?', tr: 'Lütfen [[biraz]] daha yavaş konuşabilir misin?' },
          { en: '[[Few]] students understood the last part of the text.', tr: 'Metnin son bölümünü [[çok az]] öğrenci anladı.' },
        ],
        not: '[[a little]] + sıfat ("biraz yorgun") kalıbında miktar değil derece bildirir; burada asla [[a few]] kullanılmaz.',
      },
    ],
  },
  'karsilastirma': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Türkçede Tek "Daha", İngilizcede İki Yol',
        metin: 'İki kişiyi, iki şehri ya da iki ürünü kıyaslamak günlük konuşmanın en temel parçalarından biridir. Türkçede işimiz çok rahattır; sıfat kısa da olsa uzun da olsa önüne sadece "daha" yazarız: "daha ucuz", "daha pahalı", "daha soğuk", "daha rahat".\n\nİngilizcede ise tüm sıfatların başına gelen tek bir "daha" kelimesi yoktur. Seçeceğin yol sıfatın uzunluğuna, yani hece sayısına bağlıdır. Kısa sıfatların sonuna [[-er]] eki gelir; uzun sıfatların ise önüne [[more]] kelimesi konur. İki şeyi birbirine bağlarken Türkçedeki "-den / -dan" anlamını vermek için [[than]] kelimesini kullanırız.',
        ornekler: [
          { en: 'This café is [[cheaper than]] the one near the station.', tr: 'Bu kafe istasyonun yanındakinden [[daha ucuz]].' },
          { en: 'The red jacket is [[more expensive than]] the blue one.', tr: 'Kırmızı ceket mavi olandan [[daha pahalı]].' },
          { en: 'Today is [[colder than]] yesterday.', tr: 'Bugün dünden [[daha soğuk]].' },
          { en: 'Reading a book is [[more relaxing than]] watching the news.', tr: 'Kitap okumak haber izlemekten [[daha dinlendirici]].' },
        ],
        not: 'Bu karşılaştırmada iki tarafı bağlayan kelime [[than]] olur; [[from]] ya da [[that]] kullanılmaz.',
      },
      {
        baslik: 'Kısa Sıfat mı, Uzun Sıfat mı?',
        metin: 'Hangi sıfata [[-er]], hangisine [[more]] geleceğini anlamak için sıfatın hece sayısına bakılır. Tek heceli düzenli sıfatların çoğu sonuna [[-er]] alır: [[tall → taller]], [[fast → faster]], [[short → shorter]].\n\nİki heceli olup sonu [[-y]] harfiyle biten sıfatlar da kısa sıfat gibi davranır; sondaki [[y]] düşer ve yerine [[-ier]] gelir: [[happy → happier]], [[easy → easier]], [[heavy → heavier]]. Bunun dışındaki iki heceli sıfatların çoğu ("modern", "careful", "boring") ve üç ya da daha fazla heceli sıfatlar ("beautiful", "comfortable", "interesting") genellikle değişmez; önlerine [[more]] alırlar.',
        ornekler: [
          { en: 'My new phone is [[faster than]] my old one.', tr: 'Yeni telefonum eskisinden [[daha hızlı]].' },
          { en: 'This exercise is [[easier than]] the first one.', tr: 'Bu alıştırma ilk alıştırmadan [[daha kolay]].' },
          { en: 'My bag is [[heavier than]] yours.', tr: 'Benim çantam seninkinden [[daha ağır]].' },
          { en: 'This sofa is [[more comfortable than]] the chair.', tr: 'Bu kanepe sandalyeden [[daha rahat]].' },
        ],
        not: 'Sonu [[-y]] ile biten iki heceli sıfatları unutma: [[busy → busier]], [[early → earlier]], [[funny → funnier]].',
      },
      {
        baslik: 'Yazım Kuralları ve Düzensiz Sıfatlar',
        metin: 'Kısa sıfatlara [[-er]] eklerken iki küçük yazım kuralı devreye girer. Birincisi, sıfat zaten [[-e]] ile bitiyorsa yalnızca [[-r]] eklenir: [[nice → nicer]], [[large → larger]]. İkincisi, tek heceli bir sıfat "tek sesli + tek sessiz" harfle bitiyorsa sondaki sessiz harf iki kez yazılır: [[big → bigger]], [[hot → hotter]], [[thin → thinner]]. Ancak sonu [[w]], [[x]] veya [[y]] ile bitenlerde harf ikilenmez ("new → newer").\n\nAyrıca İngilizcede çok sık kullanılan üç sıfat bu kuralların hiçbirine uymaz ve şekil değiştirir: [[good → better]] (daha iyi), [[bad → worse]] (daha kötü) ve [[far → farther / further]] (daha uzak). Bu üçlüyü kalıp olarak ezberlemek gerekir.',
        ornekler: [
          { en: 'August is usually [[hotter than]] June here.', tr: 'Burada ağustos genellikle hazirandan [[daha sıcak]] olur.' },
          { en: 'Her new flat is much [[nicer than]] the old one.', tr: 'Yeni dairesi eskisinden çok [[daha güzel]].' },
          { en: 'Your English is [[better than]] it was last year.', tr: 'İngilizcen geçen yıl olduğundan [[daha iyi]].' },
          { en: 'The traffic today is [[worse than]] yesterday.', tr: 'Bugünkü trafik dünden [[daha kötü]].' },
        ],
        not: '[[good → better]] ve [[bad → worse]] düzensizdir; asla "gooder", "more good" veya "badder" denmez.',
      },
      {
        baslik: 'Sık Yapılan Hatalar',
        metin: 'Karşılaştırma cümlelerinde en çok yapılan hata, iki kuralı aynı anda uygulamaktır. Öğrenciler "daha" anlamını garantiye almak için [[more bigger]] ya da [[more easier]] diyebiliyor. Oysa bir sıfat ya [[-er]] alır ya da önüne [[more]] alır; ikisi asla bir arada kullanılmaz.\n\nİkinci büyük hata, Türkçedeki "-den / -dan" ekini birebir çevirip [[than]] yerine [[from]] yazmaktır. "Senden daha uzunum" cümlesinin karşılığı "taller from you" değil, [[taller than you]] olmalıdır. Üçüncü yaygın hata ise [[than]] ile [[then]] (sonra) kelimelerini karıştırmaktır; karşılaştırmada ortadaki harf her zaman [[a]] olur.',
        ornekler: [
          { en: '✗ Wrong: This room is more bigger. → ✓ Right: This room is [[bigger]].', tr: 'Yanlış yerine: Bu oda [[daha büyük]].' },
          { en: '✗ Wrong: He is older from me. → ✓ Right: He is [[older than]] me.', tr: 'Yanlış yerine: O benden [[daha büyük]].' },
          { en: '✗ Wrong: This film is interestinger. → ✓ Right: This film is [[more interesting]].', tr: 'Yanlış yerine: Bu film [[daha ilginç]].' },
          { en: '✗ Wrong: Tea is gooder than coffee. → ✓ Right: Tea is [[better than]] coffee.', tr: 'Yanlış yerine: Çay kahveden [[daha iyi]].' },
        ],
        not: 'Karşılaştırma kelimesi [[than]] (a harfiyle), "sonra" anlamındaki kelime [[then]] (e harfiyle) yazılır.',
      },
      {
        baslik: 'İnce Noktalar ve Kısa Özet',
        metin: 'Karşılaştırma yaparken farkın ne kadar büyük ya da küçük olduğunu da kolayca belirtebilirsin. Büyük bir fark için sıfatın önüne [[much]] veya [[a lot]] (çok daha), küçük bir fark için [[a bit]] veya [[a little]] (biraz daha) eklenir: [[much cheaper]] (çok daha ucuz), [[a bit warmer]] (biraz daha ılık). Burada [[very]] kullanılmaz; "very bigger" yanlıştır.\n\nAyrıca neyle kıyasladığın konuşmadan zaten anlaşılıyorsa [[than]] bölümünü söylemek zorunda değilsin: "This coat is warmer." Özetle: tek heceliler ve [[-y]] ile biten iki heceliler [[-er / -ier]], diğer uzun sıfatlar [[more]], düzensizler ise kendi özel biçimini alır.',
        ornekler: [
          { en: 'The train is [[much faster than]] the bus.', tr: 'Tren otobüsten [[çok daha hızlı]].' },
          { en: 'Today feels [[a bit warmer than]] yesterday.', tr: 'Bugün dünden [[biraz daha ılık]] hissettiriyor.' },
          { en: 'I like both shirts, but the green one is [[cheaper]].', tr: 'İki gömleği de beğendim ama yeşil olanı [[daha ucuz]].' },
          { en: 'Our new office is [[a lot more modern than]] the old one.', tr: 'Yeni ofisimiz eskisinden [[çok daha modern]].' },
        ],
        not: 'Karşılaştırma sıfatlarının önüne [[very]] gelmez; "çok daha" demek için [[much]] veya [[a lot]] kullan.',
      },
    ],
  },
  'enustun': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Türkçede "En", İngilizcede "the" ile Üstünlük',
        metin: 'İki şeyi kıyaslarken karşılaştırma (-er / more) yapısını kullanırız. Peki elimizde üç ya da daha fazla seçenek varsa ve bir grubun zirvesini ya da en alt noktasını söylemek istiyorsak ne yaparız? Türkçede bunun için her sıfatın başına "en" koyarız: "en büyük şehir", "en zor soru", "en iyi arkadaş".\n\nİngilizcede bu yapıya üstünlük (superlative) denir. En temel kural şudur: üstünlük sıfatının başına neredeyse her zaman [[the]] gelir. Çünkü bir grupta "en" olan şey belirli ve tektir. Kısa sıfatların sonuna [[-est]] eklenir, uzun sıfatların önüne ise [[most]] getirilir.',
        ornekler: [
          { en: 'Mount Everest is [[the highest]] mountain in the world.', tr: 'Everest Dağı dünyadaki [[en yüksek]] dağdır.' },
          { en: 'This is [[the most difficult]] question on the test.', tr: 'Bu, testteki [[en zor]] soru.' },
          { en: 'She is [[the youngest]] person in our office.', tr: 'O, ofisimizdeki [[en genç]] kişi.' },
          { en: 'That hotel is [[the most expensive]] place on the street.', tr: 'O otel caddedeki [[en pahalı]] yer.' },
        ],
        not: 'İki şey arasında [[-er / more]], üç veya daha fazla şey arasında [[the -est / the most]] kullanılır.',
      },
      {
        baslik: 'Kısa ve Uzun Sıfatlarda Üstünlük Kuralı',
        metin: 'Kısa ve uzun sıfat ayrımı, karşılaştırma dersindekiyle birebir aynıdır. Tek heceli sıfatlara [[the]] + [[-est]] gelir: [[tall → the tallest]], [[cold → the coldest]], [[old → the oldest]]. Sonu [[-e]] ile bitenlere sadece [[-st]] eklenir: [[nice → the nicest]], [[large → the largest]]. Tek sesli + tek sessiz harfle biten tek hecelilerde son harf ikilenir: [[big → the biggest]], [[hot → the hottest]].\n\nİki heceli ve [[-y]] ile biten sıfatlarda [[y]] düşer, yerine [[-iest]] gelir: [[easy → the easiest]], [[busy → the busiest]], [[happy → the happiest]]. Diğer iki heceliler ile üç ve daha uzun heceli sıfatlar ise [[the most]] + sıfat kalıbıyla kurulur: [[the most popular]], [[the most interesting]].',
        ornekler: [
          { en: 'Istanbul is [[the biggest]] city in Turkey.', tr: 'İstanbul Türkiye\'deki [[en büyük]] şehirdir.' },
          { en: 'This was [[the easiest]] exam of the term.', tr: 'Bu, dönemin [[en kolay]] sınavıydı.' },
          { en: 'Saturday is usually [[the busiest]] day at the market.', tr: 'Cumartesi genellikle pazarda [[en yoğun]] gündür.' },
          { en: 'Football is [[the most popular]] sport in the country.', tr: 'Futbol ülkedeki [[en popüler]] spordur.' },
        ],
        not: 'Yazım kuralları karşılaştırmayla aynıdır: [[bigger → the biggest]], [[happier → the happiest]], [[nicer → the nicest]].',
      },
      {
        baslik: 'Düzensiz Sıfatlar ve Grup Bildiren Edatlar',
        metin: 'Üç temel sıfat yine düzenli kurala uymaz ve tamamen farklı biçim alır: [[good → the best]] (en iyi), [[bad → the worst]] (en kötü) ve [[far → the farthest / the furthest]] (en uzak). Bunlar günlük İngilizcede son derece sık geçtiği için hemen oturur.\n\nÜstünlük cümlesinde hangi grup içinde "en" olduğunu söylerken edat seçimine dikkat et. Yer, kurum veya insan grubu adlarından önce [[in]] kullanılır: [[in the world]], [[in my class]], [[in the family]], [[in Turkey]]. Zaman dilimleri ve çoğul ifadelerle ise genellikle [[of]] kullanılır: [[of the year]], [[of all]], [[of the three]].',
        ornekler: [
          { en: 'It is [[the best]] film I have ever seen.', tr: 'Şimdiye kadar izlediğim [[en iyi]] film.' },
          { en: 'That was [[the worst]] meal of my life.', tr: 'Hayatımın [[en kötü]] yemeğiydi.' },
          { en: 'She is the fastest runner [[in our school]].', tr: 'O, [[okulumuzdaki]] en hızlı koşucu.' },
          { en: 'July is the hottest month [[of the year]].', tr: 'Temmuz [[yılın]] en sıcak ayıdır.' },
        ],
        not: 'Yer ve tekil grup adlarıyla [[in]] ("in the world", "in the class"), çoğullar ve dönemlerle [[of]] ("of all", "of the year") kullanılır.',
      },
      {
        baslik: 'Sık Yapılan Hatalar',
        metin: 'Türkçede "the" gibi bir tanımlık olmadığı için en sık yapılan hata [[the]] kelimesini unutmaktır. "He is tallest boy in class" cümlesi eksiktir; doğrusu [[the tallest]] olmalıdır. İkinci yaygın hata ise [[the most]] ile [[-est]] ekini aynı anda kullanmaktır: "the most biggest" veya "the most best" yanlıştır.\n\nÜçüncü sık hata ise Türkçedeki "dünyanın en büyük..." ifadesinden etkilenip yer adlarıyla [[of]] kullanmaktır. İngilizcede "the biggest city of the world" değil, [[the biggest city in the world]] denir. Ayrıca üstünlük cümlesinde asla [[than]] kullanılmaz.',
        ornekler: [
          { en: '✗ Wrong: She is smartest student. → ✓ Right: She is [[the smartest]] student.', tr: 'Yanlış yerine: O, [[en zeki]] öğrenci.' },
          { en: '✗ Wrong: This is the most cheapest bag. → ✓ Right: This is [[the cheapest]] bag.', tr: 'Yanlış yerine: Bu, [[en ucuz]] çanta.' },
          { en: '✗ Wrong: It is the tallest building of the city. → ✓ Right: It is the tallest building [[in the city]].', tr: 'Yanlış yerine: [[Şehirdeki]] en yüksek bina.' },
          { en: '✗ Wrong: He is the most best player. → ✓ Right: He is [[the best]] player.', tr: 'Yanlış yerine: O, [[en iyi]] oyuncu.' },
        ],
        not: '[[the most]] sadece uzun sıfatlarla gelir; kısa sıfatlarla [[-est]], düzensizlerle [[the best / the worst]] yeterlidir.',
      },
      {
        baslik: 'İnce Noktalar ve Kısa Özet',
        metin: 'Üstünlük sıfatının önünde her zaman [[the]] bulunur dedik, ama çok önemli bir istisna vardır: sıfatın önünde [[my]], [[your]], [[his]], [[her]], [[our]], [[their]] gibi bir iyelik kelimesi veya birinin adı ("Ali\'s") varsa [[the]] kullanılmaz. Örneğin "my the best friend" denmez, [[my best friend]] denir.\n\nAyrıca hayat boyu deneyimlerden bahsederken üstünlük yapısını sık sık [[I have ever...]] (şimdiye kadar ...dığım) kalıbıyla birleştiririz: "the nicest place I have ever visited". Özetle: kısa sıfatlarda [[the -est]], uzun sıfatlarda [[the most]], düzensizlerde [[the best / the worst]]; iyelik kelimesi varsa [[the]] düşer.',
        ornekler: [
          { en: 'She is [[my best]] friend from university.', tr: 'O, üniversiteden [[en iyi]] arkadaşım.' },
          { en: 'That was [[his worst]] mistake at work.', tr: 'O, işteki [[en kötü]] hatasıydı.' },
          { en: 'This is [[the nicest]] hotel I have ever stayed in.', tr: 'Şimdiye kadar kaldığım [[en güzel]] otel bu.' },
          { en: 'Winter is [[our favourite]] and [[coldest]] season.', tr: 'Kış bizim favori ve [[en soğuk]] mevsimimiz.' },
        ],
        not: 'İyelik kelimesi ([[my, his, our]]) zaten belirli olduğu için [[the]] yerine geçer: [[my oldest brother]].',
      },
    ],
  },
  'as_as': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Eşitlik ve Eşitsizliği "as … as" ile Anlatmak',
        metin: 'Karşılaştırma yaparken her zaman bir taraf üstün değildir; bazen iki şey birbirine eşittir ya da biri diğerinin seviyesine ulaşamaz. Türkçede bu anlamı tek bir kelimeyle, "kadar" ile kurarız: "abisi kadar uzun", "eskisi kadar pahalı değil".\n\nİngilizcede "kadar" anlamını vermek için sıfatı ya da zarfı iki [[as]] kelimesinin arasına koyarız: [[as + sıfat/zarf + as]]. Bu yapının en güzel yanı çok düzenli olmasıdır; sıfat kısa mı uzun mu diye düşünmenize gerek kalmaz. Olumsuz cümlede ise [[not as ... as]] kalıbı "o kadar ... değil" anlamı taşır ve kibarca bir şeyin daha az olduğunu gösterir.',
        ornekler: [
          { en: 'My sister is [[as tall as]] my mother now.', tr: 'Kız kardeşim artık annem [[kadar uzun]].' },
          { en: 'This laptop isn\'t [[as heavy as]] my old one.', tr: 'Bu dizüstü bilgisayar eskim [[kadar ağır değil]].' },
          { en: 'The test was [[as easy as]] we expected.', tr: 'Sınav beklediğimiz [[kadar kolaydı]].' },
          { en: 'He doesn\'t speak [[as quickly as]] his brother.', tr: 'Ağabeyi [[kadar hızlı]] konuşmuyor.' },
        ],
        not: 'İki [[as]] arasına gelen sıfat veya zarf asla ek almaz; kısa da olsa uzun da olsa yalın hâlde kalır.',
      },
      {
        baslik: 'Temel Kural: Sıfatlar ve Zarflarla Kullanım',
        metin: '[[as ... as]] kalıbında ilk [[as]] "o kadar", ikinci [[as]] ise "kadar" işlevi görür; ikisi birlikte Türkçedeki tek "kadar" anlamını karşılar. Aradaki kelime bir sıfat olabilir ("as cold as", "as comfortable as") ya da bir eylemin nasıl yapıldığını anlatan zarf olabilir ("as carefully as", "as well as").\n\nOlumsuz cümlelerde standart ve en yaygın biçim [[not as ... as]] şeklindedir. Kimi zaman olumsuz cümlelerde ilk [[as]] yerine [[so]] kullanıldığını da görebilirsin: [[not so ... as]]. Ancak [[as ... as]] hem olumlu hem olumsuz bağlamlarda geçerlidir; olumsuzda en yaygın biçim [[not as ... as]] biçimidir ve günlük İngilizcede çok daha yaygındır; olumlu cümlede ise [[so ... as]] kullanılmaz (eski ve nadir bir biçimdir).',
        ornekler: [
          { en: 'This café is [[as popular as]] the one downtown.', tr: 'Bu kafe şehir merkezindeki [[kadar popüler]].' },
          { en: 'She drives [[as carefully as]] her instructor.', tr: 'Eğitmeni [[kadar dikkatli]] araba kullanıyor.' },
          { en: 'The film wasn\'t [[as exciting as]] the book.', tr: 'Film kitap [[kadar heyecanlı değildi]].' },
          { en: 'Today isn\'t [[as cold as]] yesterday.', tr: 'Bugün dün [[kadar soğuk değil]].' },
        ],
        not: 'Olumlu cümlede [[as ... as]] kullan; [[not so ... as]] sadece olumsuz cümlelerde alternatif olarak kullanılır.',
      },
      {
        baslik: 'Karşılaştırma ile İlişkisi ve Miktar Kalıpları',
        metin: '[[not as ... as]] kalıbı, aslında [[-er / more ... than]] yapısının farklı açıdan söylenmiş hâlidir. "He isn\'t as tall as his brother" (Ağabeyi kadar uzun değil) cümlesi, "His brother is taller than him" (Ağabeyi ondan daha uzun) cümlesiyle aynı gerçeği anlatır. Üstelik [[not as ... as]] genellikle daha yumuşak ve kibar bir ton verir.\n\nBu yapı isimlerle miktar kıyaslarken de kullanılır. Sayılabilir çoğul isimlerle [[as many ... as]], sayılamaz isimlerle [[as much ... as]] gelir. Ayrıca [[as soon as possible]] (mümkün olan en kısa sürede) gibi kalıplaşmış ifadeler de aynı mantıkla kurulur.',
        ornekler: [
          { en: 'Ankara isn\'t [[as crowded as]] Istanbul.', tr: 'Ankara, İstanbul [[kadar kalabalık değil]].' },
          { en: 'I don\'t have [[as many books as]] you do.', tr: 'Senin [[kadar çok kitabım]] yok.' },
          { en: 'We didn\'t spend [[as much money as]] last month.', tr: 'Geçen ay [[kadar çok para]] harcamadık.' },
          { en: 'Please reply [[as soon as]] possible.', tr: 'Lütfen mümkün olan [[en kısa sürede]] yanıt ver.' },
        ],
        not: 'İsimlerle miktar kıyaslarken sayılabilenlerde [[as many + çoğul isim + as]], sayılamayanlarda [[as much + isim + as]] kullanılır.',
      },
      {
        baslik: 'Sık Yapılan Hatalar',
        metin: 'Bu kalıpta en sık yapılan hata, iki [[as]] arasına karşılaştırma eki [[-er]] ya da [[more]] yerleştirmektir. "as taller as" veya "as more expensive as" tamamen yanlıştır; çünkü kıyaslama işini zaten [[as ... as]] yapısı yapar. İkinci yaygın hata ise ikinci [[as]] yerine [[than]] yazmaktır ("as fast than me").\n\nÜçüncü hata, Türkçede "kadar" tek kelime olduğu için ilk [[as]] kelimesini unutmaktır. "He is tall as his father" cümlesi eksiktir; sıfatın hem önünde hem arkasında [[as]] bulunması şarttır: [[as tall as]].',
        ornekler: [
          { en: '✗ Wrong: She is as smarter as him. → ✓ Right: She is [[as smart as]] him.', tr: 'Yanlış yerine: O, onun [[kadar zeki]].' },
          { en: '✗ Wrong: This bag is as big than yours. → ✓ Right: This bag is [[as big as]] yours.', tr: 'Yanlış yerine: Bu çanta seninki [[kadar büyük]].' },
          { en: '✗ Wrong: My room is clean as yours. → ✓ Right: My room is [[as clean as]] yours.', tr: 'Yanlış yerine: Odam seninki [[kadar temiz]].' },
          { en: '✗ Wrong: He isn\'t as more patient as me. → ✓ Right: He isn\'t [[as patient as]] me.', tr: 'Yanlış yerine: Benim [[kadar sabırlı değil]].' },
        ],
        not: 'Kontrol listesi: İki [[as]] da yerinde mi? Aradaki sıfat tamamen yalın mı? İkisi de evetse yapı doğrudur.',
      },
      {
        baslik: 'İnce Noktalar ve Kısa Özet',
        metin: '[[as ... as]] kalıbının hemen önüne küçük derece kelimeleri ekleyerek anlamı çok daha keskin hâle getirebilirsin. [[almost]] veya [[nearly]] "neredeyse o kadar", [[just]] "tam olarak o kadar", [[half]] "yarısı kadar", [[twice]] ise "iki katı kadar" anlamı verir. Örneğin [[twice as expensive as]] günlük İngilizcede çok sık duyulan, son derece doğal bir yapıdır.\n\nİkinci [[as]] sonrasına zamir geldiğinde günlük konuşmada genellikle [[me / him / her / them]] kullanılır ("as tall as me"). Daha resmî veya net anlatımda ise özne + yardımcı fiil getirilir: [[as tall as I am]]. Özetle: eşitlik için [[as + yalın sıfat/zarf + as]], eşitsizlik için [[not as ... as]].',
        ornekler: [
          { en: 'This flat is [[twice as big as]] our old one.', tr: 'Bu daire eskisinin [[iki katı büyüklüğünde]].' },
          { en: 'The second coffee was [[just as good as]] the first.', tr: 'İkinci kahve de ilki [[kadar iyiydi]].' },
          { en: 'He is [[almost as tall as]] his father now.', tr: 'Artık [[neredeyse]] babası [[kadar uzun]].' },
          { en: 'She doesn\'t work as late [[as I do]].', tr: '[[Benim kadar]] geç saatlere kadar çalışmıyor.' },
        ],
        not: '[[twice as ... as]] (iki katı) ve [[half as ... as]] (yarısı) kalıplarında sayı/oran her zaman ilk [[as]] kelimesinden önce gelir.',
      },
    ],
  },
  'too_enough': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Ölçüyü Aşmak ve Ölçüyü Tutmak: too ile very Farkı',
        metin: 'Türkçede hem beğendiğimiz hem şikâyet ettiğimiz durumlarda "çok" kelimesini kullanabiliriz: "Bu çay çok güzel" de deriz, "Bu çay çok sıcak, içemiyorum" da deriz. İngilizcede ise bu iki durum kesin olarak ayrılır.\n\n[[very]] yalnızca dereceyi artırır; olumlu da olabilir olumsuz da. [[too]] ise "gereğinden fazla, ölçüyü aştı ve bu yüzden bir sorun var" demektir. Örneğin "This tea is very hot" sadece sıcaklığı belirtir; [[This tea is too hot]] dediğinde ise "içilemeyecek kadar sıcak" mesajı verirsin. [[enough]] ise "yeterince, ölçüyü tutuyor" anlamındadır; olumsuz kullanıldığında ([[not ... enough]]) bir şeyin yetersiz kaldığını gösterir.',
        ornekler: [
          { en: 'The soup is [[very]] hot, which I like on a cold day.', tr: 'Çorba [[çok]] sıcak, soğuk bir günde bunu severim.' },
          { en: 'The soup is [[too]] hot; I burned my tongue.', tr: 'Çorba [[gereğinden fazla]] sıcak; dilimi yaktım.' },
          { en: 'The room is warm [[enough]] now; you can turn off the heater.', tr: 'Oda artık [[yeterince]] sıcak; ısıtıcıyı kapatabilirsin.' },
          { en: 'He isn\'t old [[enough]] to drive a car.', tr: 'Araba kullanmak için [[yeterince]] büyük değil.' },
        ],
        not: '[[too]] neredeyse her zaman olumsuz bir sonuç veya engel ima eder; övgü için [[very]] veya [[really]] kullan.',
      },
      {
        baslik: 'Altın Kural: Kelime Sırası (Sıfat, Zarf ve İsim)',
        metin: 'Bu konunun en kritik kuralı kelimenin cümledeki yeridir. [[too]] her zaman sıfatın ya da zarfın [[önüne]] gelir: [[too expensive]], [[too late]], [[too quickly]]. [[enough]] ise sıfatın ve zarfın [[arkasına]] gelir: [[big enough]], [[early enough]], [[fast enough]]. Türkçede "yeterince büyük" dediğimiz için [[enough]] kelimesini sıfattan sonra söylemek başta garip gelebilir ama İngilizcede sıra asla değişmez.\n\nİşin içine isim girdiğinde ise tablo tersine döner: [[enough]] isimlerden [[önce]] gelir: [[enough money]], [[enough time]], [[enough chairs]]. İsimlerle "gereğinden fazla" demek için tek başına [[too]] yetmez; sayılamaz isimlerle [[too much]], sayılabilir çoğul isimlerle [[too many]] kullanılır.',
        ornekler: [
          { en: 'These shoes are [[too small]] for me.', tr: 'Bu ayakkabılar bana [[fazla küçük]].' },
          { en: 'Is the light [[bright enough]] for reading?', tr: 'Işık okumak için [[yeterince parlak]] mı?' },
          { en: 'We don\'t have [[enough time]] to visit the museum.', tr: 'Müzeyi gezmek için [[yeterli zamanımız]] yok.' },
          { en: 'There are [[too many]] people and [[too much]] noise here.', tr: 'Burada [[gereğinden fazla]] insan ve [[gereğinden fazla]] gürültü var.' },
        ],
        not: 'Sırayı böyle kodla: [[too + sıfat]], [[sıfat + enough]], ama [[enough + isim]].',
      },
      {
        baslik: '"Bir Şey Yapmak İçin" Kalıbı: (for + kişi) + to + fiil',
        metin: '[[too]] ve [[enough]] yapılarını tek başına kullanabileceğimiz gibi, neyin yapılabildiğini ya da yapılamadığını belirtmek için devamına [[to + yalın fiil]] ekleyebiliriz. [[too + sıfat + to + fiil]] kalıbı "...mek için fazla ..." demektir ve içinde olumsuz kelime geçmese bile olumsuz bir sonuç bildirir: "It\'s too dark to see" (Görmek için fazla karanlık, yani göremiyoruz).\n\nEylemin kimin için zor ya da mümkün olduğunu vurgulamak istersen [[to]] öncesine [[for + kişi]] ekleyebilirsin: [[for me]], [[for children]], [[for us]]. Bu yapı B1 seviyesinde cümlelerini çok akıcı ve doğal kılar.',
        ornekler: [
          { en: 'It is [[too cold to swim]] in the sea today.', tr: 'Bugün denizde [[yüzmek için fazla soğuk]].' },
          { en: 'She is [[strong enough to carry]] that suitcase.', tr: 'O valizi [[taşıyacak kadar güçlü]].' },
          { en: 'The shelf is [[too high for me to reach]].', tr: 'Raf [[benim uzanmam için fazla yüksek]].' },
          { en: 'The instructions were [[clear enough for everyone to follow]].', tr: 'Talimatlar [[herkesin takip edebileceği kadar açıktı]].' },
        ],
        not: '[[too ... to + fiil]] yapısının anlamı zaten olumsuzdur; ayrıca "not" eklenmez: [[too tired to walk]] = yürüyemeyecek kadar yorgun.',
      },
      {
        baslik: 'Sık Yapılan Hatalar',
        metin: 'İlk ve en yaygın hata, [[enough]] kelimesini Türkçedeki sıraya göre sıfatın önüne koymaktır: "enough tall" yanlıştır, doğrusu [[tall enough]] olur. İkinci hata ise bunun tam tersidir; isimden sonra koymak ("time enough" yerine [[enough time]]).\n\nÜçüncü ve çok ince bir hata, [[too ... to]] cümlesinin sonuna fazladan [[it / them]] eklemektir. Özne zaten o nesneyse ("The coffee", "The box"), fiilin arkasına tekrar nesne zamiri konmaz: "The box is too heavy to lift it" yanlıştır; doğrusu [[The box is too heavy to lift]] şeklindedir. Dördüncü hata da "çok güzel" demek isterken [[too]] kullanmaktır; "This meal is too delicious" kulağa hatalı gelir, doğrusu [[very / really delicious]] olur.',
        ornekler: [
          { en: '✗ Wrong: He isn\'t enough old. → ✓ Right: He isn\'t [[old enough]].', tr: 'Yanlış yerine: [[Yeterince büyük]] değil.' },
          { en: '✗ Wrong: Do we have sugar enough? → ✓ Right: Do we have [[enough sugar]]?', tr: 'Yanlış yerine: [[Yeterli şekerimiz]] var mı?' },
          { en: '✗ Wrong: The tea is too hot to drink it. → ✓ Right: The tea is [[too hot to drink]].', tr: 'Yanlış yerine: Çay [[içmek için fazla sıcak]].' },
          { en: '✗ Wrong: You bought too many milk. → ✓ Right: You bought [[too much milk]].', tr: 'Yanlış yerine: [[Gereğinden fazla süt]] aldın.' },
        ],
        not: 'Cümlenin öznesi zaten nesneyse ([[The tea]] is too hot to drink), fiilin sonuna tekrar [[it]] ekleme.',
      },
      {
        baslik: 'İnce Noktalar ve Kısa Özet',
        metin: 'Aynı sorunu zıt sıfatlar kullanarak hem [[too]] hem de [[not ... enough]] ile anlatabilirsin. "This jacket is too small" (Bu ceket fazla küçük) cümlesi, "This jacket isn\'t big enough" (Bu ceket yeterince büyük değil) cümlesiyle aynı anlamı taşır. Sınavlarda ve konuşmada bu iki ifade arasında geçiş yapabilmek büyük rahatlık sağlar.\n\nSon bir hatırlatma: [[too]] cümlenin sonunda virgülle kullanıldığında "de / da" anlamı verir ("I like it, too"). Bu kullanımın sıfatın önündeki [[too]] ile ilgisi yoktur. Özetle: [[too + sıfat]], [[sıfat + enough]], [[enough + isim]], [[too much / too many + isim]].',
        ornekler: [
          { en: 'The flat is [[too small]] for five people. = It isn\'t [[big enough]].', tr: 'Daire beş kişi için [[fazla küçük]]. = [[Yeterince büyük]] değil.' },
          { en: 'He drove [[too slowly]] to arrive on time.', tr: 'Zamanında varmak için [[fazla yavaş]] sürdü.' },
          { en: 'Did you sleep [[long enough]] last night?', tr: 'Dün gece [[yeterince uzun]] uyudun mu?' },
          { en: 'I\'m tired, and my brother is tired, [[too]].', tr: 'Yorgunum, kardeşim [[de]] yorgun.' },
        ],
        not: '[[too + sıfat]] ile [[not + zıt sıfat + enough]] aynı durumu iki farklı açıdan anlatır.',
      },
    ],
  },
  'yer_edat': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Türkçede Tek Ek, İngilizcede Üç Yer Edatı',
        metin: 'Türkçede bir şeyin ya da bir kişinin nerede olduğunu söylemek çok kolaydır. Kelimenin sonuna sadece [[-de / -da]] eki getiririz: "kutuda", "masada", "durakta", "Ankara\'da". Hepsinde aynı eki kullanırız ve yerin şeklini düşünmeyiz.\n\nİngilizcede ise tek bir ek yoktur; yerin biçimine göre üç farklı edattan birini seçeriz: [[in]], [[on]] ve [[at]]. Bunu gözünde canlandırmak çok kolaydır: bir şeyin [[içindeyse]] (üç boyutlu veya sınırları olan bir alan) [[in]], düz bir [[yüzeyin üstündeyse]] [[on]], haritada tek bir [[noktadaysa]] [[at]] kullanılır. Bu üç resmi zihnine yerleştirdiğinde seçim yapmak hızla kolaylaşır.',
        ornekler: [
          { en: 'The keys are [[in]] my bag.', tr: 'Anahtarlar çantamın [[içinde]].' },
          { en: 'Your phone is [[on]] the table.', tr: 'Telefonun masanın [[üstünde]].' },
          { en: 'I\'m waiting [[at]] the bus stop.', tr: 'Otobüs durağında bekliyorum ([[nokta]]).' },
          { en: 'She lives [[in]] Izmir.', tr: 'İzmir\'de yaşıyor ([[şehir alanı]]).' },
        ],
        not: 'Üç basit şekil: [[in]] = kapalı alan veya sınır içi, [[on]] = yüzey, [[at]] = nokta.',
      },
      {
        baslik: 'in, on ve at Nasıl Seçilir?',
        metin: '[[in]] edatı içine girilebilen kapalı yerler (odalar, binalar, kutular, cepler) ile sınırları olan büyük alanlar (şehirler, ülkeler, parklar, denizler) için kullanılır: [[in the kitchen]], [[in a box]], [[in Turkey]].\n\n[[on]] edatı bir yüzeye temas eden her şey için seçilir. Bu yüzey yatay (masa, yer, raf) ya da dikey (duvar, kapı, ekran) olabilir: [[on the desk]], [[on the wall]], [[on the floor]]. Kat numaraları ve cadde isimleri de İngilizcede yüzey/çizgi gibi düşünülür: [[on the second floor]], [[on Main Street]]. [[at]] ise kesin bir noktayı, girişi veya buluşma yerini gösterir: [[at the door]], [[at the corner]], [[at the traffic lights]].',
        ornekler: [
          { en: 'There is a nice painting [[on]] the wall.', tr: 'Duvarda güzel bir tablo var ([[yüzey]]).' },
          { en: 'My office is [[on]] the third floor.', tr: 'Ofisim üçüncü katta ([[kat yüzeyi]]).' },
          { en: 'Someone is knocking [[at]] the door.', tr: 'Biri kapıyı çalıyor ([[nokta]]).' },
          { en: 'The children are playing [[in]] the garden.', tr: 'Çocuklar bahçede oynuyor ([[alan içi]]).' },
        ],
        not: 'Duvar yatay olmasa da bir yüzeydir; bu yüzden "duvarda" genellikle [[on the wall]] olur.',
      },
      {
        baslik: 'Günlük Yerler ve Ulaşım Araçları',
        metin: 'Günlük hayatta en sık gittiğimiz üç temel yer olan ev, okul ve iş için genellikle [[at]] kullanılır ve bu kalıplarda araya [[the]] konmaz: [[at home]] (evde), [[at school]] (okulda), [[at work]] (işte). Aynı şekilde konser, parti ya da toplantı gibi etkinliklerde bulunduğunu söylerken de [[at]] seçilir: [[at a party]], [[at the cinema]].\n\nUlaşım araçlarında ise aracın büyüklüğüne bakmak güzel bir ipucudur. İçine eğilip oturduğun küçük araçlarda [[in]] kullanılır: [[in a car]], [[in a taxi]]. İçinde ayağa kalkıp yürüyebildiğin büyük toplu taşıma araçlarında ise [[on]] kullanılır: [[on a bus]], [[on a train]], [[on a plane]].',
        ornekler: [
          { en: 'My parents are [[at home]] this evening.', tr: 'Annemle babam bu akşam [[evde]].' },
          { en: 'She is [[at work]] until six o\'clock.', tr: 'Saat altıya kadar [[işte]].' },
          { en: 'We met [[on]] the train to Ankara.', tr: 'Ankara\'ya giden trende tanıştık ([[büyük araç]]).' },
          { en: 'He left his umbrella [[in]] the taxi.', tr: 'Şemsiyesini takside unuttu ([[küçük araç]]).' },
        ],
        not: '[[at home]], [[at school]] ve [[at work]] kalıplarında [[the]] kullanılmaz.',
      },
      {
        baslik: 'Sık Yapılan Hatalar',
        metin: 'A1 seviyesinde en sık karşılaşılan hata, şehir ve ülke adlarıyla [[at]] kullanmaktır. Türkçedeki "-de" sesi bazen [[at]] gibi algılansa da şehirler, mahalleler ve ülkeler büyük alanlardır; bu yüzden genellikle [[in]] alır: "at Istanbul" değil, [[in Istanbul]].\n\nİkinci yaygın hata, [[at home]] veya [[at work]] kalıplarına gereksiz yere [[the]] eklemektir ("at the home" yanlıştır). Üçüncü hata ise masanın, duvarın ya da sayfanın üstündeki şeyler için [[in]] kullanmaktır. Kitabın içindeki bir bilgiden söz ederken [[in the book]] deriz, ama belirli bir sayfa için [[on page 10]] (sayfa yüzeyinde) deriz.',
        ornekler: [
          { en: '✗ Wrong: I live at Ankara. → ✓ Right: I live [[in Ankara]].', tr: 'Yanlış yerine: [[Ankara\'da]] yaşıyorum.' },
          { en: '✗ Wrong: She is at the home now. → ✓ Right: She is [[at home]] now.', tr: 'Yanlış yerine: Şimdi [[evde]].' },
          { en: '✗ Wrong: The cup is in the table. → ✓ Right: The cup is [[on the table]].', tr: 'Yanlış yerine: Fincan [[masanın üstünde]].' },
          { en: '✗ Wrong: I am in the bus. → ✓ Right: I am [[on the bus]].', tr: 'Yanlış yerine: [[Otobüsteyim]].' },
        ],
        not: 'Ülkeler ve şehirler genellikle [[in]] alır: [[in Turkey]], [[in London]], [[in Adana]].',
      },
      {
        baslik: 'İnce Noktalar ve Kısa Özet',
        metin: 'Bazı yerler cümlenin bakış açısına göre hem [[in]] hem [[at]] alabilir. Örneğin bir arkadaşınla buluşma noktası olarak [[at the café]] (kafede) dersin; ama dışarıda yağmur yağarken binanın içinde olduğunu vurgulamak için [[in the café]] (kafenin içinde) diyebilirsin. Aynı durum [[at the airport]] (havalimanında) ve [[in the airport]] (havalimanının içinde) için de geçerlidir.\n\nYön tarif ederken "solda" ve "sağda" ifadeleri de [[on]] alır: [[on the left]], [[on the right]]. Özetle: kapalı alanlar, şehirler ve küçük araçlar için [[in]]; yüzeyler, katlar ve büyük araçlar için [[on]]; kesin noktalar, adresler ve [[home / work / school]] için [[at]] kullan.',
        ornekler: [
          { en: 'Let\'s meet [[at]] the station at five.', tr: 'Saat beşte istasyonda buluşalım ([[buluşma noktası]]).' },
          { en: 'It\'s very warm [[in]] the café today.', tr: 'Bugün kafenin [[içi]] çok sıcak.' },
          { en: 'The pharmacy is [[on]] the left, next to the bank.', tr: 'Eczane [[solda]], bankanın yanında.' },
          { en: 'Her name is [[at]] the top of the page.', tr: 'Adı sayfanın [[en üst noktasında]].' },
        ],
        not: '[[at the top of]] (en üstte) ve [[at the bottom of]] (en altta) belirli bir noktayı gösterdiği için [[at]] alır.',
      },
    ],
  },
  'zaman_edat': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Aynı Üç Edat, Bu Kez Zaman Ölçeğiyle',
        metin: 'Yer anlatırken kullandığımız [[at]], [[on]] ve [[in]] edatları İngilizcede zamanı anlatmak için de kullanılır. Türkçede zamanı söylerken ya [[-de / -da]] eki koyarız ("saat beşte", "mayısta") ya da hiç ek kullanmayız ("pazartesi geliyorum", "yazın gidiyoruz").\n\nİngilizcede ise zamanın büyüklüğüne bakarak genellikle bu üç edattan birini seçeriz. Bunu bir piramit ya da küçükten büyüğe bir merdiven gibi düşünebilirsin: en dar ve kesin zaman olan [[saatler]] için [[at]], orta ölçekteki [[günler ve tarihler]] için [[on]], daha uzun zaman dilimleri olan [[aylar, mevsimler ve yıllar]] için [[in]] kullanılır.',
        ornekler: [
          { en: 'The lesson starts [[at]] nine o\'clock.', tr: 'Ders saat dokuzda başlıyor ([[saat]]).' },
          { en: 'We have a meeting [[on]] Monday.', tr: 'Pazartesi günü toplantımız var ([[gün]]).' },
          { en: 'My birthday is [[in]] May.', tr: 'Doğum günüm mayısta ([[ay]]).' },
          { en: 'They moved to this city [[in]] 2022.', tr: 'Bu şehre 2022\'de taşındılar ([[yıl]]).' },
        ],
        not: 'Küçükten büyüğe sırayı ezberle: [[at]] (saat) → [[on]] (gün/tarih) → [[in]] (ay/mevsim/yıl).',
      },
      {
        baslik: 'Küçükten Büyüğe Ayrıntılı Kural',
        metin: '[[at]] kesin bir anı gösterir. Tüm saatler ([[at 7:30]], [[at 5 o\'clock]]), günün tam sınır anları ([[at noon]], [[at midnight]]) ve yemek saatleri ([[at lunchtime]]) [[at]] ile kullanılır.\n\n[[on]] tek bir günü veya belirli bir takvim tarihini gösterir. Haftanın günleri ([[on Tuesday]], [[on Fridays]]), tam tarihler ([[on 15 May]], [[on 29 October]]) ve özel gün adları ([[on my birthday]], [[on New Year\'s Day]]) [[on]] alır. [[in]] ise bir günden uzun çoğu dönemde devreye girer: aylar ([[in April]]), mevsimler ([[in winter]]), yıllar ([[in 1998]]), on yıllar ([[in the 1990s]]) ve yüzyıllar ([[in the 21st century]]).',
        ornekler: [
          { en: 'I usually have a short break [[at]] noon.', tr: 'Genellikle [[öğlen]] kısa bir mola veririm.' },
          { en: 'The concert is [[on]] 14 June.', tr: 'Konser [[14 Haziran\'da]].' },
          { en: 'She always calls her grandmother [[on]] Sundays.', tr: '[[Pazar günleri]] her zaman anneannesini arar.' },
          { en: 'It rarely snows here [[in]] spring.', tr: 'Buraya [[ilkbaharda]] nadiren kar yağar.' },
        ],
        not: 'İçinde ay adı geçse bile tam bir tarih veriliyorsa gün ön plandadır ve [[on]] kullanılır: [[on 5 July]].',
      },
      {
        baslik: 'Günün Bölümleri ve Önemli İstisnalar',
        metin: 'Günün üç büyük bölümü [[in]] ile kullanılır: [[in the morning]] (sabah), [[in the afternoon]] (öğleden sonra) ve [[in the evening]] (akşam). Ancak burada çok önemli bir istisna vardır: genel olarak "gece" derken "in the night" değil, [[at night]] denir. Aynı şekilde "gece yarısı" da [[at midnight]] şeklindedir.\n\nİkinci önemli kural ise gün adı ile günün bölümü birleştiğinde ortaya çıkar. Tek başına [[in the morning]] deriz ama hangi günün sabahı olduğunu söylersek gün kuralı baskın gelir ve edat [[on]] olur: [[on Monday morning]], [[on Friday night]], [[on Sunday afternoon]]. "Hafta sonu" için ise Britanya İngilizcesinde [[at the weekend]], Amerikan İngilizcesinde [[on the weekend]] kullanılır; ikisi de doğrudur.',
        ornekler: [
          { en: 'I drink a cup of coffee [[in the morning]].', tr: '[[Sabahları]] bir fincan kahve içerim.' },
          { en: 'The streets are very quiet [[at night]].', tr: 'Sokaklar [[gece]] çok sessiz oluyor.' },
          { en: 'We are flying to Izmir [[on Friday morning]].', tr: '[[Cuma sabahı]] İzmir\'e uçuyoruz.' },
          { en: 'What do you usually do [[at the weekend]]?', tr: '[[Hafta sonu]] genellikle ne yaparsın?' },
        ],
        not: '[[in the morning]], ama gün eklenince [[on Monday morning]]; tek başına gece ise genel anlamda [[at night]].',
      },
      {
        baslik: 'Sık Yapılan Hatalar',
        metin: 'Bu konudaki en büyük tuzak, önüne [[this]], [[next]], [[last]] veya [[every]] gelen zaman ifadelerine hâlâ [[in / on / at]] eklemektir. Türkçede "gelecek pazartesi" ya da "geçen yaz" deriz ama İngilizcede öğrenci alışkanlıkla "on next Monday" ya da "in last summer" yazabiliyor. [[this]], [[next]], [[last]] ve [[every]] ile kurulan bu zaman ifadelerinden önce [[in / on / at]] gelmez!\n\nAyrıca [[today]], [[tomorrow]] ve [[yesterday]] kelimeleri de önlerine [[in / on / at]] almaz. Diğer sık hatalar ise günlerin önüne [[in]] koymak ("in Monday") ve "gece" için [[in night]] demektir.',
        ornekler: [
          { en: '✗ Wrong: See you on next Friday. → ✓ Right: See you [[next Friday]].', tr: 'Yanlış yerine: [[Gelecek cuma]] görüşürüz.' },
          { en: '✗ Wrong: We met in last summer. → ✓ Right: We met [[last summer]].', tr: 'Yanlış yerine: [[Geçen yaz]] tanıştık.' },
          { en: '✗ Wrong: I run in every morning. → ✓ Right: I run [[every morning]].', tr: 'Yanlış yerine: [[Her sabah]] koşarım.' },
          { en: '✗ Wrong: He works in night. → ✓ Right: He works [[at night]].', tr: 'Yanlış yerine: [[Gece]] çalışıyor.' },
        ],
        not: '[[this / next / last / every]] + zaman ifadesi önüne [[in, on, at]] konulmaz: [[this evening]], [[last week]].',
      },
      {
        baslik: 'İnce Noktalar ve Kısa Özet',
        metin: '[[in]] edatının çok kullanışlı bir anlamı daha vardır: [[in + süre]] kalıbı, şimdiden itibaren o kadar zaman sonra demektir. Örneğin [[in ten minutes]] "on dakika sonra / içinde", [[in two weeks]] ise "iki hafta sonra" anlamı verir. Bu yapı gelecek planlarını anlatırken çok işe yarar.\n\nAyrıca bayram dönemlerinin geneli için [[at]] ([[at New Year]]), o bayramın tam günü için [[on]] ([[on New Year\'s Day]]) kullanılır. Özetle: saatler ve [[night]] için [[at]]; günler, tarihler ve "gün + sabah/akşam" için [[on]]; aylar, mevsimler, yıllar ve "ne kadar süre sonra" için [[in]]; [[this / next / last / every]] ile ise bu edatlar yok.',
        ornekler: [
          { en: 'The train will arrive [[in ten minutes]].', tr: 'Tren [[on dakika sonra]] varacak.' },
          { en: 'I\'ll finish this project [[in two days]].', tr: 'Bu projeyi [[iki gün içinde]] bitireceğim.' },
          { en: 'Families often visit each other [[at New Year]].', tr: 'Aileler [[yılbaşı döneminde]] sık sık birbirini ziyaret eder.' },
          { en: 'The shops are closed [[on New Year\'s Day]].', tr: 'Dükkânlar [[Yılbaşı Günü]] kapalı.' },
        ],
        not: '[[in + süre]] gelecekte bir noktayı gösterir: [[in an hour]] = bir saat sonra.',
      },
    ],
  },
  'reflexive': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Eylem Kime Dönüyor? Kendine mi, Birbirine mi?',
        metin: 'Bir cümlede işi yapan kişi ile işten etkilenen kişi aynıysa, Türkçede "kendim, kendin, kendini" kelimelerini kullanırız: "Kendimi kestim", "Aynada kendine baktı". İngilizcede bu durumda özneye göre değişen dönüşlü zamirler ([[-self / -selves]]) kullanılır.\n\nÖte yandan iki ya da daha fazla kişi aynı eylemi karşılıklı olarak birbirine yapıyorsa, Türkçede "birbirimizi, birbirlerine" deriz. İngilizcede bunun karşılığı [[each other]] ifadesidir. Bu iki yapıyı doğru ayırmak çok önemlidir; çünkü çoğul öznelerde [[-selves]] yerine [[each other]] kullanmak cümlenin anlamını baştan sona değiştirir.',
        ornekler: [
          { en: 'I accidentally cut [[myself]] while cooking.', tr: 'Yemek yaparken yanlışlıkla [[kendimi]] kestim.' },
          { en: 'She taught [[herself]] how to play the guitar.', tr: 'Gitar çalmayı [[kendi kendine]] öğretti.' },
          { en: 'My parents have known [[each other]] for thirty years.', tr: 'Annemle babam otuz yıldır [[birbirlerini]] tanıyor.' },
          { en: 'Good friends always support [[each other]].', tr: 'İyi arkadaşlar her zaman [[birbirlerini]] destekler.' },
        ],
        not: 'İşi yapan = etkilenen ise [[-self / -selves]]; karşılıklı etkileşim varsa [[each other]] kullanılır.',
      },
      {
        baslik: 'Dönüşlü Zamirlerin Tam Listesi',
        metin: 'İngilizcede her öznenin kendine ait bir dönüşlü zamiri vardır. Tekil kişilerde son ek [[-self]], çoğul kişilerde ise [[-selves]] olur: [[I → myself]], [[you (tekil) → yourself]], [[he → himself]], [[she → herself]], [[it → itself]], [[we → ourselves]], [[you (çoğul) → yourselves]], [[they → themselves]].\n\nBurada iki ayrıntıya özellikle dikkat et. Birincisi, [[you]] hem tek kişi hem birden çok kişi için kullanıldığı hâlde dönüşlü biçimi ayrılır: bir kişiye hitap ediyorsan [[yourself]], bir gruba hitap ediyorsan [[yourselves]] dersin. İkincisi, [[himself]] ve [[themselves]] kelimeleri iyelik sıfatından değil nesne zamirinden türetilir; yani "hisself" ya da "theirselves" diye bir kelime yoktur.',
        ornekler: [
          { en: 'Take care of [[yourself]] on the trip.', tr: 'Yolculukta [[kendine]] iyi bak (tek kişi).' },
          { en: 'Please introduce [[yourselves]] to the group.', tr: 'Lütfen gruba [[kendinizi]] tanıtın (birden çok kişi).' },
          { en: 'He blamed [[himself]] for the mistake.', tr: 'Hata için [[kendini]] suçladı.' },
          { en: 'The computer turns [[itself]] off after ten minutes.', tr: 'Bilgisayar on dakika sonra [[kendini]] kapatır.' },
        ],
        not: 'Yazıma dikkat: [[himself]] (hisself değil) ve [[themselves]] (theirselves değil).',
      },
      {
        baslik: '-selves ile each other Arasındaki Büyük Fark ve Vurgu Kullanımı',
        metin: 'Çoğul bir özneyle kurulan iki cümleyi yan yana koyunca fark hemen belli olur. [[They looked at themselves]] dediğinde, her kişi kendi yansımasına (örneğin aynaya) bakmıştır. [[They looked at each other]] dediğinde ise kişiler karşılıklı olarak birbirinin yüzüne bakmıştır.\n\nDönüşlü zamirlerin iki çok kullanışlı görevi daha vardır. Birincisi [[by + dönüşlü zamir]] kalıbıdır; "tek başına, yardım almadan" anlamı verir: [[by myself]] (tek başıma), [[by herself]] (kendi başına). İkincisi ise vurgu amaçlı kullanımdır: "I fixed the bike myself" dediğinde "Bisikleti başkasından yardım almadan bizzat kendim tamir ettim" vurgusu yaparsın.',
        ornekler: [
          { en: 'They took photos of [[themselves]] in front of the mirror.', tr: 'Aynanın önünde [[kendi]] fotoğraflarını çektiler.' },
          { en: 'They took photos of [[each other]] during the holiday.', tr: 'Tatil boyunca [[birbirlerinin]] fotoğraflarını çektiler.' },
          { en: 'She prefers to live [[by herself]].', tr: '[[Tek başına]] yaşamayı tercih ediyor.' },
          { en: 'We painted the whole living room [[ourselves]].', tr: 'Tüm oturma odasını [[bizzat kendimiz]] boyadık.' },
        ],
        not: '[[by myself / by yourself]] = "alone / without help" (yalnız başına veya yardım almadan).',
      },
      {
        baslik: 'Sık Yapılan Hatalar',
        metin: 'Türkçe konuşanların bu konuda en çok düştüğü tuzak, Türkçede dönüşlü ya da "kendimi" ile kurulan bazı fiillere İngilizcede gereksiz yere [[-self]] eklemektir. Örneğin Türkçede "Kendimi yorgun hissediyorum" deriz ama İngilizcede "I feel myself tired" yanlıştır; doğrusu sadece [[I feel tired]] olur.\n\nBenzer şekilde [[relax]] (rahatlamak), [[concentrate]] (odaklanmak), [[meet]] (buluşmak) ve günlük rutin anlamındaki [[wash]], [[shave]], [[dress]] fiilleri genellikle dönüşlü zamir almaz ("Relax!", "We met at six"). Bir diğer sık hata ise [[each other]] kullanılması gereken karşılıklı durumlarda [[themselves / ourselves]] yazmaktır.',
        ornekler: [
          { en: '✗ Wrong: I feel myself much better today. → ✓ Right: I [[feel]] much better today.', tr: 'Yanlış yerine: Bugün [[kendimi]] çok daha iyi [[hissediyorum]].' },
          { en: '✗ Wrong: You need to relax yourself. → ✓ Right: You need to [[relax]].', tr: 'Yanlış yerine: Biraz [[rahatlaman]] gerekiyor.' },
          { en: '✗ Wrong: We text ourselves every day. → ✓ Right: We text [[each other]] every day.', tr: 'Yanlış yerine: Her gün [[birbirimize]] mesaj atıyoruz.' },
          { en: '✗ Wrong: He did it by hisself. → ✓ Right: He did it [[by himself]].', tr: 'Yanlış yerine: Bunu [[kendi başına]] yaptı.' },
        ],
        not: '[[feel]], [[relax]], [[concentrate]] ve [[meet]] fiilleriyle [[-self]] kullanma.',
      },
      {
        baslik: 'İnce Noktalar ve Kısa Özet',
        metin: 'İngilizcede dönüşlü zamirlerle kurulan ve günlük konuşmada çok sevilen birkaç hazır kalıp vardır: [[enjoy yourself]] (iyi vakit geçirmek), [[help yourself]] (buyur, kendin al), [[behave yourself]] (uslu durmak) ve [[make yourself at home]] (evindeymiş gibi rahat ol). Bunları tek parça ifadeler olarak öğrenmek konuşmanızı çok doğallaştırır.\n\nAyrıca [[each other]] ile aynı anlamda [[one another]] ifadesine de rastlayabilirsin; modern İngilizcede ikisi birbirinin yerine kullanılabilir. Özetle: özne ile nesne aynıysa [[-self / -selves]], karşılıklı eylem varsa [[each other]], tek başına demek için [[by + -self / -selves]] kullan.',
        ornekler: [
          { en: 'We really [[enjoyed ourselves]] at the concert.', tr: 'Konserde gerçekten [[çok eğlendik]].' },
          { en: 'Please [[help yourself]] to some tea and biscuits.', tr: 'Lütfen [[çekinme]], çay ve bisküvi al.' },
          { en: 'Come in and [[make yourself at home]].', tr: 'İçeri gel ve [[evindeymiş gibi rahat ol]].' },
          { en: 'The neighbours always help [[each other]] in winter.', tr: 'Komşular kışın her zaman [[birbirlerine]] yardım eder.' },
        ],
        not: '[[enjoy]] fiilinden sonra bir isim yoksa dönüşlü zamir gelir: [[Enjoy the party]] ama [[Enjoy yourself]].',
      },
    ],
  },
  'because_so': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Kısa Cümleleri Anlamla Bağlamak',
        metin: 'Yeni bir dil öğrenirken ilk başta kısa kısa cümleler kurarız: "Yağmur yağdı. Evde kaldım. Film izledim." Bu cümleler doğru olsa da kopuk duyulur. Düşüncelerimiz arasındaki sebep, sonuç ve zıtlık ilişkilerini göstermek için bağlaçlara ihtiyaç duyarız.\n\nTürkçede bunun için en çok "çünkü", "bu yüzden" ve "ama" kelimelerini kullanırız. İngilizcede bunların doğrudan karşılığı üç temel bağlaçtır: [[because]] (çünkü), [[so]] (bu yüzden) ve [[but]] (ama / fakat). Bu üç kelimeyi doğru yerde kullanmaya başladığında konuşman ve yazın bir anda daha akıcı, bağlantılı ve anlaşılır hâle gelir.',
        ornekler: [
          { en: 'I stayed home [[because]] I had a bad cold.', tr: 'Evde kaldım [[çünkü]] ağır bir soğuk algınlığım vardı.' },
          { en: 'I had a bad cold, [[so]] I stayed home.', tr: 'Ağır bir soğuk algınlığım vardı, [[bu yüzden]] evde kaldım.' },
          { en: 'I wanted to go out, [[but]] it was raining heavily.', tr: 'Dışarı çıkmak istedim [[ama]] şiddetli yağmur yağıyordu.' },
          { en: 'She was tired, [[so]] she went to bed early.', tr: 'Yorgundu, [[bu yüzden]] erken yattı.' },
        ],
        not: '[[because]] sebebi, [[so]] sonucu, [[but]] ise zıt ya da beklenmedik durumu bağlar.',
      },
      {
        baslik: 'Üç Temel Bağlacın Görevi',
        metin: 'Her bağlaç kendisinden sonra gelen cümlenin görevini belirler. [[because]] "neden?" sorusunun cevabını getirir; arkasından daima olayın [[sebebi]] gelir. [[so]] ise "bunun sonucunda ne oldu?" sorusunu yanıtlar; arkasından [[sonuç]] gelir.\n\n[[but]] iki cümle arasında bir zıtlık, engel ya da beklentiye ters bir durum olduğunu gösterir. Örneğin "Kitap uzundu ama çok ilginçti" cümlesinde uzun olmasından sıkıcı olmasını beklerken tersi bir durum anlatılır. Bu üç bağlacın ortak noktası, iki tam cümleyi (özne + fiil içeren iki yargıyı) tek bir cümlede birleştirmeleridir.',
        ornekler: [
          { en: 'We took a taxi [[because]] we were late for the flight.', tr: 'Taksiye bindik [[çünkü]] uçuşa geç kalmıştık.' },
          { en: 'The restaurant was full, [[so]] we ate somewhere else.', tr: 'Restoran doluydu, [[bu yüzden]] başka bir yerde yedik.' },
          { en: 'The hotel was cheap, [[but]] the rooms were very clean.', tr: 'Otel ucuzdu [[ama]] odalar çok temizdi.' },
          { en: 'He speaks English well, [[but]] he is a bit shy.', tr: 'İngilizceyi iyi konuşuyor [[ama]] biraz utangaç.' },
        ],
        not: 'İkinci cümleyi okumadan önce bağlaca bak: [[because]] → sebep geliyor, [[so]] → sonuç geliyor, [[but]] → zıtlık geliyor.',
      },
      {
        baslik: 'because ve so Yönü ile Cümle Başında Kullanım',
        metin: '[[because]] ve [[so]] aslında aynı olayın iki farklı yönüdür. Önce sonucu sonra sebebi söylüyorsan [[because]] kullanırsın: "I missed the bus because I woke up late." Önce sebebi sonra sonucu söylüyorsan [[so]] kullanırsın: "I woke up late, so I missed the bus." İki cümle anlam olarak tamamen aynıdır, sadece vurgu sırası değişir.\n\nAyrıca [[because]] cümlenin [[başında]] da kullanılabilir; bu durumda Türkçedeki "-dığı için" anlamını verir ve iki cümle arasına virgül konur: [[Because I woke up late, I missed the bus.]] [[so]] ve [[but]] ise iki cümlenin ortasında yer alır; iki tam cümleyi birleştirirken önlerine genellikle virgül konur.',
        ornekler: [
          { en: '[[Because]] the road was icy, we drove very slowly.', tr: 'Yol buzlu [[olduğu için]] çok yavaş sürdük.' },
          { en: 'We drove very slowly [[because]] the road was icy.', tr: 'Çok yavaş sürdük [[çünkü]] yol buzlu idi.' },
          { en: 'The road was icy, [[so]] we drove very slowly.', tr: 'Yol buzlu idi, [[bu yüzden]] çok yavaş sürdük.' },
          { en: 'I called him twice, [[but]] he didn\'t answer.', tr: 'Onu iki kez aradım [[ama]] açmadı.' },
        ],
        not: '[[Because]] cümle başındaysa ilk cümlenin sonunda virgül olur; ortadaysa genellikle virgül gerekmez.',
      },
      {
        baslik: 'Sık Yapılan Hatalar',
        metin: 'Türkçe konuşanların yaptığı en klasik hata, [[because]] ile [[so]] bağlaçlarını aynı iki cümleyi bağlarken birlikte kullanmaktır. Türkçede "Yorgun olduğum için bu yüzden erken yattım" demediğimiz gibi, İngilizcede de "Because I was tired, so I went to bed" kesinlikle yanlıştır; iki bağlaçtan [[yalnızca biri]] seçilir.\n\nİkinci sık hata, sebep ile sonucun yerini ters çevirmektir ("It was cold because I wore a coat" yerine [[so I wore a coat]]). Üçüncü hata ise [[because]] ve [[so]] sonrasında özneyi unutmaktır. Türkçede fiil çekiminden özne anlaşılır ama İngilizcede ikinci cümlede de özne yazılır: "so made coffee" değil, [[so I made coffee]].',
        ornekler: [
          { en: '✗ Wrong: Because it rained, so we stayed in. → ✓ Right: [[Because]] it rained, we stayed in.', tr: 'Yanlış yerine: Yağmur [[yağdığı için]] içeride kaldık.' },
          { en: '✗ Wrong: I was hungry because I made a sandwich. → ✓ Right: I was hungry, [[so]] I made a sandwich.', tr: 'Yanlış yerine: Açtım, [[bu yüzden]] bir sandviç yaptım.' },
          { en: '✗ Wrong: She was busy, so didn\'t come. → ✓ Right: She was busy, [[so she]] didn\'t come.', tr: 'Yanlış yerine: Meşguldü, [[bu yüzden]] gelmedi.' },
          { en: '✗ Wrong: I like coffee, because I prefer tea. → ✓ Right: I like coffee, [[but]] I prefer tea.', tr: 'Yanlış yerine: Kahveyi severim [[ama]] çayı tercih ederim.' },
        ],
        not: 'Aynı iki yargıyı bağlarken ya [[because]] ya da [[so]] kullanılır; ikisi asla aynı iki cümleyi birlikte bağlamaz.',
      },
      {
        baslik: 'İnce Noktalar ve Kısa Özet',
        metin: 'Günlük konuşmada "Why?" (Neden?) sorusuna kısa cevap verirken [[Because...]] ile tek parça cevap verebilirsin: "Why are you smiling? — Because I passed the exam!" Ayrıca [[because]] ile [[because of]] arasındaki küçük farkı da bilmek işini kolaylaştırır: [[because]] arkasından tam cümle (özne + fiil), [[because of]] ise arkasından sadece isim ister: [[because it rained]] ama [[because of the rain]] (yağmur yüzünden).\n\nÖzetle: sebep açıklarken [[because]], sonuç bildirirken [[so]], zıtlık kurarken [[but]] kullan. İkinci bölümde özneyi unutma ve [[because]] ile [[so]] kelimelerini aynı iki cümleyi bağlamak için birlikte kullanma.',
        ornekler: [
          { en: 'The flight was delayed [[because]] the weather was bad.', tr: 'Uçuş ertelendi [[çünkü]] hava kötüydü.' },
          { en: 'The flight was delayed [[because of]] the bad weather.', tr: 'Uçuş kötü hava [[yüzünden]] ertelendi.' },
          { en: 'I stayed home [[because]] I was ill, [[so]] I missed the class.', tr: 'Hasta olduğum [[için]] evde kaldım, [[bu yüzden]] dersi kaçırdım.' },
          { en: 'He doesn\'t have a car, [[but]] he walks to work easily.', tr: 'Arabası yok [[ama]] işe kolayca yürüyor.' },
        ],
        not: '[[because]] + tam cümle ("because it was noisy"); [[because of]] + isim ("because of the noise").',
      },
    ],
  },
  'although_despite': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Türkçede Tek "-e Rağmen", İngilizcede İki Yapı',
        metin: 'B1 seviyesinde iki zıt ya da beklenmedik durumu sadece "but" ile değil, daha zengin ve akıcı kalıplarla bağlamak isteriz. Türkçede bunun en doğal yolu "-e rağmen" veya "-dığı hâlde" ifadeleridir. Üstelik Türkçede hem bir ismin ("yağmura rağmen") hem de bir fiilin ("yağmur yağmasına rağmen") arkasına aynı yapıyı getirebiliriz.\n\nİngilizcede ise arkasından ne geldiğine göre kelime seçimi değişir. Eğer arkasından [[tam bir cümle]] (özne + fiil) geliyorsa [[although]] veya [[even though]] kullanılır. Eğer arkasından [[isim]], [[zamir]] ya da [[-ing]] almış bir fiil geliyorsa [[despite]] veya [[in spite of]] seçilir. Bu tek ayrımı yakaladığınızda konu tamamen netleşir.',
        ornekler: [
          { en: '[[Although]] it rained all day, we still went hiking.', tr: 'Bütün gün yağmur [[yağmasına rağmen]] yine de yürüyüşe çıktık.' },
          { en: '[[Despite]] the heavy rain, we still went hiking.', tr: 'Şiddetli yağmura [[rağmen]] yine de yürüyüşe çıktık.' },
          { en: '[[In spite of]] being tired, she finished the report.', tr: 'Yorgun [[olmasına rağmen]] raporu bitirdi.' },
          { en: '[[Even though]] the test was hard, he got a high score.', tr: 'Sınav zor [[olduğu hâlde]] yüksek puan aldı.' },
        ],
        not: 'Seçim yaparken tek soru sor: Hemen arkasında [[özne + fiil]] var mı? Varsa [[although]], yoksa [[despite / in spite of]].',
      },
      {
        baslik: 'although ve even though + Tam Cümle',
        metin: '[[although]] bir bağlaçtır; bu yüzden kendisinden sonra mutlaka bir [[özne]] ve ona bağlı bir [[fiil]] bulunmalıdır. Örneğin "Although I was tired" doğrudur; çünkü "I" özne, "was" fiildir. [[even though]] ise [[although]] ile aynı dilbilgisi kuralına sahiptir ama anlamı biraz daha güçlüdür; Türkçedeki "-dığı hâlde / bile olsa" vurgusunu verir.\n\nBu iki yapı cümlenin hem başında hem ortasında yer alabilir. Cümle başında kullanıldıklarında iki bölüm arasına [[virgül]] konur. Cümle ortasında kullanıldıklarında ise virgül genellikle gerekmez. Günlük konuşmada bazen kısaltılmış [[though]] kelimesi de [[although]] yerine kullanılır.',
        ornekler: [
          { en: '[[Although]] she lives far away, we talk every week.', tr: 'Uzakta [[yaşamasına rağmen]] her hafta konuşuruz.' },
          { en: 'We enjoyed the picnic [[although]] it was a bit windy.', tr: 'Biraz rüzgârlı [[olmasına rağmen]] piknikten keyif aldık.' },
          { en: 'He kept smiling [[even though]] he was very nervous.', tr: 'Çok gergin [[olduğu hâlde]] gülümsemeye devam etti.' },
          { en: '[[Even though]] I set two alarms, I still overslept.', tr: 'İki alarm [[kurduğum hâlde]] yine uyuyakaldım.' },
        ],
        not: '[[even though]], [[although]] yapısından daha güçlü bir şaşkınlık veya zıtlık vurgular; ikisi de tam cümle ister.',
      },
      {
        baslik: 'despite ve in spite of + İsim, Zamir veya -ing',
        metin: '[[despite]] ve [[in spite of]] anlam bakımından birebir aynıdır; biri diğerinin yerine rahatlıkla kullanılabilir. İkisi de bağlaç değil [[edat]] olduğu için arkalarından tam cümle alamazlar. Onun yerine üç şey gelebilir: bir isim grubu ([[despite the traffic]]), bir zamir ([[despite that]]) ya da [[-ing]] almış bir fiil ([[in spite of working late]]).\n\nÖzellikle eylemi [[-ing]] ile kurmak çok pratiktir: "Although he had a headache" cümlesini [[Despite having a headache]] şeklinde kısaltabilirsin. Eğer [[despite]] veya [[in spite of]] sonrasında mutlaka tam bir cümle kurmak istersen araya [[the fact that]] köprüsünü eklersin: [[despite the fact that it was late]].',
        ornekler: [
          { en: 'They arrived on time [[despite]] the bad traffic.', tr: 'Kötü trafiğe [[rağmen]] zamanında vardılar.' },
          { en: '[[In spite of]] the cold weather, the café terrace was full.', tr: 'Soğuk havaya [[rağmen]] kafenin terası doluydu.' },
          { en: '[[Despite]] feeling nervous, he gave a great presentation.', tr: 'Gergin [[hissetmesine rağmen]] harika bir sunum yaptı.' },
          { en: 'She passed the interview [[despite the fact that]] she had little experience.', tr: 'Az deneyimi [[olmasına rağmen]] mülakatı geçti.' },
        ],
        not: '[[despite]] tek kelimedir (yanına "of" almaz); [[in spite of]] ise her zaman üç kelimedir.',
      },
      {
        baslik: 'Sık Yapılan Hatalar',
        metin: 'Bu konuda üç hata neredeyse tüm öğrencilerde görülür. Birincisi, [[in spite of]] ile karıştırıp [[despite of]] yazmaktır; İngilizcede "despite of" diye bir ifade yoktur, doğrusu ya [[despite]] ya da [[in spite of]] olur.\n\nİkinci büyük hata, [[although]] ile [[but]] kelimelerini aynı cümlede kullanmaktır. Türkçede bazen "Her ne kadar geç olsa da ama..." gibi bir hisle "Although it was expensive, but I bought it" denebiliyor; oysa iki zıtlık kelimesi aynı anda kullanılmaz, [[but]] atılır. Üçüncü hata ise [[despite]] arkasına doğrudan özne + fiil getirmektir: "Despite it rained" yanlıştır; doğrusu [[Although it rained]] veya [[Despite the rain]] olmalıdır.',
        ornekler: [
          { en: '✗ Wrong: Despite of the noise, I slept well. → ✓ Right: [[Despite]] the noise, I slept well.', tr: 'Yanlış yerine: Gürültüye [[rağmen]] iyi uyudum.' },
          { en: '✗ Wrong: Although he was ill, but he worked. → ✓ Right: [[Although]] he was ill, he worked.', tr: 'Yanlış yerine: Hasta [[olmasına rağmen]] çalıştı.' },
          { en: '✗ Wrong: Despite she tried hard, she lost. → ✓ Right: [[Despite trying]] hard, she lost.', tr: 'Yanlış yerine: Çok [[çabalamasına rağmen]] kaybetti.' },
          { en: '✗ Wrong: Although the rain, we walked home. → ✓ Right: [[In spite of]] the rain, we walked home.', tr: 'Yanlış yerine: Yağmura [[rağmen]] eve yürüdük.' },
        ],
        not: 'Asla [[despite of]] yazma ve [[although ... but]] ikilisini aynı cümlede kullanma.',
      },
      {
        baslik: 'however ile Farkı ve Kısa Özet',
        metin: 'Zıtlık anlatan bir diğer önemli kelime [[however]] (ancak / bununla birlikte) sözcüğüdür. [[although]] ve [[despite]] tek bir cümle içinde çalışırken, [[however]] genellikle [[iki ayrı cümleyi]] birbirine bağlar. İlk cümle noktayla (veya noktalı virgülle) biter, yeni cümle [[However,]] diye başlar ve hemen arkasından virgül gelir. [[however]] daha çok yazılı dilde ve resmî anlatımda tercih edilir.\n\nÖzetle tüm tabloyu şöyle toplayabilirsin: [[although / even though]] + özne + fiil; [[despite / in spite of]] + isim veya [[-ing]]; [[however]] ise noktadan sonra virgülle yeni cümle başında kullanılır.',
        ornekler: [
          { en: 'The hotel was quite old. [[However,]] the service was excellent.', tr: 'Otel oldukça eskiydi. [[Ancak]] hizmet mükemmeldi.' },
          { en: '[[Although]] the hotel was old, the service was excellent.', tr: 'Otel eski [[olmasına rağmen]] hizmet mükemmeldi.' },
          { en: '[[Despite]] the age of the hotel, the service was excellent.', tr: 'Otelin eski [[olmasına rağmen]] hizmet mükemmeldi.' },
          { en: 'We planned to leave early; [[however,]] the bus was delayed.', tr: 'Erken çıkmayı planladık; [[ancak]] otobüs gecikti.' },
        ],
        not: '[[However]] iki cümleyi tek başına virgülle birleştirmez; önüne nokta veya noktalı virgül, arkasına virgül gelir.',
      },
    ],
  },
  'however': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Bağlayıcı zarflar neden gereklidir?',
        metin: 'Kısa ve ayrı cümleler art arda geldiğinde yazı kopuk ve mekanik görünür. Türkçede bir cümleyi bitirip sonraki cümleye "Ancak,", "Bu nedenle," ya da "Ayrıca," diyerek güçlü bir köprü kurarız. İngilizcede aynı işi yapan kelimelere [[bağlayıcı zarf]] denir ve en temel üçlü [[however]], [[therefore]] ve [[moreover]] kelimeleridir.\n\nBu kelimeler özellikle B2 düzeyindeki yazılarda, e-postalarda ve akademik paragraflarda düşünceler arasındaki mantık akışını belirginleştirir. Okuyucu, sıradaki cümlenin bir karşıtlık mı, bir sonuç mu yoksa destekleyici bir ek bilgi mi getireceğini daha ilk kelimeden anlar. Böylece sadece doğru değil, olgun ve akıcı bir İngilizce kurmuş olursun.',
        ornekler: [
          { en: 'The hotel was expensive. [[However]], the service was excellent.', tr: 'Otel pahalıydı. [[Ancak]] hizmet mükemmeldi.' },
          { en: 'It rained heavily all night. [[Therefore]], the roads were flooded.', tr: 'Bütün gece şiddetli yağmur yağdı. [[Bu nedenle]] yollar sular altında kaldı.' },
          { en: 'The flat is bright and spacious. [[Moreover]], it is close to the metro.', tr: 'Daire aydınlık ve ferah. [[Ayrıca]] metroya da yakın.' },
          { en: 'She had little experience. [[However]], she learned the system quickly.', tr: 'Deneyimi azdı. [[Bununla birlikte]] sistemi hızla öğrendi.' },
        ],
        not: 'Bu üç kelime yeni cümleye [[anlam yönü]] verir: zıtlık, sonuç veya ek bilgi.',
      },
      {
        baslik: 'Üç temel geçiş: however, therefore ve moreover',
        metin: 'Her bağlayıcı zarf önceki cümleyle farklı bir ilişki kurar. [[however]] beklenmedik bir karşıtlık sunar; günlük konuşmadaki "but" kelimesinin daha resmi ve vurgulu halidir. [[therefore]] mantıksal bir sonucu açıklar; konuşma dilindeki "so" yerine yazılı anlatımda sıkça tercih edilir. [[moreover]] ise önceki fikri güçlendiren ek bir kanıt ya da avantaj ekler ve "and" bağlacından çok daha etkili bir vurgu taşır.\n\nTürkçeyle karşılaştırdığımızda eşleştirme oldukça nettir: [[however]] "ancak / bununla birlikte", [[therefore]] "bu nedenle / dolayısıyla", [[moreover]] ise "ayrıca / dahası" anlamına gelir. Resmi raporlarda ve denemelerde bu üçlüye hakim olmak anlatım gücünü doğrudan artırır.',
        ornekler: [
          { en: 'We planned to hike today. [[However]], the storm forced us to stay inside.', tr: 'Bugün yürüyüş yapmayı planladık. [[Ancak]] fırtına bizi içeride kalmaya zorladı.' },
          { en: 'Sales dropped by twenty percent. [[Therefore]], the company cut its budget.', tr: 'Satışlar yüzde yirmi düştü. [[Bu nedenle]] şirket bütçesini kıstı.' },
          { en: 'Cycling saves money. [[Moreover]], it keeps you fit and healthy.', tr: 'Bisiklete binmek para kazandırır. [[Dahası]], seni zinde ve sağlıklı tutar.' },
          { en: 'He missed three deadlines. [[Therefore]], his contract was not renewed.', tr: 'Üç teslim tarihini kaçırdı. [[Dolayısıyla]] sözleşmesi yenilenmedi.' },
        ],
        not: 'Günlük dilde [[but / so / and]], daha resmi yazılarda [[however / therefore / moreover]] öne çıkar.',
      },
      {
        baslik: 'Noktalama kuralı ve cümle içi yerleşim',
        metin: 'Bağlayıcı zarflar iki bağımsız cümleyi tek başına bir virgülle birbirine bağlayamaz. Öncesinde mutlaka bir [[nokta (.)]] ya da iki cümle anlamca çok yakınsa bir [[noktalı virgül (;)]] kullanılır. Kelime cümle başındaysa hemen arkasına bir [[virgül (,)]] konur.\n\nBu kelimeleri her zaman cümle başında kullanmak zorunda değilsin. Öznenin ya da ilk ögenin hemen arkasına, [[iki virgül arasına]] yerleştirdiğinde vurgu daha zarif ve doğal olur. Özellikle [[however]] kelimesi cümle sonunda da görülebilir; o durumda önüne bir virgül gelir. Noktalamaya özen göstermek sınavlarda ve profesyonel yazılarda çok puan kazandırır.',
        ornekler: [
          { en: 'The task was difficult[[; however,]] we finished it on time.', tr: 'Görev zordu[[; ancak]] onu zamanında bitirdik.' },
          { en: 'The price is high. The quality[[, however,]] is worth every penny.', tr: 'Fiyat yüksek. Kalite [[ise]] her kuruşuna değer.' },
          { en: 'The evidence is clear[[; therefore,]] no further tests are needed.', tr: 'Kanıtlar açık[[; bu nedenle]] ek teste gerek yok.' },
          { en: 'I love summer. I don\'t enjoy extreme heat[[, however]].', tr: 'Yazı severim. [[Yine de]] aşırı sıcaktan hoşlanmam.' },
        ],
        not: 'İki tam cümleyi [[, however,]] ile yapıştırma; öncesine mutlaka [[nokta]] veya [[noktalı virgül]] koy.',
      },
      {
        baslik: 'Although, despite ve however arasındaki yapı farkı',
        metin: 'Zıtlık anlatan kelimeler anlamca yakın olsa da cümle yapıları birbirinden tamamen farklıdır. [[although]] ve [[even though]] tek bir cümlenin içinde iki yan cümleyi bağlar ve arkalarından mutlaka özne + fiil içeren tam bir cümle gelir. [[despite]] ve [[in spite of]] ise birer edattır; bu yüzden arkalarından tam cümle değil, yalnızca bir [[isim]] ya da [[-ing]] alan bir fiil gelir.\n\n[[however]] ise bu ikisinden farklı olarak iki ayrı cümle arasında durur ve yeni cümleyi başlatır. Aynı düşünceyi üç farklı yapıyla kurabilmek B2 seviyesinde yazma esnekliğinin en güçlü göstergesidir. Hangisini seçersen seç, arkasındaki yapıya ve noktalamaya dikkat etmelisin.',
        ornekler: [
          { en: '[[Although]] it was expensive, we bought the jacket.', tr: 'Pahalı [[olmasına rağmen]] ceketi aldık.' },
          { en: '[[Despite]] the high price, we bought the jacket.', tr: 'Yüksek fiyata [[rağmen]] ceketi aldık.' },
          { en: 'It was expensive. [[However]], we bought the jacket.', tr: 'Pahalıydı. [[Ancak]] ceketi aldık.' },
          { en: '[[In spite of]] feeling tired, she attended the meeting.', tr: 'Yorgun hissetmesine [[rağmen]] toplantıya katıldı.' },
        ],
        not: '[[although]] + tam cümle, [[despite]] + isim/-ing, [[however]] + yeni cümle şeklinde ezberle.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'En yaygın hata, iki bağımsız cümleyi yalnızca virgülle ayırıp araya [[however]] ya da [[therefore]] koymaktır. "It was cold, however, we went out" cümlesi İngilizce yazım kurallarına göre yanlıştır; "cold" kelimesinden sonra nokta ya da noktalı virgül gerekir. Bir diğer sık hata, [[however]] kelimesinden sonraki virgülü unutmaktır.\n\nAyrıca [[however]] ile "but" bağlacını aynı cümlede üst üste kullanmak da anlatımı bozar ("But, however..." denmez). Kısaca özetlersek: zıtlık için [[however]], sonuç için [[therefore]], ek bilgi için [[moreover]] seç; öncesine nokta veya noktalı virgül koy ve kelimenin çevresini virgülle ayır.',
        ornekler: [
          { en: 'It was cold[[; however,]] we went out for a walk.', tr: 'Hava soğuktu[[; ancak]] yürüyüşe çıktık.' },
          { en: 'He studied hard. [[Therefore,]] he passed with high marks.', tr: 'Çok çalıştı. [[Bu nedenle]] yüksek notlarla geçti.' },
          { en: 'The course is free. [[Moreover,]] all materials are included.', tr: 'Kurs ücretsiz. [[Ayrıca]] tüm materyaller dahil.' },
          { en: 'We waited for an hour. She[[, however,]] never arrived.', tr: 'Bir saat bekledik. O [[ise]] hiç gelmedi.' },
        ],
        not: '[[But]] ile [[however]] aynı yerde kullanılmaz; ikisinden yalnızca birini seç.',
      },
    ],
  },
  'ing_fiil': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'İki fiil yan yana gelince neden -ing kullanılır?',
        metin: 'Türkçede bir eylemi başka bir fiilin nesnesi yaparken ilk fiile "-me / -ma" ya da "-mek / -mak" ekleriz: "Yüzmeyi seviyorum", "Beklemekten hoşlanmam." Bu ek fiili bir isim gibi kullanmamızı sağlar. İngilizcede de aynı mantık vardır ve bunu yapmanın en yaygın yollarından biri ikinci fiilin sonuna [[-ing]] eklemektir.\n\nÖrneğin "enjoy" fiilinden sonra başka bir eylem geliyorsa o eylem yalın kalmaz, [[-ing]] alarak isimleşir. Bu yapı şimdiki zamanla karıştırılmamalıdır. "I enjoy swimming" cümlesinde şu an yüzmüyoruz; yalnızca "yüzme" eyleminden keyif aldığımızı söylüyoruz. Cümlenin zamanını baştaki ana fiil belirler.',
        ornekler: [
          { en: 'I enjoy [[swimming]] in the sea.', tr: 'Denizde [[yüzmekten]] keyif alırım.' },
          { en: 'She loves [[reading]] before bed.', tr: 'Yatmadan önce [[okumayı]] sever.' },
          { en: '[[Walking]] every morning is good for you.', tr: 'Her sabah [[yürümek]] sana iyi gelir.' },
          { en: 'We finished [[cooking]] ten minutes ago.', tr: 'On dakika önce [[yemek pişirmeyi]] bitirdik.' },
        ],
        not: 'Buradaki [[-ing]] şimdiki zaman değil, Türkçedeki [[-me/-ma]] isim-fiil ekidir.',
      },
      {
        baslik: 'Arkasına -ing isteyen temel fiiller',
        metin: 'İngilizcede bazı fiiller arkalarından başka bir fiil geldiğinde her zaman [[-ing]] ister. A2 seviyesinde ilk öğrenmen gereken altı temel fiil şunlardır: [[enjoy]] (keyif almak), [[finish]] (bitirmek), [[avoid]] (kaçınmak), [[mind]] (sakınca görmek / dert etmek), [[suggest]] (önermek) ve [[keep]] (devam etmek). Bu fiillerden sonra araya "to" girmez.\n\nÖzellikle [[mind]] fiili günlük konuşmada soru ve olumsuz cümlelerde çok kullanılır. "Do you mind opening the window?" kibar bir ricadır. "I don\'t mind waiting" ise "Beklemek benim için sorun değil" anlamına gelir. Ana fiil geçmiş zamana ya da üçüncü tekil şahsa çekilse bile ikinci fiil hep [[-ing]] halinde kalır.',
        ornekler: [
          { en: 'He [[avoids]] [[driving]] in heavy traffic.', tr: 'Yoğun trafikte [[araba sürmekten]] kaçınır.' },
          { en: 'I don\'t [[mind]] [[waiting]] for a few minutes.', tr: 'Birkaç dakika [[beklemeyi]] sorun etmem.' },
          { en: 'She [[suggested]] [[taking]] the early train.', tr: 'Erken trene [[binmeyi]] önerdi.' },
          { en: 'They [[kept]] [[talking]] during the film.', tr: 'Film boyunca [[konuşmaya]] devam ettiler.' },
        ],
        not: '[[enjoy]], [[finish]], [[avoid]], [[mind]], [[suggest]] ve [[keep]] arkasına hep [[-ing]] alır.',
      },
      {
        baslik: 'Edatlardan sonra fiil -ing alır',
        metin: 'İngilizcenin en düzenli ve güvenilir kurallarından biri şudur: Bir [[edattan]] (in, on, at, about, of, for, from, before, after, without, instead of) sonra bir fiil geliyorsa o fiil mutlaka [[-ing]] alır. Türkçede "çizimde iyiyim" ya da "kahvaltı yapmadan" dediğimiz bu ifadeler İngilizcede doğrudan edat + [[-ing]] kalıbıyla kurulur.\n\nÖzellikle sıfat + edat kalıplarını bir bütün olarak öğrenmek çok işine yarar: [[good at]] (bir konuda iyi), [[interested in]] (ilgili), [[afraid of]] (korkan), [[tired of]] (bıkmış) gibi. Ayrıca "Thank you for helping me" veya "Before leaving the house" gibi günlük cümlelerin tamamı aynı kurala dayanır.',
        ornekler: [
          { en: 'She is very [[good at]] [[drawing]] portraits.', tr: 'Portre [[çizmekte]] çok iyidir.' },
          { en: 'I am [[interested in]] [[learning]] Spanish.', tr: 'İspanyolca [[öğrenmekle]] ilgileniyorum.' },
          { en: 'He left [[without]] [[saying]] goodbye.', tr: 'Hoşça kal [[demeden]] gitti.' },
          { en: 'Thank you [[for]] [[helping]] us today.', tr: 'Bugün bize [[yardım ettiğin için]] teşekkürler.' },
        ],
        not: 'Edat görürsen arkadaki fiile düşünmeden [[-ing]] ekle: [[at / in / of / for / without + -ing]].',
      },
      {
        baslik: 'Sık yapılan hatalar ve yazım incelikleri',
        metin: 'Türkçe konuşanların en sık yaptığı hata [[enjoy]] ya da [[finish]] gibi fiillerden sonra "to" kullanmaktır. "I enjoy to swim" yanlıştır; doğrusu "I enjoy swimming" olmalıdır. İkinci yaygın hata ise edattan sonra fiili yalın bırakmaktır: "good at draw" değil, "good at drawing" denir.\n\n[[-ing]] eklerken üç basit kuralı da aklında tut: Sonu tek "-e" ile biten fiillerde "e" düşer ([[make → making]]). Tek heceli ve kısa sesli + tek ünsüzle biten fiillerde son harf çift yazılır ([[swim → swimming]], [[run → running]]). Olumsuz bir isim-fiil kurarken [[-ing]] alan fiilin önüne sadece [[not]] konur: "not waking up", "not smoking" gibi.',
        ornekler: [
          { en: 'I enjoy [[playing]] chess.', tr: 'Satranç [[oynamaktan]] keyif alırım.' },
          { en: 'She is afraid of [[making]] mistakes.', tr: 'Hata [[yapmaktan]] korkuyor.' },
          { en: 'Thank you for [[not smoking]] inside.', tr: 'İçeride [[sigara içmediğiniz için]] teşekkürler.' },
          { en: 'We decided to walk instead of [[taking]] a taxi.', tr: 'Taksiye [[binmek]] yerine yürümeye karar verdik.' },
        ],
        not: 'Olumsuz yaparken [[not]] kelimesi doğrudan [[-ing]] fiilinin önüne gelir: [[not going]].',
      },
      {
        baslik: 'Kısa özet ve hatırlama ipucu',
        metin: 'İngilizcede bir fiilden sonra gelen ikinci fiilin ne alacağı, baştaki fiile veya önündeki edata bağlıdır. Bu derste gördüğümüz gibi [[enjoy]], [[finish]], [[avoid]], [[mind]], [[suggest]] ve [[keep]] fiilleri arkalarından her zaman [[-ing]] ister. Bu altı fiili kendi hayatından birer cümleyle eşleştirirsen kalıcı olarak aklında kalır.\n\nİkinci büyük kural ise neredeyse tüm edatları kapsar: [[at]], [[in]], [[about]], [[of]], [[for]], [[before]], [[after]], [[without]] gibi edatlardan sonra fiil gelirse kesinlikle [[-ing]] eklenir. Nadir bir istisna olan "but / except" sonrası yalın fiil ("He did nothing but wait") dışında bu kural seni hiç yarı yolda bırakmaz.',
        ornekler: [
          { en: 'Do you [[mind]] [[closing]] the door?', tr: 'Kapıyı [[kapatmanda]] sakınca var mı?' },
          { en: 'Wash your hands [[before]] [[eating]].', tr: '[[Yemek yemeden]] önce ellerini yıka.' },
          { en: 'She [[finished]] [[writing]] her report early.', tr: 'Raporunu [[yazmayı]] erken bitirdi.' },
          { en: 'I am thinking [[about]] [[moving]] to another city.', tr: 'Başka bir şehre [[taşınmayı]] düşünüyorum.' },
        ],
        not: 'Önce baştaki [[fiile]] ya da [[edata]] bak; kuralı onlar belirler.',
      },
    ],
  },
  'to_fiil': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'İkinci fiili neden to ile bağlarız?',
        metin: 'Türkçede bir isteği ya da kararı anlatırken iki fiili yan yana getirir ve ilk fiile "-mek / -mak" ekleriz: "İngilizce öğrenmek istiyorum", "Erken uyumaya karar verdim." İngilizcede pek çok fiil, arkadan gelen ikinci fiili kendine [[to]] kelimesiyle bağlar. Buradaki [[to]], yer yön bildiren edat değil, fiilin önüne gelen mastar işaretidir.\n\nBu yapıda [[to]] kelimesinden sonra gelen fiil her zaman [[yalın haldedir]]; yani "-s", "-ed" ya da "-ing" gibi hiçbir ek almaz. Cümlenin zamanını ve özneye göre çekimini yalnızca birinci fiil taşır. Bu sayede ikinci fiili hiç değiştirmeden yüzlerce farklı cümle kurabilirsin.',
        ornekler: [
          { en: 'I want [[to learn]] English well.', tr: 'İngilizceyi iyi [[öğrenmek]] istiyorum.' },
          { en: 'She decided [[to buy]] a new laptop.', tr: 'Yeni bir dizüstü bilgisayar [[almaya]] karar verdi.' },
          { en: 'We hope [[to visit]] Izmir next summer.', tr: 'Gelecek yaz İzmir\'i [[ziyaret etmeyi]] umuyoruz.' },
          { en: 'They plan [[to start]] the project on Monday.', tr: 'Projeye pazartesi [[başlamayı]] planlıyorlar.' },
        ],
        not: '[[to]] + yalın fiil kalıbında ikinci fiil asla ek almaz.',
      },
      {
        baslik: 'Arkasına to + fiil alan temel fiiller',
        metin: 'Geleceğe dönük bir istek, niyet, plan, karar ya da söz bildiren fiiller çoğunlukla [[to + yalın fiil]] ile devam eder. A2 seviyesinde en sık karşılaşacağın fiiller şunlardır: [[want]] (istemek), [[decide]] (karar vermek), [[hope]] (ummak), [[plan]] (planlamak), [[need]] (ihtiyaç duymak), [[refuse]] (reddetmek), [[promise]] (söz vermek) ve [[would like]] (istemek, kibar).\n\nBurada güzel bir anlam ipucu vardır: Bu fiillerin neredeyse tamamı henüz olmamış, ileride yapılacak bir eyleme işaret eder. "I need to rest", "She refused to answer" veya "I\'d like to order" gibi kalıplar günlük İngilizcenin bel kemiğini oluşturur.',
        ornekler: [
          { en: 'You [[need]] [[to rest]] after such a long trip.', tr: 'Bu kadar uzun bir yolculuktan sonra [[dinlenmeye]] ihtiyacın var.' },
          { en: 'He [[refused]] [[to sign]] the document.', tr: 'Belgeyi [[imzalamayı]] reddetti.' },
          { en: 'I [[promise]] [[to call]] you tonight.', tr: 'Seni bu gece [[arayacağıma]] söz veriyorum.' },
          { en: 'We would [[like]] [[to book]] a table for two.', tr: 'İki kişilik bir masa [[ayırtmak]] isteriz.' },
        ],
        not: 'İstek, karar, plan ve umut bildiren fiiller genellikle [[to + fiil]] ister.',
      },
      {
        baslik: 'Amaç bildiren to: "-mek için"',
        metin: 'Türkçede bir işi neden yaptığımızı anlatırken fiile "-mek için" ekleriz: "Ekmek almak için markete gittim." İngilizcede bu anlamı tek başına [[to + yalın fiil]] verir. Türkçedeki "için" kelimesine bakıp önüne "for" koymaya hiç gerek yoktur; [[to]] kelimesi zaten "için" anlamını içinde taşır.\n\nPeki "for" ne zaman kullanılır? Arkasından bir fiil değil de bir [[isim]] geliyorsa [[for]] kullanırsın. Yani "ekmek için" derken "for bread", "ekmek almak için" derken "to buy bread" denir. Bu küçük ama çok önemli ayrımı kavradığında cümlelerin anında doğal bir İngilizceye dönüşür.',
        ornekler: [
          { en: 'I went to the market [[to buy]] some bread.', tr: 'Biraz ekmek [[almak için]] markete gittim.' },
          { en: 'She studies hard [[to pass]] the exam.', tr: 'Sınavı [[geçmek için]] çok çalışıyor.' },
          { en: 'He called me [[to ask]] a quick question.', tr: 'Kısa bir soru [[sormak için]] beni aradı.' },
          { en: 'We stopped at a cafe [[for]] coffee.', tr: 'Kahve [[için]] bir kafede durduk.' },
        ],
        not: 'Fiil varsa [[to + fiil]] (to buy), sadece isim varsa [[for + isim]] (for bread) kullan.',
      },
      {
        baslik: 'Sık yapılan hatalar ve ince noktalar',
        metin: 'En sık yapılan iki hatadan biri, [[to]] kelimesinden sonraki fiile zaman ya da şahıs eki eklemektir. "She wants to goes" ya da "He decided to went" yanlıştır; doğrusu "She wants to go" ve "He decided to go" biçimindedir. İkinci yaygın hata ise amaç bildirirken "for" ile "to" kelimelerini yan yana koymaktır: "I came here for to study" değil, "I came here to study" denir.\n\nOlumsuz bir mastar kurarken [[not]] kelimesini [[to]] öncesine koyarız: [[not to go]], [[not to tell]]. Ayrıca [[want]] ve [[need]] gibi fiillerden sonra araya bir kişi ekleyip başkası için istek belirtebiliriz: "I want you to stay" (Kalmanı istiyorum).',
        ornekler: [
          { en: 'He wants [[to travel]] abroad this year.', tr: 'Bu yıl yurt dışına [[seyahat etmek]] istiyor.' },
          { en: 'I decided [[not to buy]] that coat.', tr: 'O paltoyu [[almamaya]] karar verdim.' },
          { en: 'She promised [[not to be]] late again.', tr: 'Bir daha geç [[kalmamaya]] söz verdi.' },
          { en: 'I want [[you to help]] me with this box.', tr: 'Bu kutu konusunda [[bana yardım etmeni]] istiyorum.' },
        ],
        not: 'Olumsuz mastarda sıra [[not to + fiil]] şeklindedir: [[decided not to go]].',
      },
      {
        baslik: 'Kısa özet ve kontrol listesi',
        metin: 'Bu derste [[to + yalın fiil]] yapısının iki temel görevini öğrendik. Birincisi, [[want]], [[decide]], [[hope]], [[plan]], [[need]], [[refuse]] ve [[promise]] gibi fiilleri ikinci bir fiile bağlamaktır. İkincisi ise bir eylemin amacını, yani Türkçedeki "-mek için" anlamını kısaca ve doğal biçimde ifade etmektir.\n\nCümle kurarken kendine üç kısa soru sorabilirsin: Birinci fiil zamanına ve öznesine göre çekildi mi? [[to]] arkasındaki ikinci fiil tamamen yalın mı? Amaç anlatırken fiilin önüne gereksiz yere "for" koydum mu? Bu üç noktaya dikkat ettiğinde hata yapma ihtimalin neredeyse sıfıra iner.',
        ornekler: [
          { en: 'We plan [[to meet]] at the station at six.', tr: 'Saat altıda istasyonda [[buluşmayı]] planlıyoruz.' },
          { en: 'She saved money [[to buy]] a bicycle.', tr: 'Bisiklet [[almak için]] para biriktirdi.' },
          { en: 'They chose [[not to wait]] in the long queue.', tr: 'Uzun kuyrukta [[beklememeyi]] seçtiler.' },
          { en: 'I hope [[to see]] you again soon.', tr: 'Seni yakında tekrar [[görmeyi]] umuyorum.' },
        ],
        not: 'Çekim hep [[ilk fiilde]] yapılır; bu yapıda [[to]] sonrası her zaman yalın kalır.',
      },
    ],
  },
  'ing_to_fark': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Tek bir ek değişince anlam neden tamamen değişir?',
        metin: 'İngilizcede "like" ya da "start" gibi bazı fiiller hem [[-ing]] hem [[to]] aldığında anlamları neredeyse aynı kalır. Ancak dört çok sık kullanılan fiilde bu seçim cümlenin anlamını baştan sona değiştirir: [[stop]], [[remember]], [[forget]] ve [[try]]. Türkçede bu farkı genellikle iki farklı fiille ya da "-meyi / -mek için" ayrımıyla ifade ederiz.\n\nBu dört fiili ezberlemek yerine arkasındaki genel mantığı yakalamak işini çok kolaylaştırır. [[-ing]] çoğu zaman [[zaten başlamış, sürmekte olan ya da geçmişte yaşanmış]] bir eyleme bakar. [[to]] ise [[henüz yapılmamış bir amaca, göreve ya da ileriye dönük bir çabaya]] işaret eder. Şimdi bu mantığı fiil fiil inceleyelim.',
        ornekler: [
          { en: 'I stopped [[smoking]] last year.', tr: 'Geçen yıl [[sigara içmeyi]] bıraktım.' },
          { en: 'I stopped [[to smoke]] outside the building.', tr: 'Binanın dışında [[sigara içmek için]] durdum.' },
          { en: 'I remember [[meeting]] her in Ankara.', tr: 'Onunla Ankara\'da [[tanıştığımı]] hatırlıyorum.' },
          { en: 'Remember [[to lock]] the front door.', tr: 'Ön kapıyı [[kilitlemeyi]] hatırla.' },
        ],
        not: 'Genel pusula: [[-ing]] süren veya geçmişteki iş, [[to]] yapılacak amaç veya görev.',
      },
      {
        baslik: 'stop + -ing ile stop + to arasındaki keskin fark',
        metin: '[[stop + -ing]] bir işi ya da alışkanlığı tamamen kesmek, bırakmak, sonlandırmak demektir. Eylem zaten sürüyordur ve sen ona son verirsin. Örneğin "He stopped talking" cümlesinde konuşma eylemi sona erer. Türkçede bunu "-meyi bırakmak / kesmek" diye çeviririz.\n\n[[stop + to]] yapısında ise başka bir şey yapmak için yürümeyi, çalışmayı ya da o anki işini durdurursun. Buradaki [[to]] aslında amaç bildiren "-mek için" yapısıdır. "He stopped to talk to me" dersen adam yürümeyi durdurmuş ve benimle konuşmaya başlamıştır. Gördüğün gibi iki cümle birbirinin neredeyse tam zıttıdır.',
        ornekler: [
          { en: 'Please stop [[making]] so much noise.', tr: 'Lütfen bu kadar gürültü [[yapmayı]] bırak.' },
          { en: 'We stopped [[to buy]] some water on the way.', tr: 'Yolda biraz su [[almak için]] durduk.' },
          { en: 'It finally stopped [[raining]] around noon.', tr: 'Öğlene doğru nihayet yağmur [[yağmayı]] kesti.' },
          { en: 'She stopped [[to check]] her messages.', tr: 'Mesajlarını [[kontrol etmek için]] durdu.' },
        ],
        not: '[[stop + -ing]] eylemi bitirir; [[stop + to]] o eylemi yapmak için mola verir.',
      },
      {
        baslik: 'remember ve forget ile zamanın yönü',
        metin: '[[remember]] ve [[forget]] fiillerinde zaman okunun yönü her şeyi belirler. Eğer eylem geçmişte zaten yaşanmışsa ve sen o anıyı zihninde tutuyorsan ya da unutuyorsan [[-ing]] kullanılır. "I will never forget seeing the ocean for the first time" cümlesinde okyanusu daha önce gördün ve bu anıyı hiç unutmayacaksın.\n\nEğer ortada yapılması gereken bir görev varsa ve sen o işi yapmayı hatırladıysan ya da yapmadan geçtiysen [[to]] kullanılır. "I forgot to send the email" cümlesinde e-posta gönderilmemiştir. Yani [[remember / forget + to]] bir sorumluluğu yerine getirip getirmemeyi, [[-ing]] ise geçmişte kalmış bir deneyimi anlatır.',
        ornekler: [
          { en: 'I clearly remember [[locking]] the door before I left.', tr: 'Çıkmadan önce kapıyı [[kilitlediğimi]] net hatırlıyorum.' },
          { en: 'Did you remember [[to buy]] milk on your way home?', tr: 'Eve gelirken süt [[almayı]] hatırladın mı?' },
          { en: 'I\'ll never forget [[visiting]] Cappadocia in winter.', tr: 'Kışın Kapadokya\'yı [[ziyaret ettiğimi]] asla unutmayacağım.' },
          { en: 'Sorry, I forgot [[to reply]] to your message.', tr: 'Üzgünüm, mesajına [[cevap vermeyi]] unuttum.' },
        ],
        not: 'Geçmişteki anı = [[-ing]]; yapman gereken görev = [[to]].',
      },
      {
        baslik: 'try + -ing ile try + to: denemek mi, çabalamak mı?',
        metin: 'Türkçede hem "denemek" hem "çalışmak / çabalamak" fiilleri birbirine yakın kullanıldığı için [[try]] en çok karıştırılan fiillerden biridir. [[try + to]] zor bir işi başarmak için emek harcamak, uğraşmak demektir. Çoğu zaman işin kolay olmadığı ya da başarısız olunabileceği hissedilir: "I tried to lift the box, but it was too heavy."\n\n[[try + -ing]] ise bir sorunu çözmek için yeni bir yöntem denemek, "bakalım işe yarayacak mı" diye test etmektir. Bilgisayarın donduğunda arkadaşın sana "Try restarting it" der; yeniden başlatmak zor bir iş değildir, sadece olası bir çözümdür. Bu ayrım konuşmana büyük bir doğallık katar.',
        ornekler: [
          { en: 'I tried [[to open]] the jar, but the lid was stuck.', tr: 'Kavanozu [[açmaya çalıştım]] ama kapak sıkışmıştı.' },
          { en: 'Try [[adding]] a little lemon juice to the soup.', tr: 'Çorbaya biraz limon suyu [[eklemeyi dene]].' },
          { en: 'She is trying [[to learn]] ten new words every day.', tr: 'Her gün on yeni kelime [[öğrenmeye çalışıyor]].' },
          { en: 'If you can\'t sleep, try [[drinking]] warm herbal tea.', tr: 'Uyuyamıyorsan ılık bitki çayı [[içmeyi dene]].' },
        ],
        not: 'Zor bir şey için çabalamak [[try + to]], bir çözüm önerisi denemek [[try + -ing]] olur.',
      },
      {
        baslik: 'Sık yapılan hatalar, ince noktalar ve kısa özet',
        metin: 'Öğrencilerin en sık düştüğü tuzak, "Sigarayı bıraktım" demek isterken "I stopped to smoke" demektir; bu cümle tam tersi "Sigara içmek için durdum" anlamına gelir. Aynı şekilde "Ödevi yapmayı unuttum" derken "I forgot doing my homework" yerine mutlaka "I forgot to do my homework" kullanılmalıdır.\n\nB1 seviyesinde bir ince nokta daha ekleyelim: [[regret]] (pişman olmak) fiili de benzer çalışır. [[regret + -ing]] geçmişte yaptığın bir şeye pişman olmaktır ("I regret saying that"). [[regret + to]] ise resmi bir kötü haber verirken kullanılır ("We regret to inform you..."). Özetle, bu fiillerde önce eylemin yönüne bak: geçmiş/süren/yöntem için [[-ing]], amaç/görev/çaba için [[to]] seç.',
        ornekler: [
          { en: 'I regret [[spending]] so much money on that phone.', tr: 'O telefona bu kadar çok para [[harcadığıma]] pişmanım.' },
          { en: 'We regret [[to inform]] you that the flight is cancelled.', tr: 'Uçuşun iptal edildiğini size [[bildirmekten]] üzüntü duyarız.' },
          { en: 'He forgot [[to take]] his umbrella and got wet.', tr: 'Şemsiyesini [[almayı]] unuttu ve ıslandı.' },
          { en: 'She stopped [[eating]] sugar two months ago.', tr: 'İki ay önce şeker [[yemeyi]] bıraktı.' },
        ],
        not: 'Cümleyi kurduktan sonra anlamı test et: [[bırakmak mı]], [[durup yapmak mı]]?',
      },
    ],
  },
  'if0_1': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Türkçede -sa/-se, İngilizcede if',
        metin: 'Türkçede bir koşul kurarken fiilin sonuna "-sa / -se" ekleriz: "Yağmur yağarsa evde kalırım", "Suyu ısıtırsan kaynar." İngilizcede böyle bir fiil eki yoktur; onun yerine koşul cümlesinin başına [[if]] (eğer) bağlacı gelir. Her koşul cümlesi iki parçadan oluşur: [[if]] ile başlayan koşul tarafı ve sonucu anlatan ana cümle tarafı.\n\nBu iki parçanın yerini rahatça değiştirebilirsin. Eğer [[if]] kısmı cümlenin başındaysa iki parçanın arasına mutlaka [[virgül (,)]] konur. Eğer sonuç cümlesi başta, [[if]] kısmı ortadaysa araya virgül konmaz. Bu küçük noktalama kuralı tüm if tiplerinde aynı şekilde geçerlidir.',
        ornekler: [
          { en: '[[If]] it rains, I\'ll stay at home.', tr: 'Yağmur [[yağarsa]], evde kalacağım.' },
          { en: 'I\'ll stay at home [[if]] it rains.', tr: 'Yağmur [[yağarsa]] evde kalacağım.' },
          { en: '[[If]] you heat ice, it melts.', tr: 'Buzu [[ısıtırsan]], erir.' },
          { en: 'Plants die [[if]] they don\'t get enough water.', tr: 'Bitkiler yeterince su [[almazsa]] ölür.' },
        ],
        not: '[[If]] baştaysa ortada [[virgül]] var; [[if]] ortadaysa virgül yok.',
      },
      {
        baslik: '0. tip (Zero Conditional): Her zaman doğru gerçekler',
        metin: '0. tip koşul cümleleri belirli bir günü değil, [[her zaman geçerli olan]] genel gerçekleri, doğa kurallarını ve değişmeyen alışkanlıkları anlatır. "Bunu yaparsan her zaman şu olur" mantığıyla çalışır. Bu yüzden iki tarafta da [[geniş zaman (Simple Present)]] kullanılır.\n\nTürkçeye genellikle geniş zamanla çevrilir: "Kahve içersem uyuyamam", "Kırmızı ile maviyi karıştırırsan mor elde edersin." 0. tipte [[if]] yerine çoğu zaman [[when]] (ne zaman ... -sa) koysan bile anlam neredeyse hiç değişmez; çünkü durum her seferinde aynı sonucu verir. Bilimsel gerçekler ve günlük rutinler için en doğru kalıp budur.',
        ornekler: [
          { en: 'If you [[heat]] water to 100 degrees, it [[boils]].', tr: 'Suyu 100 dereceye [[ısıtırsan]], [[kaynar]].' },
          { en: 'If I [[drink]] coffee at night, I [[can\'t sleep]].', tr: 'Gece kahve [[içersem]], [[uyuyamam]].' },
          { en: 'If you [[press]] this button, the machine [[starts]].', tr: 'Bu düğmeye [[basarsan]], makine [[çalışır]].' },
          { en: 'People [[get]] hungry if they [[skip]] breakfast.', tr: 'İnsanlar kahvaltıyı [[atlarsa]] [[acıkır]].' },
        ],
        not: '0. tip formülü: [[If + geniş zaman, geniş zaman]]. Her zaman doğru olan durumlar içindir.',
      },
      {
        baslik: '1. tip (First Conditional): Gelecekteki gerçek olasılıklar',
        metin: '1. tip koşul cümleleri gelecekte [[gerçekten olabilecek]] belirli bir durumdan ve onun olası sonucundan söz eder. Örneğin gökyüzünde kara bulutlar var ve yağmur yağması muhtemel: "If it rains, I\'ll take a taxi." Burada genel bir doğa kanunu değil, bugünkü ya da yarınki somut bir olasılık anlatılır.\n\nKalıp çok nettir: [[if]] tarafında [[geniş zaman (Simple Present)]], sonuç tarafında ise [[will + yalın fiil]] kullanılır. Konuşurken "I will" yerine [[I\'ll]], "will not" yerine [[won\'t]] kısaltmaları çok yaygındır. Koşul gerçekçi olduğu sürece gelecek planları, uyarılar ve teklifler için hep 1. tip seçilir.',
        ornekler: [
          { en: 'If you [[study]] regularly, you [[will pass]] the test.', tr: 'Düzenli [[çalışırsan]], testi [[geçeceksin]].' },
          { en: 'If we [[don\'t hurry]], we\'ll [[miss]] the bus.', tr: '[[Acele etmezsek]], otobüsü [[kaçıracağız]].' },
          { en: 'She [[won\'t come]] if she [[feels]] tired tonight.', tr: 'Bu gece yorgun [[hissederse]] [[gelmeyecek]].' },
          { en: 'If it [[is]] sunny tomorrow, we\'ll [[go]] to the beach.', tr: 'Yarın hava güneşli [[olursa]], plaja [[gideceğiz]].' },
        ],
        not: '1. tip formülü: [[If + geniş zaman, will + yalın fiil]].',
      },
      {
        baslik: 'Sık yapılan hatalar ve kullanışlı çeşitlemeler',
        metin: 'Türkçe konuşanların en sık yaptığı hata, gelecekten bahsettiğimiz için [[if]] tarafına da "will" koymaktır. "If it will rain tomorrow" kesinlikle yanlıştır; doğrusu "If it rains tomorrow" olmalıdır. İngilizcede [[if]] yan cümlesi gelecek zaman anlamı taşısa bile biçim olarak [[geniş zamanda]] kalır. Üçüncü tekil şahısta "-s" ekini (rains, goes, finishes) unutmamak da çok önemlidir.\n\nGüzel bir ince nokta: 1. tipin sonuç tarafında her zaman "will" kullanmak zorunda değilsin. Kesinlik daha azsa [[may / might]], yetenek veya izin varsa [[can]], tavsiye veriyorsan [[should]] ya da doğrudan [[emir kipi]] kullanabilirsin.',
        ornekler: [
          { en: 'If you [[see]] Ali, [[tell]] him to call me.', tr: 'Ali\'yi [[görürsen]], beni aramasını [[söyle]].' },
          { en: 'If we finish early, we [[can]] [[grab]] some lunch.', tr: 'Erken bitirirsek, öğle yemeği [[yiyebiliriz]].' },
          { en: 'If you don\'t wear a coat, you [[might]] [[catch]] a cold.', tr: 'Palto giymezsen, üşütüp [[hastalanabilirsin]].' },
          { en: 'If she [[calls]] later, I\'ll [[let]] you know.', tr: 'Daha sonra [[ararsa]], sana [[haber veririm]].' },
        ],
        not: '1. tipte [[if]] tarafında gelecek zaman için [[will]] kullanma; gelecek anlamını sonuç tarafındaki [[will]] taşır.',
      },
      {
        baslik: 'Kısa özet: 0. tip mi, 1. tip mi?',
        metin: 'İki tip arasında karar verirken kendine tek bir soru sor: "Bu durum her zaman mı geçerli, yoksa gelecekteki tek bir olasılık mı?" Eğer cevap "her zaman" ise iki tarafta da geniş zaman kullanan [[0. tip]] seçilir. Eğer yarın, bu akşam ya da gelecek hafta olabilecek bir durumdan bahsediyorsan sonuç tarafına [[will]] (veya can/might/emir) gelen [[1. tip]] kullanılır.\n\nÖrneğin "If I eat too much, I feel sick" genel bir gerçektir (0. tip). "If you eat that whole cake, you\'ll feel sick" ise şu an önündeki pastayla ilgili özel bir uyarıdır (1. tip). Bu net ayrım tüm ileri koşul konularının temelini oluşturur.',
        ornekler: [
          { en: 'If you [[freeze]] water, it [[turns]] into ice.', tr: 'Suyu [[dondurursan]], buza [[dönüşür]].' },
          { en: 'If you [[leave]] the water outside tonight, it [[will freeze]].', tr: 'Suyu bu gece dışarıda [[bırakırsan]], [[donacak]].' },
          { en: 'If my phone [[rings]] in class, I always [[ignore]] it.', tr: 'Derste telefonum [[çalarsa]], her zaman [[görmezden gelirim]].' },
          { en: 'If my phone [[rings]] during the meeting, I\'ll [[turn]] it off.', tr: 'Toplantı sırasında telefonum [[çalarsa]], onu [[kapatacağım]].' },
        ],
        not: 'Her zaman doğru = [[0. tip]] (geniş, geniş); belirli gelecek = [[1. tip]] (geniş, will).',
      },
    ],
  },
  'unless': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Sadece if yetmediğinde: koşullara netlik katmak',
        metin: 'A2 seviyesinde tüm koşulları [[if]] ile kurmak yeterli olur ama B1 düzeyinde anlatımı daha kesin ve doğal hale getiren üç önemli bağlaç devreye girer: [[unless]], [[as long as]] ve [[in case]]. Türkçede de her şeyi sadece "-sa/-se" ile söylemeyiz; "-medikçe", "... sürece" ve "... diye / ihtimaline karşı" ifadelerini sıkça kullanırız.\n\nBu üç bağlacın ortak ve çok rahatlatıcı bir dilbilgisi kuralı vardır: Gelecekten söz ederken tıpkı [[if]] gibi çalışırlar. Yani arkalarından asla "will" gelmez; her zaman [[geniş zaman (Simple Present)]] kullanılır. Tek yapman gereken, cümlenin anlamına göre doğru bağlacı seçmektir.',
        ornekler: [
          { en: '[[Unless]] you hurry, you\'ll miss the train.', tr: 'Acele [[etmedikçe]], treni kaçıracaksın.' },
          { en: 'You can borrow my bike [[as long as]] you bring it back tonight.', tr: 'Bu gece geri getirdiğin [[sürece]] bisikletimi ödünç alabilirsin.' },
          { en: 'Take a jacket [[in case]] it gets cold later.', tr: 'Sonradan hava soğur [[diye]] yanına bir ceket al.' },
          { en: 'We\'ll eat outside [[unless]] it starts to rain.', tr: 'Yağmur [[başlamadıkça]] dışarıda yiyeceğiz.' },
        ],
        not: '[[unless]], [[as long as]] ve [[in case]] arkasına gelecek için [[will]] değil, [[geniş zaman]] alır.',
      },
      {
        baslik: 'unless: "eğer ... değilse / -medikçe"',
        metin: '[[unless]] kelimesi anlam olarak [[if ... not]] ile eşdeğerdir. Yani tek bir kelimeyle olumsuz bir koşul kurar. "If you don\'t study, you won\'t pass" cümlesini daha kısa ve vurgulu biçimde "Unless you study, you won\'t pass" diye söyleyebilirsin. Türkçedeki "-medikçe / -madıkça" ya da "... olmazsa" anlamını birebir verir.\n\nBurada dikkat etmen gereken en kritik kural şudur: [[unless]] zaten kendi içinde olumsuzluk taşır. Bu yüzden [[unless]] yan cümlesindeki fiil olumlu kurulur. Bir cümleyi "if ... not" biçiminden [[unless]] biçimine çevirirken hem "if" kalkar hem de "don\'t / doesn\'t / isn\'t" içindeki "not" düşer.',
        ornekler: [
          { en: '[[Unless]] you [[leave]] now, you\'ll be late.', tr: 'Şimdi [[çıkmazsan]], geç kalacaksın.' },
          { en: 'I won\'t go to the party [[unless]] you [[come]] with me.', tr: 'Benimle [[gelmedikçe]] partiye gitmeyeceğim.' },
          { en: '[[Unless]] she [[calls]] soon, we\'ll start without her.', tr: 'Yakında [[aramazsa]], onsuz başlayacağız.' },
          { en: 'You can\'t enter [[unless]] you [[have]] a ticket.', tr: 'Biletin [[olmadıkça]] içeri giremezsin.' },
        ],
        not: '[[unless]] = [[if ... not]]. İçinde zaten olumsuzluk olduğu için arkasına bir daha [[don\'t]] koyma.',
      },
      {
        baslik: 'as long as: tek şartla ve "... sürece"',
        metin: '[[as long as]] (veya eş anlamlısı [[so long as]]) güçlü bir şart koymak ya da bir izni belirli bir koşula bağlamak için kullanılır. Türkçede "... sürece", "... şartıyla" ya da "yeter ki ..." anlamına gelir. "If" kelimesine göre koşulun ne kadar belirleyici olduğunu daha net vurgular.\n\nÖrneğin "You can use my laptop as long as you are careful" dediğinde izin veriyorsun ama tek ve açık bir şartın var: dikkatli olmak. Daha resmi metinlerde aynı anlamı [[provided (that)]] yapısı da verir. Günlük konuşmada ve B1 sınavlarında en yaygın biçim [[as long as]] kalıbıdır.',
        ornekler: [
          { en: 'You can stay here [[as long as]] you keep quiet.', tr: 'Sessiz kaldığın [[sürece]] burada kalabilirsin.' },
          { en: 'I don\'t mind where we eat [[as long as]] the food is fresh.', tr: 'Yemek taze olduğu [[sürece]] nerede yediğimiz benim için fark etmez.' },
          { en: 'We\'ll finish on time [[as long as]] everyone helps.', tr: 'Herkes yardım ettiği [[sürece]] zamanında bitireceğiz.' },
          { en: 'You can drive my car [[as long as]] you promise to be careful.', tr: 'Dikkatli olmaya söz verdiğin [[şartıyla]] arabamı sürebilirsin.' },
        ],
        not: '[[as long as]] = [[... sürece / yeter ki]]. İzni veya sonucu tek bir şarta bağlar.',
      },
      {
        baslik: 'in case: önlem ve tedbir ("... diye")',
        metin: '[[in case]] kelimesi çok sık [[if]] ile karıştırılır ama aralarında çok önemli bir anlam farkı vardır. [[in case]] bir olay gerçekleşmeden [[önce alınan tedbiri]] anlatır; Türkçedeki "... diye" ya da "... ihtimaline karşı" ifadesidir. Yani yağmur şu an yağmıyordur ama yağma ihtimaline karşı şemsiyeni şimdiden yanına alırsın.\n\nİki cümleyi karşılaştıralım: "Take an umbrella [[in case]] it rains" = Yağmur yağabilir, tedbir olarak şemsiyeyi şimdi al. "Take an umbrella [[if]] it rains" = Sadece yağmur yağarsa şemsiye al, yağmazsa alma. Ayrıca bir isimle birlikte [[in case of + isim]] kalıbı da çok kullanılır: "in case of fire" (yangın durumunda).',
        ornekler: [
          { en: 'Take some extra cash [[in case]] the card machine doesn\'t work.', tr: 'Kart makinesi çalışmaz [[diye]] yanına biraz fazla nakit al.' },
          { en: 'I wrote down his address [[in case]] I forget it.', tr: 'Unuturum [[diye]] adresini bir yere yazdım.' },
          { en: 'Bring a charger [[in case]] your battery runs out.', tr: 'Şarjın biter [[ihtimaline karşı]] bir şarj aleti getir.' },
          { en: '[[In case of]] an emergency, press the red button.', tr: 'Acil bir durum [[halinde]], kırmızı düğmeye basın.' },
        ],
        not: '[[in case]] önceden alınan [[tedbirdir]]; [[if]] ise koşul gerçekleşince yapılacak iştir.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'Bu konuda üç temel hatadan uzak durmalısın. Birincisi çift olumsuzluktur: "Unless you don\'t study" yanlıştır, doğrusu "Unless you study" olmalıdır. İkincisi, bu bağlaçlardan sonra gelecek zaman için "will" kullanmaktır: "in case it will rain" değil, "in case it rains" denir. Üçüncüsü ise acil bir önlemden değil de doğrudan koşuldan bahsederken [[in case]] ile [[if]] kelimelerini birbirinin yerine kullanmaktır.\n\nKısaca özetlersek: [[unless]] "-medikçe" (olumlu fiille), [[as long as]] "... sürece / yeter ki", [[in case]] ise "... diye / tedbir olarak" anlamını verir. Üçü de gelecek anlamlı cümlelerde arkasına [[geniş zaman]] alır.',
        ornekler: [
          { en: '[[Unless]] he apologises, she won\'t speak to him.', tr: 'Özür [[dilemedikçe]], onunla konuşmayacak.' },
          { en: 'I\'ll help you [[as long as]] you try your best.', tr: 'Elinden geleni yaptığın [[sürece]] sana yardım edeceğim.' },
          { en: 'Save your file often [[in case]] the computer crashes.', tr: 'Bilgisayar çöker [[diye]] dosyanı sık sık kaydet.' },
          { en: 'Call me [[if]] you need help; here is my number [[in case]] you lose it.', tr: 'Yardıma ihtiyacın [[olursa]] beni ara; kaybedersin [[diye]] numaram burada.' },
        ],
        not: '[[unless]] + olumlu fiil, [[as long as]] = şart, [[in case]] = önceden tedbir.',
      },
    ],
  },
  'if2': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Gerçek değil, sadece hayal: 2. tip ne anlatır?',
        metin: 'Türkçede şu an elimizde olmayan ya da gerçekleşmesi çok zor şeyleri hayal ederken "Param olsa araba alırdım", "Kanatlarım olsa uçardım" deriz. İngilizcede bu tür [[hayali veya gerçek dışı şimdiki durumlar]] için 2. tip koşul cümlesi (Second Conditional) kullanılır.\n\nÖğrencileri ilk başta en çok şaşırtan nokta şudur: 2. tipte [[if]] tarafında fiilin geçmiş hali (V2) kullanılır ama cümle [[geçmiş zamandan bahsetmez]]. Buradaki geçmiş zaman biçimi, durumun gerçek olmadığını ve sadece zihnimizde bir hayal olduğunu göstermek için kullanılır. Yani "If I had money" cümlesi "Dün param olsaydı" değil, "Şu an param olsa" demektir.',
        ornekler: [
          { en: 'If I [[had]] more money, I [[would buy]] a small house by the sea.', tr: 'Daha çok param [[olsa]], deniz kenarında küçük bir ev [[alırdım]].' },
          { en: 'If she [[lived]] closer, we [[would see]] each other every day.', tr: 'Daha yakında [[yaşasa]], her gün [[görüşürdük]].' },
          { en: 'If I [[knew]] his phone number, I\'d [[call]] him right now.', tr: 'Telefon numarasını [[bilsem]], onu hemen [[arardım]].' },
          { en: 'If animals [[could]] talk, what [[would]] they say?', tr: 'Hayvanlar konuşabilseydi, ne [[derlerdi]]?' },
        ],
        not: '2. tipteki geçmiş zaman biçimi [[geçmişi]] değil, [[şu anki hayali]] gösterir.',
      },
      {
        baslik: 'Kalıp: If + geçmiş zaman (V2), would + yalın fiil',
        metin: '2. tipin yapısı son derece düzenlidir. Koşul tarafında [[if + özne + V2 (Simple Past)]], sonuç tarafında ise [[özne + would + yalın fiil]] gelir. Olumsuz yaparken koşul tarafında [[didn\'t + yalın fiil]], sonuç tarafında [[wouldn\'t + yalın fiil]] kullanılır. Soru sorarken ise "would" öznenin önüne geçer: "What would you do if you won the lottery?"\n\nGünlük konuşmada [[would]] kelimesi öznelerle birleşip kısaltılır: [[I\'d]], [[you\'d]], [[she\'d]], [[we\'d]]. Kısaltmadan hemen sonra fiilin yalın hali geldiğinde bunun "would" olduğunu kolayca anlarsın. Tıpkı diğer tiplerde olduğu gibi [[if]] kısmı cümlenin ortasına da gelebilir ve o zaman virgül düşer.',
        ornekler: [
          { en: 'If I [[didn\'t have]] to work tomorrow, I\'d [[sleep]] until noon.', tr: 'Yarın çalışmak zorunda [[olmasam]], öğlene kadar [[uyurdum]].' },
          { en: 'He [[wouldn\'t be]] so tired if he [[went]] to bed earlier.', tr: 'Daha erken [[yatsa]], bu kadar yorgun [[olmazdı]].' },
          { en: 'What [[would you do]] if you [[found]] a wallet on the street?', tr: 'Sokakta bir cüzdan [[bulsan]] ne [[yapardın]]?' },
          { en: 'We\'d [[travel]] around the world if we [[had]] enough time.', tr: 'Yeterli zamanımız [[olsa]] dünyayı [[gezerdik]].' },
        ],
        not: 'Formül: [[If + V2, would + yalın fiil]]. Kısaltması [[\'d + yalın fiil]] olur.',
      },
      {
        baslik: 'Be fiili ve tavsiye kalıbı: If I were you',
        metin: '2. tip cümlelerde [[if]] tarafında "be" fiili kullanıldığında özel ve şık bir kural vardır: I, he, she, it dahil [[tüm öznelerde were]] kullanılır. Örneğin "If I were rich" ya da "If he were here" standart ve sınavlarda en güvenilir biçimdir. Günlük rahat konuşmada "If I was..." ifadesi de duyulabilir ancak özellikle bir kalıpta [[were]] neredeyse zorunludur.\n\nBu kalıp Türkçedeki "Senin yerinde olsam..." ifadesinin birebir karşılığı olan [[If I were you]] yapısıdır. Birine kibar ve samimi bir tavsiye verirken arkasına [[I would]] (kısaca [[I\'d]]) ya da [[I wouldn\'t]] ekleyerek önerini söylersin.',
        ornekler: [
          { en: '[[If I were you]], I\'d [[accept]] that job offer.', tr: '[[Senin yerinde olsam]], o iş teklifini [[kabul ederdim]].' },
          { en: '[[If I were you]], I [[wouldn\'t wait]] until the last minute.', tr: '[[Senin yerinde olsam]], son dakikaya kadar [[beklemezdim]].' },
          { en: 'If she [[were]] taller, she would join the basketball team.', tr: 'Daha uzun [[olsa]], basketbol takımına katılırdı.' },
          { en: 'If it [[were]] warmer today, we could eat in the garden.', tr: 'Bugün hava daha sıcak [[olsa]], bahçede yiyebilirdik.' },
        ],
        not: 'Tavsiye verirken hazır kalıp hep [[If I were you, I\'d...]] şeklindedir.',
      },
      {
        baslik: 'Sık yapılan hatalar ve could / might kullanımı',
        metin: 'En sık yapılan hata, tıpkı 1. tipteki "will" hatasına benzer biçimde [[if]] tarafına "would" koymaktır. "If I would have money" kesinlikle yanlıştır; doğrusu "If I had money" olmalıdır. [[would]] yalnızca sonuç tarafında durur.\n\nİkinci yaygın karışıklık 1. tip ile 2. tipi seçerken yaşanır. Eğer durum gerçekten olasıysa 1. tip ("If I have time tonight, I\'ll call you"), düşük ihtimalli ya da tamamen hayaliyse 2. tip ("If I had a private jet, I\'d fly to Tokyo") kullanılır. Ayrıca sonuç tarafında "would" yerine yetenek için [[could]] ("yapabilirdim"), düşük olasılık için [[might]] ("belki yapardım") kullanabilirsin.',
        ornekler: [
          { en: 'If I [[spoke]] French, I [[could]] apply for that position.', tr: 'Fransızca [[konuşsam]], o pozisyona [[başvurabilirdim]].' },
          { en: 'If we left earlier, we [[might]] avoid the traffic.', tr: 'Daha erken çıksak, trafikten [[belki kurtulurduk]].' },
          { en: 'If she [[had]] a car, she wouldn\'t take the bus.', tr: 'Arabası [[olsa]], otobüse binmezdi.' },
          { en: 'If you [[exercised]] more, you [[would feel]] much stronger.', tr: 'Daha çok spor [[yapsan]], kendini çok daha güçlü [[hissederdin]].' },
        ],
        not: '[[If]] kısmında asla [[would]] kullanma; sonuçta [[would]], [[could]] veya [[might]] seçebilirsin.',
      },
      {
        baslik: 'Kısa özet ve hızlı kontrol',
        metin: '2. tip koşul cümlesi, şu anda gerçek olmayan ya da gelecekte gerçekleşmesi pek olası görünmeyen durumları hayal etmemizi sağlar. Koşul tarafı geçmiş zaman biçiminde ([[V2]]) kurulsa da anlam tamamen [[şimdiye veya geleceğe]] aittir. Sonuç tarafında [[would + yalın fiil]] (veya anlam gereği [[could / might]]) kullanılır.\n\n"Be" fiiliyle tüm öznelerde [[were]] kullanmayı, özellikle tavsiye verirken [[If I were you, I\'d...]] kalıbını ve [[if]] tarafına asla "would" koymamayı aklında tuttuğunda 2. tip artık senin için çok rahat bir araç haline gelir.',
        ornekler: [
          { en: 'If I [[had]] a magic wand, I\'d [[fix]] the problem instantly.', tr: 'Sihirli bir değneğim [[olsa]], sorunu anında [[çözerdim]].' },
          { en: 'If he [[weren\'t]] so busy, he [[would join]] us tonight.', tr: 'Bu kadar meşgul [[olmasa]], bu akşam bize [[katılırdı]].' },
          { en: '[[If I were you]], I\'d [[check]] the email again.', tr: '[[Senin yerinde olsam]], e-postayı tekrar [[kontrol ederdim]].' },
          { en: 'Where [[would you live]] if you [[could]] choose any country?', tr: 'Herhangi bir ülkeyi [[seçebilsen]], nerede [[yaşardın]]?' },
        ],
        not: 'Gerçek değilse [[2. tip]]: [[If + V2, would / could / might + fiil]].',
      },
    ],
  },
  'if3': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Geçmişte kaldı, artık değişmez: 3. tip ne işe yarar?',
        metin: 'Hayatta bazen geriye dönüp "Keşke daha çok çalışsaydım, sınavı geçerdim" ya da "Erken çıksaydık uçağı kaçırmazdık" deriz. Burada söz edilen olay [[geçmişte çoktan bitmiştir]] ve onu değiştirme şansımız yoktur. İngilizcede geçmişteki bu hayali senaryoları, pişmanlıkları, eleştirileri ya da rahatlama anlarını anlatmak için 3. tip koşul cümlesi (Third Conditional) kullanılır.\n\n2. tip şu anı hayal ederken, 3. tip tamamen [[geçmişe]] odaklanır. Olay geçmişte kaldığı için İngilizce her iki tarafta da geçmişi bir adım daha geriye taşır ve [[had + V3]] ile [[would have + V3]] yapılarını kullanır.',
        ornekler: [
          { en: 'If I [[had studied]] harder, I [[would have passed]] the exam.', tr: 'Daha çok [[çalışsaydım]], sınavı [[geçerdim]].' },
          { en: 'If we [[had left]] earlier, we [[wouldn\'t have missed]] the flight.', tr: 'Daha erken [[çıksaydık]], uçağı [[kaçırmazdık]].' },
          { en: 'She [[would have come]] if she [[had known]] about the party.', tr: 'Partiden haberi [[olsaydı]], [[gelirdi]].' },
          { en: 'If you [[had told]] me, I [[would have helped]] you.', tr: 'Bana [[söyleseydin]], sana [[yardım ederdim]].' },
        ],
        not: '3. tip yalnızca [[geçmişte bitmiş]] ve artık değiştirilemeyen olaylar için kullanılır.',
      },
      {
        baslik: 'Kalıp: If + had + V3, would have + V3',
        metin: '3. tipin formülü ilk bakışta uzun görünse de mantığı çok düzenlidir. Koşul tarafında [[if + özne + had + V3]] (Past Perfect), sonuç tarafında ise [[özne + would have + V3]] gelir. Buradaki [[V3]], fiilin üçüncü halidir (worked, gone, seen, taken, written gibi). Olumsuz cümlelerde [[hadn\'t + V3]] ve [[wouldn\'t have + V3]] kullanılır.\n\nÖnemli bir okuma ipucu: Konuşmada ve yazıda [[\'d]] kısaltması iki farklı anlama gelebilir. [[If]] tarafında ve arkasında V3 varsa [[\'d = had]] demektir ("If I\'d known"). Sonuç tarafında ve arkasında "have" varsa [[\'d = would]] demektir ("I\'d have called").',
        ornekler: [
          { en: 'If I\'d [[seen]] the sign, I\'d have [[stopped]] immediately.', tr: 'Tabelayı [[görseydim]], hemen [[dururdum]].' },
          { en: 'If they [[hadn\'t forgotten]] the map, they [[wouldn\'t have got]] lost.', tr: 'Haritayı [[unutmasalardı]], [[kaybolmazlardı]].' },
          { en: 'What [[would you have done]] if you [[had missed]] the last train?', tr: 'Son treni [[kaçırsaydın]] ne [[yapardın]]?' },
          { en: 'He [[would have won]] the race if he [[hadn\'t fallen]].', tr: '[[Düşmeseydi]] yarışı [[kazanırdı]].' },
        ],
        not: '[[If]] tarafındaki [[\'d]] = [[had]], sonuç tarafındaki [[\'d have]] = [[would have]].',
      },
      {
        baslik: '2. tip ile 3. tip arasındaki net fark',
        metin: 'Türkçe konuşanların en çok zorlandığı nokta 2. tip ile 3. tipi ayırt etmektir; çünkü Türkçede ikisi de bazen çok benzer çevrilir. "Vaktim olsa yardım ederdim" ile "Vaktim olsaydı yardım ederdim" kulağa yakın gelse de İngilizcede zaman farkı keskindir.\n\nAyırt etmenin en kolay yolu [[zaman ipucuna]] bakmaktır. Durum şu anla ilgiliyse (now, today, generally) [[2. tip]] kullanılır. Olay dün, geçen hafta ya da geçmişte kapanmış bir anda yaşandıysa (yesterday, last night, in 2020) mutlaka [[3. tip]] seçilir. Aşağıdaki çiftlere yan yana baktığında fark hemen netleşecektir.',
        ornekler: [
          { en: 'If I [[had]] time today, I [[would help]] you.', tr: 'Bugün vaktim [[olsa]], sana [[yardım ederdim]].' },
          { en: 'If I [[had had]] time yesterday, I [[would have helped]] you.', tr: 'Dün vaktim [[olsaydı]], sana [[yardım ederdim]].' },
          { en: 'If she [[knew]] the answer, she [[would tell]] us.', tr: 'Cevabı [[bilse]], bize [[söylerdi]].' },
          { en: 'If she [[had known]] the answer in the test, she [[would have written]] it.', tr: 'Testte cevabı [[bilseydi]], onu [[yazardı]].' },
        ],
        not: 'Şu anki hayal = [[2. tip]]; geçmişte bitmiş olay = [[3. tip]].',
      },
      {
        baslik: 'Sık yapılan hatalar ve could have / might have',
        metin: '3. tipte en yaygın hata [[if]] tarafına "would have" koymaktır. "If I would have known" yanlıştır; doğrusu her zaman "If I had known" biçimindedir. İkinci sık hata ise düzensiz fiillerde V3 yerine V2 kullanmaktır: "had went" değil [[had gone]], "would have saw" değil [[would have seen]] denmelidir. Ayrıca "have" fiilinin 3. tip kurulumunda [[had had]] ("sahip olsaydım") yan yana gelebilir ve tamamen doğrudur.\n\nSonuç tarafında kesinlik yerine fırsat veya yetenek anlatmak için [[could have + V3]] ("yapabilirdim"), düşük olasılık için [[might have + V3]] ("belki yapardım") kullanabilirsin.',
        ornekler: [
          { en: 'If we had saved more, we [[could have bought]] a better car.', tr: 'Daha çok biriktirseydik, daha iyi bir araba [[alabilirdik]].' },
          { en: 'If he had driven slower, the accident [[might not have happened]].', tr: 'Daha yavaş sürseydi, kaza [[belki yaşanmazdı]].' },
          { en: 'If I [[had gone]] to bed earlier, I wouldn\'t have overslept.', tr: 'Daha erken [[yatsaydım]], uyuyakalmazdım.' },
          { en: 'If she [[had taken]] a coat, she wouldn\'t have been so cold.', tr: 'Yanına palto [[alsaydı]], bu kadar üşümezdi.' },
        ],
        not: '[[If]] tarafında asla [[would have]] kullanma ve düzensiz fiillerin [[V3]] halini kontrol et.',
      },
      {
        baslik: 'Kısa özet ve kontrol listesi',
        metin: '3. tip koşul cümlesi, geçmişte gerçekleşmemiş bir koşulun yine geçmişte doğuracağı hayali sonucu anlatır. Pişmanlıkları, "iyi ki öyle oldu" dediğimiz rahatlama anlarını ve geçmişe yönelik değerlendirmeleri ifade etmenin temel yoludur. Kalıp sabittir: [[If + had + V3, would have + V3]].\n\nKendi cümleni kontrol ederken üç şeye bak: Olay gerçekten geçmişte kapandı mı? [[If]] tarafında [[had + V3]] var mı ve "would" oraya kaçmamış mı? Sonuç tarafında [[would / could / might + have + V3]] eksiksiz mi? Bu üç kontrolle 3. tip cümleleri kusursuz kurabilirsin.',
        ornekler: [
          { en: 'If I [[had listened]] to your advice, I [[wouldn\'t have made]] that mistake.', tr: 'Tavsiyeni [[dinleseydim]], o hatayı [[yapmazdım]].' },
          { en: 'We [[would have arrived]] on time if the train [[hadn\'t been]] delayed.', tr: 'Tren [[gecikmeseydi]], zamanında [[varırdık]].' },
          { en: 'If they [[had invited]] me, I [[would have gone]] gladly.', tr: 'Beni [[davet etselerdi]], memnuniyetle [[giderdim]].' },
          { en: 'You [[could have won]] if you [[had practised]] a bit more.', tr: 'Biraz daha pratik [[yapsaydın]], [[kazanabilirdin]].' },
        ],
        not: 'Geçmiş koşul + geçmiş sonuç = [[If + had + V3, would/could/might have + V3]].',
      },
    ],
  },
  'karisik_if': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Zamanlar birbirine karıştığında: neden Karışık If gerekir?',
        metin: 'Gerçek hayatta nedenler ve sonuçlar her zaman aynı zaman diliminde kalmaz. Yıllar önce verdiğimiz bir karar bugünkü hayatımızı doğrudan etkileyebilir: "O işi kabul etseydim, şimdi zengin olurdum." Ya da tam tersi, her zaman sahip olduğumuz bir kişilik özelliği geçmişte bir olaya yol açmış olabilir: "Daha cesur biri olsam, dün o teklifi kabul ederdim."\n\nİşte bu gibi durumlarda tek başına 2. tip ya da tek başına 3. tip yetmez; ikisinin parçalarını mantığa göre birleştiririz. Buna [[Karışık If (Mixed Conditional)]] denir. B2 düzeyinde çok doğal ve etkileyici cümleler kurmanın en güçlü yollarından biridir.',
        ornekler: [
          { en: 'If I [[had taken]] that job, I [[would be]] rich [[now]].', tr: 'O işi [[kabul etseydim]], [[şimdi]] zengin [[olurdum]].' },
          { en: 'If we [[hadn\'t missed]] the ferry, we [[would be]] on the island right now.', tr: 'Feribotu [[kaçırmasaydık]], şu an adada [[olurduk]].' },
          { en: 'If he [[weren\'t]] afraid of flying, he [[would have come]] with us last week.', tr: 'Uçmaktan [[korkmasa]], geçen hafta bizimle [[gelirdi]].' },
          { en: 'If she [[spoke]] German, she [[would have got]] the job yesterday.', tr: 'Almanca [[bilse]], dün o işi [[alırdı]].' },
        ],
        not: 'Kural basit: [[Geçmiş]] olan taraf 3. tip, [[şimdi / genel]] olan taraf 2. tip biçimini alır.',
      },
      {
        baslik: '1. karışık kalıp: Geçmiş koşul → şimdiki sonuç',
        metin: 'En sık kullanılan karışık if kalıbı budur. Koşul [[geçmişte]] kalmıştır (olmuş ya da olmamış bir karar, hata veya olay), ancak bunun sonucu [[tam şu anda]] yaşanmaktadır. Bu yüzden [[if]] tarafında 3. tipin parçası olan [[had + V3]], sonuç tarafında ise 2. tipin parçası olan [[would + yalın fiil]] kullanılır.\n\nBu kalıpta sonuç tarafında çoğu zaman [[now]], [[today]], [[right now]] ya da [[still]] gibi şimdiki zaman ipuçları görülür. Karşılaştıralım: "If I had studied medicine, I would have been a doctor" geçmişe bakar; ama "If I had studied medicine, I [[would be]] a doctor [[now]]" bugünkü mesleğini anlatır.',
        ornekler: [
          { en: 'If I [[had gone]] to bed earlier last night, I [[wouldn\'t be]] so tired [[now]].', tr: 'Dün gece daha erken [[yatsaydım]], [[şimdi]] bu kadar yorgun [[olmazdım]].' },
          { en: 'If she [[had invested]] in that company, she [[would own]] a house [[today]].', tr: 'O şirkete yatırım [[yapsaydı]], [[bugün]] ev sahibi [[olurdu]].' },
          { en: 'If you [[had brought]] a map, we [[wouldn\'t be]] lost right now.', tr: 'Yanına harita [[alsaydın]], şu an kaybolmuş [[olmazdık]].' },
          { en: 'If he [[hadn\'t broken]] his leg, he [[would be]] playing in today\'s match.', tr: 'Bacağını [[kırmasaydı]], bugünkü maçta [[oynuyor olurdu]].' },
        ],
        not: 'Geçmiş karar → bugünkü sonuç: [[If + had + V3, would + yalın fiil (now)]].',
      },
      {
        baslik: '2. karışık kalıp: Genel/şimdiki koşul → geçmiş sonuç',
        metin: 'İkinci karışık kalıpta roller tersine döner. Koşul geçmişte yaşanmış tek bir olay değil, [[kişinin hâlâ devam eden bir özelliği, yeteneği ya da genel bir gerçektir]]. Örneğin bir dili bilmemek, dikkatsiz olmak, uzun boylu olmak ya da yükseklik korkusu taşımak bugüne de ait genel durumlardır; bu yüzden [[if]] tarafı 2. tip gibi [[Past Simple (V2)]] kurulur.\n\nSonuç ise geçmişteki belirli bir anda yaşanıp bitmiştir; bu yüzden sonuç tarafı 3. tip gibi [[would have + V3]] ile kurulur. "If I weren\'t so shy, I would have asked her name at the conference" cümlesinde utangaçlık hâlâ sürmektedir ama konferans geçmişte kalmıştır.',
        ornekler: [
          { en: 'If I [[were]] better at maths, I [[would have passed]] last month\'s exam.', tr: 'Matematikte daha iyi [[olsam]], geçen ayki sınavı [[geçerdim]].' },
          { en: 'If he [[didn\'t hate]] crowds, he [[would have gone]] to the concert.', tr: 'Kalabalıktan [[nefret etmese]], konsere [[giderdi]].' },
          { en: 'If she [[had]] a driving licence, she [[would have rented]] a car in Rome.', tr: 'Ehliyeti [[olsa]], Roma\'da araba [[kiralardı]].' },
          { en: 'If they [[weren\'t]] so careless, they [[wouldn\'t have lost]] the keys.', tr: 'Bu kadar dikkatsiz [[olmasalar]], anahtarları [[kaybetmezlerdi]].' },
        ],
        not: 'Süren özellik → geçmiş olay: [[If + V2 / were, would have + V3]].',
      },
      {
        baslik: 'Sık yapılan hatalar ve ince noktalar',
        metin: 'En yaygın hata, cümlede [[now]] ya da [[today]] olduğu halde alışkanlıkla her iki tarafı da 3. tip kurmaktır. "If I had eaten breakfast, I wouldn\'t have been hungry now" yanlıştır; çünkü açlık şu an devam etmektedir, doğrusu "I wouldn\'t be hungry now" olmalıdır. Aynı şekilde [[if]] tarafına asla "would" ya da "would have" konmaz.\n\nB2 seviyesinde kullanabileceğin çok doğal bir incelik de şudur: Geçmişteki bir koşulun şu an sürmekte olan bir eyleme etkisini anlatırken sonuç tarafında [[would be + -ing]] kullanabilirsin ("If we had caught the flight, we would be sitting on the beach right now"). Ayrıca anlam gereği [[would]] yerine [[could]] veya [[might]] da gelebilir.',
        ornekler: [
          { en: 'If I [[had saved]] my money, I [[could buy]] a new phone today.', tr: 'Paramı [[biriktirseydim]], bugün yeni bir telefon [[alabilirdim]].' },
          { en: 'If we [[had left]] at seven, we [[would be sitting]] in the cafe now.', tr: 'Yedide [[çıksaydık]], şimdi kafede [[oturuyor olurduk]].' },
          { en: 'If he [[spoke]] English fluently, he [[might have got]] the promotion.', tr: 'Akıcı İngilizce [[konuşsa]], terfiyi [[belki alırdı]].' },
          { en: 'If you [[had listened]] to the forecast, you [[wouldn\'t be]] soaking wet now.', tr: 'Hava durumunu [[dinleseydin]], şimdi sırılsıklam [[olmazdın]].' },
        ],
        not: 'Şu an devam eden bir eylemi hayal ederken [[would be + -ing]] yapısını kullanabilirsin.',
      },
      {
        baslik: 'Kısa özet: İki soruyla doğru kalıbı bul',
        metin: 'Karışık if kurarken formül ezberlemek yerine kendine sadece iki kısa soru sor: "Koşul ne zaman?" ve "Sonuç ne zaman?" Cevabı [[geçmiş]] olan parçayı 3. tip kalıbıyla ([[had + V3]] veya [[would have + V3]]), cevabı [[şimdi ya da genel durum]] olan parçayı ise 2. tip kalıbıyla ([[V2]] veya [[would + yalın fiil]]) yaz.\n\nBu iki soruluk test seni asla yanıltmaz. İki taraf da şimdiyse saf 2. tip, iki taraf da geçmişse saf 3. tip, biri geçmiş biri şimdiyse [[karışık if]] ortaya çıkar. Böylece tüm İngilizce koşul sistemini tek bir mantık çatısı altında toplamış olursun.',
        ornekler: [
          { en: 'If I [[had studied]] law, I [[would be]] a lawyer now.', tr: 'Hukuk [[okusaydım]], şimdi avukat [[olurdum]].' },
          { en: 'If I [[liked]] spicy food, I [[would have ordered]] the curry last night.', tr: 'Acı yemeği [[sevsem]], dün gece körili yemeği [[sipariş ederdim]].' },
          { en: 'If she [[hadn\'t moved]] abroad, we [[would still live]] in the same street.', tr: 'Yurt dışına [[taşınmasaydı]], hâlâ aynı sokakta [[yaşıyor olurduk]].' },
          { en: 'If you [[weren\'t]] always late, we [[wouldn\'t have missed]] the opening scene.', tr: 'Her zaman geç [[kalmasan]], açılış sahnesini [[kaçırmazdık]].' },
        ],
        not: 'İki soru sor: Koşul ne zaman? Sonuç ne zaman? Geçmiş = [[3. tip]], şimdi = [[2. tip]].',
      },
    ],
  },
  'wish_simdi': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Keşke şimdi öyle olsa: wish ve if only',
        metin: 'Türkçede şu anki bir durumdan memnun olmadığımızda ya da elimizde olmayan bir şeyi arzuladığımızda "Keşke daha çok zamanım olsa", "Keşke burada olsan" deriz. İngilizcede bu "keşke" duygusunu [[I wish]] ya da duyguyu biraz daha güçlendiren [[If only]] ifadeleri verir.\n\nTıpkı 2. tip koşul cümlelerinde olduğu gibi, İngilizcede şu an gerçek olmayan bir dileği anlatırken fiili [[bir zaman geriye]], yani geçmiş zamana (V2) çekeriz. Bu nedenle "I wish I had a car" cümlesi geçmişi değil, [[şu anda]] bir arabaya sahip olma dileğini anlatır. Gerçek şu an farklıdır ve biz onun başka türlü olmasını isteriz.',
        ornekler: [
          { en: '[[I wish]] I [[had]] more free time.', tr: '[[Keşke]] daha çok boş zamanım [[olsa]].' },
          { en: '[[If only]] we [[lived]] closer to the sea.', tr: '[[Ah keşke]] denize daha yakın [[yaşasak]].' },
          { en: '[[I wish]] it [[wasn\'t]] raining right now.', tr: '[[Keşke]] şu an yağmur [[yağmasa]].' },
          { en: 'She [[wishes]] she [[knew]] the answer.', tr: '[[Keşke]] cevabı [[bilse]] diye diliyor.' },
        ],
        not: '[[wish]] + geçmiş zaman (V2), geçmişi değil [[şu anki]] gerçek dışı bir dileği anlatır.',
      },
      {
        baslik: 'Kalıp: wish / if only + geçmiş zaman (V2)',
        metin: 'Yapı oldukça sadedir: [[özne + wish + özne + V2 (Past Simple)]]. Olumsuz dileklerde [[didn\'t + yalın fiil]] kullanılır: "I wish I didn\'t have to wake up early." Özne he/she/it olduğunda baştaki fiil [[wishes]] olur; ancak [[If only]] kalıbı özneye göre değişmeden doğrudan cümle başına gelir.\n\n"Be" fiiliyle kurulan dileklerde tıpkı 2. tip if cümlelerinde olduğu gibi standart ve en doğru kullanım tüm özneler için [[were]] biçimidir: [[I wish I were taller]], [[If only he were here]]. Günlük konuşmada "was" da duyulur ama sınavlarda ve özenli İngilizcede [[were]] seçmek her zaman daha güvenlidir.',
        ornekler: [
          { en: 'I wish I [[were]] a bit taller.', tr: 'Keşke biraz daha uzun [[olsam]].' },
          { en: '[[If only]] my flat [[were]] bigger.', tr: '[[Keşke]] dairem daha büyük [[olsa]].' },
          { en: 'I wish I [[didn\'t have]] so much homework tonight.', tr: 'Keşke bu gece bu kadar ödevim [[olmasa]].' },
          { en: 'He [[wishes]] he [[worked]] from home.', tr: 'Keşke evden [[çalışsa]].' },
        ],
        not: '[[be]] fiiliyle tüm öznelerde [[were]] kullan: [[I wish I were...]], [[She wishes she were...]].',
      },
      {
        baslik: 'Yapamadıklarımız için: wish + could',
        metin: 'Şu anda sahip olmadığımız bir yeteneği ya da yapamadığımız bir eylemi dilerken "can" fiilini bir zaman geriye çeker ve [[could + yalın fiil]] kullanırız. Türkçede "Keşke yüzebilsem", "Keşke gitar çalabilsem", "Keşke seninle gelebilsem" dediğimiz tüm cümleler İngilizcede [[wish / if only + could]] kalıbıyla kurulur.\n\nBu kalıp hem genel yetenek eksiklikleri ("I wish I could speak Japanese") hem de şu anki bir engel yüzünden yapamadığımız şeyler ("I wish I could stay longer, but I have a meeting") için çok sık kullanılır. [[could]] kelimesinden sonra fiilin her zaman yalın halde kaldığını unutma.',
        ornekler: [
          { en: 'I wish I [[could play]] the piano.', tr: 'Keşke piyano [[çalabilsem]].' },
          { en: '[[If only]] I [[could come]] to your wedding next week.', tr: '[[Keşke]] haftaya düğününe [[gelebilsem]].' },
          { en: 'She wishes she [[could drive]] a car.', tr: 'Keşke araba [[sürebilse]].' },
          { en: 'I wish we [[could spend]] a few more days here.', tr: 'Keşke burada birkaç gün daha [[geçirebilsek]].' },
        ],
        not: '"Keşke ...-abilsem" demek için [[wish / if only + could + yalın fiil]] kalıbını kullan.',
      },
      {
        baslik: 'Sık yapılan hatalar: wish ile hope farkı ve diğer wish yapıları',
        metin: 'En sık yapılan hata, şimdiki zamandan bahsettiğimiz için [[wish]] arkasından geniş zaman kullanmaktır. "I wish I have a car" yanlıştır; mutlaka "I wish I had a car" denmelidir. İkinci büyük hata [[wish]] ile [[hope]] fiillerini karıştırmaktır. [[hope]] gerçekten olabilecek bir şeyi ummaktır ve geniş/gelecek zamanla kullanılır: "I hope it doesn\'t rain tomorrow." [[wish]] ise şu an gerçek olmayan hayali dilekler içindir.\n\nKısa bir harita olarak diğer iki wish kalıbını da aklında tut: Geçmişteki bir pişmanlık için [[wish + had + V3]] ("I wish I had studied"), başkasının seni rahatsız eden bir alışkanlığından şikâyet ederken [[wish + would]] ("I wish you would stop shouting") kullanılır; ancak kendi kendin için "I wish I would" denmez.',
        ornekler: [
          { en: 'I [[hope]] you [[pass]] the exam tomorrow.', tr: 'Yarın sınavı [[geçmeni]] [[umuyorum]].' },
          { en: 'I [[wish]] I [[had]] enough money for that trip.', tr: '[[Keşke]] o gezi için yeterli param [[olsa]].' },
          { en: 'I [[wish]] I [[had studied]] harder last term.', tr: '[[Keşke]] geçen dönem daha çok [[çalışsaydım]].' },
          { en: 'I [[wish]] my neighbour [[would stop]] playing loud music.', tr: '[[Keşke]] komşum yüksek sesle müzik çalmayı [[bıraksa]].' },
        ],
        not: 'Gerçek olasılık için [[hope + geniş/gelecek]], şu anki hayali dilek için [[wish + geçmiş]].',
      },
      {
        baslik: 'Kısa özet ve kalıp rehberi',
        metin: 'Şu anki bir durumun farklı olmasını dilerken [[I wish]] veya daha duygulu tonuyla [[If only]] kullanırız. Dilek bugüne ait olsa da arkasındaki fiil mutlaka geçmiş zaman biçiminde ([[V2]]) yazılır. "Be" fiili standart olarak [[were]] olur; yetenek ya da imkân dileklerinde "can" yerine [[could]] gelir.\n\nCümle kurarken son bir kontrol yap: Gerçekten olabilecek bir şeyi mi umuyorsun, yoksa şu an gerçek olmayan bir şeye "keşke" mi diyorsun? Umutsa [[hope]], şu anki "keşke" ise [[wish / if only + V2 / were / could]] kalıbını seçtiğinde hem doğru hem de son derece doğal cümleler kurarsın.',
        ornekler: [
          { en: 'I wish I [[knew]] how to cook better.', tr: 'Keşke daha iyi yemek yapmayı [[bilsem]].' },
          { en: '[[If only]] it [[were]] Friday today.', tr: '[[Keşke]] bugün cuma [[olsa]].' },
          { en: 'I wish I [[could remember]] where I put my glasses.', tr: 'Keşke gözlüğümü nereye koyduğumu [[hatırlayabilsem]].' },
          { en: 'We wish we [[didn\'t live]] so far from the city centre.', tr: 'Keşke şehir merkezinden bu kadar uzak [[yaşamasak]].' },
        ],
        not: 'Şimdiki dilek = [[I wish / If only]] + [[V2]] / [[were]] / [[could]].',
      },
    ],
  },
  'wish_gecmis': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Neden wish + had V3 ve wish + would kullanırız?',
        metin: 'Hayatta herkesin geçmişte keşke farklı yapsaydım dediği anlar vardır. Türkçede bu duyguyu [[keşke]] kelimesiyle ve geçmiş zaman ekleriyle çok rahat ifade ederiz: "Keşke o sözü söylemeseydim" ya da "Keşke daha çok çalışsaydım" deriz. İngilizcede geçmişte kalmış, artık değiştiremeyeceğimiz olaylara duyduğumuz pişmanlığı anlatmak için [[wish + had + V3]] kalıbını kullanırız.\n\nÖte yandan bazen geçmişe değil, şu an bizi rahatsız eden bir davranışa ya da duruma tepki gösteririz. Birinin sürekli sözümüzü kesmesi, komşunun gürültü yapması ya da yağmurun bir türlü durmaması gibi durumlarda değişim isteriz. İşte bu tür şikâyet ve sabırsızlık içeren dilekler için [[wish + would + V1]] yapısına başvururuz. Bu iki yapıyı doğru ayırmak, B2 seviyesinde duygularını çok daha doğal ve net aktarmanı sağlar.',
        ornekler: [
          { en: 'I [[wish]] I [[hadn\'t said]] that.', tr: '[[Keşke]] bunu [[söylemeseydim]].' },
          { en: 'She [[wishes]] she [[had studied]] medicine.', tr: '[[Keşke]] tıp [[okusaydım]] diye pişman oluyor.' },
          { en: 'I [[wish]] you [[would stop]] interrupting me.', tr: '[[Keşke]] sözümü kesmeyi [[bıraksan]].' },
          { en: 'I [[wish]] it [[would stop]] raining.', tr: '[[Keşke]] yağmur [[dursa]].' },
        ],
        not: 'Geçmişte bitmiş bir olaya pişmanlık için [[had + V3]], şu an rahatsız eden bir şeyin değişmesi için [[would + V1]] kullanılır.',
      },
      {
        baslik: 'Geçmişe pişmanlık: wish + had + V3 kuralı',
        metin: 'İngilizcede [[wish]] yapısının en temel mantığı bir adım geriye gitmektir. Şimdiki zamanla ilgili bir dilekte bulunurken bir adım geriye gidip Past Simple kullanırız: "I wish I had more time" (Keşke daha çok vaktim olsa). Geçmişte olmuş bir olay için pişmanlık duyduğumuzda ise Past Simple yetmez; geçmişten de bir adım geriye, yani Past Perfect ([[had + V3]]) zamanına gideriz.\n\nTürkçede "Keşke gitseydim" dediğimizde fiilin sonuna ek getirerek bunu tek kelimede çözeriz. İngilizcede ise özneden bağımsız olarak her zaman [[had]] (olumsuzda [[hadn\'t]]) ve ardından fiilin üçüncü halini ([[V3]]) yazarız. Ana fiil olan [[wish]] cümlenin öznesine göre çekimlenir (I wish, she wishes), ama ikinci kısımdaki [[had]] tüm öznelerle aynı kalır.',
        ornekler: [
          { en: 'I wish I [[had listened]] to your advice.', tr: 'Keşke tavsiyeni [[dinleseydim]].' },
          { en: 'He wishes he [[hadn\'t bought]] that old car.', tr: 'Keşke o eski arabayı [[almasaydım]] diyor.' },
          { en: 'We wish we [[had booked]] the tickets earlier.', tr: 'Keşke biletleri daha erken [[alsaydık]].' },
          { en: 'They wish they [[hadn\'t missed]] the last train.', tr: 'Keşke son treni [[kaçırmasaydık]] diyorlar.' },
        ],
        not: 'Düzensiz fiillerde ikinci değil mutlaka üçüncü hali ([[V3]]) kullan: go → [[gone]], see → [[seen]], eat → [[eaten]].',
      },
      {
        baslik: 'Başkalarından şikâyet: wish + would + V1 kalıbı',
        metin: '[[wish + would]] kalıbı geçmişteki bir hataya üzülmek için değil, şu an seni rahatsız eden bir davranışın ya da dış bir durumun değişmesini istemek için kullanılır. Türkçedeki "Keşke artık şunu yapsa / yapmasa" anlamını taşır ve cümleye hafif bir sitem, bıkkınlık ya da sabırsızlık katar. [[would]] ya da [[wouldn\'t]] kelimesinden sonra fiil her zaman yalın halde ([[V1]]) gelir.\n\nBu kalıpla ilgili çok önemli bir sınır vardır: [[would]] yapısını kendi eylemlerin için kullanmazsın. "I wish I would..." denmez çünkü kendi davranışını değiştirmek senin elindedir; bunun yerine kendi yapamadığın şeyler için [[I wish I could...]] dersin. Ayrıca [[would]] kalıcı durumlar için değil, değişebilecek eylemler ve alışkanlıklar için kullanılır.',
        ornekler: [
          { en: 'I wish you [[wouldn\'t leave]] your shoes in the hall.', tr: 'Keşke ayakkabılarını koridorda [[bırakmasan]].' },
          { en: 'She wishes her neighbours [[would keep]] the noise down.', tr: 'Komşularının gürültüyü [[azaltmasını]] istiyor.' },
          { en: 'I wish the bus [[would arrive]] soon.', tr: 'Keşke otobüs bir an önce [[gelse]].' },
          { en: 'I wish my brother [[wouldn\'t borrow]] my clothes without asking.', tr: 'Keşke kardeşim sormadan kıyafetlerimi [[almasa]].' },
        ],
        not: 'Kendin için [[I wish I would]] kullanma; kendi yeteneğin ya da imkânın için [[I wish I could]] (Keşke yapabilsem) de.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Öğrencilerin en sık yaptığı hata, geçmişe yönelik bir pişmanlık anlatırken [[had + V3]] yerine Past Simple kullanmaktır. Örneğin "I wish I didn\'t say that" cümlesi dilbilgisi açısından yanlıştır; çünkü söz geçmişte söylenip bitmiştir ve doğrusu [[I wish I hadn\'t said that]] olmalıdır. İkinci büyük hata ise [[had]] sonrasında fiilin ikinci halini yazmaktır ("had went" yerine mutlaka [[had gone]] denir).\n\n[[wish + would]] yapısında ise iki yaygın yanlış göze çarpar. İlki, kalıcı bir durum için [[would]] kullanmaktır: "I wish he would be taller" yanlıştır, çünkü boy değişen bir davranış değildir; doğrusu [[I wish he were taller]] olur. İkincisi, kendi öznenle [[would]] kullanmaktır: "I wish I would have more free time" yerine [[I wish I had more free time]] demelisin.',
        ornekler: [
          { en: 'I wish I [[had gone]] to bed earlier.', tr: 'Keşke daha erken [[yatsaydım]].' },
          { en: 'I wish I [[hadn\'t told]] him the secret.', tr: 'Keşke ona sırrı [[söylemeseydim]].' },
          { en: 'I wish the flat [[were]] bigger.', tr: 'Keşke daire daha büyük [[olsa]].' },
          { en: 'I wish I [[could]] speak Spanish.', tr: 'Keşke İspanyolca [[konuşabilsem]].' },
        ],
        not: 'Kendine şu soruyu sor: Olay geçmişte bitmiş mi? Evetse [[had + V3]]. Rahatsız eden bir davranış mı? Evetse [[would + V1]].',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: 'Bu konuda B2 seviyesinde bilmen gereken iki ince nokta vardır. İlki, [[have]] fiilinin geçmiş pişmanlıkta [[had had]] biçiminde iki kez yan yana gelebilmesidir. "I wish I [[had had]] more patience" cümlesi tamamen doğrudur: ilk [[had]] yardımcı fiil, ikinci [[had]] ise sahip olmak fiilinin üçüncü halidir. İkinci ince nokta ise [[If only]] kalıbıdır; [[I wish]] yerine [[If only]] kullandığında pişmanlık ya da sitem çok daha güçlü duyulur.\n\nKısaca özetlemek gerekirse: Bugünkü bir durumu farklı hayal ederken [[wish + Past Simple]], geçmişte kalmış bir pişmanlık için [[wish + had + V3]], başkasının ya da bir durumun davranışından şikâyet ederken [[wish + would + V1]] kullanılır. Bu üç ayrımı netleştirdiğinde hem konuşmada hem yazılı sınavlarda hata payın büyük ölçüde düşer.',
        ornekler: [
          { en: 'I wish I [[had had]] enough money to buy it.', tr: 'Keşke onu alacak kadar param [[olsaydı]].' },
          { en: '[[If only]] I [[had checked]] the weather forecast!', tr: '[[Keşke]] hava durumuna [[baksaydım]]!' },
          { en: '[[If only]] they [[would answer]] the phone!', tr: '[[Keşke]] telefona [[cevap verseler]]!' },
          { en: 'I wish I [[knew]] the answer right now.', tr: 'Keşke şu an cevabı [[bilsem]].' },
        ],
        not: '[[I wish I had a car]] şimdiki dilektir (Keşke arabam olsa); [[I wish I had had a car]] geçmişe pişmanlıktır (Keşke o zaman arabam olsaydı).',
      },
    ],
  },
  'who_which': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Relative clause ne işe yarar ve neden önemlidir?',
        metin: 'Günlük hayatta sadece "bir adam" ya da "bir kitap" demek çoğu zaman yetmez; hangi adamdan ya da hangi kitaptan bahsettiğimizi açıklamamız gerekir. İki ayrı kısa cümle kurmak yerine ("Yan dairede bir adam oturuyor. O bir doktor.") tek ve akıcı bir cümle kurarız: "Yan dairede oturan adam bir doktor." İşte İngilizcede bir ismi tanımlayan ve onu diğerlerinden ayıran bu yan cümleciklere [[relative clause]] (ilgi cümleciği) denir.\n\nBu yapıyı öğrendiğinde İngilizce cümlelerin çocuksu kısa ifadelerden çıkıp B1 seviyesine yakışan doğal ve bağlı bir akışa kavuşur. Özellikle bir kişiyi tarif ederken, bir eşyanın ne işe yaradığını anlatırken ya da bir mesleği tanımlarken [[who]], [[which]] ve [[that]] kelimelerini her gün defalarca kullanırsın.',
        ornekler: [
          { en: 'The man [[who lives next door]] is a doctor.', tr: '[[Yan dairede oturan]] adam bir doktor.' },
          { en: 'I need a laptop [[which works fast]].', tr: '[[Hızlı çalışan]] bir dizüstü bilgisayara ihtiyacım var.' },
          { en: 'A chef is someone [[who cooks]] in a restaurant.', tr: 'Şef, bir restoranda [[yemek pişiren]] kişidir.' },
          { en: 'This is the bus [[that goes]] to the airport.', tr: 'Bu, havalimanına [[giden]] otobüs.' },
        ],
        not: 'Relative clause, "Hangisi?" sorusuna cevap vererek önündeki ismi netleştirir.',
      },
      {
        baslik: 'Türkçede öne, İngilizcede arkaya: Temel yapı',
        metin: 'Türkçe konuşanlar için bu konudaki en büyük zihinsel değişiklik kelime sırasıdır. Türkçede bir ismi niteleyen ifade ([[oturan]], [[çalışan]], [[giden]]) her zaman ismin önüne gelir: "İzmir\'de yaşayan arkadaşım." İngilizcede ise yön tam tersidir; önce ana ismi söylersin, sonra bağlayıcı kelimeyi koyar ve açıklamayı arkadan getirirsin: "My friend [[who lives in İzmir]]."\n\nBu yüzden İngilizce cümle kurarken Türkçedeki sırayı birebir çevirmemelisin. Önce "kimin" ya da "neyin" hakkında konuştuğunu seç (the woman, the dog, the phone). Hemen ardından [[who]], [[which]] ya da [[that]] getir ve o ismin ne yaptığını anlatan fiili ekle. Cümlenin geri kalanı bu niteleme grubunun devamında normal biçimde tamamlanır.',
        ornekler: [
          { en: 'The student [[who sits behind me]] is very friendly.', tr: '[[Arkamda oturan]] öğrenci çok cana yakın.' },
          { en: 'We stayed in a hotel [[which has a big garden]].', tr: '[[Büyük bir bahçesi olan]] bir otelde kaldık.' },
          { en: 'People [[who exercise regularly]] feel more energetic.', tr: '[[Düzenli egzersiz yapan]] insanlar daha enerjik hisseder.' },
          { en: 'I want to buy shoes [[that match this jacket]].', tr: '[[Bu ceketle uyumlu olan]] ayakkabılar almak istiyorum.' },
        ],
        not: 'Zihninde sırayı şöyle sabitle: [[Önce isim]] + [[who/which/that]] + [[açıklama]].',
      },
      {
        baslik: 'who, which ve that seçimi ile fiil uyumu',
        metin: 'Hangi bağlayıcı kelimeyi seçeceğine hemen önündeki isme bakarak karar verirsin. İsim bir insansa [[who]], nesne ya da hayvansa [[which]] kullanılır. Virgülsüz (tanımlayıcı) cümlelerde hem insanlar hem de nesneler için [[that]] kullanmak da tamamen doğrudur ve günlük konuşmada çok yaygındır.\n\nBu derste odaklandığımız yapılarda [[who]], [[which]] ve [[that]] doğrudan arkasından gelen fiilin öznesidir. Bu nedenle fiil, önündeki ismin tekil ya da çoğul olmasına göre çekimlenir. Önündeki isim tekilse geniş zamanda fiil [[-s]] alır ("The girl who [[works]] here"); isim çoğulsa fiil yalın kalır ("The girls who [[work]] here"). Ayrıca özne konumundaki bu bağlayıcı kelimeler cümleden asla düşürülemez.',
        ornekler: [
          { en: 'The teacher [[who teaches]] maths is very patient.', tr: 'Matematik [[öğreten]] öğretmen çok sabırlıdır.' },
          { en: 'The teachers [[who teach]] here are very helpful.', tr: 'Burada [[ders veren]] öğretmenler çok yardımseverdir.' },
          { en: 'I have a cat [[which sleeps]] all day.', tr: 'Bütün gün [[uyuyan]] bir kedim var.' },
          { en: 'Apps [[that help]] you learn languages are popular.', tr: 'Dil öğrenmene [[yardım eden]] uygulamalar popülerdir.' },
        ],
        not: 'Fiilin tekil mi çoğul mu olacağını [[who/which/that]] kelimesinin hemen önündeki isim belirler.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Bu konuda en sık yapılan hata, bağlayıcı kelimeden sonra cümleye fazladan bir özne zamiri ([[he]], [[she]], [[it]], [[they]]) eklemektir. "The man who he lives next door" cümlesi yanlıştır; çünkü [[who]] zaten "he" zamirinin görevini üstlenmiştir. İkisini birden yazmak aynı özneyi iki kez tekrarlamak demektir.\n\nİkinci yaygın hata, isimden sonra [[which]] ya da [[that]] yerine [[what]] kullanmaktır. "The phone what works well" yanlıştır; bir ismi nitelemek için asla [[what]] gelmez. Üçüncü hata ise özne konumundaki bağlayıcı kelimeyi düşürmektir: "I know a man speaks five languages" cümlesinde [[who]] eksik olduğu için cümle bozulur; doğrusu [[I know a man who speaks five languages]] olmalıdır.',
        ornekler: [
          { en: 'The woman [[who called]] you is my aunt.', tr: 'Seni [[arayan]] kadın teyzemdir.' },
          { en: 'Give me the folder [[that is]] on the desk.', tr: 'Masanın üstünde [[duran]] dosyayı bana ver.' },
          { en: 'I know someone [[who plays]] the violin.', tr: 'Keman [[çalan]] birini tanıyorum.' },
          { en: 'The cars [[which are parked]] outside belong to guests.', tr: 'Dışarıda [[park edilmiş olan]] arabalar misafirlere ait.' },
        ],
        not: '[[who]], [[which]] ve [[that]] kelimelerinden hemen sonra fiil geliyorsa araya asla [[he / she / it / they]] koyma.',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: 'Hayvanlar için genel kural [[which]] ya da [[that]] kullanmaktır. Ancak evcil hayvanlar aile bireyi gibi görüldüğünde ve isimleri bilindiğinde konuşma dilinde bazen [[who]] tercih edilebilir; yine de sınavlarda ve standart yazımda [[which]] veya [[that]] her zaman güvenlidir. [[someone]], [[anyone]], [[nobody]] gibi kişi zamirlerinden sonra [[who]] ya da [[that]]; [[something]], [[everything]], [[nothing]] gibi belgisiz zamirlerden sonra ise genellikle [[that]] kullanılır.\n\nÖzetle: İngilizcede tanımlama ismin arkasına gelir. İnsan için [[who]], nesne ve hayvan için [[which]], virgülsüz cümlelerde ikisi için de [[that]] kullanırsın. Bağlayıcı kelimeden hemen sonra fiil geliyorsa o kelime öznedir; bu yüzden düşmez, arkasına tekrar zamir almaz ve fiil önündeki isme göre çekimlenir.',
        ornekler: [
          { en: 'Is there anyone [[who can help]] me with this box?', tr: 'Bu kutuda bana [[yardım edebilecek]] biri var mı?' },
          { en: 'I need something [[that keeps]] my coffee hot.', tr: 'Kahvemi sıcak [[tutan]] bir şeye ihtiyacım var.' },
          { en: 'The dog [[which barks]] every morning is quite small.', tr: 'Her sabah [[havlayan]] köpek oldukça küçük.' },
          { en: 'Everything [[that happened]] yesterday surprised us.', tr: 'Dün [[olan]] her şey bizi şaşırttı.' },
        ],
        not: '[[everything]], [[something]] ve [[nothing]] kelimelerinden sonra [[which]] yerine [[that]] kullanmak çok daha doğaldır.',
      },
    ],
  },
  'nesne_relative': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'İşi yapan başka biri olduğunda: Nesne relative clause',
        metin: 'Önceki konuda bahsettiğimiz isim eylemi kendisi yapıyordu: "Yan dairede oturan adam." Ama günlük konuşmada çoğu zaman eylemi başka birinin yaptığı, ismin ise o işten etkilendiği durumları anlatırız. Türkçede "İzlediğimiz film", "Okuduğum kitap" ya da "Dün tanıştığım kadın" dediğimizde izleyen biziz, okuyan benim; film ve kitap ise nesnedir.\n\nİngilizcede bu ifadeleri kurarken de yine önce ismi söyleriz, ardından açıklamayı ekleriz: "The film [[that we watched]]." Bu yapının en güzel ve en önemli yanı, bağlayıcı kelimeden sonra yeni bir özne geldiği için [[who]], [[which]] ya da [[that]] kelimesinin çoğu zaman düşebilmesidir. Anadili İngilizce olanlar bu kısa biçimi çok sık kullanır.',
        ornekler: [
          { en: 'The film [[(that) we watched]] was boring.', tr: '[[İzlediğimiz]] film sıkıcıydı.' },
          { en: 'The book [[(which) I read]] last week was amazing.', tr: 'Geçen hafta [[okuduğum]] kitap harikaydı.' },
          { en: 'The people [[(who) we met]] in Antalya were kind.', tr: 'Antalya\'da [[tanıştığımız]] insanlar çok nazikti.' },
          { en: 'The cake [[(that) you made]] tastes delicious.', tr: '[[Yaptığın]] kek çok lezzetli.' },
        ],
        not: 'Türkçedeki [[-dığım / -diğin / -dığımız]] yapıları İngilizcede neredeyse her zaman nesne relative clause ile kurulur.',
      },
      {
        baslik: 'Kalıp nasıl kurulur ve Türkçeden farkı nedir?',
        metin: 'Türkçede "Annemin pişirdiği çorba" derken eylemi yapan kişi (annem) ve fiil (pişirdiği) ismin önünde toplanır. İngilizcede ise düzen her zaman şudur: [[Ana isim]] + [[(who/which/that)]] + [[Yeni özne]] + [[Fiil]]. Yani "The soup [[(that) my mum cooked]]" biçiminde kurulur.\n\nBurada dikkat etmen gereken temel nokta, yan cümleciğin kendi içinde normal bir İngilizce cümle sırasına (özne + fiil) sahip olmasıdır. Başa aldığımız isim zaten o fiilin nesnesidir. Örneğin "I bought a jacket" cümlesindeki "a jacket" nesnesini başa çektiğimizde, geride "I bought" kalır ve ortaya "The jacket [[(that) I bought]]" çıkar. Bu mantığı kavradığında en uzun cümleleri bile rahatça kurabilirsin.',
        ornekler: [
          { en: 'The email [[(that) you sent]] arrived this morning.', tr: '[[Gönderdiğin]] e-posta bu sabah ulaştı.' },
          { en: 'She loved the present [[(which) I gave]] her.', tr: 'Ona [[verdiğim]] hediyeyi çok beğendi.' },
          { en: 'The song [[(that) they played]] at the party was great.', tr: 'Partide [[çaldıkları]] şarkı harikaydı.' },
          { en: 'Have you seen the keys [[(that) I left]] on the table?', tr: 'Masada [[bıraktığım]] anahtarları gördün mü?' },
        ],
        not: 'Formülü aklında tut: [[İsim]] + [[(who/which/that)]] + [[yeni özne]] + [[fiil]].',
      },
      {
        baslik: 'Ne zaman düşer, ne zaman düşmez?',
        metin: 'Öğrencilerin en çok merak ettiği soru şudur: "[[who]], [[which]] ya da [[that]] kelimesini ne zaman atabilirim?" Bunun tek bakışta çalışan çok basit bir testi vardır. Bağlayıcı kelimeden hemen sonra gelen kelimeye bak. Arkasında yeni bir özne ([[I]], [[you]], [[we]], [[my sister]], [[the company]] gibi) varsa bağlayıcı kelime nesnedir ve güvenle düşürülebilir.\n\nBuna karşılık bağlayıcı kelimeden hemen sonra doğrudan bir fiil ([[lives]], [[broke]], [[won]], [[is]]) geliyorsa o kelime cümlenin öznesidir ve kesinlikle düşürülemez. İki cümleyi yan yana koyunca fark hemen belli olur: "The man [[who called]] me" (arkasında fiil var, düşmez) ile "The man [[(who) I called]]" (arkasında özne var, düşebilir).',
        ornekler: [
          { en: 'The dress [[she bought]] is blue. (Düşebilir: arkasında özne var)', tr: '[[Satın aldığı]] elbise mavi.' },
          { en: 'The woman [[who bought]] the dress is my cousin. (Düşmez: arkasında fiil var)', tr: 'Elbiseyi [[satın alan]] kadın kuzenim.' },
          { en: 'The coffee [[we drank]] in İzmir was strong. (Düşebilir)', tr: 'İzmir\'de [[içtiğimiz]] kahve sertti.' },
          { en: 'The café [[which serves]] Turkish coffee is nearby. (Düşmez)', tr: 'Türk kahvesi [[servis eden]] kafe yakınlarda.' },
        ],
        not: 'Pratik test: Arkasında [[özne]] varsa düşebilir; arkasında [[fiil]] varsa asla düşmez.',
      },
      {
        baslik: 'Sık yapılan hatalar: Sonda zamir bırakmak',
        metin: 'Nesne relative clause kurarken Türkçeden ya da tekil cümle alışkanlığından kaynaklanan en yaygın hata, fiilin sonuna tekrar [[it]], [[him]], [[her]] ya da [[them]] koymaktır. "The film we watched it was boring" cümlesi yanlıştır. Çünkü "the film" zaten izlenen nesnedir ve cümlenin başına alınmıştır; sona bir de [[it]] eklemek aynı nesneyi iki kez yazmak olur.\n\nAynı kural insanlar ve çoğul nesneler için de geçerlidir. "The friend I invited him didn\'t come" yerine [[The friend I invited didn\'t come]] demelisin. İkinci bir hata ise özneyi ve fiili ters yazmaktır: "The book read I" yanlıştır, doğrusu [[The book I read]] olur. Cümleyi bitirdikten sonra fiilin arkasında unutulmuş fazladan bir zamir olup olmadığını mutlaka kontrol et.',
        ornekler: [
          { en: 'The movie [[we watched]] was funny.', tr: '[[İzlediğimiz]] film komikti.' },
          { en: 'The girl [[I met]] at the course is from Bursa.', tr: 'Kursta [[tanıştığım]] kız Bursalı.' },
          { en: 'The photos [[you took]] look wonderful.', tr: '[[Çektiğin]] fotoğraflar harika görünüyor.' },
          { en: 'The sandwich [[I ate]] for lunch was fresh.', tr: 'Öğlen [[yediğim]] sandviç tazeydi.' },
        ],
        not: 'Nesne en baştaki isimde saklıdır; bu yüzden fiilin sonuna [[it / him / her / them]] ekleme.',
      },
      {
        baslik: 'İnce noktalar (edatlar ve whom) ve kısa özet',
        metin: 'Bazı fiiller edatlarla ([[in]], [[to]], [[for]], [[with]], [[about]]) birlikte kullanılır. Nesne relative clause kurarken günlük İngilizcede edat fiilin sonunda kalır ve bağlayıcı kelime yine düşebilir: "The hotel [[we stayed in]]" (kaldığımız otel) ya da "The person [[I talked to]]" (konuştuğum kişi). Bu edatı unutmamak çok önemlidir; "The hotel we stayed" eksik kalır.\n\nAyrıca resmi yazılarda insan nesneler için [[who]] yerine [[whom]] görebilirsin ("The candidate [[whom]] we selected"), ama günlük konuşmada ve B1 seviyesinde [[who]], [[that]] ya da bağlayıcıyı tamamen düşürmek çok daha doğaldır. Özetle: Bağlayıcı kelimeden sonra yeni özne varsa düşebilir, fiil edatlıysa edat sonda kalır ve sona asla fazladan zamir eklenmez.',
        ornekler: [
          { en: 'That is the music [[I was telling you about]].', tr: '[[Sana bahsettiğim]] müzik işte bu.' },
          { en: 'The hotel [[we stayed in]] was close to the beach.', tr: '[[Kaldığımız]] otel plaja yakındı.' },
          { en: 'Who is the boy [[you were talking to]]?', tr: '[[Konuştuğun]] çocuk kim?' },
          { en: 'This is the job [[she applied for]] last month.', tr: 'Geçen ay [[başvurduğu]] iş bu.' },
        ],
        not: 'Fiilin kendi edatı varsa ([[talk to]], [[wait for]], [[stay in]]) o edatı cümlede mutlaka koru.',
      },
    ],
  },
  'where_whose': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'where ve whose ne zaman gerekir?',
        metin: 'Relative clause yapısında sadece kişileri ve nesneleri değil, olayların geçtiği yerleri ve birine ait olan şeyleri de tanımlamak isteriz. Türkçede "Büyüdüğüm mahalle" ya da "İlk tanıştığımız kafe" derken o yerin içinde yaşanan bir olayı anlatırız. İngilizcede yer bildiren bu bağlantıyı [[where]] ile kurarız.\n\nBenzer şekilde Türkçede "Çantası çalınan kız" ya da "Babası pilot olan arkadaşım" gibi sahiplik içeren tamlamalar çok sık kullanılır. İngilizcede [[who]] ya da [[which]] sahiplik anlamı vermez; birinin sahip olduğu bir şeyi isme bağlamak için [[whose]] kullanırız. Bu iki kelimeyi doğru kullanmak anlatımını çok daha doğal ve zengin hale getirir.',
        ornekler: [
          { en: 'This is the village [[where]] I grew up.', tr: 'Burası [[büyüdüğüm]] köy.' },
          { en: 'The café [[where]] we first met is still open.', tr: 'İlk [[tanıştığımız]] kafe hâlâ açık.' },
          { en: 'The girl [[whose]] bag was stolen called the police.', tr: '[[Çantası]] çalınan kız polisi aradı.' },
          { en: 'I have a friend [[whose]] sister lives in Berlin.', tr: '[[Kız kardeşi]] Berlin\'de yaşayan bir arkadaşım var.' },
        ],
        not: 'Bir yerin içinde geçen olaylar için [[where]], sahiplik tamlamaları için [[whose]] kullanılır.',
      },
      {
        baslik: 'where mi, which mi? Yer isimlerinde kritik ayrım',
        metin: 'Öğrencilerin en çok zorlandığı nokta, her yer isminden sonra otomatik olarak [[where]] yazmaktır. Oysa kural şudur: O yerin [[içinde]] ya da [[orada]] bir olay gerçekleşiyorsa [[where]] kullanırsın. Yani yan cümlede "there / in it / at it" anlamı gizlidir: "The school [[where]] I studied" (Orada okuduğum okul).\n\nEğer yerin içinde olan bir şeyi değil, doğrudan yerin kendisini anlatıyorsan [[where]] kullanılmaz; [[which]] ya da [[that]] gelir. Örneğin "The school [[which]] opened last year" cümlesinde açılan şey okulun kendisidir ("orada açıldı" demiyoruz). Aynı şekilde "The city [[(which)]] I visited" cümlesinde ziyaret edilen nesne şehrin kendisidir; [[visit]] fiili "in" almadığı için [[where]] değil [[which/that]] kullanılır.',
        ornekler: [
          { en: 'That is the office [[where]] my father works.', tr: 'Burası babamın [[çalıştığı]] ofis. (ofiste çalışıyor)' },
          { en: 'That is the office [[which]] has a sea view.', tr: 'Deniz manzarası [[olan]] ofis işte şu. (ofisin özelliği)' },
          { en: 'This is the restaurant [[where]] we had dinner.', tr: 'Akşam yemeği [[yediğimiz]] restoran bu. (restoranda yedik)' },
          { en: 'This is the restaurant [[that]] I recommended to you.', tr: 'Sana [[tavsiye ettiğim]] restoran bu. (restoranı tavsiye ettim)' },
        ],
        not: 'Kontrol et: Fiilin sonuna "orada" ([[there]]) koyunca anlamlı oluyorsa [[where]], olmuyorsa [[which / that]] kullan.',
      },
      {
        baslik: 'whose nasıl kurulur? Pratik dönüştürme yöntemi',
        metin: '[[whose]] kelimesi Türkçedeki "onun ...-i/-ı" sahiplik ilişkisini relative clause içine taşır. Kurulumu çok düzenlidir: [[whose]] kelimesinden sonra her zaman sahip olunan isim gelir ([[whose car]], [[whose father]], [[whose phone]]). Araya [[the]], [[a]], [[his]] ya da [[her]] gibi başka bir belirleyici kesinlikle girmez.\n\nCümle kurarken en pratik yöntem, [[whose]] kelimesini zihninde [[his]], [[her]], [[their]] ya da [[its]] yerine koymaktır. Örneğin "I know a man. [[His]] daughter is an architect." iki cümlesini birleştirirken [[His]] kelimesini çıkarıp yerine [[whose]] koyarsın: "I know a man [[whose]] daughter is an architect." Bu yöntemle [[whose]] sonrasındaki kelime sırasını hiç şaşırmazsın.',
        ornekler: [
          { en: 'The student [[whose]] phone rang felt embarrassed.', tr: '[[Telefonu]] çalan öğrenci utandı.' },
          { en: 'We helped a tourist [[whose]] passport was lost.', tr: '[[Pasaportu]] kaybolan bir turiste yardım ettik.' },
          { en: 'She works for a company [[whose]] offices are in Ankara.', tr: '[[Ofisleri]] Ankara\'da bulunan bir şirkette çalışıyor.' },
          { en: 'Do you know the neighbour [[whose]] dog barks at night?', tr: '[[Köpeği]] geceleri havlayan komşuyu tanıyor musun?' },
        ],
        not: '[[whose]] = [[his / her / their / its]] yerine geçer ve hemen arkasından yalın bir isim gelir.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Bu konuda üç çok yaygın hata vardır. İlki, [[where]] kullandıktan sonra cümlenin sonuna bir de [[in]], [[at]] ya da [[there]] eklemektir. "The house where I live in" cümlesi yanlıştır, çünkü [[where]] zaten "in which" anlamını taşır. Ya sadece [[The house where I live]] ya da [[The house which I live in]] demelisin.\n\nİkinci hata, [[whose]] ile [[who\'s]] kelimelerini karıştırmaktır. Yazılışları farklı olsa da okunuşları aynıdır; [[whose]] sahiplik bildirir, [[who\'s]] ise [[who is]] ya da [[who has]] kısaltmasıdır. Üçüncü hata ise [[whose]] kelimesinden sonra fazladan [[the]] ya da zamir yazmaktır: "The boy whose the bike was stolen" yerine [[The boy whose bike was stolen]] denmelidir.',
        ornekler: [
          { en: 'This is the town [[where]] I was born.', tr: '[[Doğduğum]] kasaba burası.' },
          { en: 'This is the town [[that]] I was born [[in]]. (Doğru alternatif)', tr: '[[Doğduğum]] kasaba burası.' },
          { en: 'The man [[whose]] car broke down asked for help.', tr: '[[Arabası]] bozulan adam yardım istedi.' },
          { en: 'The hotel [[which]] we visited was huge.', tr: '[[Ziyaret ettiğimiz]] otel çok büyüktü.' },
        ],
        not: '[[where]] kelimesinin içinde edat zaten saklıdır; bu yüzden [[where]] varken sonda [[in / at / there]] bırakma.',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: 'Birçok öğrenci [[whose]] kelimesinin sadece insanlar için kullanıldığını sanır. Oysa İngilizcede [[whose]] nesneler, binalar, şirketler ve ülkeler için de rahatlıkla kullanılır: "A house [[whose]] roof was damaged in the storm" (Fırtınada çatısı zarar gören bir ev). Ayrıca hem [[where]] hem de [[whose]] cümleden düşürülemez ve yerlerine doğrudan [[that]] konulamaz.\n\nBir diğer ince nokta da [[where]] kelimesinin sadece fiziksel şehir ve binalar için değil, bazen "situation" (durum) ya da "point" (nokta) gibi soyut kelimelerle de kullanılabilmesidir ("a situation [[where]] everyone wins"). Kısaca özetlersek: O yerin içinde bir olay oluyorsa edatsız [[where]], yerin kendisini tanımlıyorsan [[which/that]]; sahiplik anlatırken de arkasından doğrudan isim alan [[whose]] kullanırsın.',
        ornekler: [
          { en: 'We saw an old castle [[whose]] walls were crumbling.', tr: '[[Duvarları]] yıkılmakta olan eski bir kale gördük.' },
          { en: 'I love a country [[whose]] history is so rich.', tr: '[[Tarihi]] bu kadar zengin olan bir ülkeyi severim.' },
          { en: 'We reached a point [[where]] we had to decide.', tr: 'Karar vermemiz gereken bir [[noktaya]] ulaştık.' },
          { en: 'She is the author [[whose]] books sold millions.', tr: '[[Kitapları]] milyonlar satan yazar o.' },
        ],
        not: '[[whose]] hem insanlar hem nesneler için kullanılır ve cümleden asla düşürülemez.',
      },
    ],
  },
  'non_defining': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Virgüllü relative clause (non-defining) ne işe yarar?',
        metin: 'Bazı cümlelerde bahsettiğimiz kişi, yer ya da nesne zaten herkes tarafından açıkça bellidir. Örneğin "Ankara", "annem", "abim" ya da "Atatürk" dediğimizde karşımızdaki kişi tam olarak kimden ya da nereden söz ettiğimizi bilir; "Hangisi?" diye sormaz. İşte zaten belli olan bu isim hakkında fazladan, yan bir bilgi eklemek istediğimizde [[virgüllü relative clause]] (non-defining relative clause) kullanırız.\n\nTürkçede bunu genellikle ara söz gibi düşünürüz: "Ankara\'da yaşayan abim" yerine, "Abim — ki Ankara\'da yaşıyor — bir öğretmendir" mantığındadır. En temel özelliği şudur: İki virgül arasındaki kısmı cümleden çıkarsan bile ana cümle dilbilgisi ve anlam bakımından eksiksiz kalır ("My brother is a teacher").',
        ornekler: [
          { en: 'My brother[[, who lives in Ankara,]] is a teacher.', tr: 'Ankara\'da yaşayan [[abim]], bir öğretmendir.' },
          { en: 'İzmir[[, which is on the Aegean coast,]] is famous for its climate.', tr: 'Ege kıyısında yer alan [[İzmir]], iklimiyle ünlüdür.' },
          { en: 'My mother[[, who is sixty now,]] still goes swimming every day.', tr: 'Şu an altmış yaşında olan [[annem]], hâlâ her gün yüzmeye gider.' },
          { en: 'We visited the museum[[, which was built in 1924]].', tr: '1924\'te inşa edilmiş olan [[müzeyi]] ziyaret ettik.' },
        ],
        not: 'İki virgül arasındaki bilgiyi kapattığında ana cümle hâlâ tam ve anlaşılır kalıyorsa o bölüm [[non-defining]] (ek bilgi) cümleciğidir.',
      },
      {
        baslik: 'Virgül gelince değişen iki sıkı kural',
        metin: 'Virgülsüz (defining) relative clause kurarken oldukça özgürdük: [[who]] ve [[which]] yerine [[that]] kullanabiliyor, nesne konumunda bağlayıcı kelimeyi düşürebiliyorduk. Ancak cümleye virgül girdiği anda kurallar kesinleşir ve iki önemli yasak devreye girer.\n\nBirinci kural: Virgülden sonra asla [[that]] kullanılmaz. İnsan için mutlaka [[who]], nesne ya da yerin kendisi için mutlaka [[which]], yer içinde olay için [[where]] ve sahiplik için [[whose]] yazmalısın. İkinci kural: Virgüllü cümlelerde bağlayıcı kelime nesne konumunda olsa bile hiçbir zaman düşürülemez. Örneğin "This phone, [[which]] I bought last year, still works well" cümlesinde [[which]] kelimesini atamazsın.',
        ornekler: [
          { en: 'This laptop[[, which]] I bought in May, is very light.', tr: 'Mayısta aldığım bu dizüstü bilgisayar çok hafif.' },
          { en: 'Mr Kaya[[, who]] teaches us history, is retiring soon.', tr: 'Bize tarih dersi veren Bay Kaya yakında emekli oluyor.' },
          { en: 'Antalya[[, where]] we spent our holiday, was quite warm.', tr: 'Tatilimizi geçirdiğimiz Antalya oldukça sıcaktı.' },
          { en: 'Selin[[, whose]] paintings won a prize, is my classmate.', tr: 'Resimleri ödül kazanan Selin benim sınıf arkadaşım.' },
        ],
        not: 'İki altın yasak: Virgülden sonra [[that]] yok ve bağlayıcı kelimeyi [[düşürmek]] yok.',
      },
      {
        baslik: 'Virgül cümlenin anlamını nasıl değiştirir?',
        metin: 'Virgül koyup koymamak sadece bir noktalama detayı değildir; bazen cümlenin anlamını tamamen değiştirir. Şu iki cümleyi karşılaştıralım: "My sister [[who lives in Bursa]] is a dentist." Bu virgülsüz cümlede "Hangi kız kardeşim?" sorusuna cevap veriyoruz; yani birden fazla kız kardeşim var ve ben özellikle Bursa\'da yaşayanından bahsediyorum.\n\nAynı cümleyi virgülle yazdığımızda ise tablo değişir: "My sister[[, who lives in Bursa,]] is a dentist." Burada tek bir kız kardeşim olduğu anlaşılır; onun Bursa\'da yaşaması sadece ek bilgi olarak parantez gibi araya eklenmiştir. Sınavlarda ve okuma parçalarında bu küçük virgül farkı, cümleden çıkarılacak anlamı belirleyen çok önemli bir ipucudur.',
        ornekler: [
          { en: 'The passengers [[who had tickets]] boarded the ferry.', tr: 'Sadece [[bileti olan]] yolcular feribota bindi. (Diğerleri binmedi)' },
          { en: 'The passengers[[, who had tickets,]] boarded the ferry.', tr: 'Hepsinin bileti olan [[yolcular]] feribota bindi. (Tüm yolcular)' },
          { en: 'My uncle [[who works in Germany]] visited us.', tr: '[[Almanya\'da çalışan]] amcam bizi ziyaret etti. (Başka amcalarım da var)' },
          { en: 'My uncle[[, who works in Germany,]] visited us.', tr: 'Almanya\'da çalışan [[amcam]] bizi ziyaret etti. (Tek amcam var)' },
        ],
        not: 'Virgülsüz yapı grubu daraltır ("sadece şunlar"); virgüllü yapı ise zaten belli olan kişi ya da grubun tamamına ek bilgi verir.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Virgüllü relative clause yazarken öğrencilerin en çok düştüğü tuzak, virgülden sonra alışkanlıkla [[that]] koymaktır. "My car, that is ten years old, runs smoothly" yanlıştır; doğrusu [[My car, which is ten years old, runs smoothly]] olmalıdır. İkinci yaygın hata, ek bilgi cümlenin ortasındayken ikinci virgülü unutmak ve tek virgülle bırakmaktır.\n\nEk bilgi cümlenin ortasındaysa mutlaka [[iki virgül]] arasına alınır; birincisi açar, ikincisi kapatır ("My boss[[,]] who is very fair[[,]] listened to us"). Ek bilgi cümlenin en sonundaysa önüne tek bir virgül koyulur ve cümle noktayla biter. Üçüncü hata ise nesne konumundaki [[which]] ya da [[who]] kelimesini silmektir: "My watch, I got from my dad, stopped" yanlıştır; [[which]] eklenmelidir.',
        ornekler: [
          { en: 'My bike[[, which]] I bought online[[,]] broke down.', tr: 'İnternetten aldığım bisikletim bozuldu.' },
          { en: 'Ece[[, who]] lives across the street[[,]] is a pilot. (İki virgül şart)', tr: 'Karşı sokakta oturan Ece bir pilot.' },
          { en: 'This book[[, which]] I finished yesterday[[,]] was thrilling. (which düşmez)', tr: 'Dün bitirdiğim bu kitap çok heyecanlıydı.' },
          { en: 'We climbed Mount Uludağ[[, which]] was covered in snow. (Sonda tek virgül)', tr: 'Karlarla kaplı olan Uludağ\'a tırmandık.' },
        ],
        not: 'Ek bilgi cümle ortasındaysa [[iki virgül]] (açma + kapama), cümle sonundaysa [[tek virgül]] kullan.',
      },
      {
        baslik: 'İnce nokta: Tüm cümleyi niteleyen ", which" ve özet',
        metin: 'Virgüllü [[which]] yapısının çok kullanışlı bir başka görevi daha vardır: Sadece tek bir ismi değil, kendinden önce gelen [[tüm cümleyi]] niteleyebilir. "He passed the exam, [[which]] made his family very happy" dediğimizde, ailesini mutlu eden şey sadece "exam" değil, "onun sınavı geçmiş olması"dır. Türkçede bu yapıyı "bu da ...", "ki bu ..." diye çeviririz. Bu kullanımda her zaman [[, which]] gelir; asla [[that]] ya da [[what]] kullanılmaz.\n\nÖzetlemek gerekirse: Özel isimler, "my/this/that" ile belirlenmiş tekil kişiler ve zaten bilinen yerler hakkında fazladan bilgi verirken virgül kullanırız. Virgülden sonra asla [[that]] gelmez, bağlayıcı kelime düşmez ve cümle ortasındaki ek bilgi iki virgülle ayrılır.',
        ornekler: [
          { en: 'She arrived two hours late[[, which]] annoyed everyone.', tr: 'İki saat geç geldi, [[bu da]] herkesi sinirlendirdi.' },
          { en: 'The train was cancelled[[, which]] meant we had to wait.', tr: 'Tren iptal edildi, [[bu da]] beklememiz gerektiği anlamına geliyordu.' },
          { en: 'He offered to pay for dinner[[, which]] was very kind of him.', tr: 'Yemeği ödemeyi teklif etti, [[ki bu]] çok nazik bir davranıştı.' },
          { en: 'It rained all weekend[[, which]] ruined our picnic plans.', tr: 'Tüm hafta sonu yağmur yağdı, [[bu da]] piknik planlarımızı bozdu.' },
        ],
        not: 'Bir önceki cümlenin tamamına gönderme yaparken her zaman [[, which]] kullan; asla [[, what]] ya da [[, that]] yazma.',
      },
    ],
  },
  'passive_basit': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Edilgen yapı (Passive) nedir ve neden kullanılır?',
        metin: 'Normal bir cümlede (etken / active) işi kimin yaptığına odaklanırız: "İşçiler bu köprüyü 1973\'te inşa etti." Ama çoğu zaman işi kimin yaptığı önemli değildir, bilinmez ya da zaten bellidir; bizim için önemli olan [[neyin yapıldığıdır]]. Türkçede bu durumda "Bu köprü 1973\'te inşa edildi" ya da "Bu telefon Kore\'de üretildi" deriz.\n\nİngilizcede de nesneyi ya da sonucu öne çıkarmak istediğimizde [[passive]] (edilgen) yapı kullanırız. Haberlerde, ürün etiketlerinde ("Made in Turkey"), bilim metinlerinde, tarih anlatımlarında ve günlük hayatta ("Cüzdanım çalındı") edilgen cümlelerle sürekli karşılaşırsın. Bu yapıyı öğrenmek hem okuduğunu anlamada hem de resmi anlatımda elini çok güçlendirir.',
        ornekler: [
          { en: 'This phone [[was made]] in Korea.', tr: 'Bu telefon Kore\'de [[üretildi]].' },
          { en: 'Turkish tea [[is grown]] in Rize.', tr: 'Türk çayı Rize\'de [[yetiştirilir]].' },
          { en: 'My bicycle [[was stolen]] last night.', tr: 'Bisikletim dün gece [[çalındı]].' },
          { en: 'English [[is spoken]] in many countries.', tr: 'İngilizce birçok ülkede [[konuşulur]].' },
        ],
        not: 'İşi yapan bilinmiyorsa, önemsizse ya da işin kendisi daha önemliyse [[edilgen (passive)]] yapı tercih edilir.',
      },
      {
        baslik: 'Türkçede ek, İngilizcede iki parça: be + V3',
        metin: 'Türkçede edilgen yapmak çok kolaydır; fiilin köküne [[-il]], [[-ıl]], [[-in]] gibi tek bir ek getiririz: "yap-ıl-ır", "sat-ıl-dı", "temizlen-ir". İngilizcede ise fiilin sonuna eklenen böyle bir edilgenlik eki yoktur. Onun yerine her zaman iki parçalı bir kalıp kullanılır: [[be]] fiili + ana fiilin üçüncü hali ([[V3]]).\n\nBasit zamanlarda cümlenin zamanını yalnız baştaki [[be]] fiili taşır. Geniş zaman (genel gerçekler, rutinler) için [[am / is / are + V3]], geçmiş zaman (tamamlanmış olaylar) için [[was / were + V3]] kullanırsın. Arkasındaki [[V3]] ise zaman ya da özne ne olursa olsun hiç değişmez. Etken cümledeki nesne, edilgen cümlenin başına özne olarak geçer.',
        ornekler: [
          { en: 'The rooms [[are cleaned]] every morning.', tr: 'Odalar her sabah [[temizlenir]].' },
          { en: 'The castle [[was built]] five hundred years ago.', tr: 'Kale beş yüz yıl önce [[inşa edildi]].' },
          { en: 'Millions of emails [[are sent]] every second.', tr: 'Her saniye milyonlarca e-posta [[gönderilir]].' },
          { en: 'The windows [[were broken]] during the storm.', tr: 'Pencereler fırtına sırasında [[kırıldı]].' },
        ],
        not: 'Zamanı [[am/is/are]] (şimdi/genel) veya [[was/were]] (geçmiş) belirler; fiil her zaman [[V3]] olarak kalır.',
      },
      {
        baslik: 'Olumsuz cümle, soru cümlesi ve by kullanımı',
        metin: 'Edilgen cümlelerde [[am / is / are / was / were]] zaten yardımcı fiil görevi görür. Bu yüzden olumsuz yaparken doğrudan [[be]] fiiline [[not]] ekleriz ([[isn\'t]], [[aren\'t]], [[wasn\'t]], [[weren\'t]]). Soru yaparken de yine [[be]] fiilini öznenin önüne alırız. Edilgen cümlelerde asla [[do]], [[does]] ya da [[did]] kullanılmaz.\n\nPeki işi yapan kişi yine de önemliyse ne yaparız? Örneğin bir kitabın yazarını, bir tablonun ressamını ya da bir icadı yapan kişiyi belirtmek istediğimizde cümlenin sonuna [[by + yapan kişi]] ekleriz. Ancak yapan kişi belirsizse ("someone", "people", "they") [[by]] kullanmaya hiç gerek yoktur; "My wallet was stolen by someone" kulağa gereksiz ve doğal olmayan bir tekrar gibi gelir.',
        ornekler: [
          { en: 'These rooms [[aren\'t cleaned]] on Sundays.', tr: 'Bu odalar pazar günleri [[temizlenmez]].' },
          { en: '[[Was]] this photograph [[taken]] in Cappadocia?', tr: 'Bu fotoğraf Kapadokya\'da mı [[çekildi]]?' },
          { en: 'The Mona Lisa [[was painted by]] Leonardo da Vinci.', tr: 'Mona Lisa, Leonardo da Vinci [[tarafından yapıldı]].' },
          { en: 'Where [[are]] these carpets [[made]]?', tr: 'Bu halılar nerede [[üretiliyor]]?' },
        ],
        not: 'Soru ve olumsuzda [[do/does/did]] yok; bütün işi [[am/is/are/was/were]] yapar.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Basit edilgen cümlelerde en sık yapılan ilk hata, soru ya da olumsuz cümlede alışkanlıkla [[did]] ya da [[does]] kullanmaktır. "Did this bridge built in 1988?" cümlesi yanlıştır; doğrusu [[Was this bridge built in 1988?]] olmalıdır. İkinci hata ise baştaki [[be]] fiilini unutmak ve cümleyi etken gibi yazmaktır: "This book written in 1995" eksik ve yanlıştır; [[was written]] demelisin.\n\nÜçüncü yaygın hata, düzensiz fiillerde üçüncü hal ([[V3]]) yerine ikinci hali ([[V2]]) ya da yalın hali yazmaktır ("was broke" yerine [[was broken]], "is speak" yerine [[is spoken]]). Son olarak çoğul öznelerle tekil [[be]] kullanmamaya dikkat et: "These cars was made in Japan" değil, [[These cars were made in Japan]] olmalıdır.',
        ornekler: [
          { en: 'The letter [[was written]] yesterday.', tr: 'Mektup dün [[yazıldı]].' },
          { en: '[[Were]] you [[invited]] to the wedding?', tr: 'Düğüne [[davet edildin mi]]?' },
          { en: 'These jackets [[aren\'t sold]] online.', tr: 'Bu ceketler çevrimiçi [[satılmaz]].' },
          { en: 'The glass [[was broken]] by the wind.', tr: 'Cam rüzgâr yüzünden [[kırıldı]].' },
        ],
        not: 'Düzensiz fiillerin [[V3]] hallerini özellikle kontrol et: write → [[written]], break → [[broken]], steal → [[stolen]], build → [[built]].',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: 'İngilizcede her fiil edilgen yapılamaz. Nesne almayan fiillere (geçişsiz fiiller: [[happen]], [[arrive]], [[die]], [[sleep]], [[appear]]) edilgen yapı uygulanamaz. Özellikle Türkçedeki "meydana geldi" ifadesinden etkilenip "The accident was happened" demek çok sık yapılan bir hatadır; doğrusu her zaman [[The accident happened]] olur.\n\nAyrıca [[born]] (doğmak) kelimesi İngilizcede hep edilgen kalıpla kullanılır: "I [[was born]] in 1998" (asla "I born" denmez). Kısaca özetlersek: Basit edilgen [[am/is/are + V3]] (genel/şimdi) ve [[was/were + V3]] (geçmiş) ile kurulur. Soru ve olumsuzda yalnız [[be]] fiili kullanılır, yapan önemliyse sona [[by]] ile eklenir ve nesne almayan fiiller edilgen yapılmaz.',
        ornekler: [
          { en: 'The accident [[happened]] near the tunnel.', tr: 'Kaza tünelin yakınında [[meydana geldi]].' },
          { en: 'My grandfather [[was born]] in Trabzon in 1945.', tr: 'Dedem 1945\'te Trabzon\'da [[doğdu]].' },
          { en: 'This table [[is made of]] wood.', tr: 'Bu masa ahşaptan [[yapılmıştır]].' },
          { en: 'The parcels [[arrived]] early today.', tr: 'Paketler bugün erken [[ulaştı]].' },
        ],
        not: '[[happen]], [[arrive]] ve [[die]] gibi nesne almayan fiiller asla edilgen ([[was happened]] gibi) kullanılmaz.',
      },
    ],
  },
  'passive_zamanlar': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Tüm zamanlarda edilgen: Tek bir değişmez mantık',
        metin: 'Basit geniş ve geçmiş zamanda edilgen kurmayı öğrendikten sonra çoğu öğrenci diğer zamanlarda kafasının karışacağını düşünür. "Şimdiki zamanda nasıl olur? Present Perfect ya da must ile nasıl kurulur?" diye endişelenir. Oysa İngilizcede tüm zamanları ve modalları kapsayan tek bir sade kural vardır: [[Zamanı ve kipi be fiili taşır, ana fiil ise her zaman V3 olarak kalır.]]\n\nTürkçede tek bir fiile hem edilgenlik hem zaman hem de gereklilik eklerini art arda ekleriz: "Yol tamir ediliyor", "Yol kapatıldı", "Sınav yapılacak", "Ödev bitirilmeli." İngilizcede ise ek yerine yardımcı fiilleri [[be]] etrafında dizeriz ve cümleyi her seferinde [[V3]] ile bitiririz. Bu tek formülü kavradığında tüm edilgen zamanlar kendiliğinden oturur.',
        ornekler: [
          { en: 'The road [[is being repaired]] right now.', tr: 'Yol şu an [[tamir ediliyor]].' },
          { en: 'The road [[has been closed]] since Monday.', tr: 'Yol pazartesiden beri [[kapatılmış durumda]].' },
          { en: 'The results [[will be announced]] tomorrow.', tr: 'Sonuçlar yarın [[duyurulacak]].' },
          { en: 'This form [[must be signed]] today.', tr: 'Bu form bugün [[imzalanmalı]].' },
        ],
        not: 'Hangi zaman ya da modal olursa olsun formül değişmez: [[be (uygun biçimde) + V3]].',
      },
      {
        baslik: 'Sürekli (Continuous) ve Perfect zamanlarda edilgen',
        metin: 'Şu an ya da geçmişte bir anda devam etmekte olan bir edilgen eylemi anlatırken [[being]] kelimesi devreye girer. Present Continuous için [[am / is / are + being + V3]], Past Continuous için [[was / were + being + V3]] kullanılır. Örneğin "Arabam şu an yıkanıyor" demek için [[My car is being washed]] dersin; aradaki [[being]] kelimesi "yapılıyor / edilmekte" anlamını verir.\n\nPerfect zamanlarda ise [[have / has / had]] yardımcı fiillerinden sonra [[be]] fiilinin üçüncü hali olan [[been]] gelir. Present Perfect edilgen [[have / has + been + V3]], Past Perfect edilgen ise [[had + been + V3]] biçimindedir. Bu iki eki birbirinden ayırmak çok kolaydır: [[-ing]] zamanları [[being]], [[have/has/had]] zamanları ise [[been]] ister.',
        ornekler: [
          { en: 'A new hospital [[is being built]] near our neighbourhood.', tr: 'Mahallemizin yakınında yeni bir hastane [[inşa ediliyor]].' },
          { en: 'When I arrived, dinner [[was being served]].', tr: 'Ben vardığımda akşam yemeği [[servis ediliyordu]].' },
          { en: 'All the tickets [[have been sold]].', tr: 'Tüm biletler [[satıldı]].' },
          { en: 'By the time we got there, the match [[had been cancelled]].', tr: 'Biz oraya varana kadar maç [[iptal edilmişti]].' },
        ],
        not: 'Süreklilik ([[-ing]]) varsa [[being + V3]]; Perfect ([[have/has/had]]) varsa [[been + V3]] kullan.',
      },
      {
        baslik: 'Gelecek zaman ve modallarla edilgen',
        metin: 'Gelecek zaman ([[will]], [[be going to]]) ve tüm modal fiiller ([[can]], [[could]], [[must]], [[should]], [[may]], [[might]], [[have to]]) kendilerinden sonra fiilin yalın halini ister. Bu yüzden [[be]] fiili hiçbir ek almadan yalın haliyle yazılır ve hemen arkasına [[V3]] eklenir: [[modal / will + be + V3]].\n\nBu kalıp günlük hayatta, kurallarda, uyarılarda ve iş İngilizcesinde son derece yaygındır. "Bu kapı kilitli tutulmalı", "Biletler internetten alınabilir", "Proje cuma gününe kadar bitirilecek" gibi ifadelerin hepsi bu sade yapıyla kurulur. B2 seviyesinde ayrıca geçmişe yönelik modal edilgen de karşına çıkar: [[modal + have been + V3]] ("Dün gönderilmiş olmalıydı" -> [[should have been sent]]).',
        ornekler: [
          { en: 'The bridge [[will be opened]] next month.', tr: 'Köprü gelecek ay [[açılacak]].' },
          { en: 'A new library [[is going to be built]] here.', tr: 'Buraya yeni bir kütüphane [[inşa edilecek]].' },
          { en: 'These medicine bottles [[should be kept]] away from children.', tr: 'Bu ilaç şişeleri çocuklardan uzak [[tutulmalı]].' },
          { en: 'The package [[might have been delivered]] to the wrong address.', tr: 'Paket yanlış adrese [[teslim edilmiş olabilir]].' },
        ],
        not: '[[will]] ve tüm modallardan sonra [[be]] daima yalın gelir: [[will be done]], [[can be seen]], [[must be checked]].',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'B2 seviyesindeki öğrencilerin en sık yaptığı hata, [[being]] ile [[been]] kelimelerini birbirinin yerine yazmaktır. "The report has being finished" yanlıştır, çünkü [[has]] sonrasında [[been]] gerekir ([[has been finished]]). Tersi de yanlıştır: "The street is been cleaned now" yerine [[is being cleaned]] denmelidir.\n\nİkinci büyük hata, [[will]] ya da bir modaldan sonra [[be]] kelimesini unutmak ya da çekimlemektir. "The work must finished today" ve "The work must is finished" cümlelerinin ikisi de yanlıştır; doğrusu [[The work must be finished today]] olmalıdır. Üçüncü hata ise çoğul öznelerde [[has been]] kullanmaktır: "The files has been deleted" yerine [[The files have been deleted]] yazmalısın.',
        ornekler: [
          { en: 'The emails [[have been sent]].', tr: 'E-postalar [[gönderildi]].' },
          { en: 'Your room [[is being painted]] today.', tr: 'Odan bugün [[boyanıyor]].' },
          { en: 'The rules [[must be followed]].', tr: 'Kurallara [[uyulmalı]].' },
          { en: 'The results [[will be shared]] soon.', tr: 'Sonuçlar yakında [[paylaşılacak]].' },
        ],
        not: 'Üçlü kontrol yap: Doğru yardımcı fiil + doğru [[be]] biçimi ([[be / being / been]]) + mutlaka [[V3]].',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: 'Günlük konuşma İngilizcesinde özellikle beklenmedik, olumsuz ya da ani değişim anlatan durumlarda [[be]] yerine [[get + V3]] kullanımı çok yaygındır. "He [[got fired]]" (İşten kovuldu), "My phone [[got stolen]]" (Telefonum çalındı) ya da "They [[got married]]" (Evlendiler) gibi ifadeler son derece doğaldır; ancak resmi yazılarda [[be + V3]] tercih edilir. Ayrıca Future Continuous ("will be being done") ve Perfect Continuous ("has been being done") edilgenleri kulağa çok ağır geldiği için doğal İngilizcede kullanılmaz.\n\nÖzetle: Sürekli zamanlarda [[being + V3]], Perfect zamanlarda [[been + V3]], gelecek ve modallarda [[be + V3]] kullanırsın. Ana fiil hiçbir zaman değişmez ve daima [[V3]] kalır.',
        ornekler: [
          { en: 'Be careful or you might [[get hurt]].', tr: 'Dikkatli ol yoksa [[incinebilirsin]].' },
          { en: 'Our flight [[got delayed]] because of the fog.', tr: 'Sis yüzünden uçuşumuz [[ertelendi]].' },
          { en: 'The problem [[hasn\'t been solved]] yet.', tr: 'Sorun henüz [[çözülmedi]].' },
          { en: 'Everything [[can be arranged]] before Friday.', tr: 'Her şey cumadan önce [[ayarlanabilir]].' },
        ],
        not: 'Günlük konuşmada ani olaylar için [[get + V3]] doğal durur; resmi metinlerde ise her zaman [[be + V3]] kullan.',
      },
    ],
  },
  'causative': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Kendin yapmak ile başkasına yaptırmak arasındaki fark',
        metin: 'Türkçede "Saçımı kestim" ile "Saçımı kestirdim" arasında çok büyük bir anlam farkı vardır. İlkinde makası eline kendin alırsın; ikincisinde ise berbere ya da kuaföre gidersin ve işi ona yaptırırsın. Türkçede fiile eklediğimiz [[-tir / -tır / -dir / -t]] ettirgenlik ekleri bu ayrımı tek kelimede verir.\n\nİngilizcede böyle bir fiil eki yoktur. Eğer "I cut my hair" dersen, karşındaki kişi saçını kendi kendine kestiğini düşünür. Bir hizmeti satın aldığını ya da bir işi başka birine yaptırdığını anlatmak için [[have + nesne + V3]] (ya da [[get + nesne + V3]]) kalıbını kullanırız. Araba tamir ettirmek, evi boyatmak, göz muayenesi yaptırmak gibi günlük hayatın tam içindeki durumlar bu yapıyla anlatılır.',
        ornekler: [
          { en: 'I [[had my car repaired]] yesterday.', tr: 'Dün arabamı [[tamir ettirdim]].' },
          { en: 'She is going to [[get her hair cut]] tomorrow.', tr: 'Yarın saçını [[kestirecek]].' },
          { en: 'We [[had the living room painted]] last spring.', tr: 'Geçen bahar oturma odasını [[boyattık]].' },
          { en: 'You should [[have your eyes tested]].', tr: 'Gözlerini [[muayene ettirmelisin]].' },
        ],
        not: '[[I washed my car]] = Arabamı kendim yıkadım. [[I had my car washed]] = Arabamı yıkattım.',
      },
      {
        baslik: 'Kalıp nasıl kurulur ve zamanlara göre nasıl değişir?',
        metin: 'Bu yapının kelime sırası son derece sabittir ve asla bozulmaz: [[Özne]] + [[have / get]] + [[Nesne (işin yapıldığı şey)]] + [[V3]]. Örneğin "Dişimi kontrol ettirdim" derken önce [[had]], sonra nesne olan [[my tooth]], en sonda ise fiilin üçüncü hali [[checked]] gelir: "I [[had]] [[my tooth]] [[checked]]."\n\nCümlenin zamanı değiştikçe yalnızca baştaki [[have]] (ya da [[get]]) fiili çekimlenir; nesne ve sondaki [[V3]] hiç değişmez. Geniş zamanda "I [[have]] my car serviced every year", şimdiki zamanda "We [[are having]] our roof fixed", gelecek zamanda "I [[will have]] my suit cleaned", modalla ise "I [[need to have]] my laptop repaired" biçiminde rahatça kullanabilirsin.',
        ornekler: [
          { en: 'I [[have]] my car [[serviced]] every six months.', tr: 'Arabamın bakımını altı ayda bir [[yaptırırım]].' },
          { en: 'They [[are having]] a new kitchen [[installed]] this week.', tr: 'Bu hafta yeni bir mutfak [[taktırıyorlar]].' },
          { en: 'I [[will have]] these documents [[translated]] tomorrow.', tr: 'Bu belgeleri yarın [[çevirteceğim]].' },
          { en: 'She [[has just had]] her passport [[renewed]].', tr: 'Pasaportunu az önce [[yeniletti]].' },
        ],
        not: 'Zamanı sadece [[have / get]] taşır; nesne ortada durur, sondaki fiil her zaman [[V3]] kalır.',
      },
      {
        baslik: 'have yerine get kullanımı ve soru/olumsuz yapılar',
        metin: 'Günlük konuşmada [[have]] yerine [[get]] kullanmak çok yaygındır ve kulağa biraz daha samimi, doğal gelir. Kalıp ve kelime sırası birebir aynı kalır: [[get + nesne + V3]]. Özellikle emir cümlelerinde ("[[Get]] your hair [[cut]]!") ya da bir işi halletme çabasını vurgularken [[get]] daha sık tercih edilir.\n\nSoru ve olumsuz cümle kurarken dikkat etmen gereken önemli bir kural vardır: Bu kalıptaki [[have]] bir yardımcı fiil değil, normal bir ana fiildir. Bu yüzden geniş zamanda [[do / does]], geçmiş zamanda ise [[did]] ile soru ve olumsuz yapılır. "Had you your car washed?" kesinlikle yanlıştır; doğrusu [[Did you have your car washed?]] olur.',
        ornekler: [
          { en: 'Where did you [[get]] your phone [[fixed]]?', tr: 'Telefonunu nerede [[tamir ettirdin]]?' },
          { en: 'I [[didn\'t have]] my coat [[cleaned]] yet.', tr: 'Paltomu henüz [[temizletmedim]].' },
          { en: 'How often do you [[have]] your hair [[dyed]]?', tr: 'Saçını ne sıklıkla [[boyatırsın]]?' },
          { en: 'You need to [[get]] that broken tap [[replaced]].', tr: 'O bozuk musluğu [[değiştirtmen]] gerekiyor.' },
        ],
        not: 'Geçmiş zamanda olumsuz ve soru kurarken [[did / didn\'t]] kullan: [[Did you have it repaired?]]',
      },
      {
        baslik: 'Sık yapılan hatalar: Kelime sırası tuzağı',
        metin: 'Bu konudaki en büyük ve en tehlikeli hata, nesne ile [[V3]] kelimesinin yerini karıştırmaktır. Şu iki cümleye çok dikkatli bak: "I [[had repaired]] my car" (Past Perfect) cümlesi "Arabamı kendim tamir etmiştim" anlamına gelir. Oysa "I [[had my car repaired]]" (Causative) cümlesi "Arabamı başkasına tamir ettirdim" demektir. Nesnenin [[had]] ile [[V3]] arasında durması anlamı tamamen değiştirir.\n\nİkinci yaygın hata, sonda [[V3]] yerine yalın fiil ([[V1]]) kullanmaktır: "I had my phone repair" yanlıştır, doğrusu [[repaired]] olmalıdır. Üçüncü hata ise işi yapanı gereksiz yere yanlış biçimde eklemektir; işi yapan kişiyi belirtmek istersen edilgendeki gibi cümlenin sonuna [[by]] ile ekleyebilirsin.',
        ornekler: [
          { en: 'I [[had my watch fixed]] yesterday.', tr: 'Dün saatimi [[tamir ettirdim]].' },
          { en: 'She [[got her nails done]] before the wedding.', tr: 'Düğünden önce tırnaklarını [[yaptırdı]].' },
          { en: 'We [[had the house designed by]] a local architect.', tr: 'Evi yerel bir mimara [[tasarlattık]].' },
          { en: 'He [[had his glasses mended]] at the shop.', tr: 'Gözlüğünü dükkânda [[tamir ettirdi]].' },
        ],
        not: '[[had + V3 + nesne]] = kendin yapmıştın (Past Perfect). [[had + nesne + V3]] = başkasına yaptırdın (Causative).',
      },
      {
        baslik: 'İnce nokta: İstemeden başa gelen olaylar ve özet',
        metin: '[[have + nesne + V3]] kalıbının günlük İngilizcede çok önemli ikinci bir kullanımı daha vardır: Senin istemeden, başına gelen olumsuz ya da talihsiz olayları anlatmak. Örneğin "I [[had my wallet stolen]] on the bus" dediğinde elbette cüzdanını bilerek çaldırmadın; Türkçedeki "Otobüste cüzdanımı çaldırdım / Cüzdanım çalındı" anlamını verir. Benzer şekilde "He [[had his nose broken]] in the match" (Maçta burnu kırıldı) da çok doğal bir kullanımdır.\n\nÖzetlemek gerekirse: Bir işi başkasına yaptırdığında ya da başına istenmeyen bir şey geldiğinde [[have / get + nesne + V3]] kalıbını kullanırsın. Zamanı sadece baştaki [[have/get]] taşır, nesne mutlaka arada kalır ve soru/olumsuzda [[do/does/did]] kullanılır.',
        ornekler: [
          { en: 'He [[had his bike stolen]] outside the station.', tr: 'İstasyonun dışında bisikletini [[çaldırdı]].' },
          { en: 'We [[had our roof damaged]] in last night\'s storm.', tr: 'Dün geceki fırtınada çatımız [[hasar gördü]].' },
          { en: 'She [[had her bag snatched]] while walking home.', tr: 'Eve yürürken çantasını [[kaptırdı]].' },
          { en: 'I [[had my flight cancelled]] at the last minute.', tr: 'Son dakikada uçuşum [[iptal edildi]].' },
        ],
        not: 'Başa gelen talihsiz olaylarda (çalınmak, kırılmak) [[have + nesne + V3]] Türkçedeki "çaldırdım" ifadesiyle birebir örtüşür.',
      },
    ],
  },
  'it_is_said': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'It is said that kalıbı neden kullanılır?',
        metin: 'Günlük hayatta, haber bültenlerinde ya da akademik yazılarda her zaman kesin kanıtımız olmaz; bazen toplumda dolaşan bir söylentiyi, genel bir inancı ya da uzmanların ortak görüşünü aktarmak isteriz. Türkçede bunun için "Onun çok zengin olduğu söyleniyor", "Fiyatların artacağı tahmin ediliyor" ya da "Bu kalenin çok eski olduğuna inanılıyor" gibi öznesiz edilgen cümleler kurarız.\n\nİngilizcede bu tarafsız, nesnel ve resmi havayı vermek için [[It is said that...]] kalıbını kullanırız. Cümlenin başındaki [[It]] belirli bir nesneyi göstermez; yalnızca cümleyi başlatan boş bir öznedir. Böylece "İnsanlar diyor ki..." demek yerine daha olgun, güvenilir ve B2 seviyesine uygun bir anlatım elde edersin.',
        ornekler: [
          { en: '[[It is said that]] he is very rich.', tr: 'Onun çok zengin olduğu [[söyleniyor]].' },
          { en: '[[It is believed that]] the castle is over 800 years old.', tr: 'Kalenin 800 yaşından büyük olduğuna [[inanılıyor]].' },
          { en: '[[It is reported that]] nobody was injured in the fire.', tr: 'Yangında kimsenin yaralanmadığı [[bildiriliyor]].' },
          { en: '[[It is expected that]] the new metro line will open in May.', tr: 'Yeni metro hattının mayısta açılması [[bekleniyor]].' },
        ],
        not: 'Bu yapı, bilgiyi kimin söylediğini öne çıkarmadan genel kanıyı ya da haberi nesnel biçimde aktarır.',
      },
      {
        baslik: 'Kalıp ve en sık kullanılan aktarma fiilleri',
        metin: 'Bu yapının iskeleti oldukça düzenli ve kolaydır: [[It]] + [[be]] + [[V3 (aktarma fiili)]] + [[that]] + [[tam bir cümle]]. Türkçede "olduğu, yaşadığı, geleceği" gibi yan cümleler fiilimsiyle kurulurken, İngilizcede [[that]] kelimesinden sonra tamamen normal, öznesi ve fiili olan eksiksiz bir cümle yazılır.\n\nBu kalıpta en sık kullanılan fiiller şunlardır: [[say]] (söylenmek -> [[is said]]), [[believe]] (inanılmak -> [[is believed]]), [[think]] (düşünülmek -> [[is thought]]), [[know]] (bilinmek -> [[is known]]), [[report]] (bildirilmek -> [[is reported]]), [[expect]] (beklenmek -> [[is expected]]), [[claim]] (iddia edilmek -> [[is claimed]]) ve [[estimate]] (tahmin edilmek -> [[is estimated]]). Hangi fiili seçeceğin, aktardığın bilginin söylenti mi, inanç mı yoksa resmi haber mi olduğuna bağlıdır.',
        ornekler: [
          { en: '[[It is thought that]] the painting belongs to a private collector.', tr: 'Tablonun özel bir koleksiyoncuya ait olduğu [[düşünülüyor]].' },
          { en: '[[It is known that]] regular sleep improves memory.', tr: 'Düzenli uykunun hafızayı güçlendirdiği [[biliniyor]].' },
          { en: '[[It is claimed that]] the company hid the test results.', tr: 'Şirketin test sonuçlarını gizlediği [[iddia ediliyor]].' },
          { en: '[[It is estimated that]] two million tourists visit the city each year.', tr: 'Şehri her yıl iki milyon turistin ziyaret ettiği [[tahmin ediliyor]].' },
        ],
        not: '[[that]] kelimesinden sonra her zaman kendi öznesi ve fiili olan tam bir cümle gelir.',
      },
      {
        baslik: 'İki tarafta zamanların bağımsız çalışması',
        metin: 'Bu kalıbın en rahat yönlerinden biri, cümlenin iki bölümünün kendi zamanını özgürce taşıyabilmesidir. İlk kısım ([[It is said / It was said / It has been reported]]) söylentinin ya da haberin ne zaman söylendiğini gösterir. İkinci kısım ([[that]] sonrası) ise asıl olayın ne zaman gerçekleştiğini anlatır.\n\nÖrneğin söylenti şu an geçerli ama olay geçmişte olduysa [[It is believed that]] + geçmiş zaman kullanırsın ("Geminin 1912\'de battığına inanılıyor"). Geçmişte böyle düşünülüyordu ama artık öyle değilse ilk tarafı geçmiş yaparsın: [[It was once thought that]] (Bir zamanlar ... düşünülürdü). Gelecekle ilgili bir beklenti varsa [[that]] sonrasında [[will]] kullanabilirsin. Kısacası iki parçayı ayrı ayrı düşünüp doğru zamanı seçmek yeterlidir.',
        ornekler: [
          { en: '[[It is believed that]] the ship [[sank]] during a heavy storm.', tr: 'Geminin şiddetli bir fırtınada [[battığına]] [[inanılıyor]].' },
          { en: '[[It was thought that]] the Earth [[was]] flat.', tr: 'Dünyanın düz [[olduğu]] [[düşünülürdü]].' },
          { en: '[[It has been reported that]] the road [[will reopen]] tonight.', tr: 'Yolun bu gece [[yeniden açılacağı]] [[bildirildi]].' },
          { en: '[[It is expected that]] temperatures [[are going to drop]] soon.', tr: 'Sıcaklıkların yakında [[düşeceği]] [[bekleniyor]].' },
        ],
        not: 'Baştaki [[It is / was / has been + V3]] söylentinin zamanını, [[that]] sonrası ise asıl olayın zamanını gösterir.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Öğrencilerin bu konuda yaptığı ilk hata, baştaki [[be]] fiilini unutup cümleyi etken yazmaktır. "It says that he is rich" cümlesi "Söyleniyor" anlamına gelmez ([[It says]] sadece bir metinde ya da tabelada ne yazdığını anlatırken kullanılır); genel söylenti için mutlaka [[It is said that]] demelisin. İkinci hata ise [[is]] sonrasında fiilin üçüncü halini ([[V3]]) yazmamaktır ("It is know that" yerine [[It is known that]]).\n\nÜçüncü sık hata, [[that]] sonrasında özneyi unutmak ya da cümleyi yarım bırakmaktır: "It is said that is very expensive" yanlıştır, [[that it is very expensive]] olmalıdır. Son olarak, bu yapıyı bir sonraki dersteki [[He is said to]] yapısıyla karıştırmamaya dikkat et: "It is said him to be rich" diye bir kalıp İngilizcede yoktur.',
        ornekler: [
          { en: '[[It is said that]] the cafe is closing.', tr: 'Kafenin kapandığı [[söyleniyor]].' },
          { en: '[[It is known that]] coffee keeps you awake.', tr: 'Kahvenin seni uyanık tuttuğu [[biliniyor]].' },
          { en: '[[It is believed that]] [[he]] left the country.', tr: 'Ülkeden ayrıldığına [[inanılıyor]].' },
          { en: '[[It was reported that]] the match was postponed.', tr: 'Maçın ertelendiği [[bildirildi]].' },
        ],
        not: 'Başı [[It]] ile açtıysan devamı mutlaka [[be + V3 + that + tam cümle]] biçiminde gelmelidir.',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: 'Günlük ve yarı resmi İngilizcede [[It is said that]] kalıbındaki [[that]] kelimesi bazen düşürülebilir ("It is thought he moved to London"). Ancak B2 düzeyindeki yazılarda, kompozisyonlarda ve sınavlarda [[that]] kelimesini yazmak cümleyi çok daha net ve okunaklı kılar. Ayrıca bu yapının etken karşılığı genellikle [[People say that...]] ya da [[They say that...]] biçimindedir; ikisini birbirine çevirebilmek sınavlarda büyük avantaj sağlar.\n\nÖzetle: Genel kanı, söylenti, tahmin ya da haber aktarırken [[It + be + V3 + that + cümle]] kalıbını kullanırsın. [[say, believe, think, know, report, expect, claim]] en temel fiillerdir. İki taraftaki zamanlar birbirinden bağımsız seçilebilir ve [[that]] sonrasında mutlaka eksiksiz bir cümle yer alır.',
        ornekler: [
          { en: '[[People say that]] this village has the cleanest air.', tr: 'İnsanlar bu köyün en temiz havaya sahip olduğunu [[söylüyor]].' },
          { en: '[[It is said that]] this village has the cleanest air.', tr: 'Bu köyün en temiz havaya sahip olduğu [[söyleniyor]].' },
          { en: '[[It is widely believed that]] learning a second language helps the brain.', tr: 'İkinci bir dil öğrenmenin beyne iyi geldiğine [[yaygın olarak inanılıyor]].' },
          { en: '[[It has been claimed that]] the letter is not genuine.', tr: 'Mektubun gerçek olmadığı [[iddia edildi]].' },
        ],
        not: 'Resmi bir etki eklemek için [[widely]] (yaygın olarak) ya da [[generally]] (genellikle) zarflarını [[is]] ile [[V3]] arasına koyabilirsin: [[It is widely believed that...]]',
      },
    ],
  },
  'he_is_said': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Özne başta: He is said to kalıbı neden C1 için kritiktir?',
        metin: '[[It is said that he lived in Paris]] cümlesi doğru ve şıktır, ama çoğu zaman boş bir [[It]] ile başlamak yerine doğrudan hakkında konuştuğumuz kişiyi ya da konuyu cümlenin en başına koymak isteriz. Türkçede de "Onun Paris\'te yaşadığı söyleniyor" diyerek odağı hemen kişiye veririz. İngilizcede asıl özneyi başa çektiğimiz bu yapıya kişisel edilgen aktarım ([[Subject + be + V3 + to-infinitive]]) denir.\n\nGazete haberlerinde, belgesel metinlerinde, akademik makalelerde ve C1 sınavlarının cümle dönüştürme sorularında bu kalıp sürekli karşına çıkar. Kişi ya da nesne başa geldiğinde [[that]] tamamen kalkar ve yerini [[to]] yapısına bırakır. Bu yapıya hâkim olmak yazına gerçek bir ileri düzey akıcılık kazandırır.',
        ornekler: [
          { en: '[[He is said to]] be very generous.', tr: 'Onun çok cömert olduğu [[söyleniyor]].' },
          { en: '[[She is believed to]] have lived in Paris for ten years.', tr: 'Onun on yıl Paris\'te yaşadığına [[inanılıyor]].' },
          { en: '[[The company is expected to]] launch the product in autumn.', tr: 'Şirketin ürünü sonbaharda piyasaya sürmesi [[bekleniyor]].' },
          { en: '[[The thieves are thought to]] have escaped by boat.', tr: 'Hırsızların tekneyle kaçtığı [[düşünülüyor]].' },
        ],
        not: 'Özne başa gelince [[that]] düşer, yerine cümlenin zamanına uygun bir [[to]] mastar yapısı gelir.',
      },
      {
        baslik: 'Dört temel to yapısı: Zamanı mastar belirler',
        metin: 'Bu konunun asıl kalbi, [[to]] kelimesinden sonra fiili hangi biçimde yazacağını bilmektir. Olay söylentiyle aynı zamanda (şimdi ya da genel) gerçekleşiyorsa [[to + V1]] kullanırsın: "He is said [[to know]] five languages." Olay tam şu anda sürüyorsa [[to be + V-ing]] gelir: "They are thought [[to be working]] on a secret deal."\n\nEğer bahsedilen olay söylentiden daha önce, yani geçmişte olup bittiyse [[to have + V3]] (perfect infinitive) kullanırsın: "She is said [[to have won]] three medals." Olay geçmişte bir süre boyunca devam ettiyse [[to have been + V-ing]] seçilir: "He is suspected [[to have been hiding]] in a small town." Bu dört kalıp, aktarılan eylemin zamanını en küçük ayrıntısına kadar netleştirir.',
        ornekler: [
          { en: 'He is known [[to work]] twelve hours a day.', tr: 'Günde on iki saat [[çalıştığı]] biliniyor. (genel)' },
          { en: 'The minister is believed [[to be travelling]] to Rome today.', tr: 'Bakanın bugün Roma\'ya [[seyahat etmekte olduğu]] düşünülüyor. (süren)' },
          { en: 'The manuscript is thought [[to have disappeared]] in 1920.', tr: 'El yazmasının 1920\'de [[kaybolduğu]] düşünülüyor. (geçmiş)' },
          { en: 'The suspect is alleged [[to have been using]] a false name.', tr: 'Şüphelinin sahte bir isim [[kullanmakta olduğu]] iddia ediliyor. (geçmişte süren)' },
        ],
        not: 'Şimdi/genel: [[to + V1]] | Şu an süren: [[to be + V-ing]] | Geçmiş: [[to have + V3]] | Geçmişte süren: [[to have been + V-ing]].',
      },
      {
        baslik: 'It is said that cümlesini çevirmek ve There is said to be',
        metin: 'Sınavlarda sıkça "It is said that..." cümlesini özneyi başa alarak yeniden yazman istenir. Bunu üç net adımda hatasız yaparsın. İlk adımda [[that]] sonrasındaki özneyi cümlenin en başına al. İkinci adımda [[be]] fiilini yeni özneye göre tekil ya da çoğul olarak ayarla ("It [[is]] believed that they..." -> "They [[are]] believed..."). Üçüncü adımda [[that]] kelimesini kaldır ve yan cümledeki fiili yukarıdaki dört [[to]] kalıbından uygun olanına çevir.\n\nEğer [[that]] sonrasında cümle [[there is / there are]] ile başlıyorsa başa [[There]] gelir: "It is said that there is a tunnel" cümlesi [[There is said to be a tunnel]] olur. Çoğul bir isim varsa baştaki fiil de çoğul olur: [[There are believed to be]] over 500 species in this forest.',
        ornekler: [
          { en: 'It is thought that prices are rising. → Prices [[are thought to be rising]].', tr: 'Fiyatların [[yükselmekte olduğu]] düşünülüyor.' },
          { en: 'It is said that she wrote the poem. → She [[is said to have written]] the poem.', tr: 'Şiiri onun [[yazdığı]] söyleniyor.' },
          { en: '[[There is said to be]] a hidden passage under the castle.', tr: 'Kalenin altında gizli bir geçit [[olduğu söyleniyor]].' },
          { en: '[[There are believed to be]] thousands of rare books in that archive.', tr: 'O arşivde binlerce nadir kitap [[olduğuna inanılıyor]].' },
        ],
        not: '[[There is / are said to be]] kalıbında [[is]] mi [[are]] mı olacağını [[to be]] sonrasında gelen ismin tekil/çoğul durumu belirler.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'C1 adaylarının bile zaman baskısıyla yaptığı en yaygın hata, iki kalıbı birbirine karıştırıp kişisel özneyle [[that]] kullanmaktır. "He is said that he lives in Paris" kesinlikle yanlıştır; ya [[It is said that he lives in Paris]] ya da [[He is said to live in Paris]] demelisin. İkinci büyük hata, geçmiş bir olay için [[to + V1]] ya da [[to + V2]] yazmaktır: "He is believed to left" ya da "He is believed to leave in 1998" yanlıştır; doğrusu [[to have left]] olmalıdır.\n\nÜçüncü hata ise özne değiştiğinde fiil uyumunu unutmaktır ("The paintings is said to be priceless" yerine [[The paintings are said to be priceless]]). Dördüncü hata da olumsuz cümlede [[not]] kelimesinin yerini şaşırmaktır: [[not]] her zaman [[to]] kelimesinden önce gelir ([[not to know]], [[not to have arrived]]).',
        ornekler: [
          { en: 'He is said [[to have lived]] in Rome in the 1990s.', tr: '1990\'larda Roma\'da [[yaşadığı]] söyleniyor.' },
          { en: 'The twins [[are]] believed to speak four languages.', tr: 'İkizlerin dört dil konuştuğuna [[inanılıyor]].' },
          { en: 'She is thought [[not to have seen]] the message.', tr: 'Mesajı [[görmediği]] düşünülüyor.' },
          { en: 'He is reported [[to be]] recovering well.', tr: 'İyiye [[gitmekte olduğu]] bildiriliyor.' },
        ],
        not: '[[to]] kelimesinden sonra asla V2 gelmez ve olumsuzluk eki [[not]] daima [[to]] öncesine konur: [[not to be]], [[not to have done]].',
      },
      {
        baslik: 'İnce noktalar (edilgen mastarlar) ve kısa özet',
        metin: 'Aktarılan eylemin kendisi de edilgen olabilir; bu durum özellikle haber dilinde çok yaygındır. Şimdiki ya da gelecek edilgen için [[to be + V3]], geçmişte yapılmış bir edilgen eylem için ise [[to have been + V3]] kullanılır. Örneğin "Vazonun 18. yüzyılda yapıldığı düşünülüyor" demek için [[The vase is thought to have been made in the 18th century]] dersin.\n\nAyrıca baştaki aktarma fiili de geçmiş zamanda olabilir: "He [[was said to be]] a brilliant pianist" (O zamanlar harika bir piyanist olduğu söylenirdi) ile "He [[was said to have left]] earlier" (Ondan da önce ayrıldığı söyleniyordu) arasındaki zaman derinliğine dikkat et. Özetle: Özne başa geldiğinde [[that]] kalkar, [[be]] yeni özneye uyarlanır ve olayın zamanı ile etken/edilgen durumu [[to]] mastar biçimiyle eksiksiz gösterilir.',
        ornekler: [
          { en: 'The meeting is expected [[to be postponed]] until Friday.', tr: 'Toplantının cumaya kadar [[ertelenmesi]] bekleniyor.' },
          { en: 'The ancient coin is believed [[to have been found]] by a farmer.', tr: 'Antik sikkenin bir çiftçi tarafından [[bulunduğuna]] inanılıyor.' },
          { en: 'In the 1960s, the island [[was said to be]] completely unspoiled.', tr: '1960\'larda adanın tamamen el değmemiş [[olduğu söylenirdi]].' },
          { en: 'Several bridges are reported [[to have been damaged]] by the flood.', tr: 'Birkaç köprünün selden [[hasar gördüğü]] bildiriliyor.' },
        ],
        not: 'Aktarılan olayın kendisi edilgense [[to be + V3]] (şimdi/gelecek) veya [[to have been + V3]] (geçmiş) kullanılır.',
      },
    ],
  },
  'say_tell': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Neden iki ayrı fiil var?',
        metin: 'Türkçede birinin sözünü aktarırken kime konuştuğumuzu belirtsek de belirtmesek de aynı fiili kullanırız: "söylemek". "Yorgun olduğunu söyledi" cümlesinde de, "Bana yorgun olduğunu söyledi" cümlesinde de fiil değişmez. Bu yüzden İngilizce öğrenirken [[say]] ve [[tell]] arasındaki ayrım başta biraz yabancı gelebilir.\n\nİngilizcede bu iki fiil cümlenin yapısına göre seçilir. Temel soru çok basittir: Fiilin hemen arkasından sözün yöneltildiği [[kişi]] (dinleyen) geliyor mu? Eğer fiilden hemen sonra bir kişi yazıyorsan [[tell]] kullanırsın. Kişiyi yazmadan doğrudan söylenen söze geçiyorsan [[say]] seçersin. Bu ayrımı baştan doğru kurmak, günlük konuşmalarda en sık yapılan hatalardan birini ortadan kaldırır.',
        ornekler: [
          { en: 'She [[said]] she was busy.', tr: 'Meşgul olduğunu [[söyledi]].' },
          { en: 'She [[told me]] she was busy.', tr: '[[Bana]] meşgul olduğunu [[söyledi]].' },
          { en: 'Kerem [[said]] the shop was closed.', tr: 'Kerem dükkanın kapalı olduğunu [[söyledi]].' },
          { en: 'Kerem [[told his sister]] the shop was closed.', tr: 'Kerem [[kız kardeşine]] dükkanın kapalı olduğunu [[söyledi]].' },
        ],
        not: 'Fiilden hemen sonra kişi varsa [[tell]], doğrudan söz varsa [[say]] seç.',
      },
      {
        baslik: 'say ve tell yapılarının temel kuralı',
        metin: '[[tell]] fiili neredeyse her zaman bir kişi nesnesi ister. Yani [[tell]] yazdıktan hemen sonra [[me]], [[him]], [[her]], [[us]], [[them]] gibi bir zamir ya da [[my mum]], [[Ali]], [[the students]] gibi bir kişi adı gelir. Kişiden sonra ise aktarılan bilgi yer alır. Araya [[to]] koymayız; doğrudan kişiyi yazarız.\n\n[[say]] fiilinde ise durum tam tersidir. Fiilden sonra hemen söylenen söz ya da [[that]] ile başlayan cümle gelir. Her iki fiilin de geçmiş zaman hali düzensizdir: [[say]] fiili [[said]], [[tell]] fiili ise [[told]] olur. İsteğe bağlı olarak cümleden önce [[that]] kelimesi eklenebilir ya da tamamen atılabilir; anlam değişmez.',
        ornekler: [
          { en: 'He [[told us]] that the train was late.', tr: '[[Bize]] trenin geç kaldığını [[söyledi]].' },
          { en: 'He [[said]] that the train was late.', tr: 'Trenin geç kaldığını [[söyledi]].' },
          { en: 'Did you [[tell your parents]] about the trip?', tr: 'Gezi hakkında [[ailene]] haber [[verdin]] mi?' },
          { en: 'She [[said]] nothing during the meeting.', tr: 'Toplantı boyunca hiçbir şey [[söylemedi]].' },
        ],
        not: 'Geçmiş zaman çekimlerini tek parça ezberle: say → [[said]], tell → [[told]].',
      },
      {
        baslik: 'Kalıplaşmış ifadelerle say ve tell',
        metin: 'Ana kural çoğu cümlede işe yarar ama İngilizcede bazı kısa ifadeler kalıp olarak kullanılır. Özellikle [[tell]] fiili bazı kelimelerle o kadar sık eşleşir ki arkasına kişi yazmasan bile doğru kabul edilir. Doğruyu, yalanı, hikayeyi, şakayı ya da saati söylemek gibi kalıplarda [[tell]] seçilir. Bu ifadelerde kişi eklemek istersen yine ekleyebilirsin, ancak zorunlu değildir.\n\nBenzer şekilde selamlaşma, teşekkür etme ve özür dileme gibi kısa tepkilerde ise [[say]] kullanılır. Örneğin "merhaba demek", "özür dilemek" veya "evet demek" için [[say]] fiilini tercih ederiz. Bu kısa kalıpları tek parça halinde öğrenmek cümle kurarken düşünme süreni ciddi ölçüde azaltır.',
        ornekler: [
          { en: 'Please [[tell the truth]].', tr: 'Lütfen [[doğruyu söyle]].' },
          { en: 'My grandfather loves to [[tell stories]].', tr: 'Dedem [[hikaye anlatmayı]] çok sever.' },
          { en: 'Don\'t [[tell a lie]] to your teacher.', tr: 'Öğretmenine [[yalan söyleme]].' },
          { en: 'She [[said goodbye]] and left the room.', tr: '[[Hoşça kal dedi]] ve odadan çıktı.' },
          { en: 'Can you [[tell the time]] in English?', tr: 'İngilizce [[saati söyleyebilir]] misin?' },
        ],
        not: '[[tell the truth]], [[tell a lie]], [[tell a story]], [[tell a joke]] kalıplarında kişi yazmak şart değildir.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Türkçe konuşan öğrencilerin bu konuda yaptığı en yaygın hata, [[say]] fiilinden hemen sonra kişi getirmektir. "Bana söyledi" anlamını verirken "She said me" demek kulağa mantıklı gibi gelse de İngilizcede kesinlikle yanlıştır. Kişiyi fiilin hemen yanına koyuyorsan fiili [[told]] yapmalısın.\n\nİkinci yaygın hata ise [[tell]] fiilinin arkasına [[to]] eklemektir. "He told to me" cümlesindeki [[to]] fazladır ve cümleyi bozar. Üçüncü olarak, [[tell]] fiilini kişisiz kullanıp "She told that she was hungry" demek de yanlıştır. Kişi yoksa [[said]] kullanılmalıdır. Son olarak, "yalan söylemek" veya "doğruyu söylemek" derken [[say]] yerine mutlaka [[tell]] seçilmelidir.',
        ornekler: [
          { en: 'She [[told me]] her name.', tr: '[[Bana]] adını [[söyledi]].' },
          { en: 'He [[told us]] the answer.', tr: '[[Bize]] cevabı [[söyledi]].' },
          { en: 'They [[said]] they were ready.', tr: 'Hazır olduklarını [[söylediler]].' },
          { en: 'He never [[tells lies]].', tr: 'O asla [[yalan söylemez]].' },
        ],
        not: '[[She said me]] ve [[He told to me]] gibi kullanımlar İngilizcede doğru değildir.',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: 'Peki [[say]] fiiliyle kişiyi hiç mi belirtemeyiz? Belirtebiliriz, ama araya mutlaka [[to]] koymamız gerekir: [[say something to someone]] ya da [[say to someone that...]]. Örneğin "She said hello to me" cümlesi tamamen doğrudur. Ayrıca birinin tam sözünü tırnak içinde aktarırken genellikle [[say]] kullanılır.\n\nBir diğer önemli nokta da emir ve talimatlardır. Birine bir işi yapmasını söylediğimizde [[tell + kişi + to + fiil]] yapısını kullanırız. Özetlemek gerekirse: fiilden hemen sonra kişi geliyorsa [[tell]], doğrudan söz geliyorsa [[say]] seç. Kişiyi [[say]] ile yazacaksan önüne [[to]] ekle. Gerçek, yalan, hikaye ve şaka gibi kalıplarda ise her zaman [[tell]] kullan.',
        ornekler: [
          { en: 'She [[said hello to]] all the guests.', tr: 'Tüm misafirlere [[merhaba dedi]].' },
          { en: '"I\'m tired," he [[said]].', tr: '"Yorgunum," [[dedi]].' },
          { en: 'The doctor [[told him to]] rest at home.', tr: 'Doktor [[ona]] evde dinlenmesini [[söyledi]].' },
          { en: 'What did she [[say to you]]?', tr: '[[Sana]] ne [[söyledi]]?' },
        ],
        not: 'Emir ve talimat aktarırken [[tell + kişi + to]] kullanılır; [[say]] bu yapıda kullanılmaz.',
      },
    ],
  },
  'reported_kaydirma': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Dolaylı anlatım nedir ve zaman neden kayar?',
        metin: 'Birinin sözünü tırnak içinde olduğu gibi tekrarlamak yerine kendi cümlemizle aktardığımızda buna [[dolaylı anlatım]] (reported speech) denir. Türkçede arkadaşın "Yorgunum" dediğinde bunu "Yorgun olduğunu söyledi" diye aktarırız; içerideki zamanı geriye çekme zorunluluğumuz yoktur.\n\nİngilizcede ise mantık zamana sıkı sıkıya bağlıdır. Aktarma fiili geçmiş zamandaysa, yani [[said]] ya da [[told]] kullanıyorsan, o söz geçmişte söylenmiştir. İngilizce, aktarılan bilginin de o geçmiş ana ait olduğunu göstermek için içerideki fiili bir adım geriye taşır. Bu kurala [[zaman kaydırma]] (backshift) denir. Konuşma anından uzaklaştıkça fiilin zamanı da bir basamak geçmişe kayar.',
        ornekler: [
          { en: '"I am ready." → She said she [[was]] ready.', tr: '"Hazırım." → Hazır [[olduğunu]] söyledi.' },
          { en: '"I live in Izmir." → He told me he [[lived]] in Izmir.', tr: '"İzmir\'de yaşıyorum." → Bana İzmir\'de [[yaşadığını]] söyledi.' },
          { en: '"We will help." → They said they [[would]] help.', tr: '"Yardım edeceğiz." → Yardım [[edeceklerini]] söylediler.' },
          { en: '"I can swim." → Deniz said he [[could]] swim.', tr: '"Yüzebiliyorum." → Deniz [[yüzebildiğini]] söyledi.' },
        ],
        not: 'Zaman kaydırma, aktaran fiil geçmişteyse ([[said]], [[told]]) devreye girer. Bilgi hâlâ geçerliyse şart değildir: "Can said his office [[is]] near the station." de doğrudur; sınavda ve bu sitedeki sorularda kaydırılmış biçim beklenir.',
      },
      {
        baslik: 'Hangi zaman neye dönüşür?',
        metin: 'Zaman kaydırmayı ezberlemek yerine bir merdiven gibi düşünebilirsin: her zaman bir alt basamağa iner. Geniş zaman ([[am/is/are]], [[work]]) geçmiş zamana ([[was/were]], [[worked]]) döner. Şimdiki zaman ([[am/is/are working]]) geçmişte devam eden zamana ([[was/were working]]) kayar.\n\nEğer cümle zaten geçmiş zamandaysa ([[went]], [[saw]]) veya Present Perfect ([[have finished]]) ise, bir adım daha geriye giderek Past Perfect ([[had + V3]]) olur. Yardımcı kiplerde de düzenli geçişler vardır: [[will]] → [[would]], [[can]] → [[could]], [[may]] → [[might]] ve zorunluluk bildiren [[must]] genellikle [[had to]] biçimine döner. Bu geçişleri tablo halinde tanımak hem okuma hem yazma hızını artırır.',
        ornekler: [
          { en: '"I am cooking." → She said she [[was cooking]].', tr: '"Yemek yapıyorum." → Yemek [[yaptığını]] söyledi.' },
          { en: '"I saw the film." → He said he [[had seen]] the film.', tr: '"Filmi gördüm." → Filmi [[gördüğünü]] söyledi.' },
          { en: '"We have finished." → They told us they [[had finished]].', tr: '"Bitirdik." → Bize [[bitirdiklerini]] söylediler.' },
          { en: '"I must leave early." → She said she [[had to]] leave early.', tr: '"Erken çıkmam gerek." → Erken çıkmak [[zorunda olduğunu]] söyledi.' },
        ],
        not: 'Past Simple ve Present Perfect, dolaylı anlatımda ikisi de [[had + V3]] yapısına kayar.',
      },
      {
        baslik: 'Olumsuz cümleler, zamirler ve zaman zarfları',
        metin: 'Zaman kaydırma kuralı olumsuz cümlelerde de birebir aynı şekilde işler. [[don\'t]] ve [[doesn\'t]] yerine [[didn\'t]], [[isn\'t]] yerine [[wasn\'t]], [[won\'t]] yerine [[wouldn\'t]], [[can\'t]] yerine [[couldn\'t]] gelir. Aktaran fiilden sonra [[that]] kullanmak tamamen isteğe bağlıdır; özellikle konuşma dilinde çoğu zaman düşürülür.\n\nAncak tek değişen şey fiil değildir. Konuşan kişi değiştiği için zamirler de bakış açısına göre güncellenir: [[I]] yerine [[he/she]], [[my]] yerine [[his/her]] gelir. Ayrıca konuşma anı geride kaldıysa zaman ve yer zarfları da değişir: [[today]] → [[that day]], [[tomorrow]] → [[the next day]], [[yesterday]] → [[the day before]], [[here]] → [[there]] olur.',
        ornekler: [
          { en: '"I don\'t like coffee." → He said he [[didn\'t]] like coffee.', tr: '"Kahve sevmem." → Kahve [[sevmediğini]] söyledi.' },
          { en: '"I can\'t come today." → She said she [[couldn\'t]] come [[that day]].', tr: '"Bugün gelemem." → [[O gün]] [[gelemeyeceğini]] söyledi.' },
          { en: '"I will call tomorrow." → Ali said he [[would]] call [[the next day]].', tr: '"Yarın arayacağım." → Ali [[ertesi gün]] [[arayacağını]] söyledi.' },
          { en: '"I lost my keys yesterday." → She told me she [[had lost her]] keys [[the day before]].', tr: '"Dün anahtarlarımı kaybettim." → Bana [[bir önceki gün]] anahtarlarını [[kaybettiğini]] söyledi.' },
        ],
        not: 'Sadece fiili değil, [[zamirleri]] ve [[zaman zarflarını]] da yeni bakış açısına göre güncelle.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Öğrencilerin en sık yaptığı hata, ilk fiili geçmişte kullanıp yan cümledeki [[will]] veya [[can]] kipini değiştirmeyi unutmaktır. Örneğin sınavda "He said he will call" yerine [[would call]] beklenir. Benzer şekilde olumsuz cümlede [[don\'t]] kalıbını olduğu gibi bırakmak çok sık görülür; doğru biçimi [[didn\'t]] olmalıdır.\n\nBir diğer hata, zamiri değiştirmeden aktarmaktır. Ayşe "I am busy" dediğinde "Ayşe said I was busy" dersen kendi meşguliyetinden bahsetmiş olursun; doğru cümle "Ayşe said [[she]] was busy" şeklindedir. Son olarak, Past Perfect zaten en gerideki zamandır; [[had gone]] gibi bir yapıyı daha fazla değiştirmeye çalışmamalısın.',
        ornekler: [
          { en: 'He said he [[would]] help us.', tr: 'Bize yardım [[edeceğini]] söyledi.' },
          { en: 'She told me she [[didn\'t]] know.', tr: 'Bana [[bilmediğini]] söyledi.' },
          { en: 'Mert said [[he]] was hungry.', tr: 'Mert [[kendisinin]] aç olduğunu söyledi.' },
          { en: 'She said she [[couldn\'t]] stay.', tr: '[[Kalamayacağını]] söyledi.' },
        ],
        not: '[[will → would]], [[can → could]] ve [[don\'t → didn\'t]] dönüşümleri en çok unutulan üçlüdür.',
      },
      {
        baslik: 'Zamanın kaymadığı durumlar ve kısa özet',
        metin: 'Her dolaylı anlatımda zaman kaymak zorunda değildir. İlk olarak, aktaran fiil şimdiki zamandaysa ([[says]], [[tells]]) zaman kesinlikle kaymaz: "He says he is tired." İkinci olarak, [[would]], [[could]], [[should]] ve [[might]] kipleri zaten geçmiş biçim gibi davrandığı için daha fazla değişmez.\n\nÜçüncü olarak, aktarılan bilgi genel bir doğruluksa ya da hala geçerliyse zamanı kaydırmamak da mümkündür: kişi hâlâ yorgunsa "He said he is tired" yanlış değildir. Ancak sınavlarda ve bu sitedeki sorularda aktaran fiil geçmişteyse kaydırılmış biçim beklenir. Özetle: [[said/told]] gördüğünde zamanı bir basamak geri al, zamirleri ve zaman zarflarını uyarla, [[that]] kelimesini ise ister kullan ister bırak.',
        ornekler: [
          { en: 'She [[says]] she [[is]] happy with the plan.', tr: 'Plandan memnun [[olduğunu söylüyor]].' },
          { en: 'He said we [[should]] wait a bit longer.', tr: 'Biraz daha [[beklememiz gerektiğini]] söyledi.' },
          { en: 'The teacher said water [[boils]] at 100 degrees.', tr: 'Öğretmen suyun 100 derecede [[kaynadığını]] söyledi.' },
          { en: 'She told me she [[would]] never forget that day.', tr: 'Bana o günü asla [[unutmayacağını]] söyledi.' },
        ],
        not: 'Aktaran fiil [[says]] ise zaman kaymaz; [[would, could, should, might]] olduğu gibi kalır.',
      },
    ],
  },
  'reported_soru': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Soru ve emir aktarmanın mantığı',
        metin: 'Günlük hayatta başkalarının sadece düz cümlelerini değil, sordukları soruları ve verdikleri talimatları da aktarırız. Türkçede "Geliyor musun?" sorusunu "Gelip gelmediğimi sordu" diye, "Kapıyı kapat" emrini ise "Kapıyı kapatmamı söyledi" şeklinde aktarırız. Cümlenin sonunda artık soru işareti kalmaz.\n\nİngilizcede de aktarılan soru artık bir soru cümlesi değil, normal bir [[düz cümledir]]. Bu yüzden en kritik değişim kelime sırasındadır: yardımcı fiil başa geçmez, önce [[özne]], sonra [[fiil]] gelir. Evet-hayır sorularını bağlamak için [[if]] veya [[whether]] kullanılır. Emir ve ricalarda ise tamamen farklı ve daha pratik bir yol izlenir: zaman kaydırma yapmadan [[to + fiil]] kalıbı kullanılır.',
        ornekler: [
          { en: '"Are you coming?" → She asked [[if I was]] coming.', tr: '"Geliyor musun?" → Gelip [[gelmediğimi]] sordu.' },
          { en: '"Where do you live?" → He asked [[where I lived]].', tr: '"Nerede yaşıyorsun?" → Nerede [[yaşadığımı]] sordu.' },
          { en: '"Close the door." → She told me [[to close]] the door.', tr: '"Kapıyı kapat." → Bana kapıyı [[kapatmamı]] söyledi.' },
          { en: '"Please wait here." → He asked us [[to wait]] there.', tr: '"Lütfen burada bekleyin." → Bizden orada [[beklememizi]] rica etti.' },
        ],
        not: 'Aktarılan soru artık düz cümledir: [[özne + fiil]] sırası kurulur ve soru işareti konmaz.',
      },
      {
        baslik: 'Evet-hayır ve soru kelimeli soruları aktarmak',
        metin: 'Aktarılacak soru "evet" ya da "hayır" ile yanıtlanabilen bir soruysa, [[asked]] fiilinden sonra mutlaka [[if]] ya da [[whether]] bağlacını getiririz. Ardından normal cümle sırasıyla özne ve bir adım geri kaymış fiil gelir. Geniş ve geçmiş zaman sorularındaki yardımcı fiiller olan [[do]], [[does]] ve [[did]] tamamen düşer; onların yerine ana fiil geçmiş zaman ya da Past Perfect çekimine girer.\n\nEğer sorunun başında [[where]], [[what]], [[when]], [[why]], [[who]] veya [[how]] gibi bir soru kelimesi varsa [[if]] kullanmayız; o soru kelimesinin kendisi bağlaç görevi görür. Yine yardımcı fiil başa gelmez, doğrudan [[soru kelimesi + özne + fiil]] sırasını izleriz.',
        ornekler: [
          { en: '"Do you speak French?" → She asked me [[if I spoke]] French.', tr: '"Fransızca biliyor musun?" → Bana Fransızca [[bilip bilmediğimi]] sordu.' },
          { en: '"Did they arrive on time?" → He asked [[whether they had arrived]] on time.', tr: '"Zamanında vardılar mı?" → Zamanında [[varıp varmadıklarını]] sordu.' },
          { en: '"Why did she leave early?" → They asked [[why she had left]] early.', tr: '"Neden erken ayrıldı?" → Neden erken [[ayrıldığını]] sordular.' },
          { en: '"How much does it cost?" → I asked [[how much it cost]].', tr: '"Fiyatı ne kadar?" → Fiyatının [[ne kadar olduğunu]] sordum.' },
        ],
        not: 'Soru kelimeli cümlelerde [[do / does / did]] düşer ve [[özne]] her zaman fiilden önce gelir.',
      },
      {
        baslik: 'Emir, rica ve uyarıları aktarmak',
        metin: 'Birinin emrini, ricasını, tavsiyesini ya da uyarısını aktarırken zaman kaydırma tablosuna ihtiyacımız yoktur. Bunun yerine [[fiil + kişi + to + yalın fiil]] kalıbını kurarız. Emir ve kesin talimatlar için genellikle [[told]], nazik ricalar için [[asked]], tavsiyeler için [[advised]], uyarılar için ise [[warned]] kullanılır.\n\nOlumsuz bir emir veya rica aktarırken "Don\'t..." ifadesi tamamen ortadan kalkar ve [[to]] kelimesinin hemen önüne [[not]] getirilir: [[not to + yalın fiil]]. Bu yapıda aktaran fiilden sonra kime hitap edildiğini ([[me]], [[him]], [[us]], [[the students]] gibi) mutlaka belirtmek gerekir; çünkü emir her zaman bir kişiye yöneliktir.',
        ornekler: [
          { en: '"Stay inside." → The guard [[told us to stay]] inside.', tr: '"İçeride kalın." → Görevli bize içeride [[kalmamızı söyledi]].' },
          { en: '"Don\'t forget your passport." → She [[reminded me not to forget]] my passport.', tr: '"Pasaportunu unutma." → Bana pasaportumu [[unutmamamı hatırlattı]].' },
          { en: '"Could you carry this bag?" → He [[asked me to carry]] the bag.', tr: '"Bu çantayı taşır mısın?" → Benden çantayı [[taşımamı rica etti]].' },
          { en: '"Don\'t touch the wet paint." → They [[warned the children not to touch]] the paint.', tr: '"Islak boyaya dokunmayın." → Çocukları boyaya [[dokunmamaları konusunda uyardılar]].' },
        ],
        not: 'Olumsuz emirlerde sıra her zaman [[kişi + not to + yalın fiil]] şeklindedir.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'B2 düzeyindeki öğrencilerin bile en sık düştüğü tuzak, aktarılan soruda soru sırasını korumaktır. "She asked where did I live" veya "He asked what was my name" gibi cümleler yanlıştır; doğrusu [[where I lived]] ve [[what my name was]] olmalıdır. Ayrıca evet-hayır sorularında [[if]] ya da [[whether]] bağlacını unutmak da sık görülür.\n\nEmir cümlelerinde ise iki büyük hata öne çıkar. Birincisi, [[tell]] yerine [[say]] kullanmaktır: "She said me to wait" yanlıştır, doğrusu [[She told me to wait]] olur. İkincisi ise olumsuz emirlerde [[not]] kelimesini yanlış yere koymaktır; [[to not go]] yerine standart İngilizcede [[not to go]] kullanılır.',
        ornekler: [
          { en: 'She asked [[where I worked]].', tr: 'Nerede [[çalıştığımı]] sordu.' },
          { en: 'He asked [[what time the film started]].', tr: 'Filmin saat kaçta [[başladığını]] sordu.' },
          { en: 'The officer [[told him to stop]].', tr: 'Memur ona [[durmasını söyledi]].' },
          { en: 'She told me [[not to worry]]. (She told me to not worry de duyulur ama daha az resmî)', tr: 'Bana [[endişelenmememi]] söyledi.' },
        ],
        not: 'Cümle soru gibi değil, düz cümle gibi dizilir; [[asked]] sonrası yardımcı fiili başa çekme.',
      },
      {
        baslik: 'İnce noktalar ve kısa özet',
        metin: '[[if]] ve [[whether]] çoğu evet-hayır sorusunda birbirinin yerine kullanılabilir. Ancak [[whether]] biraz daha resmidir ve [[or not]] hemen arkasından geliyorsa sadece [[whether]] kullanılır: "She asked whether or not I agreed." Soruları aktarırken [[asked]] dışında [[wanted to know]] ve [[wondered]] da çok sık kullanılır; dikkat edilmesi gereken nokta, bu iki ifadenin arkasına doğrudan kişi alamamasıdır (arkasına kişi koyup "wanted to know me where..." diyemezsin; kişi gerekiyorsa [[asked me]] ya da [[told me]] kullanılır: "She asked me where the station was.").\n\nÖzetle: evet-hayır sorularında [[if/whether]], soru kelimeli sorularda o soru kelimesiyle bağla; [[özne + fiil]] sırasını kur ve zamanı bir adım geri çek. Emir ve ricalarda ise [[told/asked + kişi + (not) to + fiil]] yapısını kullan.',
        ornekler: [
          { en: 'She asked [[whether or not]] we would join them.', tr: 'Onlara katılıp [[katılmayacağımızı]] sordu.' },
          { en: 'He [[wanted to know]] where the station was.', tr: 'İstasyonun nerede olduğunu [[öğrenmek istedi]].' },
          { en: 'I [[wondered]] if the office was still open.', tr: 'Ofisin hala açık olup olmadığını [[merak ettim]].' },
          { en: 'She [[asked who had broken]] the window.', tr: 'Pencereyi kimin [[kırdığını]] sordu.' },
        ],
        not: '[[wondered]] ve [[wanted to know]] arkasına doğrudan kişi nesnesi almaz; kişi gerekiyorsa [[asked me]] de.',
      },
    ],
  },
  'phrasal_temel': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Phrasal verb nedir ve neden bu kadar önemli?',
        metin: 'Türkçede "bakmak", "aramak", "vazgeçmek" ya da "ertelemek" gibi her eylem için ayrı bir fiil vardır. İngilizcede ise günlük dilde uzun, resmi fiiller yerine kısa bir temel fiille [[up]], [[out]], [[off]], [[after]], [[for]] gibi küçük bir kelimenin birleşmesi çok daha yaygındır. Bu birleşik yapılara [[phrasal verb]] denir.\n\nBu yapıların en önemli özelliği, iki kelimenin birleşince çoğu zaman bambaşka bir anlam üretmesidir. Örneğin [[give]] "vermek" demektir ama [[give up]] "bırakmak, vazgeçmek" anlamına gelir. İki kelimeyi ayrı ayrı çevirmeye çalışmak seni yanıltır. Bu yüzden phrasal verb\'leri bölmeden, tek bir kelimeymiş gibi birlikte öğrenmek gerekir.',
        ornekler: [
          { en: 'She [[looks after]] her younger brother after school.', tr: 'Okuldan sonra küçük kardeşine [[bakar]].' },
          { en: 'Never [[give up]] on your goals.', tr: 'Hedeflerinden asla [[vazgeçme]].' },
          { en: 'We need to [[find out]] the truth.', tr: 'Gerçeği [[öğrenmemiz]] gerekiyor.' },
          { en: 'They decided to [[put off]] the meeting until Friday.', tr: 'Toplantıyı cumaya [[ertelemeye]] karar verdiler.' },
        ],
        not: 'Phrasal verb\'leri kelime kelime değil, [[tek bir anlam bloğu]] olarak öğren.',
      },
      {
        baslik: 'En sık kullanılan temel phrasal verb\'ler',
        metin: 'İngilizcede yüzlerce phrasal verb vardır ama günlük konuşmaların ve B1 düzeyindeki sınavların büyük bölümünde hep aynı çekirdek kalıplar döner. [[look after]] birine veya bir şeye göz kulak olmak, ilgilenmek demektir. [[look for]] kayıp ya da aranan bir şeyi aramaktır. [[give up]] bir alışkanlığı bırakmak ya da çabalamaktan vazgeçmek için kullanılır.\n\n[[find out]] araştırarak veya sorarak yeni bir bilgi öğrenmektir. [[put off]] bir işi daha ileri bir tarihe ertelemektir. [[turn down]] bir teklifi ya da daveti reddetmek anlamına gelir. Üç kelimeli [[get on with]] biriyle iyi geçinmek, [[run out of]] ise eldeki bir şeyin tamamen tükenmesi demektir.',
        ornekler: [
          { en: 'I am [[looking for]] my glasses everywhere.', tr: 'Her yerde gözlüğümü [[arıyorum]].' },
          { en: 'She [[turned down]] the job offer in another city.', tr: 'Başka şehirdeki iş teklifini [[reddetti]].' },
          { en: 'Do you [[get on with]] your new neighbours?', tr: 'Yeni komşularınla [[iyi geçiniyor]] musun?' },
          { en: 'We have [[run out of]] milk and bread.', tr: 'Sütümüz ve ekmeğimiz [[tükendi]].' },
          { en: 'He [[found out]] that the flight was cancelled.', tr: 'Uçuşun iptal edildiğini [[öğrendi]].' },
        ],
        not: '[[run out of]] yapısında özne genellikle kişidir: "We ran out of coffee" (Kahvemiz bitti).',
      },
      {
        baslik: 'Aynı fiil, farklı küçük kelime',
        metin: 'Phrasal verb\'leri öğrenirken en verimli yöntemlerden biri, aynı ana fiilin farklı küçük kelimelerle nasıl anlam değiştirdiğini yan yana görmektir. Örneğin [[look]] tek başına "bakmak" demektir; ama [[look for]] "aramak", [[look after]] "bakımını üstlenmek", [[look up]] ise sözlükte ya da listede bir bilgiyi "araştırıp bulmak" olur.\n\nAynı durum [[turn]] fiilinde de görülür. [[turn on]] bir cihazı açmak, [[turn off]] kapatmak, [[turn down]] ise bir teklifi reddetmek (veya sıcaklığı azaltmak) anlamına gelir. Küçük kelimeyi değiştirdiğin anda cümlenin anlamı tamamen değişir; bu yüzden fiilin yanındaki parçacığa özellikle dikkat etmelisin.',
        ornekler: [
          { en: 'Could you [[look after]] my plants while I\'m away?', tr: 'Ben yokken bitkilerime [[bakabilir]] misin?' },
          { en: 'If you don\'t know a word, [[look it up]] in a dictionary.', tr: 'Bir kelimeyi bilmiyorsan sözlükte [[ona bak]].' },
          { en: 'Please [[turn off]] the lights before you leave.', tr: 'Çıkmadan önce ışıkları [[kapat]] lütfen.' },
          { en: 'Why did he [[turn down]] such a great invitation?', tr: 'Böyle harika bir daveti neden [[reddetti]]?' },
        ],
        not: 'Aynı fiil farklı bir ek aldığında yepyeni bir fiile dönüşür: [[look for]] ≠ [[look after]] ≠ [[look up]].',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'İlk büyük hata, [[give up]] ve [[put off]] gibi fiillerin arkasına başka bir eylem eklerken [[to + fiil]] kullanmaktır. Phrasal verb\'lerin sonundaki küçük kelimeler edat gibi davrandığı için arkalarından gelen fiil genellikle [[-ing]] alır: "give up smoking" doğrudur, "give up to smoke" yanlıştır.\n\nİkinci yaygın hata, düzensiz fiillerin geçmiş zamanını yanlış çekmektir. [[give up]] geçmişte [[gave up]], [[find out]] → [[found out]], [[run out of]] → [[ran out of]], [[put off]] ise yine [[put off]] olur. Üçüncü olarak, [[look for]] ile [[find]] karıştırılır: [[look for]] aramaktır, [[find]] ise bulmaktır.',
        ornekler: [
          { en: 'He [[gave up drinking]] sugary soda.', tr: 'Şekerli gazoz [[içmeyi bıraktı]].' },
          { en: 'Stop [[putting off studying]] for the exam.', tr: 'Sınava [[çalışmayı ertelemeyi]] bırak.' },
          { en: 'We [[ran out of]] time yesterday.', tr: 'Dün zamanımız [[tükendi]].' },
          { en: 'She is [[looking for]] a quiet flat.', tr: 'Sakin bir daire [[arıyor]].' },
        ],
        not: 'Phrasal verb\'den sonra gelen ikinci fiil genellikle [[-ing]] alır: [[give up + V-ing]], [[put off + V-ing]].',
      },
      {
        baslik: 'Dilbilgisi kuralları ve kısa özet',
        metin: 'Phrasal verb kullanırken cümledeki tüm zaman ve kişi ekleri sadece baştaki [[ana fiile]] gelir; yanındaki küçük kelime hiçbir zaman değişmez. Örneğin geniş zamanda tekil özneyle "She [[looks]] after" deriz, geçmişte "She [[looked]] after", şimdiki zamanda "She is [[looking]] after" olur.\n\nÜç kelimeli phrasal verb\'lerde ([[get on with]], [[run out of]], [[look forward to]]) son kelimeyi düşürmemeye özellikle dikkat etmelisin; "We ran out sugar" değil, "We ran out [[of]] sugar" demen gerekir. Özetle: phrasal verb\'leri cümle içinde örneklerle öğren, zaman ekini baştaki fiile koy ve arkadan fiil geliyorsa [[-ing]] eklemeyi unutma.',
        ornekler: [
          { en: 'My aunt [[looks after]] three cats.', tr: 'Teyzem üç kediye [[bakıyor]].' },
          { en: 'They [[were looking for]] the train station.', tr: 'Tren istasyonunu [[arıyorlardı]].' },
          { en: 'I [[get on well with]] my colleagues.', tr: 'İş arkadaşlarımla [[iyi geçinirim]].' },
          { en: 'We have [[run out of]] printer paper.', tr: 'Yazıcı kağıdımız [[bitti]].' },
        ],
        not: 'Zaman ve kişi ekleri her zaman [[ilk kelimeye]] eklenir; ikinci ve üçüncü kelimeler sabit kalır.',
      },
    ],
  },
  'phrasal_ayrilabilir': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Nesne neden bazen araya girer?',
        metin: 'Türkçede nesne yüklemden önce yer alır: "Televizyonu kapat" dediğimizde de, "Onu kapat" dediğimizde de nesnenin yeri değişmez. İngilizcede ise geçişli (nesne alan) phrasal verb\'ler iki ana gruba ayrılır: [[ayrılabilenler]] (separable) ve [[ayrılmayanlar]] (inseparable).\n\nAyrılabilen phrasal verb\'ler genellikle bir fiil ile [[off]], [[on]], [[up]], [[down]], [[out]], [[back]] gibi zarf görevindeki bir parçacığın birleşmesinden oluşur. Bu yapılarda nesne iki kelimenin arasına girebilir. Özellikle nesne bir [[zamir]] olduğunda bu sadece bir seçenek değil, katı bir dilbilgisi zorunluluğudur. C1 düzeyinde doğal ve hatasız İngilizce kurmak için bu ayrımı refleks haline getirmek gerekir.',
        ornekler: [
          { en: 'Please [[turn off the TV]]. / Please [[turn the TV off]].', tr: 'Lütfen [[televizyonu kapat]].' },
          { en: 'Please [[turn it off]].', tr: 'Lütfen [[onu kapat]].' },
          { en: 'She [[put off the meeting]]. / She [[put the meeting off]].', tr: '[[Toplantıyı erteledi]].' },
          { en: 'She [[put it off]] until Monday.', tr: '[[Onu]] pazartesiye [[erteledi]].' },
        ],
        not: 'Ayrılabilen yapılarda kısa bir isim iki yerde de durabilir, ama [[zamir]] sadece ortaya girer.',
      },
      {
        baslik: 'Ayrılabilen phrasal verb\'ler ve zamir zorunluluğu',
        metin: '[[turn off]], [[turn on]], [[turn down]], [[put off]], [[give up]], [[pick up]], [[fill in]], [[take off]] ve [[work out]] günlük ve akademik İngilizcede en sık kullanılan ayrılabilen phrasal verb\'ler arasındadır. Bu fiillerin nesnesi bir isimse ("the form", "your coat", "the offer") nesneyi ister parçacığın arkasına, ister fiille parçacığın arasına yazabilirsin; ikisi de tamamen doğrudur.\n\nAncak nesne [[it]], [[them]], [[him]], [[her]], [[us]], [[me]] veya [[you]] gibi bir kişi ya da nesne zamiriyse tek bir doğru konum vardır: [[fiil + zamir + parçacık]]. Zamiri parçacığın sonuna atmak ("Turn off it", "Pick up them") İngilizcede temel bir söz dizimi hatasıdır.',
        ornekler: [
          { en: 'Here is the form. Please [[fill it in]] carefully.', tr: 'Form burada. Lütfen [[onu]] dikkatlice [[doldur]].' },
          { en: 'The offer was too low, so we [[turned it down]].', tr: 'Teklif çok düşüktü, bu yüzden [[onu reddettik]].' },
          { en: 'Your shoes are wet; [[take them off]] by the door.', tr: 'Ayakkabıların ıslak; [[onları]] kapının yanında [[çıkar]].' },
          { en: 'I\'ll [[pick you up]] from the station at six.', tr: 'Seni saat altıda istasyondan [[alacağım]].' },
        ],
        not: '[[fiil + it / them / him / her + parçacık]] kuralı ayrılabilen yapılarda istisnasız uygulanır.',
      },
      {
        baslik: 'Ayrılmayan ve üç kelimeli yapılar',
        metin: 'Her phrasal verb ortadan bölünemez. Fiil ile gerçek bir edatın birleştiği [[look after]], [[look for]], [[deal with]], [[come across]], [[run into]], [[count on]] ve [[get over]] gibi yapılar [[ayrılmazdır]]. Bu fiillerde nesne ister isim ister zamir olsun, her zaman parçacığın hemen arkasında durur; iki kelime arasına hiçbir şey girmez.\n\nBenzer şekilde [[get on with]], [[run out of]], [[put up with]], [[look forward to]] ve [[come up with]] gibi üç kelimeli phrasal verb\'ler de bölünmeden tek parça halinde kullanılır. Bu yüzden yeni bir phrasal verb öğrenirken sadece anlamını değil, sözlükte [[turn sth off]] (ayrılabilir) mu yoksa [[look after sb/sth]] (ayrılmaz) mı yazıldığını kontrol etmek büyük avantaj sağlar.',
        ornekler: [
          { en: 'My parents are away, so I am [[looking after them]] — I mean the dogs.', tr: 'Annemler şehir dışında, bu yüzden köpeklere [[bakıyorum]].' },
          { en: 'That problem is urgent; we must [[deal with it]] today.', tr: 'O sorun acil; bugün [[onunla ilgilenmeliyiz]].' },
          { en: 'I [[came across it]] while tidying the archive.', tr: 'Arşivi toplarken [[ona rastladım]].' },
          { en: 'The noise was awful, and I couldn\'t [[put up with it]].', tr: 'Gürültü berbattı ve [[ona katlanamadım]].' },
        ],
        not: 'Sözlükte [[sth/sb]] ortadaysa ayrılabilir, sondaysa ayrılmaz demektir.',
      },
      {
        baslik: 'Uzun nesneler ve C1 düzeyinde ince noktalar',
        metin: 'Ayrılabilen bir phrasal verb\'de isim nesnesinin iki konumu da dilbilgisi açısından doğrudur; ancak C1 düzeyinde üslup ve akıcılık devreye girer. Nesne çok uzun bir isim tamlamasıysa, onu araya koymak fiil ile parçacığı birbirinden fazla uzaklaştırır ve cümlenin takibini zorlaştırır. Bu durumlarda uzun nesneyi [[parçacığın sonuna]] bırakmak çok daha doğaldır.\n\nBir diğer ince nokta da aynı fiilin farklı anlamlarında ayrılabilirlik durumunun değişmesidir. Örneğin "sözlükte bakmak" anlamındaki [[look up]] ayrılabilirken ("look it up"), "saygı duymak" anlamındaki üç kelimeli [[look up to]] ayrılmaz ("look up to her"). Ayrıca nesne almayan geçişsiz yapılarda ("The plane took off") zaten ayırma söz konusu değildir.',
        ornekler: [
          { en: 'She [[turned down]] the generous scholarship offered by the institute.', tr: 'Enstitünün sunduğu cömert bursu [[reddetti]].' },
          { en: 'They [[called off]] the outdoor ceremony planned for Saturday afternoon.', tr: 'Cumartesi öğleden sonra için planlanan açık hava törenini [[iptal ettiler]].' },
          { en: 'If you forget the date, [[look it up]] in the report.', tr: 'Tarihi unutursan raporda [[ona bak]].' },
          { en: 'Many young architects [[look up to him]].', tr: 'Birçok genç mimar [[ona saygı duyar]].' },
        ],
        not: 'Uzun ve ayrıntılı nesneleri araya sıkıştırma; parçacığın [[arkasına]] yerleştir.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'En yaygın iki hata birbirinin tam tersidir. Birincisi, ayrılabilen fiillerde zamiri sona atmaktır: "Give up it" veya "Put off them" kesinlikle yanlıştır; doğrusu [[give it up]] ve [[put them off]] olur. İkincisi ise ayrılmayan bir fiili zamir gördüğümüz için zorla bölmektir: "Look it after" ya da "Deal it with" yanlıştır; doğrusu [[look after it]] ve [[deal with it]] olmalıdır.\n\nÖzetlemek gerekirse: önce phrasal verb\'ün ayrılabilir mi ayrılmaz mı olduğunu belirle. Ayrılabiliyorsa kısa isim ortada ya da sonda olabilir, [[zamir mutlaka ortadadır]], çok uzun nesne ise sonda daha doğaldır. Ayrılmayan ve üç kelimeli yapılarda ise zamir dahil her nesne en sonda durur.',
        ornekler: [
          { en: 'I can\'t [[work it out]].', tr: '[[Onu çözemiyorum]].' },
          { en: 'She [[gave it up]] last year.', tr: 'Geçen yıl [[onu bıraktı]].' },
          { en: 'Who will [[look after them]]?', tr: '[[Onlara]] kim [[bakacak]]?' },
          { en: 'We have [[run out of it]].', tr: '[[O]] elimizde [[tükendi]].' },
        ],
        not: 'Zamir görünce otomatik ortaya koyma; önce fiilin [[ayrılabilir]] olduğundan emin ol.',
      },
    ],
  },
  'collocation': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Collocation nedir ve neden tek tek çevrilmez?',
        metin: 'Türkçede pek çok farklı isimle aynı fiili rahatça kullanırız: "hata yapmak", "araştırma yapmak", "ödev yapmak", "karar vermek", "dikkat etmek". İngilizce konuşurken Türkçeden birebir çeviri yapmaya çalıştığımızda ortaya dilbilgisi açısından bozuk görünmese de doğal olmayan ifadeler çıkar. Örneğin "do a mistake" ya da "make research" kulağa hemen yanlış gelir.\n\nİngilizcede belirli kelimelerin alışkanlık ve kullanım geleneğiyle bir araya gelmesine [[collocation]] (kalıp kelime öbeği) denir. B2 ve üzeri düzeyde akıcı görünmenin sırrı sadece zor kelimeler bilmek değil, bildiğin kelimeleri doğru eşleriyle kullanmaktır. Kelimeleri tek başına değil, yanındaki fiil ya da sıfatla birlikte öğrenmek çok daha kalıcı sonuç verir.',
        ornekler: [
          { en: 'We need to [[make a decision]] before Friday.', tr: 'Cumadan önce bir [[karar vermemiz]] gerekiyor.' },
          { en: 'The team will [[do research]] on renewable energy.', tr: 'Ekip yenilenebilir enerji üzerine [[araştırma yapacak]].' },
          { en: 'Please [[pay attention]] to the safety instructions.', tr: 'Lütfen güvenlik talimatlarına [[dikkat et]].' },
          { en: 'We were stuck in [[heavy traffic]] for an hour.', tr: 'Bir saat boyunca [[yoğun trafikte]] kaldık.' },
        ],
        not: 'Yeni bir isim öğrenirken "Bu isim İngilizcede hangi [[fiil]] ve [[sıfatla]] kullanılır?" sorusunu sor.',
      },
      {
        baslik: 'make, do, take ve pay ile temel eşleşmeler',
        metin: 'En sık karışan dört fiili genel bir mantıkla gruplayabilirsin. [[make]] çoğunlukla yeni bir şey üretmek, karar vermek, plan kurmak veya sonuç ortaya çıkarmakla ilgilidir: [[make a decision]], [[make a mistake]], [[make progress]], [[make an effort]]. [[do]] ise görev, iş, ödev, çalışma ve genel faaliyetlerde kullanılır: [[do research]], [[do homework]], [[do business]], [[do someone a favour]].\n\n[[take]] sorumluluk üstlenmek, fırsat veya risk almak, hesaba katmak gibi anlamlarda öne çıkar: [[take into account]], [[take responsibility]], [[take a risk]], [[take notes]]. [[pay]] ise sadece para ödemek değildir; dikkat, saygı ve ziyaret gibi ifadelerde kalıp olarak kullanılır: [[pay attention]], [[pay respect]], [[pay a visit]].',
        ornekler: [
          { en: 'She has [[made great progress]] this semester.', tr: 'Bu dönem [[büyük ilerleme kaydetti]].' },
          { en: 'Could you [[do me a favour]] and check this email?', tr: 'Bana bir [[iyilik yapıp]] bu e-postayı kontrol edebilir misin?' },
          { en: 'You must [[take the weather into account]] when planning.', tr: 'Plan yaparken hava durumunu [[hesaba katmalısın]].' },
          { en: 'Students should [[pay close attention]] to the deadline.', tr: 'Öğrenciler son teslim tarihine [[yakından dikkat etmelidir]].' },
        ],
        not: '[[make]] üretme ve kararlarda, [[do]] iş ve çalışmalarda, [[take]] üstlenme ve hesaba katmada öne çıkar.',
      },
      {
        baslik: 'Sıfat-isim eşleşmeleri ve B2 düzeyinde akademik kalıplar',
        metin: 'Collocation yalnızca temel fiillerden ibaret değildir; özellikle B2 düzeyindeki yazılarda, makalelerde ve sınavlarda sıfat-isim eşleşmeleri ile daha güçlü fiil kalıpları büyük fark yaratır. Örneğin Türkçede "yoğun trafik" veya "şiddetli yağmur" deriz; İngilizcede ikisi de [[heavy]] sıfatıyla kurulur: [[heavy traffic]], [[heavy rain]]. "Sert kahve" için [[strong coffee]], "ikna edici argüman" için ise [[a compelling argument]] kullanılır.\n\nFiil tarafında da [[draw criticism]] (eleştiri çekmek/toplamak), [[raise awareness]] (farkındalık artırmak), [[meet a deadline]] (teslim tarihine yetişmek) ve [[reach an agreement]] (anlaşmaya varmak) gibi kalıplar anlatımını hem daha kesin hem daha doğal kılar.',
        ornekler: [
          { en: 'She presented [[a compelling argument]] during the debate.', tr: 'Tartışma sırasında [[ikna edici bir argüman]] sundu.' },
          { en: 'The new policy [[drew widespread criticism]] from parents.', tr: 'Yeni politika velilerden [[geniş çaplı eleştiri topladı]].' },
          { en: 'The campaign aims to [[raise awareness]] about water waste.', tr: 'Kampanya su israfı konusunda [[farkındalık yaratmayı]] amaçlıyor.' },
          { en: 'They worked late to [[meet the deadline]].', tr: '[[Son teslim tarihine yetişmek]] için geç saate kadar çalıştılar.' },
        ],
        not: '[[heavy traffic]], [[a compelling argument]], [[draw criticism]] ve [[raise awareness]] B2 yazılarında çok değerlidir.',
      },
      {
        baslik: 'Sık yapılan hatalar',
        metin: 'Bu konudaki hataların neredeyse tamamı Türkçeden kelime kelime aktarım yapmaktan kaynaklanır. "Hata yapmak" için [[do a mistake]] yerine [[make a mistake]], "araştırma yapmak" için [[make research]] yerine [[do research]], "dikkat etmek" için [[give attention]] yerine [[pay attention]] kullanılmalıdır.\n\nSıfat eşleşmelerinde de benzer hatalar görülür: "big traffic" veya "strong traffic" yerine [[heavy traffic]], "fast shower" yerine [[quick shower]] denir. Ayrıca [[research]] kelimesinin İngilizcede sayılamaz olduğuna dikkat etmelisin; yani "do a research" ya da "do researches" değil, [[do research]] ya da [[do some research]] yazılır.',
        ornekler: [
          { en: 'Everyone [[makes mistakes]] while learning.', tr: 'Öğrenirken herkes [[hata yapar]].' },
          { en: 'She [[did extensive research]] on the topic.', tr: 'Konu üzerine [[kapsamlı araştırma yaptı]].' },
          { en: 'We faced [[heavy traffic]] on the bridge.', tr: 'Köprüde [[yoğun trafikle]] karşılaştık.' },
          { en: 'He didn\'t [[pay attention]] to the warning.', tr: 'Uyarıya [[dikkat etmedi]].' },
        ],
        not: '[[research]] sayılamaz bir isimdir: önüne [[a]] getirme ve çoğul [[-es]] ekleme.',
      },
      {
        baslik: 'İnce noktalar ve öğrenme stratejisi',
        metin: 'Bazı durumlarda aynı isim farklı fiillerle birleşip farklı anlamlar kazanabilir. Örneğin [[take a photo]] fotoğraf çekmek iken, [[make a call]] telefon açmak, [[do the shopping]] ise alışveriş işini halletmektir. Ayrıca [[take into account]] kalıbında nesne araya ya da sona gelebilir: "take the cost into account" veya "take into account the cost".\n\nCollocation\'ları uzun listeler halinde ezberlemek yerine konu başlıklarına göre küçük öbekler kurarak çalışmak çok daha etkilidir. Özetle: İngilizcede kelimeler arkadaş seçer. Okuduğun metinlerde fiil+isim ve sıfat+isim çiftlerinin altını çizip bütün halinde not alırsan, cümlelerin kısa sürede çok daha akıcı hale gelir.',
        ornekler: [
          { en: 'Please [[take all the risks into account]].', tr: 'Lütfen [[tüm riskleri hesaba kat]].' },
          { en: 'I need to [[make a quick phone call]] before the class.', tr: 'Dersten önce [[kısa bir telefon görüşmesi yapmam]] gerek.' },
          { en: 'He [[took full responsibility]] for the delay.', tr: 'Gecikmenin [[tam sorumluluğunu üstlendi]].' },
          { en: 'The documentary [[raised public awareness]] of climate change.', tr: 'Belgesel iklim değişikliği konusunda [[kamuoyunda farkındalık yarattı]].' },
        ],
        not: 'Kelimeleri tek tek değil, [[fiil + isim]] veya [[sıfat + isim]] öbekleri olarak defterine yaz.',
      },
    ],
  },
  'on_ek': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Ön ekler nasıl çalışır?',
        metin: 'Türkçede bir kelimenin anlamını olumsuz yapmak için ek genellikle kelimenin sonuna gelir: "mutlu → mutsuz", "mümkün → imkânsız", "düzenli → düzensiz". İngilizcede ise durum tam tersidir: olumsuz anlam veren küçük parça kelimenin [[başına]] eklenir. Bu eklere [[ön ek]] (prefix) denir.\n\nÖn eklerin en önemli özelliği, kelimenin türünü neredeyse hiç değiştirmemesidir. Yani [[happy]] bir sıfatsa [[unhappy]] de sıfattır; [[agree]] bir fiilse [[disagree]] de fiildir. Sadece anlam tersine döner veya hatalı yapılma anlamı kazanır. İngilizcedeki yedi temel olumsuz ön eki ([[un-]], [[in-]], [[im-]], [[ir-]], [[il-]], [[dis-]], [[mis-]]) tanımak kelime dağarcığını hızla büyütür.',
        ornekler: [
          { en: 'He looked [[unhappy]] with the final score.', tr: 'Son skordan [[mutsuz]] görünüyordu.' },
          { en: 'It is [[impossible]] to finish this work in ten minutes.', tr: 'Bu işi on dakikada bitirmek [[imkansız]].' },
          { en: 'We strongly [[disagree]] with that proposal.', tr: 'O öneriye kesinlikle [[katılmıyoruz]].' },
          { en: 'Sorry, I [[misunderstood]] your question.', tr: 'Üzgünüm, sorunuzu [[yanlış anladım]].' },
        ],
        not: 'Ön ek kelimenin [[anlamını]] değiştirir, ama cümledeki [[türünü]] (sıfat, fiil, isim) değiştirmez.',
      },
      {
        baslik: 'un-, in-, im-, il- ve ir- kuralları',
        metin: 'İngilizcede en yaygın olumsuz ön ek [[un-]] ekidir; çok sayıda sıfatın ve bazı fiillerin başına gelir ([[unfair]], [[unusual]], [[unlock]]). İkinci geniş aile ise [[in-]] ailesidir. [[in-]] ön eki, eklendiği kelimenin başlangıç harfine göre üç özel biçime dönüşerek okumayı ve yazmayı kolaylaştırır.\n\nKelime [[m]] veya [[p]] harfiyle başlıyorsa genellikle [[im-]] seçilir: [[impossible]], [[impatient]], [[immature]]. Kelime [[l]] ile başlıyorsa [[il-]] gelir: [[illegal]], [[illogical]]. Kelime [[r]] ile başlıyorsa [[ir-]] kullanılır: [[irregular]], [[irresponsible]]. Diğer birçok harfin önünde ise [[in-]] olduğu gibi kalır: [[incorrect]], [[incomplete]], [[independent]]. Bu harf ipucu tahmin gücünü ciddi ölçüde artırır.',
        ornekler: [
          { en: 'That decision seemed completely [[unfair]] to us.', tr: 'O karar bize tamamen [[adaletsiz]] göründü.' },
          { en: 'Your answer is [[incorrect]]; please check it again.', tr: 'Cevabın [[yanlış]]; lütfen tekrar kontrol et.' },
          { en: 'Parking in front of the hospital gate is [[illegal]].', tr: 'Hastane kapısının önüne park etmek [[yasadışıdır]].' },
          { en: 'Don\'t be so [[impatient]]; the bus will arrive soon.', tr: 'Bu kadar [[sabırsız]] olma; otobüs birazdan gelir.' },
          { en: 'English has many [[irregular]] verbs.', tr: 'İngilizcede birçok [[düzensiz]] fiil vardır.' },
        ],
        not: 'Başlangıç harfi ipucu: [[m/p → im-]], [[l → il-]], [[r → ir-]], diğer çoğu Latin kökte [[in-]].',
      },
      {
        baslik: 'dis- ve mis- arasındaki anlam farkı',
        metin: 'Öğrenciler bazen [[dis-]] ile [[mis-]] ön eklerini birbirine karıştırır, oysa anlamları oldukça nettir. [[dis-]] bir eylemin ya da durumun [[tersini]] veya yokluğunu anlatır: [[agree]] (katılmak) → [[disagree]] (katılmamak), [[appear]] (görünmek) → [[disappear]] (ortadan kaybolmak), [[honest]] (dürüst) → [[dishonest]] (dürüst olmayan). Hem fiillerde hem de sıfat ve isimlerde sıkça karşımıza çıkar.\n\n[[mis-]] ise bir işin hiç yapılmadığını değil, [[yanlış]] veya [[hatalı]] yapıldığını bildirir. Örneğin [[misunderstand]] "hiç anlamamak" değil "yanlış anlamak", [[misspell]] "yanlış yazmak", [[misplace]] ise bir eşyayı "yanlış yere koyup kaybetmek" demektir.',
        ornekler: [
          { en: 'The sun [[disappeared]] behind the dark clouds.', tr: 'Güneş kara bulutların arkasında [[kayboldu]].' },
          { en: 'It would be [[dishonest]] to hide the real cost.', tr: 'Gerçek maliyeti saklamak [[dürüstlükten uzak]] olur.' },
          { en: 'I often [[misspell]] that long English word.', tr: 'O uzun İngilizce kelimeyi sık sık [[yanlış yazarım]].' },
          { en: 'He [[misplaced]] his keys and searched the whole house.', tr: 'Anahtarlarını [[yanlış yere koydu]] ve bütün evi aradı.' },
        ],
        not: '[[dis-]] "tersi / değil", [[mis-]] ise "yanlış / hatalı" anlamı taşır.',
      },
      {
        baslik: 'İstisnalar, çift harfler ve aldatıcı kelimeler',
        metin: '[[m/p/l/r]] harf kuralı çok yararlıdır ama her kelimede yüzde yüz geçerli değildir. Özellikle günlük dildeki pek çok kelimede bu harflerle başlasa bile [[un-]] ya da [[dis-]] kullanılır: [[unpopular]], [[unpleasant]], [[unlucky]], [[unreliable]], [[disrespectful]], [[disloyal]]. Bu yüzden istisnaları ayrıca tanımak önemlidir.\n\nİkinci kritik nokta [[çift harflerdir]]. Ön ekin son harfiyle kökün ilk harfi aynıysa ikisi de yazılır: [[il]] + [[legal]] = [[illegal]], [[ir]] + [[regular]] = [[irregular]], [[im]] + [[mature]] = [[immature]], [[un]] + [[necessary]] = [[unnecessary]], [[mis]] + [[spell]] = [[misspell]]. Son olarak, [[invaluable]] kelimesine dikkat et: "değersiz" değil, tam tersine "paha biçilemez" demektir.',
        ornekler: [
          { en: 'The new tax proved very [[unpopular]].', tr: 'Yeni vergi hiç [[sevilmedi]].' },
          { en: 'Please avoid [[unnecessary]] expenses this month.', tr: 'Lütfen bu ay [[gereksiz]] harcamalardan kaçın.' },
          { en: 'She was [[dissatisfied]] with the customer service.', tr: 'Müşteri hizmetlerinden [[memnun değildi]].' },
          { en: 'Your advice was [[invaluable]] during the project.', tr: 'Proje boyunca tavsiyelerin [[paha biçilemezdi]].' },
        ],
        not: 'Ön ek ve kök aynı harfle buluşunca iki harf de yazılır: [[unnecessary]], [[misspell]], [[dissatisfied]].',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'En sık yapılan hataların başında bir kelimeye yanlış olumsuz ön ek takmak gelir: "inpossible" yerine [[impossible]], "unlegal" yerine [[illegal]], "uncorrect" yerine [[incorrect]], "inregular" yerine [[irregular]] yazılmalıdır. Bir diğer yaygın hata ise çift harfleri tek harfe düşürmektir ("unecessary", "mispell", "iregular"). Ayrıca "yanlış anlamak" derken "disunderstand" değil [[misunderstand]] kullanılır.\n\nKısaca özetlersek: [[un-]] en geniş ön ektir; [[im-]], [[il-]], [[ir-]] çoğunlukla sırasıyla m/p, l ve r önünde gelir; [[dis-]] ters anlam, [[mis-]] ise hatalı yapma anlamı katar. İstisnaları ([[unpopular]], [[unlucky]], [[unreliable]]) örnek cümlelerle pekiştirdiğinde bu konu tamamen oturur.',
        ornekler: [
          { en: 'That plan is [[impossible]].', tr: 'O plan [[imkansız]].' },
          { en: 'She gave an [[irresponsible]] answer.', tr: '[[Sorumsuz]] bir cevap verdi.' },
          { en: 'Try not to [[misunderstand]] his message.', tr: 'Mesajını [[yanlış anlamamaya]] çalış.' },
          { en: 'That step is [[unnecessary]].', tr: 'O adım [[gereksiz]].' },
        ],
        not: 'Emin olamadığın kelimelerde ön eki tahmin edip sözlükten doğrulamak en hızlı öğrenme yoludur.',
      },
    ],
  },
  'son_ek': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Son ekler cümlede ne işe yarar?',
        metin: 'Türkçede bir kelimenin sonuna ek getirerek onun görevini kolayca değiştiririz: "mutlu" (sıfat) → "mutluluk" (isim), "dikkat" (isim) → "dikkatli" (sıfat). İngilizcede de kelimenin sonuna eklenen parçalara [[son ek]] (suffix) denir. Ön ekler genellikle anlamı tersine çevirirken, son eklerin temel görevi kelimenin [[türünü değiştirmektir]].\n\nB2 düzeyinde okuma parçalarını hızlı çözmek ve boşluk doldurma sorularında doğru kelimeyi seçmek için son ekleri tanımak şarttır. Bir cümlede boşluğun önüne ve arkasına bakarak oraya isim mi, sıfat mı, fiil mi yoksa zarf mı gerektiğini anlarsın; ardından köke uygun son eki getirerek doğru kelimeyi kurarsın.',
        ornekler: [
          { en: 'We need to [[decide]] today. (fiil)', tr: 'Bugün [[karar vermemiz]] gerekiyor.' },
          { en: 'That was a wise [[decision]]. (isim)', tr: 'Bu akıllıca bir [[karardı]].' },
          { en: 'Please be [[careful]] on the icy road. (sıfat)', tr: 'Buzlu yolda lütfen [[dikkatli]] ol.' },
          { en: 'She drove [[carefully]] in the fog. (zarf)', tr: 'Siste [[dikkatli bir şekilde]] araba kullandı.' },
        ],
        not: 'Ön ek anlamı tersine çevirir; [[son ek]] ise kelimenin cümledeki görevini (türünü) değiştirir.',
      },
      {
        baslik: 'İsim ve sıfat yapan temel son ekler',
        metin: 'İngilizcede isim yapan en yaygın son ekler [[-tion / -sion]], [[-ment]], [[-ness]], [[-ity]], [[-ance / -ence]] ve [[-al]] ekleridir. Örneğin [[educate → education]], [[develop → development]], [[kind → kindness]], [[possible → possibility]], [[important → importance]] ve [[arrive → arrival]] hep bu eklerle isimleşir. Genellikle [[a/an/the]] veya bir sıfattan sonra bu isim türleri gelir.\n\nSıfat yapan temel son ekler ise [[-able / -ible]], [[-ive]], [[-ful]], [[-less]], [[-ous]] ve [[-al]] ekleridir. [[comfortable]], [[creative]], [[helpful]], [[careless]], [[dangerous]] ve [[natural]] bir ismi niteleyen ya da [[be]] fiilinden sonra durum bildiren sıfatlardır. [[-ful]] "sahip/dolu", [[-less]] ise "-sız/-siz" anlamı verir.',
        ornekler: [
          { en: 'The [[development]] of the new app took six months.', tr: 'Yeni uygulamanın [[geliştirilmesi]] altı ay sürdü.' },
          { en: 'There is a big [[difference]] between the two drafts.', tr: 'İki taslak arasında büyük bir [[fark]] var.' },
          { en: 'This chair is very [[comfortable]] for long study sessions.', tr: 'Bu sandalye uzun çalışma saatleri için çok [[rahat]].' },
          { en: 'A [[careless]] mistake can delay the whole report.', tr: '[[Dikkatsiz]] bir hata tüm raporu geciktirebilir.' },
        ],
        not: '[[a / an / the]] veya sıfat arkasına [[isim]], isim önüne veya [[be]] arkasına [[sıfat]] gelir.',
      },
      {
        baslik: 'Fiil, zarf son ekleri ve kelime aileleri',
        metin: 'İsim ve sıfatları fiile dönüştüren üç önemli son ek vardır: [[-en]] ([[wide → widen]], [[strength → strengthen]]), [[-ise / -ize]] ([[modern → modernize]], [[organise]]) ve [[-ify]] ([[simple → simplify]], [[clear → clarify]]). Bu ekler "hale getirmek, -leştirmek" anlamı katar. İngiliz İngilizcesinde [[-ise]], Amerikan İngilizcesinde [[-ize]] yaygındır; ikisi de doğrudur, sadece bir metinde tutarlı kalmak gerekir.\n\nZarf yapmak için ise çoğu sıfatın sonuna [[-ly]] eklenir: [[quick → quickly]], [[effective → effectively]]. Tek bir kökten tüm [[kelime ailesini]] öğrenmek en akıllı yöntemdir. Örneğin [[create]] (fiil), [[creation]] (isim), [[creative]] (sıfat), [[creatively]] (zarf) birlikte öğrenildiğinde dört kelime tek seferde kazanılır.',
        ornekler: [
          { en: 'We should [[simplify]] the instructions for new users.', tr: 'Yeni kullanıcılar için talimatları [[basitleştirmeliyiz]].' },
          { en: 'Daily exercise helps [[strengthen]] your muscles.', tr: 'Günlük egzersiz kaslarını [[güçlendirmeye]] yardımcı olur.' },
          { en: 'The team solved the issue [[creatively]].', tr: 'Ekip sorunu [[yaratıcı bir şekilde]] çözdü.' },
          { en: 'They plan to [[modernize]] the old library.', tr: 'Eski kütüphaneyi [[modernleştirmeyi]] planlıyorlar.' },
        ],
        not: 'Bir kelimenin [[fiil - isim - sıfat - zarf]] ailesini tek satırda birlikte çalış.',
      },
      {
        baslik: 'Yazım değişiklikleri ve aldatıcı son ekler',
        metin: 'Son ek eklerken bazı küçük yazım kuralları devreye girer. Ünsüz + [[y]] ile biten kelimelerde ek gelmeden önce [[y]] harfi [[i]] olur: [[happy → happiness]], [[easy → easily]], [[beauty → beautiful]]. Ayrıca [[-ful]] eki her zaman [[tek l]] ile yazılır ([[careful]], [[useful]]), ancak ona [[-ly]] eklendiğinde iki l yan yana gelir ([[carefully]]).\n\nAldatıcı iki noktaya özellikle dikkat etmelisin. Birincisi, [[-ly]] ile biten her kelime zarf değildir: [[friendly]], [[lovely]], [[lonely]], [[silly]] ve [[elderly]] aslında [[sıfattır]]. "He spoke friendly" denmez; "He spoke in a friendly way" denir. İkincisi, [[-al]] eki hem isim ([[arrival]], [[proposal]]) hem sıfat ([[national]], [[cultural]]) yapabilir.',
        ornekler: [
          { en: 'Her [[happiness]] was obvious to everyone.', tr: '[[Mutluluğu]] herkes için açıktı.' },
          { en: 'She checked the numbers [[carefully]].', tr: 'Sayıları [[dikkatlice]] kontrol etti.' },
          { en: 'The staff greeted us in a [[friendly]] way.', tr: 'Personel bizi [[samimi]] bir şekilde karşıladı.' },
          { en: 'The committee approved his [[proposal]].', tr: 'Komite onun [[önerisini]] onayladı.' },
        ],
        not: '[[-ful]] tek l ile ([[careful]]), [[-fully]] iki l ile ([[carefully]]) yazılır; [[friendly]] bir sıfattır.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'En yaygın hata, eylemin nasıl yapıldığını anlatırken zarf yerine sıfat kullanmaktır: "She speaks English fluent" yanlıştır, doğrusu [[fluently]] olur. İkinci yaygın hata, her köke rastgele son ek takıp İngilizcede olmayan kelimeler türetmektir; örneğin "decidement" değil [[decision]], "importancy" değil [[importance]] kullanılır. Üçüncü hata ise [[carefull]] veya [[usefull]] gibi çift l ile yazım hatalarıdır.\n\nÖzetle: önce cümlede boşluğun hangi kelime türünü istediğini bul. İsim için [[-tion, -ment, -ness, -ity, -ance/-ence]], sıfat için [[-able, -ive, -ful, -less, -ous]], fiil için [[-en, -ize, -ify]], zarf için [[-ly]] eklerini hatırla ve yazım değişimlerini kontrol et.',
        ornekler: [
          { en: 'He answered the questions [[calmly]].', tr: 'Soruları [[sakin bir şekilde]] yanıtladı.' },
          { en: 'Everyone recognised the [[importance]] of the rule.', tr: 'Herkes kuralın [[önemini]] fark etti.' },
          { en: 'This guide is very [[useful]].', tr: 'Bu rehber çok [[faydalı]].' },
          { en: 'She made a quick [[decision]].', tr: 'Hızlı bir [[karar]] verdi.' },
        ],
        not: 'Boşluk doldururken önce [[türü]] belirle (isim/sıfat/fiil/zarf), sonra doğru son eki seç.',
      },
    ],
  },
  'cleft_it': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Vurgu cümlesi nedir ve neden kullanılır?',
        metin: 'Türkçede kelime sırası oldukça esnektir. Bir bilgiyi öne çıkarmak ya da yanlış anlaşılan bir ayrıntıyı düzeltmek istediğimizde o öğeyi yüklemin hemen önüne alırız: "Dün beni arayan [[Ali\'ydi]]" ya da "Ali beni [[dün]] aradı." İngilizcede ise cümle sırası (özne + fiil + nesne) çok katıdır; kelimelerin yerini keyfi olarak değiştiremezsin.\n\nBu yüzden İngilizce, tek bir cümleyi iki parçaya bölerek vurgu yapar. Bu yapılara [[cleft sentence]] (bölünmüş vurgu cümlesi) denir. En yaygın türü [[It is / It was ... that / who]] kalıbıdır. Özellikle "Hayır, şu değil, asıl [[bu]]" diyerek bir bilgiyi netleştirirken ya da bir ayrıntıyı dikkat merkezine alırken B2 düzeyinde çok güçlü bir anlatım sağlar.',
        ornekler: [
          { en: '[[It was Ali who]] called you last night.', tr: 'Dün gece seni arayan [[Ali\'ydi]].' },
          { en: '[[It is the final chapter that]] explains the mystery.', tr: 'Gizemi açıklayan [[son bölümdür]].' },
          { en: '[[It was my sister who]] baked this cake, not me.', tr: 'Bu keki yapan ben değildim, [[kız kardeşimdi]].' },
          { en: '[[It was in Ankara that]] they first met.', tr: 'İlk kez tanıştıkları yer [[Ankara\'ydı]].' },
        ],
        not: 'İngilizcede kelime sırasını bozamayacağımız için vurgulanan parçayı [[It is / It was]] içine alırız.',
      },
      {
        baslik: 'It is / It was ... that / who yapısının kuruluşu',
        metin: 'Kalıbın formülü oldukça düzenlidir: [[It + is/was + vurgulanan öğe + who/that + cümlenin geri kalanı]]. Olay geçmişte olduysa [[It was]], şimdiki zamanda veya genel bir durumsa [[It is]] kullanılır. Olumsuz vurgu yapmak istersen [[It isn\'t]] ya da [[It wasn\'t]] diyebilirsin ("Bunu yapan ben değildim").\n\nBağlaç seçiminde kural açıktır: vurgulanan öğe bir kişiyse [[who]] ya da [[that]] kullanabilirsin; [[who]] özellikle kişi özne konumundayken çok doğaldır. Vurgulanan öğe bir nesne, zaman ya da yer ifadesiyse [[that]] kullanılır. Çok önemli bir kural: vurgulanan kısım çoğul olsa bile cümle her zaman tekil [[It is / It was]] ile başlar.',
        ornekler: [
          { en: '[[It was Deniz who]] organised the entire event.', tr: 'Tüm etkinliği düzenleyen [[Deniz\'di]].' },
          { en: '[[It isn\'t the price that]] worries me, it\'s the quality.', tr: 'Beni endişelendiren [[fiyat değil]], kalite.' },
          { en: '[[It was my friends who]] helped me move house.', tr: 'Taşınmama yardım eden [[arkadaşlarımdı]].' },
          { en: '[[It is patience that]] you need right now.', tr: 'Şu an ihtiyacın olan şey [[sabır]].' },
        ],
        not: 'Vurgulanan öğe çoğul olsa bile başlangıç her zaman tekil kalır: [[It was my friends who...]].',
      },
      {
        baslik: 'Aynı cümlede vurguyu farklı öğelere kaydırmak',
        metin: 'Bu yapının gücünü anlamanın en iyi yolu, tek bir düz cümleden farklı vurgular üretmektir. Düz cümlemiz şu olsun: "Selin sent the email yesterday." (Selin e-postayı dün gönderdi.) Bu cümlede üç farklı bilgi vardır: işi yapan kişi ([[Selin]]), nesne ([[the email]]) ve zaman ([[yesterday]]).\n\nKarşındaki kişi "E-postayı Mert mi gönderdi?" diye sorarsa özneyi öne alırsın. "Selin mektubu mu gönderdi?" derse nesneyi öne alırsın. "Selin e-postayı geçen hafta mı gönderdi?" derse zamanı öne alırsın. Cümlenin geri kalanı ise [[who]] ya da [[that]] bağlacından sonra eksik öğe olmadan düzenli biçimde devam eder.',
        ornekler: [
          { en: '[[It was Selin who]] sent the email yesterday.', tr: 'E-postayı dün gönderen [[Selin\'di]].' },
          { en: '[[It was the email that]] Selin sent yesterday.', tr: 'Selin\'in dün gönderdiği şey [[e-postaydı]].' },
          { en: '[[It was yesterday that]] Selin sent the email.', tr: 'Selin e-postayı [[dün]] gönderdi.' },
          { en: '[[It wasn\'t today that]] we signed the contract.', tr: 'Sözleşmeyi imzaladığımız gün [[bugün değildi]].' },
        ],
        not: 'Hangi bilgiyi düzeltiyor ya da öne çıkarıyorsan [[It is / It was]] arkasına tam olarak onu yerleştir.',
      },
      {
        baslik: 'It wasn\'t until ... that ve benzer vurgu kalıpları',
        metin: '[[It]] vurgu cümlesinin B2 ve üzeri metinlerde çok sık karşına çıkan özel bir biçimi vardır: [[It wasn\'t until + zaman/olay + that + cümle]]. Bu yapı Türkçeye "Ancak ... olunca / ... kadar ... olmadı" şeklinde çevrilir ve bir olayın ne kadar geç gerçekleştiğini vurgular.\n\nAyrıca [[It]] yerine doğrudan bir isim öbeğiyle kurulan kardeş vurgu kalıpları da vardır: [[The person who ... is ...]], [[The reason why ... is (that) ...]] ve [[The place where ... is ...]]. Bu yapılar özellikle açıklayıcı paragraflarda ve resmi yazışmalarda düşünceni düzenli biçimde öne çıkarmanı sağlar.',
        ornekler: [
          { en: '[[It wasn\'t until midnight that]] the storm finally stopped.', tr: 'Fırtına [[ancak gece yarısı]] durdu.' },
          { en: '[[It wasn\'t until I read the note that]] I understood the plan.', tr: 'Planı [[ancak notu okuyunca]] anladım.' },
          { en: '[[The reason why]] we left early [[was that]] the road was icy.', tr: 'Erken ayrılmamızın [[nedeni]] yolun buzlu olmasıydı.' },
          { en: '[[The place where]] I feel calmest [[is]] the seaside.', tr: 'Kendimi en huzurlu hissettiğim [[yer]] deniz kenarıdır.' },
        ],
        not: '[[It wasn\'t until ... that]] yapısında ikinci kısım olumlu kurulur; olumsuzluk baştaki [[wasn\'t]] içindedir.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'İlk yaygın hata, vurgulanan kişi veya nesne çoğul olduğunda cümleye "They were" diye başlamaktır. "They were the students who won" yanlıştır; doğrusu [[It was the students who won]] olmalıdır. İkinci hata, zaman ya da yer vurgularken resmi İngilizcede [[that]] yerine [[when]] veya [[where]] kullanmaktır: "It was in 2022 [[that]] we moved" en doğru ve sınavlarda kabul gören biçimdir.\n\nÜçüncü hata ise vurgulanan özneyi zamir olarak ikinci kısımda tekrarlamaktır: "It was Ali who he called" yanlıştır, [[he]] atılmalıdır. Özetle: tekil [[It is / It was]] ile başla, öne çıkacak parçayı ortaya koy, kişide [[who/that]], diğerlerinde [[that]] ile bağla.',
        ornekler: [
          { en: '[[It was my cousins who]] painted the wall.', tr: 'Duvarı boyayan [[kuzenlerimdi]].' },
          { en: '[[It was in June that]] they graduated.', tr: 'Mezun oldukları ay [[Haziran\'dı]].' },
          { en: '[[It was Elif who]] won the prize.', tr: 'Ödülü kazanan [[Elif\'ti]].' },
          { en: '[[It wasn\'t until 2020 that]] the bridge opened.', tr: 'Köprü [[ancak 2020\'de]] açıldı.' },
        ],
        not: 'Zaman ve yer vurgusunda [[It was + zaman/yer + that]] kullan; ikinci tarafta özneyi zamirle tekrarlama.',
      },
    ],
  },
  'cleft_what': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'What ile vurgu cümlesi neden kurulur?',
        metin: 'Türkçede bir düşünceyi ya da ihtiyacı özellikle öne çıkarmak istediğimizde cümleyi sık sık "şey" kelimesiyle ikiye böleriz: "İhtiyacım olan şey uzun bir tatil", "Beni şaşırtan şey onun sakinliğiydi." Bu kurulumda merak önce uyanır, asıl önemli bilgi ise en sona bırakılarak güçlendirilir.\n\nİngilizcede bu yapıya [[wh-cleft]] (ya da pseudo-cleft) denir ve "şey" kelimesini ayrıca yazmadan tek bir kelimeyle kurulur: [[What]]. Buradaki [[What]] soru kelimesi değildir; "olan şey / şeyler" anlamını taşır. C1 düzeyinde özellikle tartışma, sunum ve deneme yazılarında dikkati doğrudan ana fikre çekmek için son derece etkili bir araçtır.',
        ornekler: [
          { en: '[[What I need is]] a long holiday.', tr: '[[İhtiyacım olan şey]] uzun bir tatil.' },
          { en: '[[What surprised everyone was]] his calm reaction.', tr: '[[Herkesi şaşırtan şey]] onun sakin tepkisiydi.' },
          { en: '[[What I really appreciate is]] your honesty.', tr: '[[Gerçekten takdir ettiğim şey]] dürüstlüğün.' },
          { en: '[[What we forgot was]] to lock the back door.', tr: '[[Unuttuğumuz şey]] arka kapıyı kilitlemekti.' },
        ],
        not: 'Buradaki [[What]] soru sormaz; "the thing(s) that" (olan şey) anlamına gelir.',
      },
      {
        baslik: 'What ve All ile temel yapı',
        metin: 'Yapı iki ana bloktan oluşur. İlk blokta [[What + özne + fiil]] (ya da [[What + fiil]]) bulunur ve cümlenin tamamının öznesi gibi davranır. Bu ilk bloğun hemen ardından mutlaka bir [[be]] fiili ([[is]] ya da [[was]]) gelir. Vurgulamak istediğin asıl bilgi ise en sona yerleştirilir. Zaman uyumu önemlidir: ilk bölüm geçmişteyse [[was]], şimdiki zamandaysa [[is]] seçilir.\n\nEğer "tek istediğim", "sadece ihtiyacım olan" gibi sınırlayıcı bir vurgu yapmak istiyorsan [[What]] yerine [[All]] kullanırsın. [[All]] kelimesinden sonra [[that]] eklenebilir ama çoğu zaman düşürülür: "All I want is..." veya "All she asked for was..." şeklinde son derece doğal bir akış elde edilir.',
        ornekler: [
          { en: '[[All I want is]] a quiet weekend at home.', tr: '[[Tek istediğim]] evde sakin bir hafta sonu.' },
          { en: '[[All she said was]] that she needed more time.', tr: '[[Söylediği tek şey]] daha fazla zamana ihtiyacı olduğuydu.' },
          { en: '[[What this report shows is]] a clear drop in costs.', tr: '[[Bu raporun gösterdiği şey]] maliyetlerde net bir düşüş.' },
          { en: '[[All you need is]] a valid passport and a ticket.', tr: '[[İhtiyacın olan tek şey]] geçerli bir pasaport ve bir bilet.' },
        ],
        not: 'İlk blok biter bitmez [[is]] ya da [[was]] koymayı asla unutma; vurgulu bilgi ondan sonra gelir.',
      },
      {
        baslik: 'Bir eylemi vurgulamak: do / did ile kurulum',
        metin: 'Şimdiye kadar bir nesneyi veya bir fikri vurguladık. Peki bir kişinin [[yaptığı işi]] ya da [[yapması gereken eylemi]] öne çıkarmak istersek ne yaparız? Bu durumda ilk bloğa yardımcı bir anlam fiili olarak [[do]], [[did]], [[have done]] ya da [[should do]] eklenir: "What I did was...", "What you should do is...".\n\n[[is]] ya da [[was]] fiilinden sonra vurgulanan eylem hem [[yalın fiil]] (to olmadan) hem de [[to + fiil]] biçiminde yazılabilir; modern İngilizcede yalın fiil çok yaygındır. Devam eden bir eylemi vurgularken ise ilk tarafta [[doing]], ikinci tarafta [[-ing]] biçimi birbirini dengeler.',
        ornekler: [
          { en: '[[What I did was]] call the bank immediately.', tr: '[[Yaptığım şey]] hemen bankayı aramak oldu.' },
          { en: '[[What you should do is]] to check the contract carefully.', tr: '[[Yapman gereken şey]] sözleşmeyi dikkatlice kontrol etmektir.' },
          { en: '[[All they do is]] complain about the weather.', tr: '[[Yaptıkları tek şey]] havadan şikayet etmek.' },
          { en: '[[What she is doing is]] preparing the final budget.', tr: '[[Şu an yaptığı şey]] son bütçeyi hazırlamak.' },
        ],
        not: 'Eylem vurgusunda [[What + özne + do/did + is/was + (to) V1]] kalıbı kullanılır.',
      },
      {
        baslik: 'Tekil-çoğul uyumu ve C1 düzeyinde ince noktalar',
        metin: 'C1 düzeyinde dikkat edilmesi gereken en önemli ince noktalardan biri tekil-çoğul uyumudur. [[What]] ile başlayan blok tek bir bütün sayıldığı için genellikle tekil [[is]] veya [[was]] alır: "What surprised me [[was]] his tone." Ancak [[be]] fiilinden sonra gelen vurgulanan parça çoğul bir isimse [[are]] ya da [[were]] kullanmak da tamamen doğrudur ve özellikle öznedeki [[what]] "şeyler" anlamına geliyorsa çok doğaldır.\n\nİkinci ince nokta, bu yapının tersine çevrilebilmesidir: vurgulu öğeyi başa alıp [[A long holiday is what I need]] diyebilirsin. Üçüncü ve kritik kural ise şudur: standart İngilizcede [[What]] doğrudan bir [[kişiyi]] vurgulamak için kullanılmaz. "What called me was Ali" yanlıştır; bunun yerine [[The person who called me was Ali]] veya [[It was Ali who called me]] tercih edilir.',
        ornekler: [
          { en: '[[What annoyed the passengers were]] the constant delays.', tr: '[[Yolcuları rahatsız eden şey]] sürekli gecikmelerdi.' },
          { en: '[[What I really need are]] a few quiet days off.', tr: '[[Gerçekten ihtiyacım olan şeyler]] birkaç sakin izin günü.' },
          { en: '[[A clear plan is what]] the team lacks right now.', tr: 'Ekibin şu an eksik olduğu şey [[net bir plan]].' },
          { en: '[[The person who]] inspired me most [[was]] my history teacher.', tr: 'Bana en çok ilham veren [[kişi]] tarih öğretmenimdi.' },
        ],
        not: 'Vurgulanan isim çoğulsa [[are/were]] de kullanılır; ama [[kişi]] vurgularken [[What]] yerine [[The person who]] seç.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kısa özet',
        metin: 'İlk yaygın hata, Türkçedeki "şey" kelimesini çevirip [[What thing I need]] veya [[The thing what I need]] demektir. [[What]] zaten "the thing that" anlamını içinde taşır; ya doğrudan [[What I need]] ya da [[The thing that I need]] yazmalısın. İkinci hata, iki blok arasındaki [[is/was]] fiilini düşürmektir ("What I need a holiday" yanlıştır).\n\nÜçüncü hata ise eylem vurgularken ilk kısımda [[do/did]] eklemeyi unutmaktır ("What I was call him" değil, [[What I did was call him]]). Özetle: [[What/All + özne + fiil]] bloğunu kur, hemen arkasına [[is/was]] (çoğul tümleçte [[are/were]]) getir ve asıl vurgulamak istediğin bilgiyi en sona yerleştir.',
        ornekler: [
          { en: '[[What I need is]] a fresh start.', tr: '[[İhtiyacım olan şey]] yeni bir başlangıç.' },
          { en: '[[What she wants is]] more freedom.', tr: '[[İstediği şey]] daha fazla özgürlük.' },
          { en: '[[What he did was]] apologise at once.', tr: '[[Yaptığı şey]] derhal özür dilemek oldu.' },
          { en: '[[The person who helped us was]] Kerem.', tr: 'Bize yardım eden [[kişi]] Kerem\'di.' },
        ],
        not: '[[The thing what]] kullanma: ya sadece [[What]], ya da [[The thing that]] yaz.',
      },
    ],
  },
  'inversion': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Devrik yapı neden kullanılır?',
        metin: 'Türkçede bir cümlede güçlü vurgu yapmak istediğimizde sözcüklerin sırasını rahatça değiştiririz; örneğin "Böyle bir manzarayı hayatımda hiç görmedim" cümlesinde vurguyu yüklemin önüne taşırız. İngilizcede ise sözcük sırası çok daha katıdır ve standart cümle daima [[özne + fiil]] düzeniyle ilerler. Bu katı düzeni bilinçli olarak bozup güçlü bir etki yaratmanın yollarından biri [[devrik cümle]] (inversion) kurmaktır.\n\nOlumsuz ya da sınırlayıcı bir ifadeyi cümlenin en başına çektiğinde, İngilizce bu sıra dışı başlangıcı dengelemek için fiil düzenini tersine çevirir ve [[yardımcı fiil + özne]] sırasına geçer. Ortaya çıkan yapı soru cümlesine benzer ancak bir soru sormaz ve noktayla biter. Özellikle resmi yazılarda, makalelerde, konuşmalarda ve dramatik anlatımlarda metne çarpıcı bir güç katar.',
        ornekler: [
          { en: '[[Never have I]] witnessed such remarkable teamwork.', tr: 'Hayatımda [[hiç]] bu kadar etkileyici bir ekip çalışmasına tanık olmadım.' },
          { en: '[[Rarely do we]] see prices drop so suddenly.', tr: 'Fiyatların bu kadar ani düştüğünü [[nadiren]] görürüz.' },
          { en: '[[Little did she]] know that the plan had already changed.', tr: 'Planın çoktan değiştiğini [[hiç]] bilmiyordu.' },
          { en: '[[Seldom has the city]] experienced such a mild winter.', tr: 'Şehir [[nadiren]] bu kadar ılık bir kış yaşadı.' },
        ],
        not: 'Devrik cümleler günlük sohbetten çok resmi yazılarda, sunumlarda ve güçlü vurgu gereken anlarda tercih edilir.',
      },
      {
        baslik: 'Temel kural ve yardımcı fiil seçimi',
        metin: 'Devrik yapının temel formülü nettir: [[olumsuz/kısıtlayıcı ifade + yardımcı fiil + özne + ana fiil]]. Cümlenin özgün halinde zaten bir yardımcı fiil varsa ([[have]], [[has]], [[had]], [[will]], [[can]], [[should]], [[was]], [[were]] gibi), o yardımcı fiili doğrudan öznenin önüne alırsın. Örneğin [[I have never seen]] ifadesi, [[Never]] başa geldiğinde [[Never have I seen]] biçimine dönüşür.\n\nCümle Geniş Zaman (Present Simple) veya Geçmiş Zaman (Past Simple) ile kurulmuşsa ve ortada görünür bir yardımcı fiil yoksa, tıpkı soru cümlesi kurar gibi [[do]], [[does]] ya da [[did]] eklersin. Bu durumda ana fiil mutlaka yalın (V1) haline döner. Yalnızca ana fiilin [[be]] ([[am/is/are/was/were]]) olduğu durumlarda [[do/did]] kullanılmaz; [[be]] fiilinin kendisi öznenin önüne geçer.',
        ornekler: [
          { en: '[[Never will I]] forget the kindness they showed us.', tr: 'Bize gösterdikleri nezaketi [[asla]] unutmayacağım.' },
          { en: '[[Rarely does he]] complain about long working hours.', tr: 'Uzun çalışma saatlerinden [[nadiren]] şikayet eder.' },
          { en: '[[Never did they]] expect the project to succeed so quickly.', tr: 'Projenin bu kadar çabuk başarılı olmasını [[hiç]] beklemediler.' },
          { en: '[[Seldom was the director]] completely satisfied with a first draft.', tr: 'Yönetmen ilk taslaktan [[nadiren]] tamamen memnun kalırdı.' },
        ],
        not: '[[do]], [[does]] veya [[did]] eklediğinde ana fiil mutlaka yalın (V1) hale döner; fiile yeniden [[-s]] ya da [[-ed]] ekleme.',
      },
      {
        baslik: 'Sık kullanılan devrik kalıplar',
        metin: 'Devrik yapıyı tetikleyen ifadeleri anlam gruplarına ayırarak öğrenmek kalıcı olur. Sıklık ve olumsuzluk bildiren [[Never]], [[Rarely]], [[Seldom]] ve genellikle [[know]], [[realise]], [[suspect]] gibi fiillerle kullanılan [[Little]] en yaygın başlangıçlardır. İki olumlu ya da çarpıcı bilgiyi pekiştirmek için kullanılan [[Not only ... but also]] kalıbında ise devrik yapı ilk cümlecikte yer alır.\n\nKesin yasaklama ve kısıtlama anlatan [[Under no circumstances]], [[On no account]], [[In no way]] ve [[At no time]] ifadeleri resmi metinlerde sık görülür. Bir olayın hemen ardından diğerinin gerçekleştiğini vurgulayan [[No sooner ... than]] ve [[Hardly / Scarcely ... when]] kalıpları da genellikle [[had + özne + V3]] ile devrilir; ikinci parçada ise Past Simple kullanılır.',
        ornekler: [
          { en: '[[Not only did she]] finish on time, [[but she also]] improved the design.', tr: '[[Sadece]] zamanında bitirmekle kalmadı, tasarımı da geliştirdi.' },
          { en: '[[Under no circumstances should you]] share your password with anyone.', tr: '[[Hiçbir koşulda]] şifreni kimseyle paylaşmamalısın.' },
          { en: '[[No sooner had we]] boarded the train [[than]] it started to rain.', tr: 'Trene [[biner binmez]] yağmur başladı.' },
          { en: '[[Hardly had the meeting]] begun [[when]] the fire alarm went off.', tr: 'Toplantı [[henüz başlamıştı ki]] yangın alarmı çaldı.' },
          { en: '[[On no account must]] these documents leave the office.', tr: 'Bu belgeler [[kesinlikle]] ofisten çıkarılmamalıdır.' },
        ],
        not: '[[No sooner]] her zaman [[than]] ile, [[Hardly]] ve [[Scarcely]] ise [[when]] ile eşleşir; bunları birbirine karıştırma.',
      },
      {
        baslik: 'İki parçalı ifadelerde devrikliğin yeri',
        metin: 'C1 düzeyindeki öğrencilerin en çok duraksadığı nokta [[Only after]], [[Only when]], [[Only if]], [[Only by]] ve [[Not until]] gibi ifadelerdir. Bu yapılar tek başına tamamlanmış bir zarf değildir; yanlarına mutlaka bir isim grubu, fiilimsi ya da tam bir yan cümle alırlar. Bu yüzden devrik yapı bu ifadelerin hemen yanına uygulanmaz; ilk bölüm normal sıralı kalır.\n\nDevrik sıralama ancak ilk zaman ya da koşul parçası bittikten sonra, yani [[ana cümlede]] gerçekleşir. Buna karşılık [[Only then]] ve [[Only later]] gibi kendi başına tam bir zaman zarfı oluşturan ifadelerde ek bir yan cümle gerekmediği için yardımcı fiil hemen öznenin önüne gelir. Bu ayrımı görmek uzun cümlelerde doğru yeri yakalamanı sağlar.',
        ornekler: [
          { en: '[[Only after]] reading the contract twice [[did he notice]] the hidden fee.', tr: 'Gizli ücreti [[ancak]] sözleşmeyi iki kez okuduktan sonra [[fark etti]].' },
          { en: '[[Not until]] the storm passed [[were the roads]] reopened.', tr: 'Yollar [[ancak]] fırtına geçtikten sonra [[yeniden açıldı]].' },
          { en: '[[Only when]] you lose your keys [[do you realise]] how valuable they are.', tr: 'Anahtarlarının ne kadar değerli olduğunu [[ancak]] onları kaybettiğinde [[anlarsın]].' },
          { en: '[[Only then did we]] understand the real reason for the delay.', tr: 'Gecikmenin gerçek nedenini [[ancak o zaman]] anladık.' },
        ],
        not: '[[Only when]] veya [[Not until]] sonrası gelen zaman ya da koşul parçası düz kalır; devrik sıralama mutlaka ana cümlede yapılır.',
      },
      {
        baslik: 'Sık yapılan hatalar ve ince noktalar',
        metin: 'İlk yaygın hata, olumsuz ifadeyi başa alıp özne ile yardımcı fiilin yerini değiştirmeyi unutmaktır; [[Never I have met]] yerine [[Never have I met]] demelisin. İkinci büyük hata ise [[çift olumsuzluk]] yapmaktır. [[Under no circumstances]] veya [[At no time]] gibi ifadeler zaten olumsuz anlam taşıdığı için yardımcı fiile tekrar [[not]] eklenmez; cümle olumlu yardımcı fiille kurulur.\n\nBir diğer ince nokta [[Only]] sözcüğünün cümledeki görevidir. Eğer [[Only]] bir zarfı değil de doğrudan cümlenin öznesini niteliyorsa (örneğin [[Only two candidates]] ya da [[Only a few people]]), devrik yapı kesinlikle uygulanmaz ve cümle normal sırayla devam eder. Benzer biçimde [[Not only]] doğrudan iki özneyi bağlıyorsa cümle yine devrilmez.',
        ornekler: [
          { en: '[[Never have I]] met anyone so patient.', tr: 'Bu kadar sabırlı biriyle [[hiç]] tanışmadım.' },
          { en: '[[At no time was]] the data compromised.', tr: 'Veriler [[hiçbir zaman]] tehlikeye girmedi.' },
          { en: '[[Not until]] midnight [[did the guests]] leave.', tr: 'Misafirler [[ancak]] gece yarısı ayrıldı.' },
          { en: '[[Only two candidates]] passed the final interview.', tr: 'Son mülakatı [[yalnızca iki aday]] geçti.' },
        ],
        not: 'Baştaki ifade zaten olumsuz olduğu için yardımcı fiile tekrar [[not]] eklenmez; ayrıca [[Only]] doğrudan özneyi niteliyorsa cümle devrilmez.',
      },
      {
        baslik: 'Kısa özet ve hızlı kontrol',
        metin: 'Devrik cümle kurarken kendine üç kısa soru sorman yeterlidir. Birincisi: Cümlenin en başında olumsuz ya da kısıtlayıcı bir zarf var mı ve bu ifade özneyi değil de tüm eylemi mi niteliyor? İkincisi: Bu ifade tek başına tamamlanmış mı, yoksa [[Not until]] ve [[Only when]] gibi yanına bir parça alarak ana cümleyi mi deviriyor?\n\nÜçüncüsü: Yardımcı fiili öznenin önüne doğru biçimde aldın mı, çift olumsuzluktan kaçındın mı ve [[No sooner ... than]] ile [[Hardly ... when]] eşleşmelerini korudun mu? Bu üç adımı alışkanlık haline getirdiğinde hem akademik yazılarda hem de ileri düzey sınavlarda vurguyu son derece doğal biçimde yönetebilirsin.',
        ornekler: [
          { en: '[[Seldom have we]] faced such a complex decision.', tr: 'Bu kadar karmaşık bir kararla [[nadiren]] karşılaştık.' },
          { en: '[[Only by]] practising daily [[can you]] master these structures.', tr: 'Bu yapılara [[ancak]] her gün pratik yaparak [[hakim olabilirsin]].' },
          { en: '[[Little did they]] realise how much their work mattered.', tr: 'Çalışmalarının ne kadar önemli olduğunu [[hiç]] fark etmemişlerdi.' },
        ],
        not: 'Vurguyu abartmamak için bir metinde art arda çok fazla devrik cümle kurmak yerine en kritik noktayı seç.',
      },
    ],
  },
  'participle': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Participle clause neden gereklidir?',
        metin: 'Türkçede iki eylemi tek bir akıcı cümlede birleştirmek çok doğaldır; fiillere [[-ip]], [[-erek]], [[-ince]] ya da [[-dığı için]] gibi zarf-fiil ekleri getirerek "Raporu bitirip eve gitti" deriz. İngilizcede aynı düşünceyi sürekli [[when]], [[because]], [[after]] gibi bağlaçlar ve tekrar eden öznelerle kurmak metni hantallaştırır. İşte [[participle clause]] (kısaltılmış yan cümle) bu tekrarı ortadan kaldırır.\n\nBu yapıda yan cümledeki bağlaç ve yinelenen özne atılır; fiil ise ortaç (participle) biçimine dönüştürülür. Özellikle C1 düzeyindeki akademik yazılarda, öykülemede, haber metinlerinde ve resmi raporlarda cümlelere yoğunluk, akıcılık ve doğal bir ritim kazandırır. Doğru kullanıldığında hem zaman sırasını hem de neden-sonuç ilişkisini tek bir ekonomik yapıda anlatır.',
        ornekler: [
          { en: '[[Walking]] through the old district, we discovered a tiny bookshop.', tr: 'Eski mahallede [[yürürken]] küçücük bir kitapçı keşfettik.' },
          { en: '[[Having finished]] the presentation, she answered the committee\'s questions.', tr: 'Sunumu [[bitirip]] komitenin sorularını yanıtladı.' },
          { en: '[[Built]] in the nineteenth century, the bridge still carries heavy traffic.', tr: 'On dokuzuncu yüzyılda [[inşa edilen]] köprü hala yoğun trafik taşıyor.' },
          { en: '[[Feeling]] exhausted after the flight, he went straight to bed.', tr: 'Uçuştan sonra çok yorgun [[hissettiği için]] doğrudan yatağa gitti.' },
        ],
        not: 'Participle clause, cümleyi hem kısaltır hem de iki olay arasındaki zaman ya da neden-sonuç bağını akıcı biçimde kurar.',
      },
      {
        baslik: 'Üç temel biçim: V-ing, V3 ve Having + V3',
        metin: 'Kısaltılmış parçanın başındaki fiil biçimi iki kritik bilgi verir: eylemi özne mi yapıyor (etken) yoksa özne eylemden mi etkileniyor (edilgen), ve bu olay ana cümleyle eş zamanlı mı yoksa ondan önce mi gerçekleşti? [[Present participle (V-ing)]] etken anlam taşır; eş zamanlı eylemleri, nedenleri ya da peş peşe hızla gelişen iki hareketi anlatmak için kullanılır.\n\n[[Past participle (V3)]] ise edilgen (pasif) anlam verir; örneğin [[Written in 1920]] ifadesi "1920\'de yazılmış olarak" anlamındadır ve aradaki [[being]] sözcüğü düşer. Bir eylemin ana cümleden belirgin biçimde daha önce tamamlandığını vurgulamak istediğinde [[Perfect participle]] devreye girer: etken için [[Having + V3]], edilgen için [[Having been + V3]] kullanılır. Böylece zaman sıralaması hiç şüphe bırakmaz.',
        ornekler: [
          { en: '[[Realising]] his mistake, he apologised immediately.', tr: 'Hatasını [[fark ederek]] hemen özür diledi.' },
          { en: '[[Surprised]] by the sudden offer, they asked for a day to decide.', tr: 'Ani teklife [[şaşırarak]] karar vermek için bir gün istediler.' },
          { en: '[[Having saved]] enough money, she opened her own studio.', tr: 'Yeterince para [[biriktirdikten sonra]] kendi stüdyosunu açtı.' },
          { en: '[[Having been trained]] as an architect, he notices every structural detail.', tr: 'Mimar olarak [[eğitildiği için]] her yapısal ayrıntıyı fark ediyor.' },
          { en: '[[Opening]] the drawer, I found the missing key right away.', tr: 'Çekmeceyi [[açınca]] kayıp anahtarı hemen buldum.' },
        ],
        not: 'Özne işi yapıyorsa [[V-ing]] veya [[Having + V3]], işten etkileniyorsa [[V3]] veya [[Having been + V3]] seçilir.',
      },
      {
        baslik: 'Hangi yan cümleleri kısaltır?',
        metin: 'Participle clause yalnızca zaman bildiren cümleleri değil, pek çok farklı yan cümle türünü kısaltabilir. [[When]], [[while]] ve [[after]] ile kurulan zaman cümleleri ile [[because]], [[since]] ve [[as]] ile kurulan neden cümleleri en sık kısaltılanlardır. Özellikle durum fiili içeren neden cümlelerinde [[Being + sıfat/isim]] yapısı son derece yaygındır.\n\nBunun yanında edilgen bir [[V3]] parçası cümle başında [[if]] (koşul) anlamı taşıyabilir: [[Stored properly]] "düzgün saklanırsa" demektir. Ana cümlenin sonuna virgülden sonra eklenen [[V-ing]] parçası ise çoğu zaman bir [[sonuç]] bildirir. Ayrıca bir isimden hemen sonra gelen [[V-ing]] veya [[V3]] yapıları, sıfat cümleciklerini (relative clauses) kısaltmak için de sıkça kullanılır.',
        ornekler: [
          { en: '[[Being]] unfamiliar with the neighbourhood, we relied on a map.', tr: 'Mahalleyi [[tanımadığımız için]] haritaya güvendik.' },
          { en: '[[Stored]] in a cool place, these beans stay fresh for months.', tr: 'Serin bir yerde [[saklanırsa]] bu çekirdekler aylarca taze kalır.' },
          { en: 'The train was delayed, [[leaving]] dozens of passengers stranded.', tr: 'Tren gecikti ve onlarca yolcuyu [[mahsur bıraktı]].' },
          { en: 'Anyone [[wishing]] to apply must submit the form by Friday.', tr: 'Başvurmak [[isteyen]] herkes formu cumaya kadar teslim etmelidir.' },
          { en: 'The report [[prepared]] by the committee received wide praise.', tr: 'Komite tarafından [[hazırlanan]] rapor büyük övgü aldı.' },
        ],
        not: 'Sonuç bildiren [[V-ing]] parçası genellikle ana cümlenin sonuna, virgülden sonra yerleştirilir.',
      },
      {
        baslik: 'Altın kural: Öznelerin uyumu ve olumsuzluk',
        metin: 'Participle clause kullanırken yapılan en büyük hata, yan parçanın öznesiyle ana cümlenin öznesinin uyuşmamasıdır. Dilbilgisinde buna [[dangling participle]] (sarkık ortaç) hatası denir. Kısaltılmış parçada özne yazılmadığı için okur bu eylemi virgülden hemen sonra gelen özneye bağlar. Örneğin [[Walking through the park, the trees looked tall]] cümlesi, ağaçların parkta yürüdüğü gibi mantıksız bir anlam doğurur.\n\nBu hatayı önlemek için virgülden sonra mutlaka eylemi gerçekten yapan özneyi getirmelisin. İkinci sık hata ise olumsuz yapı kurarken [[not]] sözcüğünü yanlış yere koymak ya da araya [[don\'t]] eklemektir. Kısaltılmış yan cümlede olumsuzluk her zaman en başa, doğrudan ortacın önüne [[Not]] yazılarak yapılır: [[Not knowing]], [[Not wanting]] veya [[Not having read]].',
        ornekler: [
          { en: '[[Driving]] along the coast, [[we]] saw a pod of dolphins.', tr: 'Sahil boyunca [[araba sürerken]] bir yunus sürüsü gördük.' },
          { en: '[[Having missed]] the last bus, [[I]] decided to walk home.', tr: 'Son otobüsü [[kaçırdığım için]] eve yürümeye karar verdim.' },
          { en: '[[Not wanting]] to disturb anyone, she closed the door gently.', tr: 'Kimseyi rahatsız etmek [[istemediği için]] kapıyı usulca kapattı.' },
          { en: '[[Not having received]] a reply, they sent a polite reminder.', tr: 'Yanıt [[almadıkları için]] nazik bir hatırlatma gönderdiler.' },
        ],
        not: 'Virgülden hemen sonra gelen ilk özneye bak; kısaltılmış parçadaki eylemi gerçekten o özne mi yapıyor?',
      },
      {
        baslik: 'İnce noktalar ve istisnalar',
        metin: 'Zaman ya da koşul ilişkisini daha açık kılmak için bazı bağlaçlar ve edatlar ortacın önünde bırakılabilir: [[Before submitting]], [[After reading]], [[While waiting]], [[On arriving]], [[Once approved]] ve [[If left untreated]] gibi. Bu kullanım anlam belirsizliğini tamamen ortadan kaldırır ve resmi yazılarda çok doğal durur.\n\nPeki iki parçanın öznesi gerçekten farklıysa ne yapılır? İleri düzey resmi İngilizcede kısaltılan parçanın başına kendi öznesi açıkça yazılarak [[bağımsız yapı]] (absolute clause) kurulabilir: [[Weather permitting]] veya [[The meeting having ended]] gibi. Ayrıca [[Generally speaking]], [[Strictly speaking]], [[Considering]] ve [[Judging by]] gibi kalıplaşmış ifadeler genel bir yorum sunduğu için ana cümlenin öznesiyle eşleşmek zorunda değildir.',
        ornekler: [
          { en: '[[Before submitting]] your essay, check the references carefully.', tr: 'Makaleni [[teslim etmeden önce]] kaynakçayı dikkatle kontrol et.' },
          { en: '[[Once approved]], the budget will be released within a week.', tr: '[[Onaylandıktan sonra]] bütçe bir hafta içinde serbest bırakılacak.' },
          { en: '[[Weather permitting]], the ceremony will take place in the garden.', tr: '[[Hava elverirse]] tören bahçede yapılacak.' },
          { en: '[[Generally speaking]], shorter sentences are easier to follow.', tr: '[[Genel olarak konuşmak gerekirse]] daha kısa cümleleri takip etmek daha kolaydır.' },
          { en: '[[Judging by]] his calm expression, the interview went well.', tr: 'Sakin ifadesine [[bakılırsa]] mülakat iyi geçmiş.' },
        ],
        not: '[[Generally speaking]], [[Strictly speaking]] ve [[Considering]] gibi kalıplaşmış ifadeler ana cümlenin öznesiyle eşleşmek zorunda değildir.',
      },
      {
        baslik: 'Kısa özet ve seçim rehberi',
        metin: 'Bir yan cümleyi kısaltmadan önce iki hızlı kontrol yap. Önce çatıya bak: ana cümlenin öznesi bu eylemi kendisi mi yapıyor (etken), yoksa eyleme maruz mu kalıyor (edilgen)? Ardından zaman sırasını belirle: iki eylem eş zamanlı mı ya da neden-sonuç ilişkisi içinde mi, yoksa ilk eylem ana fiilden açıkça önce mi bitti?\n\nEtken ve eş zamanlıysa [[V-ing]], edilgense [[V3]], önce tamamlanmış etkense [[Having + V3]], önce tamamlanmış edilgense [[Having been + V3]] seç. Olumsuzluk için en başa [[Not]] ekle ve son olarak virgülden sonraki öznenin baştaki eylemle birebir uyuştuğunu mutlaka doğrula.',
        ornekler: [
          { en: '[[Hoping]] to catch the early ferry, they left at dawn.', tr: 'Erken feribota yetişmeyi [[umarak]] şafakta yola çıktılar.' },
          { en: '[[Having completed]] the audit, the team presented its findings.', tr: 'Denetimi [[tamamladıktan sonra]] ekip bulgularını sundu.' },
          { en: '[[Designed]] for extreme climates, the tent withstood the gale.', tr: 'Aşırı iklimler için [[tasarlanan]] çadır fırtınaya dayandı.' },
        ],
        not: 'Etken mi edilgen mi, eş zamanlı mı yoksa önce bitmiş mi? Bu iki soruyu yanıtlamak doğru biçimi seçmene yeter.',
      },
    ],
  },
  'subjunctive': {
    guncelleme: '2026-12-16',
    bolumler: [
      {
        baslik: 'Subjunctive nedir ve neden kullanılır?',
        metin: 'Türkçede bir gereklilik, talep ya da güçlü bir öneri bildirirken fiile özel ekler katarak "Zamanında gelmesi şart" veya "Raporu yeniden incelemesini önerdi" deriz. İngilizcede bu anlamı resmi, akademik, hukuki ve kurumsal metinlerde taşıyan özel yapıya [[subjunctive]] (istek ve gereklilik kipi) denir. Yapı ilk bakışta kulağa ya da göze alışılmadık gelebilir çünkü bildiğimiz özne-fiil uyumunu bozar.\n\nSubjunctive kullanıldığında [[that]] bağlacından sonra gelen fiil, resmî kullanımda, özne ne olursa olsun [[yalın halde (V1)]] kalır. Üçüncü tekil şahıslarda ([[he]], [[she]], [[it]]) fiile [[-s]] eklenmez; [[am]], [[is]] veya [[are]] yerine her zaman [[be]] kullanılır. Üstelik ana cümle geçmiş zamanda olsa bile [[that]] sonrası fiil geçmiş zamana çekilmez; hep yalın kalır.',
        ornekler: [
          { en: 'It is essential [[that he be]] present at the hearing.', tr: 'Duruşmada hazır [[bulunması]] şarttır.' },
          { en: 'The committee recommended [[that she apply]] for the grant.', tr: 'Komite onun hibe için [[başvurmasını]] önerdi.' },
          { en: 'It is vital [[that every member follow]] the safety protocol.', tr: 'Her üyenin güvenlik protokolüne [[uyması]] hayati önem taşır.' },
          { en: 'The contract requires [[that the tenant pay]] by the fifth of each month.', tr: 'Sözleşme, kiracının her ayın beşine kadar ödeme [[yapmasını]] gerektirir.' },
        ],
        not: 'Subjunctive bir zaman kipi değildir; bu yüzden ana cümle geçmiş zamanda olsa bile [[that]] sonrası fiil yine yalın kalır.',
      },
      {
        baslik: 'Olumlu, olumsuz ve edilgen biçimler',
        metin: 'Olumlu subjunctive cümlelerde kalıp son derece düzenlidir: [[tetikleyici ifade + that + özne + yalın fiil (V1)]]. Ana fiilin zamanı değişse de yan cümledeki yalın biçim hiç değişmez; örneğin [[She insists that he attend]] cümlesi geçmişe alındığında [[She insisted that he attend]] olur. Bu durum özellikle [[be]] fiilinde belirgin biçimde fark edilir.\n\nOlumsuz biçim kurarken yapılan en yaygın yanlıştan kaçınmak kolaydır: araya kesinlikle [[do]], [[does]] ya da [[did]] girmez. Yalnızca [[not]] sözcüğünü doğrudan yalın fiilin önüne yerleştirirsin: [[that he not leave]] veya [[that she not be late]]. Edilgen (pasif) anlam gerektiğinde ise [[is/are/was]] yerine daima [[be + V3]] yapısı kullanılır: [[that the file be checked]].',
        ornekler: [
          { en: 'The doctor insisted [[that he take]] the medication regularly.', tr: 'Doktor ilacı düzenli [[almasında]] ısrar etti.' },
          { en: 'We requested [[that she not disclose]] the results yet.', tr: 'Sonuçları henüz [[açıklamamasını]] rica ettik.' },
          { en: 'It is crucial [[that the data not be]] altered in any way.', tr: 'Verilerin hiçbir şekilde [[değiştirilmemesi]] kritik önem taşır.' },
          { en: 'The board demanded [[that the policy be revised]] immediately.', tr: 'Yönetim kurulu politikanın derhal [[gözden geçirilmesini]] talep etti.' },
          { en: 'It was imperative [[that everyone remain]] calm during the drill.', tr: 'Tatbikat sırasında herkesin sakin [[kalması]] zorunluydu.' },
        ],
        not: 'Olumsuz subjunctive kurarken [[don\'t]], [[doesn\'t]] ya da [[didn\'t]] kullanılmaz; [[not]] doğrudan yalın fiilin önüne gelir.',
      },
      {
        baslik: 'Subjunctive tetikleyen ifadeler',
        metin: 'Subjunctive her [[that]] cümlesinde kullanılmaz; yalnızca zorunluluk, öneri, talep veya aciliyet bildiren belirli sözcüklerden sonra gelir. En yaygın fiiller [[suggest]], [[recommend]], [[insist]], [[demand]], [[require]], [[propose]], [[request]], [[advise]] ve [[urge]] fiilleridir. Sıfatlarda ise [[It is ... that]] kalıbı içinde [[essential]], [[vital]], [[crucial]], [[important]], [[necessary]], [[imperative]], [[urgent]] ve [[advisable]] öne çıkar.\n\nBu fiil ve sıfatlardan türeyen [[suggestion]], [[recommendation]], [[demand]], [[proposal]] ve [[requirement]] gibi isimlerden sonra da aynı kural işler. Ayrıca İngiliz İngilizcesinde ve biraz daha az resmi metinlerde yalın fiilin önüne [[should]] getirmek de yaygındır ([[that he should attend]]). İki biçim de doğrudur; yalın fiil daha özlü ve Amerikan İngilizcesinde daha baskındır. İngiliz İngilizcesinde çekimli biçim ([[that he attends]]) de görülür; sınavda ve bu sitedeki sorularda yalın fiil (ya da [[should]] + yalın fiil) beklenir. Resmi yazılarda [[that]] genellikle korunur.',
        ornekler: [
          { en: 'The advisor urged [[that the team reconsider]] its timeline.', tr: 'Danışman, ekibin zaman çizelgesini yeniden [[değerlendirmesini]] şiddetle tavsiye etti.' },
          { en: 'It is advisable [[that applicants submit]] their files early.', tr: 'Başvuru sahiplerinin dosyalarını erken [[teslim etmesi]] tavsiye edilir.' },
          { en: 'Her proposal [[that the budget be]] split won broad support.', tr: 'Bütçenin [[bölünmesi]] yönündeki önerisi geniş destek gördü.' },
          { en: 'The manager requested [[that all staff attend]] the briefing.', tr: 'Müdür tüm personelin bilgilendirme toplantısına [[katılmasını]] istedi.' },
          { en: 'It is important [[that he should keep]] a copy of the receipt.', tr: 'Fişin bir kopyasını [[saklaması]] önemlidir.' },
        ],
        not: '[[want]] fiili subjunctive almaz; [[I want that he go]] yanlıştır, doğrusu [[I want him to go]] biçimindedir.',
      },
      {
        baslik: 'İleri yapılar: It\'s high time ve Would rather',
        metin: 'C1 düzeyinde yalnızca yalın fiilli subjunctive değil, geçmiş zaman biçimini kullanarak şimdiki ya da gelecek zamana dair aciliyet, tercih ve varsayım anlatan [[unreal past]] (gerçek dışı geçmiş) yapıları da büyük önem taşır. Bunların başında [[It\'s time]], [[It\'s high time]] ve [[It\'s about time]] gelir. Bu ifadelerden sonra bir özne geldiğinde fiil [[Past Simple (V2)]] olur.\n\nBu kalıp, bir işin zaten çoktan yapılmış olması gerektiğini vurgular; yani geçmiş biçim kullanılmasına karşın anlam şimdiki zamana yöneliktir. Benzer biçimde [[would rather]] veya [[would sooner]] sonrasında farklı bir özne gelirse, şimdiki veya gelecek bir tercih için [[Past Simple]], geçmişe dönük bir pişmanlık için [[Past Perfect]] kullanılır. Resmi varsayım cümlelerinde ise tüm öznelerle [[was]] yerine [[were]] tercih edilir.',
        ornekler: [
          { en: '[[It\'s high time we addressed]] this issue openly.', tr: 'Bu konuyu açıkça [[ele almamızın]] vakti çoktan geldi.' },
          { en: '[[It\'s about time they updated]] the outdated software.', tr: 'Eskimiş yazılımı [[güncellemelerinin]] zamanı geldi de geçiyor.' },
          { en: '[[I\'d rather you didn\'t mention]] this before the announcement.', tr: 'Duyurudan önce bundan [[bahsetmemeni]] tercih ederim.' },
          { en: '[[I\'d rather he had told]] us the truth yesterday.', tr: 'Keşke dün bize gerçeği [[söylemiş olsaydı]].' },
          { en: 'He spoke [[as if he were]] the only expert in the room.', tr: 'Odadaki tek uzman [[kendisiymiş gibi]] konuştu.' },
        ],
        not: '[[It\'s high time]] sonrası özne geliyorsa fiil Past Simple (V2) olur, ancak anlam şimdiki zamana ya da geleceğe yöneliktir.',
      },
      {
        baslik: 'Sık yapılan hatalar ve kalıplaşmış ifadeler',
        metin: 'Öğrencilerin en sık düştüğü tuzaklardan biri [[suggest]] ve [[recommend]] fiillerini [[want]] veya [[ask]] gibi düşünüp [[kişi + to V1]] ile kullanmaktır. [[She suggested him to wait]] kesinlikle yanlıştır; doğrusu [[She suggested that he wait]] veya [[She suggested waiting]] olmalıdır. Aynı biçimde [[It\'s high time]] sonrası özne varken Geniş Zaman kullanmak ([[It\'s high time we go]]) hatalıdır; fiil geçmiş biçimde ([[went]]) olmalıdır.\n\nBir başka hata da olumsuz subjunctive kurarken araya [[doesn\'t]] ya da [[didn\'t]] sokmaktır. Son olarak, C1 düzeyindeki metinlerde sık karşılaşacağın birkaç kalıplaşmış subjunctive deyimini bütün halinde tanımak çok işine yarar: [[Be that as it may]] (Öyle olsa bile), [[Suffice it to say]] (Şu kadarını söylemek yeterli) ve [[Come what may]] (Ne olursa olsun) bunların en bilinenleridir.',
        ornekler: [
          { en: 'She suggested [[that he review]] the draft.', tr: 'Taslağı [[gözden geçirmesini]] önerdi.' },
          { en: '[[It\'s high time you started]] preparing.', tr: 'Hazırlanmaya [[başlamanın]] vakti çoktan geldi.' },
          { en: '[[Be that as it may]], we still have to meet the deadline.', tr: '[[Öyle olsa bile]], teslim tarihine uymak zorundayız.' },
          { en: '[[Suffice it to say]] that the negotiations were not easy.', tr: 'Müzakerelerin kolay geçmediğini [[söylemek yeterli olacaktır]].' },
          { en: '[[Come what may]], we will stand by our decision.', tr: '[[Ne olursa olsun]] kararımızın arkasında duracağız.' },
        ],
        not: '[[suggest]] ve [[recommend]] fiillerinden sonra [[kişi + to V1]] kalıbı kullanılmaz; ya [[that + özne + yalın fiil]] ya da [[V-ing]] tercih edilir.',
      },
      {
        baslik: 'Kısa özet ve hızlı karşılaştırma',
        metin: 'Bu dersteki yapıları iki ana sütun halinde aklında tutabilirsin. İlk sütun olan [[resmi subjunctive]] (gereklilik/öneri kipi), [[essential]], [[recommend]], [[insist]] ve [[demand]] gibi ifadelerden sonra [[that + özne + yalın fiil]] düzeniyle kurulur. Özne [[he/she/it]] olsa bile [[-s]] gelmez, olumsuzluk sadece [[not]] ile yapılır ve edilgen biçim daima [[be + V3]] olur.\n\nİkinci sütun ise biçimi geçmiş, anlamı şimdiki zaman veya varsayım olan ileri yapılardır: [[It\'s high time + özne + V2]], [[would rather + başka özne + V2 / had V3]] ve resmi varsayımlarda [[were]]. Bu iki grubu birbirinden net biçimde ayırdığında akademik ve resmi İngilizcede çok güçlü cümleler kurabilirsin.',
        ornekler: [
          { en: 'It is imperative [[that the witness speak]] honestly.', tr: 'Tanığın dürüstçe [[konuşması]] zorunludur.' },
          { en: 'They demanded [[that the error be corrected]] without delay.', tr: 'Hatanın gecikmeksizin [[düzeltilmesini]] talep ettiler.' },
          { en: '[[It\'s high time we reconsidered]] our strategy.', tr: 'Stratejimizi yeniden [[değerlendirmemizin]] vakti çoktan geldi.' },
          { en: '[[I\'d rather she joined]] us after the briefing.', tr: 'Bilgilendirme toplantısından sonra bize [[katılmasını]] tercih ederim.' },
        ],
        not: 'Resmi metinlerde yalın fiilli subjunctive ilk başta alışılmadık gelse de [[that + özne + V1]] kalıbını ezberlediğinde hatasız kurarsın.',
      },
    ],
  },
  kelime_sirasi: {"guncelleme":"2026-12-22","bolumler":[{"baslik":"Türkçe ve İngilizce cümle sırası neden farklı?","metin":"Türkçede fiil genellikle cümlenin sonunda durur ve ekler sayesinde kelimelerin yerini değiştirebiliriz. İngilizcede ise bu tür ekler yoktur; bu yüzden kimin ne yaptığını [[kelime sırası]] gösterir. İngilizcede düz bir cümlede fiil [[özneden hemen sonra]] gelir.","ornekler":[{"en":"I [[eat]] apples.","tr":"Ben elma [[yerim]]."},{"en":"You [[read]] books.","tr":"Sen kitap [[okursun]]."},{"en":"They [[speak]] English.","tr":"Onlar İngilizce [[konuşur]]."}],"not":"Cümle kurarken Türkçedeki sırayı birebir çevirmek yerine, İngilizcedeki [[özne + fiil]] başlangıcını alışkanlık hâline getir."},{"baslik":"Temel kalıp: Özne + Fiil + Nesne","metin":"İngilizcede olumlu düz cümlelerin çekirdeği üç parçadan oluşur: [[Özne]] (işi yapan), [[Fiil]] (yapılan iş) ve [[Nesne]] (işten etkilenen şey). Aynı mantık [[am / is / are]] cümlelerinde de geçerlidir; fiil yine özneden hemen sonra yer alır.","ornekler":[{"en":"[[I]] [[love]] [[my job]].","tr":"İşimi severim."},{"en":"[[We]] [[have]] [[a house]].","tr":"Bir evimiz var."},{"en":"[[My sister]] [[is]] a doctor.","tr":"Kız kardeşim doktordur."}],"not":"Nesne iki kelimeden oluşabilir ([[a house]], [[my job]]). Bu ikili bölünmeden nesne konumunda birlikte durur."},{"baslik":"Fiil ile nesne arasına başka kelime girmez","metin":"Türkçede \"Ben evde kahve içerim\" ya da \"Her hafta futbol oynarlar\" derken yer ve zamanı fiilin önüne koyarız. İngilizcede ise [[fiil + nesne]] birbirinden ayrılmaz; aralarına yer ya da zaman ifadesi koymayız.","ornekler":[{"en":"I [[drink coffee]] at home.","tr":"Ben evde kahve içerim. (\"I drink at home coffee\" denmez.)"},{"en":"They [[play football]] every week.","tr":"Onlar her hafta futbol oynar. (\"They play every week football\" denmez.)"}],"not":"Önce [[ne yaptığını]] (fiil + nesne) bitir, sonra nerede ve ne zaman yaptığını ekle."},{"baslik":"Yer ve zamanın sırası: Önce yer, sonra zaman","metin":"Cümlede hem yer hem de zaman bilgisi varsa, standart sıra [[Özne + Fiil + Nesne + Yer + Zaman]] biçimindedir. Yani önce [[nerede]], en sonda [[ne zaman]] söylenir.","ornekler":[{"en":"We speak English [[at work]] [[every day]].","tr":"Her gün işte İngilizce konuşuruz."},{"en":"I am [[in Berlin]] [[today]].","tr":"Bugün Berlin'deyim."},{"en":"You study English [[at home]] [[every evening]].","tr":"Her akşam evde İngilizce çalışırsın."}],"not":"Konuşma dilinde zaman ifadesi vurgu için bazen cümlenin başına gelebilir ([[Every morning]], I drink coffee), ama öğrenirken en doğal ve güvenli sıra [[yer + zaman]] şeklinde cümlenin sonudur."},{"baslik":"Özne yerini boş bırakma","metin":"Türkçede \"Elma yerim\" veya \"Evdeyiz\" diyerek özneyi söylemeyebiliriz; çünkü fiildeki ek özneyi belli eder. İngilizcede ise fiilin başında mutlaka bir [[özne]] bulunur; özne yeri boş kalmaz.","ornekler":[{"en":"[[I]] eat apples.","tr":"Elma yerim. (\"Eat apples\" denmez.)"},{"en":"[[We]] are at home.","tr":"Evdeyiz. (\"Are at home\" denmez.)"},{"en":"[[They]] work in Paris.","tr":"Paris'te çalışırlar."}],"not":"Türkçe cümlede gizli bir özne varsa, İngilizcede onu ([[I]], [[you]], [[we]], [[they]]) açıkça yaz."},{"baslik":"Kısa özet","metin":"İngilizcede olumlu bir cümle kurarken şu sırayı izle: [[Özne + Fiil + Nesne + Yer + Zaman]]. Her cümlede bütün parçalar olmak zorunda değildir; ama var olan parçalar bu sırayı korur.","ornekler":[{"en":"I [[eat]] apples.","tr":"Özne + Fiil + Nesne"},{"en":"We [[work]] at home.","tr":"Özne + Fiil + Yer"},{"en":"They [[eat]] pasta at home every evening.","tr":"Özne + Fiil + Nesne + Yer + Zaman"}],"not":"Unutma: [[Özne]] başta durur, [[fiil]] hemen ardından gelir, [[fiil + nesne]] ayrılmaz, [[yer]] zamandan önce gelir."}]},
  this_that: {"guncelleme":"2026-12-22","bolumler":[{"baslik":"Türkçeden farkı: iki mesafe, dört kelime","metin":"Türkçede bir şeyi işaret ederken üç mesafe kullanırız: [[bu]], [[şu]] ve [[o]]. İngilizcede ise yalnız iki mesafe vardır: sana [[yakın]] olanlar ve senden [[uzak]] olanlar. Bu yüzden Türkçedeki 'şu' ve 'o' İngilizcede aynı kelimeyle söylenir. İkinci büyük fark sayıdadır: Türkçede çoğul için '-lar' eki ekleriz, İngilizcede ise kelimenin kendisi değişir.","ornekler":[{"en":"[[This]] is my notebook here.","tr":"Buradaki bu benim defterim. (yakın, tekil)"},{"en":"[[That]] is her car over there.","tr":"Oradaki şu / o araba onun arabası. (uzak, tekil)"},{"en":"[[Those]] are his books over there.","tr":"Oradaki şunlar / onlar onun kitapları. (uzak, çoğul)"}],"not":"Çeviri yaparken 'bu / bunlar' yakın ([[this / these]]), 'şu / şunlar' ve 'o / onlar' uzak ([[that / those]]) anlamına gelir."},{"baslik":"Yakın nesneler: this ve these","metin":"Elinde tuttuğun, masanda duran ya da yanında olan nesneler için [[this]] ve [[these]] kullanılır. Nesne tekilse [[this]] seçilir ve [[is]] ile bağlanır. Birden fazla nesne varsa [[these]] seçilir ve [[are]] ile bağlanır.","ornekler":[{"en":"[[This is]] my phone here in my hand.","tr":"Elimdeki bu benim telefonum."},{"en":"[[These are]] my keys here.","tr":"Buradaki bunlar benim anahtarlarım."},{"en":"[[These]] apples here [[are]] very sweet.","tr":"Buradaki bu elmalar çok tatlı."}],"not":"Telaffuzda küçük bir fark vardır: [[this]] kısa bir 'i' sesiyle ve 's' ile biter; [[these]] ise daha uzun bir 'i' sesiyle ve 'z' sesiyle biter."},{"baslik":"Uzak nesneler: that ve those","metin":"Senden uzakta duran, parmağınla gösterdiğin nesneler veya kişiler için [[that]] ve [[those]] kullanılır. Tekil nesne için [[that]] + [[is]], çoğul nesneler için [[those]] + [[are]] gelir. Cümlede [[over there]] (orada) ifadesi uzaklığı açıkça belli eder.","ornekler":[{"en":"[[That is]] my coat over there.","tr":"Oradaki şu benim paltom."},{"en":"[[That's]] a big dog over there.","tr":"Oradaki büyük bir köpek."},{"en":"[[Those are]] her bags over there.","tr":"Oradaki şunlar onun çantaları."}],"not":"Günlük konuşmada ve yazıda [[that is]] yerine sıkça [[that's]] kısaltması kullanılır. Diğer üç biçim ('this is', 'these are', 'those are') yazıda kısaltılmaz."},{"baslik":"Tek başına mı, isimle mi?","metin":"Bu dört kelime cümlede iki biçimde kullanılır. İlkinde tek başına özne olur ve hemen ardından [[is]] ya da [[are]] gelir. İkincisinde bir ismin hemen önüne yerleşir ve o ismi işaret eder. İsimle kullanıldığında [[this / that]] tekil isimle, [[these / those]] çoğul isimle eşleşir; araya [[a / an]] ya da [[my / your]] konmaz.","ornekler":[{"en":"[[This]] is a good book.","tr":"Bu iyi bir kitap. (tek başına)"},{"en":"[[This book]] is good.","tr":"Bu kitap iyi. (isimle)"},{"en":"[[Those]] are new chairs.","tr":"Şunlar yeni sandalyeler. (tek başına)"},{"en":"[[Those chairs]] are new.","tr":"Şu sandalyeler yeni. (isimle)"}],"not":"İsimden önce 'this a book' ya da 'this my book' denmez; ya [[this book]] ya da [[this is my book]] biçimi seçilir."},{"baslik":"Olumsuz cümleler, sorular ve kısa cevaplar","metin":"Olumsuz cümle kurarken tekilde [[isn't]] (veya [[is not]]), çoğulda [[aren't]] (veya [[are not]]) kullanılır. Soru sorarken [[Is]] ya da [[Are]] cümlenin başına geçer. Kısa cevap verirken 'this / that' yerine [[it]], 'these / those' yerine [[they]] kullanmak en doğal yoldur.","ornekler":[{"en":"[[This isn't]] my umbrella.","tr":"Bu benim şemsiyem değil."},{"en":"[[Those]] cups over there [[aren't]] clean.","tr":"Oradaki şu fincanlar temiz değil."},{"en":"[[Is this]] your pen? — Yes, [[it is]]. / No, [[it isn't]].","tr":"Bu senin kalemin mi? — Evet, öyle. / Hayır, değil."},{"en":"[[Are those]] your shoes? — Yes, [[they are]]. / No, [[they aren't]].","tr":"Şunlar senin ayakkabıların mı? — Evet, öyle. / Hayır, değil."}],"not":"Olumlu kısa cevaplar kısaltılmaz: 'Yes, it's' ya da 'Yes, they're' yerine [[Yes, it is.]] ve [[Yes, they are.]] denir."},{"baslik":"Kısa özet","metin":"Doğru kelimeyi seçmek için kendine iki soru sor: [[Yakın mı, uzak mı?]] ve [[Tekil mi, çoğul mu?]] Yakın tekil [[this + is]], uzak tekil [[that + is]], yakın çoğul [[these + are]], uzak çoğul [[those + are]]. İsimle kullanırken araya [[a / an]] koyma; kısa cevaplarda tekil için [[it]], çoğul için [[they]] kullan.","ornekler":[{"en":"[[This]] apple here [[is]] red.","tr":"Buradaki bu elma kırmızı."},{"en":"[[That]] car over there [[is]] blue.","tr":"Oradaki şu araba mavi."},{"en":"[[These]] keys here [[are]] old.","tr":"Buradaki bu anahtarlar eski."},{"en":"[[Those]] flowers over there [[are]] yellow.","tr":"Oradaki şu çiçekler sarı."}],"not":"Sınavda önce [[here / over there]] gibi mesafe ipucuna, sonra isimdeki [[-s]] ekine ve [[is / are]] fiiline bak; ikisi birlikte doğru cevabı net biçimde gösterir."}]},
  iyelik_zamir: {"guncelleme":"2026-12-22","bolumler":[{"baslik":"İyelik zamiri ne işe yarar?","metin":"İyelik zamirleri ([[mine]], [[yours]], [[his]], [[hers]], [[ours]], [[theirs]]) bir ismi tekrar etmeden sahiplik bildirir. Türkçedeki 'benimki, seninki, onunki, bizimki, onlarınki' ifadelerine ve tek başına kullanılan 'benim, senin' yanıtlarına karşılık gelir.","ornekler":[{"en":"This is [[my bag]]. → This bag is [[mine]].","tr":"Bu benim çantam. → Bu çanta [[benimki]]."},{"en":"That is [[her phone]]. → That phone is [[hers]].","tr":"O onun telefonu. → O telefon [[onunki]]."},{"en":"These are [[our tickets]]. → These tickets are [[ours]].","tr":"Bunlar bizim biletlerimiz. → Bu biletler [[bizimki]]."}],"not":"İyelik zamirleri hem tekil hem çoğul isimlerin yerine geçebilir ve biçimleri değişmez: 'This book is [[mine]].' / 'These books are [[mine]].'"},{"baslik":"my / your ile mine / yours farkı","metin":"İyelik sıfatları ([[my]], [[your]], [[his]], [[her]], [[our]], [[their]], [[its]]) mutlaka bir ismin önünde yer alır. İyelik zamirleri ise isim olmadan tek başına kullanılır. [[his]] her iki durumda da aynı kalır. [[yours]], [[hers]], [[ours]] ve [[theirs]] sonundaki '-s' harfini kesme işareti olmadan alır.","ornekler":[{"en":"I forgot [[my]] pen, so I used [[yours]].","tr":"[[Benim]] kalemimi unuttum, bu yüzden [[seninkini]] kullandım."},{"en":"This is [[his]] jacket, and that coat is [[his]] too.","tr":"Bu [[onun]] ceketi, o palto da [[onunki]]."},{"en":"The cat likes [[its]] bed.","tr":"Kedi [[kendi]] yatağını sever."}],"not":"[[its]] sözcüğü iyelik zamiri olarak tek başına kullanılmaz. 'This bed is its' yanlıştır; yerine 'This is [[its bed]]' gibi isimle kurulan yapı seçilir."},{"baslik":"Cümlede özne ve nesne olarak kullanım","metin":"İyelik zamirleri yalnızca cümle sonunda 'is/are' fiilinden sonra gelmez. Bir ismin yerini tuttukları için cümle başında özne ya da fiilden sonra nesne olarak da kullanılabilirler.","ornekler":[{"en":"Your car is white. [[Mine]] is blue.","tr":"Senin araban beyaz. [[Benimki]] mavi."},{"en":"Our room is small, but [[theirs]] is big.","tr":"Bizim odamız küçük ama [[onlarınki]] büyük."},{"en":"I lost my umbrella, so Ali gave me [[his]].","tr":"Şemsiyemi kaybettim, bu yüzden Ali bana [[kendininkini]] verdi."}],"not":"Özne olarak kullandığında fiil, zamirin yerine geçtiği ismin tekil ya da çoğul olmasına göre seçilir: '[[Mine]] is new.' (kitabım) / '[[Mine]] are on the desk.' (anahtarlarım)."},{"baslik":"'Whose ...?' sorusu ve cevapları","metin":"Bir eşyanın kime ait olduğunu sormak için [[Whose]] (Kimin) kullanılır. Soru iki biçimde kurulabilir: [[Whose + isim + is/are ...?]] veya [[Whose + is/are + ...?]]. Cevap verirken iyelik zamiri tek başına ya da 'It is / They are' ile kullanılabilir.","ornekler":[{"en":"[[Whose]] umbrella is this? — It is [[mine]].","tr":"Bu şemsiye [[kimin]]? — [[Benimki]]."},{"en":"[[Whose]] shoes are those? — They are [[hers]].","tr":"Şu ayakkabılar [[kimin]]? — [[Onunki]]."},{"en":"[[Whose]] is this bag? — [[Ours]].","tr":"Bu çanta [[kimin]]? — [[Bizimki]]."}],"not":"[[Whose]] ve [[Who's]] aynı okunur ama farklıdır: '[[Whose]] pen is this?' (Bu kalem kimin?) — '[[Who's]] that man?' (O adam kim? / Who is)."},{"baslik":"'a friend of mine' kalıbı","metin":"Türkçedeki 'bir arkadaşım, bir kuzenimiz, o fikrin' gibi ifadeler İngilizcede [[a / an / this / that + isim + of + iyelik zamiri]] kalıbıyla kurulur. Bu yapı, birden fazla arkadaş ya da eşya arasından birinden söz ederken çok doğal duyulur.","ornekler":[{"en":"Murat is [[a friend of mine]].","tr":"Murat [[benim bir arkadaşım]]."},{"en":"We met [[a cousin of ours]] at the station.","tr":"İstasyonda [[bir kuzenimizle]] karşılaştık."},{"en":"[[That idea of yours]] is very good.","tr":"[[Senin o fikrin]] çok iyi."},{"en":"She called [[an old friend of hers]] last night.","tr":"Dün gece [[eski bir arkadaşını]] aradı."}],"not":"Bu kalıpta [[of]] sözcüğünden sonra zamir kullanırken [[my]] ya da [[me]] değil, iyelik zamiri seçilir: 'a friend of [[mine]]', 'a friend of [[theirs]]'."},{"baslik":"Kısa özet","metin":"İsimden önce [[my, your, his, her, our, their, its]] gelir; isim olmadan tek başına [[mine, yours, his, hers, ours, theirs]] kullanılır. [[his]] değişmez, [[its]] tek başına kullanılmaz ve hiçbir iyelik zamirinde kesme işareti yoktur. Sahipliği [[Whose ...?]] ile sorarsın, 'bir arkadaşım' derken [[a friend of mine]] kalıbını kullanırsın.","ornekler":[{"en":"This is [[my]] key. → This key is [[mine]].","tr":"Bu [[benim]] anahtarım. → Bu anahtar [[benimki]]."},{"en":"[[Whose]] bag is that? — It is [[hers]].","tr":"O çanta [[kimin]]? — [[Onunki]]."},{"en":"He is [[a friend of ours]].","tr":"O [[bizim bir arkadaşımız]]."}],"not":"Sorularda boşluktan sonra bir isim gelip gelmediğine bak; bu tek kontrol bile iyelik sıfatı ile iyelik zamirini ayırt etmeni çok kolaylaştırır."}]},
  ozne_sorusu: {"guncelleme":"2026-12-22","bolumler":[{"baslik":"Özne sorusu nedir?","metin":"İngilizcede çoğu soruda [[do]], [[does]] veya [[did]] kullanmaya alışmış olabilirsin. Ancak soru kelimesi cümlede işi [[yapan kişiyi ya da şeyi]] (yani özneyi) soruyorsa bu yardımcı fiiller kullanılmaz. Olumlu bir cümledeki öznenin yerine soru kelimesini koyman yeterlidir.","ornekler":[{"en":"[[Who lives]] here?","tr":"Burada kim yaşıyor?"},{"en":"[[What happened]]?","tr":"Ne oldu?"},{"en":"[[Who broke]] this cup?","tr":"Bu fincanı kim kırdı?"}],"not":"Sıralama düz olumlu cümleyle aynıdır: [[Ali called you.]] → [[Who called you?]]"},{"baslik":"Geniş zamanda özne sorusu","metin":"Geniş zamanda (present simple) özne sorusu kurarken [[do]] veya [[does]] ekleme. [[Who]] ve [[What]] özne konumundayken genellikle tekil kabul edilir; bu yüzden fiil [[he / she / it]] ile olduğu gibi [[-s / -es / -ies]] takısı alır.","ornekler":[{"en":"[[Who wants]] tea?","tr":"Kim çay istiyor?"},{"en":"[[Who works]] in this shop?","tr":"Bu dükkânda kim çalışıyor?"},{"en":"[[What makes]] you tired?","tr":"Seni ne yoruyor?"}],"not":"Cevapta birden fazla kişi olabilecek olsa bile [[Who]] ile kurulan geniş zaman özne sorularında fiil genellikle [[-s]] alır: [[Who likes pizza?]]"},{"baslik":"Geçmiş zamanda özne sorusu","metin":"Geçmiş zamanda (past simple) özne sorusu kurarken [[did]] kullanılmaz. Soru kelimesinden hemen sonra fiilin [[geçmiş zaman hali]] (düzenli fiillerde [[-ed]], düzensiz fiillerde 2. hali) gelir.","ornekler":[{"en":"[[Who called]] you last night?","tr":"Dün gece seni kim aradı?"},{"en":"[[What happened]] at school?","tr":"Okulda ne oldu?"},{"en":"[[Who made]] this soup?","tr":"Bu çorbayı kim yaptı?"}],"not":"[[Who did call you?]] veya [[What did happen?]] şeklinde kullanma; geçmiş zamanda özne sorusunda [[did]] yoktur."},{"baslik":"Özne sorusu ile nesne sorusunun farkı","metin":"İki soru tipi arasındaki farkı kolayca görmek için cümlede [[başka bir özne]] olup olmadığına bakabilirsin. Soru kelimesinden sonra [[you]], [[he]], [[Ali]] gibi işi yapan başka biri varsa soru kelimesi nesnedir ve [[do / does / did]] gerekir. Başka özne yoksa soru kelimesi öznedir ve yardımcı fiil kullanılmaz.","ornekler":[{"en":"[[Who called]] you?","tr":"Seni kim aradı? (arayan kişi soruluyor → özne)"},{"en":"Who [[did you call]]?","tr":"Sen kimi aradın? (arayan sensin → nesne)"},{"en":"[[Who knows]] Ali?","tr":"Ali'yi kim tanıyor? (tanıyan kişi soruluyor → özne)"},{"en":"Who [[does Ali know]]?","tr":"Ali kimi tanıyor? (tanıyan Ali → nesne)"}],"not":"İngilizcede günlük dilde hem özne hem nesne için [[Who]] kullanılır; farkı belirleyen [[do / does / did]] kullanımıdır."},{"baslik":"Which ve How many ile özne soruları","metin":"Yalnız [[Who]] ve [[What]] değil, [[Which + isim]] ve [[How many + çoğul isim]] kalıpları da cümlenin öznesi olabilir. Kural değişmez: [[do / does / did]] kullanılmaz. [[Which]] tekil bir isimle gelirse geniş zamanda fiil [[-s]] alır. [[How many]] ise çoğul isimle geldiği için geniş zamanda fiil [[-s]] almaz.","ornekler":[{"en":"[[Which bus goes]] to the centre?","tr":"Merkeze hangi otobüs gidiyor?"},{"en":"[[Which team won]] the match?","tr":"Maçı hangi takım kazandı?"},{"en":"[[How many people came]] to the party?","tr":"Partiye kaç kişi geldi?"},{"en":"[[How many people live]] in this building?","tr":"Bu binada kaç kişi yaşıyor?"}],"not":"[[How many]] ile kurulan geniş zaman özne sorusunda özne çoğuldur; fiile [[-s]] ekleme: [[How many students study here?]]"},{"baslik":"Kısa özet","metin":"Soru kelimesi işi yapanı (özneyi) soruyorsa [[do / does / did]] kullanma; cümleyi olumlu cümle sırasıyla kur. Geniş zamanda [[Who]], [[What]] ve tekil [[Which + isim]] için fiil genellikle [[-s]] alır; çoğul [[How many + isim]] için fiil yalın kalır. Geçmiş zamanda doğrudan fiilin 2. hali gelir. İşi yapan zaten cümlede belliyse bu bir nesne sorusudur ve [[do / does / did]] gerekir.","ornekler":[{"en":"[[Who wants]] tea?","tr":"Geniş zaman özne sorusu (does yok, fiilde -s var)"},{"en":"[[Who called]] you?","tr":"Geçmiş zaman özne sorusu (did yok, fiil 2. halde)"},{"en":"Who [[did you call]]?","tr":"Geçmiş zaman nesne sorusu (did var, fiil yalın)"},{"en":"[[Which bus goes]] to the centre?","tr":"Which + tekil isim özne sorusu"},{"en":"[[How many people came]]?","tr":"How many + çoğul isim özne sorusu"}],"not":"Kendine tek soru sor: İşi yapanı mı soruyorum? Cevap evetse [[do / does / did]] kullanma."}]},
  ed_ing: {"guncelleme":"2026-12-22","bolumler":[{"baslik":"Temel kural: -ed ve -ing ne anlatır?","metin":"İngilizcede duyguları anlatan pek çok sıfat aynı fiilden iki farklı biçimde türetilir: [[-ed]] ve [[-ing]]. Aradaki farkı tek bir soruyla ayırt edebilirsin: 'Bu özne bu duyguyu mu yaşıyor, yoksa bu duyguyu başkasına mı veriyor?' Duyguyu yaşayan kişi için [[-ed]], o duygunun kaynağı için [[-ing]] kullanırsın. Türkçede bu farkı bazen farklı eklerle ('sıkılmış' / 'sıkıcı'), bazen de farklı sözcüklerle ('yorgun' / 'yorucu') veririz; İngilizcede ise yapı oldukça düzenlidir.","ornekler":[{"en":"The long meeting was [[boring]].","tr":"Uzun toplantı [[sıkıcıydı]]."},{"en":"All the workers were [[bored]].","tr":"Bütün çalışanlar [[sıkılmıştı]]."},{"en":"That loud noise was very [[annoying]].","tr":"O yüksek ses çok [[sinir bozucuydu]]."},{"en":"My neighbour was very [[annoyed]].","tr":"Komşum çok [[sinirlenmişti]]."}],"not":"Cansız nesneler, olaylar ve yerler duygu hissedemez. Bu yüzden 'The book is [[bored]]' gibi bir cümle anlamsız olur."},{"baslik":"İnsanlar için -ing kullanılır mı?","metin":"Çok yaygın bir yanlış kanı vardır: 'İnsanlar için -ed, eşyalar için -ing kullanılır.' Bu tam doğru değildir. Bir insan da başka insanlara bir his verebilir; yani bir kişi [[boring]] (sıkıcı), [[interesting]] (ilginç), [[annoying]] (sinir bozucu) ya da [[frightening]] (korkutucu) olabilir. Bu yüzden cümlede öznenin insan olmasına değil, duyguyu yaşayıp yaşamadığına bakmalısın.","ornekler":[{"en":"I am [[bored]]. This lesson is very long.","tr":"[[Sıkıldım]]. Bu ders çok uzun."},{"en":"He talks about work all day. He is very [[boring]].","tr":"Bütün gün işten konuşur. Çok [[sıkıcı]] biri."},{"en":"Our new teacher is very [[interesting]]. She knows great stories.","tr":"Yeni öğretmenimiz çok [[ilginç]] biri. Harika hikâyeler bilir."},{"en":"My little brother is sometimes [[annoying]]. He takes my pens.","tr":"Küçük erkek kardeşim bazen [[sinir bozucu]] oluyor. Kalemlerimi alıyor."}],"not":"Birine 'I am [[boring]]' dersen 'Ben sıkıcı biriyim' demiş olursun. Canının sıkıldığını söylemek için 'I am [[bored]]' demelisin."},{"baslik":"En sık kullanılan 9 -ed / -ing ikilisi","metin":"Bu seviyede karşına en çok çıkacak dokuz çift şunlardır: [[bored/boring]] (sıkılmış/sıkıcı), [[interested/interesting]] (ilgili/ilginç), [[tired/tiring]] (yorgun/yorucu), [[excited/exciting]] (heyecanlı/heyecan verici), [[surprised/surprising]] (şaşkın/şaşırtıcı), [[frightened/frightening]] (korkmuş/korkutucu), [[annoyed/annoying]] (sinirlenmiş/sinir bozucu), [[confused/confusing]] (kafası karışmış/kafa karıştırıcı) ve [[relaxed/relaxing]] (rahatlamış/rahatlatıcı). Bunları tek tek ezberlemek yerine çiftler halinde, kısa cümlelerle çalışmak çok daha kalıcı olur.","ornekler":[{"en":"The mountain walk was [[tiring]], so we were very [[tired]].","tr":"Dağ yürüyüşü [[yorucuydu]], bu yüzden çok [[yorgunduk]]."},{"en":"The children were [[excited]] because the game was [[exciting]].","tr":"Çocuklar [[heyecanlıydı]] çünkü oyun [[heyecan vericiydi]]."},{"en":"This street map is [[confusing]]. I am very [[confused]].","tr":"Bu sokak haritası [[kafa karıştırıcı]]. Kafam çok [[karıştı]]."},{"en":"The warm bath was [[relaxing]], and I felt very [[relaxed]].","tr":"Sıcak banyo [[rahatlatıcıydı]] ve kendimi çok [[rahatlamış]] hissettim."},{"en":"The big dog was [[frightening]], so the small cat was [[frightened]].","tr":"Büyük köpek [[korkutucuydu]], bu yüzden küçük kedi [[korktu]]."}],"not":"Bu sıfatları genellikle [[be]] (am/is/are, was/were) ya da [[feel]] fiiliyle birlikte kullanırsın: 'I was [[surprised]]', 'I feel [[relaxed]]'."},{"baslik":"interested in kalıbı nasıl kullanılır?","metin":"Bir şeye ilgi duyduğunu söylerken [[interested]] tek başına yeterli olmaz; ilgi duyduğun konuyu bağlamak için ardından [[in]] getirirsin. Kalıp [[be + interested in + isim]] biçimindedir. Olumsuz ve soru cümlelerinde de [[in]] yerini korur. Türkçede 'ile ilgilenmek' dediğimiz için 'with' ya da 'about' koymak çok yaygındır ama İngilizcede doğru edat [[in]] olur.","ornekler":[{"en":"I am very [[interested in]] photography.","tr":"Fotoğrafçılıkla çok [[ilgileniyorum]]."},{"en":"My father is [[interested in]] old cars.","tr":"Babam eski arabalarla [[ilgilenir]]."},{"en":"They were not [[interested in]] that house.","tr":"O evle [[ilgilenmediler]]."},{"en":"Was she [[interested in]] the new project?","tr":"Yeni projeyle [[ilgilendi mi]]?"}],"not":"Bir şeyin ilginç olduğunu söylerken [[in]] kullanmazsın: 'History is [[interesting]]' (doğru), 'I am [[interested in]] history' (doğru)."},{"baslik":"Yazım kuralları ve sık yapılan hatalar","metin":"Bu sıfatları yazarken küçük bir yazım kuralına dikkat et: Fiil kökü sessiz bir [[-e]] ile bitiyorsa (bore, tire, excite, surprise, confuse), [[-ed]] eklerken yalnızca [[-d]] koyarsın ([[bored]], [[tired]]), [[-ing]] eklerken ise sondaki [[-e]] düşer ([[boring]], [[tiring]], [[exciting]], [[surprising]], [[confusing]]). Diğerlerinde (interest, frighten, annoy, relax) köke doğrudan [[-ed]] ya da [[-ing]] eklenir. Ayrıca üç temel hatadan kaçın: kendi hissin için -ing kullanmak ('I am boring'), cansız bir şey için -ed kullanmak ('The exam was confused') ve 'interested' sonrasında yanlış edat koymak.","ornekler":[{"en":"I am [[bored]].","tr":"[[Sıkıldım]]. (\"I am boring\" deme.)"},{"en":"The exam was [[confusing]].","tr":"Sınav [[kafa karıştırıcıydı]]."},{"en":"I am [[interested in]] art.","tr":"Sanatla [[ilgileniyorum]]."}],"not":"[[frighten]] sözcüğünün yazımına dikkat et: ortadaki 'gh' okunmaz ama yazılır ([[frightened]], [[frightening]])."},{"baslik":"Kısa özet","metin":"[[-ed]] sıfatları bir kişinin (veya canlının) yaşadığı duyguyu anlatır. [[-ing]] sıfatları ise o duyguyu oluşturan nesneyi, olayı ya da kişiyi anlatır. Kendi canının sıkıldığını söylerken [[I am bored]] dersin; [[I am boring]] 'Ben sıkıcı biriyim' demektir. Bir şeye ilgi duyduğunu söylerken [[interested in]] kalıbını kullanırsın.","ornekler":[{"en":"The trip was [[exciting]], so we were very [[excited]].","tr":"Gezi [[heyecan vericiydi]], bu yüzden çok [[heyecanlıydık]]."},{"en":"This teacher is [[interesting]], and I am [[interested in]] her class.","tr":"Bu öğretmen [[ilginç]], ben de onun dersiyle [[ilgileniyorum]]."},{"en":"Work was [[tiring]] today, so I am [[tired]] now.","tr":"Bugün iş [[yorucuydu]], bu yüzden şimdi [[yorgunum]]."}],"not":"Kararsız kaldığında kendine şunu sor: 'Hisseden mi, hissettiren mi?' Hisseden ise [[-ed]], hissettiren ise [[-ing]] seç."}]},
  sifat_zarf: {"guncelleme":"2026-12-22","bolumler":[{"baslik":"Sıfat ve zarf arasındaki temel fark","metin":"İngilizcede sıfatlar (adjectives) bir ismi niteler; yani bir kişinin, yerin ya da nesnenin nasıl olduğunu anlatır. Sıfatları genellikle isimden önce ('a [[careful]] driver') ya da [[be]] (am/is/are, was/were) fiilinden sonra ('The test was [[easy]]') kullanırsın. Hâl zarfları (manner adverbs) ise bir fiilin nasıl yapıldığını anlatır ('She drives [[carefully]]'). Türkçede 'hızlı araba' ve 'hızlı koşar' derken aynı sözcüğü kullanırız; İngilizcede ise sıfat ve zarf çoğu zaman ayrı biçimlere sahiptir. [[look]], [[feel]], [[taste]] gibi \"nasıl görünüyor, nasıl hissettiriyor\" anlatan fiillerden sonra da sıfat gelir: [[You look happy]], [[This soup tastes good]].","ornekler":[{"en":"My sister is a [[careful]] student.","tr":"Kız kardeşim [[dikkatli]] bir öğrencidir."},{"en":"She writes her notes [[carefully]].","tr":"Notlarını [[dikkatlice]] yazar."},{"en":"The room was very [[quiet]].","tr":"Oda çok [[sessizdi]]."},{"en":"We walked into the room [[quietly]].","tr":"Odaya [[sessizce]] girdik."}],"not":"Kararsız kaldığında şu soruyu sor: 'Nasıl bir şey/kişi?' diyorsan [[sıfat]], 'Eylemi nasıl yapıyor?' diyorsan [[zarf]] seç."},{"baslik":"-ly ile düzenli zarf yapımı ve yazım kuralları","metin":"İngilizcede pek çok hâl zarfı, sıfatın sonuna [[-ly]] eklenerek oluşturulur: [[quick -> quickly]], [[quiet -> quietly]], [[bad -> badly]], [[polite -> politely]]. Yazarken iki küçük kurala dikkat etmelisin. Birincisi: Sıfat [[-l]] ile bitiyorsa [[-ly]] eklenince iki tane 'l' yan yana gelir ([[careful -> carefully]]). İkincisi: Sıfat bir ünsüz harf + [[-y]] ile bitiyorsa sondaki '-y' düşer ve yerine [[-ily]] gelir ([[easy -> easily]], [[happy -> happily]]).","ornekler":[{"en":"He finished his breakfast [[quickly]] and left.","tr":"Kahvaltısını [[hızlıca]] bitirdi ve çıktı."},{"en":"Please read the questions [[carefully]].","tr":"Lütfen soruları [[dikkatlice]] oku."},{"en":"We found the station [[easily]] with the map.","tr":"Haritayla istasyonu [[kolayca]] bulduk."},{"en":"The children smiled [[happily]] in the photo.","tr":"Çocuklar fotoğrafta [[mutlulukla]] gülümsedi."}],"not":"[[carefully]] çift 'l' ile yazılır; [[easily]] ve [[happily]] yazarken de 'y' harfi 'i' olur."},{"baslik":"Düzensiz zarflar: good/well, fast, hard, late, early","metin":"Günlük İngilizcede çok sık geçen beş zarf [[-ly]] kuralına uymaz. [[good]] sıfatının zarf biçimi [[well]] olur. [[fast]], [[hard]], [[late]] ve [[early]] ise hem sıfat hem zarf olarak aynı biçimde kullanılır; sonlarına [[-ly]] eklenmez. Kısaca bir uyarı: İngilizcede [[hardly]] ve [[lately]] sözcükleri vardır ama farklı anlamlara gelir. [[hardly]] 'neredeyse hiç', [[lately]] ise 'son zamanlarda' demektir. Bu yüzden 'çok çalışmak' için [[work hard]], 'geç gelmek' için [[arrive late]] dersin.","ornekler":[{"en":"She is a [[good]] singer, and she sings [[well]].","tr":"O [[iyi]] bir şarkıcıdır ve [[iyi]] şarkı söyler."},{"en":"That train is [[fast]]. It goes very [[fast]].","tr":"O tren [[hızlıdır]]. Çok [[hızlı]] gider."},{"en":"The exam was [[hard]], so we studied [[hard]].","tr":"Sınav [[zordu]], bu yüzden [[çok]] çalıştık."},{"en":"I was [[late]] for class. I arrived [[late]].","tr":"Derse [[geç]] kaldım. [[Geç]] geldim."},{"en":"It was an [[early]] bus, so we woke up [[early]].","tr":"[[Erken]] bir otobüstü, bu yüzden [[erken]] uyandık."}],"not":"İngilizcede 'fastly' diye bir zarf kullanılmaz; [[good]] yerine fiille birlikte [[well]] seçersin."},{"baslik":"Zarfın cümledeki yeri","metin":"Hâl zarfları genellikle fiilden sonra gelir ('He worked [[hard]]'). Cümlede bir nesne varsa dikkatli olmalısın: Hâl zarfı fiil ile nesnenin arasına girmez, nesneden SONRA gelir. Türkçede 'İngilizceyi iyi konuşur' ya da 'mektubu dikkatlice okudu' derken zarfı fiilden önce söyleriz. Bu alışkanlığı İngilizceye aktarıp 'She well speaks English' ya da 'She speaks well English' demek yaygın bir hatadır; doğru diziliş [[özne + fiil + nesne + zarf]] biçimindedir.","ornekler":[{"en":"She speaks English [[well]].","tr":"O, İngilizceyi [[iyi]] konuşur."},{"en":"I packed my suitcase [[quickly]].","tr":"Bavulumu [[hızlıca]] topladım."},{"en":"He carried the heavy plates [[carefully]].","tr":"Ağır tabakları [[dikkatlice]] taşıdı."},{"en":"They solved the problem [[easily]].","tr":"Sorunu [[kolayca]] çözdüler."}],"not":"Doğru sıralamayı tek bir örnekle aklında tut: [[She speaks English well]] (Fiil + Nesne + Zarf)."},{"baslik":"-ly ile biten sıfatlar ve sık yapılan hatalar","metin":"Sonu [[-ly]] ile biten her sözcük zarf değildir. Örneğin [[friendly]] ('arkadaş canlısı') bir sıfattır; bir kişiyi ya da davranışı niteler ve isimden önce ya da [[be]] fiilinden sonra gelir ('a [[friendly]] neighbour', 'Everyone here is very [[friendly]]'). Bir fiilin nasıl yapıldığını anlatmak için 'He spoke friendly' demezsin. Ayrıca bu konuda en sık yapılan üç hatadan kaçın: fiilden sonra [[well]] yerine [[good]] kullanmak, [[fast]] ya da [[hard]] zarflarına [[-ly]] eklemek ve zarfı fiil ile nesnenin arasına koymak.","ornekler":[{"en":"Our new teacher is very [[friendly]].","tr":"Yeni öğretmenimiz çok [[arkadaş canlısı]]."},{"en":"A [[friendly]] dog followed us to the park.","tr":"[[Arkadaş canlısı]] bir köpek bizi parka kadar takip etti."},{"en":"She cooks Italian food [[well]].","tr":"İtalyan yemeklerini [[iyi]] pişirir. ('cooks well Italian food' ya da 'good' deme.)"},{"en":"My father works [[hard]] during the week.","tr":"Babam hafta içi [[çok]] çalışır. ('works hardly' deme.)"}],"not":"[[friendly]] sözcüğünü görünce sonundaki [[-ly]] seni yanıltmasın; bu sözcük bir sıfattır."},{"baslik":"Kısa özet","metin":"Sıfat ismi niteler; isimden önce ya da [[be]] fiilinden sonra gelir. Hâl zarfı fiilin nasıl yapıldığını anlatır ve genellikle fiilden ve nesneden sonra gelir. Düzenli zarflar [[-ly]] (ve yazıma göre [[-lly]] / [[-ily]]) ile yapılır. Düzensiz olan [[good -> well]] ile biçimi değişmeyen [[fast]], [[hard]], [[late]] ve [[early]] zarflarını ayrı tut. Son olarak [[friendly]] gibi [[-ly]] ile biten sıfatları zarfla karıştırma.","ornekler":[{"en":"He is a [[good]] driver, and he drives [[carefully]].","tr":"O [[iyi]] bir sürücüdür ve [[dikkatlice]] sürer."},{"en":"The street was [[quiet]], so we talked [[quietly]].","tr":"Sokak [[sessizdi]], bu yüzden [[sessizce]] konuştuk."},{"en":"She speaks French [[well]] and learns new words [[easily]].","tr":"Fransızcayı [[iyi]] konuşur ve yeni sözcükleri [[kolayca]] öğrenir."}],"not":"İsim veya [[be]] için sıfat, eylemin yapılış şekli için zarf kullan; zarfı nesneden sonra koy."}]},
};

