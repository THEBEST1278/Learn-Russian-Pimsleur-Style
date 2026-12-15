// The language this app teaches. Everything the engine (app.js) needs to know about Russian is here.
(function () {
  const ACUTE = '́'; // the stress mark: за́мок. Course texts carry it (tools/stress.py puts it in).
  const VOWELS = 'аеёиоуыэюяАЕЁИОУЫЭЮЯ';
  const MAP = {
    а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k',
    л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts',
    ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
  };
  const MARK = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú', y: 'ý' };
  // Words not said the way they are spelled, written as said (the Stress page explains each one).
  const SAID = {
    'что': 'shto', 'чтобы': 'shtóby', 'что-нибудь': 'shtó-nibud', 'что-то': 'shtó-to', 'конечно': 'konéshno', 'скучно': 'skúshno',
    'сегодня': 'sevódnya', 'его': 'yevó', 'него': 'nevó', 'ничего': 'nichevó', 'чего': 'chevó', 'кого': 'kovó', 'того': 'tovó',
    'всего': 'vsevó', 'этого': 'étovo', 'какого': 'kakóvo', 'моего': 'moyevó', 'твоего': 'tvoyevó', 'нашего': 'náshevo',
    'вашего': 'váshevo', 'нового': 'nóvovo', 'хорошего': 'khoróshevo', 'дорогого': 'dorogóvo', 'здравствуй': 'zdrástvuy',
    'здравствуйте': 'zdrástvuyte', 'солнце': 'sóntse', 'сердце': 'sértse', 'лестница': 'lésnitsa', 'праздник': 'práznik',
    'чувствую': 'chúvstvuyu',
  };
  const plain = s => s.replace(/́/g, '');
  const lower = s => s.toLowerCase();
  // One word (letters only, with its stress mark) in Latin letters, with the stress as an accent.
  function word(w) {
    const bare = lower(plain(w));
    const syl = (bare.match(/[аеёиоуыэюя]/g) || []).length;
    let out;
    if (SAID[bare]) out = SAID[bare];
    else {
      out = '';
      const chars = [...lower(w)];
      for (let i = 0; i < chars.length; i++) {
        const c = chars[i];
        if (c === ACUTE) continue;
        const prev = i ? chars[i - 1 - (chars[i - 1] === ACUTE ? 1 : 0)] || '' : '';
        let r = MAP[c] ?? c;
        // е is ye at the start of a word and after a vowel or ь ъ; ё after ж ш ч щ is just o.
        if (c === 'е' && (!prev || VOWELS.includes(prev) || prev === 'ь' || prev === 'ъ')) r = 'ye';
        if (c === 'ё' && prev && 'жшчщ'.includes(prev)) r = 'o';
        if (c === 'ь') r = "'"; // the soft sign: мать mat', семья́ sem'yá
        const stressed = chars[i + 1] === ACUTE || (c === 'ё' && syl > 1);
        if (stressed && syl > 1) r = r.replace(/[aeiouy](?!.*[aeiouy])/, v => MARK[v]);
        out += r;
      }
    }
    // keep a capital letter
    return /^[А-ЯЁ]/.test(w) ? out.charAt(0).toUpperCase() + out.slice(1) : out;
  }
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/ru.py reads this list too.
  const NAMES = ['иван', 'анна', 'москва', 'россия', 'америка', 'англия', 'лондон', 'петербург', 'санкт-петербург', 'бог', 'господь', 'иисус', 'христос', 'нью-йорк', 'сибирь', 'байкал', 'волга', 'катя', 'саша', 'маша', 'пётр', 'ольга', 'кремль', 'москве', 'москву', 'москвы', 'россии', 'америки', 'англии', 'петербурге', 'бога', 'богу', 'библия', 'библию', 'байкале'];
  const WORD = /[а-яёА-ЯЁ́]+(?:-[а-яёА-ЯЁ́]+)*/g;

  const api = {
    code: 'ru',
    bcp47: 'ru-RU',
    name: 'Russian',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Dmitry and Svetlana, until native
    // recordings replace them).
    speakers: { male: 'Ivan', female: 'Anna' },
    testPhrase: 'Здра́вствуйте!',
    // Anything that is not part of a word: Cyrillic letters, the stress mark and the hyphen of по-ру́сски are.
    notLetters: /[^а-яёА-ЯЁ\u0301-]/g,
    wordRe: /[а-яёА-ЯЁ]/,
    // The transliteration has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    // Text without its stress marks (what a Russian reads every day).
    stripPoints: plain,
    // Speech recognition: compare without stress marks, punctuation, or the dots of ё.
    speechNorm: s => lower(plain(s)).replace(/ё/g, 'е').replace(/[\s.,!?…'"«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-russian-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` are the letter of the card `it` (one true / false
    // per character, the stress mark going with its vowel).
    part(it, text) {
      const want = lower(it.th[0]);
      return [...text].map((c, i, all) => (c === ACUTE ? lower(all[i - 1] || '') === want : lower(c) === want));
    },

    // The Letters tab: the Cyrillic alphabet.
    letters: {
      tab: 'Letters',
      kinds: { same: 'letter', false: 'letter', new: 'letter', vowel: 'letter', soft: 'letter', sign: 'sign' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which ${k} makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} letters, a few new ones each round`,
      spoken: false,
      today: 'Five minutes on the Cyrillic letters.',
    },

    // The pronunciation guide: Latin letters, one unit per word, stress shown with an accent. Made here
    // from the stress-marked text, so there is nothing to look up.
    romanize(text) {
      // {man|woman} forms keep their marks: every word is transliterated on its own.
      return text.replace(WORD, word).replace(/[«»]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, letters and stress mark only,
    // with the capital lowered when it is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^-+|-+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(/[а-яёА-ЯЁ]/));
      const before = text.slice(0, at).replace(/[\s"«»„“”'()—–-]+$/, '');
      const starts = !before || /[.!?…]$/.test(before);
      return starts && /^[А-ЯЁ]/.test(w) && !NAMES.includes(lower(plain(w))) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word, for the Stress page: [{ ch, text, stressed }] (ch in Cyrillic, text in Latin).
    syllables(w) {
      // letters, each with its stress mark if it has one
      const letters = [];
      for (const c of w) c === ACUTE && letters.length ? (letters[letters.length - 1] += c) : letters.push(c);
      const out = [];
      let cur = '';
      for (const l of letters) {
        // й, ь and ъ close the syllable before them (здра́вствуй-те, семь-я́)
        if (!cur && out.length && /[йьъЙЬЪ]/.test(l)) { out[out.length - 1] += l; continue; }
        cur += l;
        if (VOWELS.includes(l[0])) { out.push(cur); cur = ''; } // a syllable ends with its vowel
      }
      if (cur) out.length ? (out[out.length - 1] += cur) : out.push(cur); // the last consonants join the last
      const one = out.length < 2;
      return out.map(ch => ({ ch, text: word(ch.replace(/\u0301/g, '')), stressed: one || ch.includes(ACUTE) || /[ёЁ]/.test(ch) }));
    },
    word,

    // Russian changes for who is speaking and who is spoken to: я устал / я устала (a man / a woman
    // says "I'm tired"), ты готов? / ты готова? (are you ready, to a man / to a woman).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
