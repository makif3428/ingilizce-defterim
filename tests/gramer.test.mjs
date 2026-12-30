// Çeviride kesin gramer hatası: özne-fiil uyumu ve a/an sorulmadan yanlış; emin olunamayan durum sorulur.
import test from 'node:test';
import assert from 'node:assert/strict';
import { yukle, oku, sorunYoksa } from './yardimci.mjs';

const { kesinGramerHatasi, CEVIRI, yazimHatasi, ceviriNormal, bilinenKur } = await yukle('ceviri.js');
const { TUM_SORULAR } = await yukle('sorular.js');
const { DESTELER } = await yukle('desteler.js');
const { YENI_SORULAR } = await yukle('agac-sorular.js');
const bilinen = bilinenKur([...TUM_SORULAR, ...YENI_SORULAR], DESTELER);

const HATALI = [
  ['He go to school every day', 'He goes to school every day'],
  ['My sister work in a bank', 'My sister works in a bank'],
  ['I have an cat', 'I have a cat'],
  ['I ate a apple', 'I ate an apple'],
  ['She have a car', 'She has a car'],
  ['They goes home', 'They go home'],
  ['He do not like milk', 'He doesn\'t like milk'],
  ['He don\'t like milk', 'He does not like milk'],
  ['My parents is at home', 'My parents are at home'],
  ['We was very tired', 'We were very tired'],
  ['She study English', 'She studies English'],
  ['Defne play the piano every evening', 'Defne plays the piano every evening'],
  ['I stay at home when he work', 'I stay at home when he works'],
  ['Do he speak English', 'Does he speak English'],
  ['Where is you', 'Where are you'],
  ['My teacher always help us', 'My teacher always helps us'],
];
// [yazılan, kabul cevabı]: doğru olabilir, sorulmalı (ya da zaten doğru)
const SORULUR = [
  ['They go to school every day', 'He goes to school every day'],
  ['He can go to school', 'He goes to school'],
  ['Does he go to school', 'He goes to school'],
  ['Why does he go', 'Why is he going'],
  ['He went to school', 'He goes to school'],
  ['My sisters work in a bank', 'My sister works in a bank'],
  ['I have an hour', 'I have one hour'],
  ['It takes an hour', 'It takes an hour'],
  ['She goes to a university', 'She goes to university'],
  ['He is an honest man', 'He is an honest man'],
  ['It was an historic day', 'It was a historic day'],
  ['It is essential that Emre submit the report', 'It is essential that Emre submits the report'],
  ['It is essential that he submit the report', 'It is essential that he submits the report'],
  ['I saw it rain', 'I saw it raining'],
  ['Her mother made her cry', 'Her mother makes her cry'],
  ['If I were rich I would travel', 'If I was rich I would travel'],
  ['Tom and I are friends', 'I am friends with Tom'],
  ['The company are working on it', 'The company is working on it'],
  ['I like reading books', 'I like reading a book'],
  ['Where is the bus stop', 'Where are the bus stops'],
  ['I have two cat', 'I have two cats'],
  ['My brother is taller than me', 'My sister is taller than me'],
  ['The woman who live next door is a doctor', 'The woman who lives next door is a doctor'],
];

test('kesin özne-fiil ve a/an hataları yakalanır', () => {
  sorunYoksa(assert, HATALI.filter(([v, k]) => !kesinGramerHatasi(v, [k])).map(([v]) => v), 'Yakalanmayan hata');
});

test('doğru olabilecek cevap yanlış sayılmaz', () => {
  sorunYoksa(assert, SORULUR.filter(([v, k]) => kesinGramerHatasi(v, [k])).map(([v, k]) => `${v} (kabul: ${k})`), 'Haksız yanlış');
});

test('bütün çeviri sorularının kabul cevapları temiz', () => {
  const s = CEVIRI.flatMap(q => q.a.filter(a => kesinGramerHatasi(a, q.a)).map(a => `${q.id}: ${a}`));
  sorunYoksa(assert, s, 'Kabul cevabı hatalı sayıldı');
});

test('yazım hatası kuralı bu hataları doğru saymaz', () => {
  for (const [v, k] of HATALI) assert.equal(yazimHatasi(v, [k], ceviriNormal, true, bilinen), null, v);
});

test('app.js ve agac.js aynı işlevi kullanır', () => {
  for (const f of ['app.js', 'agac.js']) assert.match(oku(f), /kesinGramerHatasi\(/, f);
});
