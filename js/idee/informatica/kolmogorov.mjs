// Il programma più breve.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {scritta, pannello} from '../strumenti.mjs';

export const testo = [
  'Si confrontino due file di mille cifre. La prima è 142857 ripetuto fino in fondo, e si detta al telefono con una frase. La seconda è uscita da mille estrazioni a sorte, e per dettarla bisogna leggerla tutta. La differenza è evidente, eppure la teoria della probabilità non la vede: in mille estrazioni le due file hanno la stessa probabilità di uscire. Negli anni Sessanta Ray Solomonoff, Andrej Kolmogorov e Gregory Chaitin trovarono, ciascuno per conto proprio, il modo di esprimerla.',
  {titolo: 'La definizione'},
  'Si scelga un linguaggio di programmazione. La complessità di un messaggio x, indicata con K(x), è la lunghezza del programma più breve che scrive x e poi si ferma.',
  'Un messaggio pieno di regolarità ha un programma molto più corto di sé. Un messaggio si dice casuale quando il programma più breve è lungo all’incirca quanto lui, e consiste in sostanza nell’ordine di scriverlo com’è. Un [[cassetti|conteggio]] mostra che i messaggi di questo secondo tipo sono la grande maggioranza.',
  {esperimento: true},
  'Le cifre di pi greco sono l’esempio più istruttivo. Un compressore non vi trova alcuna regolarità, e a guardarle si direbbero estratte a sorte. Le produce un programma di due righe, dunque la loro complessità è bassa.',
  {titolo: 'Il linguaggio conta poco'},
  'La definizione sembra dipendere dal linguaggio scelto. Se ne prendano due, il primo e il secondo. Nel secondo si può scrivere un interprete del primo, cioè un programma che ne legge i programmi e li esegue. Sia c la lunghezza dell’interprete.',
  {
    conclusione:
      'Ogni programma del primo linguaggio, preceduto dall’interprete, diventa un programma del secondo. La complessità misurata nel secondo supera quella misurata nel primo di c al massimo. Scambiando i ruoli si ottiene il limite opposto. Le due misure differiscono quindi per una quantità fissa, che per messaggi molto lunghi diventa trascurabile.',
  },
  {titolo: 'Un gioco di parole'},
  '«Il più piccolo numero che non si può definire con meno di venti parole» è una frase che definisce un numero. Le sue parole, però, sono quattordici. Il paradosso porta il nome di un bibliotecario di Oxford, G. G. Berry, e si scioglie osservando che «definire» è un verbo troppo vago. Se si dice «calcolare con un programma» la vaghezza scompare, e il gioco diventa una dimostrazione.',
  {titolo: 'La dimostrazione'},
  'Si supponga che esista un programma capace di calcolare K(x) per ogni messaggio x. Lo si usi come parte di un altro programma, che chiameremo B:',
  {
    codice: [
      'esamina i messaggi uno dopo l’altro, dai più corti ai più lunghi',
      'di ciascuno calcola la complessità K',
      'al primo che ha K maggiore di n, scrivilo e fermati',
    ].join('\n'),
  },
  'B trova sempre ciò che cerca, perché i programmi lunghi al più n sono in numero finito, mentre i messaggi sono infiniti. Quanto è lungo B? Contiene il programma che calcola K, poche altre istruzioni e il numero n. Le prime due parti hanno una lunghezza fissa. Il numero n occupa pochissimo spazio: un milione si scrive con sette cifre, un miliardo con dieci.',
  {
    conclusione:
      'Se n è abbastanza grande, B è più corto di n. Eppure scrive un messaggio di complessità maggiore di n, che per definizione nessun programma lungo al più n può scrivere. La contraddizione ricade sull’unica ipotesi fatta. Nessun programma calcola K.',
  },
  {titolo: 'Avvicinarsi dall’alto'},
  'Un limite superiore si trova sempre: qualunque programma che scriva x ne fornisce uno, e i compressori fanno proprio questo mestiere. Ciò che manca è un modo generale per sapere quando fermarsi. Si potrebbero provare tutti i programmi più corti, se si sapesse quali girano senza fine, e il [[fermata|problema della fermata]] lo impedisce.',
  'Chaitin ne ricavò una conseguenza per la matematica. Quasi tutti i messaggi hanno complessità altissima, e un sistema di assiomi può dimostrarlo di uno in particolare soltanto fino a una certa soglia, che dipende dal sistema. È un’altra strada verso l’[[godel|incompletezza]], e la stessa idea conduce al [[omega|numero Omega]].',
];

export const nesso = [
  'La pratica breve contiene trenta voci scritte e cinquantadue passi eseguiti, perché il saluto si ripete tre volte. Il testo della sequenza è un programma che la produce, e la sua lunghezza è un limite superiore alla complessità.',
  'Se ne esista uno più corto si può scoprire solo trovandolo. Conviene anche ricordare che cosa la misura ignora: una sequenza di complessità bassa può essere difficilissima da eseguire, e il primo saluto, breve da descrivere, richiede mesi per essere imparato bene.',
];

export const fonti = [
  ['M. Ferbus-Zanda, S. Grigorieff, Kolmogorov complexity in perspective', 'https://arxiv.org/pdf/0801.0354'],
  ['P. Grünwald, P. Vitányi, Algorithmic information theory', 'https://arxiv.org/pdf/0809.2754'],
  ['Voce «Berry paradox», Wikipedia', 'https://en.wikipedia.org/wiki/Berry_paradox'],
];

/* ---------- the shortest program for a thousand digits ---------- */
// The text shown on the page is the source of the function that wrote the digits.
// Each one is kept on one line because its length is part of the experiment.
/* eslint-disable one-var */
// prettier-ignore
export const FILE = {
  periodo: ['142857 ripetuto', () => '142857'.repeat(167).slice(0, 1000)],
  interi: ['Tutti i numeri in fila', () => { let s = ''; for (let i = 1; s.length < 1000; i++) s += i; return s.slice(0, 1000); }],
  pi: ['Pi greco', () => { const z = 10n ** 1010n, f = x => { let s = 0n, t = z / x, n = 1n, g = 1n; while (t) { s += g * t / n; t /= x * x; n += 2n; g = -g; } return s; }; return String(4n * (4n * f(5n) - f(239n))).slice(0, 1000); }],
  caso: ['Cifre a caso', null],
};
/* eslint-enable */
async function comprimi(t) {
  const c = await new Response(new Blob([t]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer();
  return c.byteLength;
}
export function esperimento() {
  const chi = h('div', {class: 'chips', role: 'group', 'aria-label': 'File'});
  const testo = h('p', {class: 'digits-text'});
  const prog = h('pre', {class: 'code wrap', tabindex: 0, 'aria-label': 'Il programma'});
  const svg = el('svg', {
    viewBox: '0 0 260 52',
    class: 'few',
    role: 'img',
    'aria-label': 'Lunghezza dell’elenco, del file compresso e del programma',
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
    prog.textContent = src || `() => '${s.slice(0, 60)}…'   // e così via, per tutte le mille cifre`;
    let zip = null;
    try {
      zip = await comprimi(s);
    } catch {
      /* the browser has no compressor: the other two lengths are enough */
    }
    if (io !== giro) return;
    const righe = [['elenco', TUTTO], ...(zip ? [['compresso', zip]] : []), ['programma', src ? src.length : TUTTO]];
    const max = Math.max(...righe.map(r => r[1]));
    const X = v => (v / max) * 138;
    svg.replaceChildren(
      ...righe.flatMap(([t, v], i) => [
        scritta(56, 13 + i * 15, t, {'text-anchor': 'end'}),
        el('rect', {
          x: 60,
          y: 7 + i * 15,
          width: X(v),
          height: 9,
          fill: t === 'programma' ? 'var(--campo)' : 'var(--gold)',
          'fill-opacity': t === 'elenco' ? 0.4 : 0.8,
        }),
        scritta(64 + X(v), 13.5 + i * 15, `${inCifre(v)} byte`, {'text-anchor': 'start', fill: 'var(--bright)'}),
      ]),
    );
    nota.textContent = {
      periodo:
        'Il compressore e il programma si accorgono entrambi della ripetizione. Il programma è un poco più lungo, perché spende caratteri per le parole del linguaggio.',
      interi: 'La regola è semplicissima da enunciare. Il compressore ne coglie soltanto una parte.',
      pi: 'Per il compressore queste cifre valgono quanto cifre a caso. Il programma le calcola tutte, e scriverne un milione richiederebbe soltanto di cambiare due numeri.',
      caso: 'Nessuno dei due riesce ad accorciarle: il programma migliore che si conosca contiene l’elenco. Che non ne esista uno più breve è quasi certo, e in generale impossibile da dimostrare.',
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
        'Il programma mostrato è quello che ha prodotto le cifre su questa pagina, scritto in JavaScript. Mille cifre decimali, senza alcuna compressione, si possono scrivere in 416 byte.',
      ),
    ],
  );
}
