// İngiliz / Amerikan yazımı (kelime tekrarı) ve dikte kuralı (Dinle sayfası).
import test from 'node:test';
import assert from 'node:assert/strict';
import { yukle, sorunYoksa } from './yardimci.mjs';

const { kelimeSonucu, bilinenKur, yazNormal } = await yukle('ceviri.js');
const { dikteSonucu } = await yukle('agac-test.js');
const { TUM_SORULAR } = await yukle('sorular.js');
const { DESTELER } = await yukle('desteler.js');
const { MESLEKI_DESTELER } = await yukle('mesleki.js');
const { YDS_DESTELER } = await yukle('yds_desteler.js');

const desteler = [...DESTELER, ...MESLEKI_DESTELER, ...YDS_DESTELER];
const bilinen = bilinenKur(TUM_SORULAR, desteler);
const gecer = (yazilan, beklenen) => kelimeSonucu(yazilan, [beklenen], bilinen);

// İngiliz → Amerikan
const CIFTLER = `theatre theater|centre center|metre meter|litre liter|fibre fiber|neighbour neighbor|neighbouring neighboring|
harbour harbor|colour color|favour favor|favourite favorite|flavour flavor|rumour rumor|tumour tumor|labour labor|honour honor|
behaviour behavior|humour humor|organise organize|organised organized|organisation organization|apologise apologize|
memorise memorize|recognise recognize|criticise criticize|emphasise emphasize|summarise summarize|realise realize|
realisation realization|specialised specialized|prioritise prioritize|modernise modernize|utilise utilize|utilisation utilization|
civilisation civilization|revitalise revitalize|conceptualise conceptualize|scrutinise scrutinize|jeopardise jeopardize|
energise energize|fossilised fossilized|analyse analyze|analysing analyzing|travelled traveled|travellers travelers|
cancelled canceled|modelling modeling|defence defense|licence license|pretence pretense|practise practice|catalogue catalog|
dialogue dialog|sceptical skeptical|fulfil fulfill|fulfilment fulfillment|programme program|jewellery jewelry|grey gray|tyre tire`
  .split('|').map(x => x.trim().split(' '));

test('İngiliz ve Amerikan yazımı iki yönde de doğru', () => {
  const s = [];
  for (const [en, us] of CIFTLER) {
    for (const [yazilan, beklenen] of [[us, en], [en, us]]) {
      const r = gecer(yazilan, beklenen);
      if (!r.dogru || r.yakin) s.push(`${yazilan} → ${beklenen}`);
    }
  }
  sorunYoksa(assert, s, 'Yazım çifti');
});

test('destelerdeki bütün İngiliz/Amerikan çiftleri geçer', () => {
  const sozluk = new Map(CIFTLER.flatMap(([a, b]) => [[a, b], [b, a]]));
  const s = [];
  let denenen = 0;
  for (const d of desteler) for (const [en] of d.kelimeler) {
    const oteki = en.split(' ').map(w => sozluk.get(w.toLowerCase()) || w).join(' ');
    if (oteki === en) continue;
    denenen++;
    if (!gecer(oteki, en).dogru) s.push(`${oteki} → ${en}`);
  }
  assert.ok(denenen > 10, `yalnız ${denenen} çift bulundu`);
  sorunYoksa(assert, s, 'Deste çifti');
});

test('gerçekten farklı kelimeler yanlış kalır', () => {
  for (const [a, b] of [['advice', 'advise'], ['advize', 'advise'], ['exercize', 'exercise'], ['weather', 'whether'],
    ['quiet', 'quite'], ['desert', 'dessert'], ['rain', 'rains'], ['for', 'four'], ['rise', 'raise']]) {
    assert.equal(gecer(a, b).dogru && !gecer(a, b).yakin, false, `${a} / ${b}`);
  }
  assert.equal(gecer('desert', 'dessert').dogru, false);
  assert.notEqual(yazNormal('advise'), yazNormal('advize'));
});

test('dikte: başka kelime yazım hatası sayılmaz, kısaltma açılımı doğrudur', () => {
  const q = c => ({ a: [c] });
  const d = (cumle, yazilan) => dikteSonucu(q(cumle), yazilan, bilinen);
  assert.equal(d('She works in a big hospital.', 'He works in a big hospital').dogru, false);
  assert.equal(d('She works in a big hospital.', 'She work in a big hospital').dogru, false);
  assert.deepEqual(d("She's never been to London.", 'She has never been to London'), { dogru: true, yazim: null });
  const typo = d('She works in a big hospital.', 'She works in a big hosptal');
  assert.equal(typo.dogru, true);
  assert.ok(typo.yazim);
});
