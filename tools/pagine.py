"""Writes the pages of the other languages from index.html.

    python3 tools/pagine.py              writes en/index.html and en/manifest.webmanifest
    python3 tools/pagine.py --verifica   checks that they are up to date and that no text is missing

index.html, in Italian, is the only page written by hand. The words of the others are in lingue/<language>/pagina.json.
A key is a piece of text of the Italian page, in which the tags inside the sentence are replaced by numbers:
«Vedi <0>l’elenco</0>.» A translation can therefore move a link, never change where it leads.
"""

import json
import re
import sys
from pathlib import Path

RADICE = Path(__file__).resolve().parent.parent
SITO = 'https://marzione00.github.io/Vinyasa_Vidya/'
ALTRE = {'en': {'deed': 'deed.en', 'torna': '<a id="lingua" href="../" lang="it" hreflang="it">Italiano</a>'}}
IN_LINEA = r'</?(?:a|em|strong|span)\b[^>]*>'
ATTRIBUTI = re.compile(r' (aria-label|placeholder|alt|title)="([^"]*)"')
DESCRIZIONE = re.compile(r'(<meta name="description" content=")([^"]*)(")')
LETTERA = re.compile(r'[^\W\d_]')


class Parole:
    """A dictionary that remembers which keys have been used and which were missing."""

    def __init__(self, parole):
        self.parole, self.usate, self.mancanti = parole, set(), []

    def __call__(self, testo):
        if not LETTERA.search(testo):
            return testo
        self.usate.add(testo)
        tradotto = self.parole.get(testo)
        if tradotto is None:
            self.mancanti.append(testo)
        return tradotto if isinstance(tradotto, str) else testo


def frase(testo, tr):
    """Translates a run of text and inline tags. If words stand only inside the tags, each is a text of its own."""
    pezzi = re.split(f'({IN_LINEA})', testo)
    livello, sciolte = 0, False
    for p in pezzi:
        if re.fullmatch(IN_LINEA, p):
            livello += -1 if p.startswith('</') else 1
        elif not livello and LETTERA.search(p):
            sciolte = True
    if not sciolte:
        return ''.join(p if p.startswith('<') else p.replace(p.strip(), tr(p.strip())) for p in pezzi)
    numeri, aperti, chiave = {}, [], ''
    for p in pezzi:
        if not re.fullmatch(IN_LINEA, p):
            chiave += p
        elif p.startswith('</'):
            n = aperti.pop()
            numeri[f'</{n}>'] = p
            chiave += f'</{n}>'
        else:
            n = len(numeri.keys() & {f'<{i}>' for i in range(99)})
            aperti.append(n)
            numeri[f'<{n}>'] = p
            chiave += f'<{n}>'
    prima, chiave, dopo = re.fullmatch(r'(\s*)(.*?)(\s*)', chiave, re.DOTALL).groups()
    tradotta = tr(chiave)
    segni = re.compile(r'</?\d+>')
    assert sorted(segni.findall(tradotta)) == sorted(segni.findall(chiave)), f'tags of «{chiave}»'
    return prima + segni.sub(lambda m: numeri[m[0]], tradotta) + dopo


def pagina(italiana, lingua, tr):
    regole = ALTRE[lingua]
    testa, corpo = italiana.split('<body', 1)
    corpo = re.sub(r'<a id="lingua".*?</a>', '\0', corpo)
    corpo = re.sub(
        f'(?:[^<>\0]|{IN_LINEA})+(?=<|\0)', lambda m: frase(m[0], tr) if '>' in m[0] or m[0].strip() else m[0], corpo
    )
    testa = re.sub('(?<=<title>)[^<]*', lambda m: tr(m[0]), testa)
    testa = DESCRIZIONE.sub(lambda m: m[1] + tr(m[2]) + m[3], testa)
    uscita = f'{testa}<body{corpo}'
    uscita = ATTRIBUTI.sub(lambda m: f' {m[1]}="{tr(m[2])}"', uscita)
    uscita = re.sub(r'(href|src)="(?![#/]|\w+:|manifest)', r'\1="../', uscita)
    uscita = uscita.replace('/deed.it"', f'/{regole["deed"]}"').replace('\0', regole['torna'])
    uscita = uscita.replace(f'rel="canonical" href="{SITO}"', f'rel="canonical" href="{SITO}{lingua}/"')
    return uscita.replace('<html lang="it">', f'<html lang="{lingua}">')


def manifesto(italiano, lingua, tr):
    m = json.loads(italiano)
    m |= {'name': tr(m['name']), 'lang': lingua}
    m['icons'] = [i | {'src': f'../{i["src"]}'} for i in m['icons']]
    return json.dumps(m, ensure_ascii=False, indent=2) + '\n'


def scrivi(verifica=False):
    guasti = []
    for lingua in ALTRE:
        elenco = RADICE / 'lingue' / lingua / 'pagina.json'
        tr = Parole(json.loads(elenco.read_text(encoding='utf8')) if elenco.exists() else {})
        nuovi = {
            'index.html': pagina((RADICE / 'index.html').read_text(encoding='utf8'), lingua, tr),
            'manifest.webmanifest': manifesto((RADICE / 'manifest.webmanifest').read_text(encoding='utf8'), lingua, tr),
        }
        guasti += [f'{lingua}: manca «{t}»' for t in dict.fromkeys(tr.mancanti)]
        guasti += [f'{lingua}: non serve più «{t}»' for t in tr.parole.keys() - tr.usate]
        for nome, testo in nuovi.items():
            f = RADICE / lingua / nome
            if not verifica:
                f.parent.mkdir(exist_ok=True)
                f.write_text(testo, encoding='utf8')
            elif not f.exists() or f.read_text(encoding='utf8') != testo:
                guasti.append(f'{lingua}/{nome} non è aggiornato: npm run pagine')
    return guasti


if __name__ == '__main__':
    trovati = scrivi('--verifica' in sys.argv[1:])
    print(*trovati, sep='\n', end='\n' if trovati else '')
    sys.exit(bool(trovati))
