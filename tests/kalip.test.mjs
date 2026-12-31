// Çeviride kesin kalıp hataları (2026-12-31): did + geçmiş, uydurma -ed, modal + to, more/most, there is + çoğul.
import test from 'node:test';
import assert from 'node:assert/strict';
import { yukle, sorunYoksa } from './yardimci.mjs';

const { kesinGramerHatasi, CEVIRI, yazimHatasi, ceviriNormal, bilinenKur } = await yukle('ceviri.js');
const { TUM_SORULAR } = await yukle('sorular.js');
const { YENI_SORULAR } = await yukle('agac-sorular.js');
const { OKUMALAR } = await yukle('okuma.js');
const { DESTELER } = await yukle('desteler.js');
const { MESLEKI_DESTELER } = await yukle('mesleki.js');
const { YDS_DESTELER } = await yukle('yds_desteler.js');
const bilinen = bilinenKur([...TUM_SORULAR, ...YENI_SORULAR], DESTELER);

// Her kalıp: yanlışlar [yazılan, kabul cevabı], doğrular (yazılan; kabul cevabı ilgisiz)
const KALIPLAR = {
  'did + geçmiş hâl': {
    yanlis: [
      ["I didn't liked the film", "I didn't like the film"],
      ['Did you went', 'Did you go'],
      ['He did not came yesterday', 'He did not come yesterday'],
      ['Why did she left', 'Why did she leave'],
      ["I didn't even watched it", "I didn't even watch it"],
      ['Did your brother went to school', 'Did your brother go to school'],
      ["Didn't you saw it", "Didn't you see it"],
      ['How long did you waited', 'How long did you wait'],
    ],
    dogru: [
      'What I did surprised me', 'All he did annoyed her', 'What he did we never knew', 'When I did it worked',
      'The man who did it left early', 'What did it was his smile', 'Did you see the film I saw', 'Did you know I went there',
      'Did the man arrested yesterday confess', 'Did you used to smoke', 'I did not need it', 'Did you feed the cat',
      'He did not proceed', 'I saw the goalkeeper', 'Those who did not, left early',
    ],
  },
  'uydurma düzenli geçmiş': {
    yanlis: [
      ['We goed to Izmir last summer', 'We went to Izmir last summer'],
      ['She buyed a car', 'She bought a car'],
      ['He eated an apple', 'He ate an apple'],
      ['I writed a letter', 'I wrote a letter'],
      ['They catched the thief', 'They caught the thief'],
      ['We drinked some tea', 'We drank some tea'],
      ['I sleeped all day', 'I slept all day'],
    ],
    dogru: ['I bought a seed', 'The clothes were singed', 'He lied to me', 'It costed out the project', 'She hanged the picture', 'They proved it'],
  },
  'modal + to': {
    yanlis: [
      ['You should to go to the doctor', 'You should go to the doctor'],
      ['He can to swim', 'He can swim'],
      ['You must to study tonight', 'You must study tonight'],
      ['Can you to speak English', 'Can you speak English'],
      ["I can't to drive", "I can't drive"],
      ['My brother can to drive', 'My brother can drive'],
      ['What can I to do', 'What can I do'],
      ['It is late so we should to leave', 'It is late so we should leave'],
    ],
    dogru: [
      'You ought to go', 'I have to go', 'I used to swim', 'I will be able to come', 'I would like to go',
      'I will do everything I can to help', 'He did all he could to save her', 'Do what you must to survive',
      'Come when you can to see us', 'I do the best I can to help', 'We stay from May to June', 'I gave the can to my brother',
      'He had the will to live', 'I asked Can to help me', 'If you want I can to some extent',
    ],
  },
  'more / most + kısa sıfat': {
    yanlis: [
      ['My brother is more tall than me', 'My brother is taller than me'],
      ['This house is more big', 'This house is bigger'],
      ['He is more taller than me', 'He is taller than me'],
      ['This is the most biggest city', 'This is the biggest city'],
      ['Is he more tall than you', 'Is he taller than you'],
      ['It is more cold today', 'It is colder today'],
      ['He is the most tall in the class', 'He is the tallest in the class'],
      ['It is the most big city in Turkey', 'It is the biggest city in Turkey'],
    ],
    dogru: [
      'She is more clever than me', 'He is more simple than that', 'It is more quiet now', 'I am more friendly now',
      'She is more polite than him', 'The road is more narrow here', 'This is more common', 'It is more likely',
      'I want more cold water', 'You should do more', 'We need more small businesses', 'We need more younger voters',
      'There are more old people than young', 'There are more taller buildings here', 'He is more tall than fat',
      'There is more cold than expected', 'Who has the most old coins', 'Most young people agree', 'It is a most kind offer',
      "I can't take any more cold",
    ],
  },
  'there is + çoğul': {
    yanlis: [
      ['There is five bananas in the basket', 'There are five bananas in the basket'],
      ['There is two cats in the garden', 'There are two cats in the garden'],
      ["There's many people here", 'There are many people here'],
      ['There is three big old trees', 'There are three big old trees'],
      ['There is 5 books on the table', 'There are 5 books on the table'],
      ['There is many children in the park', 'There are many children in the park'],
      ['There is not two chairs', 'There are not two chairs'],
      ['There is several problems', 'There are several problems'],
    ],
    dogru: [
      'There is a table and two chairs', 'There is one bed and two lamps', 'There is five dollars on the table',
      'There is ten minutes left', 'There is two thirds left', 'There is some news', 'There is many a man',
      'There is five of us', 'There is a lot of people', 'There are five bananas', 'There is one glass',
    ],
  },
};

for (const [ad, { yanlis, dogru }] of Object.entries(KALIPLAR)) {
  test(`${ad}: hatalar sorulmadan yanlış sayılır`, () => {
    assert.ok(yanlis.length >= 6 && dogru.length >= 6);
    sorunYoksa(assert, yanlis.filter(([v, k]) => !kesinGramerHatasi(v, [k])).map(([v]) => v), 'Yakalanmayan hata');
  });
  test(`${ad}: doğru cümle yanlış sayılmaz`, () => {
    sorunYoksa(assert, dogru.filter(v => kesinGramerHatasi(v, ['xx'])), 'Haksız yanlış');
  });
  test(`${ad}: yazım hatası kuralı bu hataları doğru saymaz`, () => {
    sorunYoksa(assert, yanlis.filter(([v, k]) => yazimHatasi(v, [k], ceviriNormal, true, bilinen)).map(([v]) => v), 'Yazım hatası sayıldı');
  });
}

test('kabul cevabında geçen dizi hata sayılmaz', () => {
  assert.equal(kesinGramerHatasi('I will to him', ['I will to him']), false);
  assert.equal(kesinGramerHatasi('It is more big', ['It is more big']), false);
});

test('bütün çeviri sorularının kabul cevapları temiz (kabul listesi koruması olmadan da)', () => {
  const sorular = [...CEVIRI, ...TUM_SORULAR, ...YENI_SORULAR].filter(q => q.t === 'cevir');
  const s = sorular.flatMap(q => q.a.filter(a => kesinGramerHatasi(a, q.a) || kesinGramerHatasi(a, ['xx'])).map(a => `${q.id}: ${a}`));
  sorunYoksa(assert, s, 'Kabul cevabı hatalı sayıldı');
});

test('okuma metinleri ve örnek cümleler temiz', () => {
  const cumleler = new Set();
  const gez = o => {
    if (typeof o === 'string') {
      for (const c of o.split(/(?<=[.!?])\s+|\n/)) if (!/[çğıöşüÇĞİÖŞÜ]/.test(c) && c.split(' ').length > 2) cumleler.add(c);
    } else if (o && typeof o === 'object') {
      // Okuma sorusunun yanlış şıkları denetlenmez
      if (Array.isArray(o.c) && typeof o.a === 'number') { gez(o.s); gez(o.c[o.a]); } else Object.values(o).forEach(gez);
    }
  };
  gez([OKUMALAR, DESTELER, MESLEKI_DESTELER, YDS_DESTELER]);
  assert.ok(cumleler.size > 3000, `yalnız ${cumleler.size} cümle`);
  sorunYoksa(assert, [...cumleler].filter(c => kesinGramerHatasi(c, ['xx'])), 'Doğru cümle hatalı sayıldı');
});
