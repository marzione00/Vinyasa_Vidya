// The drawings of the asanas.
import {h, el} from './dom.mjs';
import {GLIFI, asana} from '../nucleo/repertorio.mjs';

/** The drawing of an asana as an image of its own. «ritaglia» cuts the empty space above low figures. */
export function glifo(k, ritaglia) {
  const g = GLIFI.g[k];
  const alto = ritaglia ? Math.max(g.h + 5, 58) : GLIFI.h - GLIFI.floor;
  const largo = ritaglia ? Math.max(g.w + 8, 58) : GLIFI.w;
  const e = el('svg', {viewBox: `${-largo / 2} ${-alto} ${largo} ${alto + GLIFI.floor}`, 'aria-hidden': 'true'});
  if (g.b) e.append(el('path', {d: g.b, fill: 'currentColor', 'fill-opacity': '.5'}));
  if (g.a) e.append(el('path', {d: g.a, fill: 'currentColor'}));
  return e;
}

/** The same drawing inside a larger one, standing on the line «base». */
export function figura(k, x, base, alto, col = 'var(--gold)') {
  const g = GLIFI.g[k];
  const e = el('g', {transform: `translate(${x} ${base}) scale(${alto / GLIFI.h})`, fill: col});
  if (g.b) e.append(el('path', {d: g.b, 'fill-opacity': '.5'}));
  e.append(el('path', {d: g.a}));
  return e;
}

/** An entry of a gallery, which leads to the card of the asana. */
export const tesseraScheda = k =>
  h('li', {}, h('a', {href: `#asana-${k}`}, glifo(k), h('strong', {}, asana(k).n), h('span', {}, asana(k).i)));

/** A row of small figures; those beyond n are counted. */
export const fregio = (chiavi, n) =>
  h(
    'div',
    {class: 'strip', 'aria-hidden': 'true'},
    chiavi.slice(0, n).map(k => glifo(k)),
    chiavi.length > n ? h('span', {class: 'more'}, `+ ${chiavi.length - n}`) : null,
  );
