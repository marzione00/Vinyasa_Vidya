// Finché il baricentro resta sopra la base.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {MECC} from '../../letture/calcolo.mjs';
import {cursore, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Una spinta sufficiente a rovesciare un armadio alto e stretto lascia pressoché immobile una cassapanca; allo stesso modo, chi prevede un urto divarica istintivamente i piedi e flette le ginocchia. In entrambi i casi la stabilità dipende da due grandezze, la larghezza della base e l’altezza del baricentro, la cui combinazione può essere determinata per via geometrica.',
  {esperimento: true},
  {titolo: 'Il bordo della base'},
  'Si consideri un corpo rigido appoggiato su una base di larghezza b, con il baricentro ad altezza h sopra il punto medio. Quando viene inclinato, il corpo si solleva da un lato e rimane a contatto con il suolo lungo un solo bordo, attorno al quale ruota come attorno a un cardine. Agiscono allora su di esso due forze: il peso, applicato nel baricentro e diretto verso il basso, e la reazione del pavimento, applicata al bordo.',
  'Si tracci la verticale passante per il baricentro. Finché essa cade all’interno della base, il peso si oppone alla rotazione e il corpo, lasciato libero, ritorna alla posizione iniziale; quando ne oltrepassa il bordo, il peso agisce nel verso opposto e completa il rovesciamento. Fra le due situazioni si colloca il caso limite, nel quale il baricentro si trova esattamente al di sopra del bordo.',
  'Prima dell’inclinazione il baricentro dista dal bordo b/2 in orizzontale e h in verticale. Dopo una rotazione di un angolo α la distanza orizzontale diviene',
  {formula: '(b/2) cos α − h sin α'},
  {
    conclusione:
      'e si annulla per tan α = b/2h. Per angoli minori la distanza è positiva e il corpo ritorna nella posizione iniziale, mentre per angoli maggiori è negativa e il corpo si rovescia. L’angolo critico è dunque quello la cui tangente vale b/2h: aumenta con la larghezza della base e diminuisce con l’altezza del baricentro.',
  },
  {titolo: 'La formulazione in termini di energia'},
  'Al medesimo risultato si perviene considerando l’energia. Durante la rotazione il baricentro descrive un arco di circonferenza con centro nel bordo e raggio √(h² + b²/4), del quale raggiunge la sommità in corrispondenza dell’angolo critico. L’innalzamento richiesto è pertanto',
  {formula: '√(h² + b²/4) − h'},
  'e, moltiplicato per il peso, fornisce il lavoro che una spinta deve compiere. Per una persona di 70 chilogrammi in equilibrio su un solo piede, con una base di 10 centimetri, l’innalzamento è di un millimetro e il lavoro inferiore a un joule. Con le gambe divaricate, i piedi a 110 centimetri di distanza e il busto flesso, il baricentro deve innalzarsi di 27 centimetri, per un lavoro di 184 joule, e l’angolo critico passa da 2,6 a 52 gradi.',
  {titolo: 'I limiti del modello rigido'},
  'Una persona mantiene l’equilibrio su un piede solo anche per alcuni minuti, sebbene il margine sia di appena due gradi e mezzo; un armadio dotato dello stesso margine si rovescerebbe alla minima vibrazione del pavimento. La differenza è dovuta alle correzioni continue, in quanto la caviglia sposta il centro di pressione sotto il piede, mentre il bacino e le braccia riconducono il baricentro sopra la base. Il calcolo determina l’ampiezza entro la quale tali correzioni devono risultare efficaci.',
]);

export const nesso = traduci([
  'Le posizioni in piedi coprono quasi per intero l’intervallo degli angoli critici. Secondo le altezze fornite dal modello del corpo, per una statura di 1,75 metri e per basi di larghezza indicativa, si passa dai 2,6 gradi laterali di Vṛkṣāsana ai 52 di Prasārita Pādottānāsana.',
  'Nella composizione di una sequenza questa scala consente di alternare posizioni che esigono un controllo continuo ad altre nelle quali l’equilibrio è garantito dalla forma stessa.',
]);

export const fonti = traduci([
  ['OpenStax, College Physics, 9.3 Stability', 'https://openstax.org/books/college-physics/pages/9-3-stability'],
  [
    'Stability and Critical Angle of a Box, Wolfram Demonstrations Project',
    'https://demonstrations.wolfram.com/StabilityAndCriticalAngleOfABox/',
  ],
]);

/* ---------- tipping ---------- */
export const critico = (b, a) => (Math.atan(b / (2 * a)) * 180) / Math.PI;
export function esperimento() {
  const svg = el('svg', {
    viewBox: '0 0 260 132',
    role: 'img',
    'aria-label': tr`Un corpo rigido inclinato sul bordo della base`,
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const PRE = [
    ['vrksasana', 10, tr`Su un solo piede`],
    ['tadasana', 20, tr`Piedi uniti`],
    ['prasarita-padottanasana-a', 110, tr`Gambe larghe`],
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
    nota.textContent = tr`Angolo critico ${inCifre(critico(b, a), 1)}°. Con un’inclinazione di ${T.v}° la verticale del baricentro cade ${fuori ? tr`all’esterno della base: il corpo si rovescia` : tr`all’interno della base: il corpo ritorna in posizione`}. Il rovesciamento richiede che il baricentro si innalzi di ${inCifre(sale, 1)} centimetri, ossia un lavoro di ${inCifre((70 * 9.80665 * sale) / 100)} joule per una massa di 70 chilogrammi.`;
  };
  const B = cursore(tr`Larghezza della base`, {
    min: 5,
    max: 120,
    passo: 5,
    v: 20,
    mostra: x => `${x} cm`,
    cambia: () => mostra(),
  });
  const A = cursore(tr`Altezza del baricentro`, {
    min: 20,
    max: 110,
    v: 100,
    mostra: x => `${x} cm`,
    cambia: () => mostra(),
  });
  const T = cursore(tr`Inclinazione`, {min: 0, max: 60, v: 4, mostra: x => `${x}°`, cambia: () => mostra()});
  mostra();
  return pannello(
    svg,
    [
      h(
        'div',
        {class: 'chips', role: 'group', 'aria-label': tr`Esempi`},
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
        tr`Negli esempi l’altezza del baricentro è ricavata dal modello del corpo, per una statura di 1,75 metri, mentre la larghezza della base è indicativa. La base è rappresentata in oro.`,
      ),
    ],
  );
}
