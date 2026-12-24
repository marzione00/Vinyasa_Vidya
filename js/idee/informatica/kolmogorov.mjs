// Il programma più breve.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {scritta, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Si considerino due successioni di mille cifre. La prima ripete 142857 fino alla fine, e una sola frase è sufficiente a descriverla; la seconda proviene da mille estrazioni casuali, e per comunicarla è necessario enumerarne tutte le cifre. La differenza, benché evidente, sfugge alla teoria della probabilità, secondo la quale in mille estrazioni le due successioni sono ugualmente probabili. Negli anni Sessanta Ray Solomonoff, Andrej Kolmogorov e Gregory Chaitin individuarono, indipendentemente, il modo di esprimerla.',
  {titolo: 'La definizione'},
  'Fissato un linguaggio di programmazione, si definisce complessità di un messaggio x, e si indica con K(x), la lunghezza del più breve programma che scrive x e si arresta.',
  'Per un messaggio ricco di regolarità esiste un programma molto più breve del messaggio stesso. Un messaggio si dice casuale quando il programma più breve ha all’incirca la sua stessa lunghezza, e consiste in sostanza nell’istruzione di riprodurlo integralmente. Un semplice [[cassetti|conteggio]] mostra che i messaggi di questo secondo tipo costituiscono la grande maggioranza.',
  {esperimento: true},
  'Le cifre di pi greco offrono l’esempio più istruttivo. Un programma di compressione non vi individua alcuna regolarità, e l’aspetto è quello di una successione casuale. Le genera tuttavia un programma di due righe, e la loro complessità è di conseguenza bassa.',
  {titolo: 'L’indipendenza dal linguaggio'},
  'La definizione sembra dipendere dal linguaggio prescelto. Se ne considerino due. Nel secondo è possibile scrivere un interprete del primo, ossia un programma che ne legga i programmi e li esegua. Sia c la lunghezza dell’interprete.',
  {
    conclusione:
      'Ogni programma del primo linguaggio, preceduto dall’interprete, diviene un programma del secondo. La complessità misurata nel secondo supera dunque quella misurata nel primo al massimo di c, e scambiando i ruoli si ottiene il limite opposto. Le due misure differiscono pertanto per una quantità limitata, trascurabile quando i messaggi sono molto lunghi.',
  },
  {titolo: 'Il paradosso di Berry'},
  'L’espressione «il più piccolo numero che non si può definire con meno di venti parole» definisce un numero; le parole che la compongono, però, sono quattordici. Il paradosso, che prende il nome da G. G. Berry, bibliotecario di Oxford, si risolve osservando che il verbo «definire» è troppo vago. Sostituendolo con «calcolare mediante un programma» la vaghezza scompare, e il paradosso si trasforma in una dimostrazione.',
  {titolo: 'La dimostrazione'},
  'Si supponga che esista un programma capace di calcolare K(x) per ogni messaggio x, e lo si impieghi come parte di un secondo programma, che si indicherà con B:',
  {
    codice: [
      'esamina i messaggi in successione, dai più brevi ai più lunghi',
      'di ciascuno calcola la complessità K',
      'al primo con K maggiore di n, scrivilo e arrestati',
    ].join('\n'),
  },
  'Il programma B trova sempre il messaggio cercato, poiché i programmi di lunghezza non superiore a n sono in numero finito, mentre i messaggi sono infiniti. Se ne esamini ora la lunghezza. B contiene il programma che calcola K, poche altre istruzioni e il numero n. Le prime due parti hanno una lunghezza fissa, mentre la scrittura di n occupa uno spazio ridottissimo: sette cifre per un milione, dieci per un miliardo.',
  {
    conclusione:
      'Per n sufficientemente grande, B è più breve di n. Esso scrive tuttavia un messaggio di complessità maggiore di n, che per definizione nessun programma di lunghezza non superiore a n può scrivere. La contraddizione dimostra la falsità dell’unica ipotesi formulata: nessun programma calcola K.',
  },
  {titolo: 'Le stime per eccesso'},
  'Un limite superiore è sempre disponibile, giacché lo fornisce qualunque programma che scriva x; tale è appunto la funzione dei programmi di compressione. Manca invece un criterio generale per riconoscere il valore minimo. Si potrebbero esaminare tutti i programmi più brevi, se fosse possibile stabilire quali non si arrestino mai, ma lo impedisce il [[fermata|problema della fermata]].',
  'Chaitin ne ricavò una conseguenza per la matematica. Quasi tutti i messaggi hanno complessità elevatissima, ma un sistema di assiomi può dimostrarlo, per un messaggio determinato, soltanto fino a una soglia che dipende dal sistema. Si perviene così per altra via all’[[godel|incompletezza]], e la stessa idea conduce al [[omega|numero Omega]].',
]);

export const nesso = traduci([
  'La pratica breve comprende trenta voci scritte e cinquantadue passi eseguiti, poiché il saluto si ripete tre volte. Il testo della sequenza è un programma che la genera, e la sua lunghezza costituisce un limite superiore alla complessità.',
  'L’esistenza di un testo più breve può essere accertata soltanto esibendolo. Occorre inoltre ricordare che la misura prescinde dalla difficoltà di esecuzione: il primo saluto, breve da descrivere, richiede mesi di apprendimento.',
]);

export const fonti = traduci([
  ['M. Ferbus-Zanda, S. Grigorieff, Kolmogorov complexity in perspective', 'https://arxiv.org/pdf/0801.0354'],
  ['P. Grünwald, P. Vitányi, Algorithmic information theory', 'https://arxiv.org/pdf/0809.2754'],
  ['Voce «Berry paradox», Wikipedia', 'https://en.wikipedia.org/wiki/Berry_paradox'],
]);

/* ---------- the shortest program for a thousand digits ---------- */
// The text shown on the page is the source of the function that wrote the digits.
// Each one is kept on one line because its length is part of the experiment.
/* eslint-disable one-var */
// prettier-ignore
export const FILE = {
  periodo: [tr`142857 ripetuto`, () => '142857'.repeat(167).slice(0, 1000)],
  interi: [tr`Successione dei numeri interi`, () => { let s = ''; for (let i = 1; s.length < 1000; i++) s += i; return s.slice(0, 1000); }],
  pi: [tr`Pi greco`, () => { const z = 10n ** 1010n, f = x => { let s = 0n, t = z / x, n = 1n, g = 1n; while (t) { s += g * t / n; t /= x * x; n += 2n; g = -g; } return s; }; return String(4n * (4n * f(5n) - f(239n))).slice(0, 1000); }],
  caso: [tr`Cifre casuali`, null],
};
/* eslint-enable */
async function comprimi(t) {
  const c = await new Response(new Blob([t]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer();
  return c.byteLength;
}
export function esperimento() {
  const chi = h('div', {class: 'chips', role: 'group', 'aria-label': tr`File`});
  const testo = h('p', {class: 'digits-text'});
  const prog = h('pre', {class: 'code wrap', tabindex: 0, 'aria-label': tr`Il programma`});
  const svg = el('svg', {
    viewBox: '0 0 260 52',
    class: 'few',
    role: 'img',
    'aria-label': tr`Lunghezza dell’elenco, del file compresso e del programma`,
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const TUTTO = Math.ceil((1000 * Math.log2(10)) / 8);
  let giro = 0;
  const scegli = async k => {
    const io = ++giro;
    const [, f] = FILE[k];
    const s = f ? f() : Array.from(crypto.getRandomValues(new Uint32Array(1000)), x => x % 10).join('');
    const src = f ? String(f) : null;
    chi.replaceChildren(
      ...Object.entries(FILE).map(([q, [t]]) =>
        h('button', {type: 'button', 'aria-pressed': q === k, onclick: () => scegli(q)}, t),
      ),
    );
    testo.textContent = `${s.slice(0, 180)}…`;
    prog.textContent = src || tr`() => '${s.slice(0, 60)}…'   // e così via, per tutte le mille cifre`;
    let zip = null;
    try {
      zip = await comprimi(s);
    } catch {
      /* the browser has no compressor: the other two lengths are enough */
    }
    if (io !== giro) return;
    const righe = [
      [tr`elenco`, TUTTO, 0.4],
      ...(zip ? [[tr`compresso`, zip, 0.8]] : []),
      [tr`programma`, src ? src.length : TUTTO, 0.8, 'var(--campo)'],
    ];
    const max = Math.max(...righe.map(r => r[1]));
    const X = v => (v / max) * 138;
    svg.replaceChildren(
      ...righe.flatMap(([t, v, piena, tinta = 'var(--gold)'], i) => [
        scritta(56, 13 + i * 15, t, {'text-anchor': 'end'}),
        el('rect', {
          x: 60,
          y: 7 + i * 15,
          width: X(v),
          height: 9,
          fill: tinta,
          'fill-opacity': piena,
        }),
        scritta(64 + X(v), 13.5 + i * 15, tr`${inCifre(v)} byte`, {'text-anchor': 'start', fill: 'var(--bright)'}),
      ]),
    );
    nota.textContent = {
      periodo: tr`Sia il programma di compressione sia il programma generatore sfruttano la ripetizione. Il secondo è lievemente più lungo, a causa dei caratteri richiesti dalle parole del linguaggio.`,
      interi: tr`La regola ha un enunciato semplicissimo, del quale il programma di compressione coglie soltanto una parte.`,
      pi: tr`Per il programma di compressione queste cifre equivalgono a cifre casuali. Il programma generatore le calcola tutte, e per scriverne un milione sarebbe sufficiente modificare due numeri.`,
      caso: tr`Nessuno dei due riesce ad abbreviarle: il miglior programma noto contiene l’intero elenco. Che non ne esista uno più breve è quasi certo, ma in generale indimostrabile.`,
    }[k];
  };
  scegli('periodo');
  return pannello(
    h('div', {}, testo, prog, svg),
    [chi],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        tr`Il programma riportato, scritto in JavaScript, è quello che ha generato le cifre di questa pagina. Mille cifre decimali, senza alcuna compressione, possono essere scritte in 416 byte.`,
      ),
    ],
  );
}
