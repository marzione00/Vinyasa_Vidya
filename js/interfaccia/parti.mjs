// Pieces that several pages share.
import {h} from './dom.mjs';
import {CAMPI} from '../contenuti/corrispondenze.mjs';
import {tr} from '../nucleo/lingua.mjs';

/** The links to the page before and the page after: each is {href, testo} or nothing. */
export const voltaPagina = (etichetta, prima, dopo) =>
  h(
    'nav',
    {class: 'turn', 'aria-label': etichetta},
    prima ? h('a', {href: prima.href}, `← ${prima.testo}`) : h('span'),
    dopo ? h('a', {href: dopo.href}, `${dopo.testo} →`) : h('span'),
  );

export const elencoFonti = fonti =>
  h(
    'ul',
    {class: 'sources'},
    fonti.map(([testo, indirizzo]) => h('li', {}, h('a', {href: indirizzo, rel: 'noopener'}, testo))),
  );

/** One button for every field and one for all of them. */
export const sceltaCampo = (campo, scegli) =>
  [['', tr`Tutte`], ...Object.entries(CAMPI).map(([k, c]) => [k, c.nome])].map(([k, nome]) =>
    h('button', {type: 'button', class: k || null, 'aria-pressed': k === campo, onclick: () => scegli(k)}, nome),
  );

export const segnoCampo = campo => h('span', {class: `field ${campo}`}, CAMPI[campo].nome);
