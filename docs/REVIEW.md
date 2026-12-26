# Checking the Russian: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people in Russia actually say it this way?** The course teaches everyday polite Russian
   (with вы), not textbook Russian. If people would say it differently, change it.
2. **The stress marks.** They were put in by a model (RUAccent) and read through once, but a wrong mark
   teaches a wrong word: please look at every one. Fix it in the file, then run
   `node tools/check_course.js`.
3. **The man's and woman's forms** (`{уста́л|уста́ла}`): both right, and nothing missing where a woman
   would say it differently.
4. **The English meaning** and the short notes the narrator reads.
5. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `python tools/stress.py`, `node tools/check_course.js` and
`python tools/generate_audio.py`.

Also worth a look:

- **The letters** in [app/letters.js](../app/letters.js): the key words and how each sound is described.
- **The stress page** in [app/tones.js](../app/tones.js): the chart, the pairs that differ only in
  stress, the sounds that change, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Word stories and families** in [app/etymology.js](../app/etymology.js): the stories are the ones
  teachers tell; please flag any that are just wrong.
- **Songs** in [app/songs.js](../app/songs.js): a stress chant, Кали́нка, a counting rhyme and Psalm 23.
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `bag` | Паке́т ну́жен?: what cashiers actually ask? |
| `keep-change` | Сда́чи не на́до: natural, or too blunt? |
| `shoes-off` | Разува́ться?: natural as a guest's question, or Мне разу́ться? |
| `ac-broken`, `wifi` | Кондиционе́р, вай-фа́й: stressed as people say them? |
| `what-job` | Кем вы рабо́таете?: or Чем вы занима́етесь? |
| `caught-cold` | Я {простуди́лся\|простуди́лась}: natural for "I've caught a cold"? |
| `same` | Одина́ковые: right for "the same" on its own? |
| `depends` | Э́то зави́сит: Russians usually add от чего́. Better as Смотря́ как? |
| `no-way` | Да ла́дно!: right for "no way!"? |
| `stress` (song) | The stress chant: are all the pairs (за́мок / замо́к, му́ка / мука́, пла́чу / плачу́) said as marked? |
| `count` (song) | Раз, два, три, четы́ре, пять: the second half was written for this course. Natural? |
| `psalm` | Psalm 23:1–2 (22 in Russian Bibles) from the Synodal translation (1876), in modern spelling: please check against your Bible. |

## Spellings for the voices

The voices get the text without its stress marks: they know the stress of almost every word, and a mark made them break
the word at it (до́ма came out as *dama*, замо́к as *zamoka*). Words told apart only by their stress are respelled for
them, with a doubled letter where the stress falls (замо́к is given as замоок); the screen keeps the normal spelling.
The list is `SAY` in [tools/ru.py](../tools/ru.py). The pairs that are still hard to tell apart by ear are ру́ки / руки́,
по́лки / полки́, кру́жки / кружки́ and пла́чу / плачу́: a native recording helps most there.
