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
    servitore.shutdown()
    fuori = [r for r in richieste if r.startswith(('js/', 'css/', 'dati/', 'caratteri/'))]
    assert not fuori and any(r.startswith(f'{versione}/js/idee/') for r in richieste), fuori
