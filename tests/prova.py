"""Checks the site in a real browser: python3 tests/prova.py [output folder]. Needs playwright."""
import http.server, threading, functools, os, sys, json
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); OUT = sys.argv[1] if len(sys.argv) > 1 else None
class H(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.mjs': 'text/javascript'}
    def log_message(s, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
U = f'http://127.0.0.1:{srv.server_port}/'; errori = []
def foto(p, n, **k):
    if OUT: p.screenshot(path=f'{OUT}/{n}.png', **k)
with sync_playwright() as w:
    b = w.chromium.launch(); c = b.new_context(viewport=dict(width=1280, height=860), accept_downloads=True); p = c.new_page()
    p.on('pageerror', lambda e: errori.append(str(e))); p.on('console', lambda m: errori.append(m.text) if m.type == 'error' else None)
    p.goto(U); p.wait_for_selector('body[data-pronto]'); foto(p, 'home', full_page=True)
    # the moving figure: it moves, it stops, a place on the score sets the pose
    impronta = lambda: p.evaluate("(() => { const c = document.getElementById('saluto'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let s = 0; for (let i = 3; i < d.length; i += 97) s = (s * 31 + d[i]) >>> 0; return s; })()")
    p.wait_for_timeout(300); x1 = impronta(); p.wait_for_timeout(400); assert impronta() != x1; p.click('#ferma-saluto'); x1 = impronta(); p.wait_for_timeout(300); assert impronta() == x1
    p.locator('#spartito .touch').nth(6).click(); p.wait_for_timeout(100); assert p.inner_text('#posa') == 'Adho Mukha Śvānāsana' and impronta() != x1; foto(p, 'home_adho')
    assert p.locator('#porte li').count() == 4 and p.locator('#tempi button').count() == 5; p.locator('#tempi button').last.click(); assert 'Prima serie completa' in p.inner_text('#proposta'); p.locator('#tempi button').nth(1).click()
    p.goto(U + '#repertorio'); p.wait_for_timeout(200); foto(p, 'repertorio'); assert p.locator('#famiglie .gallery li').count() == 222
    p.goto(U + '#repertorio'); p.wait_for_timeout(100); p.select_option('#r-serie', '2'); p.select_option('#r-evita', 'i'); assert 0 < p.locator('#famiglie .gallery li').count() < 30; p.select_option('#r-serie', ''); p.select_option('#r-evita', ''); p.fill('#r-cerca', 'warrior'); assert p.locator('#famiglie .gallery li').count() >= 4
    # the readings: every page draws four of them, with sound numbers
    p.goto(U + '#home'); p.wait_for_timeout(200)
    for i, x in enumerate(('partitura', 'moto', 'molecola', 'dimostrazione', 'messaggio')): p.locator('#lenti button').nth(i).click(); p.wait_for_timeout(250); foto(p, 'lente_' + x)
    p.goto(U + '#letture'); p.wait_for_timeout(150); foto(p, 'letture', full_page=True); L = p.eval_on_selector_all('#atlante a', 'v => v.map(a => a.getAttribute("href"))'); assert len(L) == 17; p.goto(U + '#letture-matematica'); p.wait_for_timeout(100); assert 0 < p.locator('#atlante li').count() < 17
    for k in L: p.goto(U + k); p.wait_for_function('() => document.querySelectorAll("#lettura .reading").length + document.querySelectorAll("#lettura .mute li").length === 5'); assert p.locator('#lettura .verdict > div').count() == 3 and p.locator('#lettura .marks .grade').count() == 1; assert 'NaN' not in p.inner_html('#lettura') and 'undefined' not in p.inner_html('#lettura') and 'Infinity' not in p.inner_html('#lettura'), k; foto(p, 'x_' + k[9:], full_page=True)
    r = p.evaluate("""async () => { const L = await import('/assets/letture.mjs'), {BLOCCHI} = await import('/assets/blocchi.mjs'), k = id => L.una({sezioni: BLOCCHI.find(b => b.id === id).s}).map(e => e.a.k); return [L.forcina(L.piega(k('surya-a')), 11), L.motivo(k('surya-b')), L.moto({ritmo: 5, sezioni: BLOCCHI.find(b => b.id === 'torsioni').s}).giro]; }""")
    assert r[0] == dict(gambo=4, ansa=3) and r[1]['chiavi'] == ['chaturanga-dandasana', 'urdhva-mukha-svanasana', 'adho-mukha-svanasana'] and len(r[1]['dove']) == 3 and r[2] == 0, r
    r = p.evaluate("""async () => { const L = await import('/assets/letture.mjs'), {BLOCCHI} = await import('/assets/blocchi.mjs'), q = id => ({sezioni: BLOCCHI.find(b => b.id === id).s}), t = id => { const x = L.prova(q(id)); return [x.righe[x.tesi]?.k, x.alto, x.minima.size, x.assunte, x.righe.every((r, i) => r.da.every(j => j < i))]; }; return [t('serie-2'), t('hatha'), t('bihar'), L.somme(q('surya-a')).at(-1).s, BLOCCHI.map(b => t(b.id)[4]).every(Boolean)]; }""")
    assert r[0][:2] == ['kapotasana', 3] and r[1][3] == 13 and r[2][1] == 0 and r[3] == 0 and r[4], r; p.goto(U + '#lettura-surya-b'); p.wait_for_selector('.reading.matematica')
    # proofs and algorithms: the experiments run and the numbers are the known ones
    p.goto(U + '#idee'); p.wait_for_timeout(150); foto(p, 'idee', full_page=True); I = p.eval_on_selector_all('#elenco-idee a', 'v => v.map(a => a.getAttribute("href"))'); assert len(I) == 32 and p.locator('#idee-casa li').count() == 4
    for k in I: p.goto(U + k); p.wait_for_timeout(250); assert p.locator('#idea .trial .reading-line').inner_text() and p.locator('#idea .prose .qed').count() >= 1 and p.locator('#idea .trial').count() == 1 and '[[' not in p.inner_text('#idea') and 'NaN' not in p.inner_html('#idea') and 'undefined' not in p.inner_html('#idea'), k; foto(p, k[1:], full_page=True)
    r = p.evaluate("""async () => { const E = await import('/assets/esperimenti.mjs'), {SCHEDE} = await import('/assets/sequenza.mjs'), {BLOCCHI} = await import('/assets/blocchi.mjs'), {una, piega} = await import('/assets/letture.mjs'), k = una({sezioni: BLOCCHI[0].s}).map(e => e.a.k), a = E.kahn(E.antenati('kapotasana')), b = E.kahn(E.antenati('padmasana')), conta = (n, f) => { let c = 0; for (let i = 0; i < 400; i++) c += E.corsa(n, f); return c; };
      return [E.tempoCaduta(2.8) / E.tempoCaduta(.7), E.euclide(30, 12).mcd, E.tabella(11, (i, j) => k[i] === k[j]).coppie.length, piega(k).length, a.resto.length, a.ordine.every((x, i) => (SCHEDE[x].p ?? []).every(q => a.ordine.indexOf(q) < i)), b.resto.length > 0, conta(6000, false) > conta(6000, true) + 100, E.tabella(5, (i, j) => i === 0 && j === 4).forme]; }""")
    assert abs(r[0] - 2) < 1e-9 and r[1:] == [6, 4, 4, 0, True, True, True, 2], r
    r = p.evaluate("""async () => { const E = await import('/assets/esperimenti.mjs'), g = E.giro(4), coppie = new Set(g.slice(1).map((b, i) => g[i] * 4 + b)), S = E.piano('schiena'), base = S.k.map((_, i) => i), l = o => E.lungo(S.D, o), t = E.turni(8, 'thue'), c = E.grandine(27);
      return [c.length - 1, Math.max(...c), E.contatore(4, 5, 3), E.contatore(4, 3, 3), E.contatore(4, 5, 5), g.length, coppie.size, g[0] === g.at(-1), l(E.heldKarp(S.D)) <= l(E.dueOpt(S.D, base)) + 1e-9, l(E.dueOpt(S.D, base)) < l(base), E.potenze(t, 1), E.potenze(t, 2), E.potenze(E.turni(8, 'alterna'), 1), E.metri(10).length, Math.round(E.critico(10, 109.2) * 10), E.nuclei(E.URANIO).at(-1), E.nuclei('bbbbbbaaaaaaaa').at(-1), Math.round(E.massimo(1, 10)[1] * 1e4), E.traduci('AUGGCUAUCGUUAAAGGUCUGUAA').join(''), E.scomponi(30031).join(), Math.round(E.angoloEquilatero(Math.PI / 2, 'sfera') * 540 / Math.PI), E.angoloEquilatero(2, 'disco') < Math.PI / 3, (() => { const [x, y] = E.fisso(.5, .7, 9, 4), c = .5 * Math.cos(.7), s = .5 * Math.sin(.7); return Math.hypot(c * x - s * y + 9 - x, s * x + c * y + 4 - y) < 1e-9; })()]; }""")
    assert r == [111, 9232, True, True, False, 13, 12, True, True, True, [14, 14], [70, 70], [12, 16], 89, 26, [82, 206], [82, 206], 774, 'MAIVKGL*', '59,509', 270, True, True], r
    r = p.evaluate("""async () => { const E = await import('/assets/esperimenti.mjs'), [a, b] = E.stima(1000), f = [...'¬D(d(x))']; return [String(E.numeroFormula([...'0=0'])), E.leggiFormula(E.numeroFormula(f)).join(''), E.leggiFormula(10n), Math.round(a * 1e4), Math.round(b * 1e4), E.cifre(a, 3), E.cifre(a + 1 / 32, 3), E.destino(7)[0], E.destino(13)[0], E.destino(15), E.stima(0).map(x => Math.round(x * 100))]; }""")
    assert r == ['2430', '¬D(d(x))', None, 8476, 9408, '110', '111', 'corso', 'ciclo', ['fermo', 14], [50, 100]], r
    r = p.evaluate("""async () => { const E = await import('/assets/esperimenti.mjs'), x = E.rapido(1.33), [i, a] = E.viaggio.seni(x), t = E.viaggio.tempo(x, 1.33), seme = s => () => (s = s * 16807 % 2147483647) / 2147483647; const var_ = k => { const o = E.moto(k); return [0, 1, 2, 3].map(j => E.ampiezza(o, j) > 1e-3 * Math.max(1, Math.abs(o[0].g[j]))); };
      const g = E.gas(500, 4, seme(7)); g.urta(8000); const basso = g.H(); g.inverti(); g.urta(8000); const torna = g.H(), tutte = g.e.every(v => v === 4); const accordi = Array.from({length: 16}, (_, n) => [0, 1, 2, 3].map(j => n >> j & 1)).map(r => [[0, 0], [0, 1], [1, 0], [1, 1]].filter(([x, y]) => E.vince(x, y, ...E.accordo(r)(x, y))).length);
      const V = [[1, 4, 6], [0], [2, 3, 7], [0, 1, 2, 3, 4, 5, 6]], F = E.FILE;
      return {luce: Math.abs(i / a - 1.33) < 1e-6 && t < E.viaggio.tempo(x + .5, 1.33) && t < E.viaggio.tempo(x - .5, 1.33), noether: ['vuoto', 'peso', 'centro', 'battito'].map(var_), gamma: E.fattore(.8).toFixed(4), acca: Math.abs(basso - E.Hmin(4)) < .06 && torna === 0 && tutte, ergodico: [E.frazione('deriva', [.1, .2], 2e5), E.frazione('gatto', [.1234, .4321], 2e5)].every(f => Math.abs(f - Math.PI * .09) < .004) && E.frazione('razionale', [.1, .1], 1000) !== E.frazione('razionale', [.02, .02], 1000), bit: E.bitLavoro(300).toExponential(2), accordi: [Math.max(...accordi), Math.min(...accordi)], fotoni: Math.abs(E.partite(2e5, E.fotoni, seme(3)) - Math.cos(Math.PI / 8) ** 2) < .005,
        nofree: V.every(v => Object.keys(E.METODI).every(m => E.precisione(m, v, E.REGOLE8) === .5)), ordinate: E.REGOLE8.filter(E.ordinate).length, meglio: E.precisione('vicino', [1, 4, 6], E.REGOLE8.filter(E.ordinate)), cifre: ['periodo', 'interi', 'pi'].map(k => F[k][1]()).map(s => [s.length, s.slice(0, 6), s.slice(-4)])}; }"""); print(r['meglio'], r['cifre'])
    assert r['luce'] and r['noether'] == [[False] * 4, [False, True, True, False], [True, True, False, False], [True, True, False, True]] and r['gamma'] == '1.6667' and r['acca'] and r['ergodico'] and r['bit'] == '2.87e-21' and r['accordi'] == [3, 1] and r['fotoni'] and r['nofree'] and r['ordinate'] == 16 and r['meglio'] > .8 and all(c[0] == 1000 for c in r['cifre']) and r['cifre'][2][1:] == ['314159', '0198'], r
    p.goto(U + '#idea-scacchiera'); p.wait_for_timeout(150); p.get_by_role('button', name='Riempi').click(); assert 'Differenza 2' in p.inner_text('#idea .reading-line'); p.get_by_role('button', name='Togli').click(); p.locator('.chess button').nth(0).click(); p.locator('.chess button').nth(1).click(); assert 'Tessere 1 ' in p.inner_text('#idea .reading-line')
    p.goto(U + '#idea-ordine'); p.wait_for_timeout(150); p.get_by_role('button', name='Padmāsana').click(); assert 'cerchio' in p.inner_text('#idea .reading-line') and p.get_by_role('button', name='Apri nel compositore').is_disabled()
    # every card, every lesson, the ready sequences
    for k in p.evaluate("fetch('assets/repertorio.json').then(r => r.json()).then(r => r.asana.map(a => a.k))"): p.evaluate('k => { location.hash = "asana-" + k; }', k); p.wait_for_function('k => document.querySelector("#asana .turn") && location.hash === "#asana-" + k && document.body.dataset.vista === "asana"', arg=k)
    p.goto(U + '#asana-marichyasana-d'); p.wait_for_timeout(200); foto(p, 'scheda_asana', full_page=True); assert 'Marīcyāsana D' in p.title()
    p.goto(U + '#lezioni'); p.wait_for_timeout(150); foto(p, 'lezioni', full_page=True); assert p.locator('#indice li').count() == 11
    for k in p.eval_on_selector_all('#indice a', 'v => v.map(a => a.getAttribute("href"))'): p.goto(U + k); p.wait_for_selector('#lezione .sources a'); foto(p, 'l_' + k[9:], full_page=True)
    p.goto(U + '#sequenze'); p.wait_for_timeout(150); foto(p, 'sequenze', full_page=True); assert p.locator('#gruppi li').count() == 17
    p.select_option('#s-livello', '3'); assert p.locator('#gruppi li').count() == 2; p.select_option('#s-tema', 'riposo'); assert p.locator('#gruppi li').count() == 0; p.select_option('#s-livello', ''); assert p.locator('#gruppi li').count() == 2; p.select_option('#s-tema', '')
    p.locator('#tappe button').nth(3).click(); assert 'Tutte le posizioni in piedi' in p.inner_text('#tappa'); p.check('.reach input'); assert p.locator('#tappe .done').count() == 4; foto(p, 'percorso', full_page=True); p.uncheck('.reach input'); assert p.locator('#tappe .done').count() == 3
    p.goto(U + '#testi'); p.wait_for_timeout(100); foto(p, 'testi_fonti', full_page=True); assert p.locator('.texts li').count() > 15
    # the counted movements: as many as the source declares, and they reach the composer
    r = p.evaluate("""async () => { const {movimenti, CONTATE} = await import('/assets/vinyasa.mjs'), S = await (await fetch('/assets/schede.json')).json(); return CONTATE.filter(k => movimenti(k).length !== S[k].v?.[1]); }"""); assert r == ['garbha-pindasana', 'upavistha-konasana', 'urdhva-upavistha-konasana'], r
    p.goto(U + '#asana-janu-sirsasana'); p.get_by_role('button', name='Porta questi movimenti').click(); p.wait_for_selector('.row .tile'); assert p.locator('.row .tile').count() == 22
    p.goto(U + '#sequenze')
    p.get_by_role('link', name='Pratica breve').click(); p.wait_for_selector('.row .tile'); n = p.locator('.row .tile').count(); assert n == 30, n
    foto(p, 'componi')
    # search without diacritics, insertion after the chosen asana, undo
    p.fill('#cerca', 'triangolo'); assert p.locator('#elenco .tile').count() == 2; p.fill('#cerca', 'sirsasana ii'); assert p.locator('#elenco .tile').count() == 1
    p.locator('.row .tile').nth(12).click(); p.locator('#elenco .tile').click(); assert p.locator('.row .tile').count() == n + 1; p.click('#annulla'); assert p.locator('.row .tile').count() == n
    # dragging inside the sequence and from the repertoire
    nomi = lambda: p.locator('.row .tile > span:nth-of-type(1)').all_inner_texts()
    p.evaluate("document.querySelectorAll('.section')[1].scrollIntoView()"); prima = nomi(); a = p.locator('.row .tile').nth(1).bounding_box(); z = p.locator('.row .tile').nth(3).bounding_box()
    p.mouse.move(a['x'] + 50, a['y'] + 50); p.mouse.down(); p.mouse.move(a['x'] + 80, a['y'] + 55, steps=4); p.mouse.move(z['x'] + 90, z['y'] + 50, steps=6); foto(p, 'trascina'); p.mouse.up(); dopo = nomi()
    assert dopo[3] == prima[1] and sorted(dopo) == sorted(prima), (prima[:5], dopo[:5])
    p.evaluate("document.getElementById('tavolo').scrollTop = 0"); p.fill('#cerca', 'kapotasana'); e = p.locator('#elenco .tile').last.bounding_box(); z = p.locator('.row .tile').nth(0).bounding_box()
    p.mouse.move(e['x'] + 40, e['y'] + 40); p.mouse.down(); p.mouse.move(e['x'] + 70, e['y'] + 45, steps=4); p.mouse.move(z['x'] + 5, z['y'] + 50, steps=8); p.mouse.up(); assert len(nomi()) == n + 1
    p.wait_for_timeout(80); p.click('#annulla'); p.click('#annulla'); assert nomi() == prima, [(i, a, b) for i, (a, b) in enumerate(zip(prima, nomi())) if a != b] or (len(prima), len(nomi()))
    p.fill('#cerca', '')
    # details, texts, preview
    p.locator('.row .tile').nth(13).click(); p.locator('#pannello textarea').fill('Il ginocchio resta sopra la caviglia.'); foto(p, 'asana')
    p.get_by_role('tab', name='Equilibrio').click(); p.wait_for_selector('.bars li'); foto(p, 'equilibrio')
    p.get_by_role('tab', name='Letture').click(); p.wait_for_selector('#pannello .score'); assert p.locator('#pannello .touch').count() == n; p.locator('#pannello .touch').nth(2).click(); assert p.locator('.row [aria-pressed=true]').get_attribute('data-i') == '1'; foto(p, 'partitura')
    for x in ('Moto', 'Molecola', 'Dimostrazione', 'Messaggio'): p.locator('#pannello .chips').get_by_role('button', name=x).click(); p.wait_for_selector('#pannello .readouts'); foto(p, 'c_' + x)
    p.locator('#pannello .chips').get_by_role('button', name='Partitura').click()
    p.get_by_role('tab', name='Testi').click()
    for et, v in (('Sottotitolo', 'Per il gruppo del mattino'), ('Insegnante o autore', 'Marzio De Corato'), ('Epigrafe', 'La posizione è stabile e comoda.'), ('Fonte dell’epigrafe', 'Patañjali, Yogasūtra II, 46'), ('Nota finale', 'Resta in Śavāsana almeno cinque minuti.')): p.get_by_label(et, exact=True).fill(v)
    foto(p, 'testi'); p.get_by_role('tab', name='Anteprima').click(); p.wait_for_selector('.preview svg'); p.click('#largo'); p.wait_for_timeout(300); foto(p, 'anteprima', full_page=True)
    for i, f in enumerate(('scheda', 'commentata', 'partitura', 'figure')):
        p.get_by_label('Formato').select_option(f)
        with p.expect_download() as d: p.locator('#pannello .primary').click()
        if OUT: d.value.save_as(f'{OUT}/{f}.pdf')
        if i == 0 and OUT: p.locator('.preview svg').first.screenshot(path=f'{OUT}/scheda_svg.png')
    with p.expect_download() as d: p.get_by_role('button', name='Sorgente LaTeX').click()
    if OUT: d.value.save_as(f'{OUT}/sequenza.tex')
    p.click('#largo')
    # guided practice
    p.click('#pratica'); p.wait_for_selector('.practice'); p.get_by_role('button', name='Comincia').click(); p.wait_for_timeout(700); foto(p, 'pratica'); assert 'Respiro 1 di 10' in p.inner_text('.count'); q1, q2 = p.locator('.practice .stand').bounding_box(), p.locator('.practice .stand svg').bounding_box(); assert q2['height'] <= q1['height']; p.get_by_role('button', name='Pausa').click(); p.click('#largo')
    # link: a second visitor receives the same sequence
    p.get_by_role('tab', name='File').click(); p.click('#link'); p.wait_for_selector('#link-testo:visible'); link = p.input_value('#link-testo'); foto(p, 'file')
    p.reload(); p.wait_for_selector('.row .tile'); assert p.locator('.row .tile').count() == n and p.input_value('#titolo') == 'Pratica breve'
    c2 = b.new_context(viewport=dict(width=390, height=844), has_touch=True, is_mobile=True, device_scale_factor=2); m = c2.new_page(); m.on('pageerror', lambda e: errori.append('m ' + str(e))); m.goto(link); m.wait_for_selector('.row .tile'); assert m.locator('.row .tile').count() == n
    foto(m, 'm_sequenza'); m.click('.areas-bar button >> nth=0'); foto(m, 'm_repertorio'); m.locator('#elenco .tile').nth(7).click(); assert m.locator('.row .tile').count() == n + 1; m.click('.areas-bar button >> nth=1'); m.locator('.row .tile').nth(3).click(); foto(m, 'm_asana')
    m.goto(U + '#home'); m.wait_for_timeout(600); foto(m, 'm_home', full_page=True)
    for v in ('home', 'repertorio', 'crediti', 'componi', 'sequenze', 'lezioni', 'lezione-nomi', 'lezione-serie', 'asana-trianga-mukhaikapada-paschimottanasana', 'testi', 'studia', 'letture', 'lettura-serie-1', 'lettura-surya-a'):
        m.goto(U + '#' + v); m.wait_for_timeout(150); assert m.evaluate('document.documentElement.scrollWidth') <= 390, v; foto(m, 'm_' + v)
    m.goto(U + '#home'); m.wait_for_timeout(200)
    # hostile content: a link that tries to carry markup stays text
    q = p.evaluate("""async () => { const {inLink} = await import('/assets/archivio.mjs'); return inLink({titolo: '<img src=x onerror=alert(1)>', sezioni: [{t: '<b>x</b>', n: 1e9, a: [{k: 'padmasana', r: -5, u: 'r', n: '<script>1</script>'}, {k: '__proto__'}, {k: 'inesistente'}]}]}); }""")
    x = c2.new_page(); x.goto(q); x.wait_for_selector('.row .tile'); assert x.locator('.row .tile').count() == 1 and x.locator('#componi img, #componi b').count() == 0 and x.input_value('.section header input[type=number]') == '108'
    p.click('#theme'); p.wait_for_timeout(200); foto(p, 'chiaro'); b.close()
assert not errori, errori
print('tutto a posto')
