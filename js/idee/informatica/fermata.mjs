// Nessun programma sa se un altro si ferma.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {tasto, scritta, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Dato un numero intero, lo si divida per due se è pari, lo si moltiplichi per tre e si aggiunga uno se è dispari, e si ripeta l’operazione sul risultato fino a ottenere 1. A partire da 6 si incontrano 3, 10, 5, 16, 8, 4, 2, e il procedimento termina in otto passi; a partire da 27 ne occorrono 111, e i valori intermedi raggiungono 9232.',
  'Il calcolo è stato eseguito per tutti i numeri inferiori a 2⁷¹, oltre duemila miliardi di miliardi, e ha sempre condotto a 1. Che ciò accada in ogni caso è l’enunciato della congettura di Collatz, tuttora priva di dimostrazione. Se un numero costituisse un’eccezione, il relativo programma proseguirebbe indefinitamente, e dalla sola osservazione dell’esecuzione non si potrebbe distinguere un’attesa lunga da un’attesa infinita.',
  {esperimento: true},
  {titolo: 'Un programma che esamina programmi'},
  'Sarebbe di grande utilità un programma F capace di esaminare il testo di un altro programma e di stabilire se, avviato su un determinato dato, esso si arresterà. Ai programmatori segnalerebbe le esecuzioni senza termine; ai matematici offrirebbe assai di più, poiché per decidere una congettura basterebbe scrivere un programma che ne cerchi un controesempio, arrestandosi qualora lo trovi, e sottoporlo a F. Un simile programma non esiste, e la ragione è di natura logica: nessun aumento della velocità dei calcolatori potrebbe rimuoverla.',
  {titolo: 'La dimostrazione'},
  'Un programma è un testo, e i programmi possono ricevere testi come dati. A un programma si può dunque fornire il testo di un programma, compreso il proprio.',
  'Si supponga che F esista e risponda sempre correttamente. Servendosene, si costruisca un programma D che riceve il testo di un programma P e sottopone a F la questione: «P si arresta quando riceve come dato il proprio testo?». Se F risponde affermativamente, D entra deliberatamente in un ciclo senza fine; se F risponde negativamente, D si arresta. Il comportamento di D è dunque l’opposto di quello che F prevede per P.',
  {
    conclusione:
      'Si fornisca ora a D il proprio testo. Se D si arresta, F ha risposto negativamente, e la risposta è errata; se D prosegue indefinitamente, F ha risposto affermativamente, e la risposta è errata anche in questo caso. In entrambe le eventualità F commette un errore, in contraddizione con l’ipotesi. Un programma come F è pertanto impossibile.',
  },
  {titolo: 'L’origine dell’argomento'},
  'L’idea di costruire un oggetto che differisca da ciascun elemento di un elenco in almeno un punto si deve a Georg Cantor, che se ne servì per dimostrare che i numeri reali sono più numerosi degli interi. Nel 1936 Alan Turing la applicò alle macchine. L’enunciato sulla fermata viene di solito attribuito a lui, ma uno studio recente ha precisato la vicenda: Turing dimostrò l’indecidibilità di due problemi equivalenti, mentre la denominazione e la forma qui riportata sono successive. Dallo stesso risultato si ricavano i [[godel|teoremi di incompletezza]] e il [[omega|numero Omega]].',
  {titolo: 'Le risposte parziali'},
  'Il teorema esclude un metodo valido per tutti i programmi e lascia aperta la possibilità di risposte parziali. Un programma che contenga soltanto ripetizioni in numero prestabilito si arresta sempre, e la proprietà è riconoscibile dal testo. Anche sulla congettura di Collatz esistono risultati parziali: nel 2019 Terence Tao ha dimostrato che quasi tutti i numeri, in un senso statistico preciso, scendono al di sotto di qualunque soglia che cresca all’infinito, per quanto lentamente. Fra «quasi tutti» e «tutti» la distanza rimane tuttavia incolmata.',
]);

export const nesso = traduci([
  'Le sequenze del sito sono programmi della specie più semplice. Ogni parte si ripete un numero di volte stabilito in anticipo, cosicché la pratica termina sempre e la sua durata può essere calcolata prima dell’inizio.',
  'Non è prevista un’istruzione del tipo «ripeti finché il respiro è calmo», quale un insegnante può impartire a voce. La durata di una sequenza che la contenesse non sarebbe determinabile in anticipo.',
]);

export const fonti = traduci([
  [
    'J. D. Hamkins, T. Nenu, Did Turing prove the undecidability of the halting problem?, 2024',
    'https://arxiv.org/pdf/2407.00680',
  ],
  [
    'T. Tao, Almost all orbits of the Collatz map attain almost bounded values',
    'https://doi.org/10.48550/arXiv.1909.03562',
  ],
  [
    'V. Angeltveit, An improved algorithm for checking the Collatz Conjecture, 2026',
    'https://arxiv.org/html/2602.10466v1',
  ],
]);

/* ---------- does it stop? ---------- */
export function grandine(n) {
  const v = [n];
  while (n !== 1 && v.length < 5000) {
    n = n % 2 ? 3 * n + 1 : n / 2;
    v.push(n);
  }
  return v;
}
export function esperimento() {
  const svg = el('svg', {
    viewBox: '0 0 260 112',
    class: 'few',
    role: 'img',
    'aria-label': tr`I valori della sequenza, passo dopo passo`,
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const fila = h('p', {class: 'note'});
  const mostra = () => {
    const n = Math.floor(+campo.value);
    if (!(n >= 1 && n <= 999999)) {
      nota.textContent = tr`Inserisci un numero intero fra 1 e 999 999.`;
      return;
    }
    const v = grandine(n);
    const max = Math.max(...v);
    const L = Math.log(Math.max(2, max));
    const X = i => 10 + (i / Math.max(1, v.length - 1)) * 240;
    const Y = x => 100 - (Math.log(x) / L) * 82;
    svg.replaceChildren(
      el('line', {x1: 10, x2: 250, y1: 100, y2: 100, stroke: 'var(--edge)', 'stroke-width': 0.5}),
      el('path', {
        d: v.map((x, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(x).toFixed(1)}`).join(''),
        fill: 'none',
        stroke: 'var(--campo)',
        'stroke-width': 0.9,
        'stroke-linejoin': 'round',
      }),
      ...(v.length <= 40 ? v.map((x, i) => el('circle', {cx: X(i), cy: Y(x), r: 1.3, fill: 'var(--campo)'})) : []),
      scritta(10, 109, '1', {'text-anchor': 'start'}),
      scritta(10, 10, inCifre(max), {'text-anchor': 'start'}),
      scritta(250, 10, tr`scala logaritmica`, {'text-anchor': 'end'}),
    );
    nota.textContent = tr`Da ${inCifre(n)} si raggiunge 1 in ${inCifre(v.length - 1)} ${v.length === 2 ? tr`passo` : tr`passi`}; il valore massimo è ${inCifre(max)}.`;
    fila.textContent =
      v
        .slice(0, 14)
        .map(x => inCifre(x))
        .join(' → ') + (v.length > 14 ? ' → …' : '');
  };
  const campo = h('input', {
    type: 'number',
    min: 1,
    max: 999999,
    step: 1,
    value: 27,
    inputmode: 'numeric',
    'aria-label': tr`Numero di partenza`,
    oninput: () => mostra(),
  });
  const lento = () => {
    let m = 1;
    let p = 0;
    for (let n = 1; n < 10000; n++) {
      let x = n;
      let c = 0;
      while (x !== 1) {
        x = x % 2 ? 3 * x + 1 : x / 2;
        c++;
      }
      if (c > p) {
        p = c;
        m = n;
      }
    }
    campo.value = m;
    mostra();
  };
  mostra();
  return pannello(
    svg,
    [
      h('label', {class: 'slide text'}, h('span', {}, tr`Partenza`), campo),
      tasto(
        tr`Più uno`,
        () => {
          campo.value = Math.min(999999, Math.floor(+campo.value || 0) + 1);
          mostra();
        },
        true,
      ),
      tasto(tr`Il più lento sotto 10 000`, lento),
    ],
    [nota, fila],
  );
}
