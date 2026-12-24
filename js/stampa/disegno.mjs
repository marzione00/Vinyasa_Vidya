// The marks of impagina.mjs and partitura.mjs as SVG.
import {GLIFI} from '../nucleo/repertorio.mjs';
import {el} from '../interfaccia/dom.mjs';
import {PT} from './caratteri.mjs';
import {tr} from '../nucleo/lingua.mjs';

const FAMIGLIA = {title: 'Vidya Title', sans: 'Vidya Sans', mono: 'Vidya Mono'};
/** The pages as SVG drawings. */
export const fogli = ({pagine, L, A}) =>
  pagine.map((segni, i) =>
    disegna(
      el('svg', {
        viewBox: `0 0 ${L} ${A}`,
        role: 'img',
        class: L > A ? 'wide' : 'tall',
        'aria-label': tr`Pagina ${i + 1} di ${pagine.length}`,
      }),
      segni,
    ),
  );
export function disegna(e, segni) {
  for (const m of segni) {
    if (m.q === 't') {
      const [, f, w] = m.f.split('-');
      const t = el('text', {
        x: m.x,
        y: m.y,
        'font-family': FAMIGLIA[f],
        'font-weight': w,
        'font-size': m.c * PT,
        fill: m.col,
      });
      t.textContent = m.t;
      e.append(t);
    } else if (m.q === 'l') {
      e.append(el('line', {x1: m.x1, y1: m.y1, x2: m.x2, y2: m.y2, stroke: m.col, 'stroke-width': m.w}));
    } else if (m.q === 'o') {
      e.append(
        el('path', {
          d: `M${m.d.map(v => v.map(x => x.toFixed(2)).join(' ')).join('L')}`,
          fill: 'none',
          stroke: m.col,
          'stroke-width': m.w,
          'stroke-linejoin': 'round',
        }),
      );
    } else if (m.q === 'p') e.append(el('path', {d: `M${m.d.map(v => v.join(' ')).join('L')}Z`, fill: m.col}));
    else {
      const g = GLIFI.g[m.k];
      const x = el('g', {transform: `translate(${m.x} ${m.y}) scale(${m.z})`});
      if (g.b) {
        x.append(
          el('path', m.col[0] === '#' ? {d: g.b, fill: chiaro(m.col)} : {d: g.b, fill: m.col, 'fill-opacity': '.5'}),
        );
      }
      if (m.n !== undefined) x.dataset.n = m.n;
      if (g.a) x.append(el('path', {d: g.a, fill: m.col}));
      e.append(x);
    }
  }
  return e;
}
// The lighter tone of the far side, as a full colour: it prints the same everywhere.
export const chiaro = c =>
  `#${[1, 3, 5]
    .map(i =>
      Math.round((parseInt(c.slice(i, i + 2), 16) + 255) / 2)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
