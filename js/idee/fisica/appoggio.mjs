// Finché il baricentro resta sopra la base.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {MECC} from '../../letture/calcolo.mjs';
import {cursore, pannello} from '../strumenti.mjs';

export const testo = [
  'Un armadio alto e stretto si rovescia con una spinta che una cassapanca nemmeno avverte. Chi sta per ricevere un urto allarga i piedi e piega le ginocchia senza averlo imparato da nessuno. In entrambi i casi contano due misure, la larghezza della base e l’altezza del baricentro, e la geometria dice in che modo si combinano.',
  {esperimento: true},
  {titolo: 'Il bordo della base'},
  'Si prenda un corpo rigido appoggiato su una base larga b, con il baricentro ad altezza h sopra il centro. Se lo si inclina, il corpo si solleva da un lato e resta appoggiato su un solo bordo, attorno al quale ruota come attorno a un cardine. Da quel momento agiscono su di esso il peso, applicato nel baricentro e diretto verso il basso, e la reazione del pavimento, applicata al bordo.',
  'Si tracci dal baricentro la verticale. Finché essa cade dalla parte della base, il peso tende a richiudere la rotazione e il corpo, lasciato libero, torna a posarsi. Quando la verticale supera il bordo, il peso spinge nel verso opposto e completa il rovesciamento. Il caso di confine si ha quando il baricentro passa esattamente sopra il bordo.',
  'Prima dell’inclinazione il baricentro si trova, rispetto al bordo, a distanza orizzontale b/2 e ad altezza h. Dopo una rotazione di un angolo α la distanza orizzontale è diventata',
  {formula: '(b/2) cos α − h sin α'},
  {
    conclusione:
      'e si annulla quando tan α = b/2h. Per angoli minori la distanza è positiva e il corpo ritorna, per angoli maggiori è negativa e il corpo cade. L’angolo critico è perciò quello la cui tangente vale b/2h: cresce allargando la base e diminuisce alzando il baricentro.',
  },
  {titolo: 'Lo stesso confine visto come dislivello'},
  'Lo stesso risultato si può leggere con l’energia. Durante la rotazione il baricentro percorre un arco di cerchio centrato nel bordo, di raggio √(h² + b²/4), e nel punto critico si trova alla sommità dell’arco. Per arrivarci deve salire di',
  {formula: '√(h² + b²/4) − h'},
  'e questo dislivello, moltiplicato per il peso, è il lavoro che una spinta deve fornire. Per una persona di 70 chili in piedi su un solo piede, con una base di 10 centimetri, il dislivello è di un millimetro e il lavoro inferiore a un joule. A gambe larghe e busto piegato, con i piedi a 110 centimetri, il baricentro deve salire di 27 centimetri e servono 184 joule. L’angolo critico passa da 2,6 a 52 gradi.',
  {titolo: 'Dove il corpo si allontana dal modello'},
  'Una persona su un piede solo resta in piedi per minuti con un margine di due gradi e mezzo, e un armadio con quello stesso margine cadrebbe al primo passo di chi gli cammina accanto. La differenza viene dalle correzioni: la caviglia sposta il punto di pressione sotto il piede, il bacino e le braccia riportano indietro il baricentro. Il calcolo misura lo spazio entro cui queste correzioni devono riuscire.',
];

export const nesso = [
  'Le posizioni in piedi attraversano quasi tutto l’intervallo. Con le altezze del modello del corpo, per una statura di 1,75 metri e basi di larghezza indicativa, si va dai 2,6 gradi laterali di Vṛkṣāsana ai 52 di Prasārita Pādottānāsana.',
  'Chi compone una sequenza può servirsi di questa scala per alternare posizioni che chiedono attenzione continua e posizioni in cui l’equilibrio è assicurato dalla forma.',
];

export const fonti = [
  ['OpenStax, College Physics, 9.3 Stability', 'https://openstax.org/books/college-physics/pages/9-3-stability'],
  [
    'Stability and Critical Angle of a Box, Wolfram Demonstrations Project',
    'https://demonstrations.wolfram.com/StabilityAndCriticalAngleOfABox/',
  ],
];

/* ---------- tipping ---------- */
export const critico = (b, a) => (Math.atan(b / (2 * a)) * 180) / Math.PI;
export function esperimento() {
  const svg = el('svg', {
    viewBox: '0 0 260 132',
    role: 'img',
    'aria-label': 'Un corpo rigido inclinato sul bordo della base',
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const PRE = [
    ['vrksasana', 10, 'Su un piede'],
    ['tadasana', 20, 'Piedi uniti'],
    ['prasarita-padottanasana-a', 110, 'Gambe larghe'],
  ];
  const mostra = () => {
    const b = B.v;
    const a = A.v;
    const t = (T.v * Math.PI) / 180;
    const s = 0.5;
    const px = 150;
    const py = 122;
    const R = (x, y) => [px + (x * Math.cos(t) + y * Math.sin(t)) * s, py - (-x * Math.sin(t) + y * Math.cos(t)) * s];
    const c = R(-b / 2, a);
    const fuori = c[0] > px + 1e-9;
    const sale = Math.hypot(a, b / 2) - a;
    svg.replaceChildren(
      el('line', {x1: 6, x2: 254, y1: py + 0.6, y2: py + 0.6, stroke: 'var(--edge)', 'stroke-width': 0.6}),
      el('line', {x1: px - b * s, x2: px, y1: py + 2.6, y2: py + 2.6, stroke: 'var(--gold)', 'stroke-width': 2}),
      el('polygon', {
        points: [R(0, 0), R(-b, 0), R(-b, 2 * a), R(0, 2 * a)].map(p => p.map(x => x.toFixed(1)).join(',')).join(' '),
        fill: 'var(--campo)',
        'fill-opacity': 0.12,
        stroke: 'var(--campo)',
        'stroke-width': 1,
      }),
      el('line', {
        x1: c[0],
        x2: c[0],
        y1: c[1],
        y2: py,
        stroke: fuori ? 'var(--red)' : 'var(--bright)',
        'stroke-width': 0.8,
        'stroke-dasharray': '2 2',
      }),
      el('circle', {cx: c[0], cy: c[1], r: 2.6, fill: fuori ? 'var(--red)' : 'var(--bright)'}),
    );
    nota.textContent = `Angolo critico ${inCifre(critico(b, a), 1)}°. Con un’inclinazione di ${T.v}° la verticale del baricentro cade ${fuori ? 'fuori dalla base: il corpo si rovescia' : 'dentro la base: il corpo torna in piedi'}. Per rovesciarlo il baricentro deve salire di ${inCifre(sale, 1)} centimetri, cioè ${inCifre((70 * 9.80665 * sale) / 100)} joule per 70 chili.`;
  };
  const B = cursore('Larghezza della base', {
    min: 5,
    max: 120,
    passo: 5,
    v: 20,
    mostra: x => `${x} cm`,
    cambia: () => mostra(),
  });
  const A = cursore('Altezza del baricentro', {
    min: 20,
    max: 110,
    v: 100,
    mostra: x => `${x} cm`,
    cambia: () => mostra(),
  });
  const T = cursore('Inclinazione', {min: 0, max: 60, v: 4, mostra: x => `${x}°`, cambia: () => mostra()});
  mostra();
  return pannello(
    svg,
    [
      h(
        'div',
        {class: 'chips', role: 'group', 'aria-label': 'Esempi'},
        PRE.map(([k, b, t]) =>
          h(
            'button',
            {
              type: 'button',
              onclick: () => {
                B.metti(b);
                A.metti(Math.round(MECC[k][0] * 1.75));
                mostra();
              },
            },
            t,
          ),
        ),
      ),
      B.host,
      A.host,
      T.host,
    ],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        'Negli esempi l’altezza del baricentro viene dal modello del corpo, per una statura di 1,75 metri; la larghezza della base è indicativa. In oro la base.',
      ),
    ],
  );
}
