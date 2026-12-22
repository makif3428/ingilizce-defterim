// Cevap karşılaştırma (#79): dilbilgisi hataları kabul edilmez, küçük yazım hataları hoş görülür.
// Kod app.js ve agac.js'tekiyle aynı çağrıyı yapar: tam eşleşme (ceviriEsit) ya da yazimHatasi.
import test from 'node:test';
import assert from 'node:assert/strict';
import { yukle } from './yardimci.mjs';

const { ceviriNormal, ceviriEsit, yazNormal, yakinCevap, yazimHatasi, bilinenKur, cumleyeBenziyor, CEVIRI } = await yukle('ceviri.js');
const { TUM_SORULAR, SORU } = await yukle('sorular.js');
const { YENI_SORULAR } = await yukle('agac-sorular.js');
const { DESTELER } = await yukle('desteler.js');
const { MESLEKI_DESTELER } = await yukle('mesleki.js');

// agac.js'in kurduğu "bilinen kelimeler" kümesinin aynısı
const bilinen = bilinenKur([...TUM_SORULAR, ...YENI_SORULAR], [...DESTELER, ...MESLEKI_DESTELER]);
const kabulMu = (q, cevap) => q.a.some(k => ceviriEsit(k, cevap)) || !!yazimHatasi(cevap, q.a, ceviriNormal, true, bilinen);

const IF = SORU.cv33;      // Yağmur yağarsa evde kalacağız. (If it rains we will stay at home)
const FEW = SORU.cv16;     // Birkaç sorum var. (I have a few questions)
const GUZEL = SORU.cv10;   // Burası dünyanın en güzel şehri.

test('örnek sorular beklenen yerde duruyor', () => {
  assert.ok(IF && FEW && GUZEL, 'cv33, cv16, cv10 bulunamadı: test sorularını güncelle');
});

test('doğru cevaplar kabul edilir (noktalama, büyük harf, kısaltma fark etmez)', () => {
  for (const c of ['If it rains we will stay at home', 'If it rains, we will stay at home.', 'if it rains we\'ll stay at home', 'We will stay home if it rains!']) {
    assert.ok(kabulMu(IF, c), c);
  }
  assert.ok(kabulMu(FEW, 'I have a few questions.'));
});

test('dilbilgisi hataları kabul edilmez', () => {
  for (const c of ['If it rain we will stay at home', 'If it rains we stay at home will', 'If it raining we will stay at home']) {
    assert.ok(!kabulMu(IF, c), 'kabul edildi: ' + c);
  }
  for (const c of ['I have a few question', 'I has a few questions', 'I have few questions']) {
    assert.ok(!kabulMu(FEW, c), 'kabul edildi: ' + c);
  }
});

test('küçük yazım hataları hoş görülür', () => {
  assert.ok(kabulMu(GUZEL, 'This is the most beatiful city in the world'), 'beatiful');
  assert.ok(kabulMu(FEW, 'I have a few questoins'), 'harf yer değişimi');
  assert.ok(kabulMu(IF, 'If it rains we will stay at hoem'), 'hoem');
});

test('eksik ya da fazla kelime yazım hatası sayılmaz', () => {
  assert.ok(!kabulMu(IF, 'If it rains we stay at home'));
  assert.ok(!kabulMu(IF, 'If it rains we will stay at the home'));
});

test('bilinen başka bir kelime yazım hatası sayılmaz (rain ↔ rains, seek ↔ week)', () => {
  assert.equal(yazimHatasi('rain', ['rains'], yazNormal, false, bilinen), null);
  assert.equal(yazimHatasi('week', ['seek'], yazNormal, false, new Set(['week', 'seek'])), null);
});

test('baştaki olumsuzluk eki farkı yazım hatası sayılmaz', () => {
  assert.equal(yazimHatasi('reversible', ['irreversible'], yazNormal, false, bilinen), null);
  assert.equal(yazimHatasi('legal', ['illegal'], yazNormal, false, bilinen), null);
});

test('tek kelimede yazım hatası: kısa kelimeye tolerans yok, uzuna var', () => {
  assert.equal(yakinCevap('cat', ['cut'], yazNormal, false), null);
  assert.equal(yakinCevap('beatiful', ['beautiful'], yazNormal, false), 'beautiful');
  assert.equal(yakinCevap('wnter', ['winter'], yazNormal, false), 'winter');
});

test('kısaltmalar eşit sayılır: I\'d seen = I had seen, He\'s gone = He has gone', () => {
  assert.ok(ceviriEsit('I\'d seen it', 'I had seen it'));
  assert.ok(ceviriEsit('He\'s gone', 'He has gone'));
  assert.ok(ceviriEsit('I\'d go', 'I would go'));
  assert.ok(!ceviriEsit('He\'s gone', 'He was gone'));
});

test('İngiliz ve Amerikan yazımı aynı sayılır', () => {
  assert.equal(yazNormal('Colour'), yazNormal('color'));
  assert.equal(yazNormal('realise'), yazNormal('realize'));
  assert.notEqual(yazNormal('advise'), yazNormal('advize'));
});

test('çeviri soruları: örnek cevabın kendisi her zaman kabul edilir', () => {
  const kotu = [];
  for (const q of [...TUM_SORULAR, ...YENI_SORULAR].filter(q => q.t === 'cevir')) {
    if (!Array.isArray(q.a) || !q.a.length) continue;
    if (!kabulMu(q, q.a[0])) kotu.push(q.id);
  }
  assert.deepEqual(kotu, []);
});

test('cümleye benzemeyen cevap sorulmadan yanlış sayılır', () => {
  for (const c of ['a', 'xx', '', '   ', '...', '?! ,', 'asdf qwer zxcv', 'a a a a a a', 'I', 'The cat is black']) {
    assert.ok(!cumleyeBenziyor(c, FEW.a), 'cümle sayıldı: "' + c + '"');
    assert.ok(!cumleyeBenziyor(c, IF.a), 'cümle sayıldı: "' + c + '"');
  }
});

test('makul başka çeviri ya da hatalı cümle için kişiye sorulur', () => {
  assert.ok(cumleyeBenziyor('I have got some questions', FEW.a));
  assert.ok(cumleyeBenziyor('Should it rain, we are going to stay indoors', IF.a));
  assert.ok(cumleyeBenziyor('If it rain we stay home', IF.a));
  assert.ok(cumleyeBenziyor('I hav a fw qestions', FEW.a), 'yazım hatalı cümle');
});

test('kısa cevaplı soru', () => {
  const YAGMUR = SORU.cv7; // Yağmur yağıyor. (It is raining)
  for (const c of ["It's raining", 'It rains', 'Rain is falling']) assert.ok(cumleyeBenziyor(c, YAGMUR.a), c);
  for (const c of ['a', 'xx', 'raining', 'good morning']) assert.ok(!cumleyeBenziyor(c, YAGMUR.a), c);
});

test('her kabul cevabı, öbürleri listedeymiş gibi verilince cümle sayılır', () => {
  const s = [];
  for (const q of CEVIRI) {
    q.a.forEach((c, i) => {
      const obur = q.a.filter((_, j) => j !== i);
      if (obur.length && !cumleyeBenziyor(c, obur)) s.push(`${q.id}: ${c}`);
    });
  }
  assert.deepEqual(s, []);
});
