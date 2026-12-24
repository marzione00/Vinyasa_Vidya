// A sequence offered to the reader: some words and two ways to begin.
import {h} from '../interfaccia/dom.mjs';
import {apriBlocco, praticaOra} from '../compositore/compositore.mjs';
import {tr} from '../nucleo/lingua.mjs';

export const comandi = b =>
  h(
    'div',
    {class: 'tools'},
    h('button', {type: 'button', class: 'primary', onclick: () => praticaOra(b)}, tr`Pratica ora`),
    h('a', {class: 'button', href: '#componi', onclick: () => apriBlocco(b)}, tr`Apri nel compositore`),
  );
export const offerta = (b, parole) => h('div', {class: 'offer'}, h('div', {}, ...parole), comandi(b));
