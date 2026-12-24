"""Addresses already shared keep working, including those of earlier versions and those that lead nowhere."""

import pytest

VISTE = {
    '': 'home',
    'home': 'home',
    'tempo-tuo': 'home',
    'pratica': 'sequenze',
    'studia': 'lezioni',
    'letture-fisica': 'letture',
    'lettura-serie-1': 'lettura',
    'lettura-mia': 'lettura',
    'idea-noether': 'idea',
    'asana-padmasana': 'asana',
    'lezione-storia': 'lezione',
    'sequenza-breve': 'sequenze',
    'crediti': 'crediti',
    # unknown names lead to the entry page
    'lettura-serie-3': 'home',
    'idea-inesistente': 'home',
    'asana-__proto__': 'home',
    'constructor': 'home',
    'constructor-x': 'home',
    'sequenza=non-valida': 'home',
}


@pytest.mark.parametrize('indirizzo,vista', VISTE.items())
def test_indirizzo(visita, indirizzo, vista):
    p = visita.vai(indirizzo)
    assert p.evaluate('document.body.dataset.vista') == vista
    assert p.locator('main:visible').count() == 1


def test_vince_l_ultima_pagina_chiesta(visita):
    """A page that is still loading must not cover the one asked for after it."""
    p = visita.vai('idee')
    p.route('**/idee/informatica/omega.mjs', lambda r: (p.wait_for_timeout(300), r.continue_())[1])
    p.evaluate('location.hash = "idea-omega"')
    p.evaluate('location.hash = "crediti"')
    p.wait_for_timeout(700)
    assert p.evaluate('document.body.dataset.vista') == 'crediti'
