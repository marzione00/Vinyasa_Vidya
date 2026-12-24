// Trovare la valle nella nebbia.
import {h, el, quieto} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {cursore, tasto, scritta, anima, pannello} from '../strumenti.mjs';

export const testo = [
  'Un escursionista vuole raggiungere il punto più basso di una regione montuosa. La nebbia è fitta e gli permette di sentire soltanto la pendenza del terreno sotto i piedi. Se scende a ogni passo arriverà di certo in fondo a una valle, e da lì tutte le direzioni salgono. Non ha modo di sapere se altrove ne esista una più profonda. Per scoprirlo deve accettare di risalire.',
  'Chi lavora i metalli conosce una situazione simile. Un pezzo raffreddato in fretta resta duro e fragile, perché i suoi atomi si sono fermati nella prima disposizione passabile che hanno incontrato. Riscaldandolo e lasciandolo raffreddare lentamente gli si dà il tempo di trovarne una migliore. L’operazione si chiama ricottura. Nel 1983 Kirkpatrick, Gelatt e Vecchi, nei laboratori dell’IBM, ne fecero un algoritmo per i problemi in cui si cerca l’ottimo fra moltissime possibilità, come la disposizione dei circuiti in un calcolatore.',
  {titolo: 'La regola'},
  'La quota del terreno prende il nome di energia E, e a guidare la ricerca è un numero T chiamato temperatura. A ogni passo si sceglie a caso un punto vicino. Se è più basso ci si sposta. Se è più alto di una quantità ΔE ci si sposta soltanto qualche volta, con probabilità e^(−ΔE/T). Quando T è grande rispetto a ΔE la probabilità è vicina a uno e si vaga quasi liberamente; quando T è piccola le salite diventano rarissime. Durante la ricerca si abbassa T poco per volta.',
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
  {titolo: 'Perché quella probabilità'},
  'L’espressione e^(−ΔE/T) viene da un articolo del 1953 di Metropolis, dei coniugi Rosenbluth e dei coniugi Teller, che simulavano al calcolatore gli atomi di un fluido. La sua ragione si comprende immaginando una folla di escursionisti che seguono tutti la regola alla stessa temperatura, e chiedendosi come si distribuiscono dopo molto tempo.',
  'Si prendano due punti vicini, a in basso e b più in alto di ΔE, e siano p(a) e p(b) le frazioni della folla che li occupano. In un passo si trasferisce da a a b una quota proporzionale a p(a) · e^(−ΔE/T), mentre da b ad a si trasferisce una quota proporzionale a p(b), perché le discese sono sempre accettate. La distribuzione smette di cambiare quando i due flussi si pareggiano, cioè quando',
  {formula: 'p(b) / p(a) = e^(−ΔE/T)'},
  {
    conclusione:
      'Questa è la legge con cui, secondo Boltzmann, la materia in equilibrio alla temperatura T si distribuisce fra stati di energia diversa. Se si abbassa T il rapporto tende a zero, e i punti alti si svuotano a vantaggio dei bassi. Al limite tutta la folla si trova nella valle più profonda, purché a ogni temperatura abbia avuto il tempo di raggiungere l’equilibrio.',
  },
  {titolo: 'Il tempo necessario'},
  'La condizione finale è severa. Un teorema di Hajek stabilisce quanto lento debba essere il raffreddamento perché la probabilità di successo tenda a uno: la temperatura deve scendere come l’inverso del logaritmo del numero di passi. Per dimezzarla occorre elevare al quadrato il numero dei passi già compiuti. Nessuno può permetterselo, e nella pratica si raffredda più in fretta, rinunciando alla garanzia. Il comando «Ripeti 200 volte» mostra che cosa si perde: con la durata cresce la frequenza dei successi, senza che diventi mai una certezza.',
];

export const nesso = [
  'La prima serie scende dalle posizioni in piedi a quelle sedute e infine al riposo, con risalite nei saluti, negli archi e nelle inversioni. Il profilo ricorda quello di un metallo che viene ricotto, e il paragone aiuta a ricordarne la forma.',
  'Nell’algoritmo però le salite sono casuali e servono a uscire da una valle sbagliata. Quelle della serie hanno un posto fissato da chi l’ha composta.',
];

export const fonti = [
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
];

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
    'aria-label': 'Un paesaggio con tre valli e una pallina',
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
    'La pallina parte dalla valle di sinistra. La più profonda è a destra.',
  );
  let ferma = null;
  let x = 40;
  const d = TERRA.map((_, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(i).toFixed(1)}`).join('');
  svg.append(
    el('path', {d: `${d}L252 110L8 110Z`, fill: 'var(--campo)', 'fill-opacity': 0.1}),
    el('path', {d, fill: 'none', stroke: 'var(--campo)', 'stroke-width': 1.2, 'stroke-linejoin': 'round'}),
    scritta(X(FONDO), 107, 'minimo assoluto'),
    caldo,
    scritta(8, 11, 'temperatura', {'text-anchor': 'start', 'font-size': 3.6}),
    palla,
  );
  const posa = () => {
    palla.setAttribute('cx', X(x));
    palla.setAttribute('cy', Y(x) - 3.4);
  };
  const passi = cursore('Durata del raffreddamento', {
    min: 200,
    max: 8000,
    passo: 200,
    v: 4000,
    mostra: v => `${inCifre(v)} passi`,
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
          ? 'La pallina ha trovato la valle più profonda.'
          : freddo
            ? 'Scendendo soltanto, la pallina resta nella prima conca che incontra.'
            : 'Questa volta il raffreddamento l’ha fermata in una valle secondaria. Con una durata maggiore accade meno spesso.';
    };
    nota.textContent = freddo
      ? 'La pallina accetta soltanto le discese.'
      : 'La pallina accetta anche qualche salita, sempre più di rado.';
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
    nota.textContent = `Su 200 partenze a caso il minimo assoluto è raggiunto ${a} volte dalla sola discesa e ${b} volte dalla ricottura di ${inCifre(N)} passi.`;
  };
  x = 12;
  posa();
  return pannello(
    svg,
    [
      passi.host,
      tasto('Ricottura', () => via(false), true),
      tasto('Sola discesa', () => via(true)),
      tasto('Ripeti 200 volte', prova),
    ],
    nota,
  );
}
