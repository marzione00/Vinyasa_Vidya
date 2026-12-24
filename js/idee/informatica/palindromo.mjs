// Andata e ritorno chiedono memoria.
import {h, el} from '../../interfaccia/dom.mjs';
import {cursore, tasto, scritta, pannello} from '../strumenti.mjs';

export const testo = [
  'Un tornello della metropolitana può essere bloccato o sbloccato. Il biglietto lo sblocca, il passaggio di una persona lo blocca di nuovo. In ogni istante gli basta sapere in quale delle due condizioni si trova, e tutto ciò che è accaduto prima è dimenticato. L’informatica teorica chiama automa a stati finiti ogni macchina di questo genere: legge un simbolo alla volta e passa da uno stato all’altro, fra un numero di stati fissato quando è stata costruita.',
  'Con pochi stati si fanno molte cose. Un automa controlla che inspirazioni ed espirazioni si alternino, riconosce una parola in un testo, verifica che un numero sia divisibile per tre. Gli si affidi ora un compito che sembra altrettanto modesto: accettare le sequenze formate da un certo numero di passi di andata seguiti da altrettanti passi di ritorno, e rifiutare tutte le altre.',
  {esperimento: true},
  {titolo: 'La dimostrazione'},
  'Si supponga che un automa sappia farlo per qualunque numero di passi, e sia k il numero dei suoi stati. Gli si facciano leggere, in prove separate, soltanto passi di andata: prima nessuno, poi uno, poi due, e così via fino a k. Le prove sono k + 1. Al termine di ciascuna l’automa si trova in uno dei suoi k stati, e poiché le prove sono più degli stati, due di esse devono averlo lasciato nello stesso. Siano quelle con i passi e con j passi.',
  'Da quel momento l’automa ha un solo ricordo, lo stato in cui si trova, e nei due casi è identico. Qualunque cosa legga in seguito, si comporterà allo stesso modo.',
  {
    conclusione:
      'Gli si diano allora i passi di ritorno. Nella prima prova andata e ritorno si pareggiano e l’automa deve accettare. Accetterà anche nella seconda, dove l’andata era di j passi e il ritorno di i, e commetterà un errore. L’ipotesi iniziale era falsa: con un numero finito di stati il compito è impossibile, per quanto grande sia quel numero.',
  },
  'Sulla costruzione dell’automa non si è supposto niente. Nell’esperimento la macchina è un semplice contatore che arriva fino a k − 1, e si potrebbe pensare che un progetto più ingegnoso se la caverebbe. La dimostrazione esclude anche quello, con lo stesso principio dei cassetti che pone un limite alla [[cassetti|compressione]].',
  {titolo: 'Una pila di gettoni'},
  'Per riuscirci serve una memoria che possa crescere, e ne basta una molto semplice. Si dia all’automa una pila di gettoni, con la regola che si può soltanto posare un gettone in cima o togliere quello che sta in cima. A ogni passo di andata ne posa uno, a ogni passo di ritorno ne toglie uno. Se alla fine la pila è vuota, i passi erano in numero uguale.',
  'La pila sa fare di più. Scrivendo su ogni gettone quale passo è stato compiuto, al ritorno essa li restituisce in ordine inverso, l’ultimo per primo. Permette così di controllare che un’espressione come [(a + b) · c] chiuda le parentesi nell’ordine giusto. Ogni programma che legge un linguaggio di programmazione contiene una pila, e le macchine di questo tipo, chiamate automi a pila, riconoscono i linguaggi che i linguisti e gli informatici dicono liberi dal contesto.',
];

export const nesso = [
  'In Sūrya Namaskāra A le prime quattro posizioni ritornano alla fine in ordine inverso. Chi esegue il ritorno a memoria usa la mente come una pila: l’ultima posizione incontrata scendendo è la prima che ritrova risalendo.',
  'Per quattro posizioni un automa abbastanza grande basterebbe. La pila serve a chi volesse un saluto di profondità qualsiasi.',
];

export const fonti = [
  [
    'Nonregular Languages, CS103, Stanford University',
    'https://web.stanford.edu/class/archive/cs/cs103/cs103.1264/lectures/18/Lecture%20Slides.pdf',
  ],
  [
    'D. Evans, Notes: Pushdown Automata, University of Virginia',
    'https://www.cs.virginia.edu/evans/cs302/classes/notes-pda.pdf',
  ],
];

/* ---------- out and back: a counter with k states and a stack ---------- */
export const contatore = (k, n, m) => {
  let s = Math.min(k - 1, n);
  for (let i = 0; i < m; i++) {
    if (!s) return false;
    s--;
  }
  return s === 0;
};
export function esperimento() {
  const svg = el('svg', {
    viewBox: '0 0 260 112',
    class: 'few',
    role: 'img',
    'aria-label': 'Andata e ritorno, la pila e gli stati dell’automa',
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const mostra = () => {
    const n = N.v;
    const m = M.v;
    const k = K.v;
    const y0 = 12 + 9 * Math.max(0, m - n);
    const vero = n === m;
    const aut = contatore(k, n, m);
    const pezzi = [
      el('path', {d: `M8 ${y0}${'h10v9'.repeat(n)}`, fill: 'none', stroke: 'var(--gold)', 'stroke-width': 1.4}),
      el('path', {
        d: `M${8 + 10 * n} ${y0 + 9 * n}${'h10v-9'.repeat(m)}h8`,
        fill: 'none',
        stroke: 'var(--campo)',
        'stroke-width': 1.4,
      }),
      scritta(218, 109, 'pila'),
      scritta(246, 109, 'stati'),
    ];
    for (let i = 0; i < n; i++) {
      pezzi.push(
        el('rect', {
          x: 209,
          width: 18,
          y: 93 - i * 8.5,
          height: 7,
          fill: 'var(--gold)',
          'fill-opacity': i < n - m ? 0.9 : 0,
          stroke: 'var(--gold)',
          'stroke-width': 0.5,
          'stroke-dasharray': i < n - m ? null : '1.5 1.5',
        }),
      );
    }
    for (let j = 0; j < k; j++) {
      pezzi.push(
        el('circle', {
          cx: 246,
          cy: 96 - j * 11,
          r: 4.2,
          fill: j === Math.min(k - 1, n) ? 'var(--campo)' : 'none',
          stroke: 'var(--campo)',
          'stroke-width': 0.7,
        }),
      );
    }
    svg.replaceChildren(...pezzi);
    nota.textContent = `Andata ${n}, ritorno ${m}: la sequenza è ${vero ? 'da accettare' : 'da rifiutare'}. La pila ${vero ? 'torna vuota e accetta' : m > n ? 'si svuota troppo presto e rifiuta' : 'resta carica e rifiuta'}. L’automa a ${k} stati ${aut ? 'accetta' : 'rifiuta'}${aut === vero ? '.' : `: sbaglia, perché oltre ${k - 1} passi di andata smette di distinguerli.`}`;
  };
  const N = cursore('Passi di andata', {min: 0, max: 9, v: 4, mostra: String, cambia: () => mostra()});
  const M = cursore('Passi di ritorno', {min: 0, max: 9, v: 4, mostra: String, cambia: () => mostra()});
  const K = cursore('Stati dell’automa', {min: 2, max: 8, v: 6, mostra: String, cambia: () => mostra()});
  mostra();
  return pannello(
    svg,
    [
      N.host,
      M.host,
      K.host,
      tasto(
        'Inganna l’automa',
        () => {
          N.metti(Math.min(9, K.v + 1));
          M.metti(K.v - 1);
          mostra();
        },
        true,
      ),
    ],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        'In oro l’andata, nel colore della materia il ritorno. I gettoni tratteggiati sono quelli tolti durante il ritorno; il cerchio pieno è lo stato dell’automa alla fine dell’andata.',
      ),
    ],
  );
}
