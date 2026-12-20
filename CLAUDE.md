# İngilizce Defterim

Türkçe konuşanlar için İngilizce çalışma sitesi (PWA). Canlı: https://makif3428.github.io/ingilizce-defterim/ (GitHub Pages, `main` dalından yayınlanır; birleşen her şey canlıya gider).
Repo: https://github.com/makif3428/ingilizce-defterim · Roadmap: GitHub Projects panosu "İngilizce Defterim Roadmap" (makif3428 hesabında).
**Güncel durum, son yapılanlar ve yapılacaklar: `docs/DURUM.md`** (işe başlamadan oku).

## Mimari
- Derlemesiz statik site: `index.html` + ES modülleri. Derleme, paket yöneticisi, test çatısı yok.
- `app.js` ana uygulama (~2400 satır: arayüz, oturumlar, günlük akış, Leitner, kuyruk, ses, Supabase). `style.css` stiller. `config.js` Supabase URL ve publishable anahtar (gizli değil). `sw.js` service worker. `manifest.webmanifest`, `icon.svg`.
- İçerik dosyaları (veri; mantık yok):
  - `sorular.js`: KONULAR (A1-C1 konu ve kural metinleri), SEVIYE_TESTI, PRATIK; `TUM_SORULAR` hepsini birleştirir (+ `pratik_ek.js` EK, `pratik_ek2.js` EK2, `pratik_ek3.js` EK3, `pratik_ek4.js` EK4, `ceviri.js` CEVIRI).
  - Soru biçimi: `t: 'mc'` (şıklı, `a` doğru şık sırası 0'dan) ya da `t: 'yaz'` (`a` kabul edilen cevaplar listesi); `ac` Türkçe kısa açıklama.
  - `ceviri.js`: çeviri soruları + cevap karşılaştırması (`ceviriEsit()`, `yazNormal()`, `yakinCevap()`; app.js ve agac.js ortak kullanır).
  - `sbs_sorular.js`: gramer/kelime/cümle kurma becerileri (`BECERILER`); `SBS_SORULAR` şu an boş.
  - `okuma.js`: okuma metinleri (OKUMALAR). `desteler.js`: kelime desteleri (DESTELER). `mesleki.js`: mesleki alanlar, sorular ve desteler.
- Görev kitabı (Görevler sekmesi, adres `#/konular`): `agac.js` (çizim + kendi test motoru) `kitapAc(kapsayici, kopru)` dışa verir; app.js `sayfaGorevKitabi()` onu dinamik içe alıp gölge kökte (shadow DOM) çizer, stiller `agac.css`'ten gelir ve siteye karışmaz. Site ile bağ `window.ingKopru` (cevap, gorevSonuc, gorevIlerleme, profilSeviye, meslekiAcik, git). `agac.html` aynı kitabı tek başına açar (yerel ilerleme). Veri: `agac-veri.js` (GOREVLER, BOLUMLER), `agac-sorular.js` (YENI_SORULAR), `agac-dersler.js`, `agac-detayli.js` (Detaylı ders, şimdilik boş), `agac-esleme.js` (eski soru → görev).
- Arayüz dili (#25): `dil.js` (`t('Türkçe metin', [değişken])`, `dilBelirle`, `yuzdeYaz`) ve `dil-en.js` (`EN`: Türkçe metin → İngilizcesi; `"tekil|çoğul"` çoğul seçer). Anahtar Türkçe metnin kendisidir, İngilizcesi eksikse Türkçe kalır. Yeni arayüz metni `t(...)` ile yazılır ve `dil-en.js`'e eklenir; `py -3 tools/dil-kontrol.py` eksik ya da değişkeni tutmayan çeviriyi bulur. Dil profil başına `ingDefter.dil.<profil>` ('otomatik' | 'tr' | 'en'); otomatik: A1-A2 Türkçe, B1+ İngilizce (`dilUygula()`, app.js). Bilerek Türkçe: içerik dosyaları (sorular, `ac` açıklamaları, ders kartları, kural metinleri, konu/deste/görev adları), çeviri istemleri, yönetici paneli, profil seçilmeden önceki ekranlar. Modül düzeyinde `t()` çağrılmaz (dil henüz seçilmemiştir); sabit tablolar kullanım yerinde `t(...)` ile sarılır. `t` adlı yerel değişken açma (modülün `t`sini gölgeler).
- `yol.js`: yol haritası (`#/yol`), Tekrar bölümü (`#/tekrar`) ve görev yoklaması; hiçbir şey içe almaz, `yolKur(ctx)` ile app.js'ten alır.
- YDS (`#/yds`): `yds.js` (`ydsKur(ctx)`), sorular `yds_sorular.js` (özgün; `set`: 'ornek' | 'pratik' | 'deneme1'...), kelimeler `yds_desteler.js`. Yönetici SBS istatistikleri: `sbs-istatistik.js`.
- Sürüm ekleri: modüller `import ... from './x.js?v=N'` ile alınır (tarayıcı/SW önbelleğini kırmak için). Bir içerik dosyası değişince onu import eden yerdeki `?v=N` artırılır (app.js ya da sorular.js), app.js değişince `index.html` içindeki `app.js?v=N` artırılır. Zincir: pratik_ek*/ceviri -> sorular.js?v -> app.js?v -> index.html. Görev kitabı: `agac.js?v` ve `agac.css?v` app.js'te (`sayfaGorevKitabi`) ve agac.html'de, agac.js'in kendi içe aktarmaları agac.js'te.
- `sw.js`: `SURUM` (şu an `defter-v32`) önbellek adıdır; dosya listesi (`./...` dizisi) değişirse artırılır, eski önbellek silinir. Sesler ayrı `defter-sesler` önbelleğinde tutulur, SURUM artınca silinmez. Supabase kütüphanesi `kutuphane/` altında durur (npm paketindeki dosyanın aynısı); sürüm değişince dosya adı, `index.html` ve `sw.js` listesi birlikte değişir.

## Supabase (proje `zecbxpebhtccnchtvygo`)
- Tablolar `ing_` önekli: `ing_profiller`, `ing_cevaplar`, `ing_kutular`, `ing_kelimeler` (+ `ing_toplu_anahtar`, `ing_haftalik_yaris` rpc, `ing_cevap_gecmisi` rpc: son 1000 cevap ham + daha eskisinin özeti, istemcide `S.eski`).
- `ing_cevaplar.kaynak` değerleri kısıtlıdır (yeni değer migration ister): 'pratik', 'bugun', 'okuma', 'dinle', 'konus', 'mesleki', 'tekrar' (istatistiğe girmez), 'kelime' (kelime tekrarı), 'gorev' (görev testi cevabı), 'gorev-sonuc' (görev geçti/kaldı kaydı; `asilCevaplar()` ve yarış dışında), 'yds' (YDS cevabı, sayılır), 'yds-sonuc' (deneme puanı; sayılmaz).
- RLS, istekle gelen `x-ing-anahtar` cihaz anahtarına dayanır; profiller PIN'lidir. Profil kaldırma yumuşaktır (`ing_profiller.silindi`); diğer tablolarda `silindi` sütunu yok.
- Giriş: PIN'i yalnız `ing_pin_kontrol`, yönetici şifresini yalnız `ing_yonetici_giris` karşılaştırır; ikisi de yanlışta exception atmaz (atarsa sayaç geri alınır) ve 5 yanlışta 5 dk / 30 dk / 2 saat kilitler. Yeni yönetici fonksiyonu `ing_yonetici_dogrula` ile başlar (başlıktaki '*' anahtarına bakar), istemcide `yonRpc()` ile çağrılır.
- Edge function `supabase/functions/ing-yapay-zeka/index.ts` (Gemini kısımlarını site artık çağırmıyor, #34; toplu Kokoro ses yüklemesi hâlâ bu function'dan geçer, silinmez): `tur: 'ceviri'` çeviri kontrolü, `tur: 'kelime'` kelime anlamı kontrolü, `durum`, toplu ses modu (`toplu_uret`/`toplu_yukle`, yalnız `x-ing-toplu` anahtarıyla). Gemini anahtarı yalnız Supabase sırlarındadır.
- Migration, edge function dağıtımı ve Supabase erişimi yalnız repo sahibinde (Akif). Diğer taraf bu tür bir ihtiyaç için issue açar.
- Leitner: `ARALIK = {1:1,2:3,3:7,4:14,5:30,6:60}` gün. İlk doğru cevap soruyu kutu 2'ye koyar; yanlış kutuyu düşürür, ertesi güne bırakır. Oturum sonunda yanlışlar bir kez tekrar sorulur; bu cevaplar `kaynak: 'tekrar'` ile kaydedilir ve istatistiğe girmez (hep `asilCevaplar()` kullan).
- Çevrimdışı yazma kuyruğu (`kuyruk`, localStorage): cevap/kelime yazmaları `istemci_id` ile idempotent upsert edilir; yeni yazma türü eklerken aynı kalıbı koru.

## Ses
- Sitede yalnız Kokoro sesi çalar (Akif kararı). Sesi olmayan metin seslendirilmez ("Bunun sesi henüz hazır değil."); tarayıcı/Gemini sesine geri düşülmez.
- Sesler Supabase `ing-sesler` kovasında `<sha256(küçük harfli, boşlukları teklenmiş metin)>.mp3` adıyla durur (`app.js` HAZIR_SES). Okunan soru metni `tamCumle()` ile üretilir (parantezler ve Türkçe okunmaz); metin değişirse özet de değişir, ses yeniden gerekir.
- Yeni ya da değişen içerik için Kokoro sesi üretilmelidir. Bu Akif'in bilgisayarında yapılır (`C:\Users\makif\kokoro-ses\uret_kokoro.py`, ses `af_heart`, hız 0.95; geçici toplu anahtarın özeti `ing_toplu_anahtar` tablosuna konur, iş bitince silinir). `s` + ünsüzle başlayan tek kelimeler "Street!" biçiminde üretilir. İçerik PR'ında "ses gerekli" diye belirtilsin.
- Seslendirilmeyi bekleyen cümleler `docs/ses-bekleyen.json` dosyasında durur (metin + kovadaki dosya adı). İçerik ekleyen buraya yazar, sesleri yükleyen listeyi boşaltır.

## Kurallar
- Profil verisine ya da ayarına dokunan her değişiklikten önce Akif'e sorulur.
- Testler yalnız kişinin kendi deneme profiliyle yapılır: Akif tarafı `denememak-04d2` ("Deneme-MAK"), Karpuz tarafı `denemesk-f742` ("Deneme-SK"). İkisi de PIN'siz ve haftalık yarışa girmez. Bu profiller silinmez; öteki tarafın deneme profiline ve gerçek profillere test verisi yazılmaz.
- API anahtarları ve yönetici şifresi ajanlarda bulunmaz; koda ya da repoya yazılmaz (`config.js`'e yalnız publishable anahtar, asla service_role/secret).
- Telifli soru bankaları birebir kopyalanmaz.
- Yeni içerik dil açısından ayrıca denetlenir: iki doğru şık olmamalı, `yaz` sorularında kabul listesi eksik kalmamalı. Kelime örnek cümlesinde kelime ya da çekimli hâli geçmeli (kelime tekrarı onu boşluk yapar, `cumledeKelime`); düzensiz fiil gerekiyorsa `DUZENSIZ_FIIL`'e eklenir.

## Çalışma akışı
- Bir görev = bir GitHub issue = bir dal = bir PR. `main`'e doğrudan push yok. Dal adı: `issue-<no>-kisa-ad`.
- İşe başlamadan `git pull`. `app.js`'ye aynı anda iki büyük iş açılmaz (çakışır); içerik dosyaları paralel çalışılabilir (ör. desteler bölünerek).
- PR'ı öteki kişinin Claude'u gözden geçirir. Birleşen her şey canlıya gider; bu yüzden birleştirmeden önce `?v=N` ve `SURUM` artışlarını kontrol et.
- Yerelde önizleme: `py -3 -m http.server 5181` (Windows), sonra http://localhost:5181. Modüller `file://` ile çalışmaz.
- Sözdizimi kontrolü: `node --check app.js` (node varsa), içerik dosyaları için tarayıcı konsolunda hata olmamalı.
