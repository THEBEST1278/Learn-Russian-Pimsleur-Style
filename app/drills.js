// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Russian, transliteration, meaning]   (transliteration: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['До́брый ве́чер! Как дела́?', 'Good evening! How are you?'], ['Спаси́бо, хорошо́.', 'Fine, thanks.'], ['Приве́т! Пока́!', 'Hi! Bye!'], ['Споко́йной но́чи, ма́ма.', 'Good night, mum.']),
  S('getting-by', ['Я не говорю́ по-англи́йски.', "I don't speak English."], ['Вы понима́ете?', 'Do you understand?'], ['Повтори́те ме́дленнее.', 'Repeat it more slowly.'], ['Я не зна́ю, что э́то.', "I don't know what this is."]),
  S('numbers', ['Мне два́дцать лет.', "I'm twenty."], ['Три и четы́ре — семь.', 'Three and four is seven.'], ['Сто оди́н.', 'A hundred and one.'], ['Ско́лько? Пять?', 'How many? Five?']),
  S('money', ['Э́то сто́ит сто рубле́й.', 'It costs a hundred roubles.'], ['Э́то о́чень дёшево!', "That's very cheap!"], ['Мо́жно нали́чными?', 'Can I pay cash?'], ['Паке́т не ну́жен.', "I don't need a bag."]),
  S('want-have-can', ['Я не хочу́ есть.', "I'm not hungry."], ['У вас есть чай?', 'Do you have tea?'], ['Мне нужна́ вода́.', 'I need water.'], ['Мо́жно здесь?', 'May I (do it) here?']),
  S('question-words', ['Куда́ вы е́дете?', 'Where are you going (by transport)?'], ['Кто там?', "Who's there?"], ['Почему́ вы здесь?', 'Why are you here?'], ['Отку́да э́то?', 'Where is this from?']),
  S('cafe', ['Два ко́фе, пожа́луйста.', 'Two coffees, please.'], ['Чай с молоко́м.', 'Tea with milk.'], ['Ко́фе с собо́й.', 'A coffee to take away.'], ['Вода́ с га́зом.', 'Sparkling water.']),
  S('food', ['Я люблю́ ры́бу.', 'I love fish.'], ['Я не ем ку́рицу.', "I don't eat chicken."], ['Э́тот суп о́чень вку́сный!', 'This soup is very tasty!'], ['Хлеб, пожа́луйста.', 'Bread, please.']),
  S('market', ['Есть друго́й разме́р?', 'Is there another size?'], ['Мо́жно посмотре́ть э́то?', 'May I look at this?'], ['Где здесь ры́нок?', 'Where is the market here?'], ['Я возьму́ два.', "I'll take two."]),
  S('directions', ['Банк напра́во.', 'The bank is on the right.'], ['Иди́те нале́во, пото́м пря́мо.', 'Go left, then straight on.'], ['Э́то о́чень далеко́.', "It's very far."], ['Метро́ ря́дом.', 'The metro is close by.']),
  S('transport', ['Я е́ду на авто́бусе.', "I'm going by bus."], ['Два биле́та, пожа́луйста.', 'Two tickets, please.'], ['Где остано́вка?', 'Where is the stop?'], ['Мне ну́жно такси́.', 'I need a taxi.']),
  S('airport', ['Я из Росси́и.', "I'm from Russia."], ['На одну́ неде́лю.', 'For one week.'], ['Где вы́ход?', 'Where is the exit?'], ['Э́то мой бага́ж.', 'This is my luggage.']),
  S('hotel', ['У меня́ нет ключа́.', "I don't have a key."], ['За́втрак в во́семь.', 'Breakfast is at eight.'], ['Но́мер на две но́чи.', 'A room for two nights.'], ['Вай-фа́й не рабо́тает.', "The wifi doesn't work."]),
  S('about-you', ['Я живу́ в Петербу́рге.', 'I live in Petersburg.'], ['Вы студе́нт?', 'Are you a student?'], ['Мне со́рок лет.', "I'm forty."], ['Я учу́ англи́йский.', "I'm learning English."]),
  S('family', ['У меня́ есть сестра́.', 'I have a sister.'], ['Мой па́па врач.', 'My dad is a doctor.'], ['Э́то ваш сын?', 'Is this your son?'], ['У меня́ нет дете́й.', "I don't have children."]),
  S('free-time', ['Я люблю́ му́зыку.', 'I love music.'], ['Вы лю́бите спорт?', 'Do you like sport?'], ['Дава́йте пойдём в парк.', "Let's go to the park."], ['В суббо́ту я {за́нят|занята́}.', "I'm busy on Saturday."]),
  S('days', ['За́втра воскресе́нье.', 'Tomorrow is Sunday.'], ['Я рабо́таю ка́ждый день.', 'I work every day.'], ['Вчера́ была́ среда́.', 'Yesterday was Wednesday.'], ['В пя́тницу я до́ма.', "On Friday I'm at home."]),
  S('telling-time', ['Сейча́с пять часо́в.', "It's five o'clock now."], ['Дава́йте в де́вять.', "Let's say nine."], ['Че́рез де́сять мину́т.', 'In ten minutes.'], ['Магази́н откры́т до восьми́.', 'The shop is open until eight.']),
  S('weather', ['Сего́дня о́чень хо́лодно.', "It's very cold today."], ['За́втра бу́дет снег.', 'Tomorrow there will be snow.'], ['Я люблю́ о́сень.', 'I love autumn.'], ['Ле́том жа́рко.', "It's hot in the summer."]),
  S('feelings', ['Мне о́чень ску́чно.', "I'm very bored."], ['Вы уста́ли?', 'Are you tired?'], ['Я о́чень {рад|ра́да}.', "I'm very glad."], ['Не волну́йтесь, всё хорошо́.', "Don't worry, everything's fine."]),
  S('health', ['У меня́ боли́т рука́.', 'My arm hurts.'], ['Где апте́ка?', 'Where is the pharmacy?'], ['Мне ну́жно лека́рство.', 'I need medicine.'], ['У вас температу́ра?', 'Do you have a temperature?']),
  S('phone', ['Позвони́те мне за́втра.', 'Call me tomorrow.'], ['Како́й у вас телефо́н?', 'What is your phone number?'], ['Я вам напишу́.', "I'll write to you."], ['Вас хорошо́ слы́шно.', 'I can hear you well.']),
  S('city', ['Где музе́й?', 'Where is the museum?'], ['Э́то о́чень краси́вая у́лица.', "It's a very beautiful street."], ['Це́рковь в це́нтре го́рода.', 'The church is in the city centre.'], ['В па́рке мно́го люде́й.', 'There are lots of people in the park.']),
  S('faith', ['Бог лю́бит нас.', 'God loves us.'], ['Я чита́ю Би́блию.', 'I read the Bible.'], ['Мы мо́лимся ка́ждый день.', 'We pray every day.'], ['Мир вам и ва́шей семье́.', 'Peace to you and your family.']),
  S('reactions', ['Коне́чно, мо́жно!', 'Of course you may!'], ['Э́то пра́вда?', 'Is that true?'], ['Как здо́рово!', 'How great!'], ['Поня́тно, спаси́бо.', 'I see, thanks.']),
  S('home', ['Сади́тесь, хоти́те ко́фе?', 'Sit down, would you like coffee?'], ['Где ку́хня?', 'Where is the kitchen?'], ['Нам пора́.', "It's time for us to go."], ['Э́то для вас.', 'This is for you.']),
  S('problems', ['Я {потеря́л|потеря́ла} телефо́н.', "I've lost my phone."], ['Позвони́те в поли́цию!', 'Call the police!'], ['Телефо́н не рабо́тает.', "The phone doesn't work."], ['Всё хорошо́?', 'Is everything fine?']),
  S('opinions', ['Э́то о́чень ва́жно.', "It's very important."], ['Я ду́маю, э́то тру́дно.', 'I think it is difficult.'], ['Вы согла́сны?', 'Do you agree?'], ['Мне не нра́вится э́тот го́род.', "I don't like this city."]),
  S('work', ['Я рабо́таю в о́фисе.', 'I work in an office.'], ['Мой нача́льник о́чень хоро́ший.', 'My boss is very good.'], ['За́втра у меня́ совеща́ние.', 'Tomorrow I have a meeting.'], ['Я в о́тпуске.', "I'm on holiday."]),
  S('describing', ['Э́то но́вый дом.', "It's a new house."], ['Го́род о́чень ста́рый.', 'The city is very old.'], ['Здесь сли́шком гро́мко.', "It's too loud here."], ['Ма́ленький, но краси́вый.', 'Small, but beautiful.']),
  S('past', ['Вчера́ я {чита́л|чита́ла} кни́гу.', 'Yesterday I read a book.'], ['Мы бы́ли в па́рке.', 'We were in the park.'], ['Бы́ло о́чень хо́лодно.', 'It was very cold.'], ['Что вы купи́ли?', 'What did you buy?']),
  S('future', ['За́втра я бу́ду до́ма.', "Tomorrow I'll be at home."], ['Мы пое́дем в Сиби́рь.', "We'll go to Siberia."], ['Я бу́ду учи́ть ру́сский.', "I'll be learning Russian."], ['Что бу́дет за́втра?', 'What will happen tomorrow?']),
  S('doing-now', ['Я сейча́с иду́ в магази́н.', "I'm going to the shop now."], ['Ма́ма гото́вит обе́д.', "Mum's cooking lunch."], ['Что он де́лает?', 'What is he doing?'], ['Мы ждём авто́бус.', "We're waiting for the bus."]),
  S('comparing', ['Чай доро́же, чем вода́.', 'Tea is more expensive than water.'], ['Сего́дня лу́чше, чем вчера́.', 'Today is better than yesterday.'], ['Э́то са́мый большо́й го́род.', "It's the biggest city."], ['Мне ну́жно ме́ньше.', 'I need less.']),
  S('connectors', ['Чай и́ли ко́фе?', 'Tea or coffee?'], ['Я до́ма, потому́ что идёт дождь.', "I'm at home because it's raining."], ['Е́сли мо́жно, за́втра.', 'Tomorrow, if possible.'], ['Он то́же здесь.', "He's here too."]),
  S('story', ['Одна́жды я {е́здил|е́здила} в Москву́.', 'Once I went to Moscow.'], ['Пото́м мы пошли́ в кино́.', 'Then we went to the cinema.'], ['Вдруг пошёл дождь.', 'Suddenly it started to rain.'], ['Э́то бы́ло о́чень давно́.', 'That was a very long time ago.']),
];

// The transliteration comes from app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
