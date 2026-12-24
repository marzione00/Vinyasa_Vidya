// Proof: premises above, conclusion below, as in natural deduction.
import {el} from '../../interfaccia/dom.mjs';
import {figura} from '../../interfaccia/figure.mjs';
import {asana} from '../../nucleo/repertorio.mjs';
import {arrotonda} from '../../nucleo/testo.mjs';
import {TONO, testo, parole, scena} from './comune.mjs';
import * as L from '../calcolo.mjs';
import {tr} from '../../nucleo/lingua.mjs';

export function prova(q, {scala = 3.6, essenziale = false} = {}) {
  const p = L.prova(q);
  const n = p.righe.length;
  const si = i => !essenziale || p.tesi < 0 || p.minima.has(i);
  const posto = new Map(
    p.righe
      .map((_, i) => i)
      .filter(si)
      .map((i, j) => [i, j]),
  );
  const P = n > 45 && !essenziale ? 23 : 26;
  const A = 18;
  const W = posto.size * P + 4;
  const X = i => 2 + P * (posto.get(i) + 0.5);
  const C = TONO.matematica;
  const corsie = [];
  // Each column holds one figure, so a line that runs down its own column and across between two levels meets no figure.
  // Lines towards different conclusions of the same level run on different lanes.
  const corsia = p.righe.map((r, i) => {
    if (!r.liv || !si(i)) return 0;
    const a = Math.min(...r.da) - 0.4;
    const b = i + 0.4;
    const v = (corsie[r.liv] ??= []);
    let k = v.findIndex(o => o.every(([x, y]) => b < x || a > y));
    if (k < 0) k = v.push([]) - 1;
    v[k].push([a, b]);
    return k;
  });
  const terra = [A + 4];
  for (let l = 1; l <= p.alto; l++) terra[l] = terra[l - 1] + 11 + 4 + (corsie[l]?.length ?? 0) * 2 + 2 + A;
  const Y = i => terra[p.righe[i].liv];
  const alto = terra[p.alto] + 13;
  const {svg, host, centra} = scena(
    W,
    alto,
    scala,
    p.tesi < 0
      ? tr`${n} posizioni assunte, nessuna derivata`
      : tr`Derivazione di ${asana(p.righe[p.tesi].k).n} in ${p.alto} passaggi`,
  );
  const luce = el('rect', {class: 'here', y: 1, height: alto - 2, width: P, x: -99});
  svg.append(luce);
  const archi = p.righe.flatMap((r, i) =>
    (si(i) ? r.da : []).map(j => {
      const x0 = X(j);
      const y0 = Y(j) + 11.4;
      const x1 = X(i);
      const y1 = Y(i) - A - 1.6;
      const y = y1 - 2 - corsia[i] * 2;
      const forte = p.minima.has(i);
      return {
        i,
        forte,
        e: el('path', {
          d: `M${x0} ${y0}V${y - 1}Q${x0} ${y} ${x0 + 1} ${y}H${x1 - 1}Q${x1} ${y} ${x1} ${y + 1}V${y1}`,
          fill: 'none',
          stroke: C,
          'stroke-width': forte ? 0.75 : 0.35,
          'stroke-opacity': forte ? 0.95 : 0.55,
        }),
      };
    }),
  );
  svg.append(...archi.filter(a => !a.forte).map(a => a.e), ...archi.filter(a => a.forte).map(a => a.e));
  p.righe.forEach((r, i) => {
    if (!si(i)) return;
    const x = X(i);
    const y = Y(i);
    const t = parole(asana(r.k).n, 15).slice(0, 2);
    if (r.liv) {
      svg.append(
        el('line', {
          x1: x - P * 0.36,
          x2: x + P * 0.36,
          y1: y - A - 1.6,
          y2: y - A - 1.6,
          stroke: C,
          'stroke-width': 0.4,
        }),
      );
    }
    svg.append(
      figura(r.k, x, y, A, i === p.tesi ? C : p.minima.has(i) || p.tesi < 0 ? 'var(--gold)' : 'var(--spento)'),
    );
    t.forEach((w, j) => svg.append(testo(x, y + 3.2 + j * 2.7, w, 2, 'var(--soft)')));
    svg.append(
      testo(
        x,
        y + 3.4 + t.length * 2.7,
        `${i + 1}. ${r.da.length ? tr`da ${r.da.map(j => j + 1).join(', ')}` : tr`assunta`}`,
        1.9,
        r.da.length ? C : 'var(--muted)',
        'middle',
        'Vidya Mono',
      ),
    );
  });
  if (p.tesi >= 0) host.dataset.centro = Math.round(((X(Math.min(...p.minima)) + X(p.tesi)) / 2) * scala); // where the page opens
  const z = p.tesi < 0 ? '' : asana(p.righe[p.tesi].k).n;
  return {
    host,
    illumina(m, segui) {
      const i = p.passi[m];
      if (!posto.has(i)) return;
      luce.setAttribute('x', X(i) - P / 2);
      archi.forEach(a => a.e.setAttribute('stroke-width', a.i === i ? 1.4 : a.forte ? 0.75 : 0.35));
      centra(X(i), segui);
    },
    dati: [
      [
        tr`Tesi`,
        z || tr`nessuna`,
        z
          ? tr`la posizione più profonda: ${p.alto === 1 ? tr`un passaggio` : tr`${p.alto} passaggi`} dalle ipotesi`
          : tr`ogni posizione è assunta`,
      ],
      ...(z
        ? [
            [
              tr`Dimostrazione minima`,
              tr`${p.minima.size} āsana`,
              tr`la tesi e le posizioni da cui dipende, su ${n} diverse`,
            ],
          ]
        : []),
      [tr`Derivate`, String(n - p.assunte), tr`le altre ${p.assunte} sono assunte`],
      [
        tr`Premesse in ritardo`,
        String(p.tardi),
        p.tardi
          ? tr`preparazioni successive alla posizione che le richiede`
          : tr`nessuna preparazione è successiva alla posizione che la richiede`,
      ],
    ],
  };
}
// A theorem on the salutation itself: the differences of height telescope and the sum closes at zero.
export function telescopio(q, {scala = 3.6} = {}) {
  const v = L.una(q);
  const s = L.somme(q);
  const n = v.length;
  const P = 25;
  const W = n * P + 16;
  const X = i => 14 + P * (i + 0.5);
  const K = 0.62;
  const SU = 25;
  const zero = SU + Math.max(...s.map(x => x.s)) * K + 1;
  const y = x => zero - x * K;
  const fondo = y(Math.min(...s.map(x => x.s)));
  const T = fondo + 7;
  const alto = T + 15;
  const C = TONO.matematica;
  const {svg, host, centra} = scena(
    W,
    alto,
    scala,
    tr`Somma telescopica delle differenze di altezza, con totale nullo`,
  );
  const num = x => (x > 0 ? '+' : x < 0 ? '−' : '') + arrotonda(Math.abs(x), 1);
  const luce = el('rect', {class: 'here', y: 1, height: alto - 2, width: P, x: -99});
  svg.append(
    luce,
    el('line', {
      x1: 14,
      x2: W,
      y1: zero,
      y2: zero,
      stroke: 'var(--line-2)',
      'stroke-width': 0.3,
      'stroke-dasharray': '1 1.4',
    }),
  );
  const barre = s.map((x, i) =>
    i
      ? el('line', {x1: X(i) - P / 2, x2: X(i) - P / 2, y1: y(s[i - 1].s), y2: y(x.s), stroke: C, 'stroke-width': 1.1})
      : null,
  );
  const piani = s.map((x, i) =>
    el('line', {x1: X(i) - P / 2, x2: X(i) + P / 2, y1: y(x.s), y2: y(x.s), stroke: C, 'stroke-width': 0.5}),
  );
  svg.append(...piani, ...barre.filter(Boolean));
  [
    ['n', 2],
    ['Δh', 6],
    ['S', 10],
  ].forEach(([t, d]) => svg.append(testo(2, T + d, t, 2.4, 'var(--muted)', 'start', 'Vidya Mono')));
  s.forEach((x, i) =>
    svg.append(
      figura(v[i].a.k, X(i), y(x.s) - 0.6, 22),
      testo(X(i), T + 2, String(i), 2.1, 'var(--muted)', 'middle', 'Vidya Mono'),
      testo(X(i), T + 6, i ? num(x.d) : '', 2.1, 'var(--soft)', 'middle', 'Vidya Mono'),
      testo(X(i), T + 10, num(x.s) || '0', 2.3, C, 'middle', 'Vidya Mono'),
    ),
  );
  return {
    host,
    illumina(m, segui) {
      luce.setAttribute('x', X(m) - P / 2);
      barre.forEach((b, i) => b?.setAttribute('stroke-width', i === m ? 2 : 1.1));
      centra(X(m), segui);
    },
  };
}
