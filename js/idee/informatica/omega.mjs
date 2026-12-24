// Omega, il numero che nessuno può calcolare.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {cursore, scritta, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Si lanci ripetutamente una moneta, annotando 1 per la testa e 0 per la croce, fino a quando la successione di cifre costituisca un programma completo per un determinato calcolatore, e si avvii il programma così ottenuto. Alcuni programmi si arrestano, altri proseguono senza fine. La probabilità che il programma ottenuto si arresti è un numero compreso fra 0 e 1, che Gregory Chaitin definì nel 1975 e chiamò Omega.',
  'La definizione è univoca e il numero esiste, con le sue infinite cifre, ciascuna delle quali è 0 oppure 1. Nessun programma può tuttavia generarle, e nessun sistema di assiomi può stabilirne più di una quantità finita.',
  {titolo: 'Il peso di un programma'},
  'La definizione richiede un criterio per interrompere i lanci. Si impone pertanto che nessun programma costituisca l’inizio di un altro, come accade per i numeri telefonici, che risultano completi non appena è composta l’ultima cifra. Un programma di n cifre si ottiene allora con probabilità 2⁻ⁿ, detta il suo peso. La somma dei pesi di tutti i programmi non supera 1, poiché due programmi diversi non possono derivare dagli stessi lanci.',
  {formula: 'Ω  =  somma dei pesi 2⁻ⁿ di tutti i programmi che si arrestano'},
  'Il valore dipende dal linguaggio prescelto, e a rigore esiste un Omega per ogni linguaggio. Le proprietà che seguono sono comuni a tutti i linguaggi nei quali è possibile scrivere qualunque programma.',
  {esperimento: true},
  'Il linguaggio impiegato nell’esperimento è estremamente semplificato. Ogni programma contiene un numero intero iniziale e gli applica sempre la stessa regola: se il numero è pari lo dimezza, se è dispari lo moltiplica per cinque e aggiunge uno, arrestandosi quando ottiene 1. All’aumentare dei passi concessi altri programmi si arrestano e la somma cresce. Alcuni entrano in un ciclo e possono essere esclusi; altri proseguono, e non si sa se si arresteranno. Già in questo caso la terza cifra rimane indeterminata: sarebbe 1 se il programma con valore iniziale 7 si arrestasse, ma si tratta di una questione aperta.',
  {titolo: 'Omega e il problema della fermata'},
  'Si supponga di conoscere le prime n cifre di Omega, scritto in base due. Esse formano un numero Ωₙ lievemente inferiore a Omega, con una differenza minore di 2⁻ⁿ. Tale informazione permette di stabilire, per ogni programma di lunghezza non superiore a n cifre, se si arresta.',
  'Si eseguano tutti i programmi in alternanza: un passo del primo, poi un altro passo del primo e uno del secondo, poi uno di ciascuno dei primi tre, e così via, in modo che a ognuno sia concesso un tempo illimitato. Ogni volta che un programma si arresta, il suo peso viene aggiunto a una somma. Questa cresce verso Omega e, poiché Omega è maggiore di Ωₙ, dopo un tempo finito supera Ωₙ.',
  {
    conclusione:
      'Raggiunta questa condizione, l’esecuzione viene interrotta. Un programma di lunghezza non superiore a n cifre che non si sia ancora arrestato non si arresterà mai: in caso contrario aggiungerebbe alla somma un peso di almeno 2⁻ⁿ, e Omega supererebbe Ωₙ di 2⁻ⁿ o più, mentre la differenza è minore. La conoscenza delle cifre di Omega consentirebbe quindi di risolvere il [[fermata|problema della fermata]]. Un programma che le calcolasse tutte ne fornirebbe la soluzione, che non esiste.',
  },
  'L’informazione contenuta in tali cifre è enorme. Molte congetture sugli interi equivalgono a stabilire se un breve programma, che ne cerchi un controesempio, si arresti, e per deciderle sarebbero sufficienti poche migliaia di cifre. Il tempo di esecuzione risulterebbe però così lungo da rendere il metodo inapplicabile.',
  {titolo: 'L’assenza di regolarità'},
  'Un numero come pi greco possiede infinite cifre, generate tutte da un programma breve. Nel caso di Omega ciò è impossibile in un senso assai forte, poiché per ottenerne le prime n cifre occorre un programma di lunghezza prossima a n. È questa la condizione di un messaggio casuale nel senso di [[kolmogorov|Kolmogorov]].',
  'Si supponga di disporre di un programma di m cifre che scriva le prime n di Omega. Grazie a esse, come si è dimostrato, è possibile individuare tutti i programmi di lunghezza non superiore a n che si arrestano, e leggerne i risultati. Si scriva quindi il primo messaggio assente da tali risultati. L’intera procedura è a sua volta un programma, composto da quello di m cifre e da un numero fisso c di cifre per le istruzioni aggiuntive.',
  {
    conclusione:
      'Il messaggio così individuato non è, per costruzione, il risultato di alcun programma di lunghezza non superiore a n, e il programma che lo ha scritto deve pertanto essere più lungo di n. Si ha dunque m + c > n, ossia m > n − c. Le cifre di Omega possono essere abbreviate al massimo di una quantità fissa, per quante se ne considerino: hanno la casualità dei lanci di una moneta, pur appartenendo a un numero univocamente definito.',
  },
  {titolo: 'Il limite degli assiomi'},
  'Rimane da stabilire quali cifre siano accessibili alla dimostrazione matematica. Si consideri un sistema di assiomi che dimostri soltanto proposizioni vere, e sia N la lunghezza di un programma che ne elenca i teoremi. Se il sistema determinasse le prime n cifre di Omega, sarebbe sufficiente scorrere l’elenco fino a trovarle. Si otterrebbe così un programma che le scrive, la cui lunghezza è N più una quantità fissa, più le poche cifre necessarie a indicare n.',
  {
    conclusione:
      'Per n grande tale lunghezza è molto minore di n, in contraddizione con quanto dimostrato. Il sistema può perciò determinare soltanto un numero finito di cifre iniziali. Chaitin dimostrò che il limite si estende a cifre in posizione arbitraria: oltre un certo numero, affermazioni come «la millesima cifra di Omega è 1» sono vere oppure false, ma indecidibili nel sistema.',
  },
  'Si ritrova in questo modo l’[[godel|incompletezza di Gödel]]. Mentre Gödel costruisce un singolo enunciato che si sottrae agli assiomi, Omega ne fornisce infiniti e ne rende manifesta la ragione: gli assiomi contengono una quantità limitata di informazione, e le cifre di Omega ne richiedono una quantità illimitata.',
  {titolo: 'Sessantaquattro cifre'},
  'L’incalcolabilità di Omega non preclude la conoscenza delle prime cifre. Nel 2002 Calude, Dinneen e Shu, per un linguaggio di loro scelta, esaminarono uno per uno i programmi più brevi, dimostrarono quali si arrestano e ricavarono le prime 64 cifre, che cominciano con 0000001000000100. La determinazione delle successive richiede dimostrazioni sempre nuove e, oltre un certo punto, assiomi ulteriori rispetto a quelli di cui si dispone.',
]);

export const nesso = traduci([
  'Le diciassette posizioni in piedi sono tutte diverse, e per un programma di compressione costituirebbero un messaggio non abbreviabile. Chi conosce l’Ashtanga le riassume in poche parole, «le posizioni in piedi della prima serie», in quanto l’elenco è reperibile in un libro.',
  'La misura introdotta da Chaitin tiene conto di ogni possibile riassunto, purché eseguibile da un programma. In questo senso nessuna sequenza di āsana è casuale, mentre Omega lo è.',
]);

export const fonti = traduci([
  ['Voce «Chaitin’s constant», Wikipedia', 'https://en.wikipedia.org/wiki/Chaitin%27s_constant'],
  [
    'C. S. Calude, M. J. Dinneen, C.-K. Shu, Computing a Glimpse of Randomness, 2002',
    'https://arxiv.org/pdf/nlin/0112022',
  ],
  ['C. S. Calude, M. A. Stay, From Heisenberg to Gödel via Chaitin', 'https://arxiv.org/pdf/quant-ph/0402197'],
  ['Successione A232711, la regola 5x + 1, OEIS', 'https://oeis.org/A232711'],
]);

/* ---------- the halting probability of a toy language ---------- */
// A program is k ones, a zero and k more digits b; it starts from n = 2^k + b. No program begins another and the weights add up to 1.
const KMAX = 9;
const PROGRAMMI = Array.from({length: KMAX + 1}, (_, k) =>
  Array.from({length: 2 ** k}, (_, b) => ({
    k,
    n: 2 ** k + b,
    testo: `${'1'.repeat(k)}0${k ? b.toString(2).padStart(k, '0') : ''}`,
    peso: 2 ** -(2 * k + 1),
    inizio: 1 - 2 ** -k + b * 2 ** -(2 * k + 1),
  })),
).flat();
export function destino(n, max = 1000) {
  let x = BigInt(n);
  let t = 0;
  const viste = new Set();
  for (; t < max; t++) {
    if (x === 1n) return ['fermo', t];
    if (viste.has(x)) return ['ciclo', t];
    viste.add(x);
    x = x % 2n ? 5n * x + 1n : x / 2n;
  }
  return ['corso', max];
}
export function stima(passi) {
  let giu = 0;
  let su = 2 ** -(KMAX + 1);
  for (const p of PROGRAMMI) {
    p.fato ??= destino(p.n);
    const [e, t] = p.fato;
    p.ora = e === 'corso' || t > passi ? 'corso' : e;
    if (p.ora === 'fermo') giu += p.peso;
    else if (p.ora === 'corso') su += p.peso;
  }
  return [giu, giu + su];
}
export const cifreBinarie = (x, n) => {
  let o = '';
  for (let i = 0; i < n; i++) {
    x *= 2;
    const c = Math.floor(x);
    o += c;
    x -= c;
  }
  return o;
};
export function esperimento() {
  const PASSI = [0, 1, 3, 5, 8, 12, 20, 35, 60, 100, 1000];
  const svg = el('svg', {
    viewBox: '0 -5 260 67',
    class: 'few',
    role: 'img',
    'aria-label': tr`I programmi, ciascuno di larghezza pari al proprio peso, e la somma di quelli arrestati`,
  });
  const elenco = h('ol', {class: 'programs'});
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const X = x => 6 + x * 248;
  const TINTA = {fermo: 'var(--campo)', ciclo: 'var(--line-2)', corso: 'none'};
  const mostra = () => {
    const p = PASSI[P.v];
    const [a, b] = stima(p);
    const ca = cifreBinarie(a, 12);
    const cb = cifreBinarie(Math.min(b, 1 - 1e-12), 12);
    let certe = '';
    for (let i = 0; i < 12 && ca[i] === cb[i]; i++) certe += ca[i];
    const conta = s => PROGRAMMI.filter(q => q.ora === s).length;
    svg.replaceChildren(
      scritta(6, 5.5, tr`i programmi, con larghezza pari al peso`, {'text-anchor': 'start'}),
      ...PROGRAMMI.map(q =>
        el('rect', {
          x: X(q.inizio),
          y: 10,
          width: Math.max(0.05, q.peso * 248 - (q.k < 5 ? 0.5 : 0)),
          height: 16,
          fill: TINTA[q.ora],
          'fill-opacity': q.ora === 'fermo' ? 0.9 : 0.7,
          stroke: q.k < 5 ? (q.ora === 'corso' ? 'var(--muted)' : TINTA[q.ora]) : 'none',
          'stroke-width': 0.35,
        }),
      ),
      ...PROGRAMMI.filter(q => q.k < 3).map(q =>
        scritta(X(q.inizio + q.peso / 2), 20, q.n, {
          'font-size': 4.6,
          fill: q.ora === 'fermo' ? 'var(--deep)' : 'var(--soft)',
        }),
      ),
      el('line', {x1: 6, x2: 254, y1: 42, y2: 42, stroke: 'var(--line-2)', 'stroke-width': 0.5}),
      el('rect', {x: X(a), y: 39.4, width: (b - a) * 248, height: 5.2, fill: 'var(--gold)', 'fill-opacity': 0.35}),
      el('line', {x1: X(0), x2: X(a), y1: 42, y2: 42, stroke: 'var(--campo)', 'stroke-width': 2.4}),
      scritta(6, 55, '0', {'text-anchor': 'start'}),
      scritta(254, 55, '1', {'text-anchor': 'end'}),
      scritta(X((a + b) / 2), 55, tr`Ω appartiene a questo intervallo`, {
        fill: 'var(--gold)',
        'text-anchor': (a + b) / 2 > 0.8 ? 'end' : 'middle',
      }),
    );
    elenco.replaceChildren(
      ...PROGRAMMI.filter(q => q.n < 16).map(q =>
        h(
          'li',
          {class: q.ora},
          h('code', {}, q.testo),
          h('span', {}, tr`valore iniziale ${q.n}`),
          h(
            'span',
            {class: 'how'},
            q.ora === 'fermo' ? tr`arrestato dopo ${q.fato[1]}` : q.ora === 'ciclo' ? tr`in un ciclo` : tr`in corso`,
          ),
        ),
      ),
    );
    nota.textContent = tr`Con ${inCifre(p)} passi per ciascun programma, su ${inCifre(PROGRAMMI.length)} programmi ${inCifre(conta('fermo'))} si sono arrestati, ${inCifre(conta('ciclo'))} sono entrati in un ciclo e ${inCifre(conta('corso'))} sono in esecuzione. Omega è compreso fra ${inCifre(a, 4)} e ${inCifre(b, 4)}. ${certe ? tr`In base due comincia con 0,${certe}, e le cifre seguenti sono ancora ignote.` : tr`Nessuna cifra è ancora certa.`}`;
  };
  const P = cursore(tr`Passi concessi`, {
    min: 0,
    max: PASSI.length - 1,
    v: 4,
    mostra: i => inCifre(PASSI[i]),
    cambia: () => mostra(),
  });
  mostra();
  return pannello(
    h('div', {}, svg, elenco),
    [P.host],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        tr`Le aree piene rappresentano i programmi arrestati, quelle attenuate i programmi in un ciclo, quelle vuote i programmi in esecuzione. I programmi più lunghi di 19 cifre sono inclusi fra gli incerti. Un linguaggio così limitato non può esprimere ogni programma, e il suo Omega ha con quello autentico una somiglianza soltanto esteriore.`,
      ),
    ],
  );
}
