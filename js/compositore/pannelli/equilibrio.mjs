// The panel of the balance: how the time is divided and what may be missing.
import * as stato from '../stato.mjs';
import {inserisci} from '../azioni.mjs';
import {h} from '../../interfaccia/dom.mjs';
import {analizza} from '../../nucleo/equilibrio.mjs';
import {FAMIGLIE, asana} from '../../nucleo/repertorio.mjs';
import {durata, secondiSezione} from '../../nucleo/tempi.mjs';

const MASSIMO = 12; // remarks shown at once
const LATO = {d: ' a destra', s: ' a sinistra'};

export function pannelloEquilibrio(host) {
  const q = stato.sequenza();
  const r = analizza(q);
  if (!r.n) {
    host.replaceChildren(
      h('p', {class: 'empty'}, 'La distribuzione del tempo compare quando la sequenza contiene almeno un’āsana.'),
    );
    return;
  }
  const barra = (nome, sec) => {
    const i = h('i');
    i.style.width = `${(100 * sec) / r.tot}%`;
    return h('li', {}, h('span', {}, nome), h('div', {class: 'bar'}, i), h('output', {}, durata(sec)));
  };
  const osservazione = o => {
    const testo = `Inserisci ${asana(o.k).n}${LATO[o.l] ?? ''}`;
    return h('li', {}, h('p', {}, o.t), h('button', {type: 'button', onclick: () => inserisci(o)}, testo));
  };
  host.replaceChildren(
    h('p', {class: 'k'}, `${r.diverse} āsana diverse, circa ${r.respiri} respiri, ${durata(r.tot)}`),
    h('h3', {}, 'Tempo per famiglia'),
    h(
      'ul',
      {class: 'bars'},
      r.tempi.map(([f, s]) => barra(FAMIGLIE[f], s)),
    ),
    h('h3', {}, 'Tempo per parte'),
    h(
      'ul',
      {class: 'bars'},
      q.sezioni.filter(s => s.a.length).map(s => barra(s.t || 'Parte', secondiSezione(s, q.ritmo))),
    ),
    h('h3', {}, 'Osservazioni'),
    r.avvisi.length
      ? h('ul', {class: 'cards remarks'}, r.avvisi.slice(0, MASSIMO).map(osservazione))
      : h('p', {}, 'Nessuna mancanza evidente fra preparazioni, compensazioni, lati e riposo.'),
    h(
      'p',
      {class: 'note'},
      'Le osservazioni sono ricavate dalle schede delle āsana e hanno valore indicativo. L’ordine definitivo spetta a chi insegna.',
    ),
  );
}
