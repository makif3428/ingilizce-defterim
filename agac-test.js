// Görev testinin hesabı (ekrana dokunmaz, testli): tur kurma, atlama, puan. agac.js ve app.js kullanır.
import { ceviriNormal, ceviriEsit, yazimHatasi } from './ceviri.js?v=11';

export const TUR_BOYU = 10;
export const GECME_ORANI = 0.8;

// Tur: görevin havuzundan 10 soru + görevin bütün dinleme soruları (#64), karışık sırada.
// Dinleme soruları 10'un üstüne eklenir: hepsi atlansa da eski boyda bir test kalır.
export function turKur(havuz, dinleme, karistir) {
  const sira = karistir([...karistir(havuz).slice(0, TUR_BOYU), ...dinleme]);
  return { sira, i: 0, ilkDogru: 0, toplam: sira.length, yanlislar: [], tekrar: false };
}

// Yalnız ilk tur puana sayılır; yanlışlar sonda bir kez daha sorulur
export function sonucEkle(ts, q, dogru) {
  if (ts.tekrar) return;
  if (dogru) ts.ilkDogru++;
  else ts.yanlislar.push(q);
}

// "Şu an dinleyemiyorum": sıradaki soru turdan çıkar, yanlış sayılmaz, toplamdan düşer.
// Yanlış turunda toplam değişmez (soru ilk turda zaten sayıldı). i aynı kalır, sıradaki soru oraya kayar.
export function soruAtla(ts) {
  ts.sira.splice(ts.i, 1);
  if (!ts.tekrar) ts.toplam--;
}

export function testSonucu(ts) {
  const gerek = Math.ceil(ts.toplam * GECME_ORANI);
  return { gerek, gecti: ts.toplam > 0 && ts.ilkDogru >= gerek };
}

// En iyi deneme oranla seçilir: atlama yüzünden denemelerin toplamı farklı olabilir ("13/10" görünmesin)
export function enIyiSec(eski, dogru, toplam) {
  const onceki = { enIyi: eski?.enIyi || 0, enIyiToplam: eski?.enIyiToplam || eski?.toplam || 0 };
  const oran = (d, n) => (n ? d / n : 0);
  return oran(dogru, toplam) >= oran(onceki.enIyi, onceki.enIyiToplam) ? { enIyi: dogru, enIyiToplam: toplam } : onceki;
}

// Dikte: noktalama ve kısaltma farkı sayılmaz; küçük yazım hatası geçer ama başka bir kelime ("cat" / "cats") geçmez.
export function dikteSonucu(q, cevap, bilinen) {
  if (q.a.some(k => ceviriEsit(k, cevap))) return { dogru: true, yazim: null };
  const yazim = yazimHatasi(cevap, q.a, ceviriNormal, true, bilinen);
  return { dogru: !!yazim, yazim };
}
