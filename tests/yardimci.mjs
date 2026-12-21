// Testlerin ortak yardımcıları. Derleme yok: modüller doğrudan Node ile içe alınır.
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

export const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const yukle = ad => import(pathToFileURL(path.join(KOK, ad)).href);
export const oku = ad => readFileSync(path.join(KOK, ad), 'utf8');

// Kök klasördeki (alt klasörler hariç) dosyalar, ör. ('.js')
export const kokDosyalari = uzanti => readdirSync(KOK).filter(f => f.endsWith(uzanti)).sort();

// Sorun listesini tek bir okunaklı hata iletisine çevirir
export function sorunYoksa(assert, sorunlar, baslik) {
  const gosterilen = sorunlar.slice(0, 25).map(s => '  - ' + s).join('\n');
  const fazla = sorunlar.length > 25 ? `\n  ... ve ${sorunlar.length - 25} tane daha` : '';
  assert.equal(sorunlar.length, 0, `${baslik}: ${sorunlar.length} sorun\n${gosterilen}${fazla}`);
}
