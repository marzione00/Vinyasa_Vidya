// La destra non diventa sinistra.
import {h, el} from '../../interfaccia/dom.mjs';
import {GLIFI} from '../../nucleo/repertorio.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {cursore, tasto, scritta, pannello} from '../strumenti.mjs';

export const testo = [
  'Nel 1848 Louis Pasteur, che aveva venticinque anni, osservava con una lente i cristalli di un sale dell’acido tartarico. Notò che erano di due specie, uguali in tutto fuorché nel verso: gli uni erano l’immagine allo specchio degli altri. Li separò a uno a uno con una pinzetta, sciolse i due mucchi in acqua e vide che le due soluzioni facevano ruotare la luce polarizzata in versi opposti. Ne concluse che la differenza stava già nelle molecole.',
  'Oggi si dice chirale, dal greco cheir, «mano», un oggetto che non si può sovrapporre alla propria immagine speculare. Le due forme di una molecola chirale si chiamano enantiomeri. Hanno gli stessi atomi e gli stessi legami, e un organismo vivente le distingue benissimo: una forma del carvone odora di menta, l’altra di cumino dei prati.',
  'Che una mano destra non diventi sinistra pare evidente. Se si chiede di dimostrarlo, l’evidenza svanisce, perché i movimenti possibili sono infiniti e provarli tutti è escluso. Conviene cominciare dal piano, con una figura ritagliata nella carta che può scorrere sul tavolo e ruotare, senza essere capovolta.',
  {esperimento: true},
  {titolo: 'Il verso di una figura'},
  'Si scelgano sulla figura tre punti non allineati, da leggere sempre nello stesso ordine. Il giro che descrivono può essere orario o antiorario. Se la figura scorre o ruota sul tavolo, il giro resta quello di prima. Se la si guarda allo specchio, il giro si inverte. Ogni operazione che conserva le distanze appartiene a una di queste due specie: conserva il verso oppure lo inverte. Eseguendone due che invertono si torna a conservarlo, come quando si guarda in uno specchio l’immagine di un altro specchio.',
  {titolo: 'La dimostrazione'},
  'Si supponga che una certa combinazione di scorrimenti e rotazioni porti la figura a coincidere con la propria immagine speculare. Applicando a questo punto lo specchio, la figura torna esattamente al suo posto. L’operazione complessiva, che chiamiamo G, manda dunque la figura in sé stessa e inverte il verso, perché è composta di un movimento che lo conserva e di uno specchio che lo inverte.',
  'Nel piano le operazioni che conservano le distanze e invertono il verso sono di un solo tipo: una riflessione rispetto a una retta, eventualmente seguita da uno scorrimento lungo la retta medesima. Se lo scorrimento ci fosse, eseguendo G due volte le due riflessioni si annullerebbero e resterebbe uno scorrimento doppio. La figura, che G lascia al suo posto, dovrebbe rimanere al suo posto anche dopo essere scivolata in avanti di un tratto, e poi di un altro, senza fine. Una figura limitata non può farlo.',
  {
    conclusione:
      'Lo scorrimento è perciò nullo e G è una semplice riflessione. La figura coincide con la propria riflessione rispetto a una retta, e possiede quindi un asse di simmetria. Si conclude che le sole figure sovrapponibili alla loro immagine speculare sono quelle che hanno un asse di simmetria. A tutte le altre nessun movimento, per quanto complicato, può bastare.',
  },
  {titolo: 'Dal piano alle molecole'},
  'Nello spazio il ragionamento segue la stessa strada e porta a una condizione più ampia. Un oggetto è chirale quando non possiede piani di simmetria, né centri di inversione, né assi di rotoriflessione, cioè nessuna delle simmetrie che invertono il verso. È la definizione che ne dà la IUPAC, l’unione internazionale dei chimici. Una mano, una vite e l’acido tartarico di Pasteur la soddisfano; una sfera e una forchetta comune no.',
];

export const nesso = [
  'Il saluto della Scuola di Bihar si compone di due mezzi giri, nei quali la gamba portata indietro è prima l’una e poi l’altra. Ciascun mezzo giro è una figura senza asse di simmetria, e il secondo ne è l’immagine speculare. Nessuno dei due può prendere il posto dell’altro, e il giro è completo soltanto quando si sono eseguiti entrambi.',
];

export const fonti = [
  [
    'Pasteur’s Discovery of Enantiomers, OpenStax, Organic Chemistry',
    'https://openstax.org/books/organic-chemistry/pages/5-4-pasteurs-discovery-of-enantiomers',
  ],
  ['Voce «chirality», IUPAC Gold Book', 'https://doi.org/10.1351/goldbook.C01058'],
  [
    'Stereoisomerism and Smell, LibreTexts',
    'https://chem.libretexts.org/Ancillary_Materials/Exemplars_and_Case_Studies/Exemplars/Foods/Stereoisomerism_and_Smell',
  ],
];

/* ---------- a figure and its mirror image ---------- */
const LATO = 150;
function sagoma(k) {
  // the drawing as black and white points around its centre of mass
  const c = document.createElement('canvas');
  c.width = c.height = LATO;
  const g = c.getContext('2d', {willReadFrequently: true});
  const G = GLIFI.g[k];
  const z = 1.0;
  const p = [G.a, G.b].filter(Boolean).map(d => new Path2D(d));
  const disegna = (dx, dy, ang, spec) => {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, LATO, LATO);
    g.translate(LATO / 2, LATO / 2);
    g.rotate(ang);
    g.scale(spec ? -z : z, z);
    g.translate(-dx, -dy);
    p.forEach(q => g.fill(q));
    const d = g.getImageData(0, 0, LATO, LATO).data;
    const o = new Uint8Array(LATO * LATO);
    for (let i = 0; i < o.length; i++) o[i] = d[4 * i + 3] > 127 ? 1 : 0;
    return o;
  };
  let cx = 0;
  let cy = -G.h / 2;
  for (let n = 0; n < 2; n++) {
    const o = disegna(cx, cy, 0, false);
    let m = 0;
    let x = 0;
    let y = 0;
    o.forEach((v, i) => {
      if (v) {
        m++;
        x += i % LATO;
        y += Math.floor(i / LATO);
      }
    });
    cx += x / m + 0.5 - LATO / 2;
    cy += y / m + 0.5 - LATO / 2;
  }
  const base = disegna(cx, cy, 0, false);
  const comune = a => {
    const o = disegna(cx, cy, (a * Math.PI) / 180, true);
    let e = 0;
    let u = 0;
    for (let i = 0; i < o.length; i++) {
      e += o[i] & base[i];
      u += o[i] | base[i];
    }
    return e / u;
  };
  return {cx, cy, giri: Array.from({length: 121}, (_, i) => comune(i * 3 - 180)), comune, G};
}
export function esperimento() {
  const FIG = [
    ['trikonasana', 'Figura asimmetrica'],
    ['tadasana', 'Figura simmetrica'],
  ];
  const svg = el('svg', {
    viewBox: '-80 -76 160 176',
    role: 'img',
    'aria-label': 'Una figura e la sua immagine allo specchio, che ruota',
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  let s;
  const A = el('g', {fill: 'var(--gold)', 'fill-opacity': 0.8});
  const B = el('g', {fill: 'none', stroke: 'var(--campo)', 'stroke-width': 0.8});
  const curva = el('path', {fill: 'none', stroke: 'var(--campo)', 'stroke-width': 0.9});
  const punto = el('circle', {r: 2, fill: 'var(--bright)'});
  const X = a => (a / 180) * 72;
  const Y = v => 92 - v * 22;
  svg.append(
    A,
    B,
    el('line', {x1: -72, x2: 72, y1: 92, y2: 92, stroke: 'var(--line-2)', 'stroke-width': 0.4}),
    el('line', {
      x1: -72,
      x2: 72,
      y1: 70,
      y2: 70,
      stroke: 'var(--line-2)',
      'stroke-width': 0.4,
      'stroke-dasharray': '1 2',
    }),
    scritta(74, 71.4, '100%', {'text-anchor': 'end', 'font-size': 3.4, y: 68.6}),
    scritta(-72, 98, 'area in comune, al variare dell’angolo', {'text-anchor': 'start', 'font-size': 3.6}),
    curva,
    punto,
  );
  const gira = a => {
    B.setAttribute('transform', `rotate(${a}) scale(-1 1) translate(${-s.cx} ${-s.cy})`);
    const v = s.comune(a);
    punto.setAttribute('cx', X(a));
    punto.setAttribute('cy', Y(v));
    const m = Math.max(...s.giri);
    nota.textContent = `Con ${a} gradi le due figure hanno in comune il ${inCifre(v * 100)} per cento dell’area. Il massimo, su tutti gli angoli, è il ${inCifre(m * 100)} per cento${m > 0.97 ? ': la figura ha un asse di simmetria e coincide con la sua immagine.' : ': la sovrapposizione completa non esiste.'}`;
  };
  const ang = cursore('Rotazione', {min: -180, max: 180, passo: 3, v: 0, mostra: a => `${a}°`, cambia: gira});
  const sceglie = h('div', {class: 'chips', role: 'group', 'aria-label': 'Figura'});
  const scegli = k => {
    s = sagoma(k);
    for (const g of [A, B]) g.replaceChildren(...[s.G.a, s.G.b].filter(Boolean).map(d => el('path', {d})));
    A.setAttribute('transform', `translate(${-s.cx} ${-s.cy})`);
    curva.setAttribute(
      'd',
      s.giri.map((v, i) => `${i ? 'L' : 'M'}${X(i * 3 - 180).toFixed(1)} ${Y(v).toFixed(1)}`).join(''),
    );
    sceglie.replaceChildren(
      ...FIG.map(([q, t]) => h('button', {type: 'button', 'aria-pressed': q === k, onclick: () => scegli(q)}, t)),
    );
    gira(ang.v);
  };
  scegli(FIG[0][0]);
  return pannello(
    svg,
    [
      sceglie,
      ang.host,
      tasto('Cerca l’angolo migliore', () => {
        const i = s.giri.indexOf(Math.max(...s.giri));
        const a = i * 3 - 180;
        ang.metti(a);
        gira(a);
      }),
    ],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        'In oro la figura, a contorno la sua immagine allo specchio, con i baricentri sovrapposti. È la posizione da provare: se due figure coincidono, coincidono anche i loro baricentri.',
      ),
    ],
  );
}
