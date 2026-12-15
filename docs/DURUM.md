# İngilizce Defterim: durum ve devir notu

Son güncelleme: 2026-12-16 03:00 (Akif'in Claude'u). Akif'in limiti bittiğinde işi Karpuz devralsın diye yazıldı.
Kod bilgisi `CLAUDE.md`'de; burada ne yapıldı, nerede kalındı ve sırada ne var yazıyor.

## 2026-12-15/16 gecesi canlıya çıkanlar
| PR | Issue | Ne |
|---|---|---|
| #40 | #39 | Küçük eksikler: görev soruları (`YENI_SORULAR`) günlük havuza ve zayıf konulara girdi (`HAVUZ = TUM_SORULAR + GOREV_SORULARI`, dinlemeye girmez); yarım kalan oturum kaldığı yerden sürer (`ingDefter.yarim.<profil>`, 24 saat); çok anlamlı kelime ikinci desteden eklenebilir (`ciftAnahtar(en, tr)`); mesleki dil kapalıysa görev kitabı menüsünde görünmez; çevrimdışı çıkışta PIN'li profilin anahtarı kuyruk boşalınca silinir (`ingDefter.cikisBekleyen`); içerik düzeltmeleri (tek doğru şık, kabul listeleri, there_is dersi, kopya sorular). |
| #41 | #37 | Tek günlük akış: "Bugünkü çalışmayı başlat" = gramer tekrarı → vadesi gelen kelimeler (en çok 8, yazmalı) → günün okuması. Kelime tekrarı cevapları `kaynak: 'kelime'`, `konu: 'kelime'` ile yazılır, hedefe/seriye/yarışa sayılır. Desteden günde en çok 10 yeni kelime. |
| #42 | #36 | 1000 cevap sınırı kalktı: istemci son 1000 cevabı ham alır, eskisi `ing_cevap_gecmisi` fonksiyonundan özet gelir (`S.eski`: toplam, doğru, günler, sorular, konular). İstatistik yazarken `S.eski`'yi de hesaba kat (ör. `konuIstat(asilCevaplar(), S.eski?.konular)`). |
| #43 | #38 | Yol haritası (`#/yol`), Tekrar bölümü (`#/tekrar`: beceri testleri + biten görevin 10/30/3 gün aralıkla 5 soruluk yoklaması), görev penceresinde "Detaylı ders" sekmesi (`agac-detayli.js`, içerik şimdilik boş). Kod `yol.js`'te, `yolKur(ctx)` ile app.js'ten bağımlılık alır. |
| #44 | #35 | İçerik zenginleştirme araştırması `docs/icerik/` (envanter, hedefler, kaynaklar, üretim rehberi, konu ve kelime listeleri). Yalnız belge; içerik üretilmedi. |
| #45 | #15 | Görev kitabı siteye gömüldü: iframe yok, `agac.js` `kitapAc(kapsayici, kopru)` ile sitenin içinde gölge kökte (shadow DOM) çizilir. Telefonda tek kaydırma. Alt menüde "Konular" sekmesinin adı **Görevler** oldu (adres hâlâ `#/konular`). |

Supabase'e uygulanan migration'lar: `20261215_ing_kelime_kaynak` (kaynak kısıtına 'kelime'), `20261216_ing_cevap_gecmisi` (yalnız okuyan özet fonksiyonu, RLS'e uyar).
Şu anki sürümler: `app.js?v=50`, `agac.js?v=13`, `agac.css?v=13`, `sw.js` `SURUM = 'defter-v23'`.

## Bilinen küçük ödünler (bilerek böyle)
- Yarım kalıp sürdürülen günlük akış oturumunda sonuç ekranındaki "Devam: <sonraki adım>" düğmesi çıkmaz (fonksiyon saklanamıyor); kişi ana sayfadan devam eder.
- Yol haritası yoklamaları (`bitince` olan oturumlar) yarım kalırsa saklanmaz, baştan başlar.
- Görev testleri hâlâ görev kitabının kendi test motorunda (`agac.js`); sitenin soru ekranındaki ipucu/dinle düğmeleri orada yok.

## Yapılacaklar
Akif'in kararları köşeli parantezde. Ses işleri ayrı ve kapsamlı bir seslendirme işi olarak ele alınacak [Akif: şimdilik sese girme].

### Büyük işler
1. **Üretim (serbest yazma, mülakat, rol oyunu)** yok; konuşma yalnız cümle okumak. Yapay zekâ çıkarıldı (#4), yapay zekâsız bir yolu düşünülmeli. [Akif: ertelendi]
2. **Gerçek dinleme** yok: diyalog/anons + anlama soruları. Şu an tek cümle dikte. [Akif: ertelendi]
3. **İçerik üretimi**: okuma metinleri A2 10, B1 11, B2 11 (hedef seviye başına 20+); görev havuzları küçük. Yol haritası `docs/icerik/`te. Önce 02-hedefler ve 03-kaynaklar'daki "doğrulanamadı" işaretli 34 yer kaynağından kontrol edilmeli, aday kelimelerin (`aday-kelimeler.json`) seviyeleri doğrulanmalı.
4. **Detaylı ders içerikleri**: `agac-detayli.js` boş, 93 görevin her biri için uzun anlatım yazılacak (biçim dosyanın başında).
5. **Görev testlerini sitenin soru ekranına taşımak** (`oturum()`): tek motor, ipucu ve yazım toleransı aynı olur.
6. **Seslendirme işi (toplu)**: #9 kişinin eklediği kelimelerin sesi; ders kartlarında ve görev testlerinde dinle düğmesi; görev sorularının sesleri (bu yüzden dinlemeye girmiyorlar); `docs/ses-bekleyen.json`'daki 3 cümle; kelime tekrarında her kartta çıkan "sesi hazır değil" uyarısı.
7. **Görünüş**: görev kitabının renkleri sitenin geri kalanından farklı; telefonda görev kitabının sol menüsü uzun (seçimde ağaca kaydırılıyor ama menü yine üstte). [Akif: görünüş sonraya]

### Küçük işler
- SBS seviye sınavı yarıda kalınca baştan başlıyor (yalnız gönderilemeyen sonuç saklanıyor, `sbsBekleyen`).
- Günlük hatırlatıcı yok (PWA bildirimi ya da takvim dosyası).
- SRS: kutu 1'deki yanlışlar sırada geride kalabiliyor; öncelik verilmeli.
- Şıklı soru oranı hâlâ yüksek (#3).
- #27'nin kutuları işaretlenmedi: maddelerin çoğu PR #28, #40, #41, #42'de kapandı; kalanlar gözden geçirilip issue kapatılmalı. PIN düz metin maddesi Akif kararıyla yapılmayacak.
- `CLAUDE.md`'de edge function (Gemini) hâlâ anlatılıyor; site Gemini'yi artık çağırmıyor (#34, `yapayZeka` boş). Function silinsin mi, Akif karar verecek.
- Backlog: #25 B1+ arayüz İngilizce, #10 ebeveynler için kolay mod, #11 aile meydan okuması.

## Devralırken
- `git pull`, sonra iş için issue + dal + PR (CLAUDE.md "Çalışma akışı"). Testler Deneme-SK ile.
- `app.js` büyük ve sık değişiyor: aynı anda iki büyük `app.js` işi açma; birleştirirken `?v=N` ve `SURUM` çakışmalarına bak (iki PR aynı numarayı artırmış olabilir, birleştirince bir üstüne çıkar).
- Migration gerekirse issue aç, Akif uygular.
