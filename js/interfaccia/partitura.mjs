// The score on screen: one line that scrolls, with places to touch and a mark that follows the breath.
import {h, el} from './dom.mjs';
import {asana} from '../nucleo/repertorio.mjs';
import {dettaglio} from '../nucleo/tempi.mjs';
import {partitura} from '../stampa/partitura.mjs';
import {disegna} from '../stampa/disegno.mjs';
import {tr} from '../nucleo/lingua.mjs';
const COL = {
  ink: 'var(--gold)',
  nero: 'var(--ink)',
  grigio: 'var(--cyan)',
  linea: 'var(--edge)',
  spento: 'var(--spento)',
};
// tocca(n): a figure was chosen; verso: figure to bring to the middle; scala: pixels for a unit
export function scorri(q, {tocca, scala = 3.6, verso = 0, nome = tr`Partitura della sequenza`} = {}) {
  const p = partitura(q, {u: 1, col: COL});
  const L = p.largo + 2;
  const svg = el('svg', {
    viewBox: `-1 0 ${L} ${p.alto}`,
    width: L * scala,
    height: p.alto * scala,
    'aria-hidden': tocca ? undefined : 'true',
    role: tocca ? 'group' : undefined,
    'aria-label': tocca ? nome : undefined,
  });
  const luce = el('rect', {class: 'here', y: 5, height: p.alto - 5.5, width: 0, x: 0});
  const segno = el('circle', {class: 'mark', r: 1.1, cx: -9, cy: 0});
  svg.append(luce);
  disegna(svg, p.segni);
  if (tocca) {
    p.voci.forEach((e, n) => {
      const z = asana(e.a.k);
      const b = el('rect', {
        class: 'touch',
        x: e.x - e.w / 2,
        y: 5,
        width: e.w,
        height: p.alto - 5.5,
        tabindex: 0,
        role: 'button',
        'aria-label': `${e.a.nome ?? z.n}, ${e.a.et ?? dettaglio(e.a)}`,
        'data-n': n,
      });
      b.addEventListener('click', () => tocca(n));
      b.addEventListener('keydown', x => {
        if (x.key === 'Enter' || x.key === ' ') {
          x.preventDefault();
          tocca(n);
        }
      });
      svg.append(b);
    });
  }
  svg.append(segno);
  const host = h(
    'div',
    {class: 'score', tabindex: tocca ? null : 0, role: tocca ? null : 'img', 'aria-label': tocca ? null : nome},
    svg,
  );
  const g = p.righi[0];
  // The first time it is seen, the score opens on the figure that matters.
  if (verso > 2) {
    new IntersectionObserver((v, o) => {
      if (v[0].isIntersecting) {
        o.disconnect();
        host.scrollLeft = p.voci[verso].x * scala - host.clientWidth / 2;
      }
    }).observe(host);
  }
  return {
    host,
    voci: p.voci,
    illumina(n, segui) {
      const e = p.voci[n];
      if (!e) {
        luce.setAttribute('width', 0);
        return;
      }
      luce.setAttribute('x', e.x - e.w / 2);
      luce.setAttribute('width', e.w);
      if (segui && host.scrollWidth > host.clientWidth + 4) {
        host.scrollTo({left: e.x * scala - host.clientWidth / 2, behavior: segui === true ? 'smooth' : segui});
      }
    },
    punto(x) {
      segno.setAttribute('cx', x);
      segno.setAttribute('cy', p.base(0) - g.quota(x));
    },
  };
}
