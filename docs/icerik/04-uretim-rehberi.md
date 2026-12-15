# İçerik üretim rehberi

Bu dosya ileride içerik üretilirken uyulacak düzeni anlatır. Şu an içerik üretilmiyor (Akif kararı, 2026-12-15).
Sayılar ve hedefler için: [01-envanter.md](01-envanter.md), [02-hedefler.md](02-hedefler.md). Kaynak ve telif: [03-kaynaklar.md](03-kaynaklar.md). Konu ve kelime adayları: [05-konu-ve-kelime-listeleri.md](05-konu-ve-kelime-listeleri.md).

## 1. Kim ne yapar

| Adım | Kim | Ne yapar |
|---|---|---|
| Plan | Claude (koordinatör) | Issue açar. Hangi seviye, hangi görev/konu, kaç öğe, hangi dosya: hepsini issue'ya yazar. Konuyu 05 listesinden seçer. |
| Yazım | Claude alt ajanı (akıl isteyen işler: okuma metni, diyalog, zor gramer) ya da Gemini (rutin işler: kelime destesi, basit boşluk doldurma) | Taslağı ayrı bir dosyaya ya da dalda yazar. Her parti en çok 30-40 öğe. |
| Dil denetimi | Yazandan farklı bir model (Claude yazdıysa Gemini ya da başka bir Claude ajanı; Gemini yazdıysa Claude) | Aşağıdaki kalite listesini öğe öğe uygular, sorunları listeler. |
| Düzeltme | Koordinatör | Denetim bulgularını düzeltir, betik kontrollerini çalıştırır. |
| Ses | Akif (kendi bilgisayarı) | Kokoro ile sesleri üretir, kovaya yükler, `docs/ses-bekleyen.json`'u boşaltır. |
| İnceleme | Öteki kişinin Claude'u | PR'ı gözden geçirir. |
| Deneme | Akif / Karpuz | Yalnız kendi deneme profiliyle (Deneme-MAK, Deneme-SK) dener. |

Kurallar: bir parti = bir issue = bir dal = bir PR. `app.js`'ye dokunan iş ile içerik işi aynı PR'da olmaz. İçerik dosyaları paralel yazılabilir; ama aynı dosyaya iki dal aynı anda yazmaz.

## 2. Biçim kuralları (repodaki gerçek biçim)

### Okuma metni (`okuma.js`, `OKUMALAR`)
```js
{ id: 'b1_12', sev: 'B1', baslik: '...',
  metin: '... [kalıp] ...',
  kaliplar: { 'kalıp': 'Türkçe anlamı' },
  sorular: [ { s: 'Soru?', c: ['şık', 'şık', 'şık'], a: 0 } ] }
```
- `id`: `<seviye küçük harf>_<sıra>` (a2_11, b1_12). Sıra seviyede bir sonraki boş numara. Eski id'ler hiç değişmez (cevap kayıtları id'ye bağlı).
- `metin` **en çok 1500 karakter** (köşeli parantezler dahil, boşluklar dahil). Ses edge function'ı daha uzununu keser (`kisalt(g.metin, 1500)`). Uzun konu iki metne bölünür (ör. "... (1)", "... (2)").
- Köşeli parantezdeki her kalıp `kaliplar`'da birebir aynı yazımla bulunmalı. Metin başına 4-8 kalıp.
- Şu an metin başına 3 (birkaçında 4) anlama sorusu, 3 şık. Okuma sayfası soru sayısını `o.sorular.length` ile alıyor, yani 4-6 soru kod değişmeden çalışır. 02-hedefler.md seviyeye göre 4-6 soru öneriyor.
- Sorular metindeki bilgiyle cevaplanır; genel kültürle cevaplanamaz. Paragraf atfı gerekiyorsa "In the second paragraph, ..." biçimi kullanılır.

### Soru (`sorular.js`, `pratik_ek*.js`, `agac-sorular.js`)
```js
{ id: 'p1', konu: 'tobe', sev: 'A1', t: 'mc', s: 'My sister ___ a teacher.', c: ['am','is','are','be'], a: 1, ac: '...' }
{ id: 'tb2', konu: 'tobe', t: 'yaz', s: 'I ___ (be) very happy today.', a: ['am', "'m"], ac: '...' }
{ "id":"ag_zamir_1", "gorev":"zamir", "sev":"A1", "t":"mc", ... }   // agac-sorular.js: konu yerine gorev
```
- `t: 'mc'`: `c` şıklar (4), `a` doğru şıkkın sırası (0'dan).
- `t: 'yaz'`: `a` kabul edilen cevaplar listesi. Kısaltmalı ve açık biçimin ikisi de yazılır (`isn't`, `is not`). Boşluk başına bir parça; ipucu parantezde (`(be)`, `(not / be)`).
- `t: 'cevir'` (`ceviri.js`): `s` Türkçe cümle, `a` kabul edilen İngilizce cevaplar; ilki ekranda örnek cevap olur. Noktalama ve kısaltma otomatik eşitlenir (`ceviriEsit`), ama eş anlamlı kelimeler (film/movie, mother/mom/mum) ve yer değiştiren zarflar (Last night I ... / ... last night) tek tek yazılır.
- `ac`: Türkçe, bir-iki kısa cümle, kuralı söyler.
- id kuralı: her dosyanın kendi öneki var (`p`, `tb`, `cv`, `ag_<gorev>_<n>` ...); yeni soru o dosyanın önekini ve bir sonraki numarayı alır. Bütün havuzda id tekil olmalı (aşağıdaki betik kontrolü). Eski id değişmez, silinen soru id'si yeniden kullanılmaz.
- Sorunun okunan sesi `tamCumle()` ile üretilir: boşluk doğru cevapla dolar, parantezler okunmaz, `-` (artikel yok) okunmaz. Soruyu yazarken bu cümlenin doğal İngilizce olup olmadığına bakılır.

### Kelime destesi (`desteler.js`, `mesleki.js`)
```js
{ id: 'b1_seyahat', sev: 'B1', ad: 'Türkçe deste adı', kelimeler: [ ['word', 'Türkçe anlam', 'Example sentence.'] ] }
```
- Deste 30 kelime. Kelime küçük harf (özel ad değilse).
- Örnek cümlede kelime ya da çekimli hâli **geçmeli**: kelime tekrarı onu boşluk yapar (`cumledeKelime`). Düzensiz fiil çekimi (`caught`, `went`) kullanılıyorsa fiil `app.js` içindeki `DUZENSIZ_FIIL`'de olmalı; yoksa eklenir (bu `app.js` değişikliğidir, ayrı belirtilir).
- Araya kelime giren öbekler ("pick you up") boşluk yapılamaz; o zaman Türkçesinden yazdırılır. Mümkünse öbek bitişik kullanılır.
- Kelime başka destede varsa eklenmez (betik kontrolü).

### Ses
- Yeni ya da değişen her İngilizce metin için Kokoro sesi gerekir (ses `af_heart`, hız 0.95).
- Kova dosya adı: `sha256(metin.replace(/\s+/g,' ').toLowerCase()) + '.mp3'`.
- İçerik PR'ı sesi gereken metinleri `docs/ses-bekleyen.json` → `cumleler` listesine `{ "metin": ..., "dosya": ... }` olarak ekler ve PR açıklamasına "ses gerekli" yazar.
- Okuma metninde okunan metin köşeli parantezsiz hâlidir; soru için `tamCumle()` çıktısı; deste için kelime ve örnek cümle ayrı ayrı. Tek kelime `s` + ünsüzle başlıyorsa "Street!" biçiminde üretilir.
- Diyalog (iki konuşmacı) eklenecekse önce kodun iki ses desteklemesi gerekir (şu an tek ses). Bu ayrı bir kod issue'su; içerik ondan önce yazılmaz.

### Sürüm ekleri
İçerik dosyası değişince onu import eden yerde `?v=N` artırılır; zincir: `pratik_ek*/ceviri -> sorular.js?v -> app.js?v -> index.html`. Yeni dosya eklenirse `sw.js` listesine girer ve `SURUM` artar. Birleştirmeden önce kontrol edilir.

## 3. Kalite kontrol listesi (her öğe için)

Dil:
- [ ] Tek doğru cevap var. Öteki şıklar bağlamda kesin yanlış (iki savunulabilir şık yok). Hakem raporunda (Opus) bulunan 12 içerik sorununun 4'ü bu türdendi.
- [ ] `yaz` / `cevir` kabul listesi tam: kısaltmalı/açık biçim, Amerikan/İngiliz yazımı (color/colour, mom/mum), eş anlamlılar, zarf yeri.
- [ ] Cümle doğal İngilizce; seviyenin üstünde kelime yok (seviye için 05 listesi ve EVP seviyesine bakılır).
- [ ] `ac` Türkçesi doğru, kısa, kuralı söylüyor; cevabı sadece tekrar etmiyor.
- [ ] Soru `sev` ve `konu`/`gorev` ile uyumlu (soru gerçekten o gramer noktasını ölçüyor).

Okuma:
- [ ] Metin ≤ 1500 karakter; seviye için hedef uzunlukta (02).
- [ ] Sorular metinle cevaplanıyor, şıklar metinde geçen ama yanlış bilgilerle çeldirici.
- [ ] Kalıplar `kaliplar` ile birebir eşleşiyor.

Telif:
- [ ] Metin özgün. Bir kaynaktan uyarlandıysa lisansı uyarlamaya izin veriyor ve atıf dosya başındaki yorumda (03).
- [ ] Sınav kitaplarından, ders kitaplarından, British Council / BBC gibi telifli sitelerden cümle ya da metin birebir alınmadı.

Kişisel veri: gerçek kişi adı, okul adı, profil verisi kullanılmaz.

## 4. Betikle yapılacak kontroller (PR öncesi)

Node ile içerik modülleri import edilip şunlar çalıştırılır (betik repoya konmaz, ya da ayrıca karar verilir):
1. Bütün soru havuzunda (`TUM_SORULAR` + `YENI_SORULAR` + mesleki + okuma) id tekil mi.
2. `mc` sorularında `a` geçerli bir şık sırası mı, şıklar tekil mi.
3. `yaz`/`cevir` sorularında `a` boş olmayan bir dizi mi.
4. Okuma metni ≤ 1500 karakter mi; her `[kalıp]` `kaliplar`'da var mı.
5. Deste kelimesi örnek cümlede `cumledeKelime` ile bulunuyor mu; kelime başka destede var mı.
6. Yeni metinlerin hepsi `docs/ses-bekleyen.json`'da mı.
7. `node --check` her değişen dosyada temiz mi; tarayıcı konsolunda hata yok mu (`py -3 -m http.server 5181`).

## 5. Önerilen üretim sırası

Önce en çok açığı olan ve hedef kitlenin (A2→B2) en çok kullanacağı yerler: envanterdeki "Boşluklar" sırası esas alınır. Genel öncelik:
1. B1-B2 okuma metinleri (günde bir metinle en hızlı biten içerik).
2. Az sorusu olan görevler (görev başına hedefe tamamlama).
3. A2-B2 yeni kelime desteleri (aralıklı tekrarın yakıtı).
4. Dinleme diyalogları (önce iki ses için kod işi).

Parti büyüklüğü: bir PR'da en çok ~10 okuma metni ya da ~60 soru ya da ~4 deste. Daha büyüğü denetimi zayıflatır.
