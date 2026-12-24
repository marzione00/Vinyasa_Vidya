// Omega, il numero che nessuno può calcolare.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {cursore, scritta, pannello} from '../strumenti.mjs';

export const testo = [
  'Si lanci una moneta e si scriva 1 quando esce testa, 0 quando esce croce. Si continui finché la fila di cifre forma un programma completo per un certo calcolatore, e lo si avvii. Alcuni programmi si fermano, altri girano senza fine. La probabilità che quello ottenuto si fermi è un numero compreso fra 0 e 1. Gregory Chaitin lo definì nel 1975 e lo chiamò Omega.',
  'La definizione è limpida e il numero esiste, con le sue infinite cifre, ciascuna delle quali è 0 oppure 1. Eppure nessun programma può produrle, e nessun sistema di assiomi può stabilirne più di una quantità finita.',
  {titolo: 'Il peso di un programma'},
  'Perché la definizione funzioni bisogna sapere quando smettere di lanciare la moneta. Si chiede quindi che nessun programma sia l’inizio di un altro, come accade ai numeri di telefono, che sono completi appena composta l’ultima cifra. Un programma lungo n cifre esce allora con probabilità 2⁻ⁿ, che chiameremo il suo peso. La somma dei pesi di tutti i programmi non supera 1, perché due programmi diversi non possono uscire dagli stessi lanci.',
  {formula: 'Ω  =  somma dei pesi 2⁻ⁿ di tutti i programmi che si fermano'},
  'Il valore dipende dal linguaggio scelto, e si dovrebbe parlare di un Omega per ogni linguaggio. Le proprietà che seguono valgono per tutti i linguaggi in cui si può scrivere qualunque programma.',
  {esperimento: true},
  'Il linguaggio dell’esperimento è un giocattolo. Ogni programma contiene un numero intero di partenza e gli applica sempre la stessa regola: se il numero è pari lo dimezza, se è dispari lo moltiplica per cinque e aggiunge uno, e si ferma quando arriva a 1. Concedendo più passi, altri programmi si fermano e la somma cresce. Alcuni entrano in un ciclo e si possono scartare. Altri proseguono, e nessuno sa dire se si fermeranno. Già qui la terza cifra resta in sospeso: se il programma che parte da 7 si fermasse sarebbe 1, ed è una questione aperta.',
  {titolo: 'Le cifre di Omega risolvono la fermata'},
  'Si immagini di ricevere in dono le prime n cifre di Omega, scritto in base due. Esse formano un numero Ωₙ un poco più piccolo di Omega, e la differenza è minore di 2⁻ⁿ. Con questo dono si può stabilire, per ogni programma lungo al più n cifre, se si ferma.',
  'Si avviino tutti i programmi insieme, a turno: un passo del primo, poi un altro passo del primo e uno del secondo, poi uno per ciascuno dei primi tre, e così via, in modo che ognuno riceva tempo senza limite. Ogni volta che un programma si ferma se ne aggiunge il peso a una somma. La somma cresce verso Omega, e poiché Omega è maggiore di Ωₙ prima o poi lo supera.',
  {
    conclusione:
      'In quel momento si interrompe tutto. Un programma lungo al più n cifre che stesse ancora girando non si fermerà mai. Se lo facesse, aggiungerebbe alla somma un peso di almeno 2⁻ⁿ, e Omega supererebbe Ωₙ di 2⁻ⁿ o più, mentre la differenza è minore. Chi conosce le cifre di Omega sa quindi risolvere il [[fermata|problema della fermata]]. Un programma che le calcolasse tutte ne darebbe la soluzione, che non esiste.',
  },
  'Il dono sarebbe immenso. Molte congetture sugli interi equivalgono a chiedere se un breve programma che cerca un controesempio si ferma, e poche migliaia di cifre basterebbero a deciderle. Il tempo di attesa sarebbe però così lungo da rendere il metodo inservibile.',
  {titolo: 'Cifre senza una regola'},
  'Un numero come pi greco ha infinite cifre e un programma breve che le produce tutte. Per Omega la cosa è impossibile in un senso molto forte: per ottenere le prime n cifre occorre un programma lungo quasi n cifre. È la situazione di un messaggio casuale nel senso di [[kolmogorov|Kolmogorov]].',
  'Si supponga di avere un programma di m cifre che scrive le prime n di Omega. Grazie a queste, come si è visto, si trovano tutti i programmi lunghi al più n che si fermano, e se ne leggono i risultati. Si scriva poi il primo messaggio che non compare fra quei risultati. L’intera procedura è a sua volta un programma, formato da quello di m cifre e da un certo numero fisso c di istruzioni.',
  {
    conclusione:
      'Il messaggio trovato non è il risultato di alcun programma lungo al più n cifre, per come è stato scelto. Il programma che lo ha appena scritto deve essere più lungo di n. Si ha dunque m + c > n, ossia m > n − c. Le cifre di Omega si possono riassumere al massimo di una quantità fissa, per quante se ne considerino. Sono casuali come i lanci di una moneta, pur appartenendo a un numero ben definito.',
  },
  {titolo: 'Verità senza una ragione più breve'},
  'Resta da vedere che cosa ne possono sapere i matematici. Si prenda un sistema di assiomi che dimostri soltanto cose vere, e sia N la lunghezza di un programma che ne elenca i teoremi. Se il sistema stabilisse le prime n cifre di Omega, basterebbe scorrere l’elenco fino a trovarle. Si avrebbe un programma che le scrive, lungo N più una quantità fissa, più le poche cifre necessarie a indicare n.',
  {
    conclusione:
      'Quando n è grande, questa lunghezza è molto minore di n, contro quanto si è appena dimostrato. Il sistema può perciò stabilire soltanto un numero finito di cifre iniziali. Chaitin provò che il limite riguarda anche cifre prese qua e là: da un certo punto in poi, affermazioni come «la millesima cifra di Omega è 1» sono vere o false, e il sistema tace.',
  },
  'È di nuovo l’[[godel|incompletezza di Gödel]], vista da un’altra parte. Gödel costruisce una singola frase che sfugge agli assiomi. Omega ne fornisce infinite, e ne mostra il motivo: gli assiomi contengono una quantità limitata di informazione, e le cifre di Omega ne richiedono sempre di più.',
  {titolo: 'Sessantaquattro cifre'},
  'Che Omega sia incalcolabile non impedisce di conoscerne l’inizio. Nel 2002 Calude, Dinneen e Shu, per un linguaggio scelto da loro, esaminarono uno a uno i programmi più brevi, dimostrarono quali si fermano e ricavarono le prime 64 cifre. Cominciano con 0000001000000100. Per le successive ogni passo richiede dimostrazioni nuove, e da un certo punto in poi gli assiomi di cui disponiamo cesseranno di bastare.',
];

export const nesso = [
  'Le diciassette posizioni in piedi sono tutte diverse, e un compressore vi vedrebbe un messaggio che resiste. Chi conosce l’Ashtanga le riassume in poche parole, «le posizioni in piedi della prima serie», perché l’elenco si trova in un libro.',
  'La misura introdotta da Chaitin tiene conto di ogni possibile riassunto, purché un programma sappia svolgerlo. In quel senso nessuna sequenza di āsana è casuale, e Omega lo è.',
];

export const fonti = [
  ['Voce «Chaitin’s constant», Wikipedia', 'https://en.wikipedia.org/wiki/Chaitin%27s_constant'],
  [
    'C. S. Calude, M. J. Dinneen, C.-K. Shu, Computing a Glimpse of Randomness, 2002',
    'https://arxiv.org/pdf/nlin/0112022',
  ],
  ['C. S. Calude, M. A. Stay, From Heisenberg to Gödel via Chaitin', 'https://arxiv.org/pdf/quant-ph/0402197'],
  ['Successione A232711, la regola 5x + 1, OEIS', 'https://oeis.org/A232711'],
];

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
    viewBox: '0 0 260 62',
    class: 'few',
    role: 'img',
    'aria-label': 'I programmi, ciascuno largo quanto il suo peso, e la somma di quelli che si sono fermati',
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
      scritta(6, 7, 'i programmi, larghi quanto il loro peso', {'text-anchor': 'start'}),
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
      scritta(X((a + b) / 2), 55, 'Ω è in questo tratto', {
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
          h('span', {}, `parte da ${q.n}`),
          h(
            'span',
            {class: 'how'},
            q.ora === 'fermo' ? `fermo dopo ${q.fato[1]}` : q.ora === 'ciclo' ? 'gira in tondo' : 'in corso',
          ),
        ),
      ),
    );
    nota.textContent = `Con ${inCifre(p)} passi a testa, su ${inCifre(PROGRAMMI.length)} programmi ${inCifre(conta('fermo'))} si sono fermati, ${inCifre(conta('ciclo'))} girano in tondo e ${inCifre(conta('corso'))} sono in corso. Omega sta fra ${inCifre(a, 4)} e ${inCifre(b, 4)}. ${certe ? `In base due comincia con 0,${certe}, e le cifre seguenti sono ancora ignote.` : 'Nessuna cifra è ancora certa.'}`;
  };
  const P = cursore('Passi concessi', {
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
        'Pieni i programmi che si sono fermati, spenti quelli che girano in tondo, vuoti quelli in corso. I programmi più lunghi di 19 cifre sono contati fra gli incerti. Un linguaggio così povero non può esprimere ogni programma, e il suo Omega ha soltanto l’aspetto di quello vero.',
      ),
    ],
  );
}
