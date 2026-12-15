// Stress and tricky sounds of Russian, for the Stress page (Letters › Stress), Listen › Hear the stress
// and Listen › Tricky sounds.
//
// Every Russian word of two syllables or more has one stressed syllable, said louder, longer and
// clearer than the rest. Where it falls has no rule you can rely on, and it changes the word: за́мок is
// a castle, замо́к a lock. It also changes the vowels: only the stressed vowel keeps its full sound, and
// an unstressed о is said like a (молоко́ is ma-la-KÓ), an unstressed е or я like i (сестра́ is
// si-STRÁ). That is why the course marks the stress on every word (за́мок), as Russian textbooks do;
// Russians themselves write without the marks.
//
//   check(word)        the stress of a word: its syllables, which one is stressed, and how it is said
//   CHART              words of two, three and four syllables, by stressed syllable
//   CONTRASTS          words that differ only in stress, for the Stress page and the ear drill
//   CHANGES            sounds that are not said the way they are spelled, with examples
//   SOUNDS, KINDS      pairs of words one sound apart, for Listen › Tricky sounds
//
// The stress marks come from tools/stress.py (the RUAccent dictionary and model) and were checked by
// hand. Have a native speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  // The patterns are the stressed syllable, counted from the start. The ear drill asks which syllable
  // of the word it is (BY_SYLLABLE): the word is shown without its mark, one button per syllable.
  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth' };
  const LABEL = { 1: 'Stress on the 1st', 2: 'Stress on the 2nd', 3: 'Stress on the 3rd', 4: 'Stress on the 4th' };
  const SHORT = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th' };
  const TONE_NAMES = { 1: 'first-syllable', 2: 'second-syllable', 3: 'third-syllable', 4: 'fourth-syllable' };
  const TONE_HOW = { 1: 'the first syllable is the strong one', 2: 'the second syllable is the strong one', 3: 'the third syllable is the strong one', 4: 'the fourth syllable is the strong one' };
  // A little drawing for each: a line with a peak at the stressed syllable.
  const peak = x => `M2 13 L${x - 3} 13 L${x} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(5), 2: peak(10), 3: peak(15), 4: peak(19) };

  // How a syllable sounds: an unstressed о is said a, an unstressed е or я (not at the end) like i.
  function said(syls, word) {
    const bare = word.replace(/́/g, '').toLowerCase();
    return syls.map((s, k) => {
      let t = s.text;
      if (s.stressed) return t.toUpperCase();
      t = t.replace(/o/g, 'a');
      if (k < syls.length - 1) t = t.replace(/ya$/, 'yi').replace(/e$/, 'i').replace(/ye$/, 'yi');
      return t;
    }).join('-');
  }

  // The stress of a word. Null for anything that is not one word.
  function check(word, rom) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || /[^а-яёА-ЯЁ́]/.test(w)) return null;
    const parts = LANG.syllables(w);
    const n = parts.length;
    let k = parts.findIndex(s => s.stressed);
    if (n > 1 && k < 0) return null; // a long word without its mark: unknown
    if (k < 0) k = 0;
    const syls = parts.map((s, i) => ({ ch: s.ch, text: s.text, tone: i === k ? 'hi' : 'lo', stressed: i === k, drop: false }));
    const tone = String(k + 1);
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    // words said differently from their spelling (его́: yevó) are given as said, not syllable by syllable
    const whole = LANG.word(w).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    a.sound = whole === syls.map(s => s.text).join('').toLowerCase() ? said(syls, w) : LANG.word(w);
    a.why = n < 2
      ? `One syllable: nothing to choose, it is the stressed one.`
      : `${n} syllables (${parts.map(s => s.ch).join('·')}): the stress is on the ${ORD[k + 1]}, ${parts[k].ch}. Said roughly ${a.sound}: only the stressed vowel keeps its full sound.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 syllables', '3 syllables', '4 syllables'],
    cols: [
      { key: '1', label: '1st', sub: 'stress first' },
      { key: '2', label: '2nd', sub: 'stress second' },
      { key: '3', label: '3rd', sub: 'stress third' },
      { key: '4', label: '4th', sub: 'stress fourth' },
    ],
    rows: {
      '2 syllables': { 1: [W('ма́ма', null, 'mum')], 2: [W('вода́', null, 'water')], 3: [], 4: [] },
      '3 syllables': { 1: [W('я́блоко', null, 'an apple')], 2: [W('соба́ка', null, 'a dog')], 3: [W('молоко́', null, 'milk')], 4: [] },
      '4 syllables': { 1: [W('ра́достная', null, 'joyful')], 2: [W('пожа́луйста', null, 'please')], 3: [W('балала́йка', null, 'a balalaika')], 4: [W('сковорода́', null, 'a frying pan')] },
    },
  };

  // Words that differ only in stress. The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'zamok', title: 'за́мок or замо́к', note: 'A castle has the stress first: ZÁ-mak. A lock has it last: za-MÓK.', words: [W('за́мок', null, 'a castle'), W('замо́к', null, 'a lock')] },
    { key: 'muka', title: 'му́ка or мука́', note: 'Torment is MÚ-ka; flour is mu-KÁ.', words: [W('му́ка', null, 'torment, suffering'), W('мука́', null, 'flour')] },
    { key: 'plachu', title: 'пла́чу or плачу́', note: 'I cry: PLÁ-chu. I pay: pla-CHÚ.', words: [W('пла́чу', null, 'I cry'), W('плачу́', null, 'I pay')] },
    { key: 'stoit', title: 'сто́ит or стои́т', note: 'It costs: STÓ-it (Ско́лько сто́ит?). It stands: sta-ÍT.', words: [W('сто́ит', null, 'it costs'), W('стои́т', null, 'it stands')] },
    { key: 'organ', title: 'о́рган or орга́н', note: 'An organ of the body: ÓR-gan. The musical instrument: ar-GÁN.', words: [W('о́рган', null, 'an organ (of the body)'), W('орга́н', null, 'an organ (the instrument)')] },
    { key: 'atlas', title: 'а́тлас or атла́с', note: 'A book of maps: ÁT-las. Satin, the cloth: at-LÁS.', words: [W('а́тлас', null, 'an atlas'), W('атла́с', null, 'satin')] },
    { key: 'ruki', title: 'ру́ки or руки́', note: 'Hands: RÚ-ki. Of the hand: ru-KÍ. The stress moves when the ending changes.', words: [W('ру́ки', null, 'hands'), W('руки́', null, 'of the hand')] },
    { key: 'polki', title: 'по́лки or полки́', note: 'Shelves: PÓL-ki. Regiments: pal-KÍ.', words: [W('по́лки', null, 'shelves'), W('полки́', null, 'regiments')] },
    { key: 'belki', title: 'бе́лки or белки́', note: 'Squirrels: BÉL-ki. Proteins (and egg whites): bil-KÍ.', words: [W('бе́лки', null, 'squirrels'), W('белки́', null, 'proteins; egg whites')] },
    { key: 'khlopok', title: 'хло́пок or хлопо́к', note: 'Cotton: KHLÓ-pak. A clap: khla-PÓK.', words: [W('хло́пок', null, 'cotton'), W('хлопо́к', null, 'a clap, a bang')] },
    { key: 'kruzhki', title: 'кру́жки or кружки́', note: 'Mugs: KRÚZH-ki. Clubs (an after-school club, a circle): kruzh-KÍ.', words: [W('кру́жки', null, 'mugs'), W('кружки́', null, 'clubs, circles')] },
    { key: 'vina', title: 'ви́на or вина́', note: 'Wines: VÍ-na. Guilt: vi-NÁ.', words: [W('ви́на', null, 'wines'), W('вина́', null, 'guilt, fault')] },
  ];

  // Sounds that are not said the way they are spelled. Shown on the Stress page, one card each.
  const CHANGES = [
    { key: 'akanye', title: 'Unstressed о is said a', note: 'Only a stressed о sounds o. Anywhere else it is said a, or a quick uh further from the stress: молоко́ is ma-la-KÓ, хорошо́ kha-ra-SHÓ. This is the single biggest thing to copy.',
      words: [W('молоко́', null, 'milk'), W('хорошо́', null, 'good, well'), W('вода́', null, 'water'), W('Москва́', null, 'Moscow')] },
    { key: 'ikanye', title: 'Unstressed е and я are said i', note: 'Before the stress, е and я lose their full sound and are said like a short i: сестра́ is si-STRÁ, язы́к yi-ZÝK, телефо́н ti-li-FÓN.',
      words: [W('сестра́', null, 'a sister'), W('язы́к', null, 'a language; a tongue'), W('телефо́н', null, 'a telephone'), W('пе́ред', null, 'in front of')] },
    { key: 'yo', title: 'ё is always stressed', note: 'ё (yo) carries the stress wherever it is, so words with ё need no mark. Russians often print it as е, but say it yo all the same.',
      words: [W('всё', null, 'everything; all'), W('ещё', null, 'more; still'), W('ёлка', null, 'a fir tree; a Christmas tree'), W('тётя', null, 'an aunt')] },
    { key: 'devoice', title: 'б д г в з ж at the end: p t k f s sh', note: 'At the end of a word, a voiced consonant is said without voice: хлеб is khlep, друг druk, гара́ж ga-RÁSH. The transliteration keeps the spelling, so listen for it.',
      words: [W('хлеб', null, 'bread'), W('друг', null, 'a friend'), W('год', null, 'a year'), W('гара́ж', null, 'a garage')] },
    { key: 'assim', title: 'Consonants that take on the next one', note: 'Two consonants together are both voiced or both voiceless, like the second one: вокза́л is vag-ZÁL, всё fsyo, сде́лать ZDE-lat, футбо́л fud-BÓL.',
      words: [W('вокза́л', null, 'a railway station'), W('всё', null, 'everything'), W('сде́лать', null, 'to do, to make'), W('футбо́л', null, 'football')] },
    { key: 'silent', title: 'Letters that are not said', note: 'In a few clusters a letter drops out: здра́вствуйте is ZDRÁST-vuy-te (the first в is silent), со́лнце SÓN-tse, пра́здник PRÁZ-nik.',
      words: [W('здра́вствуйте', null, 'hello'), W('со́лнце', null, 'the sun'), W('пра́здник', null, 'a holiday'), W('се́рдце', null, 'the heart')] },
    { key: 'ogo', title: '-ого and -его are said -ovo, -evo', note: 'In these endings the г is said v: его́ is yi-VÓ, сего́дня si-VÓD-nya, ничего́ ni-chi-VÓ. The transliteration writes them as said.',
      words: [W('его́', null, 'him; his'), W('сего́дня', null, 'today'), W('ничего́', null, 'nothing; it\'s OK'), W('но́вого', null, 'new (of)')] },
    { key: 'chto', title: 'что is shto', note: 'In что and a few other words, ч is said sh: что is shto, коне́чно ka-NÉSH-na, ску́чно SKÚSH-na.',
      words: [W('что', null, 'what; that'), W('коне́чно', null, 'of course'), W('ску́чно', null, 'boring')] },
    { key: 'tsya', title: '-тся and -ться are said -tsa', note: 'The reflexive ending is said as one sound, ts, then a: нра́вится is NRÁ-vit-sa, улыба́ться u-ly-BÁT-sa.',
      words: [W('нра́вится', null, 'is liked (I like it)'), W('улыба́ться', null, 'to smile'), W('занима́ться', null, 'to study, to do (sport)')] },
    { key: 'soft', title: 'Soft consonants and ь', note: 'A consonant before е, ё, и, ю, я or ь is soft: said with the middle of the tongue raised, as if a tiny y followed. Brother and to take differ only by it: брат, брать.',
      words: [W('брат', null, 'a brother'), W('брать', null, 'to take'), W('у́гол', null, 'a corner'), W('у́голь', null, 'coal')] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'byl', kind: 'yi', title: 'был or бил', words: [W('был', null, 'was'), W('бил', null, 'hit, was beating')] },
    { key: 'myl', kind: 'yi', title: 'мыл or мил', words: [W('мыл', null, 'washed'), W('мил', null, 'sweet, dear')] },
    { key: 'byt', kind: 'yi', title: 'быть or бить', words: [W('быть', null, 'to be'), W('бить', null, 'to hit')] },
    { key: 'brat', kind: 'soft', title: 'брат or брать', words: [W('брат', null, 'a brother'), W('брать', null, 'to take')] },
    { key: 'ugol', kind: 'soft', title: 'у́гол or у́голь', words: [W('у́гол', null, 'a corner'), W('у́голь', null, 'coal')] },
    { key: 'polka', kind: 'soft', title: 'по́лка or по́лька', words: [W('по́лка', null, 'a shelf'), W('по́лька', null, 'a polka; a Polish woman')] },
    { key: 'ves', kind: 'soft', title: 'вес or весь', words: [W('вес', null, 'weight'), W('весь', null, 'all, the whole')] },
    { key: 'zhar', kind: 'zh', title: 'жар or шар', words: [W('жар', null, 'heat; a fever'), W('шар', null, 'a ball, a balloon')] },
    { key: 'zhit', kind: 'zh', title: 'жить or шить', words: [W('жить', null, 'to live'), W('шить', null, 'to sew')] },
    { key: 'khod', kind: 'kh', title: 'ход or код', words: [W('ход', null, 'a move, a passage'), W('код', null, 'a code')] },
    { key: 'khit', kind: 'kh', title: 'хит or кит', words: [W('хит', null, 'a hit (song)'), W('кит', null, 'a whale')] },
    { key: 'rad', kind: 'r', title: 'рад or лад', words: [W('рад', null, 'glad'), W('лад', null, 'harmony')] },
    { key: 'rak', kind: 'r', title: 'рак or лак', words: [W('рак', null, 'a crayfish'), W('лак', null, 'varnish')] },
  ];
  const KINDS = { yi: 'ы or и', soft: 'Hard or soft', zh: 'ж or ш', kh: 'х or к', r: 'р or л' };

  const api = { check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
