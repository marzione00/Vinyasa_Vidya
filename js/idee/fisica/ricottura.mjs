// Trovare la valle nella nebbia.
import {h, el, quieto} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {cursore, tasto, scritta, anima, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Si immagini un escursionista che, immerso nella nebbia, debba raggiungere il punto più basso di una regione montuosa disponendo di una sola informazione, la pendenza del terreno sotto i piedi. Scendendo a ogni passo perverrà certamente al fondo di una valle, dal quale ogni direzione è in salita, ma non avrà modo di sapere se ne esista altrove una più profonda. Per accertarlo dovrebbe accettare di risalire.',
  'Una situazione analoga si presenta nella lavorazione dei metalli. Un pezzo raffreddato rapidamente risulta duro e fragile, poiché gli atomi si sono arrestati in una disposizione accettabile ma lontana dalla migliore. Mediante un nuovo riscaldamento, seguito da un raffreddamento lento, si concede loro il tempo di raggiungerne una più stabile; l’operazione prende il nome di ricottura. Nel 1983 Kirkpatrick, Gelatt e Vecchi, nei laboratori dell’IBM, ne ricavarono un algoritmo per i problemi in cui si cerca l’ottimo fra un numero enorme di possibilità, quale la disposizione dei circuiti in un calcolatore.',
  {titolo: 'La regola'},
  'Alla quota del terreno si dà il nome di energia, indicata con E, mentre un parametro T, detto temperatura, governa la ricerca. A ogni passo si sceglie a caso un punto vicino. Se la sua energia è minore, lo spostamento viene eseguito; se è maggiore di una quantità ΔE, viene eseguito con probabilità e^(−ΔE/T). Quando T è grande rispetto a ΔE tale probabilità è prossima a uno e l’esplorazione è quasi libera; quando T è piccola, gli spostamenti verso l’alto divengono rarissimi. Nel corso della ricerca il valore di T viene ridotto gradualmente.',
  {
    codice: [
      'x ← punto di partenza',
      'T ← temperatura iniziale',
      'finché T > soglia:',
      '    y ← vicino di x scelto a caso',
      '    ΔE ← E(y) − E(x)',
      '    se ΔE ≤ 0 oppure caso() < exp(−ΔE / T):',
      '        x ← y',
      '    T ← 0,995 · T',
    ].join('\n'),
  },
  {esperimento: true},
  {titolo: 'L’origine della probabilità di accettazione'},
  'L’espressione e^(−ΔE/T) risale a un articolo del 1953 di Metropolis, dei coniugi Rosenbluth e dei coniugi Teller, dedicato alla simulazione degli atomi di un fluido. Per comprenderne la ragione conviene considerare un gran numero di escursionisti che seguano la stessa regola alla stessa temperatura e domandarsi come risultino distribuiti dopo un tempo molto lungo.',
  'Siano dati due punti vicini, a e b, il secondo più alto del primo di ΔE, e siano p(a) e p(b) le frazioni di escursionisti che li occupano. A ogni passo la quota che si trasferisce da a a b è proporzionale a p(a) · e^(−ΔE/T), mentre quella che si trasferisce da b ad a è proporzionale a p(b), dal momento che le discese sono sempre accettate. La distribuzione cessa di variare quando i due flussi si equivalgono, vale a dire quando',
  {formula: 'p(b) / p(a) = e^(−ΔE/T)'},
  {
    conclusione:
      'È questa la legge con cui, secondo Boltzmann, la materia in equilibrio alla temperatura T si distribuisce fra stati di energia diversa. Al diminuire di T il rapporto tende a zero, e i punti più alti si svuotano a vantaggio dei più bassi. Al limite l’intera popolazione occupa la valle più profonda, purché a ciascuna temperatura sia stato raggiunto l’equilibrio.',
  },
  {titolo: 'Il tempo necessario'},
  'La condizione finale è assai restrittiva. Un teorema di Hajek stabilisce la lentezza necessaria perché la probabilità di successo tenda a uno: la temperatura deve decrescere come l’inverso del logaritmo del numero di passi, cosicché per dimezzarla occorre elevare al quadrato il numero dei passi già compiuti. Un raffreddamento simile è impraticabile, e nelle applicazioni se ne adotta uno più rapido, rinunciando alla garanzia. Il comando «Ripeti 200 volte» ne mostra la conseguenza: all’aumentare della durata cresce la frequenza dei successi, che non raggiunge tuttavia la certezza.',
]);

export const nesso = traduci([
  'La prima serie procede dalle posizioni in piedi a quelle sedute e infine al riposo, con risalite in corrispondenza dei saluti, degli archi e delle inversioni. Il profilo richiama quello di un metallo sottoposto a ricottura, e l’analogia ne facilita la memorizzazione.',
  'Nell’algoritmo, tuttavia, le risalite sono casuali e servono ad abbandonare una valle secondaria, mentre quelle della serie occupano un posto stabilito da chi l’ha composta.',
]);

export const fonti = traduci([
  [
    'S. Kirkpatrick, C. D. Gelatt, M. P. Vecchi, Optimization by Simulated Annealing, Science, 1983',
    'https://pubmed.ncbi.nlm.nih.gov/17813860/',
  ],
  [
    'Equation of State Calculations by Fast Computing Machines, 1953, storia dell’articolo',
    'https://en.wikipedia.org/wiki/Equation_of_State_Calculations_by_Fast_Computing_Machines',
  ],
  [
    'D. Bertsimas, J. Tsitsiklis, Simulated Annealing, con il teorema di Hajek',
    'https://www.nap.edu/read/2026/chapter/3',
  ],
]);

/* ---------- a valley in the fog ---------- */
const PUNTI = 240;
const TERRA = Array.from({length: PUNTI}, (_, i) => {
  const x = i / (PUNTI - 1);
  const g = (c, w, a) => a * Math.exp(-(((x - c) / w) ** 2));
  return (
    1 -
    g(0.17, 0.11, 0.35) -
    g(0.47, 0.07, 0.3) -
    g(0.8, 0.085, 0.95) +
    0.04 * Math.cos(x * 50) +
    0.9 * Math.max(0, 0.06 - x) * 9 +
    0.9 * Math.max(0, x - 0.94) * 9
  );
});
const FONDO = TERRA.indexOf(Math.min(...TERRA));
const passoCaso = (x, T, caso = Math.random) => {
  const y = x + Math.round((caso() * 2 - 1) * 14);
  if (y < 0 || y >= PUNTI) return x;
  const d = TERRA[y] - TERRA[x];
  return d <= 0 || (T > 0 && caso() < Math.exp(-d / T)) ? y : x;
};
const T0 = 0.25;
const T1 = 0.02;
export function corsa(passi, freddo, caso = Math.random) {
  let x = Math.floor(caso() * PUNTI);
  for (let i = 0; i < passi; i++) x = passoCaso(x, freddo ? 0 : T0 * (T1 / T0) ** (i / passi), caso);
  return Math.abs(x - FONDO) <= 9;
}
export function esperimento() {
  const svg = el('svg', {
    viewBox: '0 0 260 112',
    class: 'few',
    role: 'img',
    'aria-label': tr`Un paesaggio con tre valli e una pallina`,
  });
  const X = i => 8 + (i / (PUNTI - 1)) * 244;
  const basso = Math.min(...TERRA);
  const alto = Math.max(...TERRA);
  const Y = i => 14 + ((alto - TERRA[i]) / (alto - basso)) * 80;
  const palla = el('circle', {r: 3.4, fill: 'var(--bright)', stroke: 'var(--campo)', 'stroke-width': 1.4});
  const caldo = el('rect', {x: 8, y: 3, height: 3, width: 0, fill: 'var(--campo)'});
  const nota = h(
    'p',
    {class: 'reading-line', role: 'status'},
    tr`La pallina parte dalla valle di sinistra; la più profonda si trova a destra.`,
  );
  let ferma = null;
  let x = 40;
  const d = TERRA.map((_, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(i).toFixed(1)}`).join('');
  svg.append(
    el('path', {d: `${d}L252 110L8 110Z`, fill: 'var(--campo)', 'fill-opacity': 0.1}),
    el('path', {d, fill: 'none', stroke: 'var(--campo)', 'stroke-width': 1.2, 'stroke-linejoin': 'round'}),
    scritta(X(FONDO), 107, tr`minimo assoluto`),
    caldo,
    scritta(8, 11, tr`temperatura`, {'text-anchor': 'start', 'font-size': 3.6}),
    palla,
  );
  const posa = () => {
    palla.setAttribute('cx', X(x));
    palla.setAttribute('cy', Y(x) - 3.4);
  };
  const passi = cursore(tr`Durata del raffreddamento`, {
    min: 200,
    max: 8000,
    passo: 200,
    v: 4000,
    mostra: v => tr`${inCifre(v)} passi`,
    cambia: () => {},
  });
  const via = freddo => {
    ferma?.();
    x = 12;
    const N = freddo ? 600 : passi.v;
    let i = 0;
    const avanza = m => {
      for (let j = 0; j < m && i < N; j++, i++) x = passoCaso(x, freddo ? 0 : T0 * (T1 / T0) ** (i / N));
      caldo.setAttribute('width', freddo ? 0 : 244 * (T1 / T0) ** (i / N));
      posa();
    };
    const fine = () => {
      nota.textContent =
        Math.abs(x - FONDO) <= 9
          ? tr`La pallina ha raggiunto la valle più profonda.`
          : freddo
            ? tr`Accettando le sole discese, la pallina si arresta nella prima valle che incontra.`
            : tr`In questa esecuzione il raffreddamento ha arrestato la pallina in una valle secondaria. Con una durata maggiore l’esito diviene meno frequente.`;
    };
    nota.textContent = freddo
      ? tr`La pallina accetta soltanto le discese.`
      : tr`La pallina accetta anche alcune risalite, con frequenza decrescente.`;
    if (quieto()) {
      avanza(N);
      return fine();
    }
    const per = Math.max(1, Math.round(N / 420));
    ferma = anima(svg, () => {
      avanza(per);
      if (i < N) return true;
      fine();
      return false;
    });
  };
  const prova = () => {
    ferma?.();
    const N = passi.v;
    const conta = f => {
      let k = 0;
      for (let i = 0; i < 200; i++) k += corsa(N, f);
      return k;
    };
    const a = conta(true);
    const b = conta(false);
    nota.textContent = tr`Su 200 partenze casuali il minimo assoluto è raggiunto ${a} volte dalla sola discesa e ${b} volte dalla ricottura di ${inCifre(N)} passi.`;
  };
  x = 12;
  posa();
  return pannello(
    svg,
    [
      passi.host,
      tasto(tr`Ricottura`, () => via(false), true),
      tasto(tr`Sola discesa`, () => via(true)),
      tasto(tr`Ripeti 200 volte`, prova),
    ],
    nota,
  );
}
