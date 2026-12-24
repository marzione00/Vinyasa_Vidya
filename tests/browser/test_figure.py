"""The figures on the screen: a name for those who cannot see them, letters large enough, nothing cut off."""

import pytest

ESAMINA = """scatola => {
  const guasti = [];
  for (const svg of document.querySelectorAll(scatola + ' svg')) {
    if (!svg.checkVisibility()) continue;
    const detto = '[aria-hidden=true], [role=img][aria-label], [role=group][aria-label], [role=img][aria-labelledby]';
    if (!svg.closest(detto)) guasti.push('no name: ' + (svg.getAttribute('class') ?? svg.parentElement.className));
    if (!svg.closest('.trial')) continue;
    const bordo = svg.getBoundingClientRect();
    for (const t of svg.querySelectorAll('text')) {
      if (!t.textContent.trim() || t.closest('symbol')) continue;
      const m = t.getScreenCTM();
      const alto = parseFloat(getComputedStyle(t).fontSize) * Math.hypot(m.a, m.b);
      const b = t.getBoundingClientRect();
// Letters are a little wider on some systems, and a text grows away from its anchor.
      const verso = getComputedStyle(t).textAnchor;
      const agio = b.width * (verso === 'middle' ? 0.04 : 0.08);
      const sinistra = b.left - (verso === 'start' ? 0 : agio);
      const destra = b.right + (verso === 'end' ? 0 : agio);
      if (alto < 10) guasti.push(`${alto.toFixed(1)} px: ${t.textContent}`);
      if (sinistra < bordo.left - 1 || destra > bordo.right + 1 || b.top < bordo.top - 2 || b.bottom > bordo.bottom + 2)
        guasti.push('cut off: ' + t.textContent);
    }
  }
  return [...new Set(guasti)];
}"""
ALTRE = [
    'home',
    'idee',
    'letture',
    'repertorio',
    'asana-trikonasana',
    'sequenze',
    'lezioni',
    'componi',
    'lettura-serie-1',
]


@pytest.mark.parametrize('lingua', ['', 'en/'])
def test_ogni_disegno_ha_un_nome_e_si_legge(telefono, lingua):
    telefono.sito += lingua
    p = telefono.vai('idee')
    idee = p.eval_on_selector_all('#elenco-idee a', 'v => v.map(a => a.getAttribute("href").slice(1))')
    guasti = {}
    for pagina in idee + ALTRE:
        telefono.vai(pagina, 250)
        if trovati := p.evaluate(ESAMINA, 'main'):
            guasti[pagina] = trovati
    assert not guasti
