// Ogni passaggio, una volta sola.
import {h, el, quieto} from '../../interfaccia/dom.mjs';
import {glifo} from '../../interfaccia/figure.mjs';
import {asana} from '../../nucleo/repertorio.mjs';
import {voce} from '../../nucleo/sequenza.mjs';
import {cursore, tasto, anima, figurina} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'La città di Königsberg era attraversata da un fiume che vi formava due isole, collegate fra loro e alle rive da sette ponti. Gli abitanti si domandavano se fosse possibile una passeggiata che attraversasse ogni ponte una e una sola volta. Eulero ne diede la soluzione nel 1736, inaugurando la teoria dei grafi, ossia delle figure costituite da punti e da linee che li congiungono.',
  'Il medesimo problema si presenta quando si intende esercitare, oltre alle posizioni, anche i passaggi dall’una all’altra. Con tre āsana i passaggi sono sei, dal momento che procedere da Tāḍāsana a Uttānāsana e compiere il percorso inverso costituiscono movimenti diversi; con k āsana sono k(k − 1). Si ricerca una sequenza che li comprenda tutti senza ripeterne alcuno.',
  {esperimento: true},
  {titolo: 'La condizione necessaria'},
  'Si rappresenti ogni zona della città con un punto e ogni ponte con una linea. Nel corso della passeggiata, ogni volta che si entra in una zona attraverso un ponte se ne esce attraverso un altro. I ponti di ciascuna zona vengono quindi utilizzati a coppie e devono essere in numero pari, con la sola possibile eccezione della zona di partenza e di quella di arrivo.',
  {
    conclusione:
      'A Königsberg un’isola aveva cinque ponti e ciascuna delle altre tre zone ne aveva tre. Le zone con un numero dispari di ponti erano dunque quattro, mentre se ne possono ammettere al massimo due: la passeggiata è impossibile. Eulero pervenne alla conclusione senza esaminare alcun percorso.',
  },
  {titolo: 'La condizione sufficiente'},
  'Nel caso delle āsana le linee sono orientate, e la condizione richiede che in ogni punto il numero delle entrate uguagli quello delle uscite. Essa è soddisfatta, in quanto ogni posizione può essere raggiunta da tutte le altre e può precederle tutte. Che la condizione sia anche sufficiente fu dimostrato da Carl Hierholzer, in un lavoro pubblicato postumo nel 1873, mediante un procedimento per costruire il giro.',
  'A partire da un punto qualsiasi si seguano linee non ancora percorse finché è possibile. Quando si entra in un punto diverso da quello iniziale esiste sempre una linea libera per uscirne, poiché entrate e uscite sono in ugual numero e la più recente entrata non è stata ancora compensata. Il cammino può dunque arrestarsi soltanto nel punto iniziale. Si ottiene così un giro chiuso, che può non comprendere tutte le linee.',
  {
    conclusione:
      'Se rimangono linee non percorse, almeno una di esse ha origine in un punto già appartenente al giro, poiché il grafo è connesso. Da quel punto si costruisce un secondo giro con le linee rimaste, per le quali entrate e uscite sono ancora in ugual numero, e lo si inserisce nel primo. A ogni inserimento le linee libere diminuiscono; quando sono esaurite, il giro le comprende tutte.',
  },
  {
    codice: [
      'pila ← [partenza];  giro ← []',
      'finché pila non è vuota:',
      '    p ← cima della pila',
      '    se da p esce una linea libera verso q:',
      '        segna la linea;  aggiungi q alla pila',
      '    altrimenti:',
      '        togli p dalla pila e scrivilo in giro',
      'risposta: giro, letto in senso inverso',
    ].join('\n'),
  },
  {titolo: 'Un problema solo in apparenza simile'},
  'Se si richiede di attraversare una sola volta ogni punto, anziché ogni linea, il problema sembra equivalente. Per le linee, tuttavia, la condizione si verifica immediatamente, mentre per i punti non è noto alcun metodo che rimanga rapido su grafi di grandi dimensioni. Con l’ulteriore richiesta che il percorso sia il più breve si perviene al problema del [[commesso|commesso viaggiatore]].',
]);

export const nesso = traduci([
  'Ogni sequenza che termini nella posizione iniziale costituisce un giro di questo tipo sui propri passaggi. Il saluto alla luna comincia e termina nella stazione eretta, e in ciascuna delle sue posizioni le entrate sono tante quante le uscite, come si può verificare sul grafo della relativa lettura.',
]);

export const fonti = traduci([
  ['Voce «Eulerian path», Wikipedia', 'https://en.wikipedia.org/wiki/Eulerian_path'],
  ['D. Eppstein, Graph Algorithms, lezione 4b: Euler tours', 'https://www.ics.uci.edu/~eppstein/163/lecture4b.pdf'],
  ['S. Wild, Space-Efficient Hierholzer, 2025', 'https://arxiv.org/html/2508.05251v2'],
]);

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
    'aria-label': tr`Grafo dei passaggi fra le posizioni scelte`,
  });
  const fila = h('ol', {class: 'kahn'});
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const chips = h('div', {class: 'chips', role: 'group', 'aria-label': tr`Posizioni`});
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
      ? tr`Passaggio ${x} di ${tot}: da ${asana(seq[x - 1]).n} a ${asana(seq[x]).n}.${x === tot ? tr` Il giro è chiuso: ogni coppia ordinata è comparsa una volta.` : ''}`
      : tr`${k} posizioni, ${tot} passaggi dall’una all’altra. Il giro li comprende tutti, una volta ciascuno.`;
  };
  const passi = cursore(tr`Passaggi percorsi`, {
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
          h('span', {class: 'how'}, i ? tr`${i}º` : tr`partenza`),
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
      tasto(tr`Percorri`, percorri, true),
      tasto(tr`Apri nel compositore`, () => {
        apri({titolo: tr`Tutti i passaggi`, sezioni: [{t: tr`Giro`, n: 1, x: '', a: seq.map(voce)}]});
        location.hash = '#componi';
      }),
    ),
    nota,
    h('div', {class: 'stagebox flat'}, fila),
    h('p', {class: 'note'}, tr`Da due a cinque posizioni. L’ultima casella ripete la prima, poiché il giro è chiuso.`),
  );
}
