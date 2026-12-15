// The Cyrillic alphabet, for the Letters tab: 33 letters. Five look and sound much like English, seven
// look like English letters but are other sounds (the false friends: В is v, Н is n, Р is r, С is s),
// and the rest are new shapes. Russian spelling is close to how words are said, once you know two
// things: which syllable is stressed (the Stress page), and that a consonant before е ё и ю я ь is soft.
//
// Each item is one letter.
//   th      – the letter, capital and small, shown big on screen
//   name    – the letter's name, said by the voice (how Russian children learn the alphabet)
//   rom     – the name in Latin letters (from app/lang.js)
//   kind    – 'same', 'false', 'new', 'vowel', 'soft' or 'sign'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it {th, en}
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'same', title: 'Letters 1 · Just like English',
        items: [
          S('same', 'А а', 'а', 'a', 'А is a, as in father. Unstressed it stays a', ex('ма́ма', 'mum')),
          S('same', 'К к', 'ка', 'k', 'К is k, without the puff of air English puts after it', ex('кот', 'a cat')),
          S('same', 'М м', 'эм', 'm', 'М is m. The small one is a small capital, not an n', ex('мо́ре', 'the sea')),
          S('same', 'О о', 'о', 'o', 'О is o, as in more, but only when it is stressed. Anywhere else it is said a', ex('о́блако', 'a cloud')),
          S('same', 'Т т', 'тэ', 't', 'Т is t, with the tongue against the teeth. In handwriting the small one looks like an m', ex('там', 'there')),
        ],
      },
      {
        key: 'false', title: 'Letters 2 · False friends',
        items: [
          S('false', 'В в', 'вэ', 'v', 'В looks like B but is v', ex('вода́', 'water')),
          S('false', 'Е е', 'е', 'ye', 'Е is ye, as in yes; after a consonant just e, and it makes that consonant soft', ex('е́сли', 'if')),
          S('false', 'Н н', 'эн', 'n', 'Н looks like H but is n', ex('нос', 'a nose')),
          S('false', 'Р р', 'эр', 'r', 'Р looks like P but is r, a quick tap or a roll of the tongue tip', ex('ры́ба', 'a fish')),
          S('false', 'С с', 'эс', 's', 'С looks like C but is always s, never k', ex('сок', 'juice')),
          S('false', 'У у', 'у', 'u', 'У looks like y but is u, as in rule, with rounded lips', ex('у́тро', 'morning')),
          S('false', 'Х х', 'ха', 'kh', 'Х looks like X but is kh, like the ch of Scottish loch or German Bach', ex('хлеб', 'bread')),
        ],
      },
      {
        key: 'new1', title: 'Letters 3 · New shapes',
        items: [
          S('new', 'Б б', 'бэ', 'b', 'Б is b. The small one looks like a 6', ex('брат', 'a brother')),
          S('new', 'Г г', 'гэ', 'g', 'Г is g, as in go, never as in gem', ex('год', 'a year')),
          S('new', 'Д д', 'дэ', 'd', 'Д is d, with the tongue against the teeth', ex('дом', 'a house')),
          S('new', 'З з', 'зэ', 'z', 'З is z. It looks like a 3', ex('зо́нтик', 'an umbrella')),
          S('new', 'И и', 'и', 'i', 'И is i, like the ee in see, but short. It looks like a backwards N', ex('и́мя', 'a name')),
          S('new', 'Л л', 'эль', 'l', 'Л is l, a dark l, with the tongue back, as in milk', ex('ла́мпа', 'a lamp')),
          S('new', 'П п', 'пэ', 'p', 'П is p. It looks like the Greek letter pi', ex('па́па', 'dad')),
          S('new', 'Ф ф', 'эф', 'f', 'Ф is f', ex('фо́то', 'a photo')),
        ],
      },
      {
        key: 'new2', title: 'Letters 4 · Hissing sounds and й',
        items: [
          S('new', 'Ж ж', 'жэ', 'zh', 'Ж is zh, like the s in pleasure. It is always hard', ex('жена́', 'a wife')),
          S('new', 'Ш ш', 'ша', 'sh', 'Ш is sh, said with the tongue pulled back. It is always hard', ex('шко́ла', 'a school')),
          S('new', 'Щ щ', 'ща', 'shch', 'Щ is a long soft sh, like the sh in sheep said a little longer', ex('борщ', 'borscht')),
          S('new', 'Ч ч', 'че', 'ch', 'Ч is ch, as in church, always soft', ex('чай', 'tea')),
          S('new', 'Ц ц', 'цэ', 'ts', 'Ц is ts, as in cats', ex('цирк', 'a circus')),
          S('new', 'Й й', 'и кра́ткое', 'y', 'Й is a short i, the y of boy. It never starts a syllable on its own', ex('мой', 'my')),
        ],
      },
      {
        key: 'vowels', title: 'Letters 5 · ы, э and the y-vowels',
        items: [
          S('vowel', 'Ы ы', 'ы', 'y', 'Ы has no English match: say ee with your tongue pulled back, almost like the i in will', ex('ты', 'you')),
          S('vowel', 'Э э', 'э', 'e', 'Э is e, as in met, without making the consonant before it soft', ex('э́то', 'this, it')),
          S('soft', 'Я я', 'я', 'ya', 'Я is ya, as in yard; after a consonant it makes it soft', ex('я́блоко', 'an apple')),
          S('soft', 'Ю ю', 'ю', 'yu', 'Ю is yu, as in you', ex('юг', 'the south')),
          S('soft', 'Ё ё', 'ё', 'yo', 'Ё is yo, as in yonder, and always stressed. It is often printed as е, but still said yo', ex('ёлка', 'a fir tree')),
        ],
      },
      {
        key: 'signs', title: 'Letters 6 · The signs',
        items: [
          S('sign', 'Ь ь', 'мя́гкий знак', 'soft', 'Ь, the soft sign, has no sound. It makes the consonant before it soft: брат, a brother, then брать, to take', ex('мать', 'a mother')),
          S('sign', 'Ъ ъ', 'твёрдый знак', 'hard', 'Ъ, the hard sign, has no sound. It keeps a consonant apart from the y-vowel after it: с, then ъ, then ешь', ex('съешь', 'eat it up')),
        ],
      },
    ],
  };

  // The names and the examples in Latin letters come from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
