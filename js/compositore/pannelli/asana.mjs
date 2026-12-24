// The panel of the chosen asana: duration, side, note, order.
import * as stato from '../stato.mjs';
import * as azioni from '../azioni.mjs';
import {h} from '../../interfaccia/dom.mjs';
import {glifo} from '../../interfaccia/figure.mjs';
import {campo, menu} from '../../interfaccia/campi.mjs';
import {SCHEDE, asana} from '../../nucleo/repertorio.mjs';
import {LIMITI} from '../../nucleo/sequenza.mjs';
import {tr} from '../../nucleo/lingua.mjs';

const MISURE = {r: tr`respiri`, m: tr`minuti`, vi: tr`un’inspirazione`, ve: tr`un’espirazione`};
const LATI = {n: tr`non indicato`, 2: tr`due lati`, d: tr`solo destra`, s: tr`solo sinistra`};
const DURATE = {
  r: {nome: tr`Respiri`, min: 1, max: LIMITI.respiri, step: 1, inizio: 5},
  m: {nome: tr`Minuti`, min: 0.5, max: LIMITI.minuti, step: 0.5, inizio: 1},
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
        tr`Seleziona un’āsana della sequenza per regolarne durata, lato e nota. L’ordine si modifica trascinando le figure; sul telefono occorre una pressione prolungata prima del trascinamento.`,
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
        h('p', {class: 'how'}, SCHEDE[a.k].c, ' ', h('a', {href: `#asana-${a.k}`}, tr`Scheda completa`)),
        h(
          'div',
          {class: 'fields'},
          campo(tr`Si misura in`, menu(MISURE, a.u === 'v' ? `v${a.f}` : a.u, cambiaMisura)),
          campoDurata(a),
          campo(tr`Lato`, menu(LATI, a.l, cambiaLato)),
          campo(tr`Nota per chi pratica`, nota, true),
        ),
        h(
          'div',
          {class: 'tools'},
          tasto(tr`← Prima`, () => azioni.spostaDiUno(-1)),
          tasto(tr`Dopo →`, () => azioni.spostaDiUno(1)),
          tasto(tr`Duplica`, azioni.duplica),
          tasto(tr`Togli`, azioni.togli),
        ),
      ),
    ),
  );
}
