// La sostanza di passaggio.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {cursore, scritta, pannello} from '../strumenti.mjs';

export const testo = [
  'Una vasca riceve acqua da un serbatoio che si va svuotando e la perde da uno scarico sul fondo. All’inizio il livello sale, perché l’acqua arriva in abbondanza e lo scarico, con poca acqua sopra, ne lascia uscire poca. Poi il serbatoio si impoverisce e il livello comincia a scendere. Da qualche parte in mezzo c’è un massimo.',
  'In chimica la situazione è frequente. Molte reazioni avvengono in due tempi: la sostanza A si trasforma in B, e B si trasforma in C. La sostanza intermedia B ha la sorte dell’acqua nella vasca. La si trova anche in una catena di decadimenti radioattivi, dove ogni elemento nasce dal precedente e alimenta il successivo.',
  {esperimento: true},
  {titolo: 'Le equazioni'},
  'L’ipotesi è che ogni sostanza si trasformi con velocità proporzionale alla quantità presente. Se di A ne rimane la metà, se ne trasforma la metà nello stesso tempo. Con k₁ e k₂ si indicano le rapidità delle due tappe. La quantità di A diminuisce di k₁A nell’unità di tempo; quella di B riceve k₁A e perde k₂B.',
  'La prima sostanza segue la legge di ogni decadimento, A = A₀ e^(−k₁t), dove A₀ è la quantità iniziale. Per la seconda si ha',
  {formula: 'B′ = k₁A₀ e^(−k₁t) − k₂B'},
  'e la difficoltà sta nel fatto che B compare sia come incognita sia nella propria velocità. La si supera osservando il prodotto B · e^(k₂t), che equivale a tenere il conto dell’acqua entrata come se lo scarico fosse chiuso. Derivandolo, i termini che contengono B si cancellano e resta k₁A₀ e^((k₂−k₁)t), una funzione nota. Si risale alla quantità sommando nel tempo questi contributi, e dividendo di nuovo per e^(k₂t) si ottiene',
  {formula: 'B = A₀ · k₁/(k₂ − k₁) · (e^(−k₁t) − e^(−k₂t))'},
  {titolo: 'Il momento del massimo'},
  'B cresce finché riceve più di quanto perde e cala quando perde più di quanto riceve. Il massimo cade nell’istante in cui le due quantità sono uguali, cioè k₁A = k₂B. Sostituendo le espressioni trovate, la quantità iniziale A₀ si semplifica e rimane k₁ e^(−k₁t) = k₂ e^(−k₂t).',
  {
    conclusione:
      'Passando ai logaritmi si trova t* = ln(k₁/k₂) / (k₁ − k₂). L’istante del massimo dipende soltanto dalle due rapidità. Raddoppiando la sostanza di partenza si raddoppia B in ogni momento, e il massimo cade alla stessa ora.',
  },
  {titolo: 'Le sostanze che nessuno vede'},
  'Se la seconda tappa è la metà della prima in rapidità, al culmine B contiene metà di tutta la sostanza. Se è dieci volte più rapida, B non supera mai l’8 per cento. Molti composti intermedi sfuggono all’osservazione per questo motivo: si consumano appena nati. In tal caso la durata dell’intera reazione è decisa dalla tappa più lenta, che i chimici chiamano stadio determinante. Accelerare l’altra non serve a niente.',
];

export const nesso = [
  'La pratica del mattino passa da uno stato iniziale di quiete a uno finale di riposo, attraverso una fase di lavoro. Quanto dura quella fase dipende da quanto in fretta vi si entra e se ne esce, come per la sostanza B.',
  'Il paragone si ferma alla forma della curva. Fra le posizioni nessuna legge di velocità è all’opera, e i tempi li decide chi pratica.',
];

export const fonti = [
  [
    'More Complex Reactions, reazioni consecutive, LibreTexts',
    'https://chem.libretexts.org/Courses/Pacific_Union_College/Kinetics/08%3A_Chemical_Kinetics/8.04%3A_More_Complex_Reactions',
  ],
  [
    'Consecutive Reactions, JoVE Science Education',
    'https://www.jove.com/science-education/v/15836/consecutive-reactions',
  ],
];

/* ---------- A -> B -> C ---------- */
export const massimo = (k1, k2) =>
  Math.abs(k1 - k2) < 1e-9 ? [1 / k1, Math.exp(-1)] : [Math.log(k1 / k2) / (k1 - k2), (k1 / k2) ** (k2 / (k2 - k1))];
export function esperimento() {
  const svg = el('svg', {
    viewBox: '0 0 260 112',
    class: 'few',
    role: 'img',
    'aria-label': 'Le quantità di A, B e C nel tempo',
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
    nota.textContent = `B è massima dopo ${inCifre(tm, 2)} unità di tempo, quando contiene il ${inCifre(bm * 100)} per cento della sostanza iniziale. In quell’istante si forma tanto in fretta quanto si consuma.`;
  };
  const K1 = cursore('Prima tappa, k₁', {
    min: 0.2,
    max: 5,
    passo: 0.1,
    v: 1,
    mostra: x => inCifre(x, 1),
    cambia: () => mostra(),
  });
  const K2 = cursore('Seconda tappa, k₂', {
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
