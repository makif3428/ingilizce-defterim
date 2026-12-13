// Günlük okuma metinleri. Özgün metinler; köşeli parantezdeki kalıplar ekranda renkli
// görünür, dokununca Türkçe anlamı çıkar. Her metnin altında 3 anlama sorusu var.
// a: doğru şıkkın sırası (0'dan başlar).
export const OKUMALAR = [
  {
    id: 'a1_1', sev: 'A1', baslik: 'My family',
    metin: 'My name is Elif. I am thirty years old and I live in Istanbul. I have a small family. My husband\'s name is Murat. He is a teacher. We have one son, Can. He is six years old and he [goes to school] every morning. On Sundays we [have breakfast] together. My mother lives near us. She [visits us] on Saturdays. I [love my family].',
    kaliplar: { 'goes to school': 'okula gider', 'have breakfast': 'kahvaltı yapmak', 'visits us': 'bizi ziyaret eder', 'love my family': 'ailemi seviyorum' },
    sorular: [
      { s: 'Where does Elif live?', c: ['In Istanbul', 'In Ankara', 'In Izmir'], a: 0 },
      { s: 'What is Murat\'s job?', c: ['He is a doctor', 'He is a teacher', 'He is a driver'], a: 1 },
      { s: 'When does Elif\'s mother visit them?', c: ['On Sundays', 'On Saturdays', 'Every day'], a: 1 },
    ],
  },
  {
    id: 'a1_2', sev: 'A1', baslik: 'At the market',
    metin: 'Today is Saturday. Ali [goes shopping] with his grandmother. They go to the market near their house. There are a lot of fruits and vegetables. His grandmother buys tomatoes, apples and bread. Ali wants some oranges. "[How much] are the oranges?" he asks. "Twenty lira [a kilo]," the man says. Ali buys two kilos. Then they [go home] and make lunch together.',
    kaliplar: { 'goes shopping': 'alışverişe gider', 'How much': 'ne kadar (fiyat)', 'a kilo': 'kilosu', 'go home': 'eve gitmek' },
    sorular: [
      { s: 'Who goes to the market with Ali?', c: ['His mother', 'His grandmother', 'His friend'], a: 1 },
      { s: 'What does Ali want?', c: ['Apples', 'Bread', 'Oranges'], a: 2 },
      { s: 'How many kilos does Ali buy?', c: ['One', 'Two', 'Three'], a: 1 },
    ],
  },
  {
    id: 'a1_3', sev: 'A1', baslik: 'My day',
    metin: 'I [get up] at seven o\'clock. I have a shower and I drink [a cup of] tea. I don\'t eat a big breakfast. I go to work [by bus]. My office is in the city centre. I work from nine to five. In the evening I cook dinner and I [watch TV]. My favourite programme is a cooking show. I [go to bed] at eleven.',
    kaliplar: { 'get up': 'kalkmak (yataktan)', 'a cup of': 'bir fincan', 'by bus': 'otobüsle', 'watch TV': 'televizyon izlemek', 'go to bed': 'yatmak' },
    sorular: [
      { s: 'What time does the writer get up?', c: ['At six', 'At seven', 'At eight'], a: 1 },
      { s: 'How does the writer go to work?', c: ['By car', 'On foot', 'By bus'], a: 2 },
      { s: 'What is the writer\'s favourite programme?', c: ['The news', 'A cooking show', 'A football match'], a: 1 },
    ],
  },
  {
    id: 'a2_1', sev: 'A2', baslik: 'A new neighbour',
    metin: 'Last month a new family moved into the flat next to ours. On the first day, the mother knocked on our door and asked for some sugar. My mum [was happy to] help, and they talked for an hour. Now we [get on well] with them. Their son, Deniz, is my age, so we often [hang out] after school. Yesterday he [showed me around] his room. He has a huge collection of old coins! I think we will [become good friends].',
    kaliplar: { 'was happy to': '…mekten memnun oldu, seve seve yaptı', 'get on well': 'iyi anlaşmak', 'hang out': 'takılmak, vakit geçirmek', 'showed me around': 'bana (bir yeri) gezdirdi', 'become good friends': 'iyi arkadaş olmak' },
    sorular: [
      { s: 'Why did the mother knock on the door?', c: ['To ask for sugar', 'To complain about noise', 'To invite them to dinner'], a: 0 },
      { s: 'How old is Deniz?', c: ['Older than the writer', 'The same age as the writer', 'Younger than the writer'], a: 1 },
      { s: 'What does Deniz collect?', c: ['Stamps', 'Old coins', 'Comics'], a: 1 },
    ],
  },
  {
    id: 'a2_2', sev: 'A2', baslik: 'A rainy Saturday',
    metin: 'On Saturday we planned a picnic, but in the morning it started to rain. We [had to] change our plans. My sister wanted to watch a film, but my brother wanted to play a board game. In the end, we [did both]. First we played for two hours, and my brother [won every game]. Then we made popcorn and watched a comedy. It was [not what we expected], but it was a lovely day. We [are going to] try the picnic again next weekend.',
    kaliplar: { 'had to': 'zorunda kaldık', 'did both': 'ikisini de yaptık', 'won every game': 'her oyunu kazandı', 'not what we expected': 'beklediğimiz gibi değildi', 'are going to': '…acağız (plan)' },
    sorular: [
      { s: 'Why did they change their plans?', c: ['It was too hot', 'It started to rain', 'The park was closed'], a: 1 },
      { s: 'Who won the board games?', c: ['The writer', 'The sister', 'The brother'], a: 2 },
      { s: 'When will they try the picnic again?', c: ['Tomorrow', 'Next weekend', 'Next month'], a: 1 },
    ],
  },
  {
    id: 'a2_3', sev: 'A2', baslik: 'Message from a friend',
    metin: 'Hi Ela! Sorry I didn\'t answer your call last night. My phone [ran out of battery] on the bus. I\'m [looking forward to] your birthday party on Friday! What time does it start? I can come early and [help you with] the cake if you want. Also, is it OK if I bring my cousin? She\'s [staying with us] this week and she doesn\'t know anyone here. [Let me know]. See you soon, Zeynep',
    kaliplar: { 'ran out of battery': 'şarjı bitti', 'looking forward to': '…i dört gözle bekliyorum', 'help you with': 'sana … konusunda yardım etmek', 'staying with us': 'bizde kalıyor', 'Let me know': 'bana haber ver' },
    sorular: [
      { s: 'Why didn\'t Zeynep answer the call?', c: ['She was asleep', 'Her phone had no battery', 'She lost her phone'], a: 1 },
      { s: 'What does Zeynep offer to do?', c: ['Help with the cake', 'Buy the drinks', 'Clean the house'], a: 0 },
      { s: 'Why does Zeynep want to bring her cousin?', c: ['Her cousin loves parties', 'Her cousin doesn\'t know anyone there', 'Her cousin is Ela\'s friend'], a: 1 },
    ],
  },
  {
    id: 'a2_4', sev: 'A2', baslik: 'My first job interview',
    metin: 'Last week I had my first job interview. I was very nervous, so I [woke up early] and practised my answers in front of the mirror. I [got there] fifteen minutes before the interview. The manager was friendly and asked me about my studies. When she asked "Why do you want this job?", I [took a deep breath] and answered slowly. After the interview, I felt much better. Two days later they called me. I [got the job]! I start next Monday, and I [can\'t wait].',
    kaliplar: { 'woke up early': 'erken uyandım', 'got there': 'oraya vardım', 'took a deep breath': 'derin bir nefes aldım', 'got the job': 'işi aldım', "can't wait": 'sabırsızlanıyorum' },
    sorular: [
      { s: 'What did the writer do to prepare?', c: ['Read a book about jobs', 'Practised answers in front of the mirror', 'Called the manager'], a: 1 },
      { s: 'How was the manager?', c: ['Friendly', 'Angry', 'Late'], a: 0 },
      { s: 'When does the writer start the job?', c: ['Today', 'In two days', 'Next Monday'], a: 2 },
    ],
  },
  {
    id: 'b1_1', sev: 'B1', baslik: 'Patch notes',
    metin: 'Version 3.1 is here! Many of you told us that the forest level was too difficult, so we have [made it easier]. You now start with more health, and the wolves move more slowly. Some players also [got stuck] in the river near the old bridge. We have [looked into] the problem and fixed it. We know the game [crashed] a lot after the last update, and we are sorry. If you still [come across] any bugs, please send us a report from the menu. Thank you for your patience!',
    kaliplar: { 'made it easier': 'daha kolay hale getirdik', 'got stuck': 'sıkışıp kaldı', 'looked into': 'inceledik, araştırdık', 'crashed': 'çöktü', 'come across': '(tesadüfen) karşılaşmak' },
    sorular: [
      { s: 'What did players say about the forest level?', c: ['It was too short', 'It was too difficult', 'It was too dark'], a: 1 },
      { s: 'What was the problem near the old bridge?', c: ['Players got stuck in the river', 'The bridge was missing', 'Wolves attacked too often'], a: 0 },
      { s: 'What should players do if they find a bug?', c: ['Reinstall the game', 'Send a report from the menu', 'Wait for the next version'], a: 1 },
    ],
  },
  {
    id: 'b1_2', sev: 'B1', baslik: 'Working from home',
    metin: 'Since the company [let us] work from home two days a week, my life has changed a lot. I no longer spend ninety minutes in traffic, so I have more time for exercise and cooking. However, it [took me a while] to get used to it. At first, I worked in the kitchen and kept [getting distracted] by the fridge! Now I have a small desk by the window, and I [stick to] a fixed schedule. The only thing I miss is chatting with colleagues, so on office days I [make the most of] lunch breaks.',
    kaliplar: { 'let us': 'bize izin verdi', 'took me a while': 'biraz zamanımı aldı', 'getting distracted': 'dikkatim dağılıyordu', 'stick to': '(bir plana) sadık kalmak', 'make the most of': '…den en iyi şekilde yararlanmak' },
    sorular: [
      { s: 'What does the writer do with the time saved from traffic?', c: ['Sleeps longer', 'Exercises and cooks', 'Works extra hours'], a: 1 },
      { s: 'Why was working in the kitchen a problem?', c: ['It was too cold', 'The fridge distracted the writer', 'The internet was slow'], a: 1 },
      { s: 'What does the writer miss about the office?', c: ['The free coffee', 'Chatting with colleagues', 'The big desk'], a: 1 },
    ],
  },
  {
    id: 'b1_3', sev: 'B1', baslik: 'A review: The Blue Café',
    metin: 'I had heard a lot about The Blue Café, so I finally [gave it a try] last Sunday. The place is small but cosy, with old books on every wall. The breakfast was [worth every penny]: fresh bread, local cheese and the best menemen I have ever eaten. The only problem was the service. We waited almost forty minutes for our tea, and the waiter seemed [in a hurry] all the time. To be fair, it was very busy. I would [definitely] go back, but I would [avoid] going at the weekend.',
    kaliplar: { 'gave it a try': 'bir denedim', 'worth every penny': 'verilen paraya değer', 'in a hurry': 'aceleci, telaşlı', 'definitely': 'kesinlikle', 'avoid': 'kaçınmak' },
    sorular: [
      { s: 'What is on the walls of the café?', c: ['Paintings', 'Old books', 'Photos of food'], a: 1 },
      { s: 'What was the main problem?', c: ['The food was cold', 'The service was slow', 'It was expensive'], a: 1 },
      { s: 'What does the writer suggest?', c: ['Never going there', 'Going on a weekday', 'Ordering tea only'], a: 1 },
    ],
  },
  {
    id: 'b1_4', sev: 'B1', baslik: 'Learning to drive',
    metin: 'I failed my driving test twice before I finally passed. The first time, I was so nervous that I [forgot to] check the mirror before turning. The second time, I [parked] too far from the pavement. After that, I almost [gave up]. But my instructor told me that many good drivers fail at first, and that I just needed more practice on busy roads. So I [kept going]. Last month I passed with only one small mistake. Looking back, failing taught me to [stay calm] under pressure.',
    kaliplar: { 'forgot to': '…meyi unuttum', 'parked': 'park ettim', 'gave up': 'vazgeçtim', 'kept going': 'devam ettim, bırakmadım', 'stay calm': 'sakin kalmak' },
    sorular: [
      { s: 'How many times did the writer fail the test?', c: ['Once', 'Twice', 'Three times'], a: 1 },
      { s: 'What did the instructor say?', c: ['The writer should stop driving', 'Many good drivers fail at first', 'The test was unfair'], a: 1 },
      { s: 'What did failing teach the writer?', c: ['To drive faster', 'To stay calm under pressure', 'To change instructors'], a: 1 },
    ],
  },
  {
    id: 'b2_1', sev: 'B2', baslik: 'Why we procrastinate',
    metin: 'Most people assume that procrastination is simply laziness, but researchers [beg to differ]. According to several studies, we tend to delay tasks that [trigger] negative emotions, such as boredom or fear of failure. In other words, putting things off is a way of [coping with] bad feelings rather than a lack of discipline. The good news is that small changes can [make a difference]. Breaking a task into tiny steps, for instance, makes it feel less threatening. Above all, experts recommend [cutting yourself some slack]: people who forgive themselves for procrastinating are less likely to do it again.',
    kaliplar: { 'beg to differ': 'katılmamak (kibarca)', 'trigger': 'tetiklemek', 'coping with': '…ile başa çıkmak', 'make a difference': 'fark yaratmak', 'cutting yourself some slack': 'kendine fazla yüklenmemek' },
    sorular: [
      { s: 'According to the text, why do people procrastinate?', c: ['Because they are lazy', 'To avoid negative emotions', 'Because they have too much time'], a: 1 },
      { s: 'What is one suggested strategy?', c: ['Working late at night', 'Breaking tasks into small steps', 'Doing the hardest task first'], a: 1 },
      { s: 'What happens to people who forgive themselves?', c: ['They procrastinate less', 'They become lazier', 'They work more slowly'], a: 0 },
    ],
  },
  {
    id: 'b2_2', sev: 'B2', baslik: 'The four-day week',
    metin: 'A growing number of companies are [experimenting with] a four-day working week. Supporters argue that employees who work fewer hours are more focused and [less prone to] burnout. In several trials, productivity remained the same or even rose. Critics, however, [point out] that the model does not suit every industry. Hospitals and shops, for example, cannot simply close on Fridays. There is also a risk that people will [cram] five days of work into four, which could increase stress. Whether the idea will [catch on] widely remains to be seen.',
    kaliplar: { 'experimenting with': '…i denemek', 'less prone to': '…ye daha az yatkın', 'point out': 'dikkat çekmek, belirtmek', 'cram': 'tıkıştırmak', 'catch on': 'yaygınlaşmak, tutmak' },
    sorular: [
      { s: 'What happened to productivity in several trials?', c: ['It fell sharply', 'It stayed the same or rose', 'It was not measured'], a: 1 },
      { s: 'Why might the model not work for hospitals?', c: ['They cannot close on Fridays', 'Doctors prefer long weeks', 'It is too expensive'], a: 0 },
      { s: 'What risk do critics mention?', c: ['People may cram five days of work into four', 'Salaries will fall', 'Offices will close'], a: 0 },
    ],
  },
];

export const OKUMA = Object.fromEntries(OKUMALAR.map(o => [o.id, o]));
