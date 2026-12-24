// Andata e ritorno chiedono memoria.
import {h, el} from '../../interfaccia/dom.mjs';
import {cursore, tasto, scritta, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Un tornello della metropolitana può essere bloccato oppure sbloccato: la convalida di un biglietto lo sblocca, il passaggio di una persona lo blocca nuovamente. In ogni istante il suo comportamento dipende soltanto da quale delle due condizioni sia attuale, indipendentemente dagli eventi precedenti. L’informatica teorica chiama automa a stati finiti ogni macchina di questo genere, che legge un simbolo alla volta e passa da uno stato all’altro, entro un numero di stati fissato all’atto della costruzione.',
  'Anche con pochi stati si possono svolgere compiti di vario genere, quali verificare l’alternanza fra inspirazioni ed espirazioni, riconoscere una parola in un testo o stabilire la divisibilità di un numero per tre. Si affidi ora all’automa un compito in apparenza altrettanto modesto: accettare le sequenze formate da un certo numero di passi di andata seguiti da altrettanti passi di ritorno, e rifiutare tutte le altre.',
  {esperimento: true},
  {titolo: 'La dimostrazione'},
  'Si supponga che un automa svolga il compito per qualunque numero di passi, e sia k il numero dei suoi stati. Gli si sottopongano, in prove separate, sequenze di soli passi di andata: nessuno, uno, due, e così via fino a k. Le prove sono k + 1. Al termine di ciascuna l’automa si trova in uno dei k stati e, poiché le prove sono più numerose degli stati, almeno due di esse devono averlo condotto nello stesso. Siano quelle con i passi e con j passi.',
  'Da quel momento l’unica informazione di cui l’automa dispone è lo stato in cui si trova, identico nei due casi. Qualunque sia il seguito della lettura, il suo comportamento sarà dunque lo stesso.',
  {
    conclusione:
      'Si aggiungano ora i passi di ritorno. Nella prima prova andata e ritorno si equivalgono, e l’automa deve accettare. Accetterà allora anche nella seconda, dove i passi di andata sono j e quelli di ritorno i, commettendo un errore. L’ipotesi iniziale è pertanto falsa: con un numero finito di stati, per quanto grande, il compito è impossibile.',
  },
  'Sulla costruzione dell’automa non è stata formulata alcuna ipotesi. Nell’esperimento la macchina è un semplice contatore con valore massimo k − 1, e si potrebbe supporre che un progetto più ingegnoso consenta di superare la difficoltà. La dimostrazione esclude anche questa possibilità, in virtù dello stesso principio dei cassetti che impone un limite alla [[cassetti|compressione]].',
  {titolo: 'La memoria a pila'},
  'Il compito richiede una memoria capace di crescere, che può essere tuttavia molto semplice. Si doti l’automa di una pila di gettoni, con la regola che è consentito soltanto deporre un gettone sulla sommità o rimuovere quello che la occupa. A ogni passo di andata ne depone uno, a ogni passo di ritorno ne rimuove uno; se al termine la pila è vuota, i passi delle due specie erano in ugual numero.',
  'La pila possiede capacità ulteriori. Se su ogni gettone si annota il passo compiuto, al ritorno le annotazioni vengono restituite in ordine inverso, dall’ultima alla prima. Diviene così possibile verificare che in un’espressione come [(a + b) · c] le parentesi siano chiuse nell’ordine corretto. Una pila è presente in ogni programma che legga un linguaggio di programmazione, e le macchine di questo tipo, dette automi a pila, riconoscono i linguaggi che in linguistica e in informatica si chiamano liberi dal contesto.',
]);

export const nesso = traduci([
  'In Sūrya Namaskāra A le prime quattro posizioni ritornano al termine in ordine inverso. L’esecuzione a memoria del ritorno impiega la mente come una pila, poiché l’ultima posizione incontrata nella discesa è la prima della risalita.',
  'Per quattro posizioni sarebbe sufficiente un automa con un numero adeguato di stati. La pila diviene necessaria per un saluto di profondità arbitraria.',
]);

export const fonti = traduci([
  [
    'Nonregular Languages, CS103, Stanford University',
    'https://web.stanford.edu/class/archive/cs/cs103/cs103.1264/lectures/18/Lecture%20Slides.pdf',
  ],
  [
    'D. Evans, Notes: Pushdown Automata, University of Virginia',
    'https://www.cs.virginia.edu/evans/cs302/classes/notes-pda.pdf',
  ],
]);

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
    'aria-label': tr`Andata e ritorno, la pila e gli stati dell’automa`,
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
      scritta(211, 109, tr`pila`),
      scritta(243, 109, tr`stati`),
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
    nota.textContent = tr`Andata ${n}, ritorno ${m}: la sequenza è ${vero ? tr`da accettare` : tr`da rifiutare`}. La pila ${vero ? tr`ritorna vuota e accetta` : m > n ? tr`si svuota prematuramente e rifiuta` : tr`conserva dei gettoni e rifiuta`}. L’automa a ${k} stati ${aut ? tr`accetta` : tr`rifiuta`}${aut === vero ? '.' : tr`, commettendo un errore, poiché oltre ${k - 1} passi di andata non è più in grado di distinguerli.`}`;
  };
  const N = cursore(tr`Passi di andata`, {min: 0, max: 9, v: 4, mostra: String, cambia: () => mostra()});
  const M = cursore(tr`Passi di ritorno`, {min: 0, max: 9, v: 4, mostra: String, cambia: () => mostra()});
  const K = cursore(tr`Stati dell’automa`, {min: 2, max: 8, v: 6, mostra: String, cambia: () => mostra()});
  mostra();
  return pannello(
    svg,
    [
      N.host,
      M.host,
      K.host,
      tasto(
        tr`Induci in errore l’automa`,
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
        tr`In oro l’andata, nel colore della materia il ritorno. I gettoni tratteggiati sono quelli rimossi durante il ritorno; il cerchio pieno indica lo stato dell’automa al termine dell’andata.`,
      ),
    ],
  );
}
