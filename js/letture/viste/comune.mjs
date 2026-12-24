// What the drawings of the readings share: colours, words, the strip that scrolls, the table of the numbers.
import {h, el} from '../../interfaccia/dom.mjs';
import {battute} from '../../stampa/partitura.mjs';
import * as L from '../calcolo.mjs';

export const TONO = {
  fisica: 'var(--fisica)',
  chimica: 'var(--chimica)',
  matematica: 'var(--matematica)',
  informatica: 'var(--informatica)',
};
export const testo = (x, y, t, c, col = 'var(--ink)', al = 'middle', f = 'Vidya Title') =>
  el(
    'text',
    {
      x,
      y,
      'font-size': c <= 2.3 ? c * 1.2 : c,
      fill: col,
      'text-anchor': al,
      'font-family': f,
      'font-weight': f === 'Vidya Title' ? 600 : 500,
    },
    t,
  );
export function parole(t, max) {
  const o = [''];
  for (const w of t.split(' ')) {
    if (`${o.at(-1)} ${w}`.trim().length <= max) o[o.length - 1] = `${o.at(-1)} ${w}`.trim();
    else o.push(w);
  }
  return o.filter(Boolean).slice(0, 3);
}
export function scena(w, alto, scala, nome, classe = 'score') {
  const svg = el('svg', {viewBox: `0 0 ${w} ${alto}`, width: w * scala, height: alto * scala});
  const host = h('div', {class: classe, role: 'img', tabindex: 0, 'aria-label': nome}, svg);
  return {
    svg,
    host,
    centra: (x, segui) => {
      if (segui && host.scrollWidth > host.clientWidth + 4) {
        host.scrollTo({left: x * scala - host.clientWidth / 2, behavior: segui === true ? 'smooth' : segui});
      }
    },
  };
}
export const voci = q =>
  battute(q)
    .filter(e => L.MECC[e.a.k])
    .reduce((o, e) => {
      e.x = (o.at(-1)?.fine ?? 0) + e.w / 2;
      e.fine = (o.at(-1)?.fine ?? 0) + e.w;
      o.push(e);
      return o;
    }, []);
export const tabella = dati =>
  h(
    'dl',
    {class: 'readouts'},
    dati.map(([t, v, n]) => h('div', {}, h('dt', {}, t), h('dd', {}, v), h('dd', {class: 'n'}, n))),
  );
