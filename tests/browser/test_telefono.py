"""The site on a narrow screen with touch."""

PAGINE = [
    'home', 'repertorio', 'crediti', 'componi', 'sequenze', 'lezioni', 'lezione-nomi', 'lezione-serie', 'testi',
    'asana-trianga-mukhaikapada-paschimottanasana', 'letture', 'lettura-serie-1', 'lettura-surya-a', 'idee',
]  # fmt: skip


def test_nessuna_pagina_esce_dallo_schermo(telefono):
    p = telefono.vai('idee')
    idee = p.eval_on_selector_all('#elenco-idee a', 'v => v.map(a => a.getAttribute("href").slice(1))')
    for pagina in PAGINE + idee:
        telefono.vai(pagina, 200)
        assert p.evaluate('document.documentElement.scrollWidth') <= 390, pagina
        telefono.foto(pagina)


def test_schermi_piu_stretti(telefono):
    for larghezza in (360, 320):
        telefono.p.set_viewport_size({'width': larghezza, 'height': 700})
        for pagina in ('repertorio', 'sequenze', 'componi', 'asana-paschimottanasana'):
            p = telefono.vai(pagina, 200)
            assert p.evaluate('document.documentElement.scrollWidth') <= larghezza, (pagina, larghezza)


def test_componi_con_il_dito(telefono):
    p = telefono.vai('sequenze')
    p.get_by_role('link', name='Pratica breve').click()
    p.wait_for_selector('.row .tile')
    p.click('.areas-bar button >> nth=0')
    p.locator('#elenco .tile').nth(7).click()
    assert p.locator('.row .tile').count() == 31
    p.click('.areas-bar button >> nth=1')
    p.locator('.row .tile').nth(3).click()
    assert p.evaluate("document.getElementById('componi').dataset.area") == 'documento'
    assert p.locator('#pannello .chosen').is_visible()
