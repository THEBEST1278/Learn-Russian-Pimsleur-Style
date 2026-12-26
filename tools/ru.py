"""Russian text helpers for the tools: words, their keys, and stress marks.

Stress marks (a combining acute after the vowel: за́мок) are put into the course texts by
tools/stress.py with RUAccent (https://github.com/Den4ikAI/ruaccent), a stress dictionary with a
model for words whose stress depends on the sentence (за́мок / замо́к). Words of one syllable get no
mark; ё is always stressed and needs none.
"""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
ACUTE = '́'
LETTERS = 'а-яёА-ЯЁ́\\-'  # letters, the stress mark and the hyphen of по-русски (app/lang.js: notLetters)
VOWELS = 'аеёиоуыэюяАЕЁИОУЫЭЮЯ'
WORD_RE = re.compile('[а-яёА-ЯЁ́]+(?:-[а-яёА-ЯЁ́]+)*')
UNIT_RE = re.compile('[^\\s—–]+')
_names = re.search(r"const NAMES = \[([^\]]*)\]", (ROOT / 'app' / 'lang.js').read_text(encoding='utf-8'))
NAMES = set(re.findall(r"'([^']+)'", _names.group(1))) if _names else set()


def plain(s):
    return s.replace(ACUTE, '')


# Words that are spelled the same and told apart only by their stress, respelled so that the voices put it right.
# A doubled letter pulls the voice onto that syllable; the other word of each pair is what it says for the plain spelling.
SAY = {
    'замо́к': 'замоок', 'мука́': 'мукаа', 'муки́': 'мукии', 'сто́ит': 'стооит',
    'плачу́': 'плачуу', 'атла́с': 'атлаас', 'белки́': 'белкии', 'ви́на': 'виина',
    'вина́': 'винаа', 'кружки́': 'кружкии', 'орга́н': 'оргаан', 'полки́': 'полкии',
    'руки́': 'рукии', 'хлопо́к': 'хлопоок',
}


def tts(text):
    """What the voices are given: the text without its stress marks. The voices know the stress of almost every word,
    and a mark makes them break the word at it: до́ма came out as dama, замо́к as zamoka."""
    return plain(WORD_RE.sub(lambda m: SAY.get(m.group(0).lower(), m.group(0)), text))


def word_ends(text):
    """Where each word ends in the text (character index after its last letter)."""
    return {m.end() for m in WORD_RE.finditer(text)}


def count_words(piece):
    """How many transliteration units a piece of text has (app/lang.js: romUnit)."""
    return max(1, len([u for u in UNIT_RE.findall(piece) if WORD_RE.search(u)]))


def word_key(text, start, end):
    """The key of a word's own recording and meaning, as app/lang.js: wordKey makes it."""
    w = re.sub(f'[^{LETTERS}]', '', text[start:end]).strip('-')
    first = re.search('[а-яёА-ЯЁ]', text[start:end])
    before = re.sub(r'[\s"«»„“”\'()—–-]+$', '', text[:start + (first.start() if first else 0)])
    starts = not before or before[-1] in '.!?…'
    if starts and w[:1].isupper() and plain(w).lower() not in NAMES:
        return w[:1].lower() + w[1:]
    return w


def syllables(word):
    return sum(1 for c in plain(word) if c in VOWELS)


_ACCENT = None


def _model():
    global _ACCENT
    if _ACCENT is None:
        import os
        os.environ.setdefault('HF_HUB_DISABLE_XET', '1')
        from ruaccent import RUAccent
        _ACCENT = RUAccent()
        _ACCENT.load(omograph_model_size='turbo3.1', use_dictionary=True, tiny_mode=False)
    return _ACCENT


FORM = re.compile(r'\{(>?)([^|{}]*)\|([^|{}]*)\}')


def _take(marked, i, piece):
    """The stretch of marked text that is piece (marked = the text with stress marks added), from i."""
    j = i
    for c in piece:
        while j < len(marked) and marked[j] == ACUTE and c != ACUTE:
            j += 1
        j += 1
    while j < len(marked) and marked[j] == ACUTE:
        j += 1
    return marked[i:j], j


def stress(text):
    """The text with a stress mark on every word of two syllables or more that has none yet."""
    if not re.search('[а-яёА-ЯЁ]', text):
        return text
    if FORM.search(text):
        # {man|woman} forms: mark the man's sentence and the woman's sentence, then put them back together
        parts = FORM.split(text)  # literal, gt, man, woman, literal, ...
        lits, forms = parts[0::4], [(parts[k], parts[k + 1], parts[k + 2]) for k in range(1, len(parts), 4)]
        sides = []
        for side in (1, 2):
            whole = ''.join(lit + (forms[n][side] if n < len(forms) else '') for n, lit in enumerate(lits))
            marked, i, got = stress(whole), 0, []
            for n, lit in enumerate(lits):
                a, i = _take(marked, i, lit)
                b = ''
                if n < len(forms):
                    b, i = _take(marked, i, forms[n][side])
                got.append((a, b))
            sides.append(got)
        out = ''
        for n in range(len(lits)):
            out += sides[0][n][0]
            if n < len(forms):
                out += '{' + forms[n][0] + sides[0][n][1] + '|' + sides[1][n][1] + '}'
        return out
    marked = _model().process_all(plain(text))
    words = list(WORD_RE.finditer(text))
    # The model's words, in order: '+' before the stressed vowel.
    got = re.findall('[а-яёА-ЯЁ+]+(?:-[а-яёА-ЯЁ+]+)*', marked)
    if len(got) != len(words):
        return text  # the model split the text differently: leave it to be marked by hand
    out, last = [], 0
    for m, g in zip(words, got):
        w = m.group(0)
        out.append(text[last:m.start()])
        last = m.end()
        if ACUTE in w or 'ё' in w.lower() or syllables(w) < 2:
            out.append(w)
            continue
        new = re.sub('\\+([' + VOWELS + '])', lambda v: v.group(1) + ACUTE, g)
        # keep the course's spelling (the model may write е where the course has ё, or the reverse)
        if plain(new).replace('ё', 'е').replace('Ё', 'Е') != w.replace('ё', 'е').replace('Ё', 'Е'):
            out.append(w)
            continue
        if 'ё' in new.lower() and 'ё' not in w.lower():
            out.append(w)  # the model chose a different word (далеко́ → далёко): leave it to be marked by hand
            continue
        if 'ё' in new.lower() and syllables(new) > 1:
            new = new.replace(ACUTE, '')  # ё carries the stress itself
        out.append(new)
    out.append(text[last:])
    return ''.join(out)
