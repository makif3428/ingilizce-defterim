// Sürüm tutarlılığı (#79): bir dosya her yerde aynı ?v=N ile çağrılmalı, yoksa tarayıcı
// (ve service worker) bir yerde eski, başka yerde yeni kopyayı yükler.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { KOK, oku, kokDosyalari, sorunYoksa } from './yardimci.mjs';

const KAYNAKLAR = [...kokDosyalari('.js'), ...kokDosyalari('.html')];
const REGEX = /(?<![\w.-])((?:\.\/)?[\w-]+\.(?:js|css|mjs))\?v=(\d+)/g;

function kullanimlar() {
  const harita = new Map(); // dosya adı → [{ v, yer }]
  for (const f of KAYNAKLAR) {
    oku(f).split('\n').forEach((satir, i) => {
      if (/^\s*(\/\/|\*|\/\*)/.test(satir)) return; // yorum satırı
      for (const m of satir.matchAll(REGEX)) {
        const ad = m[1].replace(/^\.\//, '');
        if (!harita.has(ad)) harita.set(ad, []);
        harita.get(ad).push({ v: m[2], yer: `${f}:${i + 1}` });
      }
    });
  }
  return harita;
}

test('sürüm eki kullanılıyor (en az bir dosya bulundu)', () => {
  assert.ok(kullanimlar().size > 10);
});

test('aynı dosya her yerde aynı ?v= ile çağrılıyor', () => {
  const s = [];
  for (const [ad, liste] of kullanimlar()) {
    const surumler = new Set(liste.map(x => x.v));
    if (surumler.size > 1) s.push(`${ad}: ${liste.map(x => `v=${x.v} (${x.yer})`).join(', ')}`);
  }
  sorunYoksa(assert, s, 'Sürüm uyuşmazlığı');
});

test('?v= ile çağrılan her dosya depoda var', () => {
  const s = [];
  for (const [ad, liste] of kullanimlar()) {
    if (!existsSync(path.join(KOK, ad))) s.push(`${ad}: dosya yok (${liste[0].yer})`);
  }
  sorunYoksa(assert, s, 'Olmayan dosya');
});

test('sw.js önbellek listesindeki her dosya var ve ?v= ile çağrılan her dosya listede', () => {
  const sw = oku('sw.js');
  const liste = [...sw.matchAll(/'\.\/([^']+)'/g)].map(m => m[1]).filter(f => /\.[a-z]+$/.test(f));
  const s = [];
  for (const f of liste) if (!existsSync(path.join(KOK, f))) s.push(`sw.js listesinde olan dosya yok: ${f}`);
  for (const ad of kullanimlar().keys()) if (!liste.includes(ad)) s.push(`sw.js listesinde eksik: ${ad}`);
  sorunYoksa(assert, s, 'sw.js listesi');
});

test('sw.js SURUM adı tanımlı', () => {
  assert.match(oku('sw.js'), /SURUM\s*=\s*'defter-v\d+'/);
});
