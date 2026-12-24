// The page of the practice: the path in six stages and the ready sequences.
import {$, h} from '../interfaccia/dom.mjs';
import {glifo, fregio, tesseraScheda} from '../interfaccia/figure.mjs';
import {segnoCampo} from '../interfaccia/parti.mjs';
import {scorri} from '../interfaccia/partitura.mjs';
import {LIVELLI} from '../nucleo/repertorio.mjs';
import {preferenza, ricorda} from '../nucleo/archivio.mjs';
import {comeSequenza, durata, totale} from '../nucleo/tempi.mjs';
import {BLOCCHI, GRUPPI, TEMI, chiavi, misura} from '../contenuti/blocchi.mjs';
import {CORRISPONDENZE} from '../contenuti/corrispondenze.mjs';
import {TAPPE} from '../contenuti/percorso.mjs';
import {apriBlocco} from '../compositore/compositore.mjs';
import {offerta} from './offerta.mjs';
import {tr} from '../nucleo/lingua.mjs';

const secondi = b => totale(comeSequenza(b.sezioni));

/* ---------- the path ---------- */
const imparate = () => Math.min(TAPPE.length, Math.max(0, +preferenza('tappa', 0) || 0));

function mostraTappa(i) {
  const p = TAPPE[i];
  const fatte = imparate();
  const nuove = [...p.nuove];
  // The asanas of the stages before are dimmed.
  const q = comeSequenza(p.sezioni.map(s => ({...s, a: s.a.map(a => ({...a, spento: !p.nuove.has(a.k)}))})));
  const prima = q.sezioni.flatMap(s => s.a).findIndex(a => !a.spento);
  $('tappe').replaceChildren(
    ...TAPPE.map((x, j) =>
      h(
        'button',
        {type: 'button', 'aria-pressed': j === i, class: j < fatte ? 'done' : null, onclick: () => mostraTappa(j)},
        h('span', {class: 'num'}, j + 1),
        h('span', {}, x.titolo),
        h('small', {}, durata(secondi(x))),
      ),
    ),
  );
  let titolo = tr`Elementi aggiunti: ${nuove.length} āsana`;
  if (i === 0) titolo = tr`${nuove.length} āsana`;
  else if (!nuove.length) titolo = tr`Nessuna āsana nuova`;
  const segna = e => {
    ricorda('tappa', e.target.checked ? i + 1 : i);
    mostraTappa(i);
  };
  $('tappa').replaceChildren(
    offerta(p, [h('h3', {}, p.titolo), h('p', {}, p.testo)]),
    scorri(q, {scala: 3.5, verso: prima, nome: tr`${p.titolo}, partitura`}).host,
    h('div', {class: 'news'}, h('h4', {}, titolo), h('ul', {class: 'gallery small'}, nuove.map(tesseraScheda))),
    h(
      'p',
      {class: 'reach'},
      h('label', {}, h('input', {type: 'checkbox', checked: i < fatte, onchange: segna}), tr` Tappa memorizzata`),
    ),
  );
}

/* ---------- ready sequences ---------- */
function riga(b) {
  const c = CORRISPONDENZE[b.id];
  return h(
    'li',
    {id: `sequenza-${b.id}`},
    h('span', {class: 'stand'}, glifo(b.figura, true)),
    h(
      'div',
      {},
      h('h3', {}, h('a', {href: '#componi', onclick: () => apriBlocco(b)}, b.titolo)),
      h('p', {class: 'use'}, b.uso),
      h('p', {}, b.testo),
      h('p', {class: 'eyebrow'}, `${misura(b)}, ${LIVELLI[b.livello]}`),
      h('p', {class: 'reads'}, h('a', {href: `#lettura-${b.id}`}, segnoCampo(c.campo), ' ', c.titolo)),
    ),
    fregio(chiavi(b), 24),
  );
}

const minuti = b => secondi(b) / 60;
const DURATE = {
  a: [tr`fino a 10 minuti`, m => m <= 10],
  b: [tr`da 10 a 25 minuti`, m => m > 10 && m <= 25],
  c: [tr`oltre 25 minuti`, m => m > 25],
};
const FILTRI = {
  livello: [tr`Livello`, Object.entries(LIVELLI), (b, v) => b.livello === +v],
  durata: [tr`Durata`, Object.entries(DURATE).map(([k, [nome]]) => [k, nome]), (b, v) => DURATE[v][1](minuti(b))],
  tema: [tr`Tema`, Object.entries(TEMI), (b, v) => b.temi.includes(v)],
};
function quante(n) {
  if (!n) return tr`Nessuna sequenza possiede queste caratteristiche. Si consiglia di ampliare la ricerca.`;
  return n === 1 ? tr`Una sequenza.` : tr`${n} sequenze. Le durate sono calcolate con cinque secondi per respiro.`;
}
function elenca() {
  const attivi = Object.entries(FILTRI)
    .map(([nome, [, , passa]]) => [$(`s-${nome}`).value, passa])
    .filter(([valore]) => valore);
  const v = BLOCCHI.filter(b => attivi.every(([valore, passa]) => passa(b, valore)));
  $('quante-sequenze').textContent = quante(v.length);
  $('gruppi').replaceChildren(
    ...GRUPPI.map((g, i) => [g, v.filter(b => b.gruppo === i)])
      .filter(([, sue]) => sue.length)
      .flatMap(([g, sue]) => [h('h3', {class: 'group'}, g), h('ol', {class: 'choices'}, sue.map(riga))]),
  );
}

export function avviaSequenze() {
  mostraTappa(Math.min(TAPPE.length - 1, imparate()));
  $('filtri-sequenze').replaceChildren(
    ...Object.entries(FILTRI).map(([nome, [etichetta, voci]]) =>
      h(
        'label',
        {},
        etichetta,
        h(
          'select',
          {id: `s-${nome}`, onchange: elenca},
          h('option', {value: ''}, tr`tutti`),
          voci.map(([v, t]) => h('option', {value: v}, t)),
        ),
      ),
    ),
  );
  elenca();
}
