"""The pages to read: entry, repertoire, cards, readings, ideas, sequences, lessons."""

import re

IMPRONTA = """() => {
  const c = document.getElementById('saluto');
  const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
  let s = 0;
  for (let i = 3; i < d.length; i += 97) s = (s * 31 + d[i]) >>> 0;
  return s;
}"""
GUASTI = re.compile(r'NaN|undefined|Infinity|\[object|\[\[')


def indirizzi(p, elenco):
    return p.eval_on_selector_all(f'{elenco} a', 'v => v.map(a => a.getAttribute("href").slice(1))')


def test_apertura(visita):
    p = visita.vai('home', 300)
    visita.foto('home', full_page=True)
    prima = p.evaluate(IMPRONTA)
    p.wait_for_timeout(400)
    assert p.evaluate(IMPRONTA) != prima, 'la figura si muove'
    p.click('#ferma-saluto')
    ferma = p.evaluate(IMPRONTA)
    p.wait_for_timeout(300)
    assert p.evaluate(IMPRONTA) == ferma, 'la figura si ferma'
    p.locator('#spartito .touch').nth(6).click()
    p.wait_for_timeout(100)
    assert p.inner_text('#posa') == 'Adho Mukha Śvānāsana'
    assert p.evaluate(IMPRONTA) != ferma
    for i in range(5):
        p.locator('#lenti button').nth(i).click()
        p.wait_for_timeout(100)
        assert p.locator('#spartito svg').count() >= 1
        visita.foto(f'lente_{i}')
    assert p.locator('#porte li').count() == 4
    assert p.locator('#idee-casa li').count() == 4
    p.locator('#tempi button').last.click()
    assert 'Prima serie completa' in p.inner_text('#proposta')


def test_repertorio(visita):
    p = visita.vai('repertorio')
    figure = p.locator('#famiglie .gallery li')
    assert figure.count() == 222
    p.select_option('#r-serie', '2')
    p.select_option('#r-evita', 'i')
    assert 0 < figure.count() < 30
    p.select_option('#r-serie', '')
    p.select_option('#r-evita', '')
    p.fill('#r-cerca', 'warrior')
    assert figure.count() >= 4


def test_ogni_scheda(visita):
    p = visita.vai('repertorio')
    schede = indirizzi(p, '#famiglie .gallery')
    pronta = 'h => document.querySelector("#asana .turn") && document.body.dataset.vista === "asana" && location.hash === "#" + h'
    for k in schede:
        p.evaluate('h => { location.hash = h; }', k)
        p.wait_for_function(pronta, arg=k)
        assert not GUASTI.search(p.inner_text('#asana')), k
    p = visita.vai('asana-marichyasana-d')
    assert 'Marīcyāsana D' in p.title()
    visita.foto('scheda', full_page=True)


def test_letture(visita):
    p = visita.vai('letture')
    letture = indirizzi(p, '#atlante')
    assert len(letture) == 17
    visita.foto('letture', full_page=True)
    for k in letture:
        visita.vai(k)
        # Four readings and the score: those that say little are listed at the end.
        assert p.locator('#lettura .reading').count() + p.locator('#lettura .mute li').count() == 5, k
        assert p.locator('#lettura .verdict > div').count() == 3, k
        assert not GUASTI.search(p.inner_html('#lettura')), k
        visita.foto(k, full_page=True)
    visita.vai('letture-matematica')
    assert 0 < p.locator('#atlante li').count() < 17


def test_ogni_idea(visita):
    p = visita.vai('idee')
    idee = indirizzi(p, '#elenco-idee')
    assert len(idee) >= 32
    visita.foto('idee', full_page=True)
    for k in idee:
        visita.vai(k, 250)
        assert p.locator('#idea .trial').count() == 1, k
        assert p.locator('#idea .trial .reading-line').inner_text(), k
        assert p.locator('#idea .prose .qed').count() >= 1, k
        assert not GUASTI.search(p.inner_html('#idea')), k
        visita.foto(k, full_page=True)


def test_esperimenti_con_le_mani(visita):
    p = visita.vai('idea-scacchiera', 250)
    riga = p.locator('#idea .reading-line')
    p.get_by_role('button', name='Ricopri').click()
    assert 'Differenza 2' in riga.inner_text()
    p.get_by_role('button', name='Rimuovi le tessere').click()
    p.locator('.chess button').nth(0).click()
    p.locator('.chess button').nth(1).click()
    assert 'Tessere 1 ' in riga.inner_text()
    visita.vai('idea-ordine', 250)
    p.get_by_role('button', name='Padmāsana').click()
    assert 'ciclo' in riga.inner_text()
    assert p.get_by_role('button', name='Apri nel compositore').is_disabled()


def test_sequenze_e_percorso(visita):
    p = visita.vai('sequenze')
    righe = p.locator('#gruppi li')
    assert righe.count() == 17
    p.select_option('#s-livello', '3')
    assert righe.count() == 2
    p.select_option('#s-tema', 'riposo')
    assert righe.count() == 0
    p.locator('#tappe button').nth(3).click()
    assert 'Tutte le posizioni in piedi' in p.inner_text('#tappa')
    p.check('.reach input')
    assert p.locator('#tappe .done').count() == 4
    p.uncheck('.reach input')
    assert p.locator('#tappe .done').count() == 3


def test_lezioni_e_testi(visita):
    p = visita.vai('lezioni')
    lezioni = indirizzi(p, '#indice')
    assert len(lezioni) == 11
    for k in lezioni:
        visita.vai(k)
        assert p.locator('#lezione .sources a').count() >= 1, k
        assert not GUASTI.search(p.inner_text('#lezione')), k
        visita.foto(k, full_page=True)
    visita.vai('testi')
    assert p.locator('.texts li').count() > 15
