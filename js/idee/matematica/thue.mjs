// A chi tocca per primo.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {cursore, scritta, pannello} from '../strumenti.mjs';

export const testo = [
  'Due bambini si dividono una torta scegliendo a turno la fetta migliore fra quelle rimaste. Chi comincia ha un vantaggio, e alternandosi lo conserva a ogni giro. Per riequilibrare si può cambiare l’ordine del secondo giro: prima Anna e poi Bruno, poi prima Bruno e poi Anna. Resta un vantaggio più sottile, e per toglierlo si rovescia l’intero blocco di quattro turni. Si può proseguire quanto si vuole, raddoppiando ogni volta.',
  'Scrivendo A e B si ottiene A B, poi A B B A, poi A B B A B A A B. La successione che ne nasce porta i nomi di Axel Thue, che la studiò nel 1906, e di Marston Morse, che la ritrovò nel 1921. L’aveva già usata Eugène Prouhet nel 1851, per la proprietà di cui si parla qui.',
  {esperimento: true},
  {titolo: 'Che cosa si pareggia'},
  'Si numerino i turni a partire da 0. Con otto turni ad A toccano 0, 3, 5, 6 e a B toccano 1, 2, 4, 7. Le due somme sono uguali, 14 e 14. Sono uguali anche le somme dei quadrati, 70 e 70. Con sedici turni si pareggiano anche i cubi.',
  'Il significato è questo. Se la qualità di ciò che si riceve cala di una quantità fissa a ogni turno, contano le somme dei numeri di turno e quattro turni bastano a essere equi. Se cala sempre più in fretta contano anche i quadrati, e ne occorrono otto. L’alternanza semplice favorisce chi comincia a qualunque lunghezza.',
  {titolo: 'Perché accade'},
  'Si prenda un blocco di n turni nel quale A e B abbiano già lo stesso numero di turni e le stesse somme delle potenze fino a un certo grado d. Il blocco doppio si ottiene accostandogli una copia con i ruoli scambiati. Ad A toccano i vecchi turni di A e, spostati in avanti di n, i vecchi turni di B. A B tocca il contrario.',
  'Si confrontino ora le somme delle potenze di grado d + 1. Per i turni spostati si deve sviluppare (x + n)ᵈ⁺¹, che è uguale a xᵈ⁺¹ più una combinazione di potenze di grado inferiore. I termini di grado più alto compaiono, per ciascuno dei due, una volta sui vecchi turni di A e una volta su quelli di B: il totale è lo stesso e nella differenza si cancellano.',
  {
    conclusione:
      'Restano potenze di grado al più d, che per ipotesi avevano somme uguali per A e per B, e si cancellano anch’esse. Il blocco doppio pareggia quindi un grado in più. Partendo da un solo turno, a ogni raddoppio si guadagna un grado: due turni pareggiano il numero dei turni, quattro la somma, otto i quadrati, sedici i cubi.',
  },
  {titolo: 'Una successione che un automa sa scrivere'},
  'Per sapere a chi tocca il turno n non occorre ricostruire tutto ciò che precede. Si scrive n in base due e si contano le cifre 1: se sono in numero pari il turno è di A, se dispari di B. Il turno 6 è 110 in base due, contiene due 1 e spetta ad A. A leggere le cifre e a ricordare la parità basta una macchina con due soli stati, del genere descritto a proposito della [[palindromo|memoria degli automi]]. Thue dimostrò inoltre che nella successione nessun blocco compare tre volte di seguito, per quanto la si prolunghi.',
];

export const nesso = [
  'Nell’Ashtanga si comincia di norma dal lato destro, e il sinistro riceve sempre il corpo un po’ più stanco, o un po’ più caldo. Chi vuole pareggiare può scegliere il lato d’inizio, da una posizione alla successiva, secondo l’ordine destra, sinistra, sinistra, destra.',
  'Il calcolo tiene conto del solo ordine. La tradizione può avere avuto altri motivi per la sua scelta.',
];

export const fonti = [
  [
    'J.-P. Allouche, J. Shallit, The ubiquitous Prouhet-Thue-Morse sequence',
    'https://cs.uwaterloo.ca/%7Eshallit/Papers/ubiq.pdf',
  ],
  [
    'Voce «Thue-Morse sequence», Encyclopedia of Mathematics',
    'https://encyclopediaofmath.org/wiki/Thue-Morse_sequence',
  ],
];

/* ---------- taking turns ---------- */
export const turni = (n, modo) =>
  Array.from({length: n}, (_, i) =>
    modo === 'alterna' ? i % 2 : modo === 'coppie' ? [0, 1, 1, 0][i % 4] : i.toString(2).replace(/0/g, '').length % 2,
  );
export const potenze = (v, p) => [0, 1].map(l => v.reduce((s, x, i) => (x === l ? s + i ** p : s), 0));
export function esperimento() {
  const MODI = [
    ['alterna', 'Sempre la destra per prima'],
    ['coppie', 'A coppie rovesciate'],
    ['thue', 'Thue e Morse'],
  ];
  const svg = el('svg', {
    viewBox: '0 0 260 96',
    class: 'few',
    role: 'img',
    'aria-label': 'Qualità di ogni turno, per lato',
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const scelta = h('div', {class: 'chips', role: 'group', 'aria-label': 'Ordine dei turni'});
  let modo = 'alterna';
  const mostra = () => {
    const n = 2 ** E.v;
    const v = turni(n, modo);
    const q = i => 100 - A.v * i - B.v * i * i;
    const w = 244 / n;
    const m = [0, 1].map(l => v.reduce((s, x, i) => (x === l ? s + q(i) : s), 0) / (n / 2));
    const [p1, p2, p3] = [1, 2, 3].map(p => potenze(v, p));
    svg.replaceChildren(
      el('line', {x1: 8, x2: 252, y1: 80.5, y2: 80.5, stroke: 'var(--edge)', 'stroke-width': 0.5}),
      ...v.flatMap((x, i) => [
        el('rect', {
          x: 8 + i * w + w * 0.1,
          width: w * 0.8,
          y: 80 - q(i) * 0.7,
          height: q(i) * 0.7,
          fill: x ? 'var(--campo)' : 'var(--gold)',
          'fill-opacity': 0.85,
        }),
        scritta(8 + i * w + w / 2, 90, x ? 'S' : 'D', {fill: x ? 'var(--campo)' : 'var(--gold)'}),
      ]),
    );
    scelta.replaceChildren(
      ...MODI.map(([k, t]) =>
        h(
          'button',
          {
            type: 'button',
            'aria-pressed': k === modo,
            onclick: () => {
              modo = k;
              mostra();
            },
          },
          t,
        ),
      ),
    );
    nota.textContent = `Qualità media dei turni: destra ${inCifre(m[0], 2)}, sinistra ${inCifre(m[1], 2)}. Somme dei numeri di turno, contati da zero: ${p1[0]} e ${p1[1]}; dei quadrati: ${inCifre(p2[0])} e ${inCifre(p2[1])}; dei cubi: ${inCifre(p3[0])} e ${inCifre(p3[1])}.`;
  };
  const E = cursore('Turni', {min: 1, max: 4, v: 3, mostra: x => String(2 ** x), cambia: () => mostra()});
  const A = cursore('Calo a ogni turno', {
    min: 0,
    max: 3,
    passo: 0.25,
    v: 2,
    mostra: x => inCifre(x, 2),
    cambia: () => mostra(),
  });
  const B = cursore('Calo che accelera', {
    min: 0,
    max: 0.2,
    passo: 0.02,
    v: 0.1,
    mostra: x => inCifre(x, 2),
    cambia: () => mostra(),
  });
  mostra();
  return pannello(svg, [scelta, E.host, A.host, B.host], nota);
}
