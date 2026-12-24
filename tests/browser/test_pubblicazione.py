"""The folder made for GitHub Pages works like the site it comes from."""

import functools
import http.server
import subprocess
import sys
import threading

from conftest import RADICE, Servitore


def test_la_versione_pubblicata_funziona(tmp_path, nuova_visita):
    cartella = tmp_path / 'sito'
    comando = [sys.executable, 'tools/pubblica.py', cartella]
    versione = subprocess.run(comando, cwd=RADICE, check=True, capture_output=True, text=True).stdout.strip()
    servitore = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Servitore, directory=cartella))
    threading.Thread(target=servitore.serve_forever, daemon=True).start()
    visita = nuova_visita()
    visita.sito = f'http://127.0.0.1:{servitore.server_port}/'
    richieste = []
    visita.p.on('request', lambda r: richieste.append(r.url.removeprefix(visita.sito)))
    p = visita.vai('idea-specchio', 300)
    assert p.locator('#idea h1').inner_text()
    visita.vai('componi')
    p.click('#lingua')
    p.wait_for_selector('html[lang=en] body[data-pronto]')
    assert p.locator('#elenco .tile').count() > 200
    servitore.shutdown()
    assert any(r.startswith(f'{versione}/lingue/en/') for r in richieste)
    fuori = [
        r for r in richieste if r.removeprefix('en/').startswith(('js/', 'css/', 'dati/', 'caratteri/', 'lingue/'))
    ]
    assert not fuori and any(r.startswith(f'{versione}/js/idee/') for r in richieste), fuori
    # Only what readers need goes on line, and nothing leads outside the folder.
    ammessi = {
        'index.html',
        'manifest.webmanifest',
        'en',
        'v',
        'immagini',
        'latex',
        'LICENSE',
        'LICENSE.md',
        'NOTICE.md',
    }
    assert {x.name for x in cartella.iterdir()} == ammessi
    assert {x.name for x in (cartella / versione).iterdir()} == {'js', 'css', 'dati', 'caratteri', 'lingue'}
    assert not any(x.is_symlink() for x in cartella.rglob('*'))
