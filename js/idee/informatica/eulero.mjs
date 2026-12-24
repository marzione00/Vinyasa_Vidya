// Ogni passaggio, una volta sola.
import {h, el, quieto} from '../../interfaccia/dom.mjs';
import {glifo} from '../../interfaccia/figure.mjs';
import {asana} from '../../nucleo/repertorio.mjs';
import {voce} from '../../nucleo/sequenza.mjs';
import {cursore, tasto, anima, figurina} from '../strumenti.mjs';

export const testo = [
  'La città di Königsberg era attraversata da un fiume che vi formava due isole, e sette ponti le univano fra loro e alle rive. Gli abitanti si domandavano se una passeggiata potesse attraversare ogni ponte una e una sola volta. Eulero ne diede la soluzione nel 1736 e con essa inaugurò la teoria dei grafi, cioè delle figure fatte di punti e di linee che li congiungono.',
  'Lo stesso problema si presenta quando si vogliono esercitare i passaggi fra le posizioni, oltre alle posizioni. Con tre āsana i passaggi da una all’altra sono sei, perché andare da Tāḍāsana a Uttānāsana e fare il contrario sono movimenti diversi. Con k āsana sono k(k − 1). Si cerca una sequenza che li contenga tutti senza ripeterne nessuno.',
  {esperimento: true},
  {titolo: 'Quando è impossibile'},
  'Si disegni un punto per ogni zona della città e una linea per ogni ponte. Durante la passeggiata, ogni volta che si entra in una zona per un ponte se ne esce per un altro. I ponti di una zona si consumano quindi a coppie, e devono essere in numero pari, con la sola possibile eccezione della zona di partenza e di quella di arrivo.',
  {
    conclusione:
      'A Königsberg un’isola aveva cinque ponti e le altre tre zone ne avevano tre ciascuna. Le zone con un numero dispari di ponti erano quattro, e se ne possono ammettere al massimo due. La passeggiata non esiste. Eulero lo stabilì senza provare alcun percorso.',
  },
  {titolo: 'Quando è possibile'},
  'Nel caso delle āsana le linee hanno un verso, e la condizione è che in ogni punto ne entrino tante quante ne escono. Qui è soddisfatta, perché ogni posizione si raggiunge da tutte le altre e si lascia verso tutte le altre. Che la condizione basti lo dimostrò Carl Hierholzer, in un lavoro uscito nel 1873 dopo la sua morte, indicando come costruire il giro.',
  'Si parta da un punto e si seguano frecce ancora libere finché è possibile. Entrando in un punto diverso da quello di partenza si trova sempre una freccia per uscirne, dato che entrate e uscite sono in pari e una entrata è appena stata usata in più. Ci si può fermare soltanto tornando alla partenza. Si ottiene così un giro chiuso, che forse lascia fuori alcune frecce.',
  {
    conclusione:
      'Se ne restano, qualcuna parte da un punto già toccato dal giro, perché il disegno è in un pezzo solo. Da quel punto si traccia un secondo giro con le frecce avanzate, dove entrate e uscite sono ancora in pari, e lo si inserisce nel primo. A ogni inserimento le frecce libere diminuiscono. Quando sono finite, il giro le percorre tutte.',
  },
  {
    codice: [
      'pila ← [partenza];  giro ← []',
      'finché pila non è vuota:',
      '    p ← cima della pila',
      '    se da p esce una freccia libera verso q:',
      '        segna la freccia;  metti q sulla pila',
      '    altrimenti:',
      '        togli p dalla pila e scrivilo in giro',
      'risposta: giro, letto al contrario',
    ].join('\n'),
  },
  {titolo: 'Una domanda che si somiglia soltanto'},
  'Se si chiede di passare una volta sola per ogni punto, anziché per ogni linea, il problema sembra lo stesso. Eppure per le linee la condizione si controlla in un istante, e per i punti nessuno conosce un metodo che resti rapido su disegni grandi. Con la richiesta aggiuntiva che il percorso sia il più breve si arriva al [[commesso|commesso viaggiatore]].',
];

export const nesso = [
  'Ogni sequenza che termina dove era cominciata è un giro di questo tipo sui propri passaggi. Il saluto alla luna parte e arriva in piedi, e in ciascuna delle sue posizioni si entra tante volte quante se ne esce. Lo si può verificare sul grafo della sua lettura.',
];

export const fonti = [
  ['Voce «Eulerian path», Wikipedia', 'https://en.wikipedia.org/wiki/Eulerian_path'],
  ['D. Eppstein, Graph Algorithms, lezione 4b: Euler tours', 'https://www.ics.uci.edu/~eppstein/163/lecture4b.pdf'],
  ['S. Wild, Space-Efficient Hierholzer, 2025', 'https://arxiv.org/html/2508.05251v2'],
];

/* ---------- every passage once ---------- */
// Hierholzer on the complete directed graph of k points: a closed walk through every ordered pair.
export function giro(k) {
  const usata = new Set();
  const pila = [0];
  const out = [];
  while (pila.length) {
    const p = pila.at(-1);
    let q = -1;
    for (let j = 1; j < k && q < 0; j++) {
      const c = (p + j) % k;
      if (!usata.has(p * k + c)) q = c;
    }
    if (q < 0) out.push(pila.pop());
    else {
      usata.add(p * k + q);
      pila.push(q);
    }
  }
  return out.reverse();
}
export function esperimento({apri}) {
  const TUTTE = ['tadasana', 'uttanasana', 'adho-mukha-svanasana', 'virabhadrasana-ii', 'trikonasana', 'utkatasana'];
  const scelte = new Set(TUTTE.slice(0, 3));
  const svg = el('svg', {
    viewBox: '-74 -66 148 132',
    role: 'img',
    'aria-label': 'Grafo dei passaggi fra le posizioni scelte',
  });
  const fila = h('ol', {class: 'kahn'});
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const chips = h('div', {class: 'chips', role: 'group', 'aria-label': 'Posizioni'});
  const id = `fe${Math.random().toString(36).slice(2, 7)}`;
  let seq = [];
  let frecce = [];
  let ferma = null;
  const accendi = x => {
    const k = scelte.size;
    const tot = k * (k - 1);
    frecce.forEach((f, i) => {
      f.setAttribute('opacity', i < x ? 1 : 0.2);
      f.setAttribute('stroke-width', i === x - 1 ? 2.2 : 1);
    });
    [...fila.children].forEach((li, i) => {
      li.className = i <= x ? 'done' : 'wait';
    });
    nota.textContent = x
      ? `Passaggio ${x} di ${tot}: da ${asana(seq[x - 1]).n} a ${asana(seq[x]).n}.${x === tot ? ' Il giro è chiuso: ogni coppia ordinata è comparsa una volta.' : ''}`
      : `${k} posizioni, ${tot} passaggi da una all’altra. Il giro li contiene tutti, una volta ciascuno.`;
  };
  const passi = cursore('Passaggi percorsi', {
    min: 0,
    max: 6,
    v: 0,
    mostra: String,
    cambia: x => {
      ferma?.();
      accendi(x);
    },
  });
  const prepara = () => {
    ferma?.();
    const v = TUTTE.filter(q => scelte.has(q));
    const k = v.length;
    const g = giro(k);
    const pos = v.map((_, i) => {
      const a = (2 * Math.PI * i) / k - Math.PI / 2;
      return [48 * Math.cos(a), 48 * Math.sin(a)];
    });
    seq = g.map(i => v[i]);
    frecce = g.slice(1).map((b, i) => {
      const [x0, y0] = pos[g[i]];
      const [x1, y1] = pos[b];
      const cx = (x0 + x1) / 2 - (y1 - y0) * 0.16;
      const cy = (y0 + y1) / 2 + (x1 - x0) * 0.16;
      const e = (x, y) => {
        const q = Math.hypot(cx - x, cy - y);
        return `${(x + ((cx - x) / q) * 14).toFixed(1)} ${(y + ((cy - y) / q) * 14).toFixed(1)}`;
      };
      return el('path', {
        d: `M${e(x0, y0)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${e(x1, y1)}`,
        fill: 'none',
        stroke: 'var(--campo)',
        'stroke-width': 1,
        'marker-end': `url(#${id})`,
      });
    });
    svg.replaceChildren(
      el(
        'defs',
        {},
        el(
          'marker',
          {id, viewBox: '0 0 6 6', refX: 5, refY: 3, markerWidth: 4, markerHeight: 4, orient: 'auto-start-reverse'},
          el('path', {d: 'M0 0L6 3L0 6Z', fill: 'var(--campo)'}),
        ),
      ),
      ...frecce,
      ...v.flatMap((q, i) => [
        el('circle', {
          cx: pos[i][0],
          cy: pos[i][1],
          r: 12.5,
          fill: 'var(--deep)',
          stroke: 'var(--edge)',
          'stroke-width': 0.6,
        }),
        figurina(q, pos[i][0], pos[i][1], 20),
      ]),
    );
    fila.replaceChildren(
      ...seq.map((q, i) =>
        h(
          'li',
          {},
          glifo(q, true),
          h('span', {class: 'who'}, asana(q).n),
          h('span', {class: 'how'}, i ? `${i}º` : 'partenza'),
        ),
      ),
    );
    chips.replaceChildren(
      ...TUTTE.map(q =>
        h(
          'button',
          {
            type: 'button',
            'aria-pressed': scelte.has(q),
            onclick: () => {
              if (scelte.has(q)) {
                if (scelte.size > 2) scelte.delete(q);
              } else if (scelte.size < 5) scelte.add(q);
              prepara();
            },
          },
          asana(q).n,
        ),
      ),
    );
    passi.host.querySelector('input').max = k * (k - 1);
    passi.metti(0);
    accendi(0);
  };
  const percorri = () => {
    ferma?.();
    const tot = scelte.size * (scelte.size - 1);
    if (quieto()) {
      passi.metti(tot);
      return accendi(tot);
    }
    let x = 0;
    let a = 1;
    ferma = anima(svg, d => {
      a += d;
      if (a > 0.4) {
        a = 0;
        x++;
        passi.metti(x);
        accendi(x);
      }
      return x < tot;
    });
  };
  prepara();
  return h(
    'div',
    {},
    h('div', {class: 'controls'}, chips),
    h('div', {class: 'stagebox'}, svg),
    h(
      'div',
      {class: 'controls'},
      passi.host,
      tasto('Percorri', percorri, true),
      tasto('Apri nel compositore', () => {
        apri({titolo: 'Tutti i passaggi', sezioni: [{t: 'Giro', n: 1, x: '', a: seq.map(voce)}]});
        location.hash = '#componi';
      }),
    ),
    nota,
    h('div', {class: 'stagebox flat'}, fila),
    h('p', {class: 'note'}, 'Da due a cinque posizioni. L’ultima casella ripete la prima, perché il giro si chiude.'),
  );
}
