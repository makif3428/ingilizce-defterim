# 01 - İçerik Envanteri

Tarih: 2026-12-15. Salt okunur sayım. Rakamlar betikle çıkarıldı, tahmin değil.
Kaynak durumu: çalışma kopyası (git'te henüz birleşmemiş değişiklikler dahil). Başka oturumlar aynı dosyalarda çalışıyor, birkaç soru oynayabilir.

Küçük uyarı: `CLAUDE.md` "SBS_SORULAR şu an boş" diyor. Bu doğru değil. `sbs_sorular.js` içinde 180 soru var.

## 0. Tek bakışta

| Ne | Sayı |
|---|---|
| Okuma metni | 46 (144 anlama sorusu) |
| Günlük havuz (günlük çalışma + görevler) | 1056 soru = 711 (`TUM_SORULAR`) + 345 (`agac-sorular.js`) |
| SBS (seviye sınavı) havuzu, ayrı | 180 soru |
| Mesleki dil havuzu, ayrı | 106 soru (hepsi B1) |
| Görev dersindeki "Kendin dene" soruları, ayrı | 186 (puana sayılmaz) |
| Görev sayısı | 93 (89'unda 20'den az soru var) |
| Kelime | 780 satır, 752 tekil kelime (30'luk 26 deste) |
| Dinle-yaz havuzu (soru cümlelerinden) | 610 cümle |
| Diyalog / dinleme anlama içeriği | yok |

Günlük havuz seviye dağılımı: A1 200, A2 202, B1 299, B2 212, C1 143.
Günlük havuz tür dağılımı: şıklı 558 (%53), yazmalı 310 (%29), çeviri 188 (%18).

---

## 1. Okuma (`okuma.js`, `OKUMALAR`)

Kelime ve karakter sayıları köşeli parantezler (`[kalıp]`) çıkarılarak sayıldı. Kelime = boşlukla ayrılmış parça.

| Seviye | Metin | Soru (toplam) | Kelime ort / min / maks | Karakter ort / min / maks | 1500 karakter üstü |
|---|---|---|---|---|---|
| A1 | 6 | 18 | 67 / 63 / 71 | 336 / 287 / 361 | 0 |
| A2 | 10 | 32 | 101 / 74 / 162 | 511 / 364 / 810 | 0 |
| B1 | 11 | 35 | 125 / 87 / 240 | 703 / 456 / 1429 | 0 |
| B2 | 11 | 35 | 144 / 90 / 237 | 901 / 536 / 1498 | 0 |
| C1 | 8 | 24 | 154 / 146 / 161 | 1056 / 1005 / 1116 | 0 |
| **Toplam** | **46** | **144** | | | **0** |

- Her metinde 3 soru var. Yalnız 6 metinde (A2: 2, B1: 2, B2: 2) 4 soru var.
- Her metinde yaklaşık 5 kalıp (`kaliplar`) işaretli; kalıba dokununca Türkçe anlamı çıkıyor ve "Kelimelerime ekle" düğmesi var.
- 1500 karakter: parantezsiz sayımla 1500'ü aşan metin yok (en uzunu B2'de 1498). Parantezli ham metinle B2'de 2 metin 1500'ü biraz geçiyor. Son commit "uzun B2 metinleri 1500 altına" bunun içindi; sınır, Gemini kaldırılmadan önce `ing-yapay-zeka` fonksiyonundaki `kisalt(metin, 1500)` çağrısından geliyordu. 1200 karakter üstü metin: B1'de 2, B2'de 2.
- Okuma sayfasında metnin tamamı için "Metni dinle" ve "Yavaş" düğmeleri var (`sayfaOkuma`, köşeli parantezsiz metin okunur); kalıplarda da ayrı ses düğmesi var.

Başlıklar (id: başlık):
- **A1**: a1_1: My family; a1_2: At the market; a1_3: My day; a1_4: The morning ferry; a1_5: At the sports centre; a1_6: The bookshop cat
- **A2**: a2_1: A new neighbour; a2_2: A rainy Saturday; a2_3: Message from a friend; a2_4: My first job interview; a2_5: The lost backpack; a2_6: Moving to Bristol; a2_7: Grandma's first smartphone; a2_8: Cycling in Amsterdam; a2_9: My first day at the office; a2_10: A simple plan to save money
- **B1**: b1_1: Patch notes; b1_2: Working from home; b1_3: A review: The Blue Café; b1_4: Learning to drive; b1_5: Travelling by night train; b1_6: A healthier morning routine; b1_7: A second life for old phones; b1_8: Starting a small bookshop; b1_9: Weekends at the animal shelter; b1_10: Lessons from my summer internship; b1_11: Why old stone bridges still stand
- **B2**: b2_1: Why we procrastinate; b2_2: The four-day week; b2_3: The hidden cost of fast fashion; b2_4: The paradox of too much choice; b2_5: From weekend hobby to business; b2_6: Cooling down concrete cities; b2_7: Are algorithms shrinking our curiosity?; b2_8: The quiet benefits of boredom; b2_9: Tourism beyond the summer rush; b2_10: Is a cashless society worth the convenience?; b2_11: Does a university degree still prepare us for work?
- **C1**: c1_1: The promise of sponge cities; c1_2: Reading climate history in ice; c1_3: Algorithms at the interview table; c1_4: Who should keep ancient artefacts?; c1_5: Measuring progress beyond GDP; c1_6: When a language falls silent; c1_7: The decline of the third place; c1_8: The dilemma of deep-sea mining

---

## 2. Soru havuzu

### 2.1 Dosya dosya

`t` = tür. `mc` şıklı, `yaz` yazmalı, `cevir` Türkçe -> İngilizce çeviri, `sira` kelime sıralama (yalnız SBS).

| Dosya / kaynak | Toplam | A1 | A2 | B1 | B2 | C1 | mc | yaz | cevir | sira |
|---|---|---|---|---|---|---|---|---|---|---|
| sorular.js SEVIYE_TESTI | 40 | 8 | 8 | 8 | 8 | 8 | 40 | 0 | 0 | 0 |
| sorular.js PRATIK | 120 | 28 | 24 | 24 | 32 | 12 | 96 | 24 | 0 | 0 |
| pratik_ek.js (EK) | 96 | 0 | 48 | 48 | 0 | 0 | 76 | 20 | 0 | 0 |
| pratik_ek2.js (EK2) | 131 | 69 | 0 | 0 | 62 | 0 | 80 | 51 | 0 | 0 |
| pratik_ek3.js (EK3) | 63 | 0 | 0 | 0 | 0 | 63 | 54 | 9 | 0 | 0 |
| pratik_ek4.js (EK4) | 165 | 35 | 30 | 30 | 40 | 30 | 99 | 66 | 0 | 0 |
| ceviri.js (CEVIRI) | 96 | 0 | 24 | 24 | 32 | 16 | 0 | 0 | 96 | 0 |
| **TUM_SORULAR (yukarıdakilerin toplamı)** | **711** | 140 | 134 | 134 | 174 | 129 | 415 | 200 | 96 | 0 |

`pratik_ek5.js` yeni soru eklemiyor. `YAZMALI` listesi 30 şıklı soruyu aynı kimlikle yazmalıya çeviriyor (`sorular.js` içinde `yazmaliyaCevir`). Bu yüzden dosya tablosundaki mc/yaz toplamları (445/170) ile `TUM_SORULAR` (415/200) 30 farklı.

| Dosya | Toplam | A1 | A2 | B1 | B2 | C1 | mc | yaz | cevir | sira |
|---|---|---|---|---|---|---|---|---|---|---|
| agac-sorular.js (görev soruları, havuza girer) | 345 | 60 | 68 | 165 | 38 | 14 | 143 | 110 | 92 | 0 |
| mesleki.js MESLEKI_SORULAR (ayrı sayfa) | 106 | 0 | 0 | 106 | 0 | 0 | 98 | 8 | 0 | 0 |
| sbs_sorular.js SBS_SORULAR (yalnız seviye sınavı) | 180 | 12 | 42 | 42 | 42 | 42 | 153 | 0 | 0 | 27 |

- `agac-dersler.js` "dene" soruları: 93 ders x 2 = 186 şıklı soru. Puana ve istatistiğe girmez, havuza girmez.
- `agac-esleme.js`: soru kimliğini göreve bağlayan 787 satır. Bunların 76'sı SBS kimliği (`sA1g1` gibi); görev havuzuna girmez. SBS soruları görevlere bilerek konmuyor.
- `agac-veri.js`: görev tanımları, soru değil.
- Çift kimlik yok (`TUM_SORULAR`, `YENI_SORULAR`, mesleki arasında çakışma 0).
- Günlük çalışma havuzu (`HAVUZ`) = `TUM_SORULAR` + `agac-sorular.js`. Mesleki ve SBS ayrı.

SBS ayrıntı (gramer / kelime / cümle kurma): A1 5/4/3 = 12; A2, B1, B2, C1 her biri 16/14/12 = 42. Sınav 8 gramer + 6 kelime + 6 cümle kuruyor, yani A1 havuzu (12) bir sınav için bile yetmez; ama A1 sınavı normal akışta kullanılmıyor.

### 2.2 Konu x seviye x sayı (`KONULAR`, 33 konu)

Her konunun tek bir seviyesi var. "Görev+" sütunu: o konuya bağlı görevler için yazılmış `agac-sorular.js` soruları. Konuya bağlı olmayan görevlerin (14 görev) soruları en alttaki satırda. Günlük havuz = `TUM` + `Görev+`.
Konu soru sayısı 15'in altında olan yok. En azı 17 (word_formation). Ama tür dengesi zayıf konular var, bunlar "Not" sütununda.

| Konu id | Ad | Sev | TUM | mc | yaz | cevir | Görev+ | Havuz | Not |
|---|---|---|---|---|---|---|---|---|---|
| tobe | To be (am / is / are) | A1 | 20 | 13 | 7 | 0 | 2 | 22 | çeviri yok |
| present_simple | Geniş zaman (Present Simple) | A1 | 20 | 12 | 8 | 0 | 11 | 31 | çeviri yok |
| articles | A / an / the | A1 | 20 | 6 | 14 | 0 | 11 | 31 | çeviri yok |
| there_plural | There is / are, çoğullar | A1 | 20 | 11 | 9 | 0 | 1 | 21 | çeviri yok |
| possessive | İyelik (my, his, 's) | A1 | 20 | 13 | 7 | 0 | 2 | 22 | çeviri yok |
| prepositions | In / on / at (zaman, yer) | A1 | 20 | 4 | 16 | 0 | 2 | 22 | çeviri yok |
| sorular | Soru kelimeleri | A1 | 20 | 4 | 16 | 0 | 10 | 30 | çeviri yok |
| past_simple | Geçmiş zaman (Past Simple) | A2 | 23 | 10 | 9 | 4 | 12 | 35 |  |
| present_continuous | Şimdiki zaman (Present Continuous) | A2 | 22 | 11 | 7 | 4 | 15 | 37 |  |
| comparatives | Karşılaştırma (-er / the -est) | A2 | 23 | 12 | 7 | 4 | 9 | 32 |  |
| countable | Much / many / some / any | A2 | 22 | 14 | 4 | 4 | 8 | 30 |  |
| future | Will / be going to | A2 | 22 | 13 | 5 | 4 | 9 | 31 |  |
| modals | Can / have to / must / should | A2 | 22 | 16 | 2 | 4 | 10 | 32 | yazmalı az (2) |
| present_perfect | Present Perfect | B1 | 23 | 14 | 5 | 4 | 9 | 32 |  |
| past_continuous | Past Continuous | B1 | 22 | 13 | 5 | 4 | 1 | 23 |  |
| conditionals | If cümleleri (0, 1, 2) | B1 | 23 | 14 | 5 | 4 | 9 | 32 |  |
| passive | Edilgen yapı (Passive) | B1 | 22 | 13 | 5 | 4 | 3 | 25 |  |
| gerund_inf | -ing mi to mu? | B1 | 22 | 16 | 2 | 4 | 11 | 33 | yazmalı az (2) |
| relative | Who / which / that / where / whose | B1 | 22 | 16 | 2 | 4 | 16 | 38 | yazmalı az (2) |
| conditionals_ileri | 3. tip ve karışık if cümleleri | B2 | 22 | 13 | 5 | 4 | 2 | 24 |  |
| reported | Dolaylı anlatım (Reported Speech) | B2 | 22 | 12 | 6 | 4 | 10 | 32 |  |
| modals_past | Must have / should have / can't have | B2 | 22 | 13 | 5 | 4 | 12 | 34 |  |
| used_to | Used to / be used to | B2 | 22 | 11 | 7 | 4 | 1 | 23 |  |
| linking | Although / despite / however | B2 | 22 | 14 | 4 | 4 | 4 | 26 |  |
| phrasal | Phrasal verbs | B2 | 22 | 12 | 6 | 4 | 10 | 32 |  |
| causative | Have something done | B2 | 22 | 13 | 5 | 4 | 0 | 22 |  |
| wish | Wish / if only | B2 | 22 | 12 | 6 | 4 | 0 | 22 |  |
| inversion | Devrik yapı (Inversion) | C1 | 24 | 17 | 3 | 4 | 0 | 24 | yazmalı az (3) |
| collocations | Kelime öbekleri (Collocations) | C1 | 20 | 17 | 3 | 0 | 0 | 20 | yazmalı az (3); çeviri yok; %85 şıklı |
| cleft | Vurgu cümleleri (It was … that / What …) | C1 | 21 | 13 | 4 | 4 | 4 | 25 |  |
| reporting_passive | It is said that / He is said to | C1 | 21 | 13 | 4 | 4 | 7 | 28 |  |
| word_formation | Kelime türetme | C1 | 17 | 13 | 4 | 0 | 4 | 21 | çeviri yok; %76 şıklı |
| ileri_yapilar | İleri yapılar | C1 | 24 | 17 | 3 | 4 | 0 | 24 | yazmalı az (3) |
| (konusuz görevler) | zamir, emir, siklik, would_like, ... 14 görev | karışık | 0 | | | | 140 | 140 | `gorev_<id>` konusuyla |

Seviye başına konu sayısı: A1 7, A2 6, B1 6, B2 8, C1 6. İki konuda tek bir soru kendi konusunun seviyesinden farklı (`conditionals_ileri` ve `modals_past`'te birer C1 sorusu). Mesleki soruların hepsi `sev: 'B1'`.

Mesleki konular: `mes_genel` 44 soru (39 mc, 5 yaz), `mes_eee` 62 soru (59 mc, 3 yaz).

---

## 3. Görevler (`agac-veri.js`, 93 görev)

Soru -> görev eşlemesi (`agac.js`, satır 47-55): `TUM_SORULAR`'daki her soru için önce `ESLEME[soruId]`, yoksa görevin `eski` alanı soru `konu`'suyla aynı olan ilk görev. Sonra `agac-sorular.js` soruları kendi `gorev` alanıyla ekleniyor. Her soru tek bir göreve gider, çift sayılmaz (toplam 711 + 345 = 1056). Bir tur `TUR_BOYU = 10` soru; geçmek için %80 (8/10).

Seviyeye göre görev sayısı ve soru: A1 18 görev / 197 soru; A2 24 / 256; B1 32 / 366; B2 13 / 150; C1 6 / 87.
- Tam 10 soruyu olan görev: **60**. 11 ya da daha az: 68. 20 ve üstü: yalnız 4 (`causative` 22, `phrasal_temel` 22, `collocation` 20, `inversion` 24).
- Bir tur 10 soru çektiği için havuzu 10 olan görevde her deneme **aynı 10 soru** (yalnız sırası karışır). Ezberlenir.
- Yazmalı soru 0 olan: `there_is`, `where_whose`, `participle`. Yazmalı 1 olan: `when_while`, `will_going_fark`, `must_have_to`, `as_as`, `ing_fiil`, `if2`.
- Şıklı oranı %80 ve üstü: `there_is`, `where_whose`, `collocation`, `participle`.
- Her görevin 4-5 ders kartı ve 2 "dene" sorusu var (93 dersin hepsi var, 461 kart).

| Bölüm | Id | Görev | Sev | Soru | Eski+Yeni | mc | yaz | çevir | İşaret |
|---|---|---|---|---|---|---|---|---|---|
| Temeller | be_olumlu | am / is / are | A1 | 12 | 12+0 | 9 | 3 | 0 | <20 |
| Temeller | be_olumsuz_soru | isn't / Are you…? | A1 | 10 | 8+2 | 4 | 4 | 2 | <20, tam 10 |
| Temeller | cogul | Çoğul -s | A1 | 11 | 11+0 | 2 | 9 | 0 | <20 |
| Temeller | there_is | There is / are | A1 | 10 | 9+1 | 9 | 0 | 1 | <20, tam 10, yaz az |
| Temeller | iyelik_sifat | my / your / his | A1 | 12 | 12+0 | 7 | 5 | 0 | <20 |
| Temeller | iyelik_s | Ali's · its / it's | A2 | 10 | 8+2 | 6 | 3 | 1 | <20, tam 10 |
| Temeller | zamir | I / me · he / him | A1 | 10 | 0+10 | 5 | 3 | 2 | <20, tam 10 |
| Temeller | emir | Emir cümlesi | A1 | 10 | 0+10 | 5 | 3 | 2 | <20, tam 10 |
| Soru ve olumsuz | soru_kelime | what / where / who | A1 | 12 | 12+0 | 1 | 11 | 0 | <20 |
| Soru ve olumsuz | how_soru | How many / How often | A2 | 10 | 8+2 | 4 | 6 | 0 | <20, tam 10 |
| Soru ve olumsuz | gecmis_soru | Where did you go? | A2 | 10 | 2+8 | 5 | 2 | 3 | <20, tam 10 |
| Soru ve olumsuz | question_tag | …, isn't it? | B1 | 10 | 0+10 | 5 | 3 | 2 | <20, tam 10 |
| Soru ve olumsuz | dolayli_soru | Can you tell me where…? | B1 | 10 | 0+10 | 5 | 3 | 2 | <20, tam 10 |
| Şimdiki zamanlar | ps_olumlu | I work · she works | A1 | 11 | 11+0 | 5 | 6 | 0 | <20 |
| Şimdiki zamanlar | ps_olumsuz_soru | don't / Does he…? | A1 | 10 | 9+1 | 7 | 2 | 1 | <20, tam 10 |
| Şimdiki zamanlar | siklik | always / usually | A1 | 10 | 0+10 | 5 | 3 | 2 | <20, tam 10 |
| Şimdiki zamanlar | pc | I am playing | A1 | 18 | 18+0 | 7 | 7 | 4 | <20 |
| Şimdiki zamanlar | ps_pc_fark | Geniş mi şimdiki mi | A2 | 10 | 4+6 | 5 | 3 | 2 | <20, tam 10 |
| Şimdiki zamanlar | pc_gelecek | I'm meeting him tomorrow | A2 | 10 | 1+9 | 6 | 2 | 2 | <20, tam 10 |
| Geçmişi anlatmak | was_were | was / were | A1 | 10 | 2+8 | 6 | 2 | 2 | <20, tam 10 |
| Geçmişi anlatmak | past_olumlu | worked · went | A2 | 13 | 13+0 | 3 | 8 | 2 | <20 |
| Geçmişi anlatmak | past_olumsuz_soru | didn't / Did you…? | A2 | 10 | 6+4 | 4 | 4 | 2 | <20, tam 10 |
| Geçmişi anlatmak | past_cont | I was sleeping | A2 | 10 | 9+1 | 4 | 4 | 2 | <20, tam 10 |
| Geçmişi anlatmak | when_while | when / while | A2 | 13 | 13+0 | 10 | 1 | 2 | <20, yaz az |
| Geçmişi anlatmak | used_to | used to | B1 | 10 | 9+1 | 3 | 5 | 2 | <20, tam 10 |
| Geçmişi anlatmak | be_used_to | be used to + -ing | B2 | 13 | 13+0 | 8 | 3 | 2 | <20 |
| Geçmişi anlatmak | pp_deneyim | Have you ever…? | A2 | 10 | 8+2 | 5 | 3 | 2 | <20, tam 10 |
| Geçmişi anlatmak | pp_sure | for / since · just / yet | B1 | 12 | 12+0 | 7 | 3 | 2 | <20 |
| Geçmişi anlatmak | ps_pp_fark | Geçmiş mi present perfect mi | B1 | 10 | 3+7 | 5 | 3 | 2 | <20, tam 10 |
| Geçmişi anlatmak | ppc | I've been waiting | B1 | 10 | 0+10 | 5 | 3 | 2 | <20, tam 10 |
| Geçmişi anlatmak | past_perfect | had + V3 | B1 | 10 | 0+10 | 5 | 3 | 2 | <20, tam 10 |
| Geçmişi anlatmak | would_aliskanlik | would (eskiden) | B1 | 10 | 0+10 | 5 | 3 | 2 | <20, tam 10 |
| Gelecek | going_to | be going to | A1 | 10 | 9+1 | 5 | 2 | 3 | <20, tam 10 |
| Gelecek | will | will | A2 | 10 | 9+1 | 5 | 3 | 2 | <20, tam 10 |
| Gelecek | will_going_fark | will mi going to mu | B1 | 10 | 3+7 | 7 | 1 | 2 | <20, tam 10, yaz az |
| Gelecek | future_cont | I'll be working | B2 | 10 | 0+10 | 5 | 3 | 2 | <20, tam 10 |
| Gelecek | future_perfect | I'll have finished | B2 | 10 | 0+10 | 5 | 3 | 2 | <20, tam 10 |
| Modallar | can | can / could | A1 | 10 | 5+5 | 5 | 3 | 2 | <20, tam 10 |
| Modallar | would_like | I'd like | A1 | 10 | 0+10 | 5 | 3 | 2 | <20, tam 10 |
| Modallar | must_have_to | must / have to | A2 | 12 | 12+0 | 9 | 1 | 2 | <20, yaz az |
| Modallar | should | should | A2 | 10 | 5+5 | 5 | 3 | 2 | <20, tam 10 |
| Modallar | might_may | might / may | B1 | 10 | 0+10 | 5 | 3 | 2 | <20, tam 10 |
| Modallar | cikarim | must be / can't be | B1 | 10 | 0+10 | 5 | 3 | 2 | <20, tam 10 |
| Modallar | modal_gecmis | must have / might have | B2 | 14 | 14+0 | 8 | 3 | 3 | <20 |
| Modallar | should_have | should have | B1 | 10 | 8+2 | 5 | 2 | 3 | <20, tam 10 |
| İsim ve karşılaştırma | a_an | a / an | A1 | 11 | 11+0 | 3 | 8 | 0 | <20 |
| İsim ve karşılaştırma | the | the | A2 | 10 | 8+2 | 2 | 6 | 2 | <20, tam 10 |
| İsim ve karşılaştırma | artikelsiz | Artikelsiz kullanım | B1 | 10 | 1+9 | 6 | 2 | 2 | <20, tam 10 |
| İsim ve karşılaştırma | much_many | much / many | A2 | 10 | 9+1 | 5 | 3 | 2 | <20, tam 10 |
| İsim ve karşılaştırma | some_any | some / any | A2 | 10 | 7+3 | 6 | 3 | 1 | <20, tam 10 |
| İsim ve karşılaştırma | few_little | a few / a little | B1 | 10 | 6+4 | 5 | 3 | 2 | <20, tam 10 |
| İsim ve karşılaştırma | karsilastirma | bigger than | A2 | 12 | 12+0 | 5 | 5 | 2 | <20 |
| İsim ve karşılaştırma | enustun | the biggest | A2 | 10 | 8+2 | 5 | 3 | 2 | <20, tam 10 |
| İsim ve karşılaştırma | as_as | as … as | B1 | 10 | 3+7 | 6 | 1 | 3 | <20, tam 10, yaz az |
| İsim ve karşılaştırma | too_enough | too / enough | B1 | 10 | 0+10 | 5 | 3 | 2 | <20, tam 10 |
| İsim ve karşılaştırma | yer_edat | in / on / at (yer) | A1 | 10 | 8+2 | 2 | 6 | 2 | <20, tam 10 |
| İsim ve karşılaştırma | zaman_edat | in / on / at (zaman) | A2 | 12 | 12+0 | 2 | 10 | 0 | <20 |
| İsim ve karşılaştırma | reflexive | myself / each other | B1 | 10 | 0+10 | 5 | 3 | 2 | <20, tam 10 |
| Cümleleri bağlamak | because_so | because / so / but | A2 | 10 | 0+10 | 5 | 3 | 2 | <20, tam 10 |
| Cümleleri bağlamak | although_despite | although / despite | B1 | 16 | 16+0 | 10 | 3 | 3 | <20 |
| Cümleleri bağlamak | however | however / therefore | B2 | 10 | 6+4 | 4 | 3 | 3 | <20, tam 10 |
| Cümleleri bağlamak | ing_fiil | enjoy + -ing | A2 | 13 | 13+0 | 10 | 1 | 2 | <20, yaz az |
| Cümleleri bağlamak | to_fiil | want + to | A2 | 10 | 7+3 | 5 | 3 | 2 | <20, tam 10 |
| Cümleleri bağlamak | ing_to_fark | -ing mi to mu | B1 | 10 | 2+8 | 5 | 2 | 3 | <20, tam 10 |
| Cümleleri bağlamak | if0_1 | If (0 ve 1) | A2 | 11 | 11+0 | 5 | 4 | 2 | <20 |
| Cümleleri bağlamak | unless | unless / as long as | B1 | 10 | 1+9 | 6 | 2 | 2 | <20, tam 10 |
| Cümleleri bağlamak | if2 | If (2. tip) | B1 | 12 | 12+0 | 9 | 1 | 2 | <20, yaz az |
| Cümleleri bağlamak | if3 | If (3. tip) | B1 | 14 | 14+0 | 9 | 3 | 2 | <20 |
| Cümleleri bağlamak | karisik_if | Karışık if | B2 | 10 | 8+2 | 4 | 2 | 4 | <20, tam 10 |
| Cümleleri bağlamak | wish_simdi | I wish I were | B1 | 11 | 11+0 | 6 | 3 | 2 | <20 |
| Cümleleri bağlamak | wish_gecmis | I wish I had… | B2 | 11 | 11+0 | 6 | 3 | 2 | <20 |
| Cümleleri bağlamak | who_which | who / which | B1 | 10 | 7+3 | 5 | 3 | 2 | <20, tam 10 |
| Cümleleri bağlamak | nesne_relative | The book (that) I read | B1 | 10 | 4+6 | 5 | 3 | 2 | <20, tam 10 |
| Cümleleri bağlamak | where_whose | where / whose | B1 | 10 | 10+0 | 8 | 0 | 2 | <20, tam 10, yaz az |
| Cümleleri bağlamak | non_defining | Virgüllü relative | B1 | 10 | 3+7 | 5 | 3 | 2 | <20, tam 10 |
| Edilgen ve aktarım | passive_basit | It is made / was built | B1 | 15 | 15+0 | 9 | 3 | 3 | <20 |
| Edilgen ve aktarım | passive_zamanlar | has been done · will be done | B2 | 10 | 7+3 | 5 | 3 | 2 | <20, tam 10 |
| Edilgen ve aktarım | causative | have sth done | B1 | 22 | 22+0 | 13 | 5 | 4 |  |
| Edilgen ve aktarım | it_is_said | It is said that | B2 | 10 | 3+7 | 5 | 3 | 2 | <20, tam 10 |
| Edilgen ve aktarım | he_is_said | He is said to | C1 | 18 | 18+0 | 11 | 3 | 4 | <20 |
| Edilgen ve aktarım | say_tell | say / tell | A2 | 10 | 3+7 | 5 | 3 | 2 | <20, tam 10 |
| Edilgen ve aktarım | reported_kaydirma | Zaman kaydırma | B1 | 12 | 11+1 | 4 | 4 | 4 | <20 |
| Edilgen ve aktarım | reported_soru | He asked if… | B2 | 10 | 8+2 | 5 | 2 | 3 | <20, tam 10 |
| İleri | phrasal_temel | Phrasal verbs | B1 | 22 | 22+0 | 12 | 6 | 4 |  |
| İleri | phrasal_ayrilabilir | turn it off | C1 | 10 | 0+10 | 5 | 3 | 2 | <20, tam 10 |
| İleri | collocation | make / do / take | B2 | 20 | 20+0 | 17 | 3 | 0 |  |
| İleri | on_ek | un- / dis- / im- | B1 | 10 | 6+4 | 5 | 3 | 2 | <20, tam 10 |
| İleri | son_ek | -ness / -tion / -ful | B2 | 11 | 11+0 | 8 | 3 | 0 | <20 |
| İleri | cleft_it | It was … that | B2 | 11 | 11+0 | 6 | 3 | 2 | <20 |
| İleri | cleft_what | What I need is… | C1 | 12 | 8+4 | 5 | 3 | 4 | <20 |
| İleri | inversion | Never have I… | C1 | 24 | 24+0 | 17 | 3 | 4 |  |
| İleri | participle | Having finished… | C1 | 10 | 10+0 | 9 | 0 | 1 | <20, tam 10, yaz az |
| İleri | subjunctive | It is essential that he be | C1 | 13 | 13+0 | 7 | 3 | 3 | <20 |

---

## 4. Kelime desteleri (`desteler.js`, `mesleki.js`)

26 deste, her biri 30 kelime = 780 satır. 752 tekil kelime (küçük harfli). 17 kelime iki ayrı seviyede geçiyor (ör. tired A1/A2, meeting A2/B1, budget B1/B2). 139 kelime çok sözcüklü (phrasal verb, deyim). Her kelimede örnek cümle var (eksik yok).

| Seviye | Deste (genel) | Deste (mesleki) | Satır | Tekil kelime (genel) | Tekil kelime (genel + mesleki) |
|---|---|---|---|---|---|
| A1 | 2 | 0 | 60 | 60 | 60 |
| A2 | 6 | 0 | 180 | 178 | 178 |
| B1 | 6 | 3 | 270 | 178 | 261 |
| B2 | 4 | 2 | 180 | 120 | 180 |
| C1 | 3 | 0 | 90 | 90 | 90 |
| **Toplam** | 21 | 5 | 780 | | 752 (tekil) |

Deste listesi:

| Deste id | Seviye | Tür | Ad | Kelime |
|---|---|---|---|---|
| a1_temel | A1 | genel | Aile, zaman ve renkler | 30 |
| a1_gunluk | A1 | genel | Yemek, ev ve şehir | 30 |
| a2_ev | A2 | genel | Ev ve günlük hayat | 30 |
| a2_yemek | A2 | genel | Yemek ve alışveriş | 30 |
| a2_seyahat | A2 | genel | Seyahat ve ulaşım | 30 |
| a2_is | A2 | genel | İş ve okul | 30 |
| a2_duygu | A2 | genel | Duygular ve kişilik | 30 |
| a2_saglik | A2 | genel | Sağlık ve vücut | 30 |
| b1_is | B1 | genel | İş hayatı | 30 |
| b1_teknoloji | B1 | genel | Teknoloji ve medya | 30 |
| b1_iliski | B1 | genel | İlişkiler ve iletişim | 30 |
| b1_para | B1 | genel | Para ve günlük işler | 30 |
| b1_cevre | B1 | genel | Doğa ve çevre | 30 |
| b1_phrasal | B1 | genel | Sık kullanılan phrasal verb'ler | 30 |
| b2_kariyer | B2 | genel | İş, kariyer ve ekonomi | 30 |
| b2_toplum | B2 | genel | Toplum, gündem ve medya | 30 |
| b2_bilim | B2 | genel | Bilim, sağlık ve çevre | 30 |
| b2_fikir | B2 | genel | Fikir, tartışma ve duygu ifadeleri | 30 |
| c1_akademik | C1 | genel | Akademik kelimeler | 30 |
| c1_soyut | C1 | genel | Soyut kavramlar ve nüanslar | 30 |
| c1_deyim | C1 | genel | Deyimler ve deyimsel ifadeler | 30 |
| mes_is2 | B2 | mesleki | Toplantı, sunum ve proje | 30 |
| mes_eee3 | B2 | mesleki | Ölçüm, elektronik ve güç | 30 |
| mes_is | B1 | mesleki | İş İngilizcesi | 30 |
| mes_eee1 | B1 | mesleki | Temel elektrik | 30 |
| mes_eee2 | B1 | mesleki | Pano, otomasyon ve saha | 30 |

Mevcut kelime listesi (küçük harfli, tekil, seviye sekmeyle ayrılmış, 769 satır; kelime iki seviyede geçiyorsa iki satır):
[mevcut-kelimeler.txt](mevcut-kelimeler.txt) (2026-12-15 durumu; deste eklendikçe eskir, yeniden üretilmeli)

---

## 5. Dinleme ve diyalog

**Dinle ve yaz** (`dinlemeHavuzu`, `app.js` ~1402): ayrı bir dinleme metni yok. Soru bankasındaki (`TUM_SORULAR`) cümleler doğru cevapla tamamlanıp (`tamCumle`) Kokoro sesiyle okunuyor, kişi duyduğunu yazıyor.
- Süzgeç: cümle 18-80 karakter, en az 4 kelime, yalnız harf/rakam/temel noktalama, boşluk kalmamış, tekrar yok.
- Seviye penceresi: kişinin seviyesinin 2 altı ile 1 üstü. 10 cümle çekiliyor; yazılmamışa öncelik.
- Süzgeçten geçen toplam cümle: **610** (A1 128, A2 127, B1 119, B2 127, C1 109). Pencereye göre: A2'de 374 (A1-B1), B1'de 501 (A1-B2).
- Görev soruları (`agac-sorular.js`), mesleki, kelime örnek cümleleri ve okuma metinleri "Dinle ve yaz" havuzuna girmiyor.
- **Konuşma** (`sayfaKonus`) aynı havuzu kullanıyor, sınır 60 karakter: 527 cümle. Mikrofonla tanıma var, kelime kelime %80 eşik.

**Diyalog**: yok. `okuma.js`, `desteler.js`, `mesleki.js`, soru dosyalarında konuşma sırası (A:/B:) yok. Yalnız `agac-dersler.js` ve `agac-sorular.js` içinde `will_going_fark` ve birkaç görevin ders/soru metninde "A: ... B: ..." tarzı iki satırlık örnek var (çoğu `will` / `going to` farkı için). Dinleme anlama sorusu (ses dinle, soru cevapla) yok. Okuma metni dinlenebiliyor ama metni görmeden dinleyip cevaplama biçimi yok. Yazma (paragraf, e-posta) etkinliği yok; cümle kurma yalnız SBS'de (27 sıralama sorusu).

---

## 6. Biçim kuralları (üretim için)

### 6.1 Soru kimliği kalıpları

| Kaynak | Kalıp | Örnek | Not |
|---|---|---|---|
| SEVIYE_TESTI | `p<N>` | `p1`..`p40` | 5 seviye x 8, sırayla |
| PRATIK | `<2harf><1-4>` | `tb1`, `ps3`, `iy4` | Konu başına 4. Önek tablosu aşağıda |
| pratik_ek | `<2harf><5-12>` | `pa5`, `co12` | A2-B1 konularına, aynı önek, 5'ten devam |
| pratik_ek2 | `k_<önek><N>` ve `y_<önek><N>` | `k_tb1`, `y_ar1` | `k_` şıklı ağırlıklı, `y_` yazmalı; N konu başına sürekli değil |
| pratik_ek3 | `c<sayı>_<önek><N>` | `c1_in1`, `c1_in9` | C1 konuları (`in`, `cl`, `iy`, `cf`, `rp`, `wf`) |
| pratik_ek4 | `g_<konuId><1-5>` | `g_tobe4` | Konu başına tam 5, konu id'sinin kendisi |
| ceviri | `cv<N>` | `cv2` | 1-96 |
| mesleki | `mg<N>` (genel), `me<N>` (EEE) | `mg2` | `sev: 'B1'` sabit |
| agac-sorular | `ag_<görevId>_<N>` | `ag_zamir_1` | Görev başına 10'a kadar |
| SBS (üretilir) | `s<SEV><g/k/c><N>` | `sA1g1` | Ham liste sırasından otomatik |
| okuma | `<sev>_<N>` | `a2_1` | Cevap kaydı `ok_<id>_<soru>` |

Önek -> konu (PRATIK): tb=tobe, ps=present_simple, ar=articles, tp=there_plural, po=possessive, pr=prepositions, so=sorular, pa=past_simple, pc=present_continuous, co=comparatives, cn=countable, fu=future, mo=modals, pp=present_perfect, pq=past_continuous, cd=conditionals, pv=passive, gi=gerund_inf, re=relative, ci=conditionals_ileri, rp=reported, mp=modals_past, ut=used_to, li=linking, ph=phrasal, ca=causative, wi=wish, in=inversion, cl=collocations, iy=ileri_yapilar. (cleft, reporting_passive, word_formation için PRATIK öneki yok; `c1_cf`, `c1_rp`, `c1_wf` ek3'te.)

Kimlik değişmemeli: geçmiş cevaplar ve tekrar kutusu kimliğe bağlı. Soru metni değişirse Kokoro sesi de yenilenmeli.

### 6.2 Alanlar

| Alan | Anlam | Zorunlu |
|---|---|---|
| `id` | benzersiz kimlik (en çok 40 karakter, cevap kaydı için) | evet |
| `konu` | `KONULAR` anahtarı (agac-sorular'da yerine `gorev`) | evet |
| `gorev` | görev id'si (yalnız agac-sorular.js) | agac-sorular'da evet |
| `sev` | A1..C1. `TUM_SORULAR`'da yoksa konunun seviyesi; mesleki ve agac-sorular'da yazılı | seviye testinde ve agac/mesleki'de evet |
| `t` | `mc`, `yaz`, `cevir` (SBS'de ayrıca `sira`) | evet |
| `s` | soru metni; boşluk `___`; `yaz`'da parantezde ipucu `(be)`, `(a / an / the)`, `(kim)` | evet |
| `c` | şıklar (genelde 4 şık; okuma ve "dene" sorularında 3) | yalnız mc |
| `a` | mc: doğru şıkkın sırası (0'dan); yaz/cevir: kabul edilen cevaplar dizisi | evet |
| `ac` | cevaptan sonra gösterilen kısa Türkçe açıklama | evet |

`a` yazmalıda: 141 soruda 1 cevap, 55'te 2 (genelde `["are", "'re"]`, `["is not", "isn't"]`, ya da büyük/küçük harf), 3 soruda 3, 1 soruda 4. İlk cevap "doğru cevap" olarak gösterilir. Harf büyüklüğü, kesme işareti, sondaki noktalama ve İngiliz/Amerikan yazımı otomatik eşitlenir; kısaltma açılımı sorunu `ceviriEsit` hallediyor.
`a` çeviride: 1-13 kabul edilen cümle (ortalama 6,5); noktalama ve kısaltma otomatik eşitlendiği için kısaltmalı ve kısaltmasız ikisini yazmaya gerek yok. Listede olmayan cevapta kişi örnek cevaba bakıp kendini işaretler.

### 6.3 Gerçek örnekler

Şıklı (`sorular.js`):
```js
{ id: 'p1', konu: 'tobe', sev: 'A1', t: 'mc', s: 'My sister ___ a teacher.', c: ['am', 'is', 'are', 'be'], a: 1, ac: 'Tekil üçüncü kişi (my sister = she) ile "is" kullanılır.' }
```
Yazmalı:
```js
{ id: 'tb2', konu: 'tobe', t: 'yaz', s: 'I ___ (be) very happy today.', a: ['am', '\'m'], ac: 'I ile "am".' }
```
Çeviri (`ceviri.js`, `C(id, konu, s, a, ac)` yardımcısıyla):
```js
C('cv2', 'past_simple', 'Geçen yaz İzmir\'e gittik.', ['We went to Izmir last summer', 'Last summer we went to Izmir'], 'go → went; "last summer" cümlenin sonunda ya da başında.')
```
Görev sorusu (`agac-sorular.js`, tek satırlık JSON, `gorev` ve `sev` var):
```js
{"id":"ag_zamir_6","gorev":"zamir","sev":"A1","t":"yaz","s":"Where is Mehmet? I can't see ___ (he).","a":["him"],"ac":"see fiilinin nesnesi olduğu için he, him olur."}
```
Mesleki (`M(id, konu, s, c, a, ac)`, `sev` otomatik B1):
```js
M('mg2', 'mes_genel', 'Please find ___ my CV.', ['attached', 'attaching', 'attach', 'to attach'], 0, 'Kalıp: Please find attached … (ekte bulabilirsiniz).')
```
SBS (ham liste satırı: beceri, konu, cümle, şıklar, doğru, açıklama; id otomatik):
```js
['g', 'tobe', 'They ___ my friends.', ['is', 'am', 'are', 'be'], 2, 'They ile "are".']
// sıralama: ['c', 'cumle', 'I|have|two|small|cats', null, null, 'Özne + fiil + sayı + sıfat + isim.']
```
Yazmalıya çevirme (`pratik_ek5.js`): `ar1: { s: 'It takes ___ (a / an / the) hour to get there.', a: ['an'] }`
Eşleme (`agac-esleme.js`): `"tb3": "be_olumsuz_soru"`
Okuma (`okuma.js`; `[ ]` içi renkli kalıp, `kaliplar` anlamları, `a` doğru şık sırası):
```js
{ id: 'a1_1', sev: 'A1', baslik: 'My family',
  metin: 'My name is Elif. I am thirty years old ... He is six years old and he [goes to school] every morning. ...',
  kaliplar: { 'goes to school': 'okula gider', 'have breakfast': 'kahvaltı yapmak', ... },
  sorular: [ { s: 'Where does Elif live?', c: ['In Istanbul', 'In Ankara', 'In Izmir'], a: 0 }, ... ] }
```
Kelime (`desteler.js`, deste `{ id, sev, ad, kelimeler }`; mesleki deste ayrıca `mesleki: true`):
```js
{ id: 'a1_temel', sev: 'A1', ad: 'Aile, zaman ve renkler', kelimeler: [
  ['mother', 'anne', 'My mother is a nurse.'],   // [İngilizce, Türkçe, örnek cümle]
```
Örnek cümlede kelime (ya da çekimli hâli) geçmeli (`CLAUDE.md`, `cumledeKelime`). Türkçe karşılıkta virgülle birden çok anlam olabilir ("kız kardeş, abla").
Görev tanımı (`agac-veri.js`): `{ id: 'be_olumlu', b: 'temel', ad: 'am / is / are', ogretir: '...', ornek: '...', sev: 'A1', gse: 24, k: 'EGP A1 · ...', on: [['be_olumlu','s']], eski: 'tobe' }` (`eski: null` = eski konusu yok, soruları yalnız `agac-sorular.js`'ten gelir).
Ders kartı (`agac-dersler.js`): `DERSLER[gorevId] = [ { baslik, metin, ornekler:[{tr,en}], tablo:[{ozne,fiil,tr,ornek}], not, hatalar:[{yanlis,dogru,neden}], dene:[{s,c,a,ipucu}] } ]`. Vurgu `[[...]]`. Her görevde 4-5 kart, sonda `dene` (2 şıklı soru), önceki kartlarda `hatalar`. Örnek dene: `{ s: '___ your sister at home?', c: ['Am','Is','Are'], a: 1, ipucu: '...' }` (3 şıklı).
Konu id'leri: küçük harf, alt çizgili İngilizce dilbilgisi adı (`present_simple`, `conditionals_ileri`, `reporting_passive`); Türkçe karakter yok. Mesleki: `mes_` öneki. Görev id'leri de aynı tarz, ama konudan ayrı (`be_olumlu`, `ps_pc_fark`).
Ses: yeni ya da değişen içerik için `docs/ses-bekleyen.json` dosyasına `{ metin, dosya }` yazılır; dosya adı = metnin (küçük harf, tek boşluk) sha256'sı + `.mp3`. Okunan metin `tamCumle()` ile üretilir (parantez ve Türkçe okunmaz). Sürüm: içerik dosyası değişince import eden yerdeki `?v=N`, sonra `index.html`'deki `app.js?v=N`, dosya listesi değişirse `sw.js` `SURUM`.

---

## 7. Ne kadar sürede tükenir (tahmin)

Varsayımlar:
- Günde 20 **yeni** soru + 1 okuma metni. Tekrar soruları (Leitner) ayrıca gelir ve bu sayıya girmez. Yanlış cevap yeni sayılmaz.
- Yeni soru seçimi (`yeniSorular`): daha önce görülmemiş her soru aday. Puan: kişinin seviyesi +2, bir üst +1,2, bir alt +0,8; iki üst -2; iki alt ve altı -1; zayıf konu +3; açık görev +1,5. Yani seviye dışı sorular da gelir, ama sonda. Bir turda aynı konudan en çok 3 soru.
- Kişi her gün hedefini tutturuyor ve hiç soruyu atlamıyor. Görev turları aynı soruları kullandığı için yeni sayısını azaltır; bu yüzden gerçek süre biraz daha kısa.
- Kelime: günde 10 yeni kelime varsayıldı (sitenin kendi sayısı değil).

| Durum | Havuz | Gün (20/gün) |
|---|---|---|
| A2 öğrencisi, yalnız A2 seviyesi sorular | 202 | 10 |
| A2 öğrencisi, A2+B1+B2 (yol boyunca) | 713 | 36 |
| A2 öğrencisi, A1'den C1'e tüm havuz | 1056 | 53 |
| B1 öğrencisi, yalnız B1 | 299 | 15 |
| B1 öğrencisi, B1+B2 | 511 | 26 |
| B1 öğrencisi, A2+B1+B2 | 713 | 36 |
| B2 seviyesi tek başına | 212 | 11 |

Okuma (1 metin/gün; bittikten sonra tarihe göre eski metinler yeniden gelir):

| Durum | Metin | Gün |
|---|---|---|
| A2 öğrencisi, A2+B1+B2 | 32 | 32 |
| B1 öğrencisi, B1+B2 | 22 | 22 |
| B1 öğrencisi, A2+B1+B2+C1 | 40 | 40 |
| Tüm metinler | 46 | 46 |

Kelime (10 yeni/gün): A2 öğrencisi için A2+B1+B2 genel desteler 476 kelime = 48 gün; mesleki dahil 619 = 62 gün. B1 öğrencisi, B1+B2 genel 298 = 30 gün.
Dinle-yaz: 610 cümle, günde 10 cümle = 61 gün (A2 öğrencisi için seviye penceresinde yalnız 374 cümle var = 37 gün).

Okuma: bu hesaplar "yeni içerik" içindir. Aynı 46 metni ikinci kez okumak tamamen mümkün ama öğrenmeyi artırmaz; soruların cevabı ezberlenir.

Özet: A2'den B2'ye giden bir öğrenci, günde 20 soru ve 1 metinle, A2-B2 yeni sorularını ~5 haftada, okuma metinlerini ~5 haftada, genel kelimeleri ~7 haftada bitirir. Sonrası tekrar. B1'den başlayan için bu süre yaklaşık 3-4 hafta.

---

## 8. Boşluklar (en zayıftan başlayarak)

| Sıra | Alan | Durum | Neden önemli |
|---|---|---|---|
| 1 | **Görev başına soru** | 93 görevin 89'unda 20'den az, 60'ında tam 10 soru. Bir tur 10 soru çektiği için havuzu 10 olan 60 görevde her deneme aynı sorular. 20+ olan yalnız 4 görev. | Görev kitabı ana yol. 8/10 ile geçmek ezberle de olur; ölçme değeri düşük. |
| 2 | **Dinleme anlama ve diyalog** | Hiç yok. Dinleme yalnız cümle dikte. Konuşma tek cümle okuma. Yazma etkinliği yok. | A2->B2'de 4 beceriden 2'si (dinleme, yazma) kapsanmıyor. Konuşma da iletişim değil, okuma. |
| 3 | **Kelime** | 752 tekil kelime; A1 60, genel B2 120. A2->B2 için gereken kelime farkı yüzlerce değil binlerce (`02-hedefler.md`: A2 ~1500-2500, B2 ~3250-3750). 30'luk desteler 26 tane. | En hızlı tükenen alan (A2->B2 genel 476 kelime, ~48 gün). |
| 4 | **Okuma** | 46 metin: A2 10, B1 11, B2 11, C1 8. A2->B2 öğrencisi için 32 metin = 32 gün. Metin kısa (B1 ort. 125, B2 144 kelime); soru 3 adet, hep şıklı. | Günlük 1 metin ile ay sonu biter. |
| 5 | **A2 seviyesi soru havuzu** | 202 soru = 20/günle 10 gün. B2 212, B1 299. A2 seviyesi en dar ve yoldaki ilk basamak. | Seviye atlamadan önce yeni soru bitiyor. |
| 6 | **Üretim (yazma) oranı** | Havuzda şıklı %53, yazmalı %29, çeviri %18. Konu bazında: `modals`, `gerund_inf`, `relative`, C1 konularının çoğu yazmalı 2-4 soru. `collocations` ve `word_formation`'da çeviri yok. Görevlerde `there_is`, `where_whose`, `participle` yazmalı 0. | Şıklı soru tanımayı ölçer, üretmeyi değil. |
| 7 | **Mesleki dil** | 106 soru, hepsi `sev: 'B1'`, yalnız 8 yazmalı. Desteler B1+B2 ama sorular B1. | Mesleki B2 yok. |
| 8 | **SBS havuzu A1** | 12 soru; sınav 20 soru ister. Normal akışta A1 sınavı yok ama yerleştirme sınavı varsa tekrar. | Düşük öncelik. |
| 9 | **Dokümantasyon** | `CLAUDE.md`: SBS "boş" yazıyor; gerçekte 180 soru. | Üretim ajanları yanlış bilgiyle çalışabilir. |

En zayıf görev bölümleri (görev başına ortalama soru): Soru ve olumsuz (5 görev, ort. 10,4), Gelecek (5, 10,0), Temeller (8, 10,6), Şimdiki zamanlar (6, 11,5). Seviye: A2 görevleri (24, ort. 10,7) ve B2 (13, 11,5).
Kalem kalem öncelik: (1) 60 görevi 10'dan 20-30'a çıkarmak (yaklaşık 600-1200 soru), özellikle `there_is`, `where_whose`, `participle` için yazmalı. (2) Dinleme anlama + diyalog içeriği. (3) A2-B2 kelime. (4) A2-B2 okuma (özellikle A2 ve B2). (5) Mesleki B2 soruları.

