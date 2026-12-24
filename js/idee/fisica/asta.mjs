// Un’asta lunga cade più piano.
import {h, el, quieto} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {cursore, tasto, scritta, anima, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Con un poco di esercizio quasi chiunque riesce a mantenere una scopa in equilibrio verticale sul palmo della mano; con una matita, invece, la prova fallisce sistematicamente. Si sarebbe portati ad attribuire la differenza al peso, dal momento che la scopa è il più pesante dei due oggetti, ma il calcolo dimostra che la massa è ininfluente e che la durata della caduta dipende dalla sola lunghezza.',
  'Un’asta appoggiata sul palmo è in equilibrio soltanto nella posizione esattamente verticale. A ogni minima inclinazione il peso tende ad accrescerla, e la mano deve spostarsi per ricondurre l’appoggio sotto il baricentro. Fra la percezione visiva dell’inclinazione e l’inizio del movimento trascorrono circa due decimi di secondo, durante i quali la caduta prosegue senza correzione. Il controllo riesce, di conseguenza, soltanto se in tale intervallo l’inclinazione rimane contenuta.',
  {esperimento: true},
  {titolo: 'L’equazione della caduta'},
  'Si consideri un’asta uniforme di massa m e lunghezza L, inclinata di un angolo θ rispetto alla verticale e libera di ruotare attorno all’estremo appoggiato. Il peso mg, applicato nel punto medio, a distanza L/2 dall’appoggio, esercita un momento pari a mg(L/2) sin θ, nullo quando l’asta è verticale e massimo quando è orizzontale.',
  'Alla rotazione si oppone l’inerzia. Ciascun elemento dell’asta vi contribuisce in proporzione alla propria massa e al quadrato della distanza dall’appoggio; poiché la media dei quadrati delle distanze comprese fra 0 e L vale L²/3, l’inerzia complessiva risulta mL²/3. La legge della dinamica uguaglia il momento del peso al prodotto dell’inerzia per l’accelerazione angolare θ″:',
  {formula: '(mL²/3) · θ″ = mg (L/2) sin θ,   da cui   θ″ = (3g/2L) sin θ'},
  'La massa compare in entrambi i membri e si elide, cosicché un’asta di legno e una di ferro della stessa lunghezza cadono in modo identico, come i gravi di Galileo. La lunghezza rimane invece al denominatore: al suo crescere l’accelerazione diminuisce.',
  {titolo: 'Una scala dei tempi per ogni asta'},
  'Occorre ora determinare di quanto la caduta rallenti. La soluzione esplicita dell’equazione richiede funzioni estranee ai programmi scolastici, delle quali si può tuttavia fare a meno introducendo per ciascuna asta un orologio regolato sulla sua lunghezza, che segni il tempo s = c · t, con c² = 3g/2L. Poiché un simile orologio procede c volte più rapidamente di quello ordinario, le velocità misurate con esso risultano divise per c e le accelerazioni per c². L’equazione della caduta assume allora la forma',
  {formula: 'θ″ = sin θ'},
  'nella quale la lunghezza non compare più. Tutte le aste, ciascuna riferita al proprio orologio, obbediscono dunque alla stessa legge. Se l’inclinazione iniziale coincide, il moto è il medesimo e il contatto con il suolo avviene quando i rispettivi orologi segnano lo stesso valore S.',
  {
    conclusione:
      'Per ritornare al tempo ordinario è sufficiente dividere per c. La durata della caduta è T = S/c = S · √(2L/3g), proporzionale alla radice quadrata della lunghezza: a una lunghezza quadrupla corrisponde un tempo doppio. Il ragionamento è valido per inclinazioni di qualunque ampiezza, poiché in nessun passaggio si è supposto che l’angolo fosse piccolo.',
  },
  'A partire da un’inclinazione di tre gradi, una matita di 18 centimetri raggiunge il suolo in 0,46 secondi, un manico di scopa di 1,30 metri in 1,23. Un ritardo di due decimi equivale quindi a quasi metà della caduta nel primo caso e a un sesto nel secondo.',
  {titolo: 'La verifica sperimentale'},
  'Dal calcolo discende una previsione. Se il controllo richiede che la caduta duri almeno un certo multiplo del ritardo di reazione, la lunghezza minima dell’asta deve crescere con il quadrato di tale ritardo. La proporzionalità è stata confermata da uno studio condotto con aste simulate al calcolatore, nelle quali il ritardo può essere aumentato a piacere.',
]);

export const nesso = traduci([
  'Negli appoggi sulle mani il corpo si trova nella condizione dell’asta corta. In Bakāsana l’altezza del baricentro è pari al 30 per cento della statura, contro il 57 della stazione eretta; se si suppone l’intera massa concentrata nel baricentro, il tempo di caduta si riduce al 72 per cento e la correzione deve intervenire con maggiore prontezza.',
  'Il modello trascura la larghezza dell’appoggio, esaminata in un’[[appoggio|altra pagina]], e l’azione delle dita, che spostano di continuo il centro di pressione.',
]);

export const fonti = traduci([
  ['B. A. Kovacs, T. Insperger, Virtual stick balancing, 2022', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8889188'],
  [
    'Lunghezza minima dell’asta e ritardo di reazione, studio con aste virtuali, 2019',
    'https://pmc.ncbi.nlm.nih.gov/articles/PMC6894588',
  ],
  [
    'T. Insperger, J. Milton, ritardo di reazione negli esperti, 2017',
    'https://hbrg.mm.bme.hu/publications/2017_Insperger-Milton_jerk-limitation_IUTAM.pdf',
  ],
]);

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
  const svg = el('svg', {viewBox: '0 0 260 118', class: 'few', role: 'img', 'aria-label': tr`Due aste che cadono`});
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
    nota.textContent = tr`Durata della caduta a partire da 3 gradi: ${inCifre(a, 2)} secondi e ${inCifre(b, 2)} secondi. Rapporto fra i tempi ${inCifre(b / a, 2)}; radice del rapporto fra le lunghezze ${inCifre(Math.sqrt(l[1].v / l[0].v), 2)}.`;
  };
  const azzera = () => {
    ferma?.();
    t = 0;
    posa();
    dillo();
  };
  l.push(
    cursore(tr`Prima asta`, {
      min: 0.15,
      max: 3,
      passo: 0.05,
      v: 0.7,
      mostra: x => tr`${inCifre(x, 2)} m`,
      cambia: () => azzera(),
    }),
    cursore(tr`Seconda asta`, {
      min: 0.15,
      max: 3,
      passo: 0.05,
      v: 2.8,
      mostra: x => tr`${inCifre(x, 2)} m`,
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
    [l[0].host, l[1].host, tasto(tr`Avvia la caduta`, via, true), tasto(tr`Posizione iniziale`, azzera)],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        tr`Il moto è rallentato di tre volte e le due aste sono rappresentate nella stessa scala.`,
      ),
    ],
  );
}
