// Nessun programma sa se un altro si ferma.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {tasto, scritta, pannello} from '../strumenti.mjs';

export const testo = [
  'Si scelga un numero intero. Se è pari lo si divide per due, se è dispari lo si moltiplica per tre e si aggiunge uno. Si ripete con il risultato, e ci si ferma quando si arriva a 1. Partendo da 6 si passa per 3, 10, 5, 16, 8, 4, 2 e si finisce in otto passi. Partendo da 27 ce ne vogliono 111, e lungo la strada si sale fino a 9232.',
  'I calcolatori hanno provato tutti i numeri inferiori a 2⁷¹, più di duemila miliardi di miliardi, e ogni volta sono arrivati a 1. Che accada sempre è la congettura di Collatz, e nessuno sa dimostrarla. Se un numero facesse eccezione, il programma che lo segue girerebbe in eterno, e guardandolo lavorare non si potrebbe mai distinguere un’attesa lunga da un’attesa infinita.',
  {esperimento: true},
  {titolo: 'Un programma che giudica programmi'},
  'Sarebbe prezioso un programma F che esamina il testo di un altro programma e risponde se, avviato su un certo dato, prima o poi si fermerà. Ai programmatori segnalerebbe le istruzioni che si bloccano. Ai matematici darebbe molto di più: per decidere un’antica congettura si scriverebbe un programma che cerca un controesempio e si arresta quando lo trova, e si chiederebbe a F se quel programma si ferma. Un oggetto simile non esiste, e il motivo è di natura logica. Calcolatori più veloci non lo rimuoverebbero.',
  {titolo: 'La dimostrazione'},
  'Un programma è un testo, e i programmi sanno leggere testi. Si può quindi dare a un programma, come dato, il testo di un programma, e anche il proprio.',
  'Si supponga che F esista e risponda sempre correttamente. Con il suo aiuto si costruisce un programma D, che riceve il testo di un programma P e chiede a F: «P si ferma, se gli si dà il suo stesso testo?». Se F risponde di sì, D entra di proposito in un ciclo senza fine. Se F risponde di no, D si arresta. Il comportamento di D è l’opposto di quello che F prevede per P.',
  {
    conclusione:
      'Si dia ora a D il proprio testo. Se D si ferma, vuol dire che F aveva risposto di no, e aveva torto. Se D prosegue in eterno, F aveva risposto di sì, e aveva torto anche in questo caso. In entrambe le eventualità F sbaglia, contro l’ipotesi che rispondesse sempre correttamente. Un programma come F è dunque impossibile.',
  },
  {titolo: 'Da dove viene l’argomento'},
  'Lo stratagemma di costruire un oggetto che si differenzia da ciascun elemento di un elenco nel punto che lo riguarda si deve a Georg Cantor, che se ne servì per mostrare che i numeri reali sono più degli interi. Alan Turing lo portò nel mondo delle macchine nel 1936. L’enunciato sulla fermata viene di solito attribuito a lui, e uno studio recente ha precisato la vicenda: Turing dimostrò indecidibili due problemi equivalenti, mentre il nome e la forma riportata qui sono successivi. Dalla stessa impossibilità si ricavano i [[godel|teoremi di incompletezza]] e il [[omega|numero Omega]].',
  {titolo: 'Che cosa rimane possibile'},
  'Il teorema esclude un metodo valido per tutti i programmi e lascia spazio a risposte parziali. Un programma che contiene soltanto ripetizioni con un numero di giri stabilito in partenza si ferma sempre, e lo si vede leggendolo. Anche su Collatz qualcosa si sa. Nel 2019 Terence Tao ha dimostrato che quasi tutti i numeri, in un senso statistico preciso, scendono al di sotto di qualunque soglia che cresca all’infinito, per quanto lentamente. Da «quasi tutti» a «tutti» la distanza è ancora intera.',
];

export const nesso = [
  'Le sequenze del sito sono programmi della specie più docile. Una parte si ripete un numero di volte scritto in anticipo, perciò la pratica finisce sempre e la sua durata si calcola prima di cominciare.',
  'Manca il modo di scrivere «ripeti finché il respiro è calmo», l’istruzione che un insegnante dà a voce. Una sequenza che la contenesse potrebbe durare un tempo che nessuno conosce prima.',
];

export const fonti = [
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
];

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
    'aria-label': 'I valori della sequenza, passo dopo passo',
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const fila = h('p', {class: 'note'});
  const mostra = () => {
    const n = Math.floor(+campo.value);
    if (!(n >= 1 && n <= 999999)) {
      nota.textContent = 'Scegli un numero intero fra 1 e 999 999.';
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
      scritta(250, 10, 'scala logaritmica', {'text-anchor': 'end'}),
    );
    nota.textContent = `Da ${inCifre(n)} si arriva a 1 in ${inCifre(v.length - 1)} ${v.length === 2 ? 'passo' : 'passi'}; il valore più alto è ${inCifre(max)}.`;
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
    'aria-label': 'Numero di partenza',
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
      h('label', {class: 'slide text'}, h('span', {}, 'Partenza'), campo),
      tasto(
        'Più uno',
        () => {
          campo.value = Math.min(999999, Math.floor(+campo.value || 0) + 1);
          mostra();
        },
        true,
      ),
      tasto('Il più lento sotto 10 000', lento),
    ],
    [nota, fila],
  );
}
