// The pages of proofs and algorithms: index and single page. The texts are in idee-testi.mjs, the experiments in esperimenti.mjs.
import {h, $, s as el, glifo, ricco, esponenti} from './dom.mjs';
import {BLOCCHI} from './blocchi.mjs';
import {CAMPI} from './corrispondenze.mjs';
import {ESPERIMENTI} from './esperimenti.mjs';
import {TESTI} from './idee-testi.mjs';
const idea = id => TESTI.find(x => x.id === id);
export const eIdea = id => !!idea(id), titoloIdea = id => idea(id).t;
export const ideeDi = seq => TESTI.filter(x => x.seq === seq || x.altre?.includes(seq));
/* ---------- a small drawing for each ---------- */
const L = (d, a = {}) => el('path', {d, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...a});
const SEGNI = {
  asta: () => [L('M6 42H58'), L('M20 42L25 8', {'stroke-width': 3}), L('M42 42L52 26', {'stroke-width': 3}), L('M25 8A34 34 0 0 1 44 18M52 26A19 19 0 0 1 58 33', {'stroke-dasharray': '2 3'})],
  ricottura: () => [L('M4 14C10 38 16 34 22 26S30 20 36 34S46 48 52 28S58 12 60 10'), el('circle', {cx: 17, cy: 26, r: 3.4, fill: 'currentColor'})],
  specchio: () => [L('M32 6V46', {'stroke-dasharray': '2 3'}), L('M10 40V12H24M10 25H19', {'stroke-width': 3}), L('M54 40V12H40M54 25H45', {'stroke-width': 3, 'stroke-opacity': .55})],
  piega: () => [L('M4 40H60'), L('M8 40C8 4 56 4 56 40'), L('M16 40C16 16 48 16 48 40'), L('M24 40C24 26 40 26 40 40')],
  scacchiera: () => [0, 1, 2, 3].flatMap(i => [0, 1, 2, 3].filter(j => !(i + j === 0 || i + j === 6)).map(j => el('rect', {x: 12 + i * 10, y: 6 + j * 10, width: 10, height: 10, fill: 'currentColor', 'fill-opacity': (i + j) % 2 ? .75 : .2}))),
  euclide: () => [L('M6 10H58V42H6ZM38 10V42M38 30H58M50 30V42M50 36H58')],
  cassetti: () => [...[0, 1, 2, 3].map(i => el('circle', {cx: 14 + i * 12, cy: 12, r: 3.6, fill: 'currentColor'})), ...[0, 1, 2].map(i => L(`M${14 + i * 14} 28V42H${26 + i * 14}V28`))],
  appoggio: () => [L('M6 44H58'), L('M34 44L22 38L32 10L44 16Z'), L('M33 24V44', {'stroke-dasharray': '2 3'}), el('circle', {cx: 33, cy: 24, r: 2.6, fill: 'currentColor'})],
  uranio: () => [L('M52 8L42 18H50L40 28L30 38H38L28 46'), ...[[52, 8], [28, 46]].map(([cx, cy]) => el('circle', {cx, cy, r: 3.4, fill: 'currentColor'}))],
  catena: () => [L('M6 8C14 34 30 42 58 43', {'stroke-opacity': .5}), L('M6 44C14 10 24 14 34 28S50 42 58 43', {'stroke-width': 2.4}), L('M6 44C30 42 44 20 58 9', {'stroke-opacity': .5})],
  codoni: () => [0, 1, 2].flatMap(g => [...[0, 1, 2].map(i => el('circle', {cx: 9 + g * 20 + i * 5.5, cy: 20, r: 2.2, fill: 'currentColor'})), L(`M${7 + g * 20} 28V32H${22 + g * 20}V28`)]),
  thue: () => [0, 1, 1, 0, 1, 0, 0, 1].map((x, i) => el('rect', {x: 5 + i * 7, y: 16, width: 5.4, height: 18, fill: 'currentColor', 'fill-opacity': x ? .25 : .9})),
  metri: () => [[1, 1, 2], [1, 2, 1], [2, 1, 1]].flatMap((r, j) => { let x = 12; return r.map(d => { const e = el('rect', {x, y: 9 + j * 12, width: d * 10 - 2, height: 7, fill: 'currentColor', 'fill-opacity': d === 2 ? .9 : .4}); x += d * 10; return e; }); }),
  palindromo: () => [L('M8 12L20 24M56 12L44 24'), ...[0, 1, 2].map(i => L(`M22 ${42 - i * 8}H42`, {'stroke-width': 4}))],
  eulero: () => [L('M14 40L32 10L50 40Z'), L('M14 40C24 30 40 30 50 40', {'stroke-opacity': .5}), ...[[14, 40], [32, 10], [50, 40]].map(([cx, cy]) => el('circle', {cx, cy, r: 4.6, fill: 'currentColor'}))],
  commesso: () => [L('M10 38L18 14L34 22L52 10L56 34L38 42Z'), ...[[10, 38], [18, 14], [34, 22], [52, 10], [56, 34], [38, 42]].map(([cx, cy]) => el('circle', {cx, cy, r: 3, fill: 'currentColor'}))],
  fermata: () => [L('M4 42L12 20L18 30L26 8L32 26L40 18L46 36L52 32L60 42')],
  primi: () => [...[2, 3, 5, 7, 11, 13].map((p, i) => L(`M${4 + p * 3.6} ${36}V${14}`, {'stroke-width': 3})), L('M56 25H57M61 25H62', {'stroke-width': 3})],
  triangolo: () => [L('M8 42H56L26 10Z', {'stroke-width': 2.2}), L('M4 10H60', {'stroke-dasharray': '3 3'})],
  cammino: () => [L('M4 26H60', {'stroke-dasharray': '3 3'}), L('M10 6L38 26L50 46', {'stroke-width': 2.6}), ...[[10, 6], [50, 46]].map(([cx, cy]) => el('circle', {cx, cy, r: 3, fill: 'currentColor'}))],
  noether: () => [L('M32 6A19 19 0 1 1 13 25', {'stroke-width': 2.4}), L('M8 30L13 24L19 29'), el('circle', {cx: 32, cy: 25, r: 3.4, fill: 'currentColor'}), L('M32 25L45 12', {'stroke-dasharray': '2 3'})],
  luce: () => [L('M8 8H22M8 42H22M42 8H56', {'stroke-width': 3}), L('M15 42L49 8', {'stroke-dasharray': '3 3'}), L('M15 42V8', {'stroke-opacity': .5}), el('circle', {cx: 35, cy: 22, r: 3.2, fill: 'currentColor'})],
  acca: () => [L('M6 8C14 34 22 40 58 42', {'stroke-width': 2.4}), L('M6 45H60', {'stroke-dasharray': '2 3'}), ...[[30, 12], [40, 20], [50, 10], [56, 24]].map(([cx, cy]) => el('circle', {cx, cy, r: 2.2, fill: 'currentColor'}))],
  ergodico: () => [L('M12 6H52V44H12Z'), el('circle', {cx: 32, cy: 25, r: 10, fill: 'currentColor', 'fill-opacity': .22}), ...[[18, 12], [27, 21], [36, 30], [45, 39], [22, 36], [31, 16], [40, 25], [47, 14], [17, 27], [34, 40]].map(([cx, cy]) => el('circle', {cx, cy, r: 1.7, fill: 'currentColor'}))],
  diavolo: () => [L('M6 10H58V40H6ZM32 10V18M32 32V40'), L('M32 18L41 14', {'stroke-width': 2.4}), ...[[14, 18], [22, 32], [17, 27]].map(([cx, cy]) => el('circle', {cx, cy, r: 2, fill: 'currentColor', 'fill-opacity': .45})), ...[[47, 20], [52, 32], [41, 30]].map(([cx, cy]) => el('circle', {cx, cy, r: 2.8, fill: 'currentColor'}))],
  bell: () => [el('circle', {cx: 13, cy: 25, r: 9, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.6}), el('circle', {cx: 51, cy: 25, r: 9, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.6}), L('M13 16V34M48 17L54 33', {'stroke-width': 2.4}), L('M24 25C28 19 36 31 40 25')],
  kolmogorov: () => [...[12, 20, 28, 36].map((y, i) => L(`M6 ${y}H${30 - (i % 2) * 4}`, {'stroke-opacity': .5})), L('M36 24H44M41 20L45 24L41 28'), L('M50 21H59M50 27H55', {'stroke-width': 3})],
  nofree: () => [L('M6 44H58'), ...[0, 1, 2, 3].map(i => el('rect', {x: 10 + i * 12, y: 24, width: 8, height: 20, fill: 'currentColor', 'fill-opacity': .3 + i * .2})), L('M4 24H60', {'stroke-dasharray': '3 3'})],
  godel: () => [L('M44 14A18 18 0 1 0 50 28'), L('M38 10L45 14L41 21'), L('M26 20C22 20 22 30 26 30M38 20C42 20 42 30 38 30M29 25H35')],
  omega: () => [L('M14 42H25V37C16 33 13 26 13 21C13 11 21 6 32 6S51 11 51 21C51 26 48 33 39 37V42H50', {'stroke-width': 3})],
  mappa: () => [L('M6 6H58V44H6Z'), L('M20 14L46 18L43 38L17 34Z'), L('M28 21L39 23L37 32L26 30Z'), el('circle', {cx: 32.5, cy: 26.5, r: 1.8, fill: 'currentColor'})],
  ordine: () => [L('M12 12L30 26L12 40M30 26H50'), ...[[12, 12], [12, 40], [30, 26], [52, 26]].map(([cx, cy]) => el('circle', {cx, cy, r: 5, fill: 'currentColor'}))],
};
const segnetto = id => el('svg', {viewBox: '0 0 64 50', 'aria-hidden': 'true'}, ...SEGNI[id]());
const etichette = x => h('p', {class: 'marks'}, h('span', {class: 'field ' + x.campo}, CAMPI[x.campo][0]), h('span', {class: 'grade'}, x.tipo));
const carta = x => h('li', {class: x.campo}, h('span', {class: 'sign'}, segnetto(x.id)), h('div', {}, etichette(x), h('h3', {}, h('a', {href: '#idea-' + x.id}, x.t)), h('p', {}, x.d)));
export function indiceIdee(campo = '') {
  $('idee-casa').replaceChildren(...['asta', 'specchio', 'triangolo', 'fermata'].map(idea).map(carta));
  $('campi-idee').replaceChildren(...[['', 'Tutte'], ...Object.entries(CAMPI).map(([k, v]) => [k, v[0]])].map(([k, t]) => h('button', {type: 'button', class: k || null, 'aria-pressed': k === campo, onclick: () => indiceIdee(k)}, t)));
  $('elenco-idee').replaceChildren(...TESTI.filter(x => !campo || x.campo === campo).map(carta));
}
export function paginaIdea(id, {apri}) {
  const i = TESTI.findIndex(x => x.id === id), x = TESTI[i], b = BLOCCHI.find(z => z.id === x.seq);
  const pezzo = p => typeof p === 'string' ? h('p', {}, ricco(p)) : p.h ? h('h2', {}, p.h) : p.f ? h('p', {class: 'formula-line'}, esponenti(p.f)) : p.c ? h('pre', {class: 'code', tabindex: 0, 'aria-label': 'L’algoritmo in pseudocodice'}, p.c) : p.e ? h('section', {class: 'trial', 'aria-label': 'Da provare'}, ESPERIMENTI[id]({apri})) : h('p', {}, ricco(p.z), h('span', {class: 'qed', role: 'img', 'aria-label': 'Fine della dimostrazione'}, ' ∎'));
  $('idea').replaceChildren(h('p', {class: 'path'}, h('a', {href: '#idee'}, 'Dimostrazioni e algoritmi'), ' / ', CAMPI[x.campo][0]), etichette(x), h('h1', {}, x.t), h('p', {class: 'ask'}, x.d),
    h('div', {class: 'prose ' + x.campo}, x.b.map(pezzo)),
    h('section', {class: 'link'}, h('span', {class: 'figure'}, glifo(b.g, true)), h('div', {}, h('h2', {}, 'Nella sequenza'), x.nesso.map(t => h('p', {}, ricco(t))), h('p', {}, h('a', {href: '#lettura-' + x.seq}, `La lettura di «${b.t}»`)))),
    h('div', {class: 'prose'}, h('h2', {}, 'Fonti'), h('ul', {class: 'sources'}, x.fonti.map(([t, u]) => h('li', {}, h('a', {href: u, rel: 'noopener'}, t))))),
    h('nav', {class: 'turn', 'aria-label': 'Altre pagine'}, i ? h('a', {href: '#idea-' + TESTI[i - 1].id}, '← ' + TESTI[i - 1].t) : h('span'), i < TESTI.length - 1 ? h('a', {href: '#idea-' + TESTI[i + 1].id}, TESTI[i + 1].t + ' →') : h('span')));
}
