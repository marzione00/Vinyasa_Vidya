// Message: the sequence as a string and its automaton.
import {h, el} from '../../interfaccia/dom.mjs';
import {figura} from '../../interfaccia/figure.mjs';
import {GLIFI, asana} from '../../nucleo/repertorio.mjs';
import {inBit, arrotonda} from '../../nucleo/testo.mjs';
import {TONO} from './comune.mjs';
import * as L from '../calcolo.mjs';
import {tr} from '../../nucleo/lingua.mjs';

export function automa(q, {lato = 420} = {}) {
  const d = L.distesa(q).map(a => a.k);
  const nodi = [...new Set(d)];
  const N = nodi.length;
  const archi = L.passaggi(d);
  const max = Math.max(1, ...archi.map(a => a[2]));
  const R = 78;
  const svg = el('svg', {viewBox: '-100 -100 200 200', width: lato, height: lato});
  const pos = new Map(
    nodi.map((k, i) => {
      const a = (2 * Math.PI * i) / N - Math.PI / 2;
      return [k, [R * Math.cos(a), R * Math.sin(a)]];
    }),
  );
  const g = N <= 12 ? 25 : N <= 20 ? 19 : N <= 34 ? 13 : 8;
  const id = `fr${Math.random().toString(36).slice(2, 7)}`;
  svg.append(
    el(
      'defs',
      {},
      el(
        'marker',
        {id, viewBox: '0 0 6 6', refX: 5, refY: 3, markerWidth: 3.4, markerHeight: 3.4, orient: 'auto-start-reverse'},
        el('path', {d: 'M0 0L6 3L0 6Z', fill: TONO.informatica}),
      ),
    ),
  );
  const linee = archi.map(([a, b, n]) => {
    const [x0, y0] = pos.get(a);
    const [x1, y1] = pos.get(b);
    const l = Math.hypot(x1 - x0, y1 - y0) || 1;
    const r = g * 0.62;
    const u = (x1 - x0) / l;
    const w = (y1 - y0) / l;
    const cx = ((x0 + x1) / 2) * 0.62 - w * l * 0.1;
    const cy = ((y0 + y1) / 2) * 0.62 + u * l * 0.1;
    if (a === b) return el('path', {d: '', fill: 'none'});
    const p = (x, y) => {
      const k = Math.hypot(cx - x, cy - y) || 1;
      return [x + ((cx - x) / k) * r, y + ((cy - y) / k) * r];
    };
    const [ax, ay] = p(x0, y0);
    const [bx, by] = p(x1, y1);
    return el('path', {
      d: `M${ax.toFixed(1)} ${ay.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`,
      fill: 'none',
      stroke: TONO.informatica,
      'stroke-width': 0.35 + (1.5 * n) / max,
      'stroke-opacity': 0.3 + (0.5 * n) / max,
      'marker-end': `url(#${id})`,
    });
  });
  const cerchi = new Map(
    nodi.map(k => {
      const [x, y] = pos.get(k);
      return [
        k,
        el('circle', {cx: x, cy: y, r: g * 0.56, fill: 'var(--deep)', stroke: 'var(--edge)', 'stroke-width': 0.5}),
      ];
    }),
  );
  svg.append(...linee, ...cerchi.values());
  nodi.forEach(k => {
    const [x, y] = pos.get(k);
    const e = figura(k, x, y + Math.min(g * 0.42, (GLIFI.g[k].h * g * 0.8) / GLIFI.h / 2), g * 0.8);
    e.append(el('title', {}, asana(k).n));
    svg.append(e);
  });
  const H = L.entropia(d);
  const Hm = Math.log2(N);
  const frasi = d.length <= 200 ? L.frasi(d) : null;
  const m = L.motivo(d);
  const v = L.una(q).map(e => e.a.k);
  return {
    host: h(
      'div',
      {class: 'graph', role: 'img', 'aria-label': tr`Automa con ${N} stati e ${archi.length} passaggi`},
      svg,
    ),
    illumina(n) {
      cerchi.forEach((c, k) => {
        c.setAttribute('stroke', k === v[n] ? TONO.informatica : 'var(--edge)');
        c.setAttribute('stroke-width', k === v[n] ? 2 : 0.5);
      });
    },
    dati: [
      [tr`Alfabeto`, tr`${N} simboli`, tr`${d.length} passi eseguiti, ${archi.length} passaggi diversi`],
      [tr`Entropia`, inBit(H, 2), tr`per posizione; il massimo, con questo alfabeto, è ${arrotonda(Hm, 2)}`],
      ...(frasi
        ? [
            [
              tr`Frasi nuove`,
              String(frasi),
              tr`di Lempel e Ziv, su ${d.length} passi: ${frasi / d.length < 0.4 ? tr`ripetitività elevata` : frasi / d.length < 0.8 ? tr`ripetitività moderata` : tr`ripetitività minima`}`,
            ],
          ]
        : []),
      [
        tr`Motivo`,
        m ? tr`${m.chiavi.length} āsana, ${m.dove.length} volte` : 'nessuno',
        m
          ? tr`il passaggio la cui ripetizione consente il maggiore risparmio`
          : tr`nessun passaggio di due o più āsana ricorre più volte`,
      ],
    ],
  };
}
