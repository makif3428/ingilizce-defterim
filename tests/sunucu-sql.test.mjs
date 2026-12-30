// SQL'i çalıştırmaz (Postgres yok); migration'larla istemci arasında kayabilecek sabitleri denetler.
import test from 'node:test';
import assert from 'node:assert/strict';
import { oku, yukle } from './yardimci.mjs';

const { ARALIK, MEZUN_TARIHI } = await yukle('kutu.js');
const { METIN_SINIRI } = await yukle('yazma.js');

test('ing_aralik kutu.js ARALIK ile aynı', () => {
  const sql = oku('supabase/migrations/20261230_ing_eski_kayit_korumasi.sql');
  const govde = /select case p_kutu (.*) end/.exec(sql)[1];
  const tablo = Object.fromEntries([...govde.matchAll(/when (\d+) then (\d+)/g)].map(m => [m[1], Number(m[2])]));
  tablo[6] = Number(/else (\d+)/.exec(govde)[1]);
  assert.deepEqual(tablo, ARALIK);
});

test('yazma metni sınırı tabloyla aynı', () => {
  const sql = oku('supabase/migrations/20261230_ing_yazmalar.sql');
  assert.ok(sql.includes(`check (length(metin) <= ${METIN_SINIRI})`));
});

test('mezun tarihi kutu.js ile aynı', () => {
  assert.ok(oku('supabase/migrations/20261230_ing_eski_kayit_korumasi.sql').includes(`date '${MEZUN_TARIHI}'`));
});

test('yazı yedeği yalnız PIN\'li profile açık: her politika ve fonksiyon pinli bakar', () => {
  const sql = oku('supabase/migrations/20261230_ing_yazmalar.sql');
  const politikalar = sql.match(/create policy [\s\S]*?;/g);
  assert.equal(politikalar.length, 3);
  for (const p of politikalar) assert.equal(p.split('p.pinli').length - 1, p.split('ing_izinli_profiller').length - 1, p);
  assert.match(sql, /where id = p_profil and pinli\)/);
});
