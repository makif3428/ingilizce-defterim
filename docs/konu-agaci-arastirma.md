---
tags: [proje, ingilizce-defterim, arastirma]
tarih: 2026-12-14
issue: https://github.com/makif3428/ingilizce-defterim/issues/15
---

# Konu ağacı (görev kitabı): araştırma ve ağaç önerisi

İngilizce Defterim'in Konular sayfası Minecraft görev kitabı (FTB Quests) düzenine geçiyor: solda bölümler,
bölüme tıklayınca o bölümün ön koşullu görev ağacı. Ağaç kafaya göre değil, aşağıdaki kaynaklara dayanarak kuruldu.

**Karar (Karpuz, 2026-12-14):** Kaynaklar seviyelerde birbirini tutmuyor; buna takılınmayacak. Seviyeyi ve
sırayı Claude kaynakları harmanlayarak belirler. Kaynak dayanaktır, birebir kural değil.

Araştırmayı üç ajan yaptı: iki Claude alt ajanı (Sonnet) ve Neon (Gemini, agy). Aşağıda **[D]** = kaynakta
görüldü, **[İ]** = yalnız ikincil kaynaktan, **[?]** = doğrulanamadı.

## 1. Kaynaklar ve ne verdikleri

| Kaynak | Ne verir | Durum |
|---|---|---|
| English Grammar Profile (EGP, Cambridge) — https://englishprofile.org/?menu=egp-online | 1222 gramer maddesi, her birinin öğrenci yazılarında **ilk görüldüğü** CEFR seviyesi; 19 üst kategori | [D] tamamı tarandı (Claude ajanı, tarayıcıda) |
| British Council / EAQUALS Core Inventory — https://www.teachingenglish.org.uk/sites/teacheng/files/media/documents/pub-british-council-eaquals-core-inventoryv2.pdf | Dil okullarında her seviyede **öğretilen** gramer listesi | [D] PDF okundu (Claude ve Neon) |
| Pearson GSE Grammar, Adult Learners (2023) — https://www.pearsoncanadaschool.com/content/dam/websites/pearson-canada-school/assets/documents/literacy/gse/gse-grammar-guide-adult-framework.pdf | Her yapıya 10–90 arası değer; "seviyeye göre grupla, sonra GSE değerine göre sırala" (s.5) | [D] |
| Pienemann, Johnston & Brindley (1988), SSLA 10(2) — https://doi.org/10.1017/S0272263100007324 | Soru kurmanın 6 aşaması, atlanamaz sıra | [İ] Lightbown & Spada aktarımıyla (Neon) |
| Pienemann (1984) Teachability Hypothesis, SSLA 6(2) | Aşama atlatan öğretim işe yaramaz | [D] özet |
| Goldschneider & DeKeyser (2001), Language Learning 51(1) — https://doi.org/10.1111/1467-9922.00147 | Morfem sırası: -ing, çoğul -s, artikel, iyelik 's, düzenli geçmiş, 3. tekil -s | [İ] tam tablo paywall |
| Keenan & Comrie (1977) NP Accessibility Hierarchy | Relative clause: özne → nesne → edatlı → iyelik sırası | [D] özet |
| Cancino, Rosansky & Schumann (1978) | Olumsuzluk: no+V → don't+V → aux+not | [İ] |
| Murakami & Alexopoulou (2016) SSLA 38(3); Luk & Shirai (2009) | Morfem sırası ana dile bağlı; evrensel değil | [D] özet |
| CEFR Companion Volume (2020) s.132 "Grammatical accuracy" — https://rm.coe.int/common-european-framework-of-reference-for-languages-learning-teaching/16809ea0d4 | Seviye başına doğruluk tanımı (A2: "zamanları karıştırır, uyumu unutur") | [İ] coe.int dizininden (Neon) |
| Türk öğrenci hata çalışmaları: Bilkent 1993 tezi; Educational Process 2017 (https://doaj.org/article/d6c3cb9e5247484b810aef5d80f6c14e); METU Çabuk 2009; Büyükaşık, Ürkmez 2003 | En sık: artikel, be düşmesi (fiil hatalarının ~%79'u), edat, kelime sırası, özne-fiil uyumu | [D] özetler; örneklemler küçük |

## 2. Ağaca çevrilen ilkeler

1. **Sıra = seviye + GSE değeri.** Bölüm içinde görevler GSE değerine göre soldan sağa diziliyor.
2. **Oklar iki türlü.**
   - **Sert ok (kilit):** gelişim sırası atlanamayan yapılar. Soru kurma (Pienemann), olumsuzluk, relative clause (Keenan & Comrie). Teachability: aşama atlatmak işe yaramaz.
   - **Yumuşak ok (öneri):** morfem ve seviye sırasından gelenler. Atlanabilir, "önce şunu bitirmen önerilir" der. Morfem sırası ana dile bağlı olduğu için sert kilit savunulamaz.
3. **İki yapının farkı ayrı görev.** GSE bunları ayrı madde yapıyor: "present simple vs continuous" (29), "past simple vs continuous" (40), "past simple vs present perfect" (44), "to vs -ing" (49). Ağaçta bunlar iki dalın birleştiği **kavşak görevleri**.
4. **Türk öğrenci tuzakları ayrı görev.** Artikel, be düşmesi, edat, SVO kelime sırası; Türkçede karşılığı olmadığı için ayrı ve erken.

## 3. Önerilen bölümler ve görevler

Gösterim: `görev (seviye, GSE)`; `→` yumuşak ok, `⇒` sert ok; **yeni** = mevcut 33 konuda yok, soru yazılması gerek.

### 1. Temeller (A1)
- `tobe (A1, 24)` → `there_plural (A1, 27)`
- `tobe` → **yeni** `be düşmesin: I am a student (A1)` — Türk öğrenci tuzağı
- `possessive: my/your (A1, 25)` → `'s (A2, 31)`
- **yeni** `özne/nesne zamirleri: I/me (A1, 27)`, **yeni** `emir kipi (A1, 27)`
- **yeni** `kelime sırası: özne + fiil + nesne (A1)` — Türk öğrenci tuzağı (SOV → SVO)

### 2. Soru ve olumsuz (sert zincir)
- `be ile evet/hayır sorusu (A1)` ⇒ `do/does sorusu (A1)` ⇒ `sorular: wh- (A1–A2, 24–26)` ⇒ **yeni** `geçmişte wh- (A2, 32)` ⇒ **yeni** `question tags (B1, 50)` ⇒ **yeni** `dolaylı soru: Can you tell me what… (B1+)`
- `be not` ⇒ `don't/doesn't` ⇒ `didn't`
- Dayanak: Pienemann aşama 2→6; Cancino ve ark. olumsuzluk dizisi.

### 3. Şimdiki zamanlar
- `present_simple (A1, 26)` → `present_continuous (A1–A2+, 38)` → **kavşak** `geniş mi şimdiki mi (29)` → **yeni** `present continuous gelecek için (A2+, 42)`
- 3. tekil -s, present_simple içinde ayrı alt görev olarak işaretlenir (morfem sırasında en son gelen; Türk öğrencide özne-fiil uyumu sık hata).

### 4. Geçmişi anlatmak
- `was/were (A1)` → `past_simple (A2, 30)` → `past_continuous (A2, 40)` → **kavşak** `past simple vs continuous (40)`
- `past_simple` → `used_to (B1, 45)` → **yeni** `would (geçmiş alışkanlık) (B1+, 55)`
- `past_simple` → `present_perfect (A2+, 41)` → **kavşak** `past simple vs present perfect (B1, 44)` → **yeni** `present perfect continuous (B1, 47)`
- `past_continuous` + `present_perfect` → **yeni** `past perfect (B1+, 54)` → **yeni** `past perfect continuous (B2, 62)`

### 5. Gelecek
- `going to (A1–A2)` → `will (A2+, 38)` → **kavşak** `will mi going to mu (B1, 44)` → **yeni** `future continuous (B2, 60)` → **yeni** `future perfect (B2, 66)`

### 6. Modallar
- `can (A1, 29)` → `must / have to / should (A2+, 37)` → **yeni** `might / may (A2–B1)` → **yeni** `çıkarım: must / can't (B1)` → `modals_past: must have / should have (B1+, 53–58)`
- **yeni** `would like (A1–A2, 35)`

### 7. İsim, artikel, karşılaştırma
- **yeni** `çoğul -s (A1)` → `articles: a/an (A1, 25)` → `the (A2, 32)` → **yeni** `artikelsiz kullanım (B1)` — Türk öğrenci tuzağı, morfem sırası: çoğul önce, artikel sonra
- `countable: much/many (A2, 30–35)` → **yeni** `some/any, a lot of (A2+, 36)`
- `comparatives (A2+, 38)` → **yeni** `superlative (A2+)` → **yeni** `too / enough, so / such (B1)`
- `prepositions: yer (A1, 26)` → `zaman in/on/at (A2, 31)` — Türk öğrenci tuzağı

### 8. Cümleleri bağlamak
- `relative: özne (who/which) (A2–B1, 48)` ⇒ `nesne relative (B1)` ⇒ **yeni** `whose / non-defining (B1+, 57)` — Keenan & Comrie, sert
- `conditionals: 0 ve 1 (A2–B1, 46–47)` → `2. tip (B1)` → `conditionals_ileri: 3. tip (B1+, 58)` (+ past perfect) → **yeni** `karışık if (B2)`
- `conditionals 2` → `wish: şimdi (B1+, 54)` → `wish: pişmanlık (B2, 62)`
- `gerund_inf (A2+, 37)` → **kavşak** `to mu -ing mi (B1, 49)`
- **yeni** `because / so / but (A2)` → `linking: although / despite (B1+, 56)`

### 9. Edilgen ve aktarım
- `passive: basit (B1, 46)` (+ past_simple, present_perfect) → **yeni** `bütün zamanlarda passive (B2, 59)` → `reporting_passive: it is said (B2, 61–67)`
- `passive` → `causative: have sth done (B1+, 56)`
- `reported: say/tell (A2+, 42)` → **yeni** `zaman kaydırma (B1+, 56)` → **yeni** `dolaylı soru aktarımı (B2)`

### 10. İleri (B2–C1)
- `inversion (B2+, 74)`, `cleft: It was… that (B2+, 71)`
- `phrasal (B1, 46)` → `collocations (C1)` → `word_formation (B1–C1)`
- `ileri_yapilar`: kaynaklarda karşılığı yok; içeriğine bakılıp dağıtılacak.

## 4. Açık kalanlar
- **Yeni görevlerin sorusu yok.** Yaklaşık 25 yeni görev çıktı; her biri için soru yazılmalı. İlk sürümde yalnız mevcut 33 konu ağaca konup yeniler "yakında" diye gösterilebilir.
- **[?] işaretliler:** Goldschneider tam tablosu ve Pienemann'ın özgün PDF'i ücretli; sıralar ikincil kaynaktan.
- Bölüm sayısı (10) görev kitabı için fazla mı, Karpuz bakacak.
