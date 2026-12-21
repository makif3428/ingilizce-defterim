// Söz dizimi ve arayüz dili kontrolü (#79).
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { KOK, oku, kokDosyalari } from './yardimci.mjs';

const KLASIK = new Set(['sw.js']); // service worker modül değil, düz betik

test('bütün JS dosyalarında söz dizimi hatası yok', () => {
  const gecici = mkdtempSync(path.join(tmpdir(), 'ing-sozdizimi-'));
  const sorunlar = [];
  try {
    for (const f of kokDosyalari('.js')) {
      const kaynak = oku(f);
      if (KLASIK.has(f)) {
        try { new vm.Script(kaynak, { filename: f }); } catch (e) { sorunlar.push(`${f}: ${e.message}`); }
        continue;
      }
      // Modül olarak denetle: uzantısı .mjs olan geçici kopya (package.json yok, tür tahmine kalmasın)
      const kopya = path.join(gecici, f.replace(/\.js$/, '.mjs'));
      writeFileSync(kopya, kaynak);
      const r = spawnSync(process.execPath, ['--check', kopya], { encoding: 'utf8' });
      if (r.status !== 0) sorunlar.push(`${f}: ${(r.stderr || '').split('\n').slice(0, 4).join(' | ')}`);
    }
  } finally {
    rmSync(gecici, { recursive: true, force: true });
  }
  assert.deepEqual(sorunlar, []);
});

test('tools/dil-kontrol.py: eksik ya da değişkeni tutmayan çeviri yok', t => {
  const adaylar = [['python3', []], ['python', []], ['py', ['-3']]];
  for (const [komut, on] of adaylar) {
    // Windows'ta python3 Microsoft Store kısayolu olabilir: önce gerçekten çalışıyor mu bak
    const var_ = spawnSync(komut, [...on, '--version'], { encoding: 'utf8' });
    if (var_.error || var_.status !== 0) continue;
    const r = spawnSync(komut, [...on, '-I', path.join(KOK, 'tools', 'dil-kontrol.py')], { encoding: 'utf8' });
    assert.equal(r.status, 0, `dil-kontrol.py hata verdi:\n${r.stdout}${r.stderr}`);
    return;
  }
  if (process.env.CI) assert.fail('Python bulunamadı');
  t.skip('Python bulunamadı (yerelde atlandı)');
});
