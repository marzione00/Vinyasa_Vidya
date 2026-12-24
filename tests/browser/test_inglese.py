"""The English pages: no text left in Italian, nothing out of the screen, the same addresses."""

import re

import pytest

PAGINE = [
    'home', 'letture', 'idee', 'repertorio', 'sequenze', 'lezioni', 'testi', 'crediti', 'componi', 'lettura-mia',
    'asana-kapotasana', 'asana-paschimottanasana', 'asana-trianga-mukhaikapada-paschimottanasana', 'asana-dhyana',
]  # fmt: skip
ITALIANO = re.compile(
    r'\b(?:che|con|dei|del|della|delle|degli|di|gli|il|le|nella|nel|dalla|più|perché|una|sono|è|ogni|da|seduti|assunta|ripetuto|bit di)\b',
    re.I,
)
MANCANTI = "async () => [...(await import(new URL('../js/nucleo/lingua.mjs', location.href))).mancanti]"


@pytest.fixture
def inglese(visita):
    visita.sito += 'en/'
    return visita


def elenco(p, scatola):
    return p.eval_on_selector_all(f'{scatola} a', 'v => v.map(a => a.getAttribute("href").slice(1))')


def test_ogni_pagina_e_in_inglese(inglese):
    p = inglese.vai('idee')
    p.set_viewport_size({'width': 390, 'height': 844})
    altre = elenco(p, '#elenco-idee') + elenco(p, '#atlante') + elenco(p, '#indice')
    assert len(altre) > 55
    for pagina in PAGINE + altre:
        inglese.vai(pagina, 200)
        testo = p.inner_text('main:visible')
        assert not (m := ITALIANO.search(testo)), (pagina, testo[max(0, m.start() - 40) : m.end() + 40])
        assert p.evaluate('document.documentElement.scrollWidth') <= 390, pagina
        inglese.foto(f'en_{pagina}', full_page=True)
    assert p.evaluate(MANCANTI) == []
    assert p.evaluate('document.documentElement.lang') == 'en'
    assert p.title().endswith('Vinyāsa Vidyā')


def test_comporre_e_stampare_in_inglese(inglese):
    p = inglese.vai('sequenze')
    p.get_by_role('link', name='Short practice').click()
    p.wait_for_selector('.row .tile')
    p.fill('#cerca', 'triangle')
    assert p.locator('#elenco .tile').count() >= 2
    p.locator('.row .tile').first.click()
    for scheda in p.locator('#schede-documento [role=tab]').all():
        scheda.click()
        p.wait_for_timeout(150)
        assert not ITALIANO.search(p.inner_text('#pannello')), scheda.inner_text()
    with p.expect_download() as scaricato:
        p.click('#pdf')
    assert scaricato.value.suggested_filename.endswith('.pdf')
    assert p.evaluate(MANCANTI) == []


def test_cambio_di_lingua(visita):
    p = visita.vai('idea-luce', 300)
    p.click('#lingua')
    p.wait_for_selector('html[lang=en] body[data-pronto]')
    p.wait_for_selector('#idea h1')
    assert p.inner_text('#idea h1') == 'Time dilation'
    p.click('#lingua')
    p.wait_for_selector('html[lang=it] body[data-pronto]')
    p.wait_for_selector('#idea h1')
    assert p.inner_text('#idea h1') == 'La dilatazione del tempo'


def test_testata_su_schermi_stretti(telefono):
    base = telefono.sito
    for lingua in ('', 'en/'):
        telefono.sito = base + lingua
        for larghezza in (390, 360, 320):
            telefono.p.set_viewport_size({'width': larghezza, 'height': 700})
            p = telefono.vai('home')
            telefono.foto(f'testata_{lingua[:2]}_{larghezza}')
            assert p.evaluate('document.documentElement.scrollWidth') <= larghezza
            marchio, tasti = p.locator('.brand').bounding_box(), p.locator('.switches').bounding_box()
            assert abs(marchio['y'] - tasti['y']) < 20, (lingua, larghezza, 'on two lines')
