// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Russian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["откры́то", null, "Open"],
    ["сего́дня закры́то", null, "Closed today"],
    ["вы́ход", null, "Exit"],
    ["туале́т", null, "Toilet"],
    ["апте́ка", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Anna introduces herself", kind: "An introduction", lines: [
    ["здра́вствуйте! меня́ зову́т А́нна.", null, "Hello! My name is Anna."],
    ["я живу́ в Москве́.", null, "I live in Moscow."],
    ["мне три́дцать лет, и я учи́тельница.", null, "I'm thirty, and I'm a teacher."],
    ["я за́мужем, и у меня́ дво́е дете́й.", null, "I'm married and I have two children."],
    ["я люблю́ му́зыку.", null, "I like music."],
  ], questions: [
    ["How old is Anna?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["приве́т! извини́, я опозда́л.", null, "Hi! Sorry, I'm late."],
    ["идёт си́льный дождь.", null, "It's raining a lot."],
    ["я в авто́бусе.", null, "I'm on the bus."],
    ["че́рез де́сять мину́т я бу́ду в кафе́.", null, "I'll be at the café in ten minutes."],
    ["я о́чень го́лоден! до встре́чи!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["сходи́ на ры́нок, пожа́луйста.", null, "Please go to the market."],
    ["нам нужны́ хлеб, молоко́ и я́йца.", null, "We need bread, milk and eggs."],
    ["и килогра́мм помидо́ров.", null, "And a kilo of tomatoes."],
    ["не покупа́й ры́бу: э́то сли́шком до́рого.", null, "Don't buy fish: it's too expensive."],
    ["спаси́бо! уви́димся ве́чером.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Kazan", kind: "A message", lines: [
    ["приве́т! я сейча́с в Каза́ни.", null, "Hi! I'm in Kazan now."],
    ["я здесь впервы́е, и здесь о́чень краси́во.", null, "This is my first time here, and it's very beautiful."],
    ["вчера́ я ходи́ла в музе́й.", null, "Yesterday I went to the museum."],
    ["еда́ о́чень вку́сная, и э́то дёшево.", null, "The food is very good, and it's cheap."],
    ["за́втра бу́дет дождь, поэ́тому я бу́ду в гости́нице.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["я скуча́ю по тебе́!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["здра́вствуй, {>дорого́й|дорога́я}! как ты сего́дня?", null, "Hello, my dear! How are you today?"],
    ["ма́ма говори́т, что у тебя́ температу́ра.", null, "Your mum says you have a fever."],
    ["пей чай и мно́го спи.", null, "Drink tea and sleep a lot."],
    ["не ходи́ за́втра на рабо́ту.", null, "Don't go to work tomorrow."],
    ["я молю́сь за тебя́.", null, "I'm praying for you."],
    ["выздора́вливай! храни́ тебя́ Бог!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["одна́жды О́льга пошла́ на ры́нок.", null, "One day Olga went to the market."],
    ["вдруг она́ сказа́ла: \"где мой кошелёк?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["она́ о́чень волнова́лась.", null, "She was very worried."],
    ["мужчи́на сказа́л: \"э́то ваш кошелёк?\"", null, "A man said: “Is this your wallet?”"],
    ["\"да! спаси́бо!\" сказа́ла О́льга.", null, "“Yes! Thank you!” said Olga."],
    ["в конце́ она́ была́ сча́стлива. \"сла́ва Бо́гу!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Olga go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
