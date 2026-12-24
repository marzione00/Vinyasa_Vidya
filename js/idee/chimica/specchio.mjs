// La destra non diventa sinistra.
import {h, el} from '../../interfaccia/dom.mjs';
import {GLIFI} from '../../nucleo/repertorio.mjs';
import {conArticolo} from '../../nucleo/testo.mjs';
import {cursore, tasto, scritta, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Nel 1848 Louis Pasteur, allora venticinquenne, esaminava con una lente i cristalli di un sale dell’acido tartarico. Constatò che erano di due specie, identiche in tutto fuorché nel verso, essendo gli uni l’immagine speculare degli altri. Dopo averli separati uno per uno con una pinzetta, sciolse in acqua i due campioni e osservò che le soluzioni facevano ruotare la luce polarizzata in versi opposti. Ne concluse che la differenza risiedeva nelle molecole stesse.',
  'Si dice oggi chirale, dal greco cheir, «mano», un oggetto non sovrapponibile alla propria immagine speculare. Le due forme di una molecola chirale si chiamano enantiomeri. Pur possedendo gli stessi atomi e gli stessi legami, esse vengono distinte dagli organismi viventi: una delle forme del carvone ha odore di menta, l’altra di cumino dei prati.',
  'Che una mano destra non possa trasformarsi in una sinistra appare evidente; meno agevole è dimostrarlo, poiché i movimenti possibili sono infiniti e non possono essere esaminati uno per uno. Conviene affrontare dapprima il problema nel piano, considerando una figura ritagliata nella carta che può scorrere e ruotare sul tavolo senza essere capovolta.',
  {esperimento: true},
  {titolo: 'L’orientamento di una figura'},
  'Si scelgano sulla figura tre punti non allineati, da considerare sempre nello stesso ordine. Il verso in cui vengono percorsi può essere orario o antiorario; gli scorrimenti e le rotazioni lo lasciano immutato, mentre la riflessione in uno specchio lo inverte. Ogni operazione che conserva le distanze appartiene a una di queste due specie. La composizione di due operazioni che invertono il verso lo conserva, come accade all’immagine riflessa successivamente da due specchi.',
  {titolo: 'La dimostrazione'},
  'Si supponga che una combinazione di scorrimenti e rotazioni porti la figura a coincidere con la propria immagine speculare. Applicando in seguito la riflessione, la figura ritorna esattamente nella posizione iniziale. L’operazione complessiva, che si indicherà con G, trasforma dunque la figura in sé stessa e ne inverte il verso, essendo composta di un movimento che lo conserva e di una riflessione che lo inverte.',
  'Nel piano le operazioni che conservano le distanze e invertono il verso sono di un solo tipo: una riflessione rispetto a una retta, eventualmente seguita da uno scorrimento lungo la retta medesima. Se lo scorrimento non fosse nullo, applicando G due volte le riflessioni si annullerebbero e rimarrebbe uno scorrimento doppio. La figura, che G trasforma in sé stessa, dovrebbe allora coincidere con sé stessa anche dopo una successione illimitata di spostamenti nella medesima direzione, proprietà che nessuna figura limitata possiede.',
  {
    conclusione:
      'Lo scorrimento è perciò nullo e G si riduce a una riflessione. La figura coincide con la propria riflessa rispetto a una retta e possiede quindi un asse di simmetria. Se ne conclude che le sole figure sovrapponibili alla propria immagine speculare sono quelle dotate di un asse di simmetria; per tutte le altre nessun movimento, per quanto complesso, può risultare sufficiente.',
  },
  {titolo: 'Dal piano alle molecole'},
  'Nello spazio il ragionamento procede in modo analogo e conduce a una condizione più ampia. Un oggetto è chirale quando è privo di piani di simmetria, di centri di inversione e di assi di rotoriflessione, ossia di ogni simmetria che inverta il verso. È questa la definizione adottata dalla IUPAC, l’unione internazionale dei chimici. La soddisfano una mano, una vite e l’acido tartarico di Pasteur, mentre non la soddisfano una sfera o una comune forchetta.',
]);

export const nesso = traduci([
  'Il saluto della Scuola di Bihar si compone di due mezzi giri, nei quali è portata indietro prima l’una e poi l’altra gamba. Ciascun mezzo giro è assimilabile a una figura priva di asse di simmetria, della quale il secondo costituisce l’immagine speculare. Poiché nessuno dei due può sostituire l’altro, il giro è completo soltanto quando sono stati eseguiti entrambi.',
]);

export const fonti = traduci([
  [
    'Pasteur’s Discovery of Enantiomers, OpenStax, Organic Chemistry',
    'https://openstax.org/books/organic-chemistry/pages/5-4-pasteurs-discovery-of-enantiomers',
  ],
  ['Voce «chirality», IUPAC Gold Book', 'https://doi.org/10.1351/goldbook.C01058'],
  [
    'Stereoisomerism and Smell, LibreTexts',
    'https://chem.libretexts.org/Ancillary_Materials/Exemplars_and_Case_Studies/Exemplars/Foods/Stereoisomerism_and_Smell',
  ],
]);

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
    ['trikonasana', tr`Figura asimmetrica`],
    ['tadasana', tr`Figura simmetrica`],
  ];
  const svg = el('svg', {
    viewBox: '-80 -76 160 176',
    role: 'img',
    'aria-label': tr`Una figura e la sua immagine speculare, sottoposta a rotazione`,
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
    scritta(-72, 98, tr`area comune, al variare dell’angolo`, {'text-anchor': 'start', 'font-size': 3.6}),
    curva,
    punto,
  );
  const gira = a => {
    B.setAttribute('transform', `rotate(${a}) scale(-1 1) translate(${-s.cx} ${-s.cy})`);
    const v = s.comune(a);
    punto.setAttribute('cx', X(a));
    punto.setAttribute('cy', Y(v));
    const m = Math.max(...s.giri);
    nota.textContent = tr`Con un angolo di ${a} gradi l’area comune alle due figure è pari ${conArticolo('al', v * 100)} per cento. Il massimo, su tutti gli angoli, è ${conArticolo('il', m * 100)} per cento${m > 0.97 ? tr`: la figura possiede un asse di simmetria e coincide con la propria immagine.` : tr`: la sovrapposizione completa è impossibile.`}`;
  };
  const ang = cursore(tr`Rotazione`, {min: -180, max: 180, passo: 3, v: 0, mostra: a => `${a}°`, cambia: gira});
  const sceglie = h('div', {class: 'chips', role: 'group', 'aria-label': tr`Figura`});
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
      tasto(tr`Determina l’angolo ottimale`, () => {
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
        tr`In oro la figura, a contorno la sua immagine speculare, con i baricentri sovrapposti. È sufficiente esaminare questa disposizione, poiché due figure coincidenti hanno necessariamente lo stesso baricentro.`,
      ),
    ],
  );
}
