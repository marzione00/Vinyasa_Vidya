// L’ordine più corto.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {blocco} from '../../contenuti/blocchi.mjs';
import {MECC, una} from '../../letture/calcolo.mjs';
import {tasto, scritta, pannello, figurina} from '../strumenti.mjs';

export const testo = [
  'Un commesso viaggiatore deve visitare alcune città, una volta ciascuna, percorrendo meno strada possibile. Lo stesso problema si pone a chi consegna pacchi e a chi programma un trapano che deve forare un circuito in mille punti. Qui le città sono le posizioni di una sequenza, disposte su un piano secondo la curvatura della schiena e l’altezza del baricentro, e la strada è la distanza nel disegno.',
  {esperimento: true},
  {titolo: 'Provare tutti gli ordini'},
  'Con dieci posizioni si può scegliere la prima in dieci modi, la seconda in nove, e così via. Il prodotto è 3.628.800, e siccome un percorso e il suo rovescio hanno la stessa lunghezza ne bastano la metà, 1.814.400. Un calcolatore li prova in un attimo. Con ventotto posizioni, quante ne ha la serie intermedia, il numero ha trenta cifre. Chi ne avesse provati un miliardo al secondo dall’inizio dell’universo sarebbe ancora sotto l’uno per cento.',
  {titolo: 'Dimenticare il superfluo'},
  'Nel 1962 Bellman e, indipendentemente, Held e Karp osservarono che la maggior parte di quel lavoro è ripetizione. Si pensi di aver già visitato un certo gruppo di posizioni e di trovarsi nell’ultima. Per proseguire conta sapere quali sono state visitate e dove ci si trova. L’ordine in cui le precedenti sono state percorse non ha più alcun effetto su ciò che resta.',
  {
    conclusione:
      'Fra tutti i percorsi parziali che coprono lo stesso gruppo e finiscono nello stesso punto basta perciò conservare il più corto. Se il percorso ottimo ne contenesse uno più lungo, sostituendo quel tratto con il più corto si otterrebbe un percorso ancora migliore dell’ottimo, il che è assurdo.',
  },
  'I gruppi possibili di n posizioni sono 2ⁿ, e per ciascuno le ultime posizioni sono al più n. Ogni casella della tabella si calcola confrontandone n. In tutto sono circa n² · 2ⁿ operazioni, centomila per dieci posizioni. È la stessa economia del [[piega|ripiegamento dell’RNA]], con una differenza: lì il lavoro cresceva come il cubo della lunghezza, qui raddoppia a ogni posizione aggiunta. Verso le trenta posizioni anche questa strada si chiude.',
  {titolo: 'Sciogliere gli incroci'},
  'Quando l’ottimo è fuori portata si parte da un ordine qualunque e lo si migliora. Un difetto si riconosce a occhio, il percorso che incrocia sé stesso. Se va da a a b e più tardi da c a d, e i due tratti si incrociano in un punto o, conviene andare da a a c e da b a d, percorrendo al contrario ciò che sta in mezzo.',
  {
    conclusione:
      'Il guadagno è certo. Il tratto da a a c è più corto della strada che passa per o, cioè ao + oc, e quello da b a d è più corto di bo + od. Sommando, i due tratti nuovi sono più corti di ao + ob + co + od, che è la lunghezza dei due vecchi. Un percorso con un incrocio non è mai il più breve.',
  },
  {
    codice: [
      'finché un rovesciamento accorcia il percorso:',
      '    per ogni coppia di passaggi (a → b) e (c → d):',
      '        se dist(a, c) + dist(b, d) < dist(a, b) + dist(c, d):',
      '            rovescia il tratto da b a c',
    ].join('\n'),
  },
  'Il procedimento finisce, perché la lunghezza diminuisce a ogni mossa e gli ordini sono in numero finito. Può però arrestarsi in un percorso che nessun rovesciamento migliora e che non è il migliore, come l’escursionista che scende sempre e si ferma nella [[ricottura|prima valle]].',
  {titolo: 'Una questione aperta'},
  'Nel 1972 Richard Karp collocò il problema fra quelli detti NP-difficili. Sono centinaia, vengono da campi lontani e sono legati fra loro in modo che un metodo rapido per uno solo basterebbe a risolverli tutti. Nessuno lo ha trovato, e nessuno ha dimostrato che sia impossibile. La domanda, nota come P contro NP, è una delle grandi questioni aperte della matematica.',
];

export const nesso = [
  'Per le dieci aperture della schiena il percorso più corto misura 295 unità del disegno, quello della sequenza 466. La sequenza torna spesso indietro, e lo fa per preparare, compensare e lasciare riposo.',
  'La distanza nel disegno non vede queste ragioni. Il confronto misura quanto costano, e la scelta di sostenerne il costo spetta a chi insegna.',
];

export const fonti = [
  [
    'D. Eppstein, Graph Algorithms, lezione 5b: Exact TSP algorithm',
    'https://www.ics.uci.edu/~eppstein/163/lecture5b.pdf',
  ],
  [
    'Traveling salesman problem, Cornell University Computational Optimization Open Textbook',
    'https://optimization.cbe.cornell.edu/index.php/Traveling_salesman_problem',
  ],
];

/* ---------- the shortest order ---------- */
export const lungo = (D, o) => o.reduce((s, x, i) => (i ? s + D[o[i - 1]][x] : 0), 0);
export function heldKarp(D) {
  // shortest path through all the points, free ends: exact, n^2 2^n steps
  const n = D.length;
  const F = 1 << n;
  const dp = Array.from({length: F}, () => new Float64Array(n).fill(Infinity));
  const da = Array.from({length: F}, () => new Int8Array(n).fill(-1));
  for (let j = 0; j < n; j++) dp[1 << j][j] = 0;
  for (let m = 1; m < F; m++) {
    for (let j = 0; j < n; j++) {
      const c = dp[m][j];
      if (c === Infinity) continue;
      for (let k = 0; k < n; k++) {
        if (!((m >> k) & 1)) {
          const x = c + D[j][k];
          const q = m | (1 << k);
          if (x < dp[q][k]) {
            dp[q][k] = x;
            da[q][k] = j;
          }
        }
      }
    }
  }
  let j = 0;
  for (let k = 1; k < n; k++) if (dp[F - 1][k] < dp[F - 1][j]) j = k;
  const o = [];
  for (let m = F - 1; j >= 0;) {
    o.push(j);
    const p = da[m][j];
    m ^= 1 << j;
    j = p;
  }
  return o.reverse();
}
export function dueOpt(D, o) {
  // reverses a stretch whenever that shortens the path, until nothing improves
  o = [...o];
  const n = o.length;
  for (let meglio = true; meglio;) {
    meglio = false;
    for (let i = 0; i < n - 1; i++) {
      for (let j = i + 1; j < n; j++) {
        const a = i ? D[o[i - 1]][o[i]] : 0;
        const b = j < n - 1 ? D[o[j]][o[j + 1]] : 0;
        const c = i ? D[o[i - 1]][o[j]] : 0;
        const d = j < n - 1 ? D[o[i]][o[j + 1]] : 0;
        if (c + d < a + b - 1e-9) {
          for (let x = i, y = j; x < y; x++, y--) [o[x], o[y]] = [o[y], o[x]];
          meglio = true;
        }
      }
    }
  }
  return o;
}
export function piano(id) {
  const k = [...new Set(una({sezioni: blocco(id).sezioni}).map(e => e.a.k))];
  const P = k.map(q => [22 + ((MECC[q][1] + 90) / 240) * 230, 134 - (MECC[q][0] / 66) * 118]);
  return {k, P, D: P.map(a => P.map(b => Math.hypot(a[0] - b[0], a[1] - b[1])))};
}
export function esperimento() {
  const SEQ = ['schiena', 'in-piedi', 'serie-2'];
  const svg = el('svg', {
    viewBox: '0 0 260 150',
    class: 'few',
    role: 'img',
    'aria-label': 'Le posizioni nel piano di curvatura e altezza, unite da un percorso',
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const scelta = h('div', {class: 'chips', role: 'group', 'aria-label': 'Sequenza'});
  const esatto = tasto('Il più corto', () => {
    modo = 'esatto';
    mostra();
  });
  let quale = SEQ[0];
  let modo = 'base';
  let S;
  const mostra = () => {
    const {k, P, D} = S;
    const n = k.length;
    const base = k.map((_, i) => i);
    const o = modo === 'base' ? base : modo === 'opt' ? dueOpt(D, base) : heldKarp(D);
    const l0 = lungo(D, base);
    const l = lungo(D, o);
    const via = (v, a) =>
      el('path', {
        d: v.map((i, j) => `${j ? 'L' : 'M'}${P[i][0].toFixed(1)} ${P[i][1].toFixed(1)}`).join(''),
        fill: 'none',
        'stroke-linejoin': 'round',
        ...a,
      });
    let f = 1;
    for (let i = 3; i <= n; i++) f *= i;
    const ordini = n <= 12 ? inCifre(f) : `circa 10 alla ${Math.round(Math.log10(f))}`;
    svg.replaceChildren(
      el('line', {
        x1: 22 + (90 / 240) * 230,
        x2: 22 + (90 / 240) * 230,
        y1: 10,
        y2: 136,
        stroke: 'var(--line-2)',
        'stroke-width': 0.3,
        'stroke-dasharray': '1 2',
      }),
      el('line', {x1: 20, x2: 254, y1: 136, y2: 136, stroke: 'var(--edge)', 'stroke-width': 0.5}),
      scritta(22, 146, 'flessione', {'text-anchor': 'start'}),
      scritta(252, 146, 'estensione', {'text-anchor': 'end'}),
      scritta(4, 9, 'altezza del baricentro', {'text-anchor': 'start'}),
      modo === 'base' ? '' : via(base, {stroke: 'var(--muted)', 'stroke-width': 0.4, 'stroke-dasharray': '1.5 1.5'}),
      via(o, {stroke: 'var(--campo)', 'stroke-width': 1.1}),
      ...k.map((q, i) => figurina(q, P[i][0], P[i][1], n > 20 ? 11 : 15)),
      ...[o[0], o.at(-1)].map(i => el('circle', {cx: P[i][0], cy: P[i][1], r: 1.6, fill: 'var(--bright)'})),
    );
    scelta.replaceChildren(
      ...SEQ.map(id =>
        h('button', {type: 'button', 'aria-pressed': id === quale, onclick: () => prepara(id)}, blocco(id).titolo),
      ),
    );
    esatto.disabled = n > 12;
    nota.textContent =
      modo === 'base'
        ? `${n} posizioni nell’ordine della sequenza: il percorso è lungo ${inCifre(l0)} unità del disegno. Gli ordini possibili sono ${ordini}.${n > 12 ? ' Sono troppi per la tabella esatta: resta lo scioglimento degli incroci.' : ''}`
        : modo === 'opt'
          ? `Sciolti gli incroci, il percorso è lungo ${inCifre(l)}: il ${inCifre((1 - l / l0) * 100)} per cento in meno. Nessun rovesciamento lo accorcia ancora, e tuttavia un ordine migliore può esistere.`
          : `Il più corto fra tutti gli ordini è lungo ${inCifre(l)}: il ${inCifre((1 - l / l0) * 100)} per cento in meno dell’ordine della sequenza. Lo garantisce la tabella di Held e Karp, con ${inCifre(n * n * 2 ** n)} operazioni al posto di ${ordini} tentativi.`;
  };
  const prepara = id => {
    quale = id;
    S = piano(id);
    modo = 'base';
    mostra();
  };
  prepara(quale);
  return pannello(
    svg,
    [
      scelta,
      tasto('Ordine della sequenza', () => {
        modo = 'base';
        mostra();
      }),
      tasto(
        'Sciogli gli incroci',
        () => {
          modo = 'opt';
          mostra();
        },
        true,
      ),
      esatto,
    ],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        'In orizzontale la curvatura della schiena, in verticale l’altezza del baricentro, dal modello del corpo. I punti chiari sono gli estremi del percorso; tratteggiato, l’ordine della sequenza.',
      ),
    ],
  );
}
