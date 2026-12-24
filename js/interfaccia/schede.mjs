// A row of tabs, with the arrow keys of the ARIA pattern. It returns a function that opens a tab by name.
export function schede(lista, scelta) {
  const tasti = [...lista.querySelectorAll('[role=tab]')];
  const vai = (tasto, fuoco) => {
    for (const x of tasti) {
      x.setAttribute('aria-selected', x === tasto);
      x.tabIndex = x === tasto ? 0 : -1;
    }
    if (fuoco) tasto.focus();
    scelta(tasto.dataset.scheda);
  };
  tasti.forEach((tasto, i) => {
    tasto.addEventListener('click', () => vai(tasto));
    tasto.addEventListener('keydown', e => {
      const passo = {ArrowRight: 1, ArrowLeft: -1}[e.key];
      if (!passo) return;
      e.preventDefault();
      vai(tasti[(i + passo + tasti.length) % tasti.length], true);
    });
  });
  return nome => vai(tasti.find(t => t.dataset.scheda === nome));
}
