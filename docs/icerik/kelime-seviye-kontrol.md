# Aday kelime seviye kontrolü (#50)

Tarih: 2026-12-16. `aday-kelimeler.json`'daki 1107 kelimenin seviyesi Gemini ile (Oxford 3000/5000, EVP, CEFR-J) web'den kontrol ettirildi; yalnız önerilen seviyeyle **uyuşmayan** kelimeler listelendi.
Sonnet alt ajanı küçük bir örneği Oxford/EVP'den yeniden kontrol etti (sonuç aşağıda). Gemini'nin bazı kaynakları tutarsız olabilir; **deste yazılırken kesin seviye gerekiyorsa kelime Oxford Learner's Dictionaries'ten bir kez daha açılıp bakılmalı.**
Sonnet örneklemesi (18 kelime, Oxford 3000/5000 CEFR PDF'leri): 15 onay, 1 kısmen farklı (tour: fiil A2, isim B1), 3 kelime (rucksack, niece, steering wheel) o listede yok, seviyesi doğrulanamadı. Gemini bu üç kelime için yalnız B2/B1/B2 demişti. Kontrol edilen deste verileri: A2 ve B1'de her biri 10 desteden 9-10'u, B2'de 10'u geldi (B1 deste 3 ve 9 boş döndü, bu iki deste kontrol edilmedi).

Genel sonuç: A2 önerilerinin çoğu aslında A1 (temel kelime); B1 ve B2 önerilerinde de çok sayıda kelime bir seviye altta ya da üstte çıktı. Deste yazarken bu listedeki `gercek` değeri hedef seviyeye uyan kelimeler seçilmeli.

## A2 önerisinde uyuşmayanlar (215 / ~358 kelime)

Dağılım: A1: 156, B1: 38, B2: 19, C1: 2

- **A1**: address, airport, also, another, answer, aunt, bag, band, bank, beach, begin, behind, believe, bird, birthday, blond, boots, both, boyfriend, break, bus stop, camera, capital, carry, centre, change, choose, cinema, classroom, climb, club, coat, concert, cool, correct, cousin, cow, dance, decide, describe, desk, discuss, draw, dress, each, early, else, email, every, farm, festival, finish, fish, flight, flower, forget, geography, girlfriend, glasses, grandparents, guitar, gym, hat, history, hobby, holiday, hope, horse, hotel, island, jacket, jeans, keep, language, late, later, learn, lesson, library, lose, magazine, match, maybe, message, mountain, museum, near, number, opposite, other, paint, partner, party, pay, pencil, photo, photograph, player, pool, practice, prepare, present, probably, project, quickly, quite, radio, really, remember, river, road, room, science, sell, send, sheep, shirt, shoes, sing, skirt, snow, soon, spell, sport, star, stay, still, study, sun, sunny, supermarket, sweater, swim, tall, team, television, thank, theatre, together, tourist, town, tree, turn, umbrella, uncle, university, video, village, visit, wait, wake, wash, watch, wear, weather, win
- **B1**: brochure, click, cloudy, contact, court, currency, customs, file, forever, freezing, gloves, grade, harbour, hostel, jog, keyboard, memorise, nephew, niece, one-way, pavement, podcast, primary, relative, reservation, round trip, sand, secondary, sleeping bag, smart, stadium, sunbathe, tent, tick, tight, type, underline, waterfall
- **B2**: bakery, cabin, cancel, casual, cave, certificate, comic, crossing, deck, depart, foggy, insurance, kindergarten, loose, mosque, pupil, puzzle, rucksack, scholarship
- **C1**: congratulate, principal

## B1 önerisinde uyuşmayanlar (146 / ~385 kelime)

Dağılım: A1: 15, A2: 41, B2: 69, C1: 21

- **A1**: butter, cream, driver, farmer, local, onion, park, plan, return, salad, sick, soup, sugar, taxi, waiter
- **A2**: accident, ancient, architect, assistant, bone, chemist, cleaner, creative, credit card, dentist, develop, dream, engine, engineer, flu, garlic, gate, organise, parking, passenger, pasta, petrol, pilot, purse, receptionist, route, sale, sauce, secretary, serve, skin, speed, stomach ache, subway, taste, toast, tour, tourism, traditional, tram, wallet
- **B2**: accountant, aisle, allergy, ambulance, arrogant, bitter, blame, brake, bruise, chop, cruise, cuisine, cure, curious, delighted, dismiss, dizzy, easy-going, electrician, energetic, excursion, expense, fare, faulty, freelance, furious, greedy, heal, helmet, herb, imaginative, landscape, licence, lung, mechanic, monument, moody, overseas, packaging, pessimistic, plumber, portion, pregnant, purchase, raw, recover, referee, resort, ruins, sack, sensitive, spice, steering wheel, stretch, strike, stubborn, surgeon, talkative, technician, terminal, therapist, thoughtful, vinegar, visa, vitamin, voyage, wise, workplace, wound
- **C1**: appetiser, bad-tempered, breakdown, casserole, dough, foolish, heritage, hospitality, humble, internship, joint, junction, mature, open-minded, pulse, retailer, reverse, spine, stew, trustworthy, vacancy

## B2 önerisinde uyuşmayanlar (203 / ~364 kelime)

Dağılım: A1: 9, A2: 63, B1: 88, C1: 43

- **A1**: artist, design, imagine, painting, reason, result, right, rule, style
- **A2**: affect, allow, appear, architecture, army, author, avoid, behaviour, benefit, brilliant, cause, character, charity, cloud, code, community, consider, context, crime, criminal, data, depend, digital, director, discover, effect, essay, factor, fear, gallery, government, habit, invention, involve, law, lawyer, likely, memory, method, nearly, network, opportunity, original, pattern, peace, personality, population, predict, prevent, prison, professor, public, recognise, replace, research, review, scene, sea level, service, society, soldier, solution, stage
- **B1**: absolutely, academic, admire, advanced, aim, alarm, album, analysis, arrest, assignment, attract, authority, aware, ban, campus, challenge, claim, combine, complex, concentrate, conclusion, consequence, contrast, damage, define, determine, donate, duty, emotion, encourage, endangered, entertain, essential, eventually, examine, exhibition, function, gather, guilty, hardly, illegal, impact, indicate, influence, innocent, investigate, issue, journal, judge, legal, limit, mental, mood, national park, nuclear, obvious, occur, performance, plot, poem, poet, portrait, practical, pressure, program, promote, punish, reaction, reference, reflect, reject, remain, renewable, risk, robot, sample, sculpture, security, skyscraper, software, suffer, suitable, supply, tax, unemployment, unlikely, victim, vote
- **C1**: breakthrough, bribe, constitution, contamination, corruption, dictatorship, dimension, diplomat, embassy, enforce, enrol, equality, faculty, frustration, grief, guilt, hardware, harvest, hazardous, instinct, interface, loneliness, merely, neglect, obsession, rational, reform, reluctant, republic, resent, rigid, sanction, self-esteem, substantial, surveillance, theoretical, tolerate, treaty, tuition, turbine, upgrade, vague, wildfire

