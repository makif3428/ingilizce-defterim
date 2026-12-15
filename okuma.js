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
    metin: 'Today is Saturday. Ali [goes shopping] with his grandmother. They go to the market near their house. They sell a lot of fruit and vegetables there. His grandmother buys tomatoes, apples and bread. Ali wants some oranges. "[How much] are the oranges?" he asks. "Twenty lira [a kilo]," the man says. Ali buys two kilos. Then they [go home] and make lunch together.',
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
  {
    id: 'a1_4', sev: 'A1', baslik: 'The morning ferry',
    metin: 'Every weekday, Zeynep [takes the ferry] from Karşıyaka to Konak in Izmir. The boat is big and clean. There are many seats inside, and there is a small café upstairs. Zeynep buys [a cup of tea] and [sits by the window]. She looks at the blue sea and the white birds. The trip is about twenty minutes. She can read a book or [chat with] friends [on the way] to work.',
    kaliplar: { 'takes the ferry': 'vapura biner', 'a cup of tea': 'bir fincan çay', 'sits by the window': 'pencere kenarına oturur', 'on the way': 'yolda', 'chat with': 'sohbet etmek' },
    sorular: [
      { s: 'How does Zeynep go to work?', c: ['By bus', 'By train', 'By ferry'], a: 2 },
      { s: 'What does Zeynep buy on the boat?', c: ['A cup of tea', 'A sandwich', 'A book'], a: 0 },
      { s: 'How long is the ferry trip?', c: ['About ten minutes', 'About twenty minutes', 'About an hour'], a: 1 },
    ],
  },
  {
    id: 'a1_5', sev: 'A1', baslik: 'At the sports centre',
    metin: 'Tom lives in Leeds. After work, he goes to the sports centre near his flat. There is a big swimming pool and a small gym inside. Tom [keeps fit] there [three times a week]. He [is good at] swimming, and he can swim very fast. His favourite day is Wednesday because he plays table tennis with his brother Sam. After the game, they [have a shower] and [walk home] together.',
    kaliplar: { 'keeps fit': 'formda kalır', 'three times a week': 'haftada üç kez', 'is good at': '(bir şeyde) iyidir', 'have a shower': 'duş almak', 'walk home': 'eve yürüyerek gitmek' },
    sorular: [
      { s: 'How often does Tom go to the sports centre?', c: ['Every day', 'Three times a week', 'Once a week'], a: 1 },
      { s: 'Who plays table tennis with Tom?', c: ['His father', 'His teacher', 'His brother'], a: 2 },
      { s: 'What do Tom and Sam do after the game?', c: ['They have a shower and walk home', 'They swim in the pool', 'They go to work'], a: 0 },
    ],
  },
  {
    id: 'a1_6', sev: 'A1', baslik: 'The bookshop cat',
    metin: 'Milo is a grey cat. He lives in a small bookshop in the [city centre] of Edinburgh. There are tall shelves with books of every colour, and there is a soft armchair near the door. Milo likes to [have a nap] on that chair. People can [pick up] a book and sit next to him. He never runs away. Children often [come in] after school to [say hello] to Milo.',
    kaliplar: { 'city centre': 'şehir merkezi', 'have a nap': 'kestirmek, şekerleme yapmak', 'pick up': 'eline almak', 'come in': 'içeri girmek', 'say hello': 'merhaba demek' },
    sorular: [
      { s: 'Where does Milo live?', c: ['In a school', 'In a small bookshop', 'In a café'], a: 1 },
      { s: 'Where does Milo like to have a nap?', c: ['On a soft armchair', 'On a tall shelf', 'Outside the door'], a: 0 },
      { s: 'When do children often visit Milo?', c: ['Before school', 'On Sundays', 'After school'], a: 2 },
    ],
  },
  {
    id: 'a2_5', sev: 'A2', baslik: 'The lost backpack',
    metin: 'Yesterday evening, Kerem took the fast train from Ankara to Konya because it is quicker than the bus. He sat by the window, drank tea and listened to his favourite music. When the train arrived, he [got off] quickly and walked to the station exit. Suddenly, he realised his backpack was missing! He [ran back] to the platform [in a hurry] and asked a worker for help. Luckily, a cleaner found his bag under a seat and [handed it in] at the information desk. Next time, Kerem is going to [keep an eye on] his bag.',
    kaliplar: { 'got off': '(araçtan) indi', 'ran back': 'geri koştu', 'in a hurry': 'aceleyle', 'handed it in': '(bulunan eşyayı) teslim etti', 'keep an eye on': 'göz kulak olmak' },
    sorular: [
      { s: 'Why did Kerem take the train?', c: ['It is cheaper than the bus', 'It is quicker than the bus', 'He wanted to meet a friend'], a: 1 },
      { s: 'Where did the cleaner find Kerem\'s backpack?', c: ['At the station exit', 'On the platform', 'Under a seat'], a: 2 },
      { s: 'What is Kerem going to do next time?', c: ['Watch his bag carefully', 'Take the bus instead', 'Sit in a different seat'], a: 0 },
    ],
  },
  {
    id: 'a2_6', sev: 'A2', baslik: 'Moving to Bristol',
    metin: 'Hi Emma, I finally [moved into] my new flat in Bristol yesterday! It is smaller than my old place, but it is closer to the city centre. On Friday, two friends [gave me a hand] with the heavy boxes. The living room walls are dark grey, so I am going to paint them a lighter colour this weekend. Next, I am going to [tidy up] the kitchen and cook dinner for my friends. Please [get in touch] when you are free. I [look forward to] your visit! Love, Oliver',
    kaliplar: { 'moved into': '(yeni eve) taşındım', 'gave me a hand': 'bana yardım etti', 'tidy up': 'toparlamak, düzenlemek', 'get in touch': 'iletişime geçmek, haberleşmek', 'look forward to': 'dört gözle beklemek' },
    sorular: [
      { s: 'What is good about Oliver\'s new flat?', c: ['It is closer to the city centre', 'It is bigger than his old place', 'It already has light walls'], a: 0 },
      { s: 'Who helped Oliver with the heavy boxes on Friday?', c: ['His sister Emma', 'Two of his friends', 'His new neighbours'], a: 1 },
      { s: 'What is Oliver going to do this weekend?', c: ['Visit Emma', 'Buy new furniture', 'Paint the living room walls'], a: 2 },
    ],
  },
  {
    id: 'a2_7', sev: 'A2', baslik: 'Grandma\'s first smartphone',
    metin: 'Last month, Deniz bought his grandmother a smartphone for her birthday. At first, she felt worried because it was more complicated than her old phone. Deniz sat beside her and showed her how to [turn on] the screen and [make a video call]. She laughed when she saw her sister in Izmir! She [wrote down] every step in a small notebook. Now she sends colourful photos of her garden every day. Next week, Deniz is going to [set up] a cooking app so she can [try out] new recipes.',
    kaliplar: { 'turn on': 'açmak (cihazı)', 'make a video call': 'görüntülü arama yapmak', 'wrote down': 'yazdı, not etti', 'set up': 'kurmak, ayarlamak', 'try out': 'denemek' },
    sorular: [
      { s: 'Why was Deniz\'s grandmother worried at first?', c: ['The new phone was too expensive', 'The new phone was more complicated', 'Her sister did not have a phone'], a: 1 },
      { s: 'What did she write in her small notebook?', c: ['Every step for using the phone', 'Her sister\'s phone number', 'New recipes from the app'], a: 0 },
      { s: 'What is Deniz going to do next week?', c: ['Buy another phone', 'Visit Izmir with his grandmother', 'Install a cooking app for her'], a: 2 },
    ],
  },
  {
    id: 'a2_8', sev: 'A2', baslik: 'Cycling in Amsterdam',
    metin: 'Last spring, Mia and Tom spent three days in Amsterdam. On the first morning, they hired bikes because cycling is quicker and cheaper than taxis. Tom felt nervous at first, but he soon [got used to] the busy bike lanes. They rode past old bridges and stopped at a bakery to [have a rest]. Later, it rained, so they [took shelter] in a cosy bookshop near the centre. Overall, they [had a great time]. Next year, they are going to [go back] in summer when the weather is warmer.',
    kaliplar: { 'got used to': 'alıştı', 'have a rest': 'dinlenmek', 'took shelter': 'sığındılar', 'had a great time': 'harika vakit geçirdiler', 'go back': 'geri dönmek, tekrar gitmek' },
    sorular: [
      { s: 'Why did Mia and Tom hire bikes?', c: ['There were no taxis', 'Cycling is quicker and cheaper than taxis', 'They wanted to join a race'], a: 1 },
      { s: 'Where did they go when it rained?', c: ['To a bakery', 'To their hotel', 'Into a bookshop'], a: 2 },
      { s: 'When are they going to return to Amsterdam?', c: ['Next summer', 'Next spring', 'Next weekend'], a: 0 },
    ],
  },
  {
    id: 'a2_9', sev: 'A2', baslik: 'My first day at the office',
    metin: 'Last Monday was my first day at my new job in a small design office. I [woke up] at six o\'clock because I was a little nervous. I put on my favourite blue shirt and left home early so I could arrive [on time]. When I walked through the door, my manager, Selin, smiled and [showed me around] the building. She introduced me to five other people in our team. Everyone was very friendly, and I [got on well] with them right away. At first, my desk felt empty, but Selin brought me a laptop and a notebook. At lunchtime, we went to a café near the office to [take a break] and eat soup together. In the afternoon, I learned how to use the company email and read about our next project. Tomorrow, I am going to join my first team meeting, and I think it will be really interesting. I am already [looking forward to] going back!',
    kaliplar: { 'woke up': 'uyandım', 'on time': 'zamanında', 'showed me around': 'bana etrafı gezdirdi', 'got on well': 'iyi anlaştım', 'take a break': 'mola vermek', 'looking forward to': 'dört gözle bekliyorum' },
    sorular: [
      { s: 'Why did the writer leave home early?', c: ['Because the design office was very far away.', 'Because the writer did not want to be late.', 'Because Selin asked the team to meet at six o\'clock.'], a: 1 },
      { s: 'What did the writer do in the afternoon?', c: ['The writer bought a new laptop and a notebook.', 'The writer went to a team meeting with five people.', 'The writer learned about the email system and a future project.'], a: 2 },
      { s: 'How did the writer\'s feelings change during the day?', c: ['The writer started the day feeling worried, but ended it feeling excited.', 'The writer felt happy at six o\'clock, but became tired after lunch.', 'The writer liked the building at first, but found the work too difficult.'], a: 0 },
      { s: 'What is the text mainly about?', c: ['How to find a job in a design office.', 'A positive start at a new workplace.', 'The best cafés to visit near the writer\'s office.'], a: 1 },
    ],
  },
  {
    id: 'a2_10', sev: 'A2', baslik: 'A simple plan to save money',
    metin: 'Until two months ago, I always [ran out of] money before the end of the month. I did not buy expensive clothes or phones, so I was surprised when my bank account was empty. One Sunday, I sat at my kitchen table and [wrote down] everything I bought in a normal week. The list showed me the problem quickly. Small things cost a lot! I bought coffee twice a day, and I spent too much money on [eating out] with friends. I decided to make a simple change. Now, I make coffee at home and carry it in a bottle. I still see my friends, but we often cook dinner together [instead of] going to a restaurant. This plan really works because it is easy to follow. Every week, I [put aside] a little money in a separate jar. Next summer, I am going to use it to [pay for] a short holiday by the sea. I know it will feel great!',
    kaliplar: { 'ran out of': '(paran) bitmek', 'wrote down': 'not ettim', 'eating out': 'dışarıda yemek yemek', 'instead of': 'yerine', 'put aside': 'kenara ayırmak', 'pay for': 'ödemek' },
    sorular: [
      { s: 'How did the writer find out where the money was going?', c: ['By asking friends at a restaurant for advice.', 'By checking the prices of new clothes and phones.', 'By making a list of weekly spending.'], a: 2 },
      { s: 'What did the writer change about coffee?', c: ['The writer stopped drinking coffee every day.', 'The writer makes coffee at home and carries it.', 'The writer buys cheaper coffee at a café.'], a: 1 },
      { s: 'What can we understand about the writer\'s social life now?', c: ['The writer stopped meeting friends in order to save money.', 'The writer still spends time with friends, but in a cheaper way.', 'The writer\'s friends pay for dinner at restaurants now.'], a: 1 },
      { s: 'What is the main message of this text?', c: ['Making small daily changes can help you save money.', 'You should never buy coffee or go on holiday.', 'Keeping money in a bank account is safer than using a jar.'], a: 0 },
    ],
  },
  {
    id: 'b1_5', sev: 'B1', baslik: 'Travelling by night train',
    metin: 'Over the past few years, night trains have become much more popular across Europe. Last month, I tried the sleeper service from Vienna to Zurich instead of flying. I booked my ticket three weeks [in advance], so it cost less than a budget flight. Although the cabin was small, I managed to [get some rest] as the train crossed the mountains. If more routes are opened next year, I will definitely [give up] short flights. Travelling overnight lets you arrive right in the [city centre], saving both time and money. Overall, rail travel can [make a difference] to the environment while letting passengers enjoy a calmer journey.',
    kaliplar: { 'in advance': 'önceden', 'get some rest': 'biraz dinlenmek', 'give up': 'bırakmak, vazgeçmek', 'city centre': 'şehir merkezi', 'make a difference': 'fark yaratmak' },
    sorular: [
      { s: 'Why was the writer\'s train ticket cheaper than a flight?', c: ['It was booked three weeks early', 'The writer had a student discount', 'The cabin had no bed'], a: 0 },
      { s: 'What does the writer plan to do if new routes open?', c: ['Move to Zurich next year', 'Stop taking short flights', 'Travel only in summer'], a: 1 },
      { s: 'According to the text, what is one advantage of overnight rail travel?', c: ['Tickets never need to be booked early', 'Free meals are served in the cabin', 'Passengers arrive directly in the city centre'], a: 2 },
    ],
  },
  {
    id: 'b1_6', sev: 'B1', baslik: 'A healthier morning routine',
    metin: 'For years, Selin started every morning by checking messages on her phone in bed. Recently, however, she has changed her habits after she realised how tired she always felt. Now she leaves her phone in the kitchen overnight, and she wakes up to a simple alarm clock. Before work, she walks along the seafront in Izmir to [clear her head]. If she had more free time, she would also [take up] swimming. Since she [cut down on] late-night screen time, her sleep has improved dramatically. Her colleagues have noticed the difference, and two of them now [come along] on weekdays. Selin says that small daily changes really [pay off].',
    kaliplar: { 'clear her head': 'kafasını dinlemek, zihnini toparlamak', 'take up': '(bir hobiye veya spora) başlamak', 'cut down on': 'azaltmak', 'come along': '(birine) eşlik etmek, birlikte gelmek', 'pay off': 'karşılığını vermek, işe yaramak' },
    sorular: [
      { s: 'Where does Selin keep her phone at night now?', c: ['Beside her bed', 'In the kitchen', 'At her office'], a: 1 },
      { s: 'Why hasn\'t Selin started swimming yet?', c: ['She does not have enough free time', 'She dislikes swimming in the sea', 'Her doctor advised her not to'], a: 0 },
      { s: 'What happened after Selin reduced her late-night screen time?', c: ['She started waking up much later', 'She stopped talking to her colleagues', 'Her sleep became much better'], a: 2 },
    ],
  },
  {
    id: 'b1_7', sev: 'B1', baslik: 'A second life for old phones',
    metin: 'Every year, millions of old smartphones are thrown away, even though many of them can still be repaired. Recently, the European Union has introduced rules to make phones easier to fix. For example, manufacturers must now keep spare parts available for several years. Many people would gladly [hang on to] their devices if batteries were cheaper to replace. Experts also say buyers should [think twice] before upgrading every year. If repairs become more affordable, fewer phones will [end up] as electronic waste. Meanwhile, local community centres have [set up] workshops where volunteers help residents [figure out] basic tech problems.',
    kaliplar: { 'hang on to': 'elinde tutmak, elden çıkarmamak', 'think twice': 'iyice düşünmek, iki kez düşünmek', 'end up': 'sonunda (bir yere/duruma) düşmek', 'set up': 'kurmak, düzenlemek', 'figure out': 'çözmek, anlamak' },
    sorular: [
      { s: 'What do the new European rules require companies to do?', c: ['Give away free smartphones every year', 'Keep spare parts available for several years', 'Close official repair shops'], a: 1 },
      { s: 'What happens at the workshops in local community centres?', c: ['Volunteers help people solve basic tech problems', 'Residents buy the latest phone models', 'Old batteries are collected by companies'], a: 0 },
      { s: 'According to the text, what would encourage people to keep their old phones longer?', c: ['Longer warranties on new models', 'Stricter rules on recycling centres', 'Cheaper battery replacements'], a: 2 },
    ],
  },
  {
    id: 'b1_8', sev: 'B1', baslik: 'Starting a small bookshop',
    metin: 'Five years ago, Hannah worked long hours at an advertising agency in Manchester. Although she earned well, she felt exhausted and wanted a more personal career. When a corner shop became available in her neighbourhood, she decided to [take a risk] and open an independent bookshop. The walls were painted in warm colours, and wooden shelves were built by her brother. Since then, she has [built up] a loyal group of regular readers. It is hard to [keep up with] large online stores, yet if she had to choose again, she would never [go back to] office life. Next month, she is hosting a poetry evening and hopes many locals will [turn up].',
    kaliplar: { 'take a risk': 'risk almak', 'built up': '(zamanla) oluşturmak, büyütmek', 'keep up with': 'ayak uydurmak, yetişmek', 'go back to': '(eski duruma) geri dönmek', 'turn up': 'gelmek, katılmak' },
    sorular: [
      { s: 'Who made the wooden shelves for Hannah\'s bookshop?', c: ['A local carpenter', 'Her brother', 'Her former colleagues'], a: 1 },
      { s: 'What is one difficulty Hannah faces with her business?', c: ['Finding a shop in her neighbourhood', 'Choosing books for poetry evenings', 'Competing with big online shops'], a: 2 },
      { s: 'How does Hannah feel about leaving her old office job?', c: ['She does not regret her decision', 'She wishes she earned a higher salary', 'She plans to return to advertising'], a: 0 },
    ],
  },
  {
    id: 'b1_9', sev: 'B1', baslik: 'Weekends at the animal shelter',
    metin: 'Last year, Burak started volunteering at an animal shelter on the edge of Ankara. Every Saturday, he helps the staff [look after] about forty dogs: he feeds them, cleans their cages and takes them for long walks. At first, some of the older dogs were afraid of strangers, but now they [get on well with] him. The shelter depends on donations, so it sometimes [runs out of] food in winter. Last month, Burak and his friends [took part in] a charity run and raised enough money for three months of food. If more people adopted animals instead of buying them, shelters would be much less crowded. Burak hopes his story will encourage others to [give it a try] too.',
    kaliplar: { 'look after': 'bakmak, ilgilenmek', 'get on well with': '(biriyle) iyi anlaşmak', 'runs out of': '(bir şeyi) tükenmek, bitmek', 'took part in': 'katıldı', 'give it a try': 'bir denemek, şansını denemek' },
    sorular: [
      { s: 'Why does the shelter sometimes run out of food?', c: ['It depends on donations', 'The staff forget to order it', 'The dogs eat too much in summer'], a: 0 },
      { s: 'How did Burak and his friends help the shelter last month?', c: ['They adopted three of the dogs', 'They built new cages', 'They raised money in a charity run'], a: 2 },
      { s: 'How do the older dogs behave with Burak now?', c: ['They are still afraid of him', 'They get on well with him', 'They only trust the other staff'], a: 1 },
    ],
  },
  {
    id: 'b1_10', sev: 'B1', baslik: 'Lessons from my summer internship',
    metin: 'I have just finished a six-week summer internship at a small company in Izmir which designs parts for electric buses. Before I started, I worried that I would spend all day making photocopies. Instead, I got real [hands-on experience] in the workshop, where engineers tested new cooling systems every afternoon. The biggest surprise was how different real projects are from university exams. At university, every question has one neat answer. In the workshop, parts rarely fit perfectly on the first try, so we had to [figure out] what went wrong together. My supervisor, who has worked in the industry for twelve years, taught me to [keep track of] every small test result in a shared logbook. At first, writing everything down felt slow, because I just wanted to fix the machine. However, when a battery sensor failed a week later, our notes helped us find the cause in ten minutes and [come up with] a quick repair. This summer has completely changed how I see my future career. If you apply for an internship next year, do not be afraid to ask simple questions. Most engineers will happily explain things if you [pay attention to] their advice. If I could give my younger self one tip, it would be to start applying earlier. Getting rejected twice was stressful, yet the experience was definitely [worth the effort].',
    kaliplar: { 'hands-on experience': 'uygulamalı deneyim', 'figure out': 'çözmek', 'keep track of': 'takip etmek', 'come up with': 'bulmak', 'pay attention to': 'dikkat etmek', 'worth the effort': 'emeğe değer' },
    sorular: [
      { s: 'Why did the writer change their opinion about keeping a logbook?', c: ['Because the supervisor checked it before every university exam.', 'Because the notes helped solve a sensor problem quickly later on.', 'Because writing in the logbook was faster than fixing machines.'], a: 1 },
      { s: 'What can we infer about how the writer got this internship?', c: ['The writer had to deal with disappointment before being accepted.', 'The writer received an offer from the very first company they contacted.', 'The writer\'s university supervisor arranged the internship in Izmir.'], a: 0 },
      { s: 'What does the word "neat" mean in the second paragraph?', c: ['Expensive and difficult to repair.', 'Written quickly in a shared notebook.', 'Clear and simple, without complications.'], a: 2 },
      { s: 'Why did the writer write this text?', c: ['To complain about how stressful engineering workshops can be.', 'To share what they learned from an internship and encourage other students.', 'To advertise summer jobs at an electric bus company in Izmir.'], a: 1 },
    ],
  },
  {
    id: 'b1_11', sev: 'B1', baslik: 'Why old stone bridges still stand',
    metin: 'Across Turkey and southern Europe, you can still walk over stone bridges that Roman, Seljuk, Artuqid and Ottoman builders completed centuries ago. From the famous Malabadi Bridge in Diyarbakır, built by the Artuqids in the 12th century, to small mountain crossings, these structures have survived earthquakes, floods, and heavy snow. While many modern concrete bridges need major repairs after fifty years, old stone ones seem to [stand the test of time]. The secret lies in a simple shape: the arch. If you place heavy weight on a flat beam, it will bend in the middle and may crack. An arch works differently because it pushes the weight outward and downward into the solid ground on each side. As a result, heavy loads actually press the stones more tightly against one another, which helps the whole bridge [hold together]. Even without modern glue or steel, a well-cut stone arch is [built to last]. Builders also thought carefully about water. Many historic bridges have pointed stone pillars that cut through fast rivers and [spread out] the force of a flood. Some arches even include small openings above the water so rising rivers can pass through safely. If modern engineers used only stone today, construction would take too long and cost a fortune. Still, [thanks to] these old masters, today\'s architects have a rich source of ideas, and many [take a closer look] at historic designs when they want to build stronger structures.',
    kaliplar: { 'stand the test of time': 'zamana direnmek', 'hold together': 'bir arada kalmak', 'built to last': 'uzun ömürlü yapılmış', 'spread out': 'dağıtmak', 'thanks to': 'sayesinde', 'take a closer look': 'yakından bakmak' },
    sorular: [
      { s: 'Why does a stone arch stay strong under heavy weight?', c: ['Because modern builders added steel and glue inside the stones.', 'Because its shape sends the weight outward and pushes the stones tightly together.', 'Because flat stone beams cannot bend in the middle.'], a: 1 },
      { s: 'What is the purpose of the small openings in some historic bridges?', c: ['To let floodwater move through the bridge safely.', 'To reduce the amount of money spent on stone.', 'To give travellers a place to cross during heavy snow.'], a: 0 },
      { s: 'What does the writer imply about modern concrete bridges compared to ancient stone ones?', c: ['Modern concrete bridges are much older than most people think.', 'Modern engineers refuse to learn anything from earlier bridge builders.', 'Modern bridges are quicker and cheaper to build but often need repairs sooner.'], a: 2 },
      { s: 'What is the writer\'s main attitude towards ancient bridge builders?', c: ['Admiring of their clever designs, which are still useful today.', 'Surprised that they worked without steel, but critical of their slow methods.', 'Worried that historic bridges like Malabadi Bridge will soon collapse.'], a: 0 },
    ],
  },
  {
    id: 'b2_3', sev: 'B2', baslik: 'The hidden cost of fast fashion',
    metin: 'When you walk past a busy shopping centre today, it is easy to be tempted by trendy clothes that cost less than a cup of coffee. Yet fashion researchers, who have studied textile waste across Europe, warn that this bargain culture [comes at a price]. Every year, millions of tonnes of clothing [end up] in landfill or incinerators, often after being worn only a handful of times. Although several major brands claim that they are switching to recycled fabrics, environmental campaigners point out that overall production has continued to rise. In my view, shoppers cannot wait for corporations to [take responsibility] on their own. Instead of buying impulsively, we should repair what we already own and [seek out] durable pieces. Choosing fewer items may feel restrictive at first, but it gradually changes our behaviour [for the better].',
    kaliplar: { 'comes at a price': 'bir bedeli olmak, bedelsiz olmamak', 'end up': 'sonunda (bir yere) gitmek, -de son bulmak', 'take responsibility': 'sorumluluk almak', 'seek out': 'arayıp bulmak', 'for the better': 'iyi yönde, olumlu yönde' },
    sorular: [
      { s: 'Why are environmental campaigners sceptical of major clothing brands?', c: ['Because recycled fabrics are too expensive to produce', 'Because total clothing production has continued to rise', 'Because shoppers refuse to buy recycled garments'], a: 1 },
      { s: 'What is the writer\'s main argument in the text?', c: ['Consumers must change their habits rather than wait for companies', 'Governments should ban cheap clothing shops in city centres', 'Recycled materials will soon eliminate textile waste completely'], a: 0 },
      { s: 'What does the writer imply about buying fewer clothes?', c: ['It saves less money than most people expect', 'It only works for people who dislike trendy styles', 'Although hard initially, it improves how we shop over time'], a: 2 },
    ],
  },
  {
    id: 'b2_4', sev: 'B2', baslik: 'The paradox of too much choice',
    metin: 'Most people assume that more options make life easier, yet psychologists who study consumer decisions have found that this is not always true. In a classic experiment, supermarket shoppers were offered either six or twenty-four varieties of jam. Although the larger display attracted more attention, customers who faced fewer jars were far more likely to [make up their minds] and buy one. Researchers suggest that people with too many choices often fear they might [miss out on] something better. Consequently, they either put off deciding or [feel let down] afterwards. Later studies have shown that the effect is not always this strong, but the pattern is familiar. It appears, for example, when we spend forty minutes browsing streaming catalogues without watching anything. Limiting unnecessary options does not restrict our freedom; it simply helps us [cut down on] stress and [make room for] what genuinely matters.',
    kaliplar: { 'make up their minds': 'karar vermek', 'miss out on': 'kaçırmak, mahrum kalmak', 'feel let down': 'hayal kırıklığına uğramak', 'cut down on': 'azaltmak', 'make room for': 'yer açmak' },
    sorular: [
      { s: 'What happened at the table with twenty-four jars of jam?', c: ['More people looked at it, but fewer ended up buying', 'Shoppers ignored it because the jars looked expensive', 'Customers bought more jam than at the smaller table'], a: 0 },
      { s: 'Why does the writer mention browsing streaming catalogues?', c: ['To complain about the quality of modern films', 'To show how the same problem occurs in everyday life', 'To prove that young people watch too much television'], a: 1 },
      { s: 'What can be inferred about the writer\'s attitude towards having fewer choices?', c: ['It is a frustrating loss of personal freedom', 'It only helps shoppers inside supermarkets', 'It can actually make daily life calmer and clearer'], a: 2 },
    ],
  },
  {
    id: 'b2_5', sev: 'B2', baslik: 'From weekend hobby to business',
    metin: 'Five years ago, Selin was an accountant in Izmir who spent her weekends designing ceramic mugs in a tiny studio. When her photos began attracting orders online, friends encouraged her to [set up] her own brand. Initially, she tried to manage both jobs, but she soon realised that working every evening would [wear her out]. After saving enough money to cover a year of rent, she [handed in her notice]. Building a company from scratch proved far harder than she had expected. She told a local business podcast that handling suppliers and taxes had nearly made her give up during her first winter. Fortunately, a small coffee chain placed a bulk order that helped her [break even]. Today she employs three assistants, though she still [sets aside] Sunday mornings just to experiment with clay.',
    kaliplar: { 'set up': 'kurmak (iş/marka)', 'wear her out': 'onu yıpratmak, bitkin düşürmek', 'handed in her notice': 'istifasını verdi', 'break even': 'masrafları karşılamak, başa baş çıkmak', 'sets aside': '(zaman) ayırır' },
    sorular: [
      { s: 'Why did Selin wait before leaving her accounting job?', c: ['She wanted to save enough money for a year\'s rent first', 'Her friends advised her not to open a ceramic studio', 'She was waiting for a coffee chain to hire her'], a: 0 },
      { s: 'What was the main turning point during Selin\'s difficult first winter?', c: ['Appearing on a popular national television show', 'Hiring three experienced accountants to manage her taxes', 'Receiving a large order from a coffee chain'], a: 2 },
      { s: 'What does the final sentence suggest about Selin?', c: ['She regrets letting her assistants make the mugs', 'She still values the creative side of her original hobby', 'She plans to stop running the company soon'], a: 1 },
    ],
  },
  {
    id: 'b2_6', sev: 'B2', baslik: 'Cooling down concrete cities',
    metin: 'During summer heatwaves, city centres often feel several degrees hotter than the surrounding countryside, a phenomenon that climate scientists call the urban heat island effect. Dark tarmac roads and concrete buildings absorb sunlight all afternoon and [give off] trapped heat long after sunset. Studies in a number of European cities have found that tree-lined streets stay noticeably cooler than bare avenues. Beyond offering shade, healthy trees release moisture through their leaves, which naturally lowers air temperatures. Nevertheless, many city councils still [put off] planting projects because they worry about maintenance costs. Urban planners argue that this attitude is short-sighted. Investing in green corridors not only lowers energy bills, but also helps residents [cope with] extreme weather and [brightens up] grey districts, so the money keeps [paying off] for decades.',
    kaliplar: { 'give off': 'yaymak (ısı, koku vb.)', 'put off': 'ertelemek', 'cope with': 'başa çıkmak', 'brightens up': 'canlandırır, renk katar', 'paying off': 'karşılığını vermek, kârlı çıkmak' },
    sorular: [
      { s: 'According to the text, how do trees cool city streets besides providing shade?', c: ['By blocking strong winds from glass buildings', 'By releasing moisture into the air through their leaves', 'By absorbing heat directly from tarmac roads'], a: 1 },
      { s: 'Why are some local councils reluctant to plant more trees?', c: ['They are concerned about the cost of looking after them', 'Residents complain that trees darken city streets', 'Studies show trees do not survive in European summers'], a: 0 },
      { s: 'What is the urban planners\' opinion of councils that delay tree planting?', c: ['They are being sensible with limited public budgets', 'They should plant trees only in the city centre', 'They are failing to see the long-term benefits'], a: 2 },
    ],
  },
  {
    id: 'b2_7', sev: 'B2', baslik: 'Are algorithms shrinking our curiosity?',
    metin: 'Whenever you finish a song or video online, an algorithm immediately decides what you should see next. Tech firms insist that these tools save time, and to some extent they are right. Yet media analysts who have studied viewing habits warn that personalised feeds gradually narrow our taste. Once an app notices that you enjoyed a documentary on ancient Rome, it floods your screen with similar clips, making it harder to [come across] unfamiliar topics. In my view, we are losing the joy of accidental discovery. Years ago, people would [flick through] magazines or ask friends about books they had never heard of. Unless we deliberately [step outside] our digital comfort zones, we risk [falling into] predictable routines. Algorithms are handy tools, but we should never let them [call the shots].',
    kaliplar: { 'come across': 'tesadüfen rastlamak', 'flick through': 'hızlıca göz gezdirmek', 'step outside': 'dışına çıkmak', 'falling into': '(bir alışkanlığa) kapılmak, düşmek', 'call the shots': 'kararları vermek, söz sahibi olmak' },
    sorular: [
      { s: 'What is the writer\'s overall attitude towards recommendation algorithms?', c: ['They should be banned because they waste users\' time', 'They are completely useless for finding educational videos', 'They can be useful, provided users remain in control'], a: 2 },
      { s: 'According to media analysts, what is one drawback of personalised feeds?', c: ['They limit the variety of content people encounter', 'They stop people from enjoying historical documentaries', 'They charge users more for unfamiliar topics'], a: 0 },
      { s: 'Why does the writer mention magazines and friends from years ago?', c: ['To argue that printed magazines are better written than apps', 'To illustrate how people used to discover new interests by chance', 'To prove that young people no longer talk to their friends'], a: 1 },
    ],
  },
  {
    id: 'b2_8', sev: 'B2', baslik: 'The quiet benefits of boredom',
    metin: 'Whenever a bus is delayed or a queue moves slowly, almost everyone immediately reaches for a phone. We treat boredom as an unpleasant problem that must be fixed right away. Yet neuroscientists who study the resting brain suggest that constant stimulation may [hold back] our creativity. In one British university experiment, volunteers who had first completed a dull copying task later [came up with] more original ideas than a group that had skipped it. The researchers suggested that boredom lets the mind wander, and a wandering mind can form unexpected links between memories and problems. Rather than filling every spare moment with notifications, psychologists advise us to [switch off] occasionally. Accepting brief spells of boredom can [clear your head] and help you [think outside the box] when a genuine challenge arrives.',
    kaliplar: { 'hold back': 'engellemek, frenlemek', 'came up with': '(fikir) üretti, buldu', 'switch off': 'kafayı dinlendirmek, kendini (ekranlardan) koparmak', 'clear your head': 'kafanı boşaltmak', 'think outside the box': 'alışılmışın dışında düşünmek' },
    sorular: [
      { s: 'What did the British university experiment demonstrate?', c: ['People who did a boring task generated more creative ideas', 'Volunteers who used phones finished tasks more quickly', 'Copying tasks improved participants\' long-term memory'], a: 0 },
      { s: 'According to the researchers, what happens when the mind wanders?', c: ['It forgets recent problems more easily', 'It creates surprising connections between memories and problems', 'It requires more notifications to stay active'], a: 1 },
      { s: 'What is the main purpose of this passage?', c: ['To warn readers that smartphones cause memory loss', 'To criticise public transport delays in Britain', 'To persuade readers that short periods of boredom can be valuable'], a: 2 },
    ],
  },
  {
    id: 'b2_9', sev: 'B2', baslik: 'Tourism beyond the summer rush',
    metin: 'For decades, many coastal towns in southern Turkey have depended heavily on July and August. During those months, harbour cafés are packed, yet by late October the streets fall silent. Hotel owners often admit that such a short season makes it hard to [hold on to] skilled staff, as workers leave for winter jobs elsewhere. Lately, however, local councils have begun to [branch out] into year-round tourism. Rather than promoting only beaches, they advertise autumn hiking trails, olive harvests and cycling routes that attract travellers seeking mild weather. In some towns there are signs that off-season bookings are [picking up]. If this trend continues, these towns may finally [strike a balance] between summer crowds and quiet winters, giving families income they can [rely on].',
    kaliplar: { 'hold on to': 'elinde tutmak', 'branch out': 'yeni alanlara açılmak', 'picking up': 'artıyor, canlanıyor', 'strike a balance': 'denge kurmak', 'rely on': 'güvenmek, bel bağlamak' },
    sorular: [
      { s: 'Why did hotel owners struggle to keep skilled employees?', c: ['Hotels were too crowded during July and August', 'Employees had to find work in other places during winter', 'Local councils discouraged tourism after October'], a: 1 },
      { s: 'How are coastal towns trying to attract visitors outside summer?', c: ['By lowering hotel prices on crowded beaches', 'By building larger harbour cafés for winter tourists', 'By highlighting outdoor and cultural activities in cooler months'], a: 2 },
      { s: 'What can be inferred about the writer\'s view of year-round tourism?', c: ['It could provide greater financial stability for local residents', 'It will soon make summer holidays completely unpopular', 'It has already solved every economic problem on the coast'], a: 0 },
    ],
  },
  {
    id: 'b2_10', sev: 'B2', baslik: 'Is a cashless society worth the convenience?',
    metin: 'Walk into a coffee shop in Istanbul, Stockholm, or London today, and you might notice fewer people reaching for coins or banknotes. In many big cities, physical cash appears to [fade away] as contactless cards and phone wallets become the default way to pay. Supporters of this shift argue that digital payments save time at the counter, reduce theft, and allow spending to be checked [at a glance] through banking apps. Indeed, when a busy commuter taps a phone to enter the metro, it is easy to see why cashless living is widely praised. However, such convenience can [come at a cost] that is rarely discussed in advertisements. For one thing, researchers have found that people tend to spend more when no real money leaves their hands. Whereas counting out banknotes forces you to pause, tapping a screen feels almost effortless. Yet the deeper concern is not personal budgeting but fairness and reliability. Older residents, seasonal workers, and travellers without local bank cards are easily [left behind] when businesses refuse paper money. Furthermore, whenever power cuts or network failures occur, payment terminals freeze instantly, reminding us how fragile technology becomes when stability is [taken for granted]. There is also a quieter issue: privacy. Every digital purchase is recorded and stored by banks or payment companies, creating a detailed map of where we go and what we buy. In Sweden, which moved rapidly towards a cashless economy a decade ago, lawmakers eventually introduced rules requiring major banks to keep basic cash services available. That decision offers a sensible lesson. Rather than celebrating the disappearance of cash, societies should [strike a balance] so that speed and innovation never replace freedom of choice.',
    kaliplar: { 'fade away': 'yavaş yavaş yok olmak', 'at a glance': 'bir bakışta', 'come at a cost': 'bir bedeli olmak', 'left behind': 'geride bırakılmak', 'taken for granted': 'kanıksanmak', 'strike a balance': 'denge kurmak' },
    sorular: [
      { s: 'According to the first paragraph, why do many people support cashless payments?', c: ['Because banking apps stop commuters from spending too much money.', 'Because digital payments are faster, safer against theft, and easy to monitor.', 'Because coffee shops in big cities have banned coins and banknotes.'], a: 1 },
      { s: 'What does the writer mean by saying digital purchases create "a detailed map" in the third paragraph?', c: ['Payment records can reveal a lot about a person\'s daily movements and habits.', 'Banks use payment apps to give travellers directions around a city.', 'Lawmakers in Sweden have mapped every cash machine in the country.'], a: 0 },
      { s: 'Why does the writer mention Sweden in the final paragraph?', c: ['To show that a country can replace cash completely without problems.', 'To prove that Swedish banks are against modern payment technology.', 'To show that keeping some cash services available is still important.'], a: 2 },
      { s: 'Which statement best reflects the writer\'s overall view?', c: ['Contactless payments should be discouraged because they fail during power cuts.', 'Digital payments are useful, but cash should remain an option for everyone.', 'Personal budgeting is the most serious problem caused by going cashless.'], a: 1 },
    ],
  },
  {
    id: 'b2_11', sev: 'B2', baslik: 'Does a university degree still prepare us for work?',
    metin: 'For generations, a university diploma was viewed as a reliable ticket to a stable career. Today, however, many recent graduates feel frustrated when they enter the job market and discover that employers expect skills which were barely mentioned in their lectures. In fields such as software, design, and engineering, tools evolve so rapidly that textbooks can become [out of date] before a student even finishes a four-year course. As a result, a growing number of critics argue that traditional degrees struggle to [keep up with] the modern workplace and that short, practical bootcamps offer better value. On the other hand, dismissing university education altogether misses what it actually does best. Whereas a three-month course teaches you how to use today\'s software, a strong degree trains you to analyse complex problems, question weak arguments, and learn unfamiliar subjects independently. Those mental habits do not expire when a new technology arrives; [in the long run], they are often what help professionals adapt and [stand out] as leaders. Furthermore, universities provide something online tutorials cannot easily copy: a community where ideas are challenged face to face and lasting networks are formed. Still, universities cannot ignore the complaint that theory alone is no longer enough. In several European countries, departments have redesigned their programmes so that project work, industry mentors, and paid placements are built directly into every academic year. That approach helps [bridge the gap] between classroom knowledge and daily office realities. At the same time, students themselves must [take responsibility for] their own development rather than waiting until graduation to build real projects. A degree may no longer guarantee a job by itself, yet when deep thinking is combined with practical experience, it remains a powerful foundation.',
    kaliplar: { 'out of date': 'güncelliğini yitirmiş', 'keep up with': 'ayak uydurmak', 'in the long run': 'uzun vadede', 'stand out': 'öne çıkmak', 'bridge the gap': 'aradaki boşluğu kapatmak', 'take responsibility for': 'sorumluluk üstlenmek' },
    sorular: [
      { s: 'Why do some critics prefer short, practical courses over traditional university degrees?', c: ['Because traditional degrees are too short to cover engineering and design properly.', 'Because employers no longer hire anyone who has a university diploma.', 'Because workplace tools change so fast that course materials quickly become old.'], a: 2 },
      { s: 'What does the verb "expire" mean in the second paragraph?', c: ['To become no longer useful or valid.', 'To become harder to learn online.', 'To cost more money over time.'], a: 0 },
      { s: 'What does the writer suggest about students who only attend lectures and wait until graduation to gain experience?', c: ['They are likely to find higher-paying leadership roles immediately.', 'They may struggle in the job market even if their university has strong theory courses.', 'They should drop out of university and join a three-month bootcamp instead.'], a: 1 },
      { s: 'What is the writer\'s main conclusion?', c: ['Online tutorials will soon replace both universities and short bootcamps.', 'European universities are the only places that prepare graduates well.', 'A degree is still valuable if it is combined with practical experience.'], a: 2 },
    ],
  },
  {
    id: 'c1_1', sev: 'C1', baslik: 'The promise of sponge cities',
    metin: 'For decades, urban planners treated rainwater as a nuisance to be channelled underground as swiftly as possible. Yet as extreme downpours grow increasingly frequent, concrete drainage networks are struggling to [cope with the strain]. It is precisely this vulnerability that has prompted planners from Chinese megacities to Copenhagen to embrace the "sponge city" model. Rather than fighting water, such designs [work in tandem with] natural landscapes, replacing impermeable asphalt with permeable pavements, restored wetlands and sunken parks that absorb runoff. Not only do these green corridors mitigate flash flooding, but they also help to [ward off] the worst of the summer heat by cooling surrounding neighbourhoods. Furthermore, stored rainwater can be filtered and reused during dry spells, [easing pressure on] municipal reservoirs. Critics, admittedly, [call into question] whether the hefty upfront costs of retrofitting densely built centres can be justified. Nevertheless, given the mounting expense of flood damage, postponing adaptation may ultimately prove a [false economy] that few municipalities can afford.',
    kaliplar: { 'cope with the strain': 'baskıyla başa çıkmak', 'work in tandem with': 'ile el ele / birlikte çalışmak', 'ward off': 'önlemek, savuşturmak', 'easing pressure on': 'üzerindeki baskıyı hafifletmek', 'call into question': 'sorgulamak', 'false economy': 'uzun vadede pahalıya patlayan tasarruf' },
    sorular: [
      { s: 'How does the sponge city approach differ from traditional urban water management?', c: ['It relies on larger underground concrete pipes to remove rainwater faster.', 'It absorbs and reuses rainwater through permeable surfaces and green spaces.', 'It bans construction near wetlands and coastal areas altogether.'], a: 1 },
      { s: 'Besides reducing flood risk, what additional benefits of sponge cities are mentioned?', c: ['Lower summer temperatures and reduced demand on water reservoirs.', 'Cheaper construction materials and faster road maintenance.', 'Higher property taxes and increased urban density.'], a: 0 },
      { s: 'What is the writer\'s attitude towards critics who object to the initial cost?', c: ['The writer agrees that older cities are too expensive to modify.', 'The writer dismisses their concerns as completely unfounded.', 'The writer acknowledges the cost but argues that inaction will be costlier.'], a: 2 },
    ],
  },
  {
    id: 'c1_2', sev: 'C1', baslik: 'Reading climate history in ice',
    metin: 'Deep beneath the surface of the Antarctic plateau lies an extraordinary library written not in ink, but in compressed snow. Over hundreds of millennia, as successive layers of snow have been squeezed into ice, microscopic bubbles of ancient air have become sealed inside, preserving a direct sample of past atmospheres. By drilling cylinders of ice more than three kilometres long, glaciologists can [piece together] a remarkably detailed record of Earth\'s climate stretching back roughly 800,000 years. What makes these cores invaluable is their precision: subtle shifts in oxygen isotopes reveal ancient temperatures, while volcanic ash and dust [shed light on] bygone eruptions and droughts. Seldom have scientists possessed a tool that [bridges the gap] between distant geological epochs and modern climate modelling so seamlessly. Crucially, the data [bear out] a stark conclusion. Although natural cycles have always altered global temperatures, current carbon dioxide levels [stand out] as unprecedented, both in how high they are and in how quickly they have risen.',
    kaliplar: { 'piece together': 'parçaları birleştirerek ortaya çıkarmak', 'shed light on': 'ışık tutmak, aydınlatmak', 'bridges the gap': 'aradaki boşluğu kapatır, köprü kurar', 'bear out': 'doğrulamak, desteklemek', 'stand out': 'öne çıkmak, dikkat çekmek' },
    sorular: [
      { s: 'Why does the author compare the Antarctic plateau to a library?', c: ['Because international research stations store printed climate archives there.', 'Because scientists have catalogued every volcanic eruption over 800,000 years.', 'Because it preserves sequential evidence of past climates in its ice layers.'], a: 2 },
      { s: 'What do oxygen isotopes inside the ice cores help researchers determine?', c: ['Historical temperature variations over long periods.', 'The exact dates of every ancient volcanic eruption.', 'The rate at which modern Antarctic glaciers are melting.'], a: 0 },
      { s: 'What conclusion does the ice-core evidence support regarding present-day carbon levels?', c: ['They fall within the normal range of historical natural cycles.', 'They are higher than at any point in the record and have risen unusually fast.', 'They cannot be compared reliably with prehistoric atmospheres.'], a: 1 },
    ],
  },
  {
    id: 'c1_3', sev: 'C1', baslik: 'Algorithms at the interview table',
    metin: 'In an effort to process thousands of applications swiftly, major employers increasingly delegate initial screening to automated software. Proponents contend that algorithms, unlike human recruiters, are immune to fatigue or personal prejudice, thereby ensuring a fairer selection. Yet closer scrutiny reveals a troubling paradox that employers can scarcely afford to overlook. Because machine-learning systems are trained on historical hiring records, they often [perpetuate existing biases] rather than eliminate them; if a firm previously favoured male candidates, the software may quietly penalise CVs containing words associated with women. What compounds this flaw is the notorious opacity of proprietary models, which leaves rejected applicants unable to [challenge the verdict]. Only when independent audits are mandated can companies hope to [strike a balance] between efficiency and accountability. Until genuine transparency [takes hold], outsourcing human judgement to a [black box] risks disguising old inequalities behind a veneer of mathematical objectivity.',
    kaliplar: { 'perpetuate existing biases': 'mevcut önyargıları sürdürmek', 'challenge the verdict': 'karara itiraz etmek', 'strike a balance': 'denge kurmak', 'takes hold': 'yerleşmek, kök salmak', 'black box': 'işleyişi belirsiz sistem (kara kutu)' },
    sorular: [
      { s: 'Why can recruitment algorithms reproduce gender discrimination?', c: ['Because programmers deliberately instruct them to exclude certain applicants.', 'Because they learn from past company data that may reflect prior prejudice.', 'Because they cannot read CVs written in formal language.'], a: 1 },
      { s: 'According to the text, what problem is created by the secrecy of proprietary software?', c: ['Employers pay excessive licensing fees for hiring tools.', 'Software developers struggle to update outdated code.', 'Unsuccessful candidates cannot contest how they were assessed.'], a: 2 },
      { s: 'What does the author imply about claims that automated hiring is mathematically objective?', c: ['Such claims can conceal deeply rooted unfairness rather than resolve it.', 'They are accurate provided the software processes large volumes of CVs.', 'They prove that human recruiters should no longer participate in hiring.'], a: 0 },
    ],
  },
  {
    id: 'c1_4', sev: 'C1', baslik: 'Who should keep ancient artefacts?',
    metin: 'Walk through the grand galleries of London, Paris or Berlin, and you will encounter marble friezes and bronze sculptures created centuries, sometimes millennia, ago in Anatolia, Greece or West Africa. For generations, encyclopaedic museums have [justified their stewardship] by arguing that universal collections allow global audiences to study human civilisation side by side. Increasingly, however, countries of origin are [pushing back], maintaining that objects removed under colonial rule or dubious permits ought to be returned to their homeland. Rarely does this debate [boil down to] simple legal ownership; at its heart lies a deeper question about cultural memory and dignity. While critics fear that widespread repatriation might [hollow out] major museums, recent partnerships suggest a more constructive path. Long-term loans, digital reconstructions and shared curation demonstrate that preserving heritage need not remain a [zero-sum game] between rival institutions. What ultimately matters is ensuring that these treasures remain accessible to both local communities and curious visitors worldwide.',
    kaliplar: { 'justified their stewardship': '(eserlerin) koruyuculuğunu üstlenmelerini gerekçelendirmek', 'pushing back': 'karşı çıkmak, itiraz etmek', 'boil down to': 'özünde ...-e varmak, ...-den ibaret olmak', 'hollow out': 'içini boşaltmak', 'zero-sum game': 'sıfır toplamlı oyun (bir tarafın kazancının diğerinin kaybı olması)' },
    sorular: [
      { s: 'On what grounds have major Western museums traditionally defended keeping foreign artefacts?', c: ['They argue that bringing diverse collections together lets global visitors compare civilisations.', 'They claim countries of origin lack any legal records of ownership.', 'They maintain that digital copies are superior to physical relics.'], a: 0 },
      { s: 'According to the passage, why is the repatriation debate more complex than a legal dispute?', c: ['Because international museums cannot afford the cost of shipping fragile stone.', 'Because tourists prefer visiting European capitals rather than archaeological sites.', 'Because it touches on fundamental questions of cultural memory and dignity.'], a: 2 },
      { s: 'Which statement best reflects the author\'s overall stance on the debate?', c: ['Major encyclopaedic museums should close their ancient history wings.', 'Collaborative solutions can honour local heritage without sacrificing global access.', 'Artefacts should remain permanently where they are currently displayed.'], a: 1 },
    ],
  },
  {
    id: 'c1_5', sev: 'C1', baslik: 'Measuring progress beyond GDP',
    metin: 'Since the mid-twentieth century, gross domestic product has served as the ultimate [yardstick by which] national success is judged. Whenever quarterly figures rise, governments tend to celebrate and markets often rally. Yet Simon Kuznets, the economist who helped design the metric, warned as early as the 1930s that national income was a poor way to [gauge human welfare]. A severe earthquake, for instance, can paradoxically boost GDP through emergency reconstruction, even as thousands lose their homes. Nor does the index [account for] unpaid domestic labour, worsening inequality or the steady depletion of forests and clean water. It is this [glaring blind spot] that has led countries from New Zealand to Bhutan to explore broader wellbeing frameworks. Admittedly, no single alternative has yet managed to [command the same authority] as GDP among investors. Still, unless policymakers [look beyond] sheer output, economic growth may increasingly feel detached from the everyday prosperity of ordinary citizens.',
    kaliplar: { 'yardstick by which': '... ile ölçülen ölçüt, kıstas', 'gauge human welfare': 'insan refahını ölçmek', 'account for': 'hesaba katmak, kapsamak', 'glaring blind spot': 'bariz kör nokta', 'command the same authority': 'aynı itibarı / saygınlığı görmek', 'look beyond': '...-in ötesine bakmak' },
    sorular: [
      { s: 'Why does the author mention a severe earthquake in the passage?', c: ['To show that natural disasters always trigger long-term recessions.', 'To prove that Simon Kuznets opposed government spending after disasters.', 'To illustrate how GDP can rise even when people suffer great harm.'], a: 2 },
      { s: 'Which of the following is NOT captured by GDP, according to the text?', c: ['Emergency rebuilding projects after a disaster.', 'Unpaid household work and environmental degradation.', 'Quarterly fluctuations in national production.'], a: 1 },
      { s: 'What limitation of alternative wellbeing indicators does the writer acknowledge?', c: ['They do not yet carry equal weight with financial investors.', 'They completely ignore the role of clean water and forests.', 'They are too complex for countries like New Zealand to apply.'], a: 0 },
    ],
  },
  {
    id: 'c1_6', sev: 'C1', baslik: 'When a language falls silent',
    metin: 'It is often said that every few weeks, somewhere on Earth, an elderly speaker passes away and takes an entire language with them. Some linguists estimate that as many as half of the world\'s roughly seven thousand tongues could [die out] before the century ends, squeezed by urbanisation, global media and economic pressure to adopt dominant national languages. To pragmatists, linguistic consolidation may seem a harmless convenience; fewer barriers, after all, [pave the way for] trade and mobility. Yet what vanishes alongside a minority tongue is far more than a list of words. Each language encodes a distinct worldview, preserving oral histories and intricate ecological knowledge about local plants or seasonal shifts that outsiders rarely record. Encouragingly, communities from Wales to New Zealand have shown that decline is not inevitable. Should younger generations [take pride in] their ancestral speech and schools [weave it into] daily life, endangered languages can indeed [gain a new lease of life].',
    kaliplar: { 'die out': 'yok olmak, ortadan kalkmak', 'pave the way for': '...-in önünü açmak', 'take pride in': '... ile gurur duymak', 'weave it into': '(onu) ... içine örmek, katmak', 'gain a new lease of life': 'yeniden canlanmak, taze bir soluk kazanmak' },
    sorular: [
      { s: 'Why might pragmatists view the decline of minority languages with little concern?', c: ['They believe sharing fewer languages simplifies commerce and movement.', 'They doubt that elderly speakers actually know ancient histories.', 'They think dominant languages contain better ecological vocabulary.'], a: 0 },
      { s: 'According to the author, what is lost beyond vocabulary when a minority language disappears?', c: ['Access to global media and urban employment opportunities.', 'Unique cultural perspectives and unrecorded local environmental knowledge.', 'The ability of schools to teach foreign languages effectively.'], a: 1 },
      { s: 'What can be inferred from the examples of Wales and New Zealand?', c: ['Minority languages can only survive on islands or in remote regions.', 'Government bans on global media are required to save dying tongues.', 'Active community engagement and education can reverse linguistic decline.'], a: 2 },
    ],
  },
  {
    id: 'c1_7', sev: 'C1', baslik: 'The decline of the third place',
    metin: 'Beyond home and the workplace lies what sociologists call the "third place": informal, welcoming spaces where neighbours gather without agenda or obligation. From Istanbul\'s traditional tea gardens to British public libraries, these venues have long [fostered a sense of] belonging across generations and income brackets. Yet across modern cities, such sanctuaries are quietly disappearing. Soaring commercial rents have forced independent cafés to close, while remaining venues increasingly expect patrons to [pay a premium] merely to linger. At the same time, smartphone screens and on-demand delivery have made staying indoors more tempting than ever. No sooner do residents retreat into private bubbles than social trust begins to [wear thin], leaving urbanites curiously lonely amid millions. Reversing this trend requires more than nostalgia; it demands civic investment in accessible squares, benches and community centres where people can [rub shoulders with] strangers simply for the pleasure of [passing the time].',
    kaliplar: { 'fostered a sense of': '... duygusunu beslemek, geliştirmek', 'pay a premium': 'fazladan / yüksek bir ücret ödemek', 'wear thin': 'giderek zayıflamak, aşınmak', 'rub shoulders with': '... ile bir arada bulunmak, kaynaşmak', 'passing the time': 'vakit geçirmek' },
    sorular: [
      { s: 'What characterises a "third place" as described in the text?', c: ['A paid co-working space designed for remote professionals.', 'A relaxed communal setting outside home and work where diverse people meet.', 'A digital forum where residents organise neighbourhood deliveries.'], a: 1 },
      { s: 'Which two factors are blamed for the shrinking role of third places?', c: ['Strict library rules and a decline in urban population density.', 'Longer working hours and the high price of public transport.', 'Rising property costs and the convenience of staying home with digital services.'], a: 2 },
      { s: 'What does the author suggest is needed to address urban loneliness?', c: ['Funding open, non-commercial public spaces where spontaneous encounters can happen.', 'Encouraging residents to reminisce fondly about historic tea gardens.', 'Banning smartphones inside independent cafés and public libraries.'], a: 0 },
    ],
  },
  {
    id: 'c1_8', sev: 'C1', baslik: 'The dilemma of deep-sea mining',
    metin: 'Several kilometres beneath the surface of the Pacific, potato-sized metallic nodules rest on the abyssal plain, rich in cobalt, nickel and manganese. Because these metals are indispensable for electric-vehicle batteries and wind turbines, mining consortiums argue that harvesting the seabed is the quickest way to [meet surging demand] while avoiding the deforestation linked to terrestrial mines. Marine biologists, however, [sound the alarm]. Far from being a barren wasteland, the deep ocean harbours slow-growing corals and fragile creatures that scientists have barely begun to catalogue. Were heavy machinery to [churn up] the seabed, sending vast plumes of sediment drifting across it, entire ecosystems could suffer harm lasting decades or longer. It is this tension between two worthy goals, decarbonising the global economy and safeguarding marine biodiversity, that has [divided international opinion]. Until thorough ecological baselines are established, many researchers urge nations to [err on the side of caution] and support a moratorium before commercial extraction begins.',
    kaliplar: { 'meet surging demand': 'hızla artan talebi karşılamak', 'sound the alarm': 'tehlike çanlarını çalmak, uyarmak', 'churn up': 'çalkalayıp kaldırmak, bulandırmak', 'divided international opinion': 'uluslararası kamuoyunu ikiye bölmüş', 'err on the side of caution': 'tedbirli davranmak, ihtiyatı elden bırakmamak' },
    sorular: [
      { s: 'How do mining consortiums defend extracting metallic nodules from the Pacific seabed?', c: ['They argue that deep-sea sediment plumes actually nourish slow-growing corals.', 'They maintain that terrestrial mines have already run completely out of nickel.', 'They claim seabed metals are essential for green technologies and could spare forests on land.'], a: 2 },
      { s: 'Why are marine biologists particularly concerned about commercial seabed mining?', c: ['Because it could cause long-lasting damage to poorly understood, fragile marine life.', 'Because deep-sea machinery emits more carbon than land-based vehicles.', 'Because metallic nodules are too expensive to process into batteries.'], a: 0 },
      { s: 'Why does the author describe deep-sea mining as a "dilemma"?', c: ['Because nations cannot agree on how to divide mining profits equally.', 'Because it pits clean-energy goals directly against ocean conservation.', 'Because electric vehicles require far less cobalt than previously thought.'], a: 1 },
    ],
  },
];

export const OKUMA = Object.fromEntries(OKUMALAR.map(o => [o.id, o]));
