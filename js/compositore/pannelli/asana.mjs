// The panel of the chosen asana: duration, side, note, order.
import * as stato from '../stato.mjs';
import * as azioni from '../azioni.mjs';
import {h} from '../../interfaccia/dom.mjs';
import {glifo} from '../../interfaccia/figure.mjs';
import {campo, menu} from '../../interfaccia/campi.mjs';
import {SCHEDE, asana} from '../../nucleo/repertorio.mjs';
import {LIMITI} from '../../nucleo/sequenza.mjs';

const MISURE = {r: 'respiri', m: 'minuti', vi: 'un’inspirazione', ve: 'un’espirazione'};
const LATI = {n: 'non indicato', 2: 'due lati', d: 'solo destra', s: 'solo sinistra'};
const DURATE = {
  r: {nome: 'Respiri', min: 1, max: LIMITI.respiri, step: 1, inizio: 5},
  m: {nome: 'Minuti', min: 0.5, max: LIMITI.minuti, step: 0.5, inizio: 1},
};

function cambiaVoce(f, genere) {
  stato.cambia(f, genere);
  stato.ridisegna('righe');
}

function campoDurata(a) {
  const d = DURATE[a.u];
  if (!d) return null; // a movement lasts half a breath
  const cambiata = e => {
    const v = +e.target.value;
    if (!(v > 0)) return;
    cambiaVoce(() => {
      a.r = Math.min(d.max, Math.max(d.min, a.u === 'm' ? v : Math.round(v)));
    }, 'r');
  };
  return campo(
    d.nome,
    h('input', {type: 'number', min: d.min, max: d.max, step: d.step, value: a.r, oninput: cambiata}),
  );
}

export function pannelloAsana(host) {
  const a = stato.voceScelta();
  if (!a) {
    host.replaceChildren(
      h(
        'p',
        {class: 'empty'},
        'Seleziona un’āsana della sequenza per regolarne durata, lato e nota. L’ordine si modifica trascinando le figure; sul telefono occorre una pressione prolungata prima del trascinamento.',
      ),
    );
    return;
  }
  const cambiaMisura = v => {
    cambiaVoce(() => {
      a.u = v[0];
      a.f = v[1] ?? '';
      a.r = DURATE[a.u]?.inizio ?? 1;
    });
    pannelloAsana(host);
  };
  const cambiaLato = v =>
    cambiaVoce(() => {
      a.l = v;
    });
  const cambiaNota = e =>
    cambiaVoce(() => {
      a.n = e.target.value;
    }, 'n');
  const nota = h('textarea', {rows: 2, maxlength: LIMITI.notaAsana, value: a.n, oninput: cambiaNota});
  const tasto = (nome, fai) => h('button', {type: 'button', onclick: fai}, nome);
  host.replaceChildren(
    h(
      'div',
      {class: 'chosen'},
      h('span', {class: 'stand'}, glifo(a.k)),
      h(
        'div',
        {},
        h('h2', {}, asana(a.k).n),
        h('p', {}, asana(a.k).i),
        h('p', {class: 'how'}, SCHEDE[a.k].c, ' ', h('a', {href: `#asana-${a.k}`}, 'Scheda completa')),
        h(
          'div',
          {class: 'fields'},
          campo('Si misura in', menu(MISURE, a.u === 'v' ? `v${a.f}` : a.u, cambiaMisura)),
          campoDurata(a),
          campo('Lato', menu(LATI, a.l, cambiaLato)),
          campo('Nota per chi pratica', nota, true),
        ),
        h(
          'div',
          {class: 'tools'},
          tasto('← Prima', () => azioni.spostaDiUno(-1)),
          tasto('Dopo →', () => azioni.spostaDiUno(1)),
          tasto('Duplica', azioni.duplica),
          tasto('Togli', azioni.togli),
        ),
      ),
    ),
  );
}
