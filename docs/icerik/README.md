# İçerik zenginleştirme araştırması (#35)

Tarih: 2026-12-15/16. Yalnız araştırma: bu klasör içerik üretmez, siteye bir şey eklemez.
Araştırmayı Claude alt ajanları (Sonnet) yaptı; koordinatör (Claude Opus) sonuçları kodla karşılaştırıp düzeltti.

| Dosya | Ne var |
|---|---|
| [01-envanter.md](01-envanter.md) | Bugünkü içerik: seviye, konu, görev ve deste başına sayılar; biçim kuralları; ne kadar sürede tükendiği; boşluklar sırası |
| [02-hedefler.md](02-hedefler.md) | CEFR, Cambridge Key/Preliminary/First, Milton, Oxford 3000/5000, EVP/EGP ölçüleriyle seviye başına hedef sayılar |
| [03-kaynaklar.md](03-kaynaklar.md) | Açık lisanslı kaynaklar, lisans durumu (birebir / uyarlama / yalnız ilham), dinleme diyaloğu biçimleri |
| [04-uretim-rehberi.md](04-uretim-rehberi.md) | Kim yazar, kim denetler, biçim kuralları, kalite kontrol listesi, betik kontrolleri, üretim sırası |
| [05-konu-ve-kelime-listeleri.md](05-konu-ve-kelime-listeleri.md) | Hazır konu planları: okuma konuları, diyalog durumları, gramer boşlukları, deste önerileri, phrasal verb adayları |
| [aday-kelimeler.json](aday-kelimeler.json) | A2/B1/B2 için 30 deste önerisi, 1107 aday kelime (mevcut destelerle çakışmasız; seviyeleri doğrulanmalı) |
| [kelime-seviye-kontrol.md](kelime-seviye-kontrol.md) | Aday kelimelerin seviye kontrolü (#50): önerilen seviyeyle uyuşmayan 564 kelime |
| [mevcut-kelimeler.txt](mevcut-kelimeler.txt) | 2026-12-15'te destelerde olan 752 tekil kelime ve seviyesi (çakışma kontrolü için) |

## Kısa sonuç

**Bugün ne var, ne kadar yetiyor** (günde 20 yeni soru + 1 metin):

| Alan | Var | A2→B2 öğrencisi için yeter |
|---|---|---|
| Soru (günlük havuz) | 1056 (A2 202, B1 299, B2 212) | ~5 hafta (A2-B2 soruları) |
| Okuma metni | 46 (A2 10, B1 11, B2 11) | ~5 hafta |
| Deste kelimesi | 752 tekil (A2 178, B1 261, B2 180) | ~7 hafta (günde 10 kelimeyle) |
| Görev başına soru | 93 görevin 60'ında tam 10 | Her denemede aynı 10 soru |
| Dinleme diyaloğu | yok | - |

**Hedef** (A2-B2, kanıta dayalı öneri; ayrıntı 02):

| Alan | A2 | B1 | B2 |
|---|---|---|---|
| Okuma metni | 30 (500-800 karakter, 4 soru) | 35-40 (800-1100, 5 soru) | 40 (1100-1500, 5-6 soru) |
| Deste kelimesi | 800-900 | 900-1000 | 1000-1200 |
| Görev / soru havuzu | 30 görev × 24-30 | 30-35 × 24-30 | 30-35 × 24-30 |
| Dinleme diyaloğu | 25-30 | 30 | 30-35 |

Yani açık büyük: okumada ~3 kat, kelimede ~4-5 kat, görev sorularında ~2-3 kat.

**Öncelik sırası** (en çok fayda / en az iş):
1. Görev sorularını 10'dan 20-25'e çıkarmak (60 görev × ~12 = ~700 soru). Görev kitabı ana yol ve şu an ezberle geçiliyor.
2. A2-B2 okuma metinleri (önce A2 ve B2; konu listesi 05'te hazır).
3. A2-B2 yeni desteler (aday listesi hazır; seviye doğrulaması gerekir).
4. Dinleme diyalogları: önce iki sesli oynatıcı için kod işi gerekir, sonra içerik.
5. Eksik gramer görevleri (05 §3: ör. B1 amaç cümlesi, had better/would rather, gelecek zaman cümlecikleri).

**Telif kararı:** En güvenli yol, listeleri (kelime, konu) kaynaktan alıp cümle ve soruları kendimiz yazmak. Birebir kullanılabilecekler: Tatoeba'nın CC BY cümleleri (yazar atfıyla), VOA Learning English metinleri (kamu malı, kredi), Gutenberg. ShareAlike/NC içerik (Wikipedia, Wiktionary, DailyDialog) repoya girmez. Repoda LICENSE dosyası yok; dış kaynaklı içerik girmeden önce Akif karar vermeli.

## Akif'in kararını bekleyenler

- Repo lisansı ve "Kaynaklar" sayfası (dış kaynak kullanılacaksa).
- Dinleme diyalogu için iki ses (ör. `af_heart` + bir erkek ses) ve diyalog oynatıcısı (kod issue'su).
- Günde kaç yeni kelime (öneri 8-10; Leitner yükü 02 §1.5).
- Hangi alandan başlanacağı (yukarıdaki sıra öneri).

## Bilinen eksikler

- `02`/`03`: 2026-12-16'da "doğrulanamadı" işaretli 34 yerin 26'sı kaynağından kontrol edildi (6'sı düzeltildi); kalan 8'i bulunamayan ya da meta not. Gemini sonuçlarının bir kısmı Sonnet ile örneklendi.
- `05`: Aday kelime seviyeleri Gemini ile kontrol edildi, sonuç `kelime-seviye-kontrol.md`'de (yarıya yakını farklı seviyede çıktı; deste yazarken ona göre seçilmeli). Gramer boşlukları görev adlarına göre çıkarıldı; soru bankasında dağınık soru olabilir.
- `CLAUDE.md` "SBS_SORULAR şu an boş" diyor, gerçekte 180 soru var (bu PR'da değiştirilmedi).
