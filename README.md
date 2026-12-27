# Learn Russian by Ear

*Ру́сский на слух*

A free, audio-first course in **Russian** (everyday standard speech, with the polite вы) for English
speakers. It works like Pimsleur and Anki combined: **you learn by listening and speaking, with no
reading required at the start**. And because a Russian word's stress can fall on any syllable, changes
how its vowels sound and is never written in ordinary books, **every word in the course carries its
stress mark, and the stress is trained from the first week**.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear, Learn Mandarin by Ear and Learn Japanese by Ear: the same method and engine,
adapted for Russian. The Mandarin course's tone tools have been rebuilt for Russian stress.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Letters.** The Cyrillic alphabet, a few minutes a day.
4. **A few minutes, when you can: Listen › Hear the stress and Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation: stress, reduced vowels and soft consonants

Every Russian word of two syllables or more has one stressed syllable, and where it falls is part of the
word: за́мок is a castle, замо́к a lock. Only the stressed vowel keeps its full sound; an unstressed о is
said *a* and an unstressed е or я a short *i*, so молоко́, milk, is *ma-la-KO*. The course treats the
stress as part of every word:

- **Stress marks everywhere.** All Russian text in the course has an accent on the stressed vowel
  (за́мок), as in Russian textbooks for foreigners. ё is always stressed and needs none. The voices
  know the stress of the words themselves, and pairs like за́мок and замо́к are respelled for them.
- **A transliteration that shows the stress:** *molokó*, *zdrávstvuyte*, *pozháluysta*. It follows the
  spelling, with ь written as ' (*mat'*), and a few common words written as said: что *shto*, его́
  *yevó*, сего́дня *sevódnya*.
- **Letters › Stress:** where the stress falls, each place with a colour and a drawing; a chart of words
  of two, three and four syllables with the stress in each place; twelve pairs spelled the same that
  differ only in stress (за́мок / замо́к, му́ка / мука́, пла́чу / плачу́, сто́ит / стои́т, ру́ки /
  руки́…); and the sounds that are not said as spelled: unstressed о and е, final consonants (хлеб is
  *khlep*), consonants that take on the next one (вокза́л is *vagzál*), letters not said at all
  (здра́вствуйте, со́лнце), -ого said -ovo, and soft consonants.
- **Listen › Hear the stress:** a word plays and you see it without its mark; which syllable is
  stressed? Scores are kept per position, so the one you miss comes up more.
- **Listen › Tricky sounds:** pairs one sound apart: ы or и (был / бил), hard or soft (брат / брать,
  по́лка / по́лька), ж or ш, х or к, р or л.
- **Tap any word** in the follow-along text: the word card shows its syllables with the stressed one
  drawn high, how it is said, and what it means.

## The method

- **Words** is audio flashcards with spaced repetition (like Anki). Every phrase has two cards:
  *What does this mean?* (Russian → English, trains the ear) and *How do you say…?* (English →
  Russian, trains the mouth). Due cards come back just before you'd forget them.
- **A man's and a woman's forms.** Russian past tenses and some adjectives change for who speaks: я
  уста́л, I'm tired, for a man; я уста́ла for a woman. The learner picks the voice they answer with,
  Ivan's or Anna's, and learns that voice's forms. In the conversations each speaker uses their own.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation between Ivan and
  Anna ([app/dialogues.js](app/dialogues.js)): the conversation at natural speed, each line built up
  from its end, saying the line before you hear it, lines coming back at growing intervals, and the
  conversation again at the end.
- **Letters** teaches the Cyrillic alphabet ([app/letters.js](app/letters.js)): the five letters that
  are just like English, the false friends (В is v, Н is n, Р is r, С is s), the new shapes, the hissing
  sounds, the vowels ы, э, я, ю, ё and the two signs, 33 cards, each with a key word. **Read** shows
  phrases you already know by ear, in Cyrillic, to read aloud.
- **Listen** is practice the app marks for you, nothing self-rated: the stress and the tricky sounds
  (above), and new sentences made only of words you know.
- **Word families** (Words › Families): words that share a root. ход, going: вы́ход an exit, вход an
  entrance, пешехо́д a pedestrian. Tapping a word also shows its story: спаси́бо is спаси́ Бог, God save
  you.
- **Songs:** a stress chant (за́мок и замо́к), Кали́нка (Ivan Larionov, 1860), a counting rhyme (Раз,
  два, три, четы́ре, пять), and Psalm 23:1–2 in the Synodal translation (1876).
- **Follow along:** while Russian plays, the text and its transliteration are shown with the word being
  spoken lit up. Tap a word to hear it on its own and see what it means.

### Stress marks

The marks are put in by `tools/stress.py`, with [RUAccent](https://github.com/Den4ikAI/ruaccent), a
model that knows the stress of Russian words in context (it tells за́мка from замка́ by the sentence).
It is good but not perfect, so every mark has been read through, and wrong ones are fixed by hand in the
course files: the tool never changes a word that already has its mark. The transliteration and the
syllables on the Stress page are made from the marked text by `app/lang.js`, so there is nothing else to
keep in step.

### The voices

The computer voices are Microsoft's Russian neural voices, Dmitry (called Ivan here) and Svetlana
(Anna), made with [edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). They get
the text without the stress marks, which made them break words; see `SAY` in `tools/ru.py`. They are clear and natural, but they are
not people. Recordings by native speakers are better still, and the app is built for them: see below.

### Native speaker audio

Wherever a native speaker has recorded a phrase, the app plays their recording instead of the computer
voice (learners can turn this off under More › Settings). Record on [record.html](record.html); the
steps are in [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **The engine** works for Russian: stress in colour, stress and sound drills, computer voices (Ivan
  and Anna), man's and woman's forms, follow-along Russian and transliteration, native speaker audio,
  sync between devices.
- **A1, Units 1 to 30:** hello, getting by, numbers, money, want / have / can, question words, the café,
  food, shopping, directions, getting around, arriving, the hotel, about you, family, free time, days,
  telling the time, weather, feelings, health, the phone, the city, faith, reactions, home, problems,
  opinions, work, describing things.
- **A2, Units 31 to 36:** what happened (the past), plans (the future), doing it now, comparing, and /
  but / because, telling a story.
- **Letters:** the 33 Cyrillic letters in 6 groups, the Stress page, Sounds and Read, a printable
  alphabet chart. **Listen:** Hear the stress, 13 sound pairs, new sentences in 36 sets. 9 word
  families and 37 word stories; four songs; a meaning for every word the voices say.

Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Russian the engine needs: codes, voices, transliteration, syllables
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the Cyrillic alphabet, for the Letters tab
app/tones.js            the stress chart, stress pairs, sound changes and sound pairs
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        word stories, and the word families (Words › Families)
app/songs.js            the songs
app/native-audio.js     which phrases have native recordings (written by tools/add_native.py)
app/app.js              player, scheduling, speech, sessions and the stress tools (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
docs/recording-*.md     what to record (tools/recording_list.js)
docs/RECORDING-GUIDE.md how to record your voice, step by step
tools/ru.py, stress.py  stress marks (RUAccent) and the word rules the tools share
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

Add an item to a unit in `app/course.js`, in Russian with ё where it belongs (the stress marks can wait):

```js
I('want-tea', 'tea, please', 'Чай, пожа́луйста.'),
I('tired', "I'm tired", 'Я {уста́л|уста́ла}.'),   // a man's form | a woman's form
```

Then:

```sh
pip install edge-tts ruaccent
python tools/stress.py              # stress marks for the new text: read them (git diff), fix any by hand
node tools/check_course.js          # catch mistakes: missing stress marks, duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

### Adding native recordings

See [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md). In short: record the phrases in
[docs/recording-male.md](docs/recording-male.md), name each file after the phrase's file name
(`1a2b3c4d5e.m4a`), put them in a folder and run:

```sh
python tools/add_native.py --voice male --by "Your name" path/to/folder
node tools/recording_list.js
sh tools/bump.sh
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Help tab links to it. To build it
yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

The app is plain static files: there is nothing to build. To publish with **GitHub Pages**: repository
**Settings › Pages**, source **Deploy from a branch**, branch `main`, folder `/ (root)`. On a free
GitHub plan the repository must be public. Personal links (`<site>/dana`) work through the 404 page.

**Sync between devices** runs on a small Cloudflare Worker (`worker/`). Its address is `syncUrl` in
`app/lang.js`, and it only accepts requests from the sites in `ALLOWED_ORIGINS` in
`worker/wrangler.toml`. A learner's progress is kept under the name in their personal link, so the same
link on a phone and a laptop shares progress, live. There are no passwords: the link is the key. On a new
device, the first screen also takes the name from a link (*Already learning on another device?*). To
redeploy: `cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
