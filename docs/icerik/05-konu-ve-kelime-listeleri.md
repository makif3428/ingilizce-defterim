# Gelecek içerik için planlama listeleri

Bu dosya bir **plan**dır. Metin, soru ya da örnek cümle yoktur. İçerik yazılırken bu listelerden seçilir.
Hazırlanma: 2026-12-15. Kaynak: mevcut `okuma.js`, `desteler.js`, `mesleki.js`, `sorular.js` ve `agac-veri.js` dosyaları.

## 0. Önce bilinmesi gerekenler

- Mevcut okuma metinleri: A1 6, A2 10, B1 11, B2 11, C1 8 (toplam 46).
- Mevcut kelime desteleri: 26 deste (30'ar kelime). Tekil kelime sayısı: 752.
- Aday kelime listesi `aday-kelimeler.json` dosyasındadır. Mevcut desteler ile karşılaştırılıp ayıklandı (yöntem 4. bölümde).
- Yeni içerik eklenince CLAUDE.md kuralları geçerlidir: Kokoro sesi gerekir, `docs/ses-bekleyen.json` güncellenir, `?v=N` ve `SURUM` artırılır.
- Okuma metni önerilerinde "dilbilgisi odağı" o metinde bol geçecek yapıdır. Sorular için bir fikir verir.
- Türk gençlerine ve aileye yakın temalar seçildi: okul, sınav, Türkiye'de gezi, teknoloji, sağlık, spor, çevre, iş, kültür.

## 1. Okuma konu planı

Her tabloda: başlık (Türkçe), İngilizce başlık fikri, tür, dilbilgisi odağı, 5-8 anahtar kelime.
Mevcut okuma başlıklarıyla çakışan konu alınmadı.

### A2 (27 konu)

| # | Türkçe başlık | İngilizce başlık | Tür | Dilbilgisi odağı | Anahtar kelimeler |
|---|---|---|---|---|---|
| 1 | Okul gezisi: Kapadokya | School trip to Cappadocia | blog | Past Simple, was/were | balloon, cave, guide, camera, sunrise, hotel |
| 2 | Köyde hafta sonu | A weekend in the village | e-posta | Present Simple + Present Continuous | farm, tractor, cow, garden, bake, grandparents |
| 3 | Yeni okuldaki ilk hafta | My first week at a new school | blog | Past Simple, sıfatlar | timetable, classmate, canteen, locker, lesson, shy |
| 4 | Doğum günü daveti | Birthday party invitation | e-posta | will / be going to, zaman edatları | invitation, cake, guest, gift, bring, balloon |
| 5 | Kayıp kedi ilanı | Lost cat poster | ilan | Betimleme, yer edatları | lost, tail, brown, reward, phone number, near |
| 6 | İstanbul'da şehir içi ulaşım | Getting around Istanbul | diyalog | Karşılaştırma (-er, more) | ferry, metro, ticket, crowded, faster, cheaper |
| 7 | Pazar kahvaltısı planı | Sunday breakfast plan | e-posta | some / any, sayılabilir-sayılamaz | cheese, olive, bread, egg, tomato, tea |
| 8 | Spor salonuna üyelik | Joining the gym | diyalog | can / should, Present Simple | membership, trainer, healthy, locker, weights, month |
| 9 | Kampa gidiyoruz | Going camping | e-posta | be going to, must / mustn't | tent, sleeping bag, torch, forest, map, fire |
| 10 | Telefonum şarjsız kaldı | My phone died | hikâye | Past Simple, because / so | battery, charger, plug, message, late, borrow |
| 11 | Çocukken oynadığım oyunlar | Games I played as a child | blog | used to | marbles, hide-and-seek, street, rope, neighbour, laugh |
| 12 | AVM'de bir gün | A day at the shopping centre | blog | too / enough, Present Continuous | jeans, size, queue, cheap, bag, floor |
| 13 | Hafta sonu hava durumu | Weekend weather report | haber | will, hava durumu kelimeleri | sunny, windy, storm, temperature, umbrella, forecast |
| 14 | Ders çalışma programım | My study timetable | e-posta | have to, zaman edatları | revise, exam, homework, schedule, break, subject |
| 15 | Sinemaya gidelim | Let's go to the cinema | diyalog | Let's / Why don't we, öneri | film, ticket, popcorn, seat, comedy, trailer |
| 16 | Hastayım, okula gelemem | I'm ill and can't come to school | e-posta | can't, because, belirtiler | fever, cough, doctor, medicine, rest, absent |
| 17 | Komşunun köpeği | The dog next door | hikâye | Past Continuous | bark, garden, fence, chase, owner, noise |
| 18 | Yaz tatili planlarım | My summer plans | blog | be going to, would like to | beach, plan, swim, grandparents, travel, ticket |
| 19 | İlk yemeğimi pişirdim | Cooking my first meal | hikâye | Sıra sözcükleri, emir cümlesi | boil, pasta, salt, pan, delicious, recipe |
| 20 | Müze ziyareti | A visit to the museum | blog | Past Simple, there was / were | exhibition, ancient, guide, statue, history, ticket |
| 21 | Kitap kulübüne katıl | Join our book club | ilan | Present Simple, can | novel, meeting, library, share, author, free |
| 22 | Arkadaşım taşınıyor | My friend is moving house | e-posta | Present Continuous (gelecek) | box, van, flat, neighbour, move, address |
| 23 | Küçük bir bisiklet kazası | A small accident | hikâye | Past Simple, zarflar | fall, knee, hurt, helmet, careful, bandage |
| 24 | En iyi arkadaşım | My best friend | blog | Sıfatlar, Present Simple | funny, kind, loyal, secret, hobby, trust |
| 25 | Bayram ziyareti | A holiday visit | blog | Present Simple + Past Simple, aile kelimeleri | relatives, sweets, holiday, visit, gift, tradition |
| 26 | Okul kantini menüsü | The school canteen menu | ilan | Sayılabilir isimler, fiyatlar | sandwich, soup, juice, price, menu, queue |
| 27 | Dağda yürüyüş | A hike in the mountains | blog | Past Simple, karşılaştırma | path, mountain, tired, picnic, view, top |

### B1 (27 konu)

| # | Türkçe başlık | İngilizce başlık | Tür | Dilbilgisi odağı | Anahtar kelimeler |
|---|---|---|---|---|---|
| 1 | Üniversite sınavına hazırlık | Preparing for the university exam | blog | Present Perfect, for / since | stress, schedule, mock exam, tutor, revise, motivation |
| 2 | Erasmus başvurusu | Applying for an Erasmus exchange | e-posta | Dolaylı soru, gelecek | application, deadline, scholarship, host university, document, grade |
| 3 | Antalya'da yaz işi | A summer job in Antalya | blog | Past Simple ve Present Perfect farkı | tourist, waiter, shift, tip, season, exhausted |
| 4 | Çok mu oyun oynuyoruz? | Too much gaming? | haber | -ing / to, should | addiction, screen time, limit, parents, balance, habit |
| 5 | Okulda geri dönüşüm kampanyası | A recycling campaign at school | haber | Passive (geniş + geçmiş) | recycle, bin, campaign, waste, volunteer, plastic |
| 6 | Balon turu eleştirisi | Review: a hot-air balloon tour | yorum | Sıfatlar, Past Simple | review, sunrise, pilot, expensive, unforgettable, worth |
| 7 | Kardeşimle kavga | Arguing with my sister | diyalog | should / would, öneri | argue, borrow, privacy, apologise, share, mess |
| 8 | Okul basketbol turnuvası | Our school basketball tournament | haber | Past Simple + Past Continuous, bağlaçlar | tournament, final, score, coach, trophy, crowd |
| 9 | Ödev mi, yapay zekâ mı? | Homework and AI tools | blog | First Conditional, fikir bildirme | cheat, tool, teacher, learn, honest, rule |
| 10 | Köy düğünü | A village wedding | blog | Past Simple, betimleyici sıfatlar | bride, groom, tradition, dance, drum, guest |
| 11 | Deprem hazırlığı | Earthquake preparation at home | ilan | Modallar, emir cümlesi | emergency bag, flashlight, exit, assembly point, drill, water |
| 12 | İnternetten sipariş sorunu | A problem with an online order | e-posta | Şikâyet kalıpları, Past Simple | order, refund, delivery, damaged, receipt, contact |
| 13 | Yurt hayatı | Life in a student dormitory | blog | used to, Present Simple | roommate, curfew, laundry, noise, canteen, homesick |
| 14 | Karadeniz'de yayla gezisi | A trip to the Black Sea highlands | blog | Past Simple, betimleme | plateau, fog, cabin, cheese, hike, tradition |
| 15 | Mahalle bahçesi projesi | A community garden project | haber | Present Perfect + Passive | seed, plant, volunteer, harvest, soil, neighbours |
| 16 | İspanyolca öğrenme yolculuğum | My Spanish journey | blog | Present Perfect Continuous | grammar, vocabulary, practise, app, native speaker, fluent |
| 17 | Konser bileti kuyruğu | Queuing for concert tickets | hikâye | Past Continuous + Past Simple | queue, ticket, crowd, sold out, band, disappointed |
| 18 | Büyükannemin tarifi | Grandma's recipe | blog | Sıra bağlaçları, miktar | ingredient, mix, bake, oven, taste, secret |
| 19 | Sosyal medyada gizlilik | Privacy on social media | haber | should, First Conditional | password, profile, share, stranger, settings, careful |
| 20 | Yarı zamanlı iş ilanı | Part-time job advert: café assistant | ilan | Present Simple, gereklilik ifadeleri | vacancy, experience, shift, apply, salary, team |
| 21 | Mezuniyet günü | Graduation day | hikâye | Past Perfect | ceremony, diploma, proud, speech, tears, memories |
| 22 | Uludağ'da kış tatili | Winter holiday at Uludag | e-posta | Gelecek yapıları | ski, slope, lift, snow, rent, helmet |
| 23 | İki ülke arasında bir aile | A family between two countries | hikâye | used to, Past Perfect | immigrate, culture, language, homesick, tradition, belong |
| 24 | Kantinde şekerli içecek yasağı | Should schools ban sugary drinks? | tartışma | Fikir bildirme, First Conditional | ban, sugar, health, canteen, opinion, vending machine |
| 25 | Okul bilim fuarı | The school science fair | haber | Passive (geçmiş), relative clause | experiment, project, judge, prize, result, volcano |
| 26 | Kayıp bagaj | Lost luggage at the airport | diyalog | Nazik rica, soru kalıpları | luggage, claim, flight, form, delay, reference number |
| 27 | Telefonsuz hafta sonu | A weekend without my phone | blog | wish + Past, First Conditional | notification, silence, boredom, nature, wish, habit |

### B2 (26 konu)

| # | Türkçe başlık | İngilizce başlık | Tür | Dilbilgisi odağı | Anahtar kelimeler |
|---|---|---|---|---|---|
| 1 | Gençlerde artan kaygı | Rising anxiety among teenagers | haber analizi | Passive reporting, çekinceli dil (hedging) | anxiety, pressure, therapy, stigma, coping, exams |
| 2 | Sokak hayvanları ve şehir | Stray animals in cities | makale | 2. ve 3. tip if, olasılık modalleri | stray, shelter, vaccinate, responsibility, policy, coexist |
| 3 | Ege'de sürdürülebilir turizm | Sustainable tourism on the Aegean coast | makale | Passive, isimleştirme | overtourism, locals, footprint, regulate, heritage, income |
| 4 | Kıyafet kiralama ve takas | Renting instead of buying clothes | blog | Karşılaştırma ve zıtlık bağlaçları | rental, sustainable, wardrobe, trend, waste, owner |
| 5 | Uzaktan eğitimin kalıcı etkileri | The lasting effects of remote schooling | makale | Present Perfect, sonuç ifadeleri | remote, gap, motivation, isolation, engagement, platform |
| 6 | Yapay zekâ çevirmenin yerini alır mı? | Will AI replace translators? | makale | Gelecek yapıları, modallar | automate, nuance, profession, accuracy, demand, human |
| 7 | Kentsel dönüşüm kimin yararına? | Urban renewal: who benefits? | haber | Passive, relative clause | demolish, resident, compensation, regeneration, developer, rent |
| 8 | Genç girişimciler | Teen entrepreneurs | profil | Anlatı zamanları (Past Simple/Perfect) | start-up, invest, risk, profit, mentor, launch |
| 9 | Evde gıda israfı | Food waste at home | makale | Miktar belirteçleri, neden-sonuç | surplus, expiry date, landfill, compost, portion, awareness |
| 10 | Spor ruh halini düzeltir mi? | Does exercise really improve mood? | makale | Reporting verbs, hedging | evidence, mood, routine, sleep, sedentary, study |
| 11 | Büyük şehirlerde gürültü kirliliği | Noise pollution in big cities | makale | Neden-sonuç bağlaçları | decibel, exposure, regulation, concentration, insulate, sleep |
| 12 | Sinema mı, dizi platformu mu? | Streaming vs the cinema | görüş yazısı | Zıtlık ve karşılaştırma | subscription, audience, release, theatre, revenue, binge |
| 13 | Dil öğrenmek için geç mi? | Is it too late to learn a language? | makale | Karışık if, modallar | fluency, accent, immersion, exposure, brain, motivation |
| 14 | Ücretsiz staj adil mi? | Unpaid internships: fair or not? | görüş yazısı | Fikir bildirme, concession | exploit, experience, wage, entry-level, network, legal |
| 15 | Küçük bir kasabanın yeniden doğuşu | How a small town reinvented itself | haber | Anlatı zamanları | decline, revive, festival, investment, abandoned, community |
| 16 | Oyun tasarımcısı olmak | Becoming a game designer | röportaj | Dolaylı anlatım | portfolio, prototype, deadline, feedback, studio, engine |
| 17 | Kütüphaneler hâlâ gerekli mi? | Do libraries still matter? | makale | Retorik soru, zıtlık | archive, access, digital, community, borrow, funding |
| 18 | Siber zorbalık ve okullar | Cyberbullying and what schools can do | haber | Passive, zorunluluk modalleri | harassment, victim, report, anonymous, block, awareness |
| 19 | Kuraklık ve suyun geleceği | Drought and the future of water | makale | Future Perfect, Passive | reservoir, shortage, irrigation, rainfall, ration, conserve |
| 20 | Mülakatta ilk izlenim | First impressions in interviews | blog | Çıkarım modalleri (must/can't) | impression, body language, confident, prepare, rapport, bias |
| 21 | Yavaş yaşam akımı | The slow living movement | makale | -ing ve to, karşılaştırma | slow, rush, simplify, mindful, burnout, rhythm |
| 22 | 16 yaşında oy hakkı | Should 16-year-olds vote? | tartışma | Fikir bildirme, if cümleleri | vote, mature, representation, turnout, argument, influence |
| 23 | Uzay turizmi | Space tourism: adventure or excess? | makale | Tahmin ve gelecek | orbit, billionaire, emissions, ticket, experience, regulate |
| 24 | Turşu ve boza: fermantasyon geri dönüyor | Fermented foods: a tradition returns | blog | Passive, relative clause | ferment, bacteria, tradition, jar, gut, probiotic |
| 25 | Kadın sporcular ve yayın süresi | Women's sport and media coverage | haber | Zıtlık, sayı/istatistik dili | coverage, sponsor, inequality, viewers, league, funding |
| 26 | Şehirde bisiklet yolları | Bike lanes: a fair share of the road? | makale | Concession, neden-sonuç | lane, commuter, congestion, safety, infrastructure, subsidy |

### C1 (birkaç öneri) (8 konu)

| # | Türkçe başlık | İngilizce başlık | Tür | Dilbilgisi odağı | Anahtar kelimeler |
|---|---|---|---|---|---|
| 1 | İnternet argosu İngilizceyi nasıl değiştiriyor? | How online slang reshapes English | makale | Participle clause | slang, evolve, register, acronym, linguist, norm |
| 2 | Bağlantılı şehirde yalnızlık | Loneliness in the connected city | deneme | Inversion, cleft cümle | isolation, anonymity, belonging, ritual, gathering, withdraw |
| 3 | Tohum bankaları ve gıda güvenliği | Seed banks and food security | makale | Passive, isimleştirme | seed vault, crop, resilience, biodiversity, famine, preserve |
| 4 | Bilimde tekrar edilebilirlik krizi | The replication crisis in science | makale | Hedging, concession | replicate, bias, peer review, retract, methodology, incentive |
| 5 | Mikro kredi: vaat ve sınırlar | Microfinance: promise and limits | makale | Zıtlık, soyut isimler | borrower, interest, empower, debt, scepticism, outcome |
| 6 | Tarihî yapıların restorasyonu | Restoring heritage buildings | makale | Passive, relative clause | restore, authenticity, facade, conservation, funding, ethic |
| 7 | Yapay zekâ ve yaratıcı eser sahipliği | AI and creative ownership | görüş yazısı | Subjunctive, modallar | copyright, originality, dataset, consent, royalty, ethics |
| 8 | Çevirmenin görünmezliği | The translator's invisibility | deneme | Cleft, inversion | fidelity, nuance, equivalent, loss, voice, convey |

## 2. Dinleme diyalogları planı

Her diyalog 6-10 satırlık kısa konuşma olabilir. Konuşan sayısı ve işlev yeterlidir. Kalıplar kısa işlevsel ifadelerdir.

### A2 (16 diyalog)

| # | Durum | Konuşanlar | İşlev | Hedef kalıplar |
|---|---|---|---|---|
| 1 | Restoranda sipariş | garson + müşteri | Sipariş vermek | Can I have...? / I'd like... / Anything else? / The bill, please |
| 2 | Yol sormak | turist + yerel biri | Yol tarifi | How do I get to...? / Turn left / Go straight on / It's next to... |
| 3 | Telefonla doktor randevusu | resepsiyonist + hasta | Randevu almak | I'd like to make an appointment / What's the problem? / at ten o'clock |
| 4 | Otobüs bileti almak | yolcu + gişe görevlisi | Bilet almak | A return ticket to... / How much is it? / Which platform? |
| 5 | Kıyafet denemek | satıcı + müşteri | Alışveriş | Can I try this on? / Do you have a bigger size? / It's too tight |
| 6 | Otelde giriş | resepsiyonist + misafir | Konaklama | I have a reservation / A single room / What time is breakfast? |
| 7 | Arkadaşla plan yapmak | iki arkadaş | Öneri, kabul, ret | Shall we...? / How about...? / Let's meet at... / Sorry, I can't |
| 8 | Telefonda hasta olduğunu bildirmek | öğrenci + öğretmen | Mazeret bildirmek | I'm calling because... / I have a fever / I can't come |
| 9 | Yeni komşuyla tanışmak | iki komşu | Tanışma | Nice to meet you / Where are you from? / I live in... |
| 10 | Okul kantininde | iki öğrenci | Yemek seçimi | What do you want? / I'll have... / Do you like...? |
| 11 | Hava durumu sohbeti | iki arkadaş | Hava anlatmak | What's the weather like? / It's raining / Take an umbrella |
| 12 | Eve geç gelince | çocuk + anne | Özür, açıklama | I'm sorry I'm late / I missed the bus / Where were you? |
| 13 | Hediye seçmek | iki arkadaş | Fikir sormak | What about...? / She likes... / It's too expensive |
| 14 | Kayıp eşya bürosu | yolcu + görevli | Eşya tarif etmek | I've lost my... / What does it look like? / It's black |
| 15 | Spor salonuna kayıt | görevli + yeni üye | Kayıt, fiyat | How much is it a month? / Can I pay by card? / What time do you open? |
| 16 | Pazarda alışveriş | satıcı + müşteri | Fiyat sormak | How much is a kilo? / Half a kilo, please / That's too much |

### B1 (16 diyalog)

| # | Durum | Konuşanlar | İşlev | Hedef kalıplar |
|---|---|---|---|---|
| 1 | İş görüşmesi | işveren + aday | İş mülakatı | Tell me about yourself / My strengths are... / I have experience in... |
| 2 | Yanlış ürün şikâyeti | müşteri + müşteri hizmetleri | Şikâyet etmek | I'd like to make a complaint / It doesn't work / I'd like a refund |
| 3 | Otelde oda sorunu | misafir + resepsiyon | Sorun çözmek | There's a problem with... / Could you change...? / I'm afraid... |
| 4 | Kiralık daire bakmak | kiracı + emlakçı | Kiralama | How much is the rent? / Is it furnished? / Is there a deposit? |
| 5 | Ders seçimi danışmanlığı | öğrenci + danışman | Tavsiye istemek | What would you advise? / You should consider... / I'm interested in... |
| 6 | Randevu erteleme | iki iş arkadaşı | Randevu değiştirmek | Could we move...? / Would Friday suit you? / I'm afraid I can't make it |
| 7 | Havaalanında check-in | yolcu + görevli | Seyahat | Window or aisle? / Any luggage? / Boarding gate |
| 8 | Eczanede | müşteri + eczacı | Sağlık | I've got a sore throat / How often should I take it? / twice a day |
| 9 | Telefon yasağı tartışması | iki öğrenci | Fikir bildirmek | In my opinion... / I don't agree / That's a good point |
| 10 | Arkadaşa dert anlatmak | iki arkadaş | Tavsiye vermek | If I were you... / Why don't you...? / I know how you feel |
| 11 | Müzede bilet ve rehber | turist + gişe | Turist bilgisi | Is there a student discount? / a guided tour / opening hours |
| 12 | Kütüphaneden kitap almak | öğrenci + kütüphaneci | Hizmet almak | I'd like to borrow... / When is it due? / Can I renew it? |
| 13 | Araba kiralama | müşteri + ofis | Kiralama | driving licence / full tank / insurance |
| 14 | Grup projesinde görev paylaşımı | üç öğrenci | Planlama | I'll take care of... / Who's going to...? / deadline |
| 15 | Banka hesabı açmak | müşteri + memur | Banka işlemi | open an account / ID / interest rate |
| 16 | Telefon tamircisinde | müşteri + teknisyen | Tamir | cracked screen / How long will it take? / How much will it cost? |

### B2 (16 diyalog)

| # | Durum | Konuşanlar | İşlev | Hedef kalıplar |
|---|---|---|---|---|
| 1 | Maaş pazarlığı | çalışan + yönetici | Pazarlık etmek | I'd like to discuss my salary / In view of... / I was hoping for... |
| 2 | Toplantıda fikir ayrılığı | üç iş arkadaşı | Nazikçe karşı çıkmak | I see your point, but... / Let me play devil's advocate / a compromise |
| 3 | Gönüllülük röportajı | gazeteci + gönüllü | Röportaj | What motivated you? / Looking back... / It taught me... |
| 4 | Ev sahibiyle anlaşmazlık | kiracı + ev sahibi | Şikâyet ve müzakere | I'm afraid there's been a misunderstanding / I'd appreciate it if... |
| 5 | Konferansta soru-cevap | konuşmacı + katılımcı | Soru sormak, yanıtlamak | Could you elaborate on...? / That's a fair question / To what extent...? |
| 6 | Uçuş iptali | yolcu + havayolu temsilcisi | Sorun çözmek | compensation / rebook / It's beyond our control |
| 7 | Tez danışmanıyla görüşme | öğrenci + hoca | Akademik danışma | I'm struggling with... / Have you considered...? / narrow down |
| 8 | Zor müşteriyi yatıştırmak | çalışan + müşteri | Gerginliği azaltmak | I completely understand / Let me see what I can do / We apologise for the inconvenience |
| 9 | Sunum sonrası sorular | sunucu + yönetici | Sunum yapmak | To sum up... / As you can see... / Moving on to... |
| 10 | Sağlık sigortası bilgisi | müşteri + danışman | Sigorta | cover / excess / pre-existing condition |
| 11 | Plastik yasağı tartışması | iki arkadaş | Tartışma | On the one hand... / It's a double-edged sword / I'd argue that... |
| 12 | Yeni şehre taşınma deneyimi | iki arkadaş | Deneyim paylaşmak | It took me a while to get used to... / What struck me was... |
| 13 | Staj sonu geri bildirimi | stajyer + yönetici | Geri bildirim | strengths / areas to improve / constructive |
| 14 | Radyoda gençler ve para | sunucu + uzman | Tartışma programı | Could you put that in perspective? / budgeting |
| 15 | Grupta iş yapmayan arkadaş | iki öğrenci | Nazikçe yüzleşmek | I wanted to raise something / I feel that... / a fair share |
| 16 | Garanti kapsamı | müşteri + servis | Garanti, tamir | covered under warranty / wear and tear |

## 3. Dilbilgisi boşlukları

Karşılaştırma: Konu ağacındaki 93 görev ve `KONULAR` içindeki 32 konu, standart A1-B2 müfredatıyla (English Grammar Profile tarzı başlıklar) karşılaştırıldı.
Ağaç zaten güçlü: zamanlar, modallar, if cümleleri, passive, reported speech, relative clause, collocation var. Eksikler çoğunlukla "küçük ama sık" yapılardır.
Not: Kontrol görev adlarına ve açıklamalarına bakılarak yapıldı. Soru bankasında dağınık soru olabilir. Eklemeden önce `pratik_ek*.js` içinde ara.

Durum: **Yok** = ağaçta görev yok. **İnce** = var ama tek görevde geçiyor, kapsam dar.

### A1: eksik ya da ince konular (9)

| # | Konu | Durum | Not |
|---|---|---|---|
| 1 | have got | Yok (görev) | I have got a bike / Has she got a car? Havuzda 3 dağınık soru var |
| 2 | this / that / these / those | Yok (görev) | Gösterme sıfat ve zamirleri; birkaç soru ve ders örneğinde dağınık geçiyor |
| 3 | Sıfat ve sıfat sırası | Yok | Sıfat isimden önce gelir; a big red car |
| 4 | İyelik zamirleri (mine, yours) | İnce | my ile mine farkı |
| 5 | Saat, tarih, sayılar | Yok | What time is it? / on the 5th of May |
| 6 | Hareket edatları (to, from, into, across) | Yok | go to, come from, walk across |
| 7 | like / love / hate + -ing | İnce | Sevme fiilleri ve -ing |
| 8 | There was / There were | İnce | there is ile birlikte geçmişi |
| 9 | Can / can't ile izin ve rica | İnce | Can I open the window? |

### A2: eksik ya da ince konular (14)

| # | Konu | Durum | Not |
|---|---|---|---|
| 1 | Tarz zarfları (-ly) ve sıfat-zarf farkı | Yok | quick / quickly, good / well, fast / hard |
| 2 | Zarf karşılaştırması | Yok | faster, more carefully |
| 3 | Belgisiz zamirler (someone, anything, nobody) | İnce | some/any ile birlikte |
| 4 | a lot of / lots of / enough / plenty of | İnce | Miktar belirteçleri |
| 5 | Zaman bağlaçları (when, before, after, as soon as) | Yok | Zaman cümlecikleri |
| 6 | Nazik rica ve öneri (Could you...? / Shall we...? / Would you like...?) | İnce | Günlük iletişim kalıpları |
| 7 | want / would like + kişi + to | Yok | I want you to come |
| 8 | both / either / neither | Yok | İki şey arasında seçim ve onay |
| 9 | one / ones | Yok | Which one? The red one. |
| 10 | Edat+ -ing (good at, interested in) | Yok | Sıfat/fiil + edat birleşimleri |
| 11 | like (benzer) ve as | Yok | What is it like? / She works as a nurse |
| 12 | need to / needn't, be able to | İnce | can yerine be able to |
| 13 | so / neither + yardımcı (So do I) | Yok | Kısa onay ve katılma |
| 14 | Sayılabilir kalıplar (a piece of, a bottle of) | Yok | Sayılamayanları saymak |

### B1: eksik ya da ince konular (18)

| # | Konu | Durum | Not |
|---|---|---|---|
| 1 | Reported commands ve requests | İnce | He told me to wait. `reported_soru` (B2) görevi "told me to"yu anlatıyor ama sorular soru aktarmaya ağırlık veriyor; B1'de ayrı görev yok |
| 2 | Fiil + nesne + to (tell, ask, allow, want) | Yok | She asked me to help |
| 3 | let / make / help + fiil | Yok | Bare infinitive kalıpları |
| 4 | so / such ... that, sonuç cümlesi | Yok | too/enough ile birlikte |
| 5 | Amaç cümlesi (to, in order to, so that) | Yok | Neden yaptığını anlatmak |
| 6 | had better, would rather, it's time | Yok | Tavsiye ve tercih kalıpları |
| 7 | be supposed to, be allowed to | Yok | Kural ve beklenti |
| 8 | both ... and / either ... or / neither ... nor | Yok | İkili bağlaçlar |
| 9 | Edat + -ing (before leaving, instead of) | Yok | Gerund + edat |
| 10 | Passive + modal, get-passive | İnce | must be done / get fixed |
| 11 | Gelecek zaman cümlecikleri (when, until, as soon as + Present) | Yok | Gelecek için Present kullanımı |
| 12 | all / every / each / none | Yok | Belirleyiciler |
| 13 | Derece zarfları (quite, rather, fairly, really) | Yok | Sıfat ve zarf güçlendirme |
| 14 | look / seem / sound / feel + sıfat | Yok | Algı fiilleri |
| 15 | Past Perfect Continuous | Yok | had been -ing |
| 16 | Edatlı relative clause (the man I spoke to) | İnce | Edat sona gider |
| 17 | Sıfat+edat ve fiil+edat birlikteliği (depend on, afraid of) | İnce | Bağımlı edatlar |
| 18 | Question tags (derin pratik) ve negatif sorular | İnce | Tek görev var |

### B2: eksik ya da ince konular (15)

| # | Konu | Durum | Not |
|---|---|---|---|
| 1 | Koşul alternatifleri (provided that, in case, as long as, otherwise) | İnce | unless dışında kalanlar |
| 2 | Gelecekte geçmiş (was going to, would) | Yok | Planlanıp olmayan şeyler |
| 3 | Karşılaştırma ileri (the more... the more, much/far + comparative) | Yok | Çifte karşılaştırma |
| 4 | Reported speech ileri (suggest, admit, deny, accuse ... of) | İnce | Reporting verbs ve kalıpları |
| 5 | Passive ileri (have/get, passive infinitive, being done) | İnce | Causative ile bağlı |
| 6 | Reduced relative clause (the man standing there) | Yok | Participle ile kısaltma |
| 7 | Zıtlık bağlaçları (whereas, while, nevertheless, nonetheless) | İnce | however dışında kalanlar |
| 8 | Vurgu: do/does/did (I did tell you) | Yok | Güçlendirme |
| 9 | Ellipsis ve yerine koyma (so, do so, not) | Yok | Tekrardan kaçınmak |
| 10 | Whatever / whenever / wherever / however | Yok | -ever sözcükleri |
| 11 | Zarfların yeri (only, even, just, hardly) | Yok | Cümle içindeki sıra |
| 12 | Soyut isim ve isimleştirme | Yok | Fiilden isim türetme, formal dil |
| 13 | Modal ileri (needn't have, was able to, could have) | İnce | Geçmiş modallar zaten var |
| 14 | Yönlendirme ifadeleri (discourse markers: on the whole, as for) | Yok | Konuşma ve yazma bağlayıcıları |
| 15 | Sayı ve sıklık ifadeleri (a number of, the majority of) | Yok | Miktar kalıpları |

Öneri: Önce B1 ve A2 tablolarındaki "Yok" satırlarından 8-10 görev seç. Bunlar günlük kullanımda en sık geçenlerdir.

## 4. Kelime deste önerileri

> Koordinatör notu: Aday kelimelerin seviyeleri ajanın kendi bilgisinden geliyor, bir seviye listesiyle karşılaştırılmadı. Bazıları bir üst seviyeye ait olabilir (ör. B1'de itinerary, voyage, whereas, throughout daha çok B2). Deste yazılmadan önce her kelimenin seviyesi CEFR-J listesinden (03-kaynaklar.md) ya da Oxford/EVP'ye bakılarak (yalnız kontrol için, kopyalamadan) doğrulanmalı. Mevcut destelerle çakışma 2026-12-16'da betikle yeniden kontrol edildi: çakışma 0, desteler arası tekrar 0.

Yöntem (kopya kontrolü):
- `desteler.js` ve `mesleki.js` içindeki tüm destelerden 752 tekil kelime/kalıp çıkarıldı (küçük harf).
- Her aday kelime bununla karşılaştırıldı. Çekimli hâl de sayıldı (-s, -es, -ed, -ing, -ies ve karşılığı).
- Aynı kelime iki aday deste ya da iki seviye arasında tekrarlanmadı.
- Çakışan aday kelimeler listeden atıldı (yaklaşık 260 aday elendi). Deste sayıları bu yüzden değişiktir.
- Kontrol soru dosyalarında (`pratik_ek*.js`) yapılmadı; yalnız deste kelimelerine bakıldı.
- Sıfat/kelime türü kısaltmaları: n = isim, v = fiil, adj = sıfat, adv = zarf, phr = kalıp. `prep` (edat) ve `conj` (bağlaç) de geçer.
- Her deste en çok 40 kelime. Destede 30 kelime olacağı için listeden 30 seçilir; sıklığı yüksek olanlar tercih edilir.
- Tam makine okunur sürüm: `docs/icerik/aday-kelimeler.json`.

### A2: 10 deste, 358 aday kelime

**Hava, doğa ve hayvanlar** (37)

weather (n), sunny (adj), cloudy (adj), windy (adj), snow (n), forest (n), river (n), lake (n), mountain (n), beach (n), island (n), hill (n), field (n), farm (n), tree (n), flower (n), grass (n), bird (n), fish (n), horse (n), cow (n), sheep (n), rabbit (n), insect (n), wild (adj), pet (n), cool (adj), freezing (adj), foggy (adj), sky (n), sun (n), moon (n), star (n), rock (n), sand (n), cave (n), waterfall (n)

**Şehir, binalar ve yol tarifi** (32)

bridge (n), road (n), crossing (n), roundabout (n), museum (n), library (n), bank (n), castle (n), church (n), mosque (n), square (n), supermarket (n), bakery (n), cinema (n), theatre (n), stadium (n), factory (n), village (n), town (n), capital (n), centre (n), straight (adv), opposite (adv), behind (adv), between (adv), near (adv), cross (v), turn (v), pavement (n), traffic lights (phr), post office (phr), bus stop (phr)

**Hobiler, spor ve boş zaman** (38)

hobby (n), sport (n), team (n), match (n), player (n), coach (n), race (n), win (v), lose (v), score (v), concert (n), band (n), guitar (n), paint (v), draw (v), photograph (n), camera (n), chess (n), swim (v), jog (v), climb (v), skate (v), ski (v), cycle (v), dance (v), sing (v), magazine (n), novel (n), comic (n), club (n), practice (v), competition (n), gym (n), pool (n), court (n), prize (n), fan (n), puzzle (n)

**Giyim ve görünüş** (32)

jacket (n), coat (n), jeans (n), shirt (n), dress (n), skirt (n), sweater (n), shoes (n), boots (n), socks (n), hat (n), scarf (n), gloves (n), belt (n), pocket (n), wear (v), tight (adj), loose (adj), fashion (n), tall (adj), slim (adj), beard (n), curly (adj), blond (adj), glasses (n), bag (n), umbrella (n), watch (n), ring (n), necklace (n), smart (adj), casual (adj)

**Okul ve eğitim** (40)

lesson (n), mark (n), grade (n), pupil (n), classroom (n), university (n), term (n), history (n), geography (n), science (n), maths (n), language (n), notebook (n), pencil (n), ruler (n), project (n), learn (v), study (v), answer (v), correct (v), spell (v), copy (v), timetable (n), break (n), playground (n), lecture (n), scholarship (n), blackboard (n), whiteboard (n), desk (n), textbook (n), certificate (n), diploma (n), kindergarten (n), primary (adj), secondary (adj), principal (n), memorise (v), underline (v), tick (v)

**Telefon, internet ve iletişim** (40)

mobile (n), message (n), text (v), email (n), keyboard (n), mouse (n), file (n), link (n), app (n), photo (n), video (n), chat (v), send (v), receive (v), reply (v), number (n), address (n), printer (n), laptop (n), tablet (n), headphones (n), speaker (n), click (v), type (v), voicemail (n), contact (n), ringtone (n), wifi (n), inbox (n), spam (n), folder (n), browser (n), webcam (n), microphone (n), remote control (phr), television (n), radio (n), podcast (n), emoji (n), selfie (n)

**Tatil, otel ve seyahat hazırlığı** (40)

hotel (n), hostel (n), reservation (n), room (n), single (adj), double (adj), reception (n), suitcase (n), tourist (n), flight (n), airport (n), depart (v), stay (v), visit (v), sunbathe (v), pack (v), cancel (v), customs (n), currency (n), insurance (n), camp (v), tent (n), swimsuit (n), sunscreen (n), sandals (n), sunglasses (n), postcard (n), brochure (n), ticket office (phr), tourist office (phr), round trip (phr), one-way (adj), cabin (n), deck (n), harbour (n), lifeguard (n), campsite (n), sleeping bag (phr), rucksack (n), travel agent (phr)

**Sık zarflar ve işlevsel kelimeler** (38)

already (adv), yet (adv), still (adv), soon (adv), later (adv), early (adv), late (adv), suddenly (adv), quickly (adv), slowly (adv), carefully (adv), easily (adv), probably (adv), perhaps (adv), maybe (adv), really (adv), quite (adv), almost (adv), together (adv), alone (adv), everywhere (adv), anywhere (adv), nowhere (adv), instead (adv), anyway (adv), also (adv), either (adv), both (adv), each (adj), every (adj), another (adj), other (adj), whole (adj), else (adv), forever (adv), recently (adv), exactly (adv), especially (adv)

**Sık fiiller** (30)

begin (v), finish (v), decide (v), forget (v), remember (v), choose (v), change (v), believe (v), hope (v), carry (v), drop (v), hit (v), invite (v), keep (v), offer (v), pay (v), prepare (v), push (v), pull (v), sell (v), shout (v), smile (v), throw (v), touch (v), wait (v), wake (v), wash (v), describe (v), discuss (v), notice (v)

**Aile, kutlama ve ilişkiler** (31)

cousin (n), uncle (n), aunt (n), grandparents (n), nephew (n), niece (n), relative (n), partner (n), boyfriend (n), girlfriend (n), wedding (n), birthday (n), party (n), guest (n), gift (n), present (n), invitation (n), celebrate (v), holiday (n), tradition (n), festival (n), greet (v), hug (v), kiss (v), thank (v), congratulate (v), wish (v), surprise (n), secret (n), promise (n), lucky (adj)

### B1: 10 deste, 385 aday kelime

**Seyahat, turizm ve kültür** (31)

tourism (n), destination (n), attraction (n), resort (n), excursion (n), itinerary (n), fare (n), voyage (n), cruise (n), ferry (n), border (n), visa (n), tour (n), overseas (adv), local (adj), traditional (adj), ancient (adj), historic (adj), cuisine (n), custom (n), heritage (n), monument (n), ruins (n), landscape (n), scenery (n), peaceful (adj), accommodation (n), cottage (n), backpacker (n), guidebook (n), hospitality (n)

**Sağlık, tıp ve spor** (40)

allergy (n), flu (n), stomach ache (phr), vitamin (n), calorie (n), muscle (n), bone (n), recover (v), cure (v), heal (v), sprain (v), bruise (n), ambulance (n), dentist (n), fitness (n), stamina (n), stretch (v), unhealthy (adj), chemist (n), surgeon (n), therapist (n), check-up (n), waiting room (phr), wound (n), bandage (n), plaster (n), crutch (n), wheelchair (n), blood pressure (phr), pulse (n), throat (n), lung (n), skin (n), spine (n), joint (n), sore (adj), dizzy (adj), sick (adj), pregnant (adj), breathe (v)

**Yemek, mutfak ve restoran** (40)

bake (v), roast (v), grill (v), chop (v), mix (v), stir (v), pour (v), serve (v), taste (v), flavour (n), sour (adj), bitter (adj), raw (adj), frozen (adj), leftovers (n), portion (n), appetiser (n), starter (n), waiter (n), takeaway (n), pan (n), barbecue (n), casserole (n), stew (n), soup (n), salad (n), pasta (n), dough (n), flour (n), sugar (n), butter (n), cream (n), yoghurt (n), vinegar (n), garlic (n), onion (n), herb (n), spice (n), sauce (n), toast (n)

**Ev, mahalle ve yaşam** (40)

landlord (n), tenant (n), flat (n), apartment (n), neighbourhood (n), suburb (n), district (n), basement (n), attic (n), balcony (n), garage (n), lift (n), stairs (n), heating (n), electricity (n), repair (v), decorate (v), messy (adj), spacious (adj), cramped (adj), cosy (adj), move in (phr), move out (phr), deposit (n), lease (n), housework (n), vacuum (v), dust (n), wardrobe (n), cupboard (n), sofa (n), armchair (n), carpet (n), curtain (n), wallpaper (n), ceiling (n), roof (n), chimney (n), fence (n), freezer (n)

**Haber, medya ve sosyal medya** (40)

journalist (n), edition (n), episode (n), series (n), documentary (n), advert (n), celebrity (n), influencer (n), follower (n), profile (n), comment (n), trend (n), viral (adj), rumour (n), gossip (n), fake (adj), source (n), opinion (n), audience (n), viewer (n), stream (v), publish (v), censor (v), tabloid (n), editor (n), columnist (n), reporter (n), correspondent (n), press (n), newspaper (n), weather forecast (phr), sitcom (n), trailer (n), sequel (n), subtitles (n), leak (n), hoax (n), clickbait (n), algorithm (n), notification (n)

**Alışveriş, hizmet ve şikâyet** (37)

warranty (n), sale (n), assistant (n), cashier (n), trolley (n), basket (n), return (v), damaged (adj), faulty (adj), credit card (phr), packaging (n), product (n), quality (n), compare (v), recommend (v), stall (n), checkout (n), second-hand (adj), overpriced (adj), instalment (n), purchase (n), shopper (n), retailer (n), wholesale (n), in stock (phr), sold out (phr), on sale (phr), special offer (phr), gift wrap (phr), shopping list (phr), window shopping (phr), customer service (phr), cashpoint (n), wallet (n), purse (n), coin (n), note (n)

**Kişilik, davranış ve duygular** (39)

stubborn (adj), creative (adj), cheerful (adj), moody (adj), embarrassed (adj), disappointed (adj), furious (adj), curious (adj), determined (adj), mature (adj), sensible (adj), sociable (adj), blame (v), outgoing (adj), easy-going (adj), bossy (adj), greedy (adj), mean (adj), foolish (adj), wise (adj), brave (adj), calm (adj), cruel (adj), gentle (adj), humble (adj), arrogant (adj), sensitive (adj), thoughtful (adj), trustworthy (adj), talkative (adj), imaginative (adj), energetic (adj), pessimistic (adj), open-minded (adj), hard-working (adj), bad-tempered (adj), frightened (adj), amazed (adj), delighted (adj)

**Ulaşım, trafik ve yolculuk** (40)

commute (v), traffic jam (phr), licence (n), pedestrian (n), passenger (n), driver (n), engine (n), petrol (n), tyre (n), brake (n), accident (n), speed (n), fine (n), parking (n), motorway (n), junction (n), route (n), departure (n), arrival (n), terminal (n), gate (n), boarding (n), aisle (n), public transport (phr), subway (n), tram (n), taxi (n), seatbelt (n), helmet (n), zebra crossing (phr), speed limit (phr), park (v), overtake (v), reverse (v), steering wheel (phr), bonnet (n), windscreen (n), number plate (phr), breakdown (n), mechanic (n)

**Okul, iş ve gelecek planları** (38)

profession (n), talent (n), vacancy (n), internship (n), graduate (v), dream (n), plan (n), develop (v), manage (v), organise (v), freelance (adj), shift (n), workplace (n), staff (n), teamwork (n), referee (n), cover letter (phr), job offer (phr), sack (v), dismiss (v), strike (n), union (n), pay rise (phr), self-employed (adj), loss (n), expense (n), sales (n), accountant (n), engineer (n), architect (n), electrician (n), plumber (n), technician (n), secretary (n), receptionist (n), cleaner (n), farmer (n), pilot (n)

**Bağlaçlar ve işlevsel ifadeler** (40)

although (conj), however (adv), therefore (adv), besides (adv), otherwise (adv), unless (conj), while (conj), whereas (conj), despite (prep), during (prep), throughout (prep), within (prep), without (prep), towards (prep), among (prep), in fact (phr), at least (phr), at first (phr), by the way (phr), on purpose (phr), by accident (phr), in advance (phr), for example (phr), in addition (phr), in the end (phr), as a result (phr), so far (phr), from now on (phr), meanwhile (adv), nevertheless (adv), furthermore (adv), moreover (adv), consequently (adv), instead of (phr), as soon as (phr), as long as (phr), in case (phr), even if (phr), so that (phr), in order to (phr)

### B2: 10 deste, 364 aday kelime

**Soyut isimler ve fikirler** (34)

benefit (n), risk (n), impact (n), effect (n), consequence (n), cause (n), reason (n), proof (n), assumption (n), concept (n), principle (n), approach (n), solution (n), challenge (n), opportunity (n), factor (n), aspect (n), issue (n), tendency (n), pattern (n), context (n), viewpoint (n), claim (n), conclusion (n), debate (n), response (n), reaction (n), influence (n), limit (n), contrast (n), dimension (n), framework (n), potential (n), sequence (n)

**Hukuk, güvenlik ve suç** (32)

crime (n), criminal (n), witness (n), suspect (n), trial (n), prison (n), victim (n), robbery (n), theft (n), fraud (n), violence (n), arrest (v), accuse (v), guilty (adj), innocent (adj), lawyer (n), judge (n), law (n), rule (n), regulation (n), illegal (adj), legal (adj), right (n), duty (n), permit (n), ban (v), enforce (v), security (n), surveillance (n), threat (n), alarm (n), punish (v)

**Toplum, yönetim ve kamu hizmetleri** (40)

government (n), vote (v), parliament (n), minister (n), mayor (n), council (n), tax (n), unemployment (n), immigration (n), community (n), society (n), population (n), reform (n), public (adj), authority (n), service (n), charity (n), donate (v), propose (v), oppose (v), constitution (n), dictatorship (n), monarchy (n), republic (n), diplomat (n), embassy (n), treaty (n), sanction (n), peace (n), army (n), soldier (n), civil (adj), majority (n), racism (n), equality (n), gender (n), human rights (phr), freedom (n), corruption (n), bribe (n)

**Psikoloji ve davranış** (36)

anxiety (n), motivation (n), confidence (n), habit (n), behaviour (n), personality (n), emotion (n), mood (n), memory (n), concentrate (v), distract (v), mental (adj), emotional (adj), rational (adj), instinct (n), impulse (n), obsession (n), addiction (n), burnout (n), guilt (n), fear (n), pressure (n), struggle (v), cope (v), overcome (v), suffer (v), admire (v), resent (v), tolerate (v), hesitate (v), self-esteem (n), coping (n), mindset (n), frustration (n), grief (n), loneliness (n)

**Sanat, kültür ve eğlence** (37)

exhibition (n), gallery (n), sculpture (n), painting (n), portrait (n), masterpiece (n), artist (n), author (n), poet (n), poem (n), plot (n), character (n), scene (n), director (n), cast (n), soundtrack (n), genre (n), review (n), critic (n), performance (n), stage (n), rehearsal (n), orchestra (n), composer (n), lyrics (n), album (n), architecture (n), design (n), style (n), inspire (v), imagine (v), entertain (v), amusing (adj), moving (adj), dull (adj), brilliant (adj), original (adj)

**Teknoloji ve yenilik** (40)

invention (n), gadget (n), software (n), hardware (n), network (n), database (n), digital (adj), automatic (adj), artificial (adj), robot (n), data (n), hacker (n), upgrade (v), function (n), feature (n), interface (n), cloud (n), wireless (adj), remote (adj), advanced (adj), cutting-edge (adj), breakthrough (n), prototype (n), operate (v), process (v), artificial intelligence (phr), machine learning (phr), encryption (n), bandwidth (n), server (n), code (n), program (v), debug (v), bug (n), glitch (n), wearable (n), drone (n), satellite (n), automation (n), microchip (n)

**Akademik hayat ve araştırma** (33)

research (n), questionnaire (n), sample (n), result (n), finding (n), analysis (n), method (n), thesis (n), essay (n), assignment (n), seminar (n), tutor (n), professor (n), faculty (n), campus (n), tuition (n), enrol (v), academic (adj), theoretical (adj), practical (adj), reference (n), citation (n), draft (n), edit (v), evaluate (v), examine (v), investigate (v), define (v), illustrate (v), bibliography (n), plagiarism (n), journal (n), abstract (n)

**Çevre, enerji ve şehirleşme** (35)

greenhouse (n), wildfire (n), renewable (adj), landfill (n), endangered (adj), supply (n), rural (adj), infrastructure (n), housing (n), congestion (n), preserve (v), damage (v), carbon (n), carbon footprint (phr), erosion (n), glacier (n), sea level (phr), ozone (n), hazardous (adj), contamination (n), sewage (n), compost (n), organic (adj), pesticide (n), fertiliser (n), irrigation (n), harvest (n), crop (n), livestock (n), reserve (n), national park (phr), nuclear (adj), turbine (n), geothermal (adj), skyscraper (n)

**Üst düzey fiiller** (40)

acquire (v), adapt (v), adjust (v), affect (v), aim (v), allow (v), appear (v), arise (v), attract (v), avoid (v), combine (v), consider (v), contribute (v), deny (v), depend (v), deserve (v), determine (v), discover (v), distinguish (v), encourage (v), ensure (v), establish (v), expose (v), extend (v), gather (v), generate (v), indicate (v), involve (v), maintain (v), neglect (v), obtain (v), occur (v), predict (v), prevent (v), promote (v), recognise (v), reflect (v), reject (v), remain (v), replace (v)

**Üst düzey sıfatlar ve zarflar** (37)

significant (adj), considerable (adj), substantial (adj), essential (adj), crucial (adj), vital (adj), obvious (adj), apparent (adj), evident (adj), likely (adj), unlikely (adj), reluctant (adj), eager (adj), willing (adj), aware (adj), capable (adj), flexible (adj), rigid (adj), vague (adj), precise (adj), brief (adj), complex (adj), controversial (adj), relevant (adj), suitable (adj), appropriate (adj), temporary (adj), permanent (adj), nearly (adv), hardly (adv), barely (adv), merely (adv), gradually (adv), eventually (adv), apparently (adv), absolutely (adv), entirely (adv)

## 5. Phrasal verb ve collocation adayları (B1-B2)

Not: Mevcut `b1_phrasal` destesi ve diğer desteler ile çakışanlar ayıklandı (örnek: pick up, put on, find out, set up, run out of, deal with, rely on).

### Phrasal verb (B1) (11)

| # | İfade | Türkçe anlam |
|---|---|---|
| 1 | come up with | (fikir) bulmak |
| 2 | cut down on | azaltmak |
| 3 | get along with | iyi geçinmek |
| 4 | get up | kalkmak |
| 5 | give back | geri vermek |
| 6 | hand in | teslim etmek |
| 7 | hang out | takılmak |
| 8 | hold on | beklemek, tutunmak |
| 9 | keep up with | ayak uydurmak |
| 10 | show off | gösteriş yapmak |
| 11 | try out | denemek |

### Phrasal verb (B2) (24)

| # | İfade | Türkçe anlam |
|---|---|---|
| 1 | back up | desteklemek; yedeklemek |
| 2 | bring about | neden olmak |
| 3 | call off | iptal etmek |
| 4 | carry out | yürütmek, yerine getirmek |
| 5 | come down with | (hastalığa) yakalanmak |
| 6 | cut off | kesmek, ayırmak |
| 7 | drop out of | (okulu/kursu) bırakmak |
| 8 | face up to | yüzleşmek |
| 9 | fall apart | dağılmak |
| 10 | get away with | yanına kâr kalmak |
| 11 | get round to | (sonunda) fırsat bulup yapmak |
| 12 | go through | yaşamak, geçirmek; incelemek |
| 13 | look into | araştırmak, incelemek |
| 14 | look up to | saygı duymak, örnek almak |
| 15 | make out | seçmek, anlamak |
| 16 | pass away | vefat etmek |
| 17 | pull off | başarmak (zor işi) |
| 18 | put up with | katlanmak |
| 19 | run into | rastlamak |
| 20 | stand for | anlamına gelmek; savunmak |
| 21 | take up | (hobi/iş) edinmek; yer kaplamak |
| 22 | walk out on | terk etmek |
| 23 | wear out | aşındırmak; çok yormak |
| 24 | wipe out | yok etmek |

### Kalıp / collocation (B1) (19)

| # | İfade | Türkçe anlam |
|---|---|---|
| 1 | make a decision | karar vermek |
| 2 | make progress | ilerleme kaydetmek |
| 3 | make an effort | çaba göstermek |
| 4 | take a risk | risk almak |
| 5 | take advantage of | yararlanmak |
| 6 | take responsibility | sorumluluk almak |
| 7 | do research | araştırma yapmak |
| 8 | do your best | elinden geleni yapmak |
| 9 | pay attention | dikkat etmek |
| 10 | have a look | bir göz atmak |
| 11 | catch a cold | üşütmek |
| 12 | save time | zaman kazanmak |
| 13 | waste money | para israf etmek |
| 14 | break the rules | kuralı çiğnemek |
| 15 | tell the truth | doğruyu söylemek |
| 16 | get in touch | bağlantı kurmak |
| 17 | run a business | iş yürütmek |
| 18 | miss the bus | otobüsü kaçırmak |
| 19 | give advice | tavsiye vermek |

### Kalıp / collocation (B2) (17)

| # | İfade | Türkçe anlam |
|---|---|---|
| 1 | raise awareness | farkındalık yaratmak |
| 2 | meet a deadline | teslim tarihine yetişmek |
| 3 | reach a conclusion | sonuca varmak |
| 4 | draw attention to | dikkat çekmek |
| 5 | play a role in | rol oynamak |
| 6 | take into account | dikkate almak |
| 7 | have an impact on | etkisi olmak |
| 8 | keep track of | takip etmek |
| 9 | run the risk of | riskine girmek |
| 10 | make a living | geçimini sağlamak |
| 11 | lose touch with | bağını kaybetmek |
| 12 | set a good example | iyi örnek olmak |
| 13 | reach an agreement | anlaşmaya varmak |
| 14 | heavy traffic / heavy rain | yoğun trafik / sağanak (heavy ile) |
| 15 | strong coffee / strong wind | sert kahve / sert rüzgâr (strong ile) |
| 16 | a serious illness | ciddi hastalık |
| 17 | a fierce debate | kızgın tartışma |

Toplam: 71 ifade.

## 6. Kısa özet ve sıralama önerisi

1. Okuma: A2 ve B1 için ilk 10'ar konu (Türkiye temaları öncelikli).
2. Dinleme: Şu an dinleme bölümü yoksa önce A2 diyalogları (restoran, yol sorma, otel).
3. Dilbilgisi: B1 "Yok" satırları (reported commands, fiil+nesne+to, amaç cümlesi, zaman cümlecikleri).
4. Kelime: Her seviyeden 3 deste ile başla. Her deste 30 kelime, ses gerekecek.
5. Phrasal verb: B1 ve B2 listelerinden 30'ar ifadelik iki deste.
