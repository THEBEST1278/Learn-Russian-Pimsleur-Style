// Songs for the Song tab. Only words that are free to use: chants written for this app, a song and a
// counting rhyme from the 19th century, and two verses of a Psalm in the Synodal Bible of 1876. (A modern
// song needs its writer's permission; one without it can still be "words only", with sections: [],
// teaching its vocabulary while the lyrics are read at the source.)
//   sections: lines of th (Russian), en (meaning), gloss: [English, Russian] pairs in English order, so
//             the meaning lights up word by word. rom (transliteration) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
window.SONGS = [
  {
    id: 'stress',
    title: 'За́мок и замо́к',
    titleEn: 'The stress chant',
    artist: 'A stress chant · written for this app',
    source: '',
    video: '',
    about: 'Words that are spelled the same but stressed in different places, then little sentences that use them. Exaggerate it: make the stressed syllable long and loud, and let the others go small. Tap the table on the stress.',
    sections: [
      { name: 'Chant', lines: [
        { th: 'За́мок, замо́к', en: 'a castle, a lock', gloss: [['a castle', 'За́мок'], ['a lock', 'замо́к']] },
        { th: 'На за́мке замо́к', en: 'a lock on the castle', gloss: [['a lock', 'замо́к'], ['on the castle', 'На за́мке']] },
        { th: 'Му́ка, мука́', en: 'torment, flour', gloss: [['torment', 'Му́ка'], ['flour', 'мука́']] },
        { th: 'Без муки́ — му́ка!', en: 'without flour, what torment!', gloss: [['without flour', 'Без муки́'], ['torment', 'му́ка']] },
        { th: 'Я пла́чу, я плачу́', en: "I'm crying, I'm paying", gloss: [["I'm crying", 'Я пла́чу'], ["I'm paying", 'я плачу́']] },
        { th: 'Я пла́чу, когда́ плачу́', en: 'I cry when I pay', gloss: [['I cry', 'Я пла́чу'], ['when', 'когда́'], ['I pay', 'плачу́']] },
      ] },
    ],
    words: [
      { id: 'song-castle', en: 'a castle', th: 'За́мок' },
      { id: 'song-lock', en: 'a lock', th: 'Замо́к' },
      { id: 'song-flour', en: 'flour', th: 'Мука́' },
      { id: 'song-pay', en: "I'm paying", th: 'Я плачу́' },
    ],
    more: [
      { id: 'song-torment', en: 'torment', th: 'Му́ка' },
      { id: 'song-cry', en: "I'm crying", th: 'Я пла́чу' },
    ],
  },
  {
    id: 'kalinka',
    title: 'Кали́нка',
    titleEn: 'Kalinka (little snowball berry)',
    artist: 'Ivan Larionov, 1860',
    source: '',
    video: '',
    about: 'Written by Ivan Larionov in 1860 and sung so widely that most Russians think of it as a folk song. Кали́нка is the little red berry of the snowball tree, мали́нка a little raspberry; the -инка ending makes them small and dear. It starts slowly and gets faster and faster.',
    sections: [
      { name: 'Chorus', lines: [
        { th: 'Кали́нка, кали́нка, кали́нка моя́!', en: 'little snowball berry, my little snowball berry!', gloss: [['little snowball berry', 'Кали́нка'], ['little snowball berry', 'кали́нка'], ['my', 'моя́'], ['little snowball berry', 'кали́нка']] },
        { th: 'В саду́ я́года мали́нка, мали́нка моя́!', en: 'in the garden, a berry, a little raspberry, my little raspberry!', gloss: [['in the garden', 'В саду́'], ['a berry', 'я́года'], ['a little raspberry', 'мали́нка'], ['my', 'моя́'], ['little raspberry', 'мали́нка']] },
      ] },
      { name: 'Verse', lines: [
        { th: 'Ах, под сосно́ю, под зелёною', en: 'ah, under the pine, under the green one', gloss: [['ah', 'Ах'], ['under the pine', 'под сосно́ю'], ['under the green one', 'под зелёною']] },
        { th: 'Спать положи́те вы меня́', en: 'lay me down to sleep', gloss: [['lay', 'положи́те вы'], ['me', 'меня́'], ['down to sleep', 'Спать']] },
      ] },
    ],
    words: [
      { id: 'song-garden', en: 'in the garden', th: 'В саду́' },
      { id: 'song-berry', en: 'a berry', th: 'Я́года' },
      { id: 'song-raspberry', en: 'a raspberry', th: 'Мали́на' },
      { id: 'song-sleep', en: 'to sleep', th: 'Спать' },
    ],
    more: [
      { id: 'song-pine', en: 'a pine tree', th: 'Сосна́' },
      { id: 'song-green', en: 'green', th: 'Зелёный' },
    ],
  },
  {
    id: 'count',
    title: 'Раз, два, три, четы́ре, пять',
    titleEn: 'One, two, three, four, five',
    artist: 'A counting rhyme · first two lines by Fyodor Miller, 19th century; the rest written for this app',
    source: '',
    video: '',
    about: 'The counting rhyme every Russian child knows: a little hare goes out for a walk. Раз is how you say one when you count out loud. Clap on every stress, and notice where it falls: четы́ре, погуля́ть.',
    sections: [
      { name: 'Rhyme', lines: [
        { th: 'Раз, два, три, четы́ре, пять,', en: 'one, two, three, four, five,', gloss: [['one', 'Раз'], ['two', 'два'], ['three', 'три'], ['four', 'четы́ре'], ['five', 'пять']] },
        { th: 'Вы́шел за́йчик погуля́ть.', en: 'a little hare went out for a walk.', gloss: [['a little hare', 'за́йчик'], ['went out', 'Вы́шел'], ['for a walk', 'погуля́ть']] },
        { th: 'Шесть, семь, во́семь, де́вять, де́сять,', en: 'six, seven, eight, nine, ten,', gloss: [['six', 'Шесть'], ['seven', 'семь'], ['eight', 'во́семь'], ['nine', 'де́вять'], ['ten', 'де́сять']] },
        { th: 'За́йчик до́ма, хо́чет спать.', en: 'the little hare is home, he wants to sleep.', gloss: [['the little hare', 'За́йчик'], ['is home', 'до́ма'], ['he wants', 'хо́чет'], ['to sleep', 'спать']] },
      ] },
    ],
    words: [
      { id: 'song-hare', en: 'a little hare, a bunny', th: 'За́йчик' },
      { id: 'song-walk', en: 'to go for a walk', th: 'Погуля́ть' },
    ],
    more: [
      { id: 'song-went-out', en: 'he went out', th: 'Вы́шел' },
    ],
  },
  {
    id: 'psalm',
    title: 'Госпо́дь — Па́стырь мой',
    titleEn: 'The Lord is my shepherd (Psalm 23:1–2)',
    artist: 'Psalm 23:1–2 (22:1–2 in the Synodal numbering) · the Synodal translation, 1876 · modern spelling',
    source: '',
    video: '',
    about: 'The first two verses of Psalm 23 in the Synodal Bible, the Russian Bible of the last 150 years. Its language is old and solemn, like the King James Bible in English: па́стырь is an old word for shepherd, and па́жити are pastures. Russian Bibles number this Psalm 22.',
    sections: [
      { name: 'Verse 1', lines: [
        { th: 'Госпо́дь — Па́стырь мой;', en: 'the Lord is my shepherd;', gloss: [['the Lord', 'Госпо́дь'], ['my', 'мой'], ['shepherd', 'Па́стырь']] },
        { th: 'я ни в чём не бу́ду нужда́ться:', en: 'I shall not want for anything:', gloss: [['I', 'я'], ['shall not', 'не бу́ду'], ['want', 'нужда́ться'], ['for anything', 'ни в чём']] },
      ] },
      { name: 'Verse 2', lines: [
        { th: 'Он поко́ит меня́ на зла́чных па́житях', en: 'he gives me rest in green pastures', gloss: [['he', 'Он'], ['gives rest', 'поко́ит'], ['me', 'меня́'], ['in green', 'на зла́чных'], ['pastures', 'па́житях']] },
        { th: 'и во́дит меня́ к во́дам ти́хим.', en: 'and leads me to still waters.', gloss: [['and', 'и'], ['leads', 'во́дит'], ['me', 'меня́'], ['to', 'к'], ['still', 'ти́хим'], ['waters', 'во́дам']] },
      ] },
    ],
    words: [
      { id: 'song-lord', en: 'the Lord', th: 'Госпо́дь' },
      { id: 'song-shepherd', en: 'a shepherd (old word)', th: 'Па́стырь' },
      { id: 'song-quiet', en: 'quiet, still', th: 'Ти́хий' },
    ],
    more: [
      { id: 'song-waters', en: 'waters', th: 'Во́ды' },
      { id: 'song-leads', en: 'he leads', th: 'Он во́дит' },
    ],
  },
];

// The transliteration comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
