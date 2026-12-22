# Arayüz dili kontrolü (#25). Çalıştır: py -3 tools/dil-kontrol.py
# 1) Kodda t('...') ile kullanılan her Türkçe anahtarın dil-en.js'te boş olmayan İngilizcesi var mı?
# 2) Anahtar ile İngilizcesinde {0} {1} değişkenleri aynı mı?
# 3) dil-en.js'te hiçbir yerde kullanılmayan anahtar var mı (uyarı)?
import re, sys, json
from pathlib import Path
sys.stdout.reconfigure(encoding='utf-8')
kok = Path(__file__).resolve().parent.parent
en_src = (kok / 'dil-en.js').read_text(encoding='utf-8')
EN = {}
for m in re.finditer(r'^  ("(?:[^"\\]|\\.)*"): ("(?:[^"\\]|\\.)*"),$', en_src, re.M):
    EN[json.loads(m.group(1))] = json.loads(m.group(2))
kullanilan = set()
for ad in ['app.js', 'agac.js', 'yol.js', 'karsilama.js', 'yds.js', 'yazma.js']:
    kaynak = (kok / ad).read_text(encoding='utf-8')
    for m in re.finditer(r"\bt\('((?:[^'\\]|\\.)*)'", kaynak):
        anahtar = re.sub(r'\\(.)', lambda x: '\n' if x.group(1) == 'n' else x.group(1), m.group(1))
        kullanilan.add(anahtar)
hata = 0
for k in sorted(kullanilan):
    if k not in EN or not EN[k].strip():
        print('EKSİK:', repr(k)); hata += 1
for k, v in EN.items():
    if not v.strip():
        print('BOŞ:', repr(k)); hata += 1
    elif set(re.findall(r'\{\w+\}', k)) != set(re.findall(r'\{\w+\}', v)):
        print('DEĞİŞKEN FARKI:', repr(k), '→', repr(v)); hata += 1
# t(değişken) ile dolaylı kullanılanlar
DOLAYLI = {'Bugün', 'Görevler', 'Kelimeler', 'SBS', 'İlerleme', 'Değiştir', 'İngilizce Defterim', 'Gramer', 'Kelime', 'Okuma', 'Dinleme',
           'İyi', 'Orta', 'Zayıf', 'Az veri', 'Kelime bilgisi', 'Cümle kurma', 'Mesleki dil', 'Seviye sınavı: kelime',
           'Seviye sınavı: cümle kurma', 'Kaynaklar', 'kelime', 'seviye', 'yeni', 'Türkçe', 'English'}
kullanilmayan = [k for k in EN if k not in kullanilan and k not in DOLAYLI]
for k in kullanilmayan: print('uyarı: kullanılmıyor:', repr(k))
print(f'{len(EN)} anahtar, {len(kullanilan)} kullanım, {hata} hata, {len(kullanilmayan)} kullanılmayan')
sys.exit(1 if hata else 0)
