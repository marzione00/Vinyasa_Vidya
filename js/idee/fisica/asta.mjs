// Un’asta lunga cade più piano.
import {h, el, quieto} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {cursore, tasto, scritta, anima, pannello} from '../strumenti.mjs';

export const testo = [
  'Tenere una scopa dritta sul palmo della mano riesce quasi a tutti dopo qualche tentativo. Con una matita la stessa prova fallisce sempre. Il primo sospetto cade sul peso, perché la scopa è l’oggetto più pesante e sembra per questo il più stabile. Il calcolo mostra che il peso è estraneo alla faccenda e che la differenza viene tutta dalla lunghezza.',
  'Un’asta appoggiata sul palmo è in equilibrio soltanto se è perfettamente verticale. Appena si inclina, il peso la inclina di più, e la mano deve spostarsi per rimettersi sotto. Fra il momento in cui l’occhio vede l’inclinazione e quello in cui la mano si muove passano circa due decimi di secondo, durante i quali la caduta continua indisturbata. Chi tiene l’asta ha bisogno che in quell’intervallo essa si inclini poco.',
  {esperimento: true},
  {titolo: 'Che cosa fa cadere l’asta'},
  'Si consideri un’asta uniforme di massa m e lunghezza L, inclinata di un angolo θ rispetto alla verticale e libera di ruotare attorno all’estremo appoggiato. Il peso mg agisce nel suo punto di mezzo, a distanza L/2 dall’appoggio, e il suo effetto di rotazione è mg(L/2) sin θ: nullo quando l’asta è verticale, massimo quando è orizzontale.',
  'A questa spinta si oppone l’inerzia. Ogni pezzetto dell’asta resiste alla rotazione in proporzione alla propria massa e al quadrato della distanza dall’appoggio, e la media dei quadrati delle distanze fra 0 e L vale L²/3. L’inerzia complessiva è quindi mL²/3. La legge della dinamica uguaglia l’effetto del peso al prodotto dell’inerzia per l’accelerazione angolare θ″:',
  {formula: '(mL²/3) · θ″ = mg (L/2) sin θ,   da cui   θ″ = (3g/2L) sin θ'},
  'La massa compare in entrambi i membri e si semplifica. Un’asta di legno e una di ferro della stessa lunghezza cadono nello stesso modo, come i gravi di Galileo. La lunghezza invece rimane, al denominatore: più l’asta è lunga, più la caduta è lenta.',
  {titolo: 'Un orologio per ogni asta'},
  'Resta da stabilire quanto più lenta. Risolvere l’equazione richiede funzioni che a scuola non si incontrano, e un piccolo artificio permette di farne a meno. Si dia a ogni asta un orologio regolato sulla sua lunghezza, che segna il tempo s = c · t, con c² = 3g/2L. Un orologio che corre c volte più in fretta vede ogni velocità divisa per c e ogni accelerazione divisa per c². Letta su quell’orologio, l’equazione della caduta diventa',
  {formula: 'θ″ = sin θ'},
  'e la lunghezza è scomparsa. Tutte le aste del mondo, ciascuna misurata con il proprio orologio, obbediscono alla stessa legge. Se partono dalla stessa inclinazione compiono lo stesso identico moto e toccano terra quando i loro orologi segnano lo stesso valore S.',
  {
    conclusione:
      'Per tornare al tempo ordinario si divide per c. La caduta dura T = S/c = S · √(2L/3g), ed è proporzionale alla radice quadrata della lunghezza: un’asta quattro volte più lunga impiega il doppio del tempo. Il ragionamento vale per inclinazioni di qualunque ampiezza, perché in nessun punto si è supposto che l’angolo fosse piccolo.',
  },
  'Partendo da tre gradi, una matita di 18 centimetri è a terra dopo 0,46 secondi e un manico di scopa di 1,30 metri dopo 1,23. Con un ritardo di due decimi la matita ha già consumato quasi metà della sua caduta prima che la mano si muova, la scopa un sesto.',
  {titolo: 'La verifica in laboratorio'},
  'Il calcolo permette una previsione. Se per riuscire occorre che la caduta duri almeno un certo numero di ritardi di reazione, la lunghezza minima deve crescere con il quadrato del ritardo. Un gruppo di ricercatori lo ha controllato con aste simulate al calcolatore, nelle quali il ritardo si può allungare a piacere, e ha trovato la proporzionalità prevista.',
];

export const nesso = [
  'Negli appoggi sulle mani il corpo si trova nella condizione dell’asta corta. In Bakāsana il baricentro sta al 30 per cento della statura, in piedi al 57. Concentrando tutta la massa nel baricentro, il tempo di caduta si riduce al 72 per cento, e la correzione deve arrivare prima.',
  'Il modello trascura la larghezza dell’appoggio, trattata in un’[[appoggio|altra pagina]], e il lavoro delle dita, che spostano di continuo il punto su cui il corpo poggia.',
];

export const fonti = [
  ['B. A. Kovacs, T. Insperger, Virtual stick balancing, 2022', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8889188'],
  [
    'Lunghezza minima dell’asta e ritardo di reazione, studio con aste virtuali, 2019',
    'https://pmc.ncbi.nlm.nih.gov/articles/PMC6894588',
  ],
  [
    'T. Insperger, J. Milton, ritardo di reazione negli esperti, 2017',
    'https://hbrg.mm.bme.hu/publications/2017_Insperger-Milton_jerk-limitation_IUTAM.pdf',
  ],
];

/* ---------- two rods ---------- */
// In the clock of the rod, s = t sqrt(3g / 2L), every rod obeys the same equation: one table is enough.
const CADUTA = (() => {
  let a = (3 * Math.PI) / 180;
  let w = 0;
  const v = [a];
  const ds = 0.002;
  while (a < Math.PI / 2) {
    const k1 = Math.sin(a);
    const am = a + (w * ds) / 2;
    const wm = w + (k1 * ds) / 2;
    a += wm * ds;
    w += Math.sin(am) * ds;
    v.push(a);
  }
  return {v, ds, s: (v.length - 1) * ds};
})();
export const orologio = l => Math.sqrt((3 * 9.80665) / (2 * l));
export const tempoCaduta = l => CADUTA.s / orologio(l);
export function esperimento() {
  const svg = el('svg', {viewBox: '0 0 260 118', class: 'few', role: 'img', 'aria-label': 'Due aste che cadono'});
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const K = 32;
  const X = [22, 142];
  const aste = X.map(x =>
    el('line', {x1: x, y1: 102, x2: x, y2: 60, stroke: 'var(--campo)', 'stroke-width': 3, 'stroke-linecap': 'round'}),
  );
  const nomi = X.map(x => scritta(x + 2, 114, '', {'text-anchor': 'start', 'font-size': 5}));
  let ferma = null;
  let t = 0;
  svg.append(
    el('line', {x1: 4, x2: 256, y1: 103.6, y2: 103.6, stroke: 'var(--edge)', 'stroke-width': 0.6}),
    ...aste,
    ...nomi,
  );
  const l = [];
  const posa = () =>
    aste.forEach((e, i) => {
      const n = Math.min(CADUTA.v.length - 1, Math.floor((t * orologio(l[i].v)) / CADUTA.ds));
      const a = CADUTA.v[n];
      e.setAttribute('x2', X[i] + Math.sin(a) * l[i].v * K);
      e.setAttribute('y2', 102 - Math.cos(a) * l[i].v * K);
    });
  const dillo = () => {
    const [a, b] = l.map(x => tempoCaduta(x.v));
    nomi.forEach((e, i) => {
      e.textContent = `${inCifre(l[i].v, 2)} m, ${inCifre([a, b][i], 2)} s`;
    });
    nota.textContent = `Da 3 gradi fino a terra: ${inCifre(a, 2)} secondi e ${inCifre(b, 2)} secondi. Rapporto dei tempi ${inCifre(b / a, 2)}; radice del rapporto delle lunghezze ${inCifre(Math.sqrt(l[1].v / l[0].v), 2)}.`;
  };
  const azzera = () => {
    ferma?.();
    t = 0;
    posa();
    dillo();
  };
  l.push(
    cursore('Prima asta', {
      min: 0.15,
      max: 3,
      passo: 0.05,
      v: 0.7,
      mostra: x => `${inCifre(x, 2)} m`,
      cambia: () => azzera(),
    }),
    cursore('Seconda asta', {
      min: 0.15,
      max: 3,
      passo: 0.05,
      v: 2.8,
      mostra: x => `${inCifre(x, 2)} m`,
      cambia: () => azzera(),
    }),
  );
  const via = () => {
    azzera();
    const fine = Math.max(...l.map(x => tempoCaduta(x.v)));
    if (quieto()) {
      t = fine;
      return posa();
    }
    ferma = anima(svg, d => {
      t += d / 3;
      posa();
      return t < fine;
    });
  };
  azzera();
  return pannello(
    svg,
    [l[0].host, l[1].host, tasto('Lascia cadere', via, true), tasto('Rialza', azzera)],
    [nota, h('p', {class: 'note'}, 'Il moto è rallentato tre volte. Le aste sono in scala fra loro.')],
  );
}
