"""The site in a real browser: a local server for the whole run, a new visitor for every test.

A test fails also when the page writes an error in the console or asks something of another site. Pictures are taken only if the variable
VINYASA_FOTO names a folder.
"""

import functools
import http.server
import os
import threading
from pathlib import Path

import pytest
from playwright.sync_api import sync_playwright

RADICE = Path(__file__).resolve().parents[2]


class Servitore(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.mjs': 'text/javascript'}

    def log_message(self, *_):
        pass


@pytest.fixture(scope='session')
def sito():
    servitore = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Servitore, directory=RADICE))
    threading.Thread(target=servitore.serve_forever, daemon=True).start()
    yield f'http://127.0.0.1:{servitore.server_port}/'
    servitore.shutdown()


@pytest.fixture(scope='session')
def browser():
    with sync_playwright() as p:
        b = p.chromium.launch()
        yield b
        b.close()


class Visita:
    """A page of the site, with the few gestures that every test needs."""

    def __init__(self, contesto, sito, nome):
        self.p = contesto.new_page()
        self.sito = sito
        self.nome = nome
        self.errori = []
        self.solo_interne = True
        self.p.on('pageerror', lambda e: self.errori.append(str(e)))
        self.p.on('console', lambda m: self.errori.append(m.text) if m.type == 'error' else None)
        self.p.on('request', self.controlla)

    def controlla(self, richiesta):
        """The site asks nothing of other sites."""
        origine = '/'.join(self.sito.split('/')[:3])
        if self.solo_interne and not richiesta.url.startswith((f'{origine}/', 'blob:', 'data:')):
            self.errori.append(f'request to {richiesta.url}')

    def vai(self, indirizzo, attesa=120):
        """Goes to an address of the site. The first time the page is loaded, then only the hash changes."""
        self.p.goto(f'{self.sito}#{indirizzo}')
        self.p.wait_for_selector('body[data-pronto]')
        self.p.wait_for_timeout(attesa)
        return self.p

    def foto(self, nome, **k):
        cartella = os.environ.get('VINYASA_FOTO')
        if cartella:
            Path(cartella).mkdir(parents=True, exist_ok=True)
            self.p.screenshot(path=f'{cartella}/{self.nome}_{nome}.png', **k)


@pytest.fixture
def nuova_visita(browser, sito):
    aperte, contesti = [], []

    def crea(nome='pc', **opzioni):
        opzioni = {'viewport': {'width': 1280, 'height': 860}, 'locale': 'it-IT', **opzioni}
        contesto = browser.new_context(**opzioni)
        contesti.append(contesto)
        visita = Visita(contesto, sito, nome)
        aperte.append(visita)
        return visita

    yield crea
    errori = [e for v in aperte for e in v.errori]
    for c in contesti:
        c.close()
    assert not errori, errori


@pytest.fixture
def visita(nuova_visita):
    return nuova_visita()


@pytest.fixture
def telefono(nuova_visita):
    return nuova_visita(
        'telefono', viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True, device_scale_factor=2
    )


@pytest.fixture
def compositore(visita):
    """The composer with «Pratica breve» open: thirty asanas."""
    p = visita.vai('sequenze')
    p.get_by_role('link', name='Pratica breve').click()
    p.wait_for_selector('.row .tile')
    assert p.locator('.row .tile').count() == 30
    return visita
