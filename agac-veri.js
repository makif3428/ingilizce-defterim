// Görev kitabı (quest book) verisi — #15
// Bölümler, görevler, ön koşullar ve her görevin dayandığı kaynak.
// Seviye ve sıra kaynakların harmanıdır (Samet'in kararı: kaynak dayanaktır, birebir kural değil).
// Araştırma notu: docs/konu-agaci-arastirma.md
//
// Görev alanları:
//   id      : görev kimliği
//   b       : bölüm kimliği
//   ad      : görevin kısa adı (ağaçta görünen)
//   ogretir : görevin tek cümlelik içeriği (ne öğretir)
//   ornek   : örnek cümle
//   sev     : CEFR seviyesi (harman)
//   gse     : Pearson GSE değeri (bölüm içi sıra buna göre); yoksa null
//   k       : kaynak özeti (EGP = English Grammar Profile, BC = British Council Core Inventory, GSE = Pearson)
//   on      : ön koşullar [görevId, 's' (sert kilit) | 'y' (yumuşak öneri)]
//   eskiOn  : eski kilidin görevi; o geçilmişse de açık sayılır (kilit değişince açık görev kapanmasın)
//   eski    : sorularının geldiği eski konu (sorular.js KONULAR); null = yeni, sorusu yok
//   ek      : true = iki kapılı kilitten sonra eklendi; kapı hedeflerine sayılmaz (kilit.js)

export const KAYNAKLAR = {
  EGP: { ad: 'English Grammar Profile (Cambridge)', url: 'https://englishprofile.org/?menu=egp-online', ne: 'Öğrencilerin bir yapıyı hangi seviyede kullanmaya başladığı (1222 madde).' },
  BC: { ad: 'British Council / EAQUALS Core Inventory', url: 'https://www.teachingenglish.org.uk/sites/teacheng/files/media/documents/pub-british-council-eaquals-core-inventoryv2.pdf', ne: 'Dil okullarında her seviyede öğretilen gramer.' },
  GSE: { ad: 'Pearson Global Scale of English — Grammar, Adult Learners (2023)', url: 'https://www.pearsoncanadaschool.com/content/dam/websites/pearson-canada-school/assets/documents/literacy/gse/gse-grammar-guide-adult-framework.pdf', ne: 'Her yapıya 10–90 arası zorluk değeri; seviyeye göre grupla, sonra değere göre sırala.' },
  PJB: { ad: 'Pienemann, Johnston & Brindley (1988), SSLA 10(2)', url: 'https://doi.org/10.1017/S0272263100007324', ne: 'Soru kurmanın 6 aşaması; aşamalar atlanmaz.' },
  P84: { ad: 'Pienemann (1984) Teachability Hypothesis, SSLA 6(2)', url: 'https://doi.org/10.1017/S0272263100005015', ne: 'Gelişim aşamasını atlatan öğretim işe yaramaz.' },
  CRS: { ad: 'Cancino, Rosansky & Schumann (1978)', url: null, ne: 'Olumsuzluk dizisi: no + fiil → don\'t + fiil → yardımcı fiil + not.' },
  KC: { ad: 'Keenan & Comrie (1977) Noun Phrase Accessibility Hierarchy', url: null, ne: 'Relative clause sırası: özne → nesne → edatlı → iyelik.' },
  GD: { ad: 'Goldschneider & DeKeyser (2001), Language Learning 51(1)', url: 'https://doi.org/10.1111/1467-9922.00147', ne: 'Ek edinim sırası: -ing, çoğul -s, artikel, iyelik \'s, düzenli geçmiş, 3. tekil -s.' },
  CEFR: { ad: 'CEFR Companion Volume (2020), s.132 Grammatical accuracy', url: 'https://rm.coe.int/common-european-framework-of-reference-for-languages-learning-teaching/16809ea0d4', ne: 'Seviye başına gramer doğruluğu tanımı.' },
};

export const BOLUMLER = [
  { id: 'temel', ad: 'Temeller', ikon: '⚓', renk: '#2f8f5b', ne: 'İngilizce cümlenin iskeleti: be fiili, çoğul, iyelik, zamir.' },
  { id: 'soru', ad: 'Soru ve olumsuz', ikon: '❓', renk: '#d0682a', ne: 'Soru kurmanın atlanamayan basamakları (Pienemann).' },
  { id: 'simdi', ad: 'Şimdiki zamanlar', ikon: '⏱', renk: '#2f6fbf', ne: 'Geniş zaman, şimdiki zaman ve farkları.' },
  { id: 'gecmis', ad: 'Geçmişi anlatmak', ikon: '📜', renk: '#a8622a', ne: 'Geçmiş zamanlar, present perfect, past perfect.' },
  { id: 'gelecek', ad: 'Gelecek', ikon: '🔮', renk: '#7b4fc0', ne: 'going to, will ve ileri gelecek zamanlar.' },
  { id: 'modal', ad: 'Modallar', ikon: '🗝', renk: '#c0832a', ne: 'Yetenek, zorunluluk, tavsiye, olasılık ve geçmişe dair tahmin.' },
  { id: 'isim', ad: 'İsim ve karşılaştırma', ikon: '⚖', renk: '#3f8f8a', ne: 'Artikel, miktar, karşılaştırma ve edatlar.' },
  { id: 'bagla', ad: 'Cümleleri bağlamak', ikon: '🧱', renk: '#c04a5a', ne: 'If cümleleri, wish, -ing/to, relative clause, bağlaçlar.' },
  { id: 'edilgen', ad: 'Edilgen ve aktarım', ikon: '🔁', renk: '#2a7f9a', ne: 'Passive, have sth done, dolaylı anlatım.' },
  { id: 'ileri', ad: 'İleri', ikon: '💎', renk: '#5a6fd0', ne: 'Phrasal verbs, collocations, kelime türetme, vurgu ve devrik yapılar.' },
];

export const GOREVLER = [
  // ---------- 1. Temeller ----------
  { id: 'be_olumlu', b: 'temel', ad: 'am / is / are', ogretir: 'Özneye göre am, is, are seçmek; Türkçede ek olarak gelen "-im/-dir"i fiil olarak yazmak.', ornek: 'I am a student. She is tired.', sev: 'A1', gse: 24, k: 'EGP A1 · BC A1 · GSE 24', on: [], eski: 'tobe' },
  { id: 'be_olumsuz_soru', b: 'temel', ad: "isn't / Are you…?", ogretir: 'be fiilinin olumsuzu ve be ile evet/hayır sorusu (be özneden önce).', ornek: "He isn't here. Are you ready?", sev: 'A1', gse: 25, k: 'EGP A1 · BC A1 · PJB aşama 4 (be ile devriklik)', on: [['be_olumlu', 's']], eski: 'tobe' },
  { id: 'kelime_sirasi', b: 'temel', ad: 'I eat apples', ogretir: 'İngilizce cümlede kelime sırası: özne + fiil + nesne, sonra yer ve zaman.', ornek: 'I drink coffee at home.', sev: 'A1', gse: null, k: 'Türk öğrenci hata çalışmaları (kelime sırası) · EGP doğrulanamadı · GSE listesinde yok', on: [['be_olumlu', 'y']], eski: null },
  { id: 'cogul', b: 'temel', ad: 'Çoğul -s', ogretir: 'Çoğul -s/-es ve düzensiz çoğullar (men, children, people).', ornek: 'two boxes, three children', sev: 'A1', gse: 25, k: 'EGP A1 · BC A1 · GD (çoğul erken edinilir)', on: [], eski: 'there_plural' },
  { id: 'there_is', b: 'temel', ad: 'There is / are', ogretir: 'Bir şeyin var olduğunu söylemek; tekil is, çoğul are.', ornek: 'There are two cats in the garden.', sev: 'A1', gse: 27, k: 'EGP A1 · BC A1 · GSE 27', on: [['be_olumlu', 'y'], ['cogul', 'y']], eski: 'there_plural' },
  { id: 'this_that', b: 'temel', ad: 'this / that / these', ogretir: 'Yakını ve uzağı göstermek: this, that (tekil), these, those (çoğul).', ornek: 'This is my bag. Those are your shoes.', sev: 'A1', gse: 30, k: 'BC A1 (demonstrative adjectives) · GSE 25–30', on: [['be_olumlu', 'y'], ['cogul', 'y']], eski: null },
  { id: 'iyelik_sifat', b: 'temel', ad: 'my / your / his', ogretir: 'İyelik sıfatları: my, your, his, her, its, our, their.', ornek: 'This is my phone.', sev: 'A1', gse: 25, k: 'EGP A1 · BC A1 · GSE 25', on: [], eski: 'possessive' },
  { id: 'iyelik_s', b: 'temel', ad: "Ali's · its / it's", ogretir: "İsimle sahiplik ('s, s') ve its / it's karışıklığı.", ornek: "Ali's car. The dog wagged its tail.", sev: 'A2', gse: 31, k: "EGP A2 ('s) · BC A1–A2 · GSE 31", on: [['iyelik_sifat', 'y']], eski: 'possessive' },
  { id: 'zamir', b: 'temel', ad: 'I / me · he / him', ogretir: 'Özne zamiri ile nesne zamirini ayırmak.', ornek: 'She called me. I saw him.', sev: 'A1', gse: 27, k: 'EGP A1 · BC A1 · GSE 27', on: [['be_olumlu', 'y']], eski: null },
  { id: 'iyelik_zamir', b: 'temel', ad: 'mine / yours', ogretir: 'İyelik zamirleri: mine, yours, his, hers, ours, theirs; isim tekrar edilmeden sahiplik.', ornek: 'This bag is mine, not yours.', sev: 'A2', gse: 45, k: 'BC (possessive pronouns) · GSE 45', on: [['iyelik_sifat', 'y'], ['zamir', 'y']], eski: null },
  { id: 'emir', b: 'temel', ad: 'Emir cümlesi', ogretir: "Emir ve yasak: fiil yalın; olumsuzda Don't.", ornek: "Open the door. Don't touch it.", sev: 'A1', gse: 27, k: 'EGP A2 · BC A1 · GSE 27', on: [], eski: null },

  // ---------- 2. Soru ve olumsuz (sert zincir: Pienemann aşamaları) ----------
  { id: 'soru_kelime', b: 'soru', ad: 'what / where / who', ogretir: 'Soru kelimeleriyle geniş zamanda ve be ile soru kurmak.', ornek: 'Where do you live? Who is she?', sev: 'A1', gse: 26, k: 'EGP A1–A2 · BC A1 · GSE 24–26 · PJB aşama 4–5', on: [['be_olumsuz_soru', 's'], ['ps_olumsuz_soru', 's']], eski: 'sorular' },
  { id: 'how_soru', b: 'soru', ad: 'How many / How often', ogretir: 'How + sıfat/zarf soruları: how many, how much, how often, how long, how far.', ornek: 'How often do you go to the gym?', sev: 'A2', gse: 30, k: 'BC A2 (How questions) · GSE 30', on: [['soru_kelime', 's']], eski: 'sorular' },
  { id: 'ozne_sorusu', b: 'soru', ad: 'Who called you?', ogretir: 'Özneyi soran sorular: do / does / did kullanılmaz, sıra düz cümle gibi kalır.', ornek: 'Who called you? What happened?', sev: 'A2', gse: 38, k: 'GSE 38 (wh- questions about the subject)', on: [['soru_kelime', 'y'], ['past_olumsuz_soru', 'y']], eski: null },
  { id: 'gecmis_soru', b: 'soru', ad: 'Where did you go?', ogretir: 'Geçmişte soru kelimesiyle soru: did + özne + yalın fiil.', ornek: 'What did you eat yesterday?', sev: 'A2', gse: 32, k: 'BC A2 (wh- questions in the past) · GSE 32 · PJB aşama 5', on: [['soru_kelime', 's'], ['past_olumsuz_soru', 's']], eski: 'sorular' },
  { id: 'question_tag', b: 'soru', ad: "…, isn't it?", ogretir: 'Kuyruk soru: olumlu cümleye olumsuz kuyruk, olumsuza olumlu.', ornek: "It's cold, isn't it? You don't smoke, do you?", sev: 'B1', gse: 50, k: 'EGP A2 · BC B1 · GSE 50–51 · PJB aşama 6', on: [['gecmis_soru', 'y']], eski: null },
  { id: 'dolayli_soru', b: 'soru', ad: 'Can you tell me where…?', ogretir: 'Dolaylı soru: soru cümlesi içeride düz sıraya döner.', ornek: 'Can you tell me where the station is?', sev: 'B1', gse: 52, k: 'PJB aşama 6 (gömülü soruda devrikliğin kalkması) · GSE B1+', on: [['soru_kelime', 's']], eskiOn: 'question_tag', eski: null },

  // ---------- 3. Şimdiki zamanlar ----------
  { id: 'ps_olumlu', b: 'simdi', ad: 'I work · she works', ogretir: 'Geniş zaman olumlu; he/she/it ile fiile -s/-es.', ornek: 'She works in a bank.', sev: 'A1', gse: 26, k: 'EGP A1 · BC A1 · GSE 26 · GD (3. tekil -s en geç edinilen ek)', on: [['be_olumlu', 'y']], eski: 'present_simple' },
  { id: 'ps_olumsuz_soru', b: 'simdi', ad: "don't / Does he…?", ogretir: "Geniş zamanda olumsuz ve soru: do/does, fiil yalın kalır.", ornek: "He doesn't like coffee. Do you play?", sev: 'A1', gse: 27, k: 'EGP A1 · BC A1 · CRS (olumsuzluk dizisi) · PJB aşama 3–5', on: [['ps_olumlu', 's'], ['be_olumsuz_soru', 'y']], eski: 'present_simple' },
  { id: 'siklik', b: 'simdi', ad: 'always / usually', ogretir: 'Sıklık zarfları ve cümledeki yeri (fiilden önce, be\'den sonra).', ornek: 'I usually get up at 7. She is never late.', sev: 'A1', gse: 28, k: 'EGP A1 · BC A1–A2 (adverbs of frequency)', on: [['ps_olumlu', 'y']], eski: 'present_simple' },
  { id: 'pc', b: 'simdi', ad: 'I am playing', ogretir: 'Şimdiki zaman: am/is/are + fiil-ing; şu an ve geçici durum.', ornek: 'She is reading now.', sev: 'A1', gse: 30, k: 'EGP A1 · BC A1 · GSE 30 · GD (-ing ilk edinilen ek)', on: [['be_olumlu', 'y']], eski: 'present_continuous' },
  { id: 'ps_pc_fark', b: 'simdi', ad: 'Geniş mi şimdiki mi', ogretir: 'Alışkanlık mı şu an mı: geniş zaman ile şimdiki zamanı seçmek; know, like gibi durum fiilleri -ing almaz.', ornek: 'I usually walk, but today I am taking the bus.', sev: 'A2', gse: 29, k: 'GSE 29 (present simple vs. present continuous)', on: [['ps_olumlu', 'y'], ['pc', 'y']], eski: 'present_continuous' },
  { id: 'pc_gelecek', b: 'simdi', ad: "I'm meeting him tomorrow", ogretir: 'Şimdiki zamanla ayarlanmış gelecek plan.', ornek: "We're flying to Izmir on Friday.", sev: 'A2', gse: 42, k: 'BC A2 (present continuous for future) · GSE 42', on: [['pc', 'y']], eski: 'present_continuous' },

  // ---------- 4. Geçmişi anlatmak ----------
  { id: 'was_were', b: 'gecmis', ad: 'was / were', ogretir: 'be fiilinin geçmişi.', ornek: 'I was at home. They were happy.', sev: 'A1', gse: 28, k: 'BC A1 (past simple of to be)', on: [['be_olumlu', 'y']], eski: 'past_simple' },
  { id: 'past_olumlu', b: 'gecmis', ad: 'worked · went', ogretir: 'Geçmiş zaman olumlu: -ed ve düzensiz fiiller.', ornek: 'I went to school. She watched TV.', sev: 'A2', gse: 30, k: 'EGP A1–A2 · BC A1 · GSE 30', on: [['ps_olumlu', 'y'], ['was_were', 'y']], eski: 'past_simple' },
  { id: 'past_olumsuz_soru', b: 'gecmis', ad: "didn't / Did you…?", ogretir: 'Geçmişte olumsuz ve soru: did + yalın fiil.', ornek: "I didn't see him. Did you call?", sev: 'A2', gse: 31, k: 'BC A1–A2 · CRS (olumsuzluk dizisi)', on: [['past_olumlu', 's'], ['ps_olumsuz_soru', 's']], eski: 'past_simple' },
  { id: 'past_cont', b: 'gecmis', ad: 'I was sleeping', ogretir: 'Past continuous: geçmişte belli bir anda süren olay.', ornek: 'At 8 pm I was watching a film.', sev: 'A2', gse: 38, k: 'EGP A2 · BC A2 · GSE A2+', on: [['was_were', 'y'], ['pc', 'y']], eski: 'past_continuous' },
  { id: 'when_while', b: 'gecmis', ad: 'when / while', ogretir: 'Uzun olay past continuous, araya giren kısa olay past simple.', ornek: 'I was cooking when the phone rang.', sev: 'A2', gse: 40, k: 'GSE 40 (past simple vs. past continuous)', on: [['past_cont', 'y'], ['past_olumlu', 'y']], eski: 'past_continuous' },
  { id: 'used_to', b: 'gecmis', ad: 'used to', ogretir: 'Eskiden olan, artık olmayan alışkanlık.', ornek: 'I used to play football.', sev: 'B1', gse: 45, k: 'EGP B1 · BC A2 · GSE 45', on: [['past_olumlu', 'y']], eski: 'used_to' },
  { id: 'be_used_to', b: 'gecmis', ad: 'be used to + -ing', ogretir: 'Alışkın olmak (be/get used to + -ing); used to ile karışıklığı.', ornek: "I'm used to getting up early.", sev: 'B2', gse: 60, k: 'BC B2 · EGP B1–B2', on: [['used_to', 'y']], eski: 'used_to' },
  { id: 'pp_deneyim', b: 'gecmis', ad: 'Have you ever…?', ogretir: 'Present perfect: deneyim (ever, never) ve sonucu şimdi görülen olay.', ornek: "Have you ever been to Rome? I've lost my keys.", sev: 'A2', gse: 41, k: 'EGP A2 · BC A2 · GSE 41', on: [['past_olumlu', 'y']], eski: 'present_perfect' },
  { id: 'pp_sure', b: 'gecmis', ad: 'for / since · just / yet', ogretir: 'Present perfect ile süre (for, since) ve just, already, yet.', ornek: "I've lived here since 2020. She hasn't called yet.", sev: 'B1', gse: 44, k: 'EGP A2 (yet, for) · BC A2 · GSE 44', on: [['pp_deneyim', 'y']], eski: 'present_perfect' },
  { id: 'ps_pp_fark', b: 'gecmis', ad: 'Geçmiş mi present perfect mi', ogretir: 'Bitmiş zaman (yesterday) mı, şimdiye bağlı mı: past simple ile present perfect seçmek.', ornek: "I saw him yesterday. / I've seen him twice this week.", sev: 'B1', gse: 44, k: 'GSE 44 (past simple vs. present perfect) · BC B1', on: [['pp_sure', 'y'], ['past_olumlu', 'y']], eski: 'present_perfect' },
  { id: 'ppc', b: 'gecmis', ad: "I've been waiting", ogretir: 'Present perfect continuous: geçmişte başlayıp hâlâ süren eylem.', ornek: "I've been waiting for an hour.", sev: 'B1', gse: 47, k: 'EGP B1 · BC B1 · GSE 47', on: [['pp_sure', 'y'], ['pc', 'y']], eski: null },
  { id: 'past_perfect', b: 'gecmis', ad: 'had + V3', ogretir: 'Past perfect: geçmişteki bir olaydan daha önce olan.', ornek: 'When I arrived, the film had started.', sev: 'B1', gse: 54, k: 'EGP B1 · BC B1 · GSE 54', on: [['ps_pp_fark', 'y'], ['when_while', 'y']], eski: null },
  { id: 'would_aliskanlik', b: 'gecmis', ad: 'would (eskiden)', ogretir: 'Geçmişteki tekrarlanan eylemi would ile anlatmak.', ornek: 'Every summer we would swim in the lake.', sev: 'B1', gse: 55, k: 'EGP B1 · BC B2 · GSE 55', on: [['used_to', 'y']], eski: null },

  // ---------- 5. Gelecek ----------
  { id: 'going_to', b: 'gelecek', ad: 'be going to', ogretir: 'Önceden verilmiş plan ve kanıtı görülen tahmin.', ornek: "I'm going to visit my aunt. Look, it's going to rain.", sev: 'A1', gse: 34, k: 'EGP A2 · BC A1 · GSE A2', on: [['be_olumlu', 'y']], eski: 'future' },
  { id: 'will', b: 'gelecek', ad: 'will', ogretir: 'Anlık karar, tahmin, söz ve teklif.', ornek: "I'll help you. It will be sunny.", sev: 'A2', gse: 38, k: 'EGP A1 · BC A2 · GSE 38', on: [], eski: 'future' },
  { id: 'will_going_fark', b: 'gelecek', ad: 'will mi going to mu', ogretir: 'Plan mı anlık karar mı, kanıtlı mı kanıtsız tahmin mi.', ornek: "A: The phone's ringing. B: I'll get it.", sev: 'B1', gse: 44, k: 'BC B1 (will and going to for prediction) · GSE 44', on: [['going_to', 'y'], ['will', 'y']], eski: 'future' },
  { id: 'future_cont', b: 'gelecek', ad: "I'll be working", ogretir: 'Future continuous: gelecekte belli bir anda sürecek eylem.', ornek: "This time tomorrow I'll be flying.", sev: 'B2', gse: 60, k: 'BC B1–B2 · GSE 60', on: [['will_going_fark', 'y'], ['pc', 'y']], eski: null },
  { id: 'future_perfect', b: 'gelecek', ad: "I'll have finished", ogretir: 'Future perfect: gelecekteki bir ana kadar bitmiş olacak eylem.', ornek: "By 6 pm I'll have finished the report.", sev: 'B2', gse: 66, k: 'EGP B2 · BC B2 · GSE 66', on: [['future_cont', 'y'], ['pp_sure', 'y']], eski: null },

  // ---------- 6. Modallar ----------
  { id: 'can', b: 'modal', ad: 'can / could', ogretir: 'Yetenek ve izin: can, can\'t, could (geçmişte yetenek, kibar rica).', ornek: 'I can swim. Could you help me?', sev: 'A1', gse: 29, k: 'EGP A1 · BC A1 · GSE 29', on: [], eski: 'modals' },
  { id: 'would_like', b: 'modal', ad: "I'd like", ogretir: 'Kibar istek: would like + isim / to + fiil.', ornek: "I'd like a coffee, please.", sev: 'A1', gse: 35, k: 'EGP A1 · BC A1 · GSE 35', on: [], eski: null },
  { id: 'must_have_to', b: 'modal', ad: 'must / have to', ogretir: "Zorunluluk: must, have to; mustn't (yasak) ile don't have to (gerek yok) farkı.", ornek: "You mustn't smoke here. You don't have to come.", sev: 'A2', gse: 37, k: 'EGP A2 · BC A2 · GSE 37', on: [['can', 'y']], eski: 'modals' },
  { id: 'should', b: 'modal', ad: 'should', ogretir: 'Tavsiye: should / shouldn\'t.', ornek: 'You should see a doctor.', sev: 'A2', gse: 39, k: 'EGP A2 · BC A2 · GSE A2+', on: [['can', 'y']], eski: 'modals' },
  { id: 'might_may', b: 'modal', ad: 'might / may', ogretir: 'Olasılık: might, may, could.', ornek: 'It might rain later.', sev: 'B1', gse: 45, k: 'BC A2–B1 (might, may, will, probably)', on: [['should', 'y']], eski: null },
  { id: 'cikarim', b: 'modal', ad: "must be / can't be", ogretir: 'Şimdiye dair çıkarım: must be (kesin), can\'t be (imkânsız).', ornek: "She must be tired. That can't be true.", sev: 'B1', gse: 48, k: 'BC B1 (must/can\'t deduction)', on: [['must_have_to', 'y'], ['might_may', 'y']], eski: null },
  { id: 'modal_gecmis', b: 'modal', ad: 'must have / might have', ogretir: 'Geçmişe dair tahmin: must have, can\'t have, might have + V3.', ornek: "He must have forgotten. She can't have seen it.", sev: 'B2', gse: 53, k: 'EGP B2 · BC B1–B2 · GSE 53', on: [['cikarim', 'y'], ['pp_deneyim', 'y']], eski: 'modals_past' },
  { id: 'should_have', b: 'modal', ad: 'should have', ogretir: 'Geçmişe pişmanlık ve eleştiri: should have / shouldn\'t have + V3.', ornek: 'You should have told me.', sev: 'B1', gse: 58, k: 'BC B1 · GSE 58', on: [['should', 'y'], ['pp_deneyim', 'y']], eski: 'modals_past' },

  // ---------- 7. İsim ve karşılaştırma ----------
  { id: 'a_an', b: 'isim', ad: 'a / an', ogretir: 'Tekil sayılabilir isimle a / an; ses kuralı (an hour, a university).', ornek: 'a car, an apple, an hour', sev: 'A1', gse: 25, k: 'EGP A1 · BC A1 · GSE 25 · GD (çoğul önce, artikel sonra)', on: [['cogul', 'y']], eski: 'articles' },
  { id: 'the', b: 'isim', ad: 'the', ogretir: 'Bilinen, daha önce geçen ya da tek olan şey: the.', ornek: 'I bought a book. The book is great.', sev: 'A2', gse: 32, k: 'EGP A1 · BC A1–A2 · GSE 32', on: [['a_an', 'y']], eski: 'articles' },
  { id: 'artikelsiz', b: 'isim', ad: 'Artikelsiz kullanım', ogretir: 'Genel anlamda çoğul ve sayılamaz isim artikel almaz (zero article); the ile farkı.', ornek: 'I love music. / The music in this film is sad.', sev: 'B1', gse: 45, k: 'BC A2–B1 (articles with countable and uncountable) · BC B2 (soyut isimler)', on: [['the', 'y']], eski: 'articles' },
  { id: 'much_many', b: 'isim', ad: 'much / many', ogretir: 'many + sayılabilir çoğul, much + sayılamaz; How much / How many.', ornek: 'How many books? Not much water.', sev: 'A2', gse: 32, k: 'EGP A1–A2 · BC A1–A2 · GSE 30–35', on: [['cogul', 'y']], eski: 'countable' },
  { id: 'some_any', b: 'isim', ad: 'some / any', ogretir: 'some olumluda ve teklifte, any olumsuz ve soruda; a lot of.', ornek: "There's some milk. Is there any bread?", sev: 'A2', gse: 36, k: 'EGP A1–A2 · BC A1–A2 · GSE 36', on: [['much_many', 'y']], eski: 'countable' },
  { id: 'few_little', b: 'isim', ad: 'a few / a little', ogretir: 'a few / few (sayılabilir), a little / little (sayılamaz).', ornek: 'I have a few friends and a little money.', sev: 'B1', gse: 44, k: 'EGP A2–B1 · GSE B1', on: [['some_any', 'y']], eski: 'countable' },
  { id: 'karsilastirma', b: 'isim', ad: 'bigger than', ogretir: 'Karşılaştırma: kısa sıfata -er, uzun sıfata more; than.', ornek: 'My bag is heavier than yours.', sev: 'A2', gse: 38, k: 'EGP A2 · BC A1–A2 · GSE 38', on: [], eski: 'comparatives' },
  { id: 'enustun', b: 'isim', ad: 'the biggest', ogretir: 'Üstünlük: the -est, the most; düzensizler (good → best).', ornek: 'It is the best film I have seen.', sev: 'A2', gse: 37, k: 'EGP A2 · BC A2 · GSE 36–38', on: [['karsilastirma', 'y']], eski: 'comparatives' },
  { id: 'as_as', b: 'isim', ad: 'as … as', ogretir: 'Eşitlik ve eşitsizlik: as … as, not as … as.', ornek: "He isn't as tall as his brother.", sev: 'B1', gse: 45, k: 'BC B1 (comparatives and superlatives)', on: [['karsilastirma', 'y']], eski: 'comparatives' },
  { id: 'ed_ing', b: 'isim', ad: 'bored / boring', ogretir: '-ed sıfatı hissedileni, -ing sıfatı o hissi veren şeyi anlatır.', ornek: "I'm bored. The film is boring.", sev: 'A2', gse: 38, k: 'BC (adjectives ending -ed and -ing) · GSE 38', on: [], eski: null },
  { id: 'sifat_zarf', b: 'isim', ad: 'quick / quickly', ogretir: 'Sıfat ismi, zarf fiili anlatır: -ly ile zarf yapmak ve good → well.', ornek: 'He is a careful driver. He drives carefully.', sev: 'A2', gse: null, k: 'EGP A2 (manner adverbs) · GSE doğrulanamadı', on: [['ed_ing', 'y']], eski: null, ek: true },
  { id: 'too_enough', b: 'isim', ad: 'too / enough', ogretir: 'too + sıfat (fazla), sıfat + enough (yeterli).', ornek: "It's too hot. He isn't old enough.", sev: 'B1', gse: 46, k: 'EGP A2 · BC B1 (intensifiers: too, enough)', on: [['karsilastirma', 'y']], eski: null },
  { id: 'yer_edat', b: 'isim', ad: 'in / on / at (yer)', ogretir: 'Yer edatları: in (içinde), on (üstünde), at (noktada).', ornek: 'in the box, on the table, at the bus stop', sev: 'A1', gse: 26, k: 'EGP A1 · BC A1 · GSE 26', on: [], eski: 'prepositions' },
  { id: 'zaman_edat', b: 'isim', ad: 'in / on / at (zaman)', ogretir: 'Zaman edatları: at + saat, on + gün, in + ay/yıl/mevsim.', ornek: 'at 5, on Monday, in May', sev: 'A2', gse: 31, k: 'EGP A2 · BC A1–A2 · GSE 31', on: [['yer_edat', 'y']], eski: 'prepositions' },
  { id: 'reflexive', b: 'isim', ad: 'myself / each other', ogretir: 'Dönüşlü zamirler ve each other.', ornek: 'I hurt myself. They love each other.', sev: 'B1', gse: 51, k: 'EGP A2–B1 · GSE 51', on: [['zamir', 'y']], eski: null },

  // ---------- 8. Cümleleri bağlamak ----------
  { id: 'because_so', b: 'bagla', ad: 'because / so / but', ogretir: 'Temel bağlaçlar: neden (because), sonuç (so), zıtlık (but).', ornek: "I stayed home because I was ill, so I missed the class.", sev: 'A2', gse: 33, k: 'EGP A1–A2 · BC B1 (connecting words: cause and effect)', on: [], eski: null },
  { id: 'although_despite', b: 'bagla', ad: 'although / despite', ogretir: 'although + tam cümle; despite / in spite of + isim ya da -ing.', ornek: 'Although it rained, we went out. Despite the rain, …', sev: 'B1', gse: 56, k: 'EGP B1 · BC B2 · GSE 56', on: [['because_so', 'y']], eski: 'linking' },
  { id: 'however', b: 'bagla', ad: 'however / therefore', ogretir: 'Cümleler arası bağlayıcı zarflar: however, therefore, moreover.', ornek: 'It was expensive. However, we bought it.', sev: 'B2', gse: 60, k: 'EGP B1–B2 (discourse markers)', on: [['although_despite', 'y']], eski: 'linking' },
  { id: 'ing_fiil', b: 'bagla', ad: 'enjoy + -ing', ogretir: '-ing alan fiiller: enjoy, finish, avoid, mind; edattan sonra -ing.', ornek: 'I enjoy swimming. She is good at drawing.', sev: 'A2', gse: 37, k: 'EGP A1–B1 · BC A2 · GSE 37', on: [], eski: 'gerund_inf' },
  { id: 'to_fiil', b: 'bagla', ad: 'want + to', ogretir: 'to + fiil alanlar: want, decide, hope, plan; amaç bildiren to.', ornek: 'I want to learn English.', sev: 'A2', gse: 36, k: 'EGP A1 · BC A2 · GSE A2+', on: [], eski: 'gerund_inf' },
  { id: 'ing_to_fark', b: 'bagla', ad: '-ing mi to mu', ogretir: 'İkisini de alan, anlamı değişen fiiller: stop, remember, try, forget.', ornek: 'I stopped smoking. / I stopped to smoke.', sev: 'B1', gse: 49, k: 'GSE 49 (to-infinitive vs. -ing) · EGP B1', on: [['ing_fiil', 'y'], ['to_fiil', 'y']], eski: 'gerund_inf' },
  { id: 'if0_1', b: 'bagla', ad: 'If (0 ve 1)', ogretir: 'Genel gerçek (if + geniş, geniş) ve gerçek olasılık (if + geniş, will).', ornek: "If it rains, I'll stay home.", sev: 'A2', gse: 46, k: 'EGP A2 · BC A2 · GSE 46–47', on: [['ps_olumlu', 'y'], ['will', 'y']], eski: 'conditionals' },
  { id: 'unless', b: 'bagla', ad: 'unless / as long as', ogretir: 'unless (-medikçe), as long as, in case.', ornek: 'Unless you hurry, you will miss the bus.', sev: 'B1', gse: 54, k: 'EGP B1 · GSE 54–55', on: [['if0_1', 'y']], eski: 'conditionals' },
  { id: 'if2', b: 'bagla', ad: 'If (2. tip)', ogretir: 'Hayali şimdi: if + past, would + fiil; If I were you.', ornek: 'If I had money, I would buy a car.', sev: 'B1', gse: 50, k: 'EGP B1 · BC B1 · GSE B1', on: [['if0_1', 'y'], ['past_olumlu', 'y']], eski: 'conditionals' },
  { id: 'if3', b: 'bagla', ad: 'If (3. tip)', ogretir: 'Geçmişe pişmanlık: if + had V3, would have V3.', ornek: 'If I had studied, I would have passed.', sev: 'B1', gse: 58, k: 'EGP B1 · BC B1 · GSE 58', on: [['if2', 'y'], ['past_perfect', 'y']], eski: 'conditionals_ileri' },
  { id: 'karisik_if', b: 'bagla', ad: 'Karışık if', ogretir: 'Geçmiş koşul → şimdiki sonuç (ve tersi).', ornek: "If I had taken the job, I would be rich now.", sev: 'B2', gse: 64, k: 'BC B2 · BC C1', on: [['if3', 'y']], eski: 'conditionals_ileri' },
  { id: 'wish_simdi', b: 'bagla', ad: 'I wish I were', ogretir: 'Şimdiki dilek: wish / if only + past.', ornek: 'I wish I had more time.', sev: 'B1', gse: 54, k: 'GSE 54 · BC B2', on: [['if2', 'y']], eski: 'wish' },
  { id: 'wish_gecmis', b: 'bagla', ad: 'I wish I had…', ogretir: 'Geçmişe pişmanlık: wish + had V3; would ile şikâyet.', ornek: "I wish I hadn't said that.", sev: 'B2', gse: 62, k: 'EGP B2 · BC C1 · GSE 62', on: [['wish_simdi', 'y'], ['past_perfect', 'y']], eski: 'wish' },
  { id: 'who_which', b: 'bagla', ad: 'who / which', ogretir: 'Özneyi niteleyen relative clause: who (insan), which (nesne), that.', ornek: 'The man who lives next door is a doctor.', sev: 'B1', gse: 48, k: 'EGP A2 · BC B2 · GSE 48 · KC (özne relative ilk)', on: [], eski: 'relative' },
  { id: 'nesne_relative', b: 'bagla', ad: 'The book (that) I read', ogretir: 'Nesneyi niteleyen relative clause; that düşebilir.', ornek: 'The film (that) we watched was boring.', sev: 'B1', gse: 48, k: 'EGP A2 (relative pronoun olmadan) · KC (nesne, özneden sonra)', on: [['who_which', 's']], eski: 'relative' },
  { id: 'where_whose', b: 'bagla', ad: 'where / whose', ogretir: 'Yer (where) ve sahiplik (whose) relative clause.', ornek: 'The girl whose bag was stolen…', sev: 'B1', gse: 49, k: 'GSE 49 (whose) · KC (iyelik relative en son)', on: [['nesne_relative', 's']], eski: 'relative' },
  { id: 'non_defining', b: 'bagla', ad: 'Virgüllü relative', ogretir: 'Ek bilgi veren relative clause: virgülle, that kullanılmaz.', ornek: 'My brother, who lives in Ankara, is a teacher.', sev: 'B1', gse: 57, k: 'EGP A2 · GSE 57', on: [['who_which', 'y']], eski: 'relative' },

  // ---------- 9. Edilgen ve aktarım ----------
  { id: 'passive_basit', b: 'edilgen', ad: 'It is made / was built', ogretir: 'Basit edilgen: am/is/are/was/were + V3; by ile yapan.', ornek: 'This phone was made in Korea.', sev: 'B1', gse: 46, k: 'EGP A2 · BC B1 · GSE 46–48', on: [['past_olumlu', 'y']], eski: 'passive' },
  { id: 'passive_zamanlar', b: 'edilgen', ad: 'has been done · will be done', ogretir: 'Bütün zamanlarda ve modallarla edilgen.', ornek: 'The road has been closed. It must be done today.', sev: 'B2', gse: 59, k: 'BC B2 · GSE 52 (present perfect passive), 59 (modal passive)', on: [['passive_basit', 'y'], ['pp_sure', 'y']], eski: 'passive' },
  { id: 'causative', b: 'edilgen', ad: 'have sth done', ogretir: 'İşi başkasına yaptırmak: have/get + nesne + V3.', ornek: 'I had my car repaired.', sev: 'B1', gse: 56, k: 'EGP B2 · GSE 56', on: [['passive_basit', 'y']], eski: 'causative' },
  { id: 'it_is_said', b: 'edilgen', ad: 'It is said that', ogretir: 'Söylenti ve genel kanı: It is said / believed / reported that.', ornek: 'It is said that he is very rich.', sev: 'B2', gse: 67, k: 'GSE 67 (it is believed that)', on: [['passive_zamanlar', 'y']], eski: 'reporting_passive' },
  { id: 'he_is_said', b: 'edilgen', ad: 'He is said to', ogretir: 'Özne başta: He is said to be / to have been.', ornek: 'He is said to have lived in Paris.', sev: 'C1', gse: 69, k: 'GSE 69 (is thought to be)', on: [['it_is_said', 'y']], eski: 'reporting_passive' },
  { id: 'say_tell', b: 'edilgen', ad: 'say / tell', ogretir: 'Aktarma fiilleri: say (something), tell (someone).', ornek: 'She told me that she was busy.', sev: 'A2', gse: 42, k: 'EGP A2 · GSE 42', on: [], eski: 'reported' },
  { id: 'reported_kaydirma', b: 'edilgen', ad: 'Zaman kaydırma', ogretir: 'Dolaylı anlatımda zaman bir geri kayar: is → was, will → would.', ornek: '"I am tired." → He said he was tired.', sev: 'B1', gse: 56, k: 'BC B1 (reported speech, range of tenses) · GSE 56', on: [['say_tell', 'y'], ['past_olumlu', 'y']], eski: 'reported' },
  { id: 'reported_soru', b: 'edilgen', ad: 'He asked if…', ogretir: 'Soru ve emir aktarmak: asked if / whether, told me to.', ornek: 'She asked if I was coming.', sev: 'B2', gse: 60, k: 'EGP B1 · BC B2', on: [['reported_kaydirma', 'y'], ['dolayli_soru', 'y']], eski: 'reported' },

  // ---------- 10. İleri ----------
  { id: 'phrasal_temel', b: 'ileri', ad: 'Phrasal verbs', ogretir: 'Sık phrasal verb\'ler: look after, give up, find out.', ornek: 'She looks after her brother.', sev: 'B1', gse: 46, k: 'EGP A2 · BC A2–B1 · GSE 46–48', on: [], eski: 'phrasal' },
  { id: 'phrasal_ayrilabilir', b: 'ileri', ad: 'turn it off', ogretir: 'Ayrılabilen phrasal verb\'ler; zamir ortaya girer.', ornek: 'Turn it off. (Turn off it değil)', sev: 'B1', gse: 46, k: 'GSE 46 (phrasal verbs with separated object) · BC C1 (splitting)', on: [['phrasal_temel', 'y']], eski: 'phrasal' },
  { id: 'collocation', b: 'ileri', ad: 'make / do / take', ogretir: 'Kalıp kelime öbekleri: make a decision, do research, pay attention.', ornek: 'We need to make a decision.', sev: 'B2', gse: 62, k: 'BC C1 (lexis: collocations)', on: [['phrasal_temel', 'y']], eski: 'collocations' },
  { id: 'on_ek', b: 'ileri', ad: 'un- / dis- / im-', ogretir: 'Olumsuz ön ekler: un-, in-, im-, ir-, il-, dis-, mis-.', ornek: 'happy → unhappy, possible → impossible', sev: 'B1', gse: 48, k: 'GSE 46–50 (prefixes and suffixes)', on: [], eski: 'word_formation' },
  { id: 'son_ek', b: 'ileri', ad: '-ness / -tion / -ful', ogretir: 'Tür değiştiren son ekler: isim, sıfat, zarf yapmak.', ornek: 'decide → decision, care → careful', sev: 'B2', gse: 46, k: 'GSE 46–50 · EGP B1–C1', on: [['on_ek', 'y']], eski: 'word_formation' },
  { id: 'cleft_it', b: 'ileri', ad: 'It was … that', ogretir: 'Vurgu cümlesi: It was X that / who …', ornek: 'It was Ali who called.', sev: 'B2', gse: 59, k: 'GSE 59 (It + be cleft) · EGP C1 (focus)', on: [['who_which', 'y']], eski: 'cleft' },
  { id: 'cleft_what', b: 'ileri', ad: 'What I need is…', ogretir: 'What ile vurgu: What I need is…, All I want is…', ornek: 'What I need is a long holiday.', sev: 'C1', gse: 59, k: 'GSE 59 (What cleft) · EGP C1 (wh-cleft)', on: [['cleft_it', 'y']], eski: 'cleft' },
  { id: 'inversion', b: 'ileri', ad: 'Never have I…', ogretir: 'Olumsuz ifade başa gelince devrik yapı: Never have I, Not only did he.', ornek: 'Never have I seen such a mess.', sev: 'C1', gse: 74, k: 'EGP B2 · BC C1 · GSE 74', on: [['past_perfect', 'y'], ['pp_deneyim', 'y']], eski: 'inversion' },
  { id: 'participle', b: 'ileri', ad: 'Having finished…', ogretir: 'Participle clause: -ing / having V3 / V3 ile kısaltılmış yan cümle.', ornek: 'Having finished the report, she went home.', sev: 'C1', gse: 72, k: 'EGP B2–C1', on: [['ppc', 'y'], ['who_which', 'y']], eski: 'ileri_yapilar' },
  { id: 'subjunctive', b: 'ileri', ad: 'It is essential that he be', ogretir: 'Resmî dilde subjunctive ve ileri yapılar.', ornek: 'It is essential that he be on time.', sev: 'C1', gse: null, k: 'EGP C1', on: [['participle', 'y']], eski: 'ileri_yapilar' },
];

// Kilit kuralı (agac.js, app.js ve testler aynısını kullanır). gecildi(id): görev bitmiş ya da kişinin seviyesinin altında.
export const kilitAcik = (g, gecildi) => g.on.every(([o, tur]) => tur !== 's' || gecildi(o)) || (!!g.eskiOn && gecildi(g.eskiOn));

// Sert okların bilimsel dayanağı (görev ayrıntısında gösterilir)
export const SERT_DAYANAK = {
  soru: 'PJB, P84',
  simdi: 'CRS, PJB',
  gecmis: 'CRS, PJB',
  temel: 'PJB',
  bagla: 'KC',
};
