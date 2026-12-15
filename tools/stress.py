"""Put stress marks into the course texts: python tools/stress.py

Every word of two syllables or more in the course files gets a stress mark (a combining acute after
the stressed vowel: за́мок), unless it already has one or has ё. Run it after adding Russian text, then
read the changed lines (git diff): the model is good but not perfect, and a wrong mark is fixed by hand
in the file (the tool never touches a word that already has its mark).
  pip install ruaccent
"""
import pathlib
import re
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import ru  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
FILES = ['course', 'dialogues', 'drills', 'songs', 'letters', 'etymology', 'tones']  # not lexicon.js: its keys come from the texts
# A JavaScript string ('…' or "…") or a comment, whichever comes first: comments are skipped.
TOKEN = re.compile(r"//[^\n]*|/\*.*?\*/|'(?:[^'\\\n]|\\.)*'|\"(?:[^\"\\\n]|\\.)*\"", re.S)
CYR = re.compile('[а-яёА-ЯЁ]')


def main():
    changed = 0
    for name in FILES:
        path = ROOT / 'app' / f'{name}.js'
        if not path.exists():
            continue
        src = path.read_text(encoding='utf-8')

        def fix(m):
            nonlocal changed
            tok = m.group(0)
            if tok.startswith('/') or not CYR.search(tok):
                return tok
            q, body = tok[0], tok[1:-1]
            new = ru.stress(body)
            if new != body:
                changed += 1
            return q + new + q
        out = TOKEN.sub(fix, src)
        if out != src:
            path.write_text(out, encoding='utf-8')
            print(f'app/{name}.js: updated')
    print(f'{changed} strings marked')


if __name__ == '__main__':
    main()
