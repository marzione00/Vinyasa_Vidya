// La sostanza di passaggio.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre, conArticolo} from '../../nucleo/testo.mjs';
import {cursore, scritta, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Una vasca è alimentata da un serbatoio che si svuota progressivamente e perde acqua da uno scarico sul fondo. In una prima fase il livello aumenta, poiché l’afflusso è abbondante mentre lo scarico, sotto una modesta altezza d’acqua, ha una portata ridotta; in seguito l’afflusso diminuisce e il livello decresce. In un istante intermedio si raggiunge necessariamente un massimo.',
  'In chimica la situazione è frequente. Molte reazioni avvengono in due stadi, nei quali una sostanza A si trasforma in B e quest’ultima in C; la quantità dell’intermedio B segue un andamento analogo a quello dell’acqua nella vasca. Lo stesso accade nelle catene di decadimenti radioattivi, dove ogni elemento è prodotto dal precedente e alimenta il successivo.',
  {esperimento: true},
  {titolo: 'Le equazioni'},
  'Si assume che ogni sostanza si trasformi con velocità proporzionale alla quantità presente, cosicché, al dimezzarsi di questa, si dimezza anche la quantità trasformata nell’unità di tempo. Siano k₁ e k₂ le costanti di velocità dei due stadi. Nell’unità di tempo la quantità di A diminuisce di k₁A, mentre quella di B aumenta di k₁A e diminuisce di k₂B.',
  'La prima sostanza segue la legge comune a ogni decadimento, A = A₀ e^(−k₁t), dove A₀ è la quantità iniziale. Per la seconda vale',
  {formula: 'B′ = k₁A₀ e^(−k₁t) − k₂B'},
  'e la difficoltà consiste nel fatto che B compare sia come incognita sia nell’espressione della propria velocità di variazione. La si supera considerando il prodotto B · e^(k₂t), che equivale a contabilizzare l’acqua entrata come se lo scarico fosse chiuso. Nella sua derivata i termini contenenti B si elidono e rimane k₁A₀ e^((k₂−k₁)t), una funzione nota. Sommando nel tempo questi contributi e dividendo nuovamente per e^(k₂t) si ottiene',
  {formula: 'B = A₀ · k₁/(k₂ − k₁) · (e^(−k₁t) − e^(−k₂t))'},
  {titolo: 'L’istante del massimo'},
  'La quantità di B aumenta finché la produzione supera il consumo e diminuisce nel caso contrario. Il massimo corrisponde quindi all’istante in cui le due velocità si equivalgono, k₁A = k₂B. Sostituendo le espressioni trovate, la quantità iniziale A₀ si semplifica e rimane k₁ e^(−k₁t) = k₂ e^(−k₂t).',
  {
    conclusione:
      'Passando ai logaritmi si ottiene t* = ln(k₁/k₂) / (k₁ − k₂). L’istante del massimo dipende dunque dalle sole costanti di velocità: raddoppiando la quantità iniziale raddoppia il valore di B in ogni istante, mentre la posizione del massimo rimane invariata.',
  },
  {titolo: 'Gli intermedi non osservabili'},
  'Se la costante del secondo stadio è pari alla metà di quella del primo, al massimo B contiene la metà dell’intera sostanza; se è dieci volte maggiore, B non supera mai l’8 per cento. Numerosi intermedi sfuggono all’osservazione per questo motivo, in quanto si consumano appena formati. In tali casi la durata della reazione complessiva è determinata dallo stadio più lento, detto stadio determinante, e un’accelerazione dell’altro non produce effetti apprezzabili.',
]);

export const nesso = traduci([
  'La pratica del mattino conduce da uno stato iniziale di quiete a uno finale di riposo attraverso una fase di lavoro, la cui durata dipende, come per la sostanza B, dalla rapidità con cui la si raggiunge e la si abbandona.',
  'L’analogia è limitata alla forma della curva. Fra le posizioni non opera alcuna legge di velocità, e i tempi sono stabiliti da chi pratica.',
]);

export const fonti = traduci([
  [
    'More Complex Reactions, reazioni consecutive, LibreTexts',
    'https://chem.libretexts.org/Courses/Pacific_Union_College/Kinetics/08%3A_Chemical_Kinetics/8.04%3A_More_Complex_Reactions',
  ],
  [
    'Consecutive Reactions, JoVE Science Education',
    'https://www.jove.com/science-education/v/15836/consecutive-reactions',
  ],
]);

/* ---------- A -> B -> C ---------- */
export const massimo = (k1, k2) =>
  Math.abs(k1 - k2) < 1e-9 ? [1 / k1, Math.exp(-1)] : [Math.log(k1 / k2) / (k1 - k2), (k1 / k2) ** (k2 / (k2 - k1))];
export function esperimento() {
  const svg = el('svg', {
    viewBox: '0 0 260 112',
    class: 'few',
    role: 'img',
    'aria-label': tr`Le quantità di A, B e C nel tempo`,
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const mostra = () => {
    const k1 = K1.v;
    const k2 = K2.v;
    const [tm, bm] = massimo(k1, k2);
    const T = Math.max(4 * tm, 3 / Math.min(k1, k2));
    const X = t => 12 + (t / T) * 240;
    const Y = c => 100 - c * 86;
    const a = t => Math.exp(-k1 * t);
    const b = t =>
      Math.abs(k1 - k2) < 1e-9
        ? k1 * t * Math.exp(-k1 * t)
        : (k1 / (k2 - k1)) * (Math.exp(-k1 * t) - Math.exp(-k2 * t));
    const linea = (f, col, w) => {
      let d = '';
      for (let i = 0; i <= 160; i++) {
        const t = (T * i) / 160;
        d += `${i ? 'L' : 'M'}${X(t).toFixed(1)} ${Y(f(t)).toFixed(1)}`;
      }
      return el('path', {d, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linejoin': 'round'});
    };
    svg.replaceChildren(
      el('line', {x1: 12, x2: 252, y1: 100, y2: 100, stroke: 'var(--edge)', 'stroke-width': 0.5}),
      el('line', {
        x1: X(tm),
        x2: X(tm),
        y1: Y(bm),
        y2: 100,
        stroke: 'var(--bright)',
        'stroke-width': 0.5,
        'stroke-dasharray': '1.5 2',
      }),
      linea(a, 'var(--gold)', 0.9),
      linea(t => 1 - a(t) - b(t), 'var(--muted)', 0.9),
      linea(b, 'var(--campo)', 1.8),
      scritta(16, 12, 'A', {fill: 'var(--gold)', 'text-anchor': 'start'}),
      scritta(X(tm), Y(bm) - 3, 'B', {fill: 'var(--campo)'}),
      scritta(250, 20, 'C', {fill: 'var(--muted)', 'text-anchor': 'end'}),
      scritta(X(tm), 108, 't*'),
    );
    nota.textContent = tr`B raggiunge il massimo dopo ${inCifre(tm, 2)} unità di tempo, quando contiene ${conArticolo('il', bm * 100)} per cento della sostanza iniziale. In quell’istante la velocità di formazione uguaglia quella di consumo.`;
  };
  const K1 = cursore(tr`Primo stadio, k₁`, {
    min: 0.2,
    max: 5,
    passo: 0.1,
    v: 1,
    mostra: x => inCifre(x, 1),
    cambia: () => mostra(),
  });
  const K2 = cursore(tr`Secondo stadio, k₂`, {
    min: 0.2,
    max: 5,
    passo: 0.1,
    v: 0.5,
    mostra: x => inCifre(x, 1),
    cambia: () => mostra(),
  });
  mostra();
  return pannello(svg, [K1.host, K2.host], nota);
}
