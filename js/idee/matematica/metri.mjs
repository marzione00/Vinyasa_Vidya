// Le brevi e le lunghe di Hemacandra.
import {h, el} from '../../interfaccia/dom.mjs';
import {cursore, scritta, pannello} from '../strumenti.mjs';

export const testo = [
  'La poesia sanscrita distingue le sillabe brevi dalle lunghe e assegna alla lunga una durata doppia. In molti metri è fissata la durata complessiva del verso e restano liberi il numero e l’ordine delle sillabe. Chi compilava trattati di metrica si trovò quindi davanti a un problema di conteggio: quanti versi diversi hanno una data durata?',
  'La regola compare in Virahāṅka, fra il 600 e l’800, poi in Gopāla prima del 1135 e in Hemacandra intorno al 1150. In Europa gli stessi numeri arrivano nel 1202 con il Liber abaci di Leonardo Pisano, detto Fibonacci, a proposito di una famiglia di conigli.',
  {esperimento: true},
  {titolo: 'La regola'},
  'Si indichi con M(n) il numero dei versi di durata n. Per durata 1 c’è una breve soltanto. Per durata 2 ci sono due brevi oppure una lunga, e M(2) = 2. Per durate maggiori si guardi l’ultima sillaba.',
  'Se è breve, togliendola rimane un verso di durata n − 1, e ogni verso di quella durata si ottiene così una volta sola. Se è lunga, togliendola ne rimane uno di durata n − 2, anch’esso qualsiasi. Un verso finisce in uno dei due modi e mai in entrambi.',
  {formula: 'M(n) = M(n − 1) + M(n − 2)'},
  {
    conclusione:
      'Ogni numero è la somma dei due precedenti: 1, 2, 3, 5, 8, 13, 21, 34, 55, 89. I versi di durata dieci sono 89, e per saperlo sono bastate otto addizioni.',
  },
  {titolo: 'Un secondo conteggio'},
  'Contare gli stessi oggetti in un altro modo fa spesso emergere una proprietà nuova. Si considerino i versi di durata n + 2 e se ne tolga uno, quello di sole brevi. Tutti gli altri contengono almeno una lunga, e si possono ordinare secondo il punto in cui si trova l’ultima. Dopo di essa ci sono soltanto brevi, e prima un verso qualsiasi, la cui durata può essere n, n − 1, n − 2 e così via fino a zero.',
  {
    conclusione:
      'Sommando tutti i casi si trova che 1 + M(1) + M(2) + … + M(n) = M(n + 2) − 1, dove il primo 1 conta il verso vuoto. La somma di tutti i numeri fino a un certo punto si legge due posti più avanti, a meno di un’unità. Per n = 5 si ha 1 + 1 + 2 + 3 + 5 + 8 = 20, e M(7) vale 21.',
  },
  {titolo: 'La crescita'},
  'I rapporti fra termini vicini sono 1,5, poi 1,667, 1,6, 1,625, e si assestano su 1,618. Il valore si ricava dalla regola. Se il rapporto tende a un numero r, dividendo per M(n − 1) si ottiene r = 1 + 1/r, e l’unica soluzione positiva è (1 + √5)/2, la sezione aurea. Ogni unità di durata in più moltiplica le possibilità per 1,618.',
];

export const nesso = [
  'Una sequenza si compone allo stesso modo, con movimenti di mezzo respiro e soste di un respiro intero. Cinque respiri, cioè dieci mezzi, si possono riempire in 89 modi.',
  'Il numero dice quanto spazio di scelta esiste già in mezzo minuto di pratica. Quale scelta sia buona è materia di insegnamento.',
];

export const fonti = [
  [
    'P. Singh, The So-called Fibonacci Numbers in Ancient and Medieval India, Historia Mathematica, 1985',
    'https://doi.org/10.1016/0315-0860(85)90021-7',
  ],
  [
    'R. W. Hall, Math for Poets and Drummers',
    'https://sanskrit.uohyd.ac.in/Algorithms_in_Ancient_India/Material/mathforpoets.pdf',
  ],
];

/* ---------- short and long ---------- */
export const metri = n =>
  n === 0 ? [[]] : n < 0 ? [] : [...metri(n - 1).map(v => [...v, 1]), ...metri(n - 2).map(v => [...v, 2])];
export function esperimento() {
  const svg = el('svg', {
    class: 'few',
    role: 'img',
    'aria-label': 'Tutte le sequenze di brevi e lunghe della durata scelta',
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const mostra = n => {
    const v = metri(n);
    const a = metri(n - 1).length;
    const b = v.length - a;
    const ra = Math.ceil(a / 2);
    const rb = Math.ceil(b / 2);
    const U = Math.min(9, 58 / n);
    const R = Math.max(3.6, Math.min(7, 90 / Math.max(ra, rb)));
    const alto = Math.max(44, 16 + Math.max(ra, rb) * R);
    const pezzi = [
      scritta(4, 8, `ultima breve: ${a}`, {'text-anchor': 'start'}),
      scritta(134, 8, `ultima lunga: ${b}`, {'text-anchor': 'start'}),
    ];
    v.forEach((riga, i) => {
      const sin = i < a;
      const j = sin ? i : i - a;
      const per = sin ? ra : rb;
      const y = 13 + (j % per) * R;
      let x = (sin ? 4 : 134) + Math.floor(j / per) * 62;
      riga.forEach((d, q) => {
        pezzi.push(
          el('rect', {
            x,
            y,
            width: d * U - 0.7,
            height: R - 1.1,
            fill: d === 1 ? 'var(--campo)' : 'var(--gold)',
            'fill-opacity': q === riga.length - 1 ? 1 : 0.5,
          }),
        );
        x += d * U;
      });
    });
    svg.setAttribute('viewBox', `0 0 260 ${alto.toFixed(0)}`);
    svg.replaceChildren(...pezzi);
    nota.textContent =
      n === 1
        ? 'Durata 1: un solo modo, una breve.'
        : n === 2
          ? 'Durata 2: 2 modi, due brevi oppure una lunga.'
          : `Durata ${n}: ${v.length} modi. ${a} finiscono con una breve, quanti sono i modi di durata ${n - 1}; ${b} con una lunga, quanti quelli di durata ${n - 2}.`;
  };
  const N = cursore('Durata', {min: 1, max: 10, v: 6, mostra: String, cambia: x => mostra(x)});
  mostra(6);
  return pannello(
    svg,
    [N.host],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        'Ogni riga è una sequenza. Le brevi hanno il colore della materia, le lunghe sono in oro; l’ultimo elemento è più marcato.',
      ),
    ],
  );
}
