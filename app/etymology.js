// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Russian builds words from a root with pieces before and after it: ход, going, gives вы́ход, an exit
// (going out), вход, an entrance (going in), and пешехо́д, a pedestrian (a foot-goer). Once you know the
// root, many long words come apart.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Russian, transliteration, meaning of the piece on its own]
//          (transliteration: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters with their stress marks.
// The stories are the ones Russian teachers tell; for some, scholars know an older, more complicated
// history. Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  'здра́вствуйте': { en: 'hello (polite)', parts: [['здра́вствовать', null, 'to be healthy'], ['-те', null, '(polite, to you)']], note: 'Literally: be healthy! The same root as здоро́вье, health, and здо́рово, great.' },
  'спаси́бо': { en: 'thank you', parts: [['спаси́', null, 'save!'], ['Бог', null, 'God']], note: 'From спаси́ Бог, God save you: the г at the end wore away over the centuries.' },
  'пожа́луйста': { en: 'please; you are welcome', parts: [['пожа́луй', null, 'be so kind, grant'], ['-ста', null, '(an old polite ending)']], note: 'The -ста is what is left of an old polite word, су́дарь, sir.' },
  'свида́ния': { en: 'a meeting, a seeing (again)', parts: [['с-', null, 'together'], ['вид', null, 'seeing'], ['-а́ние', null, '(makes a noun)']], note: 'До свида́ния: until the seeing (again), like au revoir. вид is also in ви́деть, to see, and уви́димся, see you.' },
  'приве́т': { en: 'hi', parts: [['при-', null, 'towards'], ['вет', null, 'a word, a message (old)']], note: 'A greeting sent to someone. Переда́йте приве́т: say hello (from me).' },
  'вы́ход': { en: 'an exit', parts: [['вы-', null, 'out'], ['ход', null, 'going']], note: 'The going out. вход, an entrance, is the going in. Look for both on every station sign.' },
  'вокза́л': { en: 'a railway station', parts: [['Во́ксхолл', 'Vóksholl', 'Vauxhall, a pleasure garden in London']], note: 'In 1838 the first Russian railway ran to a music hall at Pavlovsk named after Vauxhall Gardens in London; the name stuck to the station, then to every station.' },
  'воскресе́нье': { en: 'Sunday', parts: [['воскресе́ние', null, 'resurrection']], note: 'The day Christ rose. Христо́с воскре́с: Christ is risen.' },
  'понеде́льник': { en: 'Monday', parts: [['по', null, 'after'], ['неде́ля', null, 'a week (once: Sunday, the day of not-doing)']], note: 'The day after Sunday. неде́ля was once Sunday, from не де́лать, not to work; later it came to mean the whole week.' },
  'вто́рник': { en: 'Tuesday', parts: [['второ́й', null, 'second']], note: 'The second day.' },
  'среда́': { en: 'Wednesday', parts: [['среда́', null, 'the middle']], note: 'The middle of the week. The same root as сре́дний, middle, and среди́, among.' },
  'четве́рг': { en: 'Thursday', parts: [['четвёртый', null, 'fourth']], note: 'The fourth day.' },
  'пя́тница': { en: 'Friday', parts: [['пять', null, 'five']], note: 'The fifth day.' },
  'суббо́та': { en: 'Saturday', parts: [['суббо́та', null, 'the Sabbath']], note: 'From the Hebrew shabbat, through Greek.' },
  'за́втрак': { en: 'breakfast', parts: [['за́втра', null, 'tomorrow (once: in the morning)']], note: 'за́втра once meant the morning: за у́тра, by morning. Breakfast is the morning meal.' },
  'за́втра': { en: 'tomorrow', parts: [['за', null, 'after, by'], ['у́тро', null, 'the morning']], note: 'By the morning: when the next morning comes.' },
  'сего́дня': { en: 'today', parts: [['сего́', null, 'of this (old)'], ['дня', null, 'of the day']], note: 'Of this day. The г is said v, as in every -ого.' },
  'вчера́': { en: 'yesterday', parts: [['в-', null, 'in'], ['ве́чер', null, 'the evening']], note: 'Once: in the evening, the evening before.' },
  'апте́ка': { en: 'a pharmacy', parts: [['апте́ка', null, 'from Greek apothḗkē, a storeroom']] },
  'больни́ца': { en: 'a hospital', parts: [['боль', null, 'pain'], ['-ни́ца', null, 'a place']], note: 'A place for the ill. боле́ть, to be ill; боли́т, it hurts.' },
  'лека́рство': { en: 'medicine', parts: [['ле́карь', null, 'a healer (old)'], ['-ство', null, '(makes a noun)']] },
  'врач': { en: 'a doctor', parts: [['врать', null, 'to talk (once); today: to lie']], note: 'Once a doctor was one who spoke spells. Today врать means to lie: Russians enjoy the joke.' },
  'пра́здник': { en: 'a holiday, a feast', parts: [['пра́здный', null, 'idle, empty']], note: 'An empty day, without work.' },
  'споко́йной': { en: 'calm, peaceful (as in good night)', parts: [['с-', null, 'with'], ['поко́й', null, 'rest, peace']], note: 'Споко́йной но́чи: (I wish you) a peaceful night.' },
  'самолёт': { en: 'an aeroplane', parts: [['сам', null, 'self'], ['лёт', null, 'flying']], note: 'A self-flyer, like a flying carpet in fairy tales: ковёр-самолёт.' },
  'парохо́д': { en: 'a steamship', parts: [['пар', null, 'steam'], ['ход', null, 'going']], note: 'Steam-goer.' },
  'метро́': { en: 'the metro', parts: [['метрополите́н', null, 'the metropolitan (railway), from French']] },
  'магази́н': { en: 'a shop', parts: [['магази́н', null, 'from French magasin, a storehouse']], note: 'From French. In English the same word became a magazine: a store of things.' },
  'неде́ля': { en: 'a week', parts: [['не', null, 'not'], ['де́лать', null, 'to do, to work']], note: 'Once the day of not-working, Sunday; then the week.' },
  'Росси́и': { en: 'Russia (in Russia)', parts: [['Росси́я', null, 'Russia, from Greek Rhōsía'], ['Русь', null, 'Rus, the old name']], note: 'ру́сский, Russian, comes from Русь too.' },
  'Москва́': { en: 'Moscow', parts: [['Москва́', null, 'the Moscow river']], note: 'The city is named after its river; where the river name comes from, no one is sure.' },
  'сто́лик': { en: 'a little table', parts: [['стол', null, 'a table'], ['-ик', null, 'small']], note: 'стол, a table; сто́лик, a little table (in a café). столи́ца, a capital, is where the throne, the main table, stood.' },
  'ба́бушка': { en: 'a grandmother', parts: [['ба́ба', null, 'a woman (old)'], ['-у́шка', null, 'dear, little']], note: 'Dear little old woman. Де́душка, grandfather, is dear little дед.' },
  'де́душка': { en: 'a grandfather', parts: [['дед', null, 'grandfather, old man'], ['-у́шка', null, 'dear, little']] },
  'хорошо́': { en: 'good, well', parts: [['хоро́ший', null, 'good']], note: 'Many adverbs end in -о: хорошо́, well; пло́хо, badly; бы́стро, quickly (where the café bistro may come from).' },
  'вку́сно': { en: 'tasty', parts: [['вкус', null, 'taste'], ['-но', null, '(how it is)']] },
  'би́блия': { en: 'the Bible', parts: [['би́блия', null, 'from Greek biblía: the books']] },
  'Христо́с': { en: 'Christ', parts: [['Христо́с', null, 'from Greek Christós: the anointed one']] },
};

// Families of words that share a root: once you know it, you can guess the word.
window.ROOTS = [
  { root: 'ход', en: 'going (on foot)', note: 'Pieces at the front say which way: вы-, out; в-, in; при-, arriving; у-, away.', words: [['вы́ход', null, 'an exit'], ['вход', null, 'an entrance'], ['ходи́ть', null, 'to walk, to go'], ['пешехо́д', null, 'a pedestrian']] },
  { root: 'вод', en: 'water; leading', words: [['вода́', null, 'water'], ['водопа́д', null, 'a waterfall: water-fall'], ['во́дка', null, 'vodka: little water']] },
  { root: 'го́вор', en: 'speaking', words: [['говори́ть', null, 'to speak'], ['разгово́р', null, 'a conversation'], ['догово́р', null, 'an agreement'], ['договори́лись', null, 'agreed!']] },
  { root: 'пис', en: 'writing', words: [['писа́ть', null, 'to write'], ['напиши́те', null, 'write!'], ['письмо́', null, 'a letter'], ['писа́тель', null, 'a writer']] },
  { root: 'вид', en: 'seeing', words: [['ви́деть', null, 'to see'], ['свида́ние', null, 'a meeting, a date'], ['уви́димся', null, 'see you'], ['телеви́зор', null, 'a television']] },
  { root: 'рабо́т', en: 'work', words: [['рабо́та', null, 'work, a job'], ['рабо́тать', null, 'to work'], ['безрабо́тный', null, 'unemployed: without work']] },
  { root: 'люб', en: 'love', words: [['люби́ть', null, 'to love, to like'], ['любо́вь', null, 'love'], ['люби́мый', null, 'favourite, beloved']] },
  { root: 'нед', en: 'a week', note: 'From не де́лать, not to work.', words: [['неде́ля', null, 'a week'], ['понеде́льник', null, 'Monday: after Sunday']] },
  { root: 'здрав', en: 'health', words: [['здра́вствуйте', null, 'hello: be healthy'], ['здоро́вье', null, 'health'], ['здо́рово', null, 'great!']] },
];

// The transliteration comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
