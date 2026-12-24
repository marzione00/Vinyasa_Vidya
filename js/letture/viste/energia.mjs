// Motion: potential energy along the sequence, and the salutation in phase space.
import {el} from '../../interfaccia/dom.mjs';
import {figura} from '../../interfaccia/figure.mjs';
import {arrotonda} from '../../nucleo/testo.mjs';
import {TONO, testo, scena, voci} from './comune.mjs';
import * as L from '../calcolo.mjs';
import {tr} from '../../nucleo/lingua.mjs';

export function energia(q, {scala = 3.6, ciclo} = {}) {
  const v = voci(q);
  const W = v.at(-1).fine;
  const K = 0.62;
  const SU = 34;
  const base = SU + 67 * K;
  const y = x => base - x * K;
  const m = L.moto(q);
  const alto = base + 27;
  const {svg, host, centra} = scena(
    W + 26,
    alto,
    scala,
    tr`Energia potenziale lungo la sequenza, da ${arrotonda(L.joule(m.min))} a ${arrotonda(L.joule(m.max))} joule`,
  );
  const luce = el('rect', {class: 'here', y: 1, height: alto - 2, width: 0, x: 0});
  const segno = el('circle', {class: 'mark f', r: 1.2, cx: -9, cy: 0});
  svg.append(luce);
  for (const [q, t] of [
    [57, tr`in piedi`],
    [20, tr`seduti`],
    [6.4, tr`distesi`],
  ]) {
    svg.append(
      el('line', {
        x1: 0,
        x2: W,
        y1: y(q),
        y2: y(q),
        stroke: 'var(--line-2)',
        'stroke-width': 0.2,
        'stroke-dasharray': '1 1.4',
      }),
      testo(W + 1.6, y(q) + 0.7, `${t}, ${arrotonda(L.joule(q))} J`, 2, 'var(--muted)', 'start', 'Vidya Mono'),
    );
  }
  // Between two asanas the true path is known only for the salutation; elsewhere the curve is a plain join.
  const quota = x => {
    const i = v.findIndex(e => x <= e.x);
    if (i === 0) return L.MECC[v[0].a.k][0];
    if (i < 0) return L.MECC[v.at(-1).a.k][0];
    const a = v[i - 1];
    const b = v[i];
    if (ciclo) {
      const [fine, inizio] = ciclo.fasi[i - 1];
      const u = (x - a.x) / (b.x - a.x);
      const t = ((inizio + u * (fine - inizio)) / ciclo.t) * L.MOTO.length;
      const j = Math.floor(t);
      const r = t - j;
      const N = L.MOTO.length;
      return L.MOTO[j % N] * (1 - r) + L.MOTO[(j + 1) % N] * r;
    }
    const p = a.liv ? 0 : a.w / 2 - 4;
    const d = b.liv ? 0 : b.w / 2 - 4;
    const u = Math.min(1, Math.max(0, (x - a.x - p) / (b.x - a.x - p - d)));
    return L.MECC[a.a.k][0] + (L.MECC[b.a.k][0] - L.MECC[a.a.k][0]) * (0.5 - 0.5 * Math.cos(Math.PI * u));
  };
  let d = '';
  for (let x = 0; x <= W; x += 0.4) d += `${d ? 'L' : 'M'}${x.toFixed(1)} ${y(quota(x)).toFixed(2)}`;
  svg.append(
    el('path', {d: `${d}L${W} ${base}L0 ${base}Z`, fill: TONO.fisica, 'fill-opacity': 0.1}),
    el('path', {d, fill: 'none', stroke: TONO.fisica, 'stroke-width': 0.5, 'stroke-linejoin': 'round'}),
    el('line', {x1: 0, x2: W, y1: base, y2: base, stroke: 'var(--edge)', 'stroke-width': 0.35}),
  );
  // Bend of the spine: above the line in extension, below in flexion.
  const zero = base + 12;
  svg.append(el('line', {x1: 0, x2: W, y1: zero, y2: zero, stroke: 'var(--line-2)', 'stroke-width': 0.2}));
  v.forEach(e => {
    const [q0, c] = L.MECC[e.a.k];
    const z = (c / 140) * 9;
    svg.append(
      figura(e.a.k, e.x, y(q0) - 1, 22),
      testo(e.x, y(q0) + 3.4, arrotonda(L.joule(q0)), 2, TONO.fisica, 'middle', 'Vidya Mono'),
    );
    if (Math.abs(c) > 4) {
      svg.append(
        el('rect', {
          x: e.x - 3,
          width: 6,
          y: z > 0 ? zero - z : zero,
          height: Math.abs(z),
          fill: c > 0 ? TONO.fisica : 'var(--edge)',
          'fill-opacity': 0.75,
        }),
      );
    }
    if (Math.abs(c) > 4) {
      svg.append(
        testo(
          e.x,
          c > 0 ? zero + 3 : zero - 1.2,
          `${c > 0 ? '+' : '−'}${Math.abs(c)}°`,
          1.9,
          'var(--muted)',
          'middle',
          'Vidya Mono',
        ),
      );
    }
  });
  svg.append(
    testo(
      1,
      base + 25.4,
      tr`curvatura della schiena: sopra estensione, sotto flessione`,
      1.9,
      'var(--muted)',
      'start',
      'Vidya Mono',
    ),
    segno,
  );
  return {
    host,
    illumina(n, segui) {
      const e = v[n];
      if (!e) return;
      luce.setAttribute('x', e.x - e.w / 2);
      luce.setAttribute('width', e.w);
      centra(e.x, segui);
    },
    punto(n, u) {
      const a = v[n];
      const b = v[n + 1] ?? a;
      const x = a.x + (b.x - a.x) * u;
      segno.setAttribute('cx', x);
      segno.setAttribute('cy', y(quota(x)));
    },
    dati: [
      [
        tr`Escursione`,
        `${arrotonda(L.joule(m.max - m.min))} J`,
        tr`${arrotonda(m.max - m.min)} per cento della statura`,
      ],
      [
        tr`Lavoro contro la gravità`,
        `${arrotonda(L.joule(m.su))} J`,
        tr`somma delle risalite fra una posizione e la successiva, ripetizioni comprese`,
      ],
      [
        tr`Curvatura media`,
        `${m.curva >= 0.5 ? '+' : m.curva <= -0.5 ? '−' : ''}${arrotonda(Math.abs(m.curva))}°`,
        m.curva > 5
          ? tr`prevale l’estensione`
          : m.curva < -5
            ? tr`prevale la flessione`
            : tr`estensione e flessione si equivalgono`,
      ],
      [
        tr`Torsione netta`,
        `${arrotonda(Math.abs(m.giro))}°`,
        m.giro ? tr`un lato prevale sull’altro` : tr`destra e sinistra si equivalgono`,
      ],
    ],
  };
}
// Phase portrait of the salutation: height of the centre of mass and its speed. A practice that repeats is a closed orbit.
export function orbita(ciclo, lato = 300) {
  // The samples are smoothed over about one second and refined, so that the speed is not the noise of the sampling.
  const Z = L.MOTO.length;
  const K = 5;
  const N = Z * K;
  const nucleo = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(i => [i, Math.exp((-i * i) / 6)]);
  const somma = nucleo.reduce((s, x) => s + x[1], 0);
  const H = L.MOTO.map((_, i) => nucleo.reduce((s, [d, p]) => s + p * L.MOTO[(i + d + Z) % Z], 0) / somma);
  const M = Array.from({length: N}, (_, n) => {
    const i = Math.floor(n / K);
    const u = n / K - i;
    const [a, b, c, d] = [-1, 0, 1, 2].map(j => H[(i + j + Z) % Z]);
    return 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3);
  });
  const dt = ciclo.t / N;
  const lis = M.map((_, i) => (M[(i + 3) % N] - M[(i - 3 + N) % N]) / (6 * dt));
  const V = Math.max(...lis.map(Math.abs)) * 1.12;
  const X = a => 8 + ((a - 10) / 55) * 84;
  const Y = b => 50 - (b / V) * 42;
  const svg = el('svg', {
    viewBox: '0 0 100 100',
    width: lato,
    height: lato,
    role: 'img',
    'aria-label': tr`Orbita del saluto al sole nello spazio delle fasi`,
  });
  let d = '';
  for (let i = 0; i < N; i++) d += `${d ? 'L' : 'M'}${X(M[i]).toFixed(2)} ${Y(lis[i]).toFixed(2)}`;
  const p = el('circle', {r: 1.7, class: 'mark f', cx: X(M[0]), cy: Y(lis[0])});
  svg.append(
    el('line', {x1: 6, x2: 96, y1: 50, y2: 50, stroke: 'var(--line-2)', 'stroke-width': 0.3}),
    testo(99, 47.5, tr`altezza`, 3.2, 'var(--muted)', 'end', 'Vidya Mono'),
    testo(8, 6, tr`velocità verso l’alto`, 3.2, 'var(--muted)', 'start', 'Vidya Mono'),
    testo(8, 97, tr`velocità verso il basso`, 3.2, 'var(--muted)', 'start', 'Vidya Mono'),
    el('path', {
      d: `${d}Z`,
      fill: TONO.fisica,
      'fill-opacity': 0.07,
      stroke: TONO.fisica,
      'stroke-width': 0.6,
      'stroke-linejoin': 'round',
    }),
    p,
  );
  return {
    svg,
    a(t) {
      const f = (t % ciclo.t) / dt;
      const i = Math.floor(f) % N;
      const u = f - Math.floor(f);
      const j = (i + 1) % N;
      p.setAttribute('cx', X(M[i] * (1 - u) + M[j] * u));
      p.setAttribute('cy', Y(lis[i] * (1 - u) + lis[j] * u));
    },
  };
}
