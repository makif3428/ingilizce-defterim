// Görev dersleri (#15): testten önce kart kart anlatım.
// Her kartta tek fikir. [[...]] içindeki kısım renkli vurgulanır.
// Kart alanları: baslik, metin, ornekler [{tr, en}], tablo [{ozne, fiil, tr, ornek}],
//   not, hatalar [{yanlis, dogru, neden}], dene [{s, c, a, ipucu}]
// Yazan: be_olumlu Claude (örnek ders); Temeller'in kalanı Gemini 4 Neon High, Claude okudu (2026-12-14).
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
  be_olumsuz_soru: [
    {
      "baslik": "Türkçede 'değil', İngilizcede 'not'",
      "metin": "Türkçede olumsuz yapmak için cümlenin sonuna \"değil\" ekleriz. İngilizcede am, is ve are kelimelerinin hemen arkasına [[not]] gelir. Anlamı tersine çevirmek için başka hiçbir kelime gerekmez.",
      "ornekler": [
        {
          "tr": "Ben yorgun [[değilim]].",
          "en": "I am [[not]] tired."
        },
        {
          "tr": "O burada [[değil]].",
          "en": "He is [[not]] here."
        },
        {
          "tr": "Biz geç [[değiliz]].",
          "en": "We are [[not]] late."
        }
      ]
    },
    {
      "baslik": "Olumsuzda kısaltmalar",
      "metin": "Günlük konuşmada \"is not\" ve \"are not\" genelde kısaltılır. \"Am not\" ise özneyle birleşerek kısalır:",
      "tablo": [
        {
          "ozne": "I",
          "fiil": "'m not",
          "tr": "ben değilim",
          "ornek": "I[['m not]] hungry."
        },
        {
          "ozne": "he · she · it",
          "fiil": "isn't",
          "tr": "o değil",
          "ornek": "She [[isn't]] at school."
        },
        {
          "ozne": "you · we · they",
          "fiil": "aren't",
          "tr": "sen, siz, biz, onlar değil",
          "ornek": "They [[aren't]] ready."
        }
      ],
      "not": "\"Am not\" için \"amn't\" diye bir kısaltma yoktur; her zaman [[I'm not]] kullanılır."
    },
    {
      "baslik": "Soruda başa geçer",
      "metin": "Türkçede soru sormak için \"mı, mi\" ekleriz. İngilizcede ayrı bir soru eki yoktur. Bunun yerine [[am]], [[is]] ya da [[are]] özneden önceye, yani en başa geçer.",
      "ornekler": [
        {
          "tr": "Hazır [[mısın]]?",
          "en": "[[Are]] you ready?"
        },
        {
          "tr": "O öğrenci [[mi]]?",
          "en": "[[Is]] she a student?"
        },
        {
          "tr": "Onlar İzmir'de [[mi]]?",
          "en": "[[Are]] they in İzmir?"
        }
      ],
      "not": "Kısa cevapta olumlu kısaltılmaz (\"Yes, I [[am]].\"), ama olumsuzda kısaltılır (\"No, I [['m not]].\")."
    },
    {
      "baslik": "En sık yapılan iki hata",
      "hatalar": [
        {
          "yanlis": "You are ready?",
          "dogru": "[[Are]] you ready?",
          "neden": "Türkçede yalnız ses tonunu yükselterek soru sorabiliriz. İngilizcede [[are]] mutlaka özneden önceye geçer."
        },
        {
          "yanlis": "He not is a doctor.",
          "dogru": "He [[isn't]] a doctor.",
          "neden": "\"Not\" kelimesi am, is, are kelimesinden önce değil, hemen sonra gelir."
        }
      ]
    },
    {
      "baslik": "Kendin dene",
      "metin": "Bu iki soru puana sayılmaz. Isınmak için.",
      "dene": [
        {
          "s": "___ your sister at home?",
          "c": [
            "Am",
            "Is",
            "Are"
          ],
          "a": 1,
          "ipucu": "Your sister = she (tek kişi) olduğu için soruda Is başa gelir."
        },
        {
          "s": "We ___ tired today.",
          "c": [
            "am not",
            "isn't",
            "aren't"
          ],
          "a": 2,
          "ipucu": "We ile are kullanılır; olumsuz kısaltması aren't olur."
        }
      ]
    }
  ],
  cogul: [
    {
      "baslik": "Türkçede -ler, İngilizcede -s",
      "metin": "Türkçede birden çok şeyi göstermek için ismin sonuna -ler ya da -lar ekleriz. İngilizcede çoğu ismin sonuna [[-s]] gelir. Önemli bir fark vardır: Türkçede sayı varken ek koymayız ama İngilizcede sayı olsa da çoğul eki yazılır.",
      "ornekler": [
        {
          "tr": "iki kitap",
          "en": "two book[[s]]"
        },
        {
          "tr": "üç kalem",
          "en": "three pen[[s]]"
        },
        {
          "tr": "beş öğrenci",
          "en": "five student[[s]]"
        }
      ]
    },
    {
      "baslik": "Ne zaman -es ya da -ies gelir?",
      "metin": "Çoğu isim yalnız -s alır. Sonu s, x, ch, sh gibi hışırtılı seslerle bitenlere rahat okunsun diye [[-es]] eklenir. Ünsüz harften sonra y ile bitenlerde y düşer, [[-ies]] gelir:",
      "tablo": [
        {
          "ozne": "book · cat",
          "fiil": "+ s",
          "tr": "çoğu isim",
          "ornek": "two book[[s]], three cat[[s]]"
        },
        {
          "ozne": "-s · -x · -ch · -sh",
          "fiil": "+ es",
          "tr": "hışırtılı bitenler",
          "ornek": "two box[[es]], three bus[[es]]"
        },
        {
          "ozne": "city · baby",
          "fiil": "-ies",
          "tr": "ünsüz + y ile bitenler",
          "ornek": "two cit[[ies]], two bab[[ies]]"
        }
      ],
      "not": "\"Boy\" ve \"day\" gibi y'den önce sesli harf varsa y düşmez: boy[[s]], day[[s]]."
    },
    {
      "baslik": "Kurala uymayan yaygın kelimeler",
      "metin": "Günlük hayatta çok geçen birkaç isim çoğul olurken -s almaz. Kelimenin kendisi değişir. Bunları olduğu gibi öğrenmek gerekir:",
      "tablo": [
        {
          "ozne": "man",
          "fiil": "men",
          "tr": "adam → adamlar",
          "ornek": "Two [[men]] are at the door."
        },
        {
          "ozne": "woman",
          "fiil": "women",
          "tr": "kadın → kadınlar",
          "ornek": "Three [[women]] are teachers."
        },
        {
          "ozne": "child",
          "fiil": "children",
          "tr": "çocuk → çocuklar",
          "ornek": "My aunt has three [[children]]."
        },
        {
          "ozne": "person",
          "fiil": "people",
          "tr": "kişi → insanlar",
          "ornek": "Many [[people]] live in Ankara."
        }
      ],
      "not": "Bu kelimeler zaten çoğul olduğu için sonlarına bir daha -s eklenmez."
    },
    {
      "baslik": "En sık yapılan iki hata",
      "hatalar": [
        {
          "yanlis": "I have two sister.",
          "dogru": "I have two sister[[s]].",
          "neden": "Türkçede \"iki kız kardeş\" derken ek konmaz ama İngilizcede birden fazla her isim çoğul eki alır."
        },
        {
          "yanlis": "Three childs are in the garden.",
          "dogru": "Three [[children]] are in the garden.",
          "neden": "\"Child\" düzensiz bir kelimedir; çoğulu -s almaz, [[children]] olur."
        }
      ]
    },
    {
      "baslik": "Kendin dene",
      "metin": "Bu iki soru puana sayılmaz. Isınmak için.",
      "dene": [
        {
          "s": "I have two ___ in my bag.",
          "c": [
            "box",
            "boxs",
            "boxes"
          ],
          "a": 2,
          "ipucu": "Sonu x ile biten isimlere çoğulda -es eklenir, yani boxes."
        },
        {
          "s": "My uncle has three ___.",
          "c": [
            "child",
            "childs",
            "children"
          ],
          "a": 2,
          "ipucu": "Child düzensizdir; çoğul hâli children olur."
        }
      ]
    }
  ],
  there_is: [
    {
      "baslik": "Türkçede 'var', İngilizcede 'there is / are'",
      "metin": "Türkçede bir yerde bir şey bulunduğunu söylemek için cümlenin sonuna \"var\" koyarız. İngilizcede bu anlam cümlenin başında verilir: [[There is]] ya da [[There are]]. Buradaki \"there\" kelimesi \"orada\" demek değildir; yalnız \"var\" yapısının parçasıdır.",
      "ornekler": [
        {
          "tr": "Masada bir kitap [[var]].",
          "en": "[[There is]] a book on the desk."
        },
        {
          "tr": "Bahçede iki kedi [[var]].",
          "en": "[[There are]] two cats in the garden."
        },
        {
          "tr": "Sınıfta bir harita [[var]].",
          "en": "[[There is]] a map in the classroom."
        }
      ]
    },
    {
      "baslik": "Tek şeyde is, çok şeyde are",
      "metin": "Hangisini seçeceğine hemen arkadan gelen isim karar verir. İsim tekil (bir tane) ise [[is]], çoğul (birden fazla) ise [[are]] kullanılır:",
      "tablo": [
        {
          "ozne": "a book · one cat",
          "fiil": "There is",
          "tr": "tekil (bir tane var)",
          "ornek": "[[There is]] a cafe near my school."
        },
        {
          "ozne": "two cats · many books",
          "fiil": "There are",
          "tr": "çoğul (birden fazla var)",
          "ornek": "[[There are]] twenty students in class."
        },
        {
          "ozne": "There is",
          "fiil": "There's",
          "tr": "konuşmada kısa hâli",
          "ornek": "[[There's]] a park near my house."
        }
      ],
      "not": "Konuşmada \"There is\" kısaltılıp [[There's]] olur ama \"There are\" genelde uzun yazılır."
    },
    {
      "baslik": "En sık yapılan iki hata",
      "hatalar": [
        {
          "yanlis": "In İzmir have many parks.",
          "dogru": "[[There are]] many parks in İzmir.",
          "neden": "Bir yerde ne bulunduğunu söylerken \"have\" değil, [[There is / are]] kullanılır."
        },
        {
          "yanlis": "There is three chairs in the room.",
          "dogru": "[[There are]] three chairs in the room.",
          "neden": "\"Three chairs\" çoğuldur; çoğul isimlerden önce is değil [[are]] gelir."
        }
      ]
    },
    {
      "baslik": "Kendin dene",
      "metin": "Bu iki soru puana sayılmaz. Isınmak için.",
      "dene": [
        {
          "s": "___ a small cafe next to my school.",
          "c": [
            "There is",
            "There are",
            "They are"
          ],
          "a": 0,
          "ipucu": "\"A small cafe\" tekildir; tek bir şeyin var olduğunu söylerken There is kullanılır."
        },
        {
          "s": "___ three children in the garden.",
          "c": [
            "There is",
            "There's",
            "There are"
          ],
          "a": 2,
          "ipucu": "\"Three children\" çoğuldur; çoğul isimlerle There are gelir."
        }
      ]
    }
  ],
  iyelik_sifat: [
    {
      "baslik": "Türkçede ek, İngilizcede baştaki kelime",
      "metin": "Türkçede sahiplik ismin sonuna eklenir: \"telefonum\", \"çantan\". İngilizcede ismin sonuna ek gelmez. Kime ait olduğunu gösteren kelime ismin önüne konur: [[my]], [[your]], [[our]] gibi.",
      "ornekler": [
        {
          "tr": "Bu telefon[[um]].",
          "en": "This is [[my]] phone."
        },
        {
          "tr": "Çanta[[n]] burada.",
          "en": "[[Your]] bag is here."
        },
        {
          "tr": "Okul[[umuz]] büyük.",
          "en": "[[Our]] school is big."
        }
      ]
    },
    {
      "baslik": "Kime aitse o kelime seçilir",
      "metin": "Sahiplik gösteren bu kelimelere \"iyelik sıfatı\" denir. Her kişinin kendi kelimesi vardır:",
      "tablo": [
        {
          "ozne": "I · you",
          "fiil": "my · your",
          "tr": "benim · senin, sizin",
          "ornek": "[[My]] phone. [[Your]] bag."
        },
        {
          "ozne": "he · she",
          "fiil": "his · her",
          "tr": "onun (erkek · kadın)",
          "ornek": "[[His]] bike. [[Her]] coat."
        },
        {
          "ozne": "it",
          "fiil": "its",
          "tr": "onun (hayvan, eşya)",
          "ornek": "[[Its]] name is Pamuk."
        },
        {
          "ozne": "we · they",
          "fiil": "our · their",
          "tr": "bizim · onların",
          "ornek": "[[Our]] class. [[Their]] house."
        }
      ],
      "not": "Bu kelimeler tek başına kullanılmaz, arkalarından her zaman bir isim gelir."
    },
    {
      "baslik": "'Onun' için üç ayrı kelime",
      "metin": "Türkçede erkek, kadın ve hayvan için hep \"onun\" deriz. İngilizcede sahip olan kişiye bakılır: erkekse [[his]], kadınsa [[her]], hayvan ya da eşyaysa [[its]] seçilir. Önemli olan eşya değil, eşyanın sahibidir.",
      "ornekler": [
        {
          "tr": "Ali ve [[onun]] annesi",
          "en": "Ali and [[his]] mother"
        },
        {
          "tr": "Ayşe ve [[onun]] babası",
          "en": "Ayşe and [[her]] father"
        },
        {
          "tr": "kedi ve [[onun]] maması",
          "en": "the cat and [[its]] food"
        }
      ],
      "not": "Arkadan gelen isim çoğul olsa da iyelik sıfatı değişmez: \"[[my]] book\" ve \"[[my]] books\"."
    },
    {
      "baslik": "En sık yapılan iki hata",
      "hatalar": [
        {
          "yanlis": "Ayşe and his brother live in Bursa.",
          "dogru": "Ayşe and [[her]] brother live in Bursa.",
          "neden": "Kardeş erkek olsa da sahip olan kişi Ayşe'dir. Sahip kadın olduğu için [[her]] seçilir."
        },
        {
          "yanlis": "They house is near our school.",
          "dogru": "[[Their]] house is near our school.",
          "neden": "İsimden önce \"onlar\" demek olan \"they\" gelmez; \"onların\" demek olan [[their]] kullanılır."
        }
      ]
    },
    {
      "baslik": "Kendin dene",
      "metin": "Bu iki soru puana sayılmaz. Isınmak için.",
      "dene": [
        {
          "s": "Mehmet is at school with ___ sister.",
          "c": [
            "his",
            "her",
            "its"
          ],
          "a": 0,
          "ipucu": "Sahip olan kişi Mehmet (erkek) olduğu için his kullanılır."
        },
        {
          "s": "We love ___ English teacher.",
          "c": [
            "my",
            "our",
            "their"
          ],
          "a": 1,
          "ipucu": "Cümlenin başında \"we\" (biz) var; \"bizim\" için our seçilir."
        }
      ]
    }
  ],
  iyelik_s: [
    {
      "baslik": "Ali'nin arabası: isme 's eklenir",
      "metin": "Türkçede \"Ali'nin arabası\" deriz; sahip olan isme -nin eki gelir. İngilizcede de sahip olan isim önce yazılır ve sonuna kesme işaretiyle [['s]] eklenir. Sahip olunan şey hemen arkadan gelir, başka ek almaz.",
      "ornekler": [
        {
          "tr": "Ali[['nin]] arabası",
          "en": "Ali[['s]] car"
        },
        {
          "tr": "Zeynep[['in]] çantası",
          "en": "Zeynep[['s]] bag"
        },
        {
          "tr": "öğretmen[[in]] masası",
          "en": "the teacher[['s]] desk"
        }
      ]
    },
    {
      "baslik": "Kesme işareti nereye konur?",
      "metin": "Sahip tek kişiyse ismin sonuna [['s]] eklenir. Sahip zaten -s ile biten çoğul bir isimse yalnız kesme işareti [[s']] konur; ikinci bir s yazılmaz:",
      "tablo": [
        {
          "ozne": "Ali · my sister",
          "fiil": "'s",
          "tr": "tek sahip",
          "ornek": "My sister[['s]] room is small."
        },
        {
          "ozne": "my parents · students",
          "fiil": "s'",
          "tr": "-s ile biten çoğul sahip",
          "ornek": "My parents[[']] car is blue."
        },
        {
          "ozne": "the children · men",
          "fiil": "'s",
          "tr": "-s ile bitmeyen çoğul",
          "ornek": "The children[['s]] toys are here."
        }
      ],
      "not": "Sahiplikten sonraki ismin önüne \"the\" ya da \"a\" konmaz: \"Ali's car\" (\"Ali's the car\" değil)."
    },
    {
      "baslik": "its mi, it's mi?",
      "metin": "Bu iki kelime aynı okunur ama bambaşka anlamlara gelir. Kesmeli [[it's]], \"it is\" ifadesinin kısaltmasıdır. Kesmesiz [[its]] ise \"onun\" demektir ve sahiplik bildirir.",
      "ornekler": [
        {
          "tr": "Köpek kuyruğ[[unu]] salladı.",
          "en": "The dog wagged [[its]] tail."
        },
        {
          "tr": "Ad[[ı]] Pamuk.",
          "en": "[[Its]] name is Pamuk."
        },
        {
          "tr": "Bugün hava soğuk.",
          "en": "[[It's]] cold today."
        }
      ],
      "not": "Emin değilsen yerine \"it is\" koy; anlamlıysa [[it's]], anlamsızsa [[its]] yaz."
    },
    {
      "baslik": "En sık yapılan iki hata",
      "hatalar": [
        {
          "yanlis": "The cat drank it's milk.",
          "dogru": "The cat drank [[its]] milk.",
          "neden": "Yerine \"it is\" koyunca anlamsız olur; sahiplik için kesmesiz [[its]] yazılır."
        },
        {
          "yanlis": "My parents's house is in Antalya.",
          "dogru": "My [[parents']] house is in Antalya.",
          "neden": "\"Parents\" zaten -s ile biten bir çoğuldur; tekrar -s eklenmez, yalnız kesme işareti konur."
        }
      ]
    },
    {
      "baslik": "Kendin dene",
      "metin": "Bu iki soru puana sayılmaz. Isınmak için.",
      "dene": [
        {
          "s": "This is ___ notebook.",
          "c": [
            "Elif",
            "Elif's",
            "Elifs"
          ],
          "a": 1,
          "ipucu": "Tek bir kişinin sahipliğini göstermek için ismin sonuna 's eklenir."
        },
        {
          "s": "Look at the cat. ___ eyes are green.",
          "c": [
            "It",
            "Its",
            "It's"
          ],
          "a": 1,
          "ipucu": "Yerine \"It is\" koyunca anlamsız olur; sahiplik için kesmesiz Its gelir."
        }
      ]
    }
  ],
  zamir: [
    {
      "baslik": "İşi yapan ve işten etkilenen",
      "metin": "Türkçede \"ben\" kelimesi cümledeki görevine göre ek alır: \"beni\", \"bana\". İngilizcede ek yoktur, ismin yerini tutan kelimenin (zamirin) kendisi değişir. İşi yapan kişi (özne) eylem kelimesinden önce, işten etkilenen kişi (nesne) sonra gelir.",
      "ornekler": [
        {
          "tr": "O [[beni]] aradı.",
          "en": "She called [[me]]."
        },
        {
          "tr": "Ben [[onu]] gördüm.",
          "en": "I saw [[him]]."
        },
        {
          "tr": "Öğretmen [[bize]] yardım etti.",
          "en": "The teacher helped [[us]]."
        }
      ]
    },
    {
      "baslik": "Fiilden önce ve fiilden sonra",
      "metin": "Eylem kelimesi (fiil) sınırı çizer. Fiilden önce özne zamiri, fiilden sonra nesne zamiri kullanılır:",
      "tablo": [
        {
          "ozne": "I · we",
          "fiil": "me · us",
          "tr": "ben → beni/bana, biz → bizi/bize",
          "ornek": "Call [[me]]. Help [[us]]."
        },
        {
          "ozne": "he · she",
          "fiil": "him · her",
          "tr": "o → onu/ona (erkek · kadın)",
          "ornek": "I know [[him]]. I like [[her]]."
        },
        {
          "ozne": "they",
          "fiil": "them",
          "tr": "onlar → onları/onlara",
          "ornek": "We met [[them]] at school."
        },
        {
          "ozne": "you · it",
          "fiil": "you · it",
          "tr": "sen/siz ve o (değişmez)",
          "ornek": "I see [[you]]. Take [[it]]."
        }
      ],
      "not": "\"You\" ve \"it\" fiilden önce de sonra da hiç değişmez."
    },
    {
      "baslik": "Edatlardan sonra da nesne gelir",
      "metin": "Sadece fiilden sonra değil; \"with\" (ile), \"for\" (için), \"at\" (-e/-a) gibi küçük ilişki kelimelerinden (edatlardan) sonra da nesne zamiri kullanılır. Cümlenin başında değilse nesne biçimini seçmek gerekir.",
      "ornekler": [
        {
          "tr": "[[Benimle]] gel.",
          "en": "Come with [[me]]."
        },
        {
          "tr": "Bu hediye [[onun]] için.",
          "en": "This gift is for [[her]]."
        },
        {
          "tr": "[[Onlara]] bak.",
          "en": "Look at [[them]]."
        }
      ]
    },
    {
      "baslik": "En sık yapılan iki hata",
      "hatalar": [
        {
          "yanlis": "She called I yesterday.",
          "dogru": "She called [[me]] yesterday.",
          "neden": "Aranan kişi fiilden sonra gelir, yani nesnedir; \"I\" yerine [[me]] kullanılır."
        },
        {
          "yanlis": "Come with we.",
          "dogru": "Come with [[us]].",
          "neden": "\"With\" kelimesinden sonra özne zamiri gelmez; \"we\" yerine [[us]] yazılır."
        }
      ]
    },
    {
      "baslik": "Kendin dene",
      "metin": "Bu iki soru puana sayılmaz. Isınmak için.",
      "dene": [
        {
          "s": "Ali is my classmate. I like ___.",
          "c": [
            "he",
            "him",
            "I"
          ],
          "a": 1,
          "ipucu": "Boşluk fiilden (like) sonra geliyor; erkek için nesne zamiri him kullanılır."
        },
        {
          "s": "This book is for ___.",
          "c": [
            "I",
            "we",
            "us"
          ],
          "a": 2,
          "ipucu": "\"For\" kelimesinden sonra nesne zamiri gerekir; şıklardaki tek nesne zamiri us."
        }
      ]
    }
  ],
  emir: [
    {
      "baslik": "Özne yok, doğrudan fiille başla",
      "metin": "Türkçede birine bir şey yapmasını söylerken eylem kelimesini (fiili) tek başına söyleriz: \"Kapıyı aç.\" İngilizcede de aynıdır; cümlenin başına kişi (özne) yazılmaz. Cümle doğrudan fiilin yalın, yani eksiz hâliyle başlar.",
      "ornekler": [
        {
          "tr": "Kapıyı [[aç]].",
          "en": "[[Open]] the door."
        },
        {
          "tr": "Beni [[dinle]].",
          "en": "[[Listen]] to me."
        },
        {
          "tr": "Lütfen [[otur]].",
          "en": "Please [[sit]] down."
        }
      ],
      "not": "İngilizcede emir cümlesi hem tek bir kişiye (sen) hem bir gruba (siz) aynı şekilde söylenir."
    },
    {
      "baslik": "Yapma demek için: Don't",
      "metin": "Türkçede yasaklamak için fiile -me/-ma ekleriz: \"Dokunma.\" İngilizcede ise fiilin en başına [[Don't]] konur ve fiil yine yalın kalır:",
      "tablo": [
        {
          "ozne": "open · sit · read",
          "fiil": "yalın fiil",
          "tr": "olumlu emir (yap)",
          "ornek": "[[Open]] your book."
        },
        {
          "ozne": "touch · run · talk",
          "fiil": "Don't + fiil",
          "tr": "olumsuz / yasak (yapma)",
          "ornek": "[[Don't]] touch it."
        },
        {
          "ozne": "quiet · late",
          "fiil": "Be / Don't be",
          "tr": "\"ol / olma\" derken",
          "ornek": "[[Be]] quiet. [[Don't be]] late."
        }
      ],
      "not": "Cümleyi kibarlaştırmak için başına ya da sonuna [[please]] (lütfen) ekleyebilirsin."
    },
    {
      "baslik": "En sık yapılan iki hata",
      "hatalar": [
        {
          "yanlis": "No touch it.",
          "dogru": "[[Don't]] touch it.",
          "neden": "Yasak cümlesi \"no\" ya da \"not\" ile başlamaz; fiilin önüne her zaman [[Don't]] gelir."
        },
        {
          "yanlis": "You open the window.",
          "dogru": "[[Open]] the window.",
          "neden": "Emir cümlesinde başa \"you\" konmaz; cümle doğrudan fiille başlar."
        }
      ]
    },
    {
      "baslik": "Kendin dene",
      "metin": "Bu iki soru puana sayılmaz. Isınmak için.",
      "dene": [
        {
          "s": "___ your phone in class.",
          "c": [
            "No use",
            "Not use",
            "Don't use"
          ],
          "a": 2,
          "ipucu": "Olumsuz emirde fiilin başına \"no\" ya da \"not\" değil, Don't gelir."
        },
        {
          "s": "___ the door, please. It is cold.",
          "c": [
            "Close",
            "Closes",
            "Closing"
          ],
          "a": 0,
          "ipucu": "Emir cümlesinde fiil yalın, yani eksiz kullanılır: Close."
        }
      ]
    }
  ],
};
