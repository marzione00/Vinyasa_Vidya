// Ripiegare una catena senza provare tutto.
import {h, el, quieto} from '../../interfaccia/dom.mjs';
import {GLIFI} from '../../nucleo/repertorio.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {blocco} from '../../contenuti/blocchi.mjs';
import {una} from '../../letture/calcolo.mjs';
import {cursore, tasto, scritta, anima, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Una molecola di RNA è un filamento lungo e sottile, che raramente si presenta disteso. Alcune delle sue basi si attraggono a coppie, A con U e G con C, e i legami così formati ripiegano il filamento su sé stesso. Dalla forma risultante dipende la funzione della molecola. Poiché la successione delle basi si determina con relativa facilità, mentre la forma è difficile da osservare, risulta di grande interesse poterla calcolare.',
  'Un primo criterio consiste nel ricercare la forma con il massimo numero di coppie. Un’elencazione completa è impraticabile: per una catena di 76 basi, quante ne contiene un piccolo RNA di trasporto, se ogni base potesse legarsi con ogni altra le forme sarebbero dell’ordine di un milione di miliardi di miliardi. Nel 1978 Ruth Nussinov, con Pieczenik, Griggs e Kleitman, dimostrò che sono sufficienti alcune centinaia di migliaia di operazioni.',
  {titolo: 'La scomposizione in sottoproblemi'},
  'Si indichi con N(i, j) il massimo numero di coppie che si possono formare nel tratto compreso fra la base i e la base j; la soluzione cercata è il valore di N per l’intera catena. Il procedimento si fonda sull’osservazione che le coppie sono annidate: rappresentate come archi al di sopra del filamento, non si intersecano mai.',
  'Si considerino la forma ottimale di un tratto e le due basi che lo delimitano. Se la prima è libera, tutte le coppie appartengono al tratto più breve da i + 1 a j; se è libera l’ultima, appartengono a quello da i a j − 1. Se le due basi estreme sono legate fra loro, si ottiene una coppia, alla quale si aggiunge la soluzione ottimale del tratto che racchiudono. Se infine sono entrambe legate, ma con altre basi, i due archi non possono intersecarsi e il tratto si suddivide, in corrispondenza di un punto k, in due parti indipendenti.',
  {
    conclusione:
      'I casi possibili si riducono a questi quattro. Il valore N(i, j) è il maggiore dei quattro risultati, ciascuno dei quali dipende da tratti più brevi di quello di partenza. Una volta risolti i tratti brevi, quello lungo richiede soltanto il confronto di pochi numeri.',
  },
  {
    codice: [
      'per ogni lunghezza l crescente:',
      '    per ogni i, con j = i + l:',
      '        N[i,j] ← max( N[i+1, j],',
      '                      N[i, j−1],',
      '                      N[i+1, j−1] + 1   se i e j si legano,',
      '                      N[i,k] + N[k+1,j] per ogni k fra i e j )',
    ].join('\n'),
  },
  {esperimento: true},
  {titolo: 'Il costo del calcolo'},
  'La tabella contiene una casella per ogni tratto, e il numero dei tratti è circa la metà del quadrato della lunghezza. Per calcolare una casella occorre esaminare un numero di suddivisioni non superiore a quello delle basi. Il numero delle operazioni cresce pertanto come il cubo della lunghezza: al raddoppiare della catena si moltiplica per otto, laddove il numero delle forme si moltiplicherebbe per miliardi. Il metodo, che consiste nel risolvere una sola volta ogni sottoproblema conservandone il risultato, prende il nome di programmazione dinamica. Vi ricorrono anche il calcolo dei [[metri|metri sanscriti]] e quello dell’[[commesso|ordine più breve]].',
  'I programmi attualmente impiegati in biologia mantengono lo schema e ne modificano il criterio: anziché rendere massimo il numero delle coppie, rendono minima l’energia, con valori determinati sperimentalmente per ogni tipo di legame e di ansa. Una delle regole è tuttavia già presente in questa versione: fra due basi legate devono rimanerne almeno tre libere, poiché la curvatura del filamento richiede uno spazio minimo.',
]);

export const nesso = traduci([
  'Il sito applica lo stesso algoritmo alle sequenze, associando due āsana uguali quando ne siano separate almeno altre tre. In Sūrya Namaskāra A si ottengono quattro coppie annidate attorno a tre posizioni libere, configurazione che in biologia prende il nome di forcina.',
]);

export const fonti = traduci([
  [
    'R. Nussinov, G. Pieczenik, J. R. Griggs, D. J. Kleitman, Algorithms for Loop Matchings, 1978',
    'https://doi.org/10.1137/0135006',
  ],
  [
    'Durbin e altri, Biological Sequence Analysis, capitolo sull’RNA',
    'https://www.cl.cam.ac.uk/teaching/2324/Bioinfo/papers/RNApredictionDurbin.pdf',
  ],
  [
    'Regole per le anse a forcina, Università di Rochester',
    'https://rna.urmc.rochester.edu/NNDB/rna_1999/rna_1999_hairpin_loops.html',
  ],
]);

/* ---------- Nussinov, one box at a time ---------- */
export function tabella(n, lega, ansa = 3) {
  const N = Array.from({length: n}, () => new Array(n).fill(0));
  const S = Array.from({length: n + 1}, () => new Array(n + 1).fill(1));
  const fila = [];
  const v = (i, j) => (i > j ? 0 : N[i][j]);
  const q = (i, j) => (i > j ? 1 : S[i][j]);
  for (let l = 1; l < n; l++) {
    for (let i = 0; i + l < n; i++) {
      const j = i + l;
      const si = l > ansa && lega(i, j);
      let m = v(i + 1, j);
      let come = [tr`la base ${i + 1} rimane libera`];
      if (v(i, j - 1) > m) {
        m = v(i, j - 1);
        come = [tr`la base ${j + 1} rimane libera`];
      }
      if (si && v(i + 1, j - 1) + 1 > m) {
        m = v(i + 1, j - 1) + 1;
        come = [tr`le basi ${i + 1} e ${j + 1} si legano`];
      }
      for (let k = i + 1; k < j - 1; k++) {
        if (v(i, k) + v(k + 1, j) > m) {
          m = v(i, k) + v(k + 1, j);
          come = [tr`il tratto si suddivide dopo la base ${k + 1}`];
        }
      }
      N[i][j] = m;
      let s = q(i + 1, j);
      for (let k = i + ansa + 1; k <= j; k++) if (lega(i, k)) s += q(i + 1, k - 1) * q(k + 1, j);
      S[i][j] = s;
      fila.push([i, j, m, come[0]]);
    }
  }
  const cp = [];
  const pila = [[0, n - 1]];
  while (pila.length) {
    const [i, j] = pila.pop();
    if (j - i <= ansa || !v(i, j)) continue;
    if (lega(i, j) && v(i + 1, j - 1) + 1 === v(i, j)) {
      cp.push([i, j]);
      pila.push([i + 1, j - 1]);
    } else if (v(i + 1, j) === v(i, j)) pila.push([i + 1, j]);
    else if (v(i, j - 1) === v(i, j)) pila.push([i, j - 1]);
    else {
      for (let k = i + 1; k < j; k++) {
        if (v(i, k) + v(k + 1, j) === v(i, j)) {
          pila.push([i, k], [k + 1, j]);
          break;
        }
      }
    }
  }
  return {N, fila, coppie: cp, forme: n ? S[0][n - 1] : 1};
}
export function esperimento() {
  const RNA = {A: 'U', U: 'A', G: 'C', C: 'G'};
  const saluto = una({sezioni: blocco('surya-a').sezioni}).map(e => e.a.k);
  const riquadro = h('div', {class: 'grid-host'});
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const conto = h('p', {class: 'note'});
  let t;
  let voci;
  let modo = 'rna';
  let celle;
  let archi;
  let fatte = 0;
  let ferma = null;
  const testo = h('input', {
    type: 'text',
    value: 'GGCAAAGCCUUCG',
    maxlength: 22,
    spellcheck: false,
    autocapitalize: 'characters',
    'aria-label': tr`Sequenza di RNA`,
    oninput: () => {
      testo.value = testo.value
        .toUpperCase()
        .replace(/T/g, 'U')
        .replace(/[^ACGU]/g, '');
      if (testo.value.length > 4) prepara();
    },
  });
  const campo = h('label', {class: 'slide text'}, h('span', {}, tr`Basi`), testo);
  const scelta = h('div', {class: 'chips', role: 'group', 'aria-label': tr`Catena`});
  const avanti = cursore(tr`Caselle riempite`, {
    min: 0,
    max: 10,
    v: 0,
    mostra: x => String(x),
    cambia: x => {
      ferma?.();
      riempi(x);
    },
  });
  const riempi = x => {
    fatte = x;
    const max = Math.max(1, t.N[0].at(-1));
    t.fila.forEach(([, , v], i) => {
      const [r, s] = celle[i];
      const ora = i === x - 1;
      r.setAttribute('fill-opacity', i < x ? 0.1 + (0.65 * v) / max : 0);
      r.setAttribute('stroke', ora ? 'var(--bright)' : 'var(--line-2)');
      r.setAttribute('stroke-width', ora ? 0.9 : 0.25);
      s.textContent = i < x ? v : '';
    });
    archi.setAttribute('visibility', x === t.fila.length ? 'visible' : 'hidden');
    avanti.metti(x);
    if (!x) {
      nota.textContent = tr`Ogni casella corrisponde a un tratto della catena, del quale la riga indica l’inizio e la colonna la fine.`;
    } else {
      const [i, j, v, come] = t.fila[x - 1];
      nota.textContent =
        x === t.fila.length
          ? tr`Tabella completa: ${v} ${v === 1 ? tr`coppia` : tr`coppie`} al massimo. Gli archi rappresentano una delle forme che le contengono.`
          : tr`Tratto da ${i + 1} a ${j + 1}: ${v} ${v === 1 ? tr`coppia` : tr`coppie`}, perché ${come}.`;
    }
  };
  const prepara = () => {
    ferma?.();
    voci = modo === 'rna' ? [...testo.value] : saluto;
    campo.hidden = modo !== 'rna';
    const n = voci.length;
    const P = 10;
    const su = 34;
    t = tabella(n, modo === 'rna' ? (i, j) => RNA[voci[i]] === voci[j] : (i, j) => voci[i] === voci[j]);
    const svg = el('svg', {
      viewBox: `0 0 ${n * P + 16} ${n * P + su + 6}`,
      role: 'img',
      'aria-label': tr`Tabella di ${n} per ${n} caselle`,
    });
    const X = j => 12 + j * P;
    const Y = i => su + i * P;
    archi = el(
      'g',
      {fill: 'none', stroke: 'var(--campo)', 'stroke-width': 0.9},
      ...t.coppie.map(([i, j]) => {
        const r = Math.min(24, (j - i) * 2.6);
        return el('path', {
          d: `M${X(i) + P / 2} ${su - 9}C${X(i) + P / 2} ${su - 9 - r * 1.3} ${X(j) + P / 2} ${su - 9 - r * 1.3} ${X(j) + P / 2} ${su - 9}`,
        });
      }),
    );
    svg.append(archi);
    const segno = (k, x, y) => {
      if (modo === 'rna') return scritta(x, y - 1.6, k, {'font-size': 5.4, fill: 'var(--bright)'});
      const G = GLIFI.g[k];
      const z = 8 / GLIFI.h;
      return el('g', {transform: `translate(${x} ${y}) scale(${z})`, fill: 'var(--gold)'}, el('path', {d: G.a}));
    };
    voci.forEach((k, i) =>
      svg.append(
        segno(k, X(i) + P / 2, su - 0.6),
        segno(k, 6, Y(i) + P - 1),
        el('rect', {x: X(i), y: Y(i), width: P, height: P, fill: 'var(--line-2)', 'fill-opacity': 0.25}),
        scritta(X(i) + P / 2, Y(i) + P / 2 + 1.4, i + 1, {'font-size': 3.6, fill: 'var(--muted)'}),
      ),
    );
    celle = t.fila.map(([i, j]) => {
      const r = el('rect', {
        x: X(j),
        y: Y(i),
        width: P,
        height: P,
        fill: 'var(--campo)',
        'fill-opacity': 0,
        stroke: 'var(--line-2)',
        'stroke-width': 0.25,
      });
      const s = scritta(X(j) + P / 2, Y(i) + P / 2 + 1.6, '', {'font-size': 4.6, fill: 'var(--bright)'});
      svg.append(r, s);
      return [r, s];
    });
    riquadro.replaceChildren(svg);
    const i = avanti.host.querySelector('input');
    i.max = t.fila.length;
    conto.textContent = tr`Le forme ammesse per questa catena sono ${inCifre(t.forme)}; le caselle da calcolare ${inCifre(t.fila.length)}. All’aumentare della lunghezza le prime crescono in modo esponenziale, le seconde come il quadrato.`;
    scelta.replaceChildren(
      ...[
        ['rna', 'RNA'],
        ['saluto', 'Sūrya Namaskāra A'],
      ].map(([k, z]) =>
        h(
          'button',
          {
            type: 'button',
            'aria-pressed': k === modo,
            onclick: () => {
              modo = k;
              prepara();
            },
          },
          z,
        ),
      ),
    );
    riempi(0);
  };
  prepara();
  return pannello(
    riquadro,
    [
      scelta,
      campo,
      avanti.host,
      tasto(
        tr`Riempi`,
        () => {
          ferma?.();
          if (quieto()) return riempi(t.fila.length);
          let x = fatte >= t.fila.length ? 0 : fatte;
          let a = 0;
          ferma = anima(riquadro, d => {
            a += d;
            if (a > 0.09) {
              a = 0;
              riempi(++x);
            }
            return x < t.fila.length;
          });
        },
        true,
      ),
      tasto(tr`Un passo`, () => {
        ferma?.();
        riempi(Math.min(t.fila.length, fatte + 1));
      }),
    ],
    [nota, conto],
  );
}
