// The repertoire: all the figures, with their filters.
import {$, h} from '../interfaccia/dom.mjs';
import {tesseraScheda} from '../interfaccia/figure.mjs';
import {REP, FAMIGLIE, SCHEDE, DRSTI, LIVELLI, SERIE, serie, trova} from '../nucleo/repertorio.mjs';
import {parole} from '../nucleo/testo.mjs';

const EVITA = {
  i: 'senza inversioni',
  c: 'senza carico cervicale',
  p: 'senza carico sui polsi',
  g: 'senza carico sulle ginocchia',
  e: 'senza estensioni',
  f: 'senza flessioni intense',
  t: 'senza torsioni',
};
// name: [label, entries, does the asana pass?]
const FILTRI = {
  famiglia: ['Famiglia', () => Object.entries(FAMIGLIE), (a, v) => a.f === +v],
  livello: ['Livello', () => Object.entries(LIVELLI), (a, v) => a.g === +v],
  serie: ['Serie', () => Object.entries(SERIE), (a, v) => serie(a.k) === v],
  drsti: [
    'Dṛṣṭi',
    () => Object.entries(DRSTI).map(([k, [nome, dove]]) => [k, `${nome}, ${dove}`]),
    (a, v) => (SCHEDE[a.k].d ?? '').includes(v),
  ],
  evita: ['Attenzioni', () => Object.entries(EVITA), (a, v) => !(SCHEDE[a.k].x ?? '').includes(v)],
};

function quante(n) {
  if (n === REP.length) return `${n} āsana in ${FAMIGLIE.length} famiglie. Ogni figura apre la propria scheda.`;
  return n === 1 ? 'Una āsana.' : `${n} āsana.`;
}

function mostra() {
  const cercate = parole($('r-cerca').value);
  const attivi = Object.entries(FILTRI)
    .map(([nome, [, , passa]]) => [$(`r-${nome}`).value, passa])
    .filter(([valore]) => valore !== '');
  const v = REP.filter(a => attivi.every(([valore, passa]) => passa(a, valore)) && trova(a, cercate));
  $('quante').textContent = quante(v.length);
  $('famiglie').replaceChildren(
    ...FAMIGLIE.map((nome, i) => [nome, v.filter(a => a.f === i)])
      .filter(([, sue]) => sue.length)
      .map(([nome, sue]) =>
        h(
          'section',
          {class: 'family'},
          h('h2', {}, nome, h('small', {}, sue.length)),
          h(
            'ul',
            {class: 'gallery'},
            sue.map(a => tesseraScheda(a.k)),
          ),
        ),
      ),
  );
}

export function avviaRepertorio() {
  const cerca = h('input', {
    type: 'search',
    id: 'r-cerca',
    placeholder: 'sirsasana, triangolo, warrior',
    autocomplete: 'off',
    spellcheck: 'false',
    oninput: mostra,
  });
  const menu = ([nome, [etichetta, voci]]) =>
    h(
      'label',
      {},
      etichetta,
      h(
        'select',
        {id: `r-${nome}`, onchange: mostra},
        h('option', {value: ''}, 'tutte'),
        voci().map(([v, t]) => h('option', {value: v}, t)),
      ),
    );
  $('filtri').replaceChildren(h('label', {}, 'Cerca', cerca), ...Object.entries(FILTRI).map(menu));
  mostra();
}
