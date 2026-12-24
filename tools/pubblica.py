"""Puts together the folder that GitHub Pages serves.

    python3 tools/pubblica.py _sito [commit already in use]

GitHub Pages lets browsers keep every file for ten minutes. Just after a change a reader could then receive
modules of two versions, which do not fit together. For this reason code, styles, data and typefaces go in a folder
named after the version, and the pages point there. The folders of the last versions stay, because a page kept by a
browser still asks for them.
"""

import io
import re
import shutil
import subprocess
import sys
import tarfile
from pathlib import Path

RADICE = Path(__file__).resolve().parent.parent
VERSIONATE = ['js', 'css', 'dati', 'caratteri', 'lingue']
FISSE = ['en', 'immagini', 'latex', 'manifest.webmanifest', 'LICENSE', 'LICENSE.md', 'NOTICE.md']
PAGINE = ['index.html', 'en/index.html']
PRECEDENTI = 5


def git(*argomenti):
    return subprocess.run(['git', *argomenti], cwd=RADICE, capture_output=True, check=False)


def versione(commit):
    return f'v/{commit[:10]}'


def precedenti(in_uso):
    """The last versions of the main branch, and the one in use before this change."""
    storia = git('log', '--first-parent', '--skip=1', f'-{PRECEDENTI}', '--format=%H').stdout.decode().split()
    return dict.fromkeys(storia + in_uso)


def pubblica(uscita, in_uso=()):
    uscita = Path(uscita).resolve()
    shutil.rmtree(uscita, ignore_errors=True)
    uscita.mkdir(parents=True)
    attuale = versione(git('rev-parse', 'HEAD').stdout.decode().strip() or 'locale')
    for nome in VERSIONATE:
        shutil.copytree(RADICE / nome, uscita / attuale / nome)
    for nome in FISSE:
        (shutil.copytree if (RADICE / nome).is_dir() else shutil.copy)(RADICE / nome, uscita / nome)
    for commit in precedenti(list(in_uso)):
        cartella = uscita / versione(commit)
        presenti = git('ls-tree', '--name-only', commit, '--', *VERSIONATE).stdout.decode().split()
        if 'js' not in presenti or cartella.exists():
            continue  # a version of another shape, or a commit that is not here
        archivio = git('archive', commit, *presenti)
        with tarfile.open(fileobj=io.BytesIO(archivio.stdout)) as t:
            t.extractall(cartella, filter='data')
    for nome in PAGINE:
        pagina = (RADICE / nome).read_text(encoding='utf8')
        pagina, n = re.subn(rf'(href|src)="((?:\.\./)*)({"|".join(VERSIONATE)})/', rf'\1="\2{attuale}/\3/', pagina)
        assert n > 5, f'{nome} names no files to redirect'
        (uscita / nome).write_text(pagina, encoding='utf8')
    return attuale


if __name__ == '__main__':
    print(pubblica(sys.argv[1], sys.argv[2:]))
