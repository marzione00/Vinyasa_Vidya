// The repertoire: all the figures, with their filters.
import {$, h} from '../interfaccia/dom.mjs';
import {tesseraScheda} from '../interfaccia/figure.mjs';
import {REP, FAMIGLIE, SCHEDE, DRSTI, LIVELLI, SERIE, serie, trova} from '../nucleo/repertorio.mjs';
import {parole} from '../nucleo/testo.mjs';
import {tr} from '../nucleo/lingua.mjs';

const EVITA = {
  i: tr`senza inversioni`,
  c: tr`senza carico cervicale`,
  p: tr`senza carico sui polsi`,
  g: tr`senza carico sulle ginocchia`,
  e: tr`senza estensioni`,
  f: tr`senza flessioni intense`,
  t: tr`senza torsioni`,
};
// name: [label, entries, does the asana pass?]
const FILTRI = {
  famiglia: [tr`Famiglia`, () => Object.entries(FAMIGLIE), (a, v) => a.f === +v],
  livello: [tr`Livello`, () => Object.entries(LIVELLI), (a, v) => a.g === +v],
  serie: [tr`Serie`, () => Object.entries(SERIE), (a, v) => serie(a.k) === v],
  drsti: [
    'Dṛṣṭi',
    () => Object.entries(DRSTI).map(([k, [nome, dove]]) => [k, `${nome}, ${dove}`]),
    (a, v) => (SCHEDE[a.k].d ?? '').includes(v),
  ],
  evita: [tr`Attenzioni`, () => Object.entries(EVITA), (a, v) => !(SCHEDE[a.k].x ?? '').includes(v)],
};

function quante(n) {
  if (n === REP.length) return tr`${n} āsana in ${FAMIGLIE.length} famiglie. Ogni figura apre la propria scheda.`;
  return n === 1 ? tr`Una āsana.` : tr`${n} āsana.`;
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
    placeholder: tr`sirsasana, triangolo, warrior`,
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
        h('option', {value: ''}, tr`tutte`),
        voci().map(([v, t]) => h('option', {value: v}, t)),
      ),
    );
  $('filtri').replaceChildren(h('label', {}, tr`Cerca`, cerca), ...Object.entries(FILTRI).map(menu));
  mostra();
}
