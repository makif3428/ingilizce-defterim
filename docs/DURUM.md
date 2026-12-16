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
- Görev testleri görev kitabının kendi test motorunda (`agac.js`) kalacak [Akif 2026-12-16: ders anlatımından sonra ya da doğrudan teste geçilince test ağaç kısmında çözülsün; sitenin soru ekranına taşınmayacak].

## Yapılacaklar
Akif'in kararları köşeli parantezde (2026-12-16).

### Sırada
1. **Detaylı ders içerikleri**: `agac-detayli.js` boş, 93 görevin her biri için uzun anlatım (biçim dosyanın başında). [Akif: Gemini yazar, Sonnet hafifçe denetler]
2. **İçerik üretimi**: okuma metinleri tamamlandı (#50: A1 16, A2 21, B1 21, B2 21, C1 20; sesleri bekliyor). Doğrulama yapıldı (`docs/icerik/kelime-seviye-kontrol.md`). Kalan: görev havuzları küçük, yeni kelime desteleri, dinleme. Yol haritası `docs/icerik/`te. Önce 02-hedefler ve 03-kaynaklar'daki "doğrulanamadı" işaretli 34 yer kaynağından kontrol edilmeli, aday kelimelerin (`aday-kelimeler.json`) seviyeleri doğrulanmalı. [Akif: Gemini üretir, Sonnet hafifçe denetler]
3. **Görevlere sesli dinleme soruları** eklenecek (soru türü); sesleri sonra üretilip eklenecek. Bütün görev sorularının seslendirilmesine gerek yok.
4. `docs/ses-bekleyen.json`'daki 3 cümlenin sesi.
5. **Ses üretim hattı**: Kokoro'yu Akif'in bilgisayarı yerine Gemini/Google aboneliğinin sunduğu bulut GPU'sunda (araştırılacak) çalıştırmak; her ses Whisper'dan geçirilip "metin / ses / Whisper dökümü" yan yana bir listede gösterilsin, Akif eşleşmeyenlere bakar.

### Rafta / sonraya
- **Üretim (serbest yazma, mülakat, rol oyunu)** [Akif: rafa kalktı, panoda Ertelendi].
- #9 kişinin eklediği kelimelerin sesi [Akif: yapay zekâ işine dahil, rafa kalktı].
- **Gerçek dinleme** (30-90 saniyelik diyalog/anons + anlama soruları; şu an tek cümle dikte) [Akif: ertelendi].
- Ders kartlarında ve görev testlerinde dinle düğmesi [Akif: gerek yok; görevlerde sese yalnız okuma ve kelime kısmında gerek var, onlar zaten sitenin sesli sayfalarına gidiyor].
- **Görünüş**: görev kitabının renkleri sitenin geri kalanından farklı; telefonda sol menü uzun [Akif: sonraya].

### Küçük işler [Akif: sonra konuşulacak]
- SBS seviye sınavı yarıda kalınca baştan başlıyor (yalnız gönderilemeyen sonuç saklanıyor, `sbsBekleyen`).
- Günlük hatırlatıcı yok (PWA bildirimi ya da takvim dosyası).
- SRS: kutu 1'deki yanlışlar sırada geride kalabiliyor; öncelik verilmeli.
- Şıklı soru oranı hâlâ yüksek (#3).
- #27'nin kutuları işaretlenmedi: maddelerin çoğu PR #28, #40, #41, #42'de kapandı; kalanlar gözden geçirilip issue kapatılmalı. PIN düz metin maddesi Akif kararıyla yapılmayacak.
- Edge function `ing-yapay-zeka`: Gemini kısımları (çeviri/kelime kontrolü) artık kullanılmıyor (#34), ama **toplu Kokoro ses yüklemesi bu function'dan geçiyor, function silinmez**. Ölü Gemini kodunun temizlenmesi Akif'in kararına bağlı.
- Backlog: #25 B1+ arayüz İngilizce, #10 ebeveynler için kolay mod, #11 aile meydan okuması.

## Devralırken
- `git pull`, sonra iş için issue + dal + PR (CLAUDE.md "Çalışma akışı"). Testler Deneme-SK ile.
- `app.js` büyük ve sık değişiyor: aynı anda iki büyük `app.js` işi açma; birleştirirken `?v=N` ve `SURUM` çakışmalarına bak (iki PR aynı numarayı artırmış olabilir, birleştirince bir üstüne çıkar).
- Migration gerekirse issue aç, Akif uygular.
