// Il teorema H e la freccia del tempo.
import {h, el, quieto} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {cursore, tasto, scritta, anima, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Una goccia d’inchiostro si diffonde nell’acqua, e il processo inverso non è mai stato osservato. Le leggi che governano le molecole sono tuttavia reversibili: la ripresa di un urto fra due palle da biliardo, proiettata a ritroso, mostra un urto altrettanto possibile. Occorre dunque spiegare come da una moltitudine di eventi reversibili possa risultare un’evoluzione che procede sempre nello stesso verso. Nel 1872 Ludwig Boltzmann ritenne di averne fornito la dimostrazione.',
  {titolo: 'La definizione di H'},
  'Si consideri un gas nel quale ogni molecola possiede una determinata energia e nel quale, a ogni urto, due molecole si ripartiscono la somma delle rispettive energie. Sia f(a) la frazione delle molecole di energia a. Da queste frazioni Boltzmann costruì la grandezza',
  {formula: 'H  =  somma di f(a) · ln f(a), su tutte le energie a'},
  'Il valore di H è elevato quando le molecole si concentrano su poche energie, ridotto quando si distribuiscono su molte. Cambiata di segno, la grandezza costituisce una misura dell’entropia.',
  {esperimento: true},
  {titolo: 'L’ipotesi'},
  'Si consideri un tipo di urto, quello nel quale due molecole di energia a e b assumono le energie c e d. Per stabilirne la frequenza Boltzmann suppose che il numero di tali urti nell’unità di tempo fosse proporzionale al prodotto f(a) · f(b), come se le due molecole si incontrassero per caso, senza alcuna correlazione precedente. Gli urti inversi, da c e d verso a e b, risultano allora proporzionali a f(c) · f(d). La costante di proporzionalità k è la stessa nei due casi, poiché ogni urto può svolgersi in entrambi i versi.',
  {titolo: 'La dimostrazione'},
  'Si indichino con p il prodotto f(a) · f(b) e con q il prodotto f(c) · f(d). Per effetto congiunto degli urti diretti e inversi, f(a) e f(b) diminuiscono con velocità k(p − q), mentre f(c) e f(d) aumentano con la stessa velocità; se q supera p accade il contrario, come indica il segno dell’espressione.',
  'Quando una frazione f aumenta di una quantità piccolissima s, il termine f · ln f aumenta di s(ln f + 1). Poiché nel caso in esame due frazioni diminuiscono e due aumentano della stessa quantità, gli addendi 1 si elidono e rimangono i soli logaritmi, la cui somma è il logaritmo del prodotto. La velocità con cui H varia per effetto di questo tipo di urti è pertanto',
  {formula: '−k (p − q)(ln p − ln q)'},
  {
    conclusione:
      'Essendo il logaritmo una funzione crescente, le differenze p − q e ln p − ln q hanno sempre lo stesso segno. Il loro prodotto è quindi positivo o nullo, e il contributo, preceduto dal segno meno, è negativo o nullo. La conclusione si applica a ciascun tipo di urto e, di conseguenza, alla loro somma: H può soltanto diminuire o rimanere costante.',
  },
  'La costanza si verifica quando p = q per ogni urto, ossia quando il prodotto f(a) · f(b) dipende dalla sola somma a + b. Le funzioni dotate di questa proprietà sono gli esponenziali. Nel gas in equilibrio le molecole di energia elevata sono dunque rare e quelle di energia ridotta numerose, secondo la curva rappresentata nell’esperimento, che prende il nome da Maxwell e Boltzmann.',
  {titolo: 'Due obiezioni'},
  'Nel 1876 Josef Loschmidt osservò che, qualora si invertissero nello stesso istante tutte le velocità, il gas ripercorrerebbe a ritroso la propria evoluzione e H aumenterebbe. Poiché le leggi degli urti ammettono tale evoluzione, esse non possono, da sole, imporre la diminuzione di H. Il comando «Inverti le velocità» esegue l’operazione. L’aumento è possibile in quanto, dopo l’inversione, le molecole prossime a urtarsi hanno già interagito in precedenza, e il prodotto f(a) · f(b) non ne esprime più correttamente la frequenza degli urti. L’ipotesi di incontro casuale è dunque valida prima dell’urto e cade dopo di esso; è attraverso questa asimmetria che la direzione del tempo si era introdotta nella dimostrazione.',
  'Vent’anni più tardi Ernst Zermelo richiamò un teorema di Poincaré, secondo il quale un sistema isolato ritorna, dopo un tempo sufficientemente lungo, in prossimità dello stato iniziale. Boltzmann replicò che il tempo richiesto è smisurato.',
  'Il teorema è oggi interpretato in senso probabilistico. Un aumento di H è possibile e, con venti molecole, si osserva di continuo; in un bicchiere d’acqua, che ne contiene circa 10²⁵, un aumento apprezzabile richiederebbe un’attesa incomparabilmente superiore all’età dell’universo. Il tentativo di provocarlo selezionando le molecole una per una si scontrerebbe con [[diavolo|un ulteriore ostacolo]].',
]);

export const nesso = traduci([
  'La sequenza raggiunge la massima altezza in Vṛkṣāsana e termina in Śavāsana, con il baricentro al 6 per cento della statura. Se ne potrebbe trarre l’immagine di un sistema che evolve verso l’equilibrio.',
  'Un corpo disteso ne è, al contrario, lontanissimo: mantiene una temperatura di trentasette gradi, consuma ossigeno e conserva separate sostanze che tenderebbero spontaneamente a mescolarsi. L’aumento di entropia avviene in prevalenza nell’ambiente, al quale il corpo cede calore. Fra il riposo della pratica e quello della termodinamica la coincidenza è soltanto terminologica.',
]);

export const fonti = traduci([
  [
    'J. Uffink, Boltzmann’s Work in Statistical Physics, Stanford Encyclopedia of Philosophy',
    'https://plato.stanford.edu/entries/statphys-Boltzmann/',
  ],
  [
    'H. R. Brown, W. Myrvold, Boltzmann’s H-theorem, its limitations, and the birth of (fully) statistical mechanics',
    'https://arxiv.org/pdf/0809.1304',
  ],
]);

/* ---------- collisions, and collisions played backwards ---------- */
// Two molecules share the sum of their energies, every way of sharing being equally likely: a collision and its inverse have the same probability.
export function gas(n, media = 4, caso = Math.random) {
  const e = new Int32Array(n).fill(media);
  const conta = new Map([[media, n]]);
  const storia = [];
  let indietro = false;
  const metti = (i, v) => {
    conta.set(e[i], conta.get(e[i]) - 1);
    e[i] = v;
    conta.set(v, (conta.get(v) || 0) + 1);
  };
  const H = () => {
    let s = 0;
    for (const c of conta.values()) if (c) s += (c / n) * Math.log(c / n);
    return s;
  };
  const urta = k => {
    for (let q = 0; q < k; q++) {
      if (indietro) {
        const u = storia.pop();
        if (!u) {
          indietro = false;
          return;
        }
        metti(u[0], u[2]);
        metti(u[1], u[3]);
      } else {
        const i = Math.floor(caso() * n);
        let j = Math.floor(caso() * (n - 1));
        if (j >= i) j++;
        const s = e[i] + e[j];
        const a = Math.floor(caso() * (s + 1));
        storia.push([i, j, e[i], e[j]]);
        metti(i, a);
        metti(j, s - a);
      }
    }
  };
  return {
    e,
    conta,
    H,
    urta,
    inverti() {
      indietro = !indietro;
    },
    get indietro() {
      return indietro;
    },
    get urti() {
      return storia.length;
    },
  };
}
export const Hmin = m => m * Math.log(m) - (m + 1) * Math.log(m + 1);
export function esperimento() {
  const TAGLIE = [20, 100, 500, 3000];
  const svg = el('svg', {
    viewBox: '0 0 260 118',
    class: 'few',
    role: 'img',
    'aria-label': tr`Quante molecole hanno ciascuna energia e l’andamento di H`,
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const M = 4;
  const FONDO = Hmin(M);
  let g;
  let n;
  let traccia;
  let ferma = null;
  let svolta = [];
  const mostra = () => {
    const Y = v => 14 + ((0.05 - v) / (0.05 - FONDO * 1.16)) * 88;
    const tx = i => 134 + (i / Math.max(240, traccia.length - 1)) * 120;
    const curva = Array.from({length: 21}, (_, a) => (M / (M + 1)) ** a / (M + 1));
    const alto = Math.max(0.24, ...[...g.conta.values()].map(c => c / n));
    svg.replaceChildren(
      ...curva.map((_, a) => {
        const p = (g.conta.get(a) || 0) / n;
        return el('rect', {
          x: 8 + a * 5.4,
          y: 100 - (p / alto) * 86,
          width: 4.4,
          height: (p / alto) * 86,
          fill: 'var(--campo)',
          'fill-opacity': 0.75,
        });
      }),
      el('path', {
        d: curva
          .map((p, a) => `${a ? 'L' : 'M'}${(10.2 + a * 5.4).toFixed(1)} ${(100 - (p / alto) * 86).toFixed(1)}`)
          .join(''),
        fill: 'none',
        stroke: 'var(--gold)',
        'stroke-width': 0.9,
        'stroke-dasharray': '2 1.5',
      }),
      el('line', {x1: 6, x2: 124, y1: 100, y2: 100, stroke: 'var(--line-2)', 'stroke-width': 0.5}),
      scritta(64, 109, tr`energia della molecola`),
      scritta(64, 9, tr`quante molecole`),
      el('line', {
        x1: 134,
        x2: 254,
        y1: Y(FONDO),
        y2: Y(FONDO),
        stroke: 'var(--gold)',
        'stroke-width': 0.6,
        'stroke-dasharray': '2 1.5',
      }),
      ...svolta.map(i =>
        el('line', {x1: tx(i), x2: tx(i), y1: 14, y2: 102, stroke: 'var(--muted)', 'stroke-width': 0.5}),
      ),
      el('path', {
        d: traccia.map((v, i) => `${i ? 'L' : 'M'}${tx(i).toFixed(1)} ${Y(v).toFixed(1)}`).join(''),
        fill: 'none',
        stroke: 'var(--campo)',
        'stroke-width': 1.3,
        'stroke-linejoin': 'round',
      }),
      scritta(194, 9, 'H'),
      scritta(194, 109, tr`urti`),
    );
    const v = traccia.at(-1);
    nota.textContent = g.indietro
      ? tr`Le velocità sono state invertite: gli urti si ripetono in ordine inverso e H aumenta. Il valore attuale è ${inCifre(v, 2)}.`
      : tr`${inCifre(n)} molecole, ${inCifre(g.urti)} urti. H vale ${inCifre(v, 2)}; all’equilibrio, con molte molecole, ${inCifre(FONDO, 2)}.`;
  };
  const nuovo = () => {
    ferma?.();
    ferma = null;
    n = TAGLIE[N.v];
    g = gas(n, M);
    traccia = [g.H()];
    svolta = [];
    mostra();
  };
  const corri = () => {
    ferma?.();
    const k = Math.max(1, Math.round(n / 40));
    let resta = 240;
    const passo = () => {
      const era = g.indietro;
      g.urta(k);
      traccia.push(g.H());
      if (era && !g.indietro) {
        svolta.push(traccia.length - 1);
        resta = Math.min(resta, 90);
      }
      return --resta > 0;
    };
    if (quieto()) {
      while (passo());
      return mostra();
    }
    ferma = anima(svg, () => {
      const via = passo();
      mostra();
      return via;
    });
  };
  const N = cursore(tr`Molecole`, {min: 0, max: 3, v: 2, mostra: i => inCifre(TAGLIE[i]), cambia: () => nuovo()});
  nuovo();
  return pannello(
    svg,
    [
      N.host,
      tasto(tr`Avvia gli urti`, () => corri(), true),
      tasto(tr`Inverti le velocità`, () => {
        if (g.urti) {
          g.inverti();
          svolta.push(traccia.length - 1);
          corri();
        }
      }),
      tasto(tr`Ricomincia`, nuovo),
    ],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        tr`All’inizio tutte le molecole hanno energia 4. In oro sono rappresentati la distribuzione di equilibrio e il valore di H corrispondente. Dopo l’inversione il gas ritorna allo stato iniziale, per poi riprendere un’evoluzione casuale.`,
      ),
    ],
  );
}
