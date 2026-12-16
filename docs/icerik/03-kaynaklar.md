# Açık kaynaklar ve lisanslar (içerik araştırması)

Tarih: 2026-12-15. Bu not hukuki tavsiye değildir. Emin olmadığım yerleri "(doğrulanamadı)" diye işaretledim. 2026-12-16'da (#50) Gemini ile web'den kontrol edildi; bir kısmı Sonnet alt ajanıyla örneklendi. Aşağıda doğrulananların işareti kaldırıldı, tek kaynaklı olanlar "(Gemini)" ile belirtildi. Kullanmadan önce ilgili sayfayı bir kez daha açıp bakın.

## Önce kısa karar

- Siteyi ve repoyu halka açık, ticari olmayan bir aile projesi sayıyoruz.
- Repo public olduğu için **ShareAlike (SA)** lisanslı metin koyarsak, o metnin kendisi aynı lisansla açık olmak zorunda kalır. Yani içerik dosyasını CC BY-SA yapmamız gerekir. Bu kolay bir iş değildir; aynı dosyadaki kendi içeriğimizle karışınca hangi parçanın hangi lisansta olduğu da belirsizleşir. **Kural: SA ve NC içerik birebir kopyalanmaz.**
- En rahat kaynaklar: kamu malı (VOA, Gutenberg), CC BY (Tatoeba, StoryWeaver, CEFR-J), CC (NGSL).
- En güvenli yol hepsinde aynı: **kelime/konu listesini al, cümleleri ve soruları kendimiz yaz.** Tek tek kelimeler ve dil kuralları telif konusu değildir. Seçilmiş liste ve metin ise olabilir.

## Özet tablo

Kısaltma: B = birebir kopyalama, U = uyarlama (atıfla), İ = yalnız ilham / konu listesi.

| Kaynak | Ne verir | Lisans | Kullanım | Atıf |
|---|---|---|---|---|
| NGSL (newgeneralservicelist.com) | ~2800 genel sık kelime | CC BY-SA 4.0 (ticari kullanım dahil; doğrulandı: Gemini + Sonnet) | B (liste) | Kaynak adı yazılsın; türevlerde ShareAlike |
| NAWL, TSL (aynı site) | Akademik / TOEIC kelimeleri | NGSL ile aynı sitede; Gemini CC BY-SA 4.0 dedi; Sonnet ayrı lisans ifadesi bulamadı (doğrulanamadı) | B (liste), emin değilsek U | Kaynak adı |
| CEFR-J Wordlist (cefr-j.org) | A1-B2 seviyeli kelime listesi, CEFR seviyeli | Tono Lab (TUFS) telifi; araştırma ve ticari kullanım serbest, "uygun atıfla"; değiştirip yeni liste yapmak serbest, kaynak gösterilir | B ve U | Zorunlu: kaynak gösterimi (Tono Laboratory, TUFS) |
| CEFR-J Grammar Profile | Seviyeli dilbilgisi maddeleri | Telif TUFS Tono Laboratuvarı'nda; araştırma ve ticari amaçla ücretsiz, atıfla paylaşılabilir (standart CC lisansı değil; doğrulandı: Gemini + Sonnet) | U / İ | Atıf zorunlu |
| Oxford 3000 / 5000 | A1-C1 çekirdek kelime listesi, seviyeli | © Oxford University Press; açık lisans bulamadım | **İ** (listeyi dosya olarak repoya koymayın) | Alıntı yapılırsa OUP |
| English Vocabulary Profile (Cambridge) | Kelime-anlam-seviye veritabanı | © Cambridge University Press; açık lisans yok, yalnız ticari olmayan kullanım (doğrulandı: Gemini) | **İ** | Yok (kopyalanmaz) |
| Cambridge KET/PET kelime listeleri (PDF) | Sınav kelime listeleri | © Cambridge; yazılı izin olmadan yeniden dağıtım ve barındırma yasak (doğrulandı: Gemini) | **İ** (konu listesi gibi bak) | Yok |
| Academic Word List (Coxhead) | 570 akademik kelime ailesi | © Victoria University of Wellington; açık CC lisansı yok, eğitim/araştırma için atıfla ücretsiz, ticari yeniden kullanım için izin gerekir (doğrulandı: Gemini) | İ veya U (kelimeler) | Coxhead (2000), TESOL Quarterly 34(2) |
| Kelly list | CEFR seviyeli sıklık listesi | Bir R paketi CC BY-NC-SA 2.0 diyor; ana sayfayı doğrulayamadım | **İ** (NC + SA var) | Yazar atfı |
| SUBTLEX-UK/US | Film altyazı sıklıkları | Ghent Üniversitesi: makale atfıyla araştırma amaçlı ücretsiz, ticari kullanım için izin gerekir (doğrulandı: Gemini) | İ (sıralama için) | Makale atfı |
| Wiktionary | Tanım, örnek, çeviri | CC BY-SA 4.0 (+GFDL) (doğrulandı: Gemini) | **İ** | SA: kopyalarsak SA zorunlu |
| WordNet (Princeton) | Kelime ilişkileri, tanımlar | Princeton'ın kendi serbest lisansı (BSD benzeri, ticari kullanım dahil; telif bildirimi korunur; doğrulandı: Gemini) | U (ilişki/eş anlamlı fikri) | Telif bildirimini koru |
| Tatoeba | Cümleler, İngilizce-Türkçe çeviri çiftleri | Varsayılan CC BY 2.0 FR; cümle başına farklı lisans olabilir (NC, ND, SA gibi) | B (CC BY olanlar), U | **Zorunlu: yazar adı** (cümle başına) |
| Simple English Wikipedia | Basit İngilizce makaleler | CC BY-SA 4.0 (+GFDL; doğrulandı: Gemini) | **İ** (SA) | SA bulaşır |
| Wikinews | Haber metinleri | Tarihe göre: 25 Eyl 2005 öncesi kamu malı, 2005-16 Ara 2024 CC BY 2.5, sonrası CC BY 4.0 (doğrulandı: Gemini + Sonnet) | U ile dikkatli | Atıf |
| VOA Learning English | Seviyeli haber/hikaye metinleri, ses | VOA'nın kendi ürettiği metin/ses/video kamu malı; kredi isteniyor; fotoğraflar ve ortak kaynaklar hariç | B ve U (yalnız metin) | İstenen: "VOA / Voice of America / voanews.com" |
| Project Gutenberg | Eski kitaplar | ABD'de çoğu kamu malı; "Project Gutenberg" adını kaldırırsak serbest | B ve U | Adı kullanmazsak gerekmez; yine de yazarı yazmak iyi |
| Wikibooks | Ders kitapları (ör. İngilizce dilbilgisi) | CC BY-SA 4.0 (+GFDL; doğrulandı: Gemini) | **İ** | SA bulaşır |
| StoryWeaver / Global Digital Library | Seviyeli çocuk hikayeleri | Çoğu CC BY 4.0 (başlık başına kontrol et) | U (A1-A2 hikaye) | Zorunlu: yazar, çizer, kaynak, değişiklik notu |
| CommonLit | Okuma metinleri | Metinlerin çoğu başkasının telifli; CommonLit'in kendi dersleri ve müfredatı CC BY-NC-SA 4.0 (ticari olmayan; doğrulandı: Gemini) | **İ** | Yok |
| Breaking News English | Seviyeli haber dersleri | © Sean Banville; kopyalama, başka sitede/uygulamada paylaşma ve satış yasak, yalnız kendi öğrencin/bireysel çalışma için çıktı serbest (doğrulandı: Gemini + Sonnet) | **İ** | Yok |
| British Council LearnEnglish | Okuma, dinleme, dilbilgisi | © British Council, telifli | **İ** (konu listesi) | Yok (kopyalanmaz) |
| BBC Learning English | Dersler, diyaloglar | © BBC, telifli | **İ** | Yok (kopyalanmaz) |
| English Grammar Profile (Cambridge) | Seviyeli dilbilgisi yapıları | © Cambridge University Press; açık lisans yok, yalnız ticari olmayan kullanım (doğrulandı: Gemini) | **İ** (hangi yapı hangi seviyede) | Yok |
| DailyDialog (veri seti) | 13 bin günlük diyalog | CC BY-NC-SA 4.0 (Hugging Face kartı; "yalnız araştırma") | **İ** (NC + SA) | Kopyalamıyoruz |
| CEFR Companion Volume (Avrupa Konseyi) | Can-do ifadeleri (seviye tanımları) | © Council of Europe; 500 kelimeden kısa alıntı atıfla serbest; fazlası için izin formu / publishing@coe.int (doğrulandı: Gemini) | **İ** (kendi cümlelerimizle yeniden yaz) | Atıf iyi olur |
| OpenStax / LibreTexts ESL | Ders kitapları | OpenStax'ın İngilizce öğretimi kitabı yok; LibreTexts ESL rafı kitaba göre CC BY / BY-NC / BY-NC-SA karışık, OpenStax CC BY-NC-SA 4.0 (doğrulandı: Gemini) | İ | - |

## Notlar

### Kelime listeleri
- **NGSL**: Site "Creative Commons, ticari kullanım dahil" diyor. Hangi CC sürümü olduğu yazmıyor. Atıf şartı da yazmıyor. Güvenli olmak için "NGSL (Browne, Culligan, Phillips)" diye kaynak yazın. Kesin istersek sitedeki iletişim adresinden sorulur. NAWL ve TSL için ayrı sayfa bulamadım.
- **CEFR-J**: Seviyeli en rahat liste bu. Seviyeler A1'den B2'ye gider. C1 için ayrı kaynak gerekir (Oxford 5000, Kelly gibi listeler yalnız sıralama fikri verir).
- **Oxford 3000/5000, EVP, KET/PET PDF, English Grammar Profile**: Telifli. Sitelerde ücretsiz görünmesi izin demek değildir. Kendi listemizi yazarken "hangi kelime hangi seviyede" fikri için bakmak serbesttir. Listeyi toptan repoya yüklemeyin.
- **Kelly, SUBTLEX, AWL**: Lisansları belirsiz ya da NC/SA. Yalnız ilham için.
- **Wiktionary, WordNet**: Tanım ve örnek cümleleri kopyalamak SA getirir (Wiktionary) ya da atıf şartı getirir (WordNet). Önerim: kopyalamayın, kendi örnek cümlenizi yazın.

### Cümleler
- **Tatoeba** en değerli kaynak: İngilizce ve Türkçe çevirisi hazır. Lisans varsayılan CC BY 2.0 FR, ama her cümlenin kendi lisansı olabilir. Yazar adı gösterilmeli. Siteye bir "Kaynaklar" sayfası ekleyip toplu yazar listesi vermek en kolay yol. Cümleleri alırken lisansı CC BY olanları süzün; NC/ND/SA olanlar çıkarılsın. Ses dosyaları ayrı lisanslı olabilir; biz zaten Kokoro ile kendi sesimizi üretiyoruz.
- **Simple Wikipedia, Wikibooks, Wiktionary**: CC BY-SA. Kopyalarsak o kısım SA olur. Kaçının. Konu fikri alıp kendi cümlelerimizi yazmak yeterli.

### Okuma metinleri
- **VOA Learning English**: Resmî şartlar sayfasına göre VOA'nın ürettiği metin, ses ve video kamu malı; kredi isteniyor. Fotoğraflar ve ortak kaynaklı (AP gibi) içerik hariç. Öğrenme sayfaları geniş yazıyor ama şartlar sayfası daha dar; dar olanı esas alın. Metin birebir alınabilir, ama yine de uyarlamak (seviyeye uydurmak) daha iyi olur. Resim almayın. (Not: VOA'nın ABD bütçe kararlarıyla durumu değişmiş olabilir; sayfa duruyor mu bakın.)
- **Gutenberg**: ABD'de kamu malı. "Project Gutenberg" adını ve lisans metnini kaldırırsak serbest. Dil eski; A1-B1 için metni sadeleştirmek gerekir. Sadeleştirilmiş uyarlama sorun değildir.
- **StoryWeaver**: Hikâyeler CC BY 4.0 (başlık başına kontrol edin). Uyarlayabiliriz; yazar ve çizeni, kaynağı ve "uyarlandı" notunu yazmak şart. İlk seviyeler için iyi.
- **BBC, British Council, CommonLit, Breaking News English**: Telifli ya da belirsiz. Yalnız konu ve format fikri alın.

### Dilbilgisi ve konu listeleri
- Dilbilgisi kuralları (ör. "present perfect = have + V3") telif değildir. Kendi cümlelerimizle yazarız.
- **CEFR can-do ifadeleri**: Telif Avrupa Konseyi'nde; kopyalama/çeviri için başvuru formu var. Biz ifadeleri kopyalamayız, her seviye için kendi cümlemizle "bu seviyede şunu yapabilir" yazarız. Kaynak olarak CEFR'yi anmak yeterli.
- **Cambridge sınav konu listeleri** (KET/PET): Konuların adlarını (aile, alışveriş, seyahat, sağlık...) ilham olarak almak serbest. Soru ve metni kopyalamayın.

### ShareAlike ve repo
- CC BY-SA ve CC BY-NC-SA içerik repoya girerse repo o parçayı aynı lisansla vermeli. Bu "bulaşma" riski. Repoda şu an LICENSE dosyası yok (2026-12-16 kontrol); yani repo içeriği varsayılan olarak tüm hakları saklı. Dış kaynaklı içerik girmeden önce bu konuda Akif karar vermeli.
- CC BY (Tatoeba, StoryWeaver, CEFR-J tarzı atıf) için tek yük atıf: bir `Kaynaklar` sayfası yeter.
- NC içerik (DailyDialog, Kelly): proje ticari olmasa da halka açık repo ve aile dışı kullanıcı olduğu için tartışmalı. Kaçının.

## Diyalog ve dinleme formatları

Kokoro ile ses üreteceğiz. Yalnız metin yeterli. Aşağıdaki formatlar kendi sözlerimle tarif edilmiş genel formatlardır; hiçbir sınav metni kopyalanmaz.

| Format | Seviye | Uzunluk | Ses | Soru türü |
|---|---|---|---|---|
| Kısa tek cümle ("duyduğunu seç") | A1 | 1-2 cümle | 1 ses | 3 şıklı: ne söylendi? |
| Kısa diyalog (A/B) | A1-A2 | 4-6 satır | 2 ses (biri kadın, biri erkek) | 1 soru, 3 şık (resimsiz: kim, nerede, ne zaman, kaç) |
| Standart diyalog (A/B) | A2-B1 | 6-10 satır | 2 ses | 3-4 soru; mc ve doğru/yanlış |
| Anons / duyuru | A2-B1 | 40-80 kelime | 1 ses (anons sesi) | Saat, yer, sayı bul; boşluk doldur |
| Telefon mesajı / sesli mesaj | A2-B1 | 40-70 kelime | 1 ses | Not alma: isim, telefon, saat |
| Röportaj (sunucu + konuk) | B1-B2 | 10-14 satır | 2 ses | Ana fikir + ayrıntı |
| Üç kişilik sohbet | B2 | 12-16 satır | 3 ses | Kim ne düşünüyor? Eşleştir |
| Kısa konuşma/ders (monolog) | B2-C1 | 150-250 kelime | 1 ses | Ana fikir, yazarın tutumu, çıkarım |
| Boşluk doldurma dinleme | A2-B2 | 6-8 satır | 1-2 ses | `yaz` tipi: duyduğu kelimeyi yaz |

Yazım kuralları:
- Satırlar `A:` ve `B:` ile etiketlenir. Üç kişi için `A:`, `B:`, `C:`.
- Her satır kısa olsun (A1-A2: 3-8 kelime; B1: 8-15; B2+: 12-25).
- Rakam, saat ve fiyatları yazıyla ver (ör. "seven thirty") ki Kokoro doğru okusun.
- Kısaltmaları (Mr., St.) açık yaz. Parantez kullanma (sitede parantez okunmuyor).
- Her diyalogda cevabı doğrudan "tuzak" olmayan 1 bilgi, 1 dikkat dağıtıcı bilgi ver (ör. saat değişir: "six... no, seven").
- Sesler: A için bir kadın sesi (`af_heart` zaten kullanılıyor), B için bir erkek sesi (örnek `am_michael`, ses adlarını Kokoro'da doğrulayın). Hız 0.95. Seviyeye göre A1-A2 için 0.9 denenebilir.
- Her satır ayrı mp3 olur (mevcut sistem metin başına sha256 özetle çalışıyor). Ama şu an sitede yalnız tek ses (`af_heart`) ve diyalog oynatıcısı yok: iki sesli diyalog için önce kod işi gerekir (satırları sırayla çalan oynatıcı, satır başına ses adı ya da ses adını dosya adına katan bir kural). Bu ayrı bir issue; içerik ondan önce yazılmamalı.
- Seslendirme bekleyen cümleler `docs/ses-bekleyen.json` dosyasına yazılır.

Konu havuzu (CEFR-J, Cambridge ve genel konu listelerinden ilhamla): selamlaşma, aile, ev, okul, yemek sipariş etme, alışveriş, yön sorma, saat/randevu, hava durumu, sağlık/doktor, seyahat/otel, telefon, iş görüşmesi, hobi, teknoloji, çevre.

## Bağlantılar

- NGSL: https://www.newgeneralservicelist.com/
- Tatoeba kullanım şartları: https://tatoeba.org/en/terms_of_use
- Tatoeba indirme: https://tatoeba.org/en/downloads
- CEFR-J: https://www.cefr-j.org/download.html
- Oxford 3000/5000: https://www.oxfordlearnersdictionaries.com/about/wordlists/oxford3000-5000
- VOA kullanım şartları: https://learningenglish.voanews.com/p/5373.html
- VOA Learning English: https://learningenglish.voanews.com/
- Project Gutenberg lisansı: https://www.gutenberg.org/policy/license.html
- Gutenberg izinler: https://gutenberg.org/policy/permission.html
- StoryWeaver SSS: https://storyweaver.org.in/faqs
- Global Digital Library: https://globalbookalliance.org/global-digital-library
- DailyDialog (Hugging Face): https://huggingface.co/datasets/li2017dailydialog/daily_dialog
- CEFR Companion Volume: https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-companion-volume-and-its-language-versions
- AEL/AWL (Coxhead): https://www.wgtn.ac.nz/lals/resources/academicwordlist
- Kelly list (R paketi kaydı, MIT; resmi KELLY sayfaları Språkbanken ve Sketch Engine'de, lisans CC BY 4.0 / BY-SA arası değişiyor: Gemini): https://rdrr.io/github/antdurrant/word.lists/man/list_kelly.html
- Wiktionary, Simple English Wikipedia, Wikibooks, Wikinews, WordNet, SUBTLEX, EVP, English Grammar Profile: 2026-12-16'da Gemini ile lisans sayfalarından kontrol edildi (ayrıntı yukarıdaki tabloda). Kullanmadan önce yine de sayfayı bir kez daha açıp bakın.
