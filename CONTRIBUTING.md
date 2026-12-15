# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Russian:** standard Russian as people say it today, in everyday situations. The polite вы
  in the main course, as you would speak to people you don't know well; ты only where noted.
- **Spelling:** write ё wherever it belongs (всё, ещё, ёлка): the voices and the transliteration need it.
  Write numbers as words (три́дцать, not 30).
- **Stress marks:** every word of two syllables or more carries one, a combining acute after the
  stressed vowel (за́мок). Write the text without them and run `python tools/stress.py`, then read the
  changed lines (`git diff`) and fix any wrong mark by hand: the tool never changes a word that already
  has its mark. Monosyllables and words with ё get none.
- **A man's and a woman's forms:** where they differ, write both, `{man's form|woman's form}`:
  `Я {уста́л|уста́ла}.` In a conversation, `{>…|…}` is a form that depends on whom the line is said to.
- **Transliteration:** leave `rom` out; `app/lang.js` makes it from the marked text. Words said very
  differently from their spelling (что *shto*) are in its `SAID` table.
- **Notes:** a note can have Russian in it; the Russian voice says it. Mark its stress too.
- **Check your work:** `node tools/check_course.js` catches duplicates, missing stress marks, mismatched
  forms and missing word meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
