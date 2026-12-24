// Una traiettoria vale per tutte.
import {h, el, quieto} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {tasto, scritta, anima, pannello} from '../strumenti.mjs';

export const testo = [
  'Un termometro appeso in una stanza riceve per qualche secondo gli urti di miliardi di molecole, e ne segna la media nel tempo. La meccanica statistica calcola un’altra cosa. Immagina tutti gli stati in cui l’aria della stanza potrebbe trovarsi e fa la media su di essi. Maxwell e Boltzmann supposero che i due numeri coincidessero. Fra il 1931 e il 1932 George Birkhoff e John von Neumann dimostrarono, in due forme diverse, a quali condizioni è vero.',
  {titolo: 'Gli ingredienti'},
  'Si rappresenti lo stato del sistema con un punto in uno spazio, e il passare del tempo con una regola che sposta il punto, un passo dopo l’altro. Sia A una regione dello spazio, per esempio quella degli stati in cui uno strumento segna più di venti gradi. La media nel tempo è la frazione dei passi che il punto trascorre in A. La media sullo spazio è il volume di A, che indichiamo con |A|, avendo posto uguale a 1 il volume totale.',
  'Le condizioni sono due. La prima è che la regola conservi i volumi: un insieme di punti si può stirare e piegare, e occupa sempre lo stesso spazio. Per i sistemi della meccanica lo assicura un teorema di Joseph Liouville. La seconda è che lo spazio sia indivisibile. Se lo si potesse dividere in due parti dalle quali i punti non escono mai, chi parte nella prima ignorerebbe la seconda, e la sua media nel tempo racconterebbe solo metà della storia. Una regola senza divisioni di questo genere si dice ergodica.',
  {esperimento: true},
  {titolo: 'Un numero uguale quasi ovunque'},
  'Si parta da un punto x e si segua la frazione di tempo trascorsa in A, mentre i passi aumentano. In principio potrebbe oscillare senza fine. Si chiami m(x) il valore più alto a cui continua a riavvicinarsi. Aggiungere o togliere un passo all’inizio è irrilevante quando se ne contano milioni, perciò m ha lo stesso valore in un punto e nel successivo.',
  'I punti in cui m supera un certo valore formano allora una parte dello spazio dalla quale non si esce. Per l’ipotesi di indivisibilità essa occupa tutto il volume oppure un volume nullo. Ciò accade per qualunque valore si scelga, e quindi m è un unico numero, uguale per tutti i punti a parte un insieme di volume nullo.',
  {titolo: 'La dimostrazione'},
  'Si vuole provare che m non supera |A|. Si scelga una tolleranza ε, piccola a piacere. Per come è definito m, partendo da qualunque x e aspettando quanto basta, la frazione di tempo trascorsa in A arriva almeno a m − ε. Sia n(x) il numero di passi che occorrono, e si supponga per ora che non superi mai un certo M.',
  'Si segua una traiettoria per N passi, con N enorme, e la si tagli in blocchi. Il primo parte da x e dura n(x) passi. Il secondo parte dal punto raggiunto e dura quanto occorre a quel punto, e così di seguito. In ogni blocco la frazione dei passi in A è almeno m − ε. In fondo avanza un blocco incompleto, più corto di M. I passi trascorsi in A sono perciò almeno (m − ε)(N − M).',
  'Si faccia ora la media di questo numero su tutti i punti di partenza. A ogni passo, la parte dei punti che si trova in A ha volume |A|, perché la regola conserva i volumi. Su N passi la media vale esattamente N · |A|. Ne segue',
  {formula: 'N · |A|  ≥  (m − ε)(N − M)'},
  'Si divida per N e lo si faccia crescere. Il rapporto M/N svanisce e rimane |A| ≥ m − ε. La tolleranza era arbitraria, quindi m è al più |A|.',
  'Rimane da togliere l’ipotesi su M. Se lo si prende abbastanza grande, i punti che chiedono più di M passi occupano un volume minore di ε. Li si conta come se appartenessero ad A, ciascuno con un blocco di un solo passo. Il volume di A aumenta così di meno di ε, e la conclusione è la stessa.',
  {
    conclusione:
      'Il ragionamento si può ripetere per la regione fuori da A, che ha volume 1 − |A|. Dice che anche il valore più basso a cui la frazione continua a riavvicinarsi è almeno |A|. Il più alto è al più |A|, il più basso è almeno |A|: i due coincidono, le oscillazioni si spengono, e la frazione di tempo trascorsa in A tende al suo volume.',
  },
  'La prima dimostrazione di Birkhoff era molto più lunga. Questa segue un’idea di Teturo Kamae, che Yitzhak Katznelson e Benjamin Weiss semplificarono nel 1982.',
  {titolo: 'Che cosa resta aperto'},
  'Provare che un sistema concreto è ergodico è di solito molto difficile, e ci si è riusciti per pochi modelli, fra cui alcuni biliardi. Il teorema, inoltre, tace sui tempi. Perché un gas visiti anche una piccola parte dei suoi stati l’età dell’universo è troppo breve. I termometri funzionano per una ragione in più: temperatura e pressione hanno quasi lo stesso valore in quasi tutti gli stati, e il gas ci arriva in fretta, come mostra il [[acca|teorema H]].',
];

export const nesso = [
  'L’altezza media del baricentro nella prima serie si può ottenere in due modi. Si segue una persona dall’inizio alla fine, oppure si fotografa una sala in cui ciascuno è a un punto diverso della serie. Se i presenti sono sparsi in modo uniforme lungo la sua durata, i due risultati coincidono.',
  'L’ipotesi essenziale è che tutti percorrano la stessa serie. In una sala dove metà delle persone pratica la prima e metà l’intermedia lo spazio è diviso in due, e seguire una persona sola dà un’idea falsa dell’insieme. Lo stesso errore si commette quando dalla storia di un praticante si traggono conclusioni per chiunque.',
];

export const fonti = [
  [
    'C. C. Moore, Ergodic theorem, ergodic theory, and statistical mechanics, 2015',
    'https://pmc.ncbi.nlm.nih.gov/articles/PMC4343160',
  ],
  ['Y. Katznelson, B. Weiss, A simple proof of some ergodic theorems, 1982', 'https://doi.org/10.1007/BF02761409'],
  [
    'P. Duarte, Birkhoff and Kingman’s Theorems, Università di Lisbona',
    'https://webpages.ciencias.ulisboa.pt/~pmduarte/teoria_ergodica/Birkhoff-Kingman.pdf',
  ],
];

/* ---------- time average and space average ---------- */
const GRANDE = 2147483647;
export const REGOLE = {
  deriva: {
    t: 'Passo irrazionale',
    f: ([x, y]) => [(x + Math.SQRT2 - 1) % 1, (y + Math.sqrt(3) - 1) % 1],
    dice: 'Lo spazio è indivisibile: la traiettoria lo riempie tutto.',
  },
  gatto: {
    t: 'Stira e ripiega',
    f: ([x, y]) => {
      const a = Math.round(x * GRANDE);
      const b = Math.round(y * GRANDE);
      return [((2 * a + b) % GRANDE) / GRANDE, ((a + b) % GRANDE) / GRANDE];
    },
    dice: 'Il quadrato viene stirato e ripiegato a ogni passo. La traiettoria pare casuale e riempie tutto lo spazio.',
  },
  razionale: {
    t: 'Passo razionale',
    f: ([x, y]) => [(x + 0.2) % 1, (y + 0.4) % 1],
    dice: 'La traiettoria torna su sé stessa dopo cinque passi. Lo spazio è diviso in infinite parti separate, e il risultato dipende dal punto di partenza.',
  },
};
const RAGGIO = 0.3;
const AREA = Math.PI * RAGGIO ** 2;
const dentro = ([x, y]) => (x - 0.5) ** 2 + (y - 0.5) ** 2 < RAGGIO ** 2;
export function frazione(id, da, n) {
  let p = da;
  let k = 0;
  for (let i = 0; i < n; i++) {
    if (dentro(p)) k++;
    p = REGOLE[id].f(p);
  }
  return k / n;
}
export function esperimento() {
  const svg = el('svg', {
    viewBox: '0 0 260 122',
    class: 'few',
    role: 'img',
    'aria-label': 'I punti toccati da una traiettoria in un quadrato e la frazione di tempo trascorsa nel cerchio',
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const chi = h('div', {class: 'chips', role: 'group', 'aria-label': 'Regola'});
  const TOT = 3000;
  const X = x => 6 + x * 110;
  const Y = y => 116 - y * 110;
  let id = 'deriva';
  let p;
  let n;
  let k;
  let dIn;
  let dOut;
  let linea;
  let ferma = null;
  let a;
  let b;
  let l;
  const nuovo = () => {
    ferma?.();
    ferma = null;
    p = [Math.random(), Math.random()];
    n = k = 0;
    dIn = dOut = linea = '';
    a = el('path', {
      fill: 'none',
      stroke: 'var(--campo)',
      'stroke-width': id === 'razionale' ? 5 : 1.5,
      'stroke-linecap': 'round',
    });
    b = el('path', {
      fill: 'none',
      stroke: 'var(--muted)',
      'stroke-width': id === 'razionale' ? 5 : 1.5,
      'stroke-linecap': 'round',
    });
    l = el('path', {fill: 'none', stroke: 'var(--campo)', 'stroke-width': 1.1});
    chi.replaceChildren(
      ...Object.entries(REGOLE).map(([q, r]) =>
        h(
          'button',
          {
            type: 'button',
            'aria-pressed': q === id,
            onclick: () => {
              id = q;
              nuovo();
              corri();
            },
          },
          r.t,
        ),
      ),
    );
    svg.replaceChildren(
      el('rect', {x: 6, y: 6, width: 110, height: 110, fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 0.5}),
      el('circle', {
        cx: X(0.5),
        cy: Y(0.5),
        r: RAGGIO * 110,
        fill: 'var(--gold)',
        'fill-opacity': 0.13,
        stroke: 'var(--gold)',
        'stroke-width': 0.7,
      }),
      scritta(X(0.5), Y(0.5) + 1.5, 'A', {fill: 'var(--gold)', 'font-size': 7}),
      b,
      a,
      el('line', {
        x1: 134,
        x2: 254,
        y1: 116 - AREA * 100,
        y2: 116 - AREA * 100,
        stroke: 'var(--gold)',
        'stroke-width': 0.8,
        'stroke-dasharray': '2 1.5',
      }),
      scritta(254, 124 - AREA * 100, 'area di A', {'text-anchor': 'end', fill: 'var(--gold)'}),
      scritta(194, 9, 'frazione di tempo in A'),
      l,
    );
    nota.textContent = REGOLE[id].dice;
  };
  const avanza = m => {
    for (let i = 0; i < m && n < TOT; i++) {
      const s = `M${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}h0`;
      n++;
      if (dentro(p)) {
        k++;
        dIn += s;
      } else dOut += s;
      if (n < 60 || n % 12 === 0) {
        linea += `${linea ? 'L' : 'M'}${(134 + Math.sqrt(n / TOT) * 120).toFixed(1)} ${(116 - (k / n) * 100).toFixed(1)}`;
      }
      p = REGOLE[id].f(p);
    }
    a.setAttribute('d', dIn);
    b.setAttribute('d', dOut);
    l.setAttribute('d', linea);
    nota.textContent = `Dopo ${inCifre(n)} passi il punto ha trascorso in A il ${inCifre((k / n) * 100, 1)} per cento del tempo. L’area di A è il ${inCifre(AREA * 100, 1)} per cento. ${REGOLE[id].dice}`;
  };
  const corri = () => {
    ferma?.();
    if (quieto()) return avanza(TOT);
    ferma = anima(svg, () => {
      avanza(n < 40 ? 1 : 14);
      return n < TOT;
    });
  };
  nuovo();
  avanza(400);
  return pannello(
    svg,
    [
      chi,
      tasto(
        'Altro punto di partenza',
        () => {
          nuovo();
          corri();
        },
        true,
      ),
    ],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        'Il quadrato è lo spazio degli stati e ha area 1. Chi esce da un lato rientra da quello opposto. Le tre regole conservano le aree.',
      ),
    ],
  );
}
