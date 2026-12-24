"""The composer: insertion, dragging, history, panels, printing, practice, links."""

import re
from pathlib import Path

CAMPIONI = Path(__file__).resolve().parents[1] / 'campioni'


def nomi(p):
    return p.locator('.row .tile > span:nth-of-type(1)').all_inner_texts()


def scheda(p, nome):
    p.get_by_role('tab', name=nome).click()


def test_cerca_inserisci_annulla(compositore):
    p = compositore.p
    p.fill('#cerca', 'triangolo')
    assert p.locator('#elenco .tile').count() == 2
    p.fill('#cerca', 'sirsasana ii')
    assert p.locator('#elenco .tile').count() == 1
    prima = nomi(p)
    p.locator('.row .tile').nth(12).click()
    p.locator('#elenco .tile').click()
    assert len(nomi(p)) == 31 and nomi(p)[13] != prima[13]
    p.click('#annulla')
    assert nomi(p) == prima
    p.click('#ripeti')
    assert len(nomi(p)) == 31


def test_tastiera(compositore):
    p = compositore.p
    prima = nomi(p)
    p.locator('.row .tile').nth(15).click()
    p.keyboard.press('Alt+ArrowRight')
    assert nomi(p)[16] == prima[15]
    p.keyboard.press('Delete')
    assert len(nomi(p)) == 29
    p.keyboard.press('Control+z')
    p.keyboard.press('Control+z')
    assert nomi(p) == prima
    p.keyboard.press('Control+Shift+z')
    assert nomi(p)[16] == prima[15]


def test_trascina(compositore):
    p = compositore.p
    p.evaluate("document.querySelectorAll('.section')[1].scrollIntoView()")
    prima = nomi(p)
    a = p.locator('.row .tile').nth(1).bounding_box()
    z = p.locator('.row .tile').nth(3).bounding_box()
    p.mouse.move(a['x'] + 50, a['y'] + 50)
    p.mouse.down()
    p.mouse.move(a['x'] + 80, a['y'] + 55, steps=4)
    p.mouse.move(z['x'] + 90, z['y'] + 50, steps=6)
    compositore.foto('trascina')
    p.mouse.up()
    dopo = nomi(p)
    assert dopo[3] == prima[1] and sorted(dopo) == sorted(prima)
    # from the repertoire
    p.evaluate("document.getElementById('tavolo').scrollTop = 0")
    p.fill('#cerca', 'kapotasana')
    e = p.locator('#elenco .tile').last.bounding_box()
    z = p.locator('.row .tile').nth(0).bounding_box()
    p.mouse.move(e['x'] + 40, e['y'] + 40)
    p.mouse.down()
    p.mouse.move(e['x'] + 70, e['y'] + 45, steps=4)
    p.mouse.move(z['x'] + 5, z['y'] + 50, steps=8)
    p.mouse.up()
    assert len(nomi(p)) == 31
    p.wait_for_timeout(80)
    p.click('#annulla')
    p.click('#annulla')
    assert nomi(p) == prima


def test_parti(compositore):
    p = compositore.p
    parti = p.locator('.section')
    n = parti.count()
    p.click('#parte')
    assert parti.count() == n + 1 and p.locator('.section .hint').count() == 1
    p.keyboard.type('Pranayama')
    assert p.locator('.section header input[type=text]').last.input_value() == 'Pranayama'
    p.get_by_role('button', name='Sposta in su Nuova parte').click()
    assert p.locator('.section header input[type=text]').nth(n - 1).input_value() == 'Pranayama'
    p.get_by_role('button', name='Togli la parte Pranayama').click()
    assert parti.count() == n
    p.locator('.toast button').click()
    assert parti.count() == n + 1


def test_pannelli(compositore):
    p = compositore.p
    p.locator('.row .tile').nth(13).click()
    p.locator('#pannello textarea').fill('Il ginocchio resta sopra la caviglia.')
    assert p.locator('.row .tile .m').count() >= 1
    p.get_by_label('Si misura in').select_option('m')
    p.get_by_role('spinbutton', name='Minuti').fill('2')
    assert '2 min' in p.locator('.row .tile').nth(13).inner_text()
    scheda(p, 'Equilibrio')
    assert p.locator('.bars li').count() > 3
    osservazione = p.locator('.remarks button').first
    if osservazione.count():
        osservazione.click()
        assert len(nomi(p)) == 31
        p.click('#annulla')
    scheda(p, 'Letture')
    assert p.locator('#pannello .touch').count() == 30
    p.locator('#pannello .touch').nth(2).click()
    assert p.locator('.row [aria-pressed=true]').get_attribute('data-i') == '1'
    for lettura in ('Moto', 'Molecola', 'Dimostrazione', 'Messaggio'):
        p.locator('#pannello .chips').get_by_role('button', name=lettura).click()
        p.wait_for_selector('#pannello .readouts')
        compositore.foto(f'pannello_{lettura}')


def test_stampa(compositore, tmp_path):
    p = compositore.p
    scheda(p, 'Testi')
    for etichetta, valore in {
        'Sottotitolo': 'Per il gruppo del mattino',
        'Insegnante o autore': 'Marzio De Corato',
        'Epigrafe': 'La posizione è stabile e comoda.',
        'Fonte dell’epigrafe': 'Patañjali, Yogasūtra II, 46',
        'Nota finale': 'Resta in Śavāsana almeno cinque minuti.',
    }.items():
        p.get_by_label(etichetta, exact=True).fill(valore)
    scheda(p, 'Anteprima')
    p.wait_for_selector('.preview svg')
    for formato in ('scheda', 'commentata', 'partitura', 'figure'):
        p.get_by_label('Formato').select_option(formato)
        compositore.foto(f'anteprima_{formato}')
        with p.expect_download() as d:
            p.locator('#pannello .primary').click()
        file = tmp_path / f'{formato}.pdf'
        d.value.save_as(file)
        contenuto = file.read_bytes()
        assert contenuto.startswith(b'%PDF-') and contenuto.rstrip().endswith(b'%%EOF')
        assert len(re.findall(rb'/Type\s*/Page\b', contenuto)) == p.locator('.preview svg').count()
    with p.expect_download() as d:
        p.get_by_role('button', name='Sorgente LaTeX').click()
    testo = Path(d.value.path()).read_text(encoding='utf8')
    assert '\\usepackage{vinyasa}' in testo and 'Patañjali' in testo


def test_pratica_guidata(compositore):
    p = compositore.p
    p.click('#pratica')
    p.wait_for_selector('.practice')
    p.get_by_role('button', name='Comincia').click()
    p.wait_for_timeout(700)
    assert 'Respiro 1 di 10' in p.inner_text('.count')
    posto = p.locator('.practice .stand').bounding_box()
    figura = p.locator('.practice .stand svg').bounding_box()
    assert figura['height'] <= posto['height']
    p.get_by_role('button', name='Pausa').click()
    p.get_by_role('button', name='Successiva').click()
    assert 'Respiro' not in p.inner_text('.practice .now')


def test_archivio(compositore):
    p = compositore.p
    p.reload()
    p.wait_for_selector('.row .tile')
    assert len(nomi(p)) == 30 and p.input_value('#titolo') == 'Pratica breve'
    scheda(p, 'File')
    prima = p.locator('#mie li').count()
    p.locator('#mie').get_by_role('button', name='Duplica').first.click()
    assert p.locator('#mie li').count() == prima + 1 and '(copia)' in p.input_value('#titolo')
    p.locator('#mie [aria-current=true]').get_by_role('button', name='Elimina').click()
    assert p.locator('#mie li').count() == prima
    p.locator('.toast button').click()
    assert p.locator('#mie li').count() == prima + 1
    p.click('#cancella')
    assert p.input_value('#titolo') == 'Nuova sequenza'
    p.locator('.toast button').click()
    assert p.locator('#mie li').count() == prima + 1


def test_file_della_versione_1(compositore):
    p = compositore.p
    scheda(p, 'File')
    p.click('#nuova')
    p.set_input_files('#file', CAMPIONI / 'sequenza-v1.json')
    p.wait_for_selector('.row .tile')
    assert len(nomi(p)) == 30
    p.set_input_files('#file', {'name': 'x.json', 'mimeType': 'application/json', 'buffer': b'{"altro": 1}'})
    p.wait_for_selector('.toast:has-text("non contiene una sequenza")')


def test_collegamento(compositore, telefono):
    p = compositore.p
    scheda(p, 'File')
    p.click('#link')
    p.wait_for_selector('#link-testo:visible')
    m = telefono.p
    m.goto(p.input_value('#link-testo'))
    m.wait_for_selector('.row .tile')
    assert nomi(m) == nomi(p)


def test_collegamento_della_versione_1(visita):
    testo = (CAMPIONI / 'collegamento-v1.txt').read_text().strip()
    p = visita.vai(f'sequenza={testo}')
    assert len(nomi(p)) == 30 and p.input_value('#titolo') == 'Pratica breve'


def test_movimenti_nel_compositore(visita):
    p = visita.vai('asana-janu-sirsasana')
    p.get_by_role('button', name='Trasferisci questi movimenti').click()
    p.wait_for_selector('.row .tile')
    assert len(nomi(p)) == 22


def test_tema(visita):
    p = visita.vai('home')
    p.click('#theme')
    assert p.evaluate('document.documentElement.dataset.theme') == 'chiaro'
    p.reload()
    p.wait_for_selector('body[data-pronto]')
    assert p.evaluate('document.documentElement.dataset.theme') == 'chiaro'
    assert p.inner_text('#theme') == 'Tema scuro'
    visita.foto('chiaro')


def test_il_contenuto_ostile_resta_testo(visita):
    p = visita.vai('home')
    collegamento = p.evaluate("""async () => {
      const {inLink} = await import('/js/nucleo/scambio.mjs');
      const a = [{k: 'padmasana', r: -5, u: 'r', n: '<script>1</script>'}, {k: '__proto__'}, {k: 'inesistente'}];
      return inLink({titolo: '<img src=x onerror=alert(1)>', sezioni: [{t: '<b>x</b>', n: 1e9, a}]});
    }""")
    visita.vai(collegamento.split('#')[1])
    assert p.locator('.row .tile').count() == 1
    assert p.locator('#componi img, #componi b').count() == 0
    assert p.input_value('.section header input[type=number]') == '108'
