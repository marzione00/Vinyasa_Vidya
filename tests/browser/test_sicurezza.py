"""Attacks tried on the real site: hostile links and files, a page that frames it, a spoilt archive."""

import base64
import functools
import http.server
import json
import threading
import zlib

from conftest import Servitore

OSTILE = '<img src=x onerror="window.colpito=1"><svg onload="window.colpito=1"><script>window.colpito=1</script>'


def in_link(dati):
    c = zlib.compressobj(wbits=-15)
    testo = c.compress(json.dumps(dati).encode()) + c.flush()
    return base64.urlsafe_b64encode(testo).decode().rstrip('=')


def sequenza(testo):
    asana = {'k': 'padmasana', 'u': 'r', 'r': 5, 'l': 'n', 'n': testo}
    campi = dict.fromkeys(['titolo', 'sottotitolo', 'autore', 'epigrafe', 'fonte', 'nota'], testo)
    return campi | {'v': 1, 'ritmo': 5, 'sezioni': [{'t': testo, 'n': 2, 'x': testo, 'a': [asana] * 5}]}


def test_un_testo_ostile_rimane_testo(visita):
    p = visita.vai('sequenza=' + in_link(sequenza(OSTILE)), 400)
    assert p.input_value('#titolo').startswith('<img src=x')
    p.locator('.row .tile').first.click()
    for scheda in p.locator('#schede-documento [role=tab]').all():
        scheda.click()
        p.wait_for_timeout(200)
    for indirizzo in ('lettura-mia', 'home', 'sequenze', 'componi'):
        visita.vai(indirizzo, 200)
    p.locator('#schede-studio [data-scheda=file]').click()
    with p.expect_download() as scaricato:
        p.click('#pdf')
    assert scaricato.value.suggested_filename == 'img_src_x_onerror_window_colpito_1_svg_onload_window_colpito.pdf'
    contenuto = scaricato.value.path().read_bytes()
    assert not any(x in contenuto for x in (b'/JavaScript', b'/OpenAction', b'/URI', b'/Launch', b'/EmbeddedFile'))
    assert p.evaluate('window.colpito') is None
    assert p.locator('img[src=x], [onerror], [onload], body script').count() == 0


def test_un_file_ostile(visita, tmp_path):
    p = visita.vai('componi')
    prima = p.locator('#mie li').count()
    for nome, testo in {
        'vuoto.json': '',
        'elenco.json': '[' * 100_000,
        'altro.json': '{"sezioni": 3}',
        'grande.json': '{"sezioni": [], "nota": "' + 'a' * 2_100_000 + '"}',
    }.items():
        (tmp_path / nome).write_text(testo)
        p.set_input_files('#file', tmp_path / nome)
        p.wait_for_timeout(150)
        assert 'non contiene una sequenza' in p.inner_text('.toast'), nome
    assert p.locator('#mie li').count() == prima


def test_la_politica_ferma_il_codice_estraneo(visita):
    """Even if some text became markup, the browser would refuse to run it or to send data elsewhere."""
    p = visita.vai('home')
    esiti = p.evaluate("""async () => {
      const prova = f => { try { f(); return 'passato'; } catch (e) { return e.name; } };
      const out = {
        markup: prova(() => { document.body.innerHTML = '<b>x</b>'; }),
        politica: prova(() => trustedTypes.createPolicy('mia', {createHTML: x => x})),
      };
      const s = document.createElement('button');
      out.attributo = prova(() => s.setAttribute('onclick', 'window.colpito = 1'));
      const codice = document.createElement('script');
      out.blocco = prova(() => { codice.textContent = 'window.colpito = 1'; document.body.append(codice); });
      // later, because the browser grants eval to the code of the test itself
      out.valuta = await new Promise(si => setTimeout(() => si(prova(() => window.eval('1')))));
      out.fuori = await fetch('https://example.com/').then(() => 'passato', e => e.name);
      out.immagine = await new Promise(si => {
        const i = new Image();
        i.onload = () => si('passato');
        i.onerror = () => si('ferma');
        i.src = 'https://example.com/x.png';
      });
      return out;
    }""")
    assert esiti.pop('valuta') in ('EvalError', 'TypeError')
    assert esiti.pop('immagine') == 'ferma'
    assert set(esiti) == {'markup', 'politica', 'attributo', 'blocco', 'fuori'}
    assert set(esiti.values()) == {'TypeError'}, esiti
    assert p.evaluate('window.colpito') is None
    visita.errori.clear()  # the refusals are written in the console


def test_dentro_un_altro_sito_rimane_inattivo(visita, tmp_path):
    (tmp_path / 'index.html').write_text(f'<iframe src="{visita.sito}#componi" width=900 height=600></iframe>')
    altro = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Servitore, directory=tmp_path))
    threading.Thread(target=altro.serve_forever, daemon=True).start()
    visita.solo_interne = False
    visita.p.goto(f'http://127.0.0.1:{altro.server_port}/')
    dentro = visita.p.frame_locator('iframe')
    dentro.locator('#cornice').wait_for()
    visita.p.wait_for_timeout(500)
    assert dentro.locator('body[data-pronto]').count() == 0
    altro.shutdown()


def test_un_archivio_rovinato_non_impedisce_l_avvio(visita):
    p = visita.vai('home')
    for valore in ('{', 'null', '3', '[]', '{"__proto__": {"q": 1}, "a": {"q": {"sezioni": [null]}}}', '"x"'):
        p.evaluate(
            """v => { for (const k of ['sequenze', 'attiva', 'percorso', 'tema']) localStorage.setItem('vinyasa-' + k, v); }""",
            valore,
        )
        p.reload()
        p.wait_for_selector('body[data-pronto]')
        visita.vai('componi')
        assert p.input_value('#titolo'), valore
        visita.vai('sequenze')
