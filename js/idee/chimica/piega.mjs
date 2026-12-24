// Ripiegare una catena senza provare tutto.
import {h, el, quieto} from '../../interfaccia/dom.mjs';
import {GLIFI} from '../../nucleo/repertorio.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {blocco} from '../../contenuti/blocchi.mjs';
import {una} from '../../letture/calcolo.mjs';
import {cursore, tasto, scritta, anima, pannello} from '../strumenti.mjs';

export const testo = [
  'Una molecola di RNA è un filamento lungo e sottile, e quasi mai resta disteso. Alcune delle sue basi si attraggono a due a due, A con U e G con C, e legandosi ripiegano il filamento su sé stesso. Dalla forma che ne risulta dipende il compito della molecola. Leggere la successione delle basi è facile, vedere la forma è difficile, e perciò interessa poterla calcolare.',
  'Una prima idea consiste nel cercare la forma con il maggior numero di coppie. Elencarle tutte è fuori discussione. Per una catena di 76 basi, la lunghezza di un piccolo RNA di trasporto, se ogni base potesse legarsi con ogni altra le forme sarebbero dell’ordine di un milione di miliardi di miliardi. Nel 1978 Ruth Nussinov, con Pieczenik, Griggs e Kleitman, mostrò che bastano poche centinaia di migliaia di operazioni.',
  {titolo: 'Problemi piccoli dentro problemi grandi'},
  'Si chiami N(i, j) il massimo numero di coppie che si possono formare nel tratto che va dalla base i alla base j. L’obiettivo è N per la catena intera. L’osservazione su cui tutto si regge è che le coppie sono annidate: disegnate come archi sopra il filamento, non si incrociano mai.',
  'Si guardi la forma migliore di un tratto e in essa le due basi estreme. La prima può essere libera, e allora le coppie stanno tutte nel tratto più corto da i + 1 a j. Può essere libera l’ultima, e il tratto è quello da i a j − 1. Le due estreme possono essere legate fra loro, e si ha una coppia più il meglio di ciò che racchiudono. Se infine sono legate entrambe, ma con altre basi, i due archi non possono incrociarsi e il tratto si divide in un punto k in due parti che non hanno rapporti.',
  {
    conclusione:
      'I casi possibili sono questi quattro. Il valore N(i, j) è il più grande dei quattro risultati, e ciascuno riguarda tratti più corti di quello di partenza. Se i tratti corti sono già stati risolti, quello lungo si risolve confrontando pochi numeri.',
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
  {titolo: 'Che cosa si risparmia'},
  'La tabella contiene una casella per ogni tratto, e i tratti sono circa la metà del quadrato della lunghezza. Per riempire una casella si esaminano al più tante divisioni quante sono le basi. Il lavoro cresce quindi come il cubo della lunghezza: raddoppiando la catena si moltiplica per otto, mentre il numero delle forme si moltiplicherebbe per miliardi. Questo modo di procedere, che risolve una volta sola ogni problema parziale e ne conserva la risposta, si chiama programmazione dinamica. Se ne servono anche il calcolo dei [[metri|metri sanscriti]] e quello dell’[[commesso|ordine più corto]].',
  'I programmi usati oggi in biologia conservano lo schema e ne cambiano la misura. Al posto del numero di coppie rendono minima l’energia, con valori ricavati in laboratorio per ogni tipo di legame e di ansa. Una regola però è già qui: fra due basi legate devono restarne almeno tre libere, perché il filamento ha bisogno di spazio per curvarsi.',
];

export const nesso = [
  'Il sito applica lo stesso algoritmo alle sequenze, facendo corrispondere due āsana uguali quando fra loro ce ne sono almeno tre. In Sūrya Namaskāra A trova quattro coppie annidate attorno a tre posizioni libere, la figura che i biologi chiamano forcina.',
];

export const fonti = [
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
];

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
      let come = [`${i + 1} resta libera`];
      if (v(i, j - 1) > m) {
        m = v(i, j - 1);
        come = [`${j + 1} resta libera`];
      }
      if (si && v(i + 1, j - 1) + 1 > m) {
        m = v(i + 1, j - 1) + 1;
        come = [`${i + 1} e ${j + 1} si legano`];
      }
      for (let k = i + 1; k < j - 1; k++) {
        if (v(i, k) + v(k + 1, j) > m) {
          m = v(i, k) + v(k + 1, j);
          come = [`il tratto si divide dopo ${k + 1}`];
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
    'aria-label': 'Sequenza di RNA',
    oninput: () => {
      testo.value = testo.value
        .toUpperCase()
        .replace(/T/g, 'U')
        .replace(/[^ACGU]/g, '');
      if (testo.value.length > 4) prepara();
    },
  });
  const campo = h('label', {class: 'slide text'}, h('span', {}, 'Basi'), testo);
  const scelta = h('div', {class: 'chips', role: 'group', 'aria-label': 'Catena'});
  const avanti = cursore('Caselle riempite', {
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
      nota.textContent =
        'Ogni casella riguarda un tratto della catena: la riga dice dove comincia, la colonna dove finisce.';
    } else {
      const [i, j, v, come] = t.fila[x - 1];
      nota.textContent =
        x === t.fila.length
          ? `Tabella completa: ${v} ${v === 1 ? 'coppia' : 'coppie'} al massimo. Gli archi mostrano una delle forme che le contengono.`
          : `Tratto da ${i + 1} a ${j + 1}: ${v} ${v === 1 ? 'coppia' : 'coppie'}, perché ${come}.`;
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
      'aria-label': `Tabella di ${n} per ${n} caselle`,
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
    conto.textContent = `Le forme ammesse per questa catena sono ${inCifre(t.forme)}; le caselle da calcolare ${inCifre(t.fila.length)}. Allungando la catena le prime crescono in modo esponenziale, le seconde come il quadrato della lunghezza.`;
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
        'Riempi',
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
      tasto('Un passo', () => {
        ferma?.();
        riempi(Math.min(t.fila.length, fatte + 1));
      }),
    ],
    [nota, conto],
  );
}
