// L’ordine più corto.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre, conArticolo} from '../../nucleo/testo.mjs';
import {blocco} from '../../contenuti/blocchi.mjs';
import {MECC, una} from '../../letture/calcolo.mjs';
import {tasto, scritta, pannello, figurina} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Un commesso viaggiatore deve visitare un insieme di città, una sola volta ciascuna, lungo il percorso più breve possibile. Il problema si presenta, in forma identica, nella consegna dei pacchi e nella programmazione di un trapano che debba forare un circuito in mille punti. In questa pagina le città sono le posizioni di una sequenza, rappresentate su un piano secondo la curvatura della schiena e l’altezza del baricentro, e la lunghezza del percorso è misurata sul disegno.',
  {esperimento: true},
  {titolo: 'L’enumerazione completa'},
  'Con dieci posizioni la prima può essere scelta in dieci modi, la seconda in nove, e così di seguito. Il prodotto è 3.628.800; poiché un percorso e il suo inverso hanno la stessa lunghezza, è sufficiente esaminarne la metà, 1.814.400, operazione che un calcolatore esegue in un tempo trascurabile. Con ventotto posizioni, quante ne comprende la serie intermedia, il numero ha trenta cifre: esaminandone un miliardo al secondo dall’inizio dell’universo, se ne sarebbe completato finora meno dell’uno per cento.',
  {titolo: 'L’eliminazione delle informazioni superflue'},
  'Nel 1962 Bellman e, indipendentemente, Held e Karp osservarono che la maggior parte di tale lavoro è ripetitiva. Si supponga di avere già visitato un determinato gruppo di posizioni e di trovarsi nell’ultima. Per proseguire è necessario conoscere quali siano state visitate e quale sia quella attuale, mentre l’ordine in cui le precedenti sono state percorse è ininfluente sulla parte restante.',
  {
    conclusione:
      'Fra tutti i percorsi parziali che comprendono lo stesso gruppo e terminano nello stesso punto è dunque sufficiente conservare il più breve. Se il percorso ottimale ne contenesse uno più lungo, la sostituzione di quel tratto con il più breve produrrebbe un percorso migliore dell’ottimale, il che è assurdo.',
  },
  'I gruppi possibili di n posizioni sono 2ⁿ, e per ciascuno le posizioni finali sono al più n. Poiché il calcolo di ogni casella della tabella richiede fino a n confronti, le operazioni sono in tutto circa n² · 2ⁿ, ossia centomila per dieci posizioni. Il principio è lo stesso del [[piega|ripiegamento dell’RNA]], con una differenza sostanziale: in quel caso il lavoro cresceva come il cubo della lunghezza, mentre qui raddoppia a ogni posizione aggiunta. Intorno alle trenta posizioni anche questo metodo diviene impraticabile.',
  {titolo: 'L’eliminazione degli incroci'},
  'Quando la soluzione ottimale non è calcolabile in un tempo ragionevole, si parte da un ordine arbitrario e lo si migliora progressivamente. Un difetto immediatamente riconoscibile è l’intersezione del percorso con sé stesso. Se esso procede da a a b e, in seguito, da c a d, e i due tratti si intersecano in un punto o, è vantaggioso procedere da a a c e da b a d, percorrendo in senso inverso la parte intermedia.',
  {
    conclusione:
      'La riduzione è garantita. Il tratto da a a c è più breve del cammino passante per o, ossia ao + oc, e quello da b a d è più breve di bo + od. La lunghezza complessiva dei due nuovi tratti è pertanto inferiore ad ao + ob + co + od, che è quella dei due precedenti. Ne consegue che un percorso con un’intersezione non è mai il più breve.',
  },
  {
    codice: [
      'finché un’inversione abbrevia il percorso:',
      '    per ogni coppia di passaggi (a → b) e (c → d):',
      '        se dist(a, c) + dist(b, d) < dist(a, b) + dist(c, d):',
      '            inverti il tratto da b a c',
    ].join('\n'),
  },
  'Il procedimento termina, poiché la lunghezza diminuisce a ogni passo e gli ordini possibili sono in numero finito. Può tuttavia arrestarsi in un percorso che nessuna inversione migliora e che non è il più breve in assoluto, analogamente all’escursionista che, accettando le sole discese, si ferma nella [[ricottura|prima valle]].',
  {titolo: 'Una questione aperta'},
  'Nel 1972 Richard Karp dimostrò che il problema appartiene alla classe detta NP-difficile. I problemi di questa famiglia sono centinaia, provengono da ambiti lontani e sono legati fra loro in modo tale che un metodo rapido per uno solo di essi consentirebbe di risolverli tutti. Un simile metodo non è stato trovato, né è stato dimostrato che sia impossibile. La questione, nota come P contro NP, è fra i maggiori problemi aperti della matematica.',
]);

export const nesso = traduci([
  'Per le dieci aperture della schiena il percorso più breve misura 295 unità del disegno, quello della sequenza 466. La sequenza ritorna frequentemente su posizioni vicine alle precedenti per ragioni di preparazione, di compensazione e di riposo.',
  'La distanza sul disegno non tiene conto di queste ragioni. Il confronto ne misura il costo, e la decisione di sostenerlo compete a chi insegna.',
]);

export const fonti = traduci([
  [
    'D. Eppstein, Graph Algorithms, lezione 5b: Exact TSP algorithm',
    'https://www.ics.uci.edu/~eppstein/163/lecture5b.pdf',
  ],
  [
    'Traveling salesman problem, Cornell University Computational Optimization Open Textbook',
    'https://optimization.cbe.cornell.edu/index.php/Traveling_salesman_problem',
  ],
]);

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
    'aria-label': tr`Le posizioni nel piano di curvatura e altezza, unite da un percorso`,
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const scelta = h('div', {class: 'chips', role: 'group', 'aria-label': tr`Sequenza`});
  const esatto = tasto(tr`Il più breve`, () => {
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
    const ordini = n <= 12 ? inCifre(f) : tr`circa 10 alla ${Math.round(Math.log10(f))}`;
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
      scritta(22, 146, tr`flessione`, {'text-anchor': 'start'}),
      scritta(252, 146, tr`estensione`, {'text-anchor': 'end'}),
      scritta(4, 9, tr`altezza del baricentro`, {'text-anchor': 'start'}),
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
        ? tr`${n} posizioni nell’ordine della sequenza: la lunghezza del percorso è di ${inCifre(l0)} unità del disegno. Gli ordini possibili sono ${ordini}.${n > 12 ? tr` Il loro numero eccede le possibilità della tabella esatta; rimane applicabile l’eliminazione degli incroci.` : ''}`
        : modo === 'opt'
          ? tr`Eliminati gli incroci, la lunghezza del percorso è ${inCifre(l)}, con una riduzione ${conArticolo('del', (1 - l / l0) * 100)} per cento. Nessuna inversione lo abbrevia ulteriormente, sebbene possa esistere un ordine migliore.`
          : tr`La lunghezza minima fra tutti gli ordini è ${inCifre(l)}, inferiore ${conArticolo('del', (1 - l / l0) * 100)} per cento a quella della sequenza. Il risultato è garantito dalla tabella di Held e Karp, con ${inCifre(n * n * 2 ** n)} operazioni in luogo di ${ordini} tentativi.`;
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
      tasto(tr`Ordine della sequenza`, () => {
        modo = 'base';
        mostra();
      }),
      tasto(
        tr`Elimina gli incroci`,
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
        tr`In ascissa la curvatura della schiena, in ordinata l’altezza del baricentro, secondo il modello del corpo. I punti chiari sono gli estremi del percorso; la linea tratteggiata rappresenta l’ordine della sequenza.`,
      ),
    ],
  );
}
