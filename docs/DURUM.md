# İngilizce Defterim: durum ve devir notu

Son güncelleme: 2026-12-31 (Akif'in Claude'u). Akif'in limiti bittiğinde işi Karpuz devralsın diye yazıldı.
Kod bilgisi `CLAUDE.md`'de; burada ne yapıldı, nerede kalındı ve sırada ne var yazıyor.

## Sunucu işleri (2026-12-30, canlı veritabanına uygulandı)
- Uygulanma sırası: `20261230_ing_pinsiz_koruma`, `20261230_ing_eski_kayit_korumasi`, `20261230_ing_yazmalar`. Önce boş bir yerel veritabanında 35 denemeyle sınandı.
- Eski cihazın geç gelen kutu ve kelime kaydı yeni ilerlemeyi ezmez; sessizce atlanır.
- Yazma/mülakat metinleri yalnız PIN'li profilde `ing_yazmalar`'a yedeklenir; PIN'siz profilinkiler cihazdan çıkmaz (Akif kararı). Cevap sayılmaz.
- PIN'siz profile PIN koymak ve onu kaldırmak yalnız yöneticiden.

## Nerede kaldık (2026-12-22 19:35)
- **22 Aralık'ta canlıdaki:** `defter-v43`, `app.js?v=73`. Akşam çıkanlar: yerleştirme sınavında ek soru (PR 104), A1-A2 görev testlerine dinleme soruları (PR 103), sıfat-zarf görevi (PR 102). Ondan önce: hakemden kalan içerik + yazma ve mülakat (PR 96), son 41 ses (PR 97), yeni tasarım + görev kilidi (PR 98), anlamsız çeviri cevabı (PR 99). Yarım kalan iş yok.
- **Karpuz'a:** A1-A2 testleri artık 13 soru, 3'ü dinleme; gerçek telefonda (özellikle iPhone) ses denenmedi, denersen yaz. Yerleştirme sınavı sınırda kalana ek soru soruyor, 40'ı geçmesi hata değil. Kilit artık herkes için geçerli; dün açık görünen üst seviye görevler kilitli olabilir. Biten görevler ve ilerleme duruyor. Renkler Akif'in sonraki kararına kadar böyle kalacak.
- **Mikrofon:** Akif yaklaşık bir hafta önce telefonda denedi, çalışıyordu; yeni tasarımdan sonra yeniden denenmedi.
- **Bilinen:** Beklenen cevapla neredeyse hiç ortak kelimesi olmayan doğru çeviri ("Don't worry" yerine "No problem") sorulmadan yanlış sayılır; çıkarsa kabul listesine eklenir. SBS sınavında alt menü hâlâ görünüyor.
- **Açık işler:** #64 (dinleme soruları A1-A2'de canlıda; tutarsa B1 ve üstü), #15 (kalan maddeler; EGP'den farklı 22 görevin seviyesi Akif'in kararını bekliyor), #9 (eklenen kelimelere ses, planı hazır), #10 ve #11 (önce konuşulacak), #81 (yalnız depoda olmayan `ACIK-ISLER` dosyası kaldı).

## 2026-12-31: v44 hakem raporundan dört karar
- **Sürümler:** `app.js?v=78`, `agac.js?v=38`, `sw.js` `defter-v45`. Migration yok.
- **Kelime freni [Akif]:** Günlük tur 12 kelime. Bekleyen tekrar 12'yi aşınca hiç sorulmamış kelime gelmez, günde en çok 5 yeni kelime (`kelimeTurSecimi`, `gunluk.js`). Kayıtlı kutu ve tarihler değişmedi.
- **Kelime ipucu [Akif]:** Çekimli kelimede kök yerine biçim yazar ("biçim: çoğul").
- **Çeviri [Akif]:** "didn't liked", "goed", "should to go", "more tall", "there is five" sormadan yanlış (`kalipHatalari`, `ceviri.js`). Zaman uyumu hataları hâlâ kişiye sorulur.
- **Tur sonu önerisi [Akif]:** Tur bitince isteğe bağlı tek öneri (`oneri.js`): çarşamba yazma, cumartesi konuşma, öteki günler sıradaki ders. Durak değildir.
- **Denenmedi:** Gerçek telefon.

## 2026-12-30: hakem raporu, tekrar yükü ve gramer hatası
- **Sürümler:** `app.js?v=76`, `agac.js?v=36`, `sw.js` `defter-v44`. Migration'lar üstteki bölümde.
- **İçerik:** B1-B2'nin 46 görevine 138 dinleme sorusu, 394 okuma sorusuna açıklama, B2 destelerinde 30 yeni kelime, A1 yerleştirmeye 4 soru, hakem raporundaki hatalı sorular. 198 yeni ses kovada, listeler boş.
- **Animasyonlar:** `hareket.js` (soru ve sayfa geçişi, doğru/yanlış tepkisi, puan sayacı, konfeti). "Hareketi azalt" açıkken kapalı.
- **Denenmedi:** Gerçek telefon (özellikle iPhone'da ses ve animasyon), PIN'li profilde gerçek yazı yedeği.
- **Tekrar [Akif]:** Bekleyen tekrar 30'u aşınca günlük turda yeni soru gelmez, 15 sorunun hepsi tekrar olur (`BIRIKME_ESIK`, `kutu.js`).
- **Mezuniyet [Akif]:** 6. kutuda vadesi gelip ipucusuz bilinen gramer sorusu ve kelime bir daha sorulmaz (`sonraki` = 9999-12-31, şema aynı). Soru başka yerde yanlış yapılırsa 1. kutuya döner.
- **Görev testi [Akif]:** Tekrar kutusuna yalnız yanlışlar girer. Doğru bilinen soru günlük turda yeni diye gelmez (cevap geçmişinden). Kutudaki kartlar silinmedi.
- **Yeni kelime [Akif]:** Günde 5 (önce 10); eklenmiş kelimelerin tarihleri değişmedi.
- **Gramer hatası [Akif]:** Çeviride özne-fiil uyumu ve a/an hatası "Benimki de doğruydu" sorulmadan yanlış sayılır (`kesinGramerHatasi`, `ceviri.js`); emin olunamayan cümlede yine sorulur.
- **Açık:** Her gün 5 kelime eklenirse kelime yığını yine büyür (günlük turda 8 kelime sorulur).

## 2026-12-22: yerleştirme sınavında ek soru
- **Sürümler:** `app.js?v=73`, `sbs-kural.js?v=1`, `sbs_sorular.js?v=7`, `agac.js?v=33`, `dil.js?v=8`, `sw.js` `defter-v43`. Migration yok.
- **Kural [Akif]:** Bir seviyede 8'de 4 ya da 5 doğru sınırdır; o seviyeden 8 soru daha gelir (A1'de havuz küçük, 4), 16'da 10 ile geçilir. Kural `sbs-kural.js`'te, testli.
- **Neden:** Simülasyonda doğru yerleşme %72'den %79'a çıkıyor, iki ve üstü sapma %1,8'den %0,6'ya iniyor; ortalama 45 soru. Öğrenci oranları varsayım, gerçek veriyle ölçülmedi.
- **Kayıt:** Geçici sunucu hatasında sonuç cihazda kalır, yeniden gönderilir. Sunucu reddederse ekranda yeni seviye gösterilmez.
- **Sorular:** `sB1g10`, `sB2g13`, `sB2c12` değişti; `sA2c3` ve `sC1c2` ikinci geçerli sıralamayı da kabul eder.
- **Kalan:** Seviyesi şüpheli görünen 20 küsur SBS sorusu (yargı, ölçüm değil). Yönetici panelinde "SBS'yi şimdi aç", açılmış tam sınavı iptal eder.

## 2026-12-22: görev testlerine dinleme soruları (#64)
- **Sürümler:** `app.js?v=72`, `agac.js?v=32`, `agac.css?v=16`, `dil.js?v=7`, `agac-dinleme.js?v=1`, `agac-test.js?v=1`, `sw.js` `defter-v42`. Migration yok.
- **[Akif]:** A1 ve A2'nin 48 görevine 3'er soru (144). Cümle yalnız sesli çalınır, yazısı cevaptan sonra görünür; şık seçilir ya da duyulan yazılır. Puana sayılır.
- **Atlama:** "Şu an dinleyemiyorum" soruyu toplamdan düşer, yanlış yazmaz; ses inmezse de atlanabilir. Atlanmazsa test 13 soru, geçmek için 11 doğru.
- **Ses:** 144 sorunun sesi kovada. Gerçek telefonda (özellikle iPhone) denenmedi.

## 2026-12-22: sıfat-zarf görevi ve EGP kontrolü (#15)
- **Sürümler:** `app.js?v=71`, `agac.js?v=31`, `agac-veri.js?v=3`, `kilit.js?v=3`, `agac-sorular.js?v=14`, `agac-dersler.js?v=7`, `agac-detayli.js?v=7`, `sw.js` `defter-v41`. Migration yok.
- **Yeni görev:** `sifat_zarf` (A2, quick / quickly, good / well): 20 soru, ders kartı, detaylı ders. Toplam 99 görev.
- **Kilit:** Sonradan eklenen görevler `ek: true` taşır; %80 hedefini yükseltmez, açık görevi kapatmaz (`tests/gorev-kilit.test.mjs`).
- **EGP kontrolü:** `docs/icerik/egp-kontrol.md`; 52 uyumlu, 13 kısmen, 22 farklı, 12 doğrulanamadı. Hiçbir seviye değişmedi, karar Akif'in.
- **Ses:** Yeni görevin 20 cümlesi yüklendi, liste boş.

## 2026-12-22: anlamsız çeviri cevabı sorulmuyor
- **Sürümler:** `app.js?v=70`, `agac.js?v=30`, `ceviri.js?v=11`, `sorular.js?v=19`, `kilit.js?v=2`. `sw.js` aynı (`defter-v40`). Migration yok.
- **[Akif]:** Çeviride kabul listesinde olmayan cevap cümleye benzemiyorsa ("a", "xx", alakasız cümle) "Benimki de doğruydu" sorulmadan yanlış sayılır. Kural: `cumleyeBenziyor()` (`ceviri.js`), testi `tests/ceviri.test.mjs`.

## 2026-12-22: yeni tasarım ve görev kilidi
- **Sürümler:** `app.js?v=69`, `style.css?v=26`, `agac.js?v=29`, `agac.css?v=15`, `yol.js?v=5`, `yds.js?v=5`, `yazma.js?v=2`, `karsilama.js?v=3`, `dil.js?v=6`, `kilit.js?v=1`, `simge.js?v=1`, `sw.js` `defter-v40`. Migration yok.
- **Tasarım [Akif]:** "Hat haritası": Bugün sayfası günün turu, görevler seviye > konu hattı > durak, soru ekranı menüsüz ve altta sonuç çubuğu. Koyu görünüm var. Yol haritası İlerleme'nin içinde.
- **Ders ve test:** Görev kutusunda Derse başla, Teste geç, Detaylı ders; üçü tam ekran açılır. Telefonun geri tuşu yalnız o ekranı kapatır.
- **Görev kilidi [Akif]:** Bir konu bulunulan seviyede bitince o konunun bir üst seviyesi, seviyenin %80'i bitince üst seviyenin tamamı açılır. Kilitli görevde detaylı ders okunur. Günlük tur kendi seviyesinin üstünden sormaz.
- **Karar [Akif]:** Turuncu "çok yakın" uyarısından Akif vazgeçti; küçük yazım farkında mevcut davranış (yeşil Doğru) kalıyor.

## 2026-12-22: hakemden kalan içerik, yazma ve mülakat (#4)
- **Sürümler:** `app.js?v=68`, `style.css?v=25`, `agac.js?v=28`, `sorular.js?v=18`, `sbs_sorular.js?v=6`, `ceviri.js?v=10`, `desteler.js?v=6`, `agac-sorular.js?v=13`, `agac-dersler.js?v=6`, `agac-detayli.js?v=6`, `dil.js?v=5`, `yazma.js?v=1`, `sw.js` `defter-v39`. Migration yok.
- **İçerik:** İki doğru şıklı sorular, "forget/left", dolaylı anlatım ve subjunctive notları düzeltildi; gösterilen yazım İngiliz, Amerikan yazımı da kabul edilir.
- **Yazma ve mülakat (`#/yazma`):** 44 görev, örnek cevap ve kontrol listesi. Yapay zekâ yok; yazılanlar yalnız cihazda, günlük hedefe sayılmaz.
- **Sesler tamam:** bu işin 41 cümlesi (20 içerik + 21 mülakat sorusu) Kokoro ile üretilip `ing-sesler` kovasına yüklendi; `docs/ses-bekleyen.json` ve `docs/ses-bekleyen-yazma.json` boş.

## 2026-12-22: sesler (#63)
- Sürüm değişmedi, migration yok; site sesleri doğrudan `ing-sesler` kovasından çalar.
- Kokoro → Whisper → Gemini hattından 3104 ses yüklendi: yeni sorular, desteler, YDS kelimeleri ve yeni görevler.
- **Kalan yok, #63 kapandı:** Bozuk çıkan 186 ses de düzeltilip yüklendi; listeler boş. Türkçe isimler artık fonemle, tek kelimeler taşıyıcı cümleyle üretiliyor.
- **Colab denendi:** Aynı 150 ses laptopta 708 sn, Colab T4'te 91 sn sürdü. Not defteri ortak Drive'da: `Ingilizce-Ortak/Ses Dosyaları/ses-uretimi-v2.ipynb`.

## 2026-12-22: görev kitabı denetimi (#15)
- **Sürümler:** `app.js?v=67`, `agac.js?v=27`, `agac-veri.js?v=2`, `agac-esleme.js?v=3`, `agac-sorular.js?v=12`, `agac-dersler.js?v=5`, `agac-detayli.js?v=5`, `sw.js` `defter-v38`. Migration yok.
- **5 yeni görev [Akif]:** `kelime_sirasi`, `this_that` (A1), `iyelik_zamir`, `ozne_sorusu`, `ed_ing` (A2). Her birinde 20 soru, ders kartı ve detaylı ders var. Toplam 98 görev.
- **Kilitler [Akif]:** `dolayli_soru` artık `soru_kelime`'ye bağlı; `question_tag`, `ps_olumsuz_soru` ve `non_defining` öneriye döndü. Kural tek yerde: `kilitAcik()` (`agac-veri.js`). Eskiden açık olan görev kapanmaz (`eskiOn`, `tests/gorev-kilit.test.mjs`).
- **Seviye:** `phrasal_ayrilabilir` C1'den B1'e indi; bazı GSE değerleri düzeltildi.
- **Dersler:** `gecmis_soru`, `past_perfect`, `should` kartları ve 5 `zamir` sorusu düzeltildi. Eşlenmemiş yaklaşık 150 eski soru ölçtüğü göreve bağlandı.
- **Kalan:** EGP doğrulaması yapılmadı; sıfat-zarf (good/well, -ly) görevi yok. Yeni sesler yüklendi (aşağıdaki #63).

## 2026-12-22: boş 404 kaydı silmiyor
- **Sürümler:** `app.js?v=66`, `sw.js` `defter-v37`. Migration yok.
- Supabase kütüphanesi gövdesi boş ya da `[]` olan 404'ü başarı sayıyordu; kuyruktaki kayıt sunucuya ulaşmadan silinebilirdi. `sbFetch` yazma isteklerinde bunu hataya çevirir, kayıt #88'deki gibi ayrılır. Test: `tests/bos404.test.mjs` (gerçek kütüphane, sahte ağ).

## 2026-12-22: kayıt kuyruğu, yazmalı ağırlık, 120 yeni soru
- **Sürümler:** `app.js?v=65`, `agac.js?v=26`, `sorular.js?v=17`, `ceviri.js?v=9`, `okuma.js?v=9`, `mesleki.js?v=5`, `yds.js?v=4`, `yds_sorular.js?v=3`, `sw.js` `defter-v36`. Migration yok.
- **#88:** Kodsuz 4xx (408 ve 429 dışında) artık "internet yok" sayılmaz; kayıt `ingDefter.reddedilen` listesine `koru` işaretiyle ayrılır, kuyruk sürer. `koru` kayıtları 200 sınırından düşmez; cevap ve kelime eklemeleri her açılışta yeniden denenir. Öteki kayıt türleri listede kalır, kendiliğinden gönderilmez.
- **#3 [Akif]:** 89 şıklı soru yazmalıya çevrildi (`pratik_ek5.js`, kimlikler aynı).
- **#65 [Akif]:** 120 yeni soru (A1-B2'ye 30'ar; 75 yazmalı `pratik_ek4.js`, 45 çeviri `ceviri.js`). Ana banka 831 soru, şıklı oranı %58'den %39'a indi.
- **#74:** Doğru şıkkın tek başına en uzun olması: okuma %42'den %33'e, mesleki %38'den %25'e, YDS %27'den %24'e. 106 mesleki soruya A2-C1 seviye verildi.
- **Ses:** Yeni cümlelerin sesi yüklendi (#63).

## 2026-12-21: hız ve erişilebilirlik (#77, #78)
- **Sürümler:** `app.js?v=64`, `style.css?v=24`, `agac.js?v=25`, `agac.css?v=14`, `yds.js?v=3`, `yol.js?v=4`, `kutu.js?v=1`, `sw.js` `defter-v35`. Migration yok.
- **#77:** YDS dosyaları yalnız gereken profilde iner. Ağ 4 saniyede yanıt vermezse önbellekteki kopya açılır; yarım kurulum eski önbelleği silmez.
- **#78:** Kontrast en az 4,5; duyuru yalnız geri bildirim alanlarında; görev penceresinde odak içeride kalır; dokunma alanları 44 px; iPhone simgesi eklendi.
- **#79:** Kutu hesabı `kutu.js`'e ayrıldı ve testleri yazıldı. **#76:** Yol haritası son 1000 cevaptan eskisini de sayar.

## 2026-12-21: tekrar dengesi, günlük hedef, yönetici çıkışı, 99 soru
- **Sürümler:** `app.js?v=63`, `agac.js?v=24`, `sorular.js?v=16`, `ceviri.js?v=8`, `agac-sorular.js?v=11`, `agac-detayli.js?v=4`, `sbs_sorular.js?v=5`, `pratik_ek.js?v=3`, `sw.js` `defter-v34`.
- **#70 [Akif]:** Günlük tur 15 soru kalır. Geciken tekrar 10'u aşınca en çok 13 tekrar + en az 2 yeni soru gelir (`gunlukPay()`).
- **#76 [Akif]:** "Yanlışlarımı tekrar çöz" günlük hedefe sayılır, yarışa ve istatistiğe girmez (`kaynak: 'tekrar'`, `soru_id` sonunda `~t`).
- **Yönetici çıkışı:** Migration `20261221_ing_yonetici_cikis`; uygulanmamışsa da çıkış çalışır.
- **Tekrar kutusu:** Kimliği 20 karakterden uzun görev sorularının kutusu kaydedilmiyordu; migration `20261221_ing_kutu_kimlik` sınırı 40'a çıkarır.
- **#65:** Kalan 25 göreve 99 soru; bütün görevlerde en az 15 soru var. **#74:** eski sorulardaki hatalar düzeltildi.

## 2026-12-21: altyapı (#79, #80, #81)
- **Testler (#79):** `node --test "tests/*.test.mjs"` (31 test, paket kurulumu yok): cevap karşılaştırma, soru dosyalarında içerik denetimi, `?v=` tutarlılığı, söz dizimi, `dil-kontrol.py`. PR'larda `.github/workflows/test.yml` çalıştırır. Tekrar kutusu mantığı `app.js` içinde olduğu için henüz test yok; `app.js`'ten ayrılınca eklenecek.
- **Şema (#80):** `supabase/schema/00_baslangic.sql`, canlıdan salt okunur çıkarıldı; boş projede migration'lardan önce çalışır, canlıya uygulanmaz.
- **Belgeler (#81):** `CLAUDE.md` güncel koda göre düzeltildi, bekleyen ses sayıları listelere yönlendirildi.

## 2026-12-21: hata düzeltmeleri, ☰ menü, 611 yeni görev sorusu
- **Sürümler:** `app.js?v=62`, `agac.js?v=23`, `agac-sorular.js?v=10`, `style.css?v=23`, `sw.js` `defter-v33`. Migration yok.
- **Hatalar (PR 82):** #68, #69, #71, #72, #73, #75 bitti. #70 ve #76'nın kalan kısımlarının kararları issue yorumlarında [Akif].
- **Alt menü (PR 83, #67):** Bugün, Görevler, Kelimeler, ☰ Menü. Menü sırası: Tekrar, Yol haritası, YDS, SBS, İlerleme, Profil değiştir [Akif].
- **Görev soruları (#65):** 60 göreve 611 yeni soru (PR 84-86'nın içeriği). A2-B2 parçasındaki 387 sorunun hepsi okundu, 31'i düzeltildi. Yeni soruların sesi yok, `docs/ses-bekleyen.json`'a da henüz eklenmedi; ses işleri şimdilik rafta [Akif].

## 2026-12-20: giriş denemeleri, yönetici oturumu, yerel kütüphane
- **Sürümler:** `app.js?v=57`, `sw.js` `defter-v28`. Migration `20261220_ing_guvenlik`.
- **Yönetici girişi:** şifreyi yalnız `ing_yonetici_giris` kontrol eder, jsonb döner (`tamam`, `kalan`, `kilit`, `anahtar`, `bitis`). Öteki yönetici fonksiyonları `x-ing-anahtar` başlığındaki 12 saatlik '*' anahtarına bakar; istemci `yonRpc()` kullanır, şifreyi saklamaz.
- **Kademeli kilit:** PIN ve yönetici girişinde 5 yanlışta 5 dk, sonra 30 dk, sonra hep 2 saat. Doğru girişte ya da son yanlıştan 24 saat sonra sıfırlanır. PIN'i yalnız `ing_pin_kontrol` karşılaştırır.
- **Kaldırılan profiller** yalnız yönetici oturumunda görünür. anon/authenticated TRUNCATE izni kalktı.
- **Supabase kütüphanesi** depoda: `kutuphane/supabase-2.120.0.js` (npm paketiyle aynı, MIT).

## 2026-12-20: YDS hazırlık bölümü, SBS istatistikleri, yeni desteler
- **Sürümler:** `app.js?v=56`, `style.css?v=22`, `yds.js?v=1`, `yds_sorular.js?v=1`, `yds_desteler.js?v=1`, `sbs-istatistik.js?v=1`, `desteler.js?v=5`, `dil.js?v=2`, `dil-en.js?v=2`, `agac.js?v=18`, `sw.js` `defter-v27`. Migration `20261220_ing_yds` uygulandı.
- **YDS (`#/yds`, `yds.js`):** pratik (40), tek bölüm (10), deneme (80 soru, 180 dk, yarıda kalınca sürer), sonuç + puan grafiği. Sorular özgün: `yds_sorular.js` 20 örnek + 160 pratik + `deneme1` 80. Yeni deneme `set: 'deneme2'` ile eklenir; her bölümün sayısı tam olunca kendiliğinden görünür. Yanlış doğruyu götürmez (isteğe bağlı açılır). Ses yok.
- **Sayım:** cevaplar `kaynak: 'yds'`, hedefe, seriye ve yarışa sayılır [Akif]; yanlışlar tekrar kutusuna girer. Deneme sonucu `'yds-sonuc'`, hiçbir sayıya girmez.
- **Görünürlük:** `ing_profiller.yds`: boş = otomatik (B1 ve üstü), 'acik', 'kapali'; yönetici panelinden değişir.
- **YDS kelimeleri:** `yds_desteler.js`, 995 kelime, 34 deste, sınavlarda kaç kez çıktığıyla. Ayrıca `desteler.js`'e 8 genel deste.
- **Yönetici paneli:** SBS istatistikleri (`sbs-istatistik.js`, `#/yonetici/<profil>/sbs`).
- **Temizlik:** sitedeki ölü Gemini kodu silindi (edge function duruyor, toplu ses oradan yükleniyor).
- **Bekleyen sesler:** `docs/ses-bekleyen-deste.json` ve `docs/ses-bekleyen-yds.json` (sayı için listelere bak; iki listede ortak kayıtlar var). Eski 16 ses 2026-12-20'de yüklendi, `docs/ses-bekleyen.json` boş. YDS kelimeleri de seslendirilecek, zamanını Akif söyleyecek [Akif, 2026-12-20].

## Eski durum (2026-12-17 20:35)
- **Canlıda:** `defter-v26`, `app.js?v=55`. #25 (PR #58), A1 hazırlığı (#57) ve sesler (#59, #60) birleşti.
- **Devam düğmesi (canlıda, `app.js?v=55`, `defter-v26`):** Günlük akışta yarım kalıp sürdürülen gramer oturumunun sonunda artık "Devam: <sonraki adım>" düğmesi çıkıyor. Kayda `gunluk` işareti konuyor, kalan adımlar (`gunlukAdimlari` / `gunlukKos`) o anki duruma göre yeniden kuruluyor.
- **16 ses** (önce bekleyenler): 2026-12-20'de yeniden üretilip kovaya yüklendi.
- **Test profilleri:** Deneme-MAK ve Deneme-SK'nın SBS kilidi 0'a alındı (Akif). Deneme-MAK'taki 0/40 test kaydı bilerek duruyor.

## 2026-12-17: İngilizce arayüz (#25)
B1 ve üstü profillerde arayüz İngilizce (A1-A2 Türkçe). `dil.js` + `dil-en.js` (anahtar = Türkçe metin), `tools/dil-kontrol.py` eksik/yanlış çeviriyi bulur. İlerleme sayfasında "Arayüz dili: Otomatik / Türkçe / English" (profil başına, localStorage). app.js, agac.js, yol.js, karsilama.js metinleri taşındı; içerik, ders/kural metinleri, konu-deste-görev adları, yönetici paneli ve profil seçilmeden önceki ekranlar bilerek Türkçe. Yeni sürümler: `app.js?v=55`, `agac.js?v=17`, `yol.js?v=2`, `karsilama.js?v=2`, `dil.js?v=1`, `dil-en.js?v=1`, `sw.js` `defter-v26`.

## 2026-12-17: A1 kullanıcı hazırlığı (#56)
A1'den başlayan bir kullanıcı siteye girmeden önce yapılanlar. Hepsi Sonnet alt oturumlarında yapıldı, birleşik hâli yerelde denendi.
| Ne | Ayrıntı |
|---|---|
| A1 kullanıcı turu | Telefonda (375 px) baştan sona gezildi. Düzeltilenler: oturum sonunda "Ana sayfaya dön" ve alttaki "Bugün" aynı adrese gittiği için hiçbir şey yapmıyordu (`app.js`, aynı adrese giden bağlantı sayfayı yeniden çizer); Yol haritasındaki "Göreve git" eski seçimde kalıyordu (`agac.js` her açılışta seçimi yeniden okur); kelime tekrarında sesi olmayan her kartta çıkan uyarı kalktı; üst çubuk tek satır; "Kayıt gönderiliyor" şeridi içeriği itmiyor. #27'nin acil maddesi canlıda doğrulandı (hedef, seri, "Bugün N soru" ve görev ilerlemesi yenilemeden güncelleniyor). Boş geçmişli A1 kullanıcının ilk açılışı da denendi. |
| Detaylı ders temizliği | `agac-detayli.js`: A1/A2'nin 42 dersi (aşırı kesin ifadeler, "(Yanlış: …)" notları, dil hataları) ve bütün derslerde siz → sen. Gemini denetledi, Sonnet eledi. |
| Karşılama kartı | `karsilama.js` (yeni): ilk girişte bir kez çıkan kart (Bugünkü çalışma, Kelime defteri, Görevler) ve telefonda "ana ekrana ekle" ipucu. Anahtar `ingDefter.karsilandi.<profil>`. |
| Günlük hatırlatıcı | İlerleme sayfasında "Günlük hatırlatıcı kur": saat seçilir, her gün tekrarlayan alarmlı takvim etkinliği (.ics, Türkiye saati) iner. Gerçek web push kurulmadı (iPhone'da ana ekrana eklenmiş PWA şartı, VAPID + edge function + pg_cron + migration gerekir). |
| SBS kaldığı yerden | Yarım kalan SBS sınavı profil başına `ingDefter.sbsYarim.<profil>` ile 24 saat saklanır, SBS sayfasında "Devam et / Baştan başla" çıkar. `sbsBekleyen` davranışı aynı. |
| SRS önceliği | Vadesi gelen tekrarlarda (gramer ve kelime) küçük kutu önce (kutu 1 = yeni yanlışlar), aynı kutuda en eski vadeli önce. Sayı sınırları değişmedi. |
| SBS soru havuzu | `sbs_sorular.js` +80 soru (Gemini yazdı, Sonnet denetledi): A2 +10, B1 +30, B2 +30, C1 +10 (A1 12, A2 52, B1 72, B2 72, C1 52; toplam 260). Yeni sorular her seviyenin sonuna eklendi, eski kimlikler değişmedi. Çalışma, çeviri, görev soruları ve eski SBS sorularıyla benzerlik kontrolünden geçti (ikizler değiştirildi). SBS ekranında ses olmadığı için ses gerekmez. |
| Ses | `docs/ses-bekleyen.json`'daki 591 ses Kokoro → Whisper → Gemini hattından geçti: 575'i kovada (563 + Akif'in onayladığı 12), 16'sı listede kaldı: 4'ü Akif'e göre yanlış (yeniden üretilecek), 12'sine Claude + Gemini karar verecek. `uret_kokoro.py`'ye `TELAFFUZ` tablosu eklendi (ekran metni aynı, seslendirilen yazılış farklı). |

Test profilleri profil seçiminde görünür, haftalık yarışta görünmez (Akif'in kararı, 2026-12-20).

## 2026-12-15/16 gecesi canlıya çıkanlar
| PR | Issue | Ne |
|---|---|---|
| #40 | #39 | Küçük eksikler: görev soruları (`YENI_SORULAR`) günlük havuza ve zayıf konulara girdi (`HAVUZ = TUM_SORULAR + GOREV_SORULARI`, dinlemeye girmez); yarım kalan oturum kaldığı yerden sürer (`ingDefter.yarim.<profil>`, 24 saat); çok anlamlı kelime ikinci desteden eklenebilir (`ciftAnahtar(en, tr)`); mesleki dil kapalıysa görev kitabı menüsünde görünmez; çevrimdışı çıkışta PIN'li profilin anahtarı kuyruk boşalınca silinir (`ingDefter.cikisBekleyen`); içerik düzeltmeleri (tek doğru şık, kabul listeleri, there_is dersi, kopya sorular). |
| #41 | #37 | Tek günlük akış: "Bugünkü çalışmayı başlat" = gramer tekrarı → vadesi gelen kelimeler (en çok 8, yazmalı) → günün okuması. Kelime tekrarı cevapları `kaynak: 'kelime'`, `konu: 'kelime'` ile yazılır, hedefe/seriye/yarışa sayılır. Desteden günde en çok 10 yeni kelime. |
| #42 | #36 | 1000 cevap sınırı kalktı: istemci son 1000 cevabı ham alır, eskisi `ing_cevap_gecmisi` fonksiyonundan özet gelir (`S.eski`: toplam, doğru, günler, sorular, konular). İstatistik yazarken `S.eski`'yi de hesaba kat (ör. `konuIstat(asilCevaplar(), S.eski?.konular)`). |
| #43 | #38 | Yol haritası (`#/yol`), Tekrar bölümü (`#/tekrar`: beceri testleri + biten görevin 10/30/3 gün aralıkla 5 soruluk yoklaması), görev penceresinde "Detaylı ders" sekmesi (`agac-detayli.js`, içerik şimdilik boş). Kod `yol.js`'te, `yolKur(ctx)` ile app.js'ten bağımlılık alır. |
| #44 | #35 | İçerik zenginleştirme araştırması `docs/icerik/` (envanter, hedefler, kaynaklar, üretim rehberi, konu ve kelime listeleri). Yalnız belge; içerik üretilmedi. |
| #45 | #15 | Görev kitabı siteye gömüldü: iframe yok, `agac.js` `kitapAc(kapsayici, kopru)` ile sitenin içinde gölge kökte (shadow DOM) çizilir. Telefonda tek kaydırma. Alt menüde "Konular" sekmesinin adı **Görevler** oldu (adres hâlâ `#/konular`). |
| #51 | #49 | Detaylı dersler: `agac-detayli.js` 93/93 görev dolu (Gemini neon-high yazdı, 3 Sonnet denetçi). PR'da açık kalan yumuşatmalar: aşırı kesin ifadeler, siz/sen tutarlılığı, `reported_soru` "wanted to know me" notu, `passive_basit` örneği, `future_cont` çevirisi, `en` alanındaki "(Yanlış: …)" notları. |
| #53 | #52 | Ses hattı ilk denemesi: bekleyen 3 cümle Kokoro → Whisper (3/3 tuttu) → kovaya yüklendi. |
| #54 | #50 | Okuma metinleri +53 (A1 16, A2 21, B1 21, B2 21, C1 20; toplam 99, hepsi ≤1500 karakter). 02/03'teki 34 "doğrulanamadı"dan 26'sı çözüldü, 8'i işaretli kaldı. Aday kelime seviyeleri `docs/icerik/kelime-seviye-kontrol.md` (Gemini 1107'nin 564'ünü farklı buldu; B1 deste 3 ve 9 kontrol edilmedi). `docs/ses-bekleyen.json`'da 591 ses bekliyor. |

Supabase'e uygulanan migration'lar: `20261215_ing_kelime_kaynak` (kaynak kısıtına 'kelime'), `20261216_ing_cevap_gecmisi` (yalnız okuyan özet fonksiyonu, RLS'e uyar).
Şu anki sürümler (2026-12-17 akşam): `app.js?v=55`, `style.css?v=21`, `agac.js?v=17`, `agac-detayli.js?v=3`, `sbs_sorular.js?v=4`, `karsilama.js?v=2`, `yol.js?v=2`, `dil.js?v=1`, `dil-en.js?v=1`, `okuma.js?v=8`, `agac.css?v=13`, `sw.js` `SURUM = 'defter-v26'`.

## Bilinen küçük ödünler (bilerek böyle)
- Yol haritası yoklamaları (`bitince` olan oturumlar) yarım kalırsa saklanmaz, baştan başlar.
- Görev testleri görev kitabının kendi test motorunda (`agac.js`) kalacak [Akif 2026-12-16: ders anlatımından sonra ya da doğrudan teste geçilince test ağaç kısmında çözülsün; sitenin soru ekranına taşınmayacak].

## Yapılacaklar
Akif'in kararları köşeli parantezde (2026-12-16).

### Sırada
1. **Bekleyen sesler:** `docs/ses-bekleyen-deste.json` + `docs/ses-bekleyen-yds.json` (kayıt sayısı listelere bakılarak sayılır, bazıları iki listede ortak); zamanını Akif söyler. Hat: `kokoro-ses` skill'i.
2. **Görevlere sesli dinleme soruları** eklenecek (soru türü); sesleri sonra üretilip eklenecek. Bütün görev sorularının seslendirilmesine gerek yok.
3. ~~Detaylı derslerde kalan yumuşatmalar~~ [2026-12-17: A1/A2 ve siz/sen yapıldı; B1+ derslerinde istenirse ikinci tur].
4. **Soru havuzunu büyütmek** [Akif 2026-12-17: site kullanılırken yapılacak]: çalışma soruları A1–A2 ve B1–B2 (yazmalı/çeviri ağırlıklı), görev başına soru 10 → 15-20 (yoklamada ezber olmasın). Sesleri hattan geçecek.
5. **İçerik üretiminin devamı**: görev havuzları küçük, yeni kelime desteleri (aday kelime kontrolüne göre), 8 doğrulanamayan kaynak işareti. [Akif: Gemini üretir, Sonnet hafifçe denetler]

### Rafta / sonraya
- **Üretim (serbest yazma, mülakat, rol oyunu)** [Akif: rafa kalktı, panoda Ertelendi].
- #9 kişinin eklediği kelimelerin sesi [Akif: yapay zekâ işine dahil, rafa kalktı].
- **Gerçek dinleme** (30-90 saniyelik diyalog/anons + anlama soruları; şu an tek cümle dikte) [Akif: ertelendi].
- Ders kartlarında ve görev testlerinde dinle düğmesi [Akif: gerek yok; görevlerde sese yalnız okuma ve kelime kısmında gerek var, onlar zaten sitenin sesli sayfalarına gidiyor].
- **Görünüş**: görev kitabının renkleri sitenin geri kalanından farklı; telefonda sol menü uzun [Akif: sonraya].

### Küçük işler [Akif: sonra konuşulacak]
- ~~SBS yarıda kalınca baştan başlıyor~~ [2026-12-17 yapıldı].
- ~~Günlük hatırlatıcı~~ [2026-12-17: takvim dosyası yapıldı; web push istenirse ayrı iş].
- ~~SRS kutu 1 önceliği~~ [2026-12-17 yapıldı].
- Şıklı soru oranı hâlâ yüksek (#3).
- #27 [2026-12-17: madde madde gözden geçirildi, kapatıldı; durum issue yorumunda]. PIN düz metin Akif kararıyla yapılmayacak.
- Edge function `ing-yapay-zeka`: Gemini kısımları (çeviri/kelime kontrolü) artık kullanılmıyor (#34), ama **toplu Kokoro ses yüklemesi bu function'dan geçiyor, function silinmez**. Sitedeki ölü Gemini kodu 2026-12-20'de temizlendi.
- Backlog: #10 ebeveynler için kolay mod, #11 aile meydan okuması.

## Devralırken
- `git pull`, sonra iş için issue + dal + PR (CLAUDE.md "Çalışma akışı"). Testler Deneme-SK ile.
- `app.js` büyük ve sık değişiyor: aynı anda iki büyük `app.js` işi açma; birleştirirken `?v=N` ve `SURUM` çakışmalarına bak (iki PR aynı numarayı artırmış olabilir, birleştirince bir üstüne çıkar).
- Migration gerekirse issue aç, Akif uygular.
