// The score: figures on a line that follows the breath.
// A movement is half a wave: the line climbs while breathing in and falls while breathing out. A pose that is held shows
// one small wave for every breath. Everything is laid out in units; u is the length of one, in millimetres.
import {GLIFI, asana} from '../nucleo/repertorio.mjs';
import {dettaglio, respiri} from '../nucleo/tempi.mjs';
import {PT, T6, M5, larghezza, righe} from './caratteri.mjs';
import {tr} from '../nucleo/lingua.mjs';

const ONDA = 4.2;
const INCRESPO = 1.1;
const FIGURA = 27;
const PASSO = 24;
export function battute(q) {
  return q.sezioni.flatMap((s, si) =>
    s.a.map((a, i) => {
      const n = respiri(a, q.ritmo);
      return {
        a,
        s,
        si,
        i,
        n,
        w: a.u === 'v' ? PASSO : Math.max(PASSO, Math.min(PASSO + 3 * (n - 5), 72)),
        liv: a.u === 'v' ? (a.f === 'e' ? -1 : 1) : 0,
      };
    }),
  );
}
function rigo(b) {
  // one line of the score: places of the figures and height of the wave at each x
  const nodi = [[0, 0]];
  let x = 0;
  for (const e of b) {
    e.x = x + e.w / 2;
    if (e.liv) nodi.push([e.x, e.liv * ONDA]);
    else {
      const m = Math.min(5, e.w / 6);
      nodi.push([x + m, 0, e.n, x + e.w - m], [x + e.w - m, 0]);
    }
    x += e.w;
  }
  nodi.push([x, 0]);
  const quota = t => {
    let i = 0;
    while (i < nodi.length - 2 && nodi[i + 1][0] <= t) i++;
    const [x0, y0, n] = nodi[i];
    const [x1, y1] = nodi[i + 1];
    const v = Math.min(1, Math.max(0, (t - x0) / (x1 - x0 || 1)));
    return n
      ? INCRESPO * Math.min(1, (x1 - x0) / n / 2.2) * Math.sin(2 * Math.PI * n * v)
      : y0 + (y1 - y0) * (0.5 - 0.5 * Math.cos(Math.PI * v));
  };
  return {b, largo: x, quota};
}
export function partitura(q, {largo = Infinity, u = 1, col, nomi = true}) {
  const tutte = battute(q);
  const righi = [];
  const segni = [];
  let r = [];
  let x = 0;
  for (const e of tutte) {
    if (x + e.w > largo / u && r.length) {
      righi.push(rigo(r));
      r = [];
      x = 0;
    }
    r.push(e);
    x += e.w;
  }
  if (r.length) righi.push(rigo(r));
  if (largo < Infinity) {
    righi.forEach((g, i) => {
      if (i === righi.length - 1 && g.largo < (0.8 * largo) / u) return;
      const k = largo / u / g.largo;
      g.b.forEach(e => {
        e.w *= k;
      });
      righi[i] = rigo(g.b);
    });
  } // full lines reach the margin
  const T = FIGURA + ONDA + 9;
  const S = ONDA + (nomi ? 13 : 3);
  const alto = (T + S) * u;
  const ink = col.ink;
  let n = 0;
  righi.forEach((g, ri) => {
    const base = ri * alto + T * u;
    const y = t => base - g.quota(t) * u;
    const d = [];
    for (const e of g.b) {
      const m = Math.max(e.w / 0.35, e.liv ? 0 : 14 * e.n);
      for (let j = 0; j < m; j++) {
        const t = e.x - e.w / 2 + (e.w * j) / m;
        d.push([t * u, y(t)]);
      }
    }
    d.push([g.largo * u, y(g.largo)]);
    segni.push({q: 'o', d, w: 0.32 * u, col: col.linea});
    g.b.forEach((e, j) => {
      const primo = e.i === 0;
      const ultimo = e.i === e.s.a.length - 1;
      const sx = (e.x - e.w / 2) * u;
      const dx = (e.x + e.w / 2) * u;
      const su = base - (ONDA + 3.4) * u;
      const giu = base + (ONDA + 1.4) * u;
      e.riga = ri;
      e.px = e.x * u;
      e.py = y(e.x);
      n++;
      if (primo || j === 0) {
        const t = primo ? e.s.t + (e.s.n > 1 ? tr`, ${e.s.n} volte` : '') : '';
        if (t) {
          segni.push({
            q: 't',
            t,
            x: sx + 1.2 * u,
            y: base - (FIGURA + ONDA + 4.4) * u,
            f: T6,
            c: (3.6 * u) / PT,
            col: col.nero,
            sp: 0,
          });
        }
      }
      if (primo && (e.si || e.s.n > 1)) {
        segni.push({q: 'l', x1: sx + 0.2 * u, y1: su, x2: sx + 0.2 * u, y2: giu, w: 0.3 * u, col: ink});
        if (e.s.n > 1) segni.push(...punti(sx + 1.3 * u, base, u, ink));
      }
      if (ultimo && e.s.n > 1) {
        segni.push(
          {q: 'l', x1: dx - 0.3 * u, y1: su, x2: dx - 0.3 * u, y2: giu, w: 0.3 * u, col: ink},
          ...punti(dx - 1.4 * u, base, u, ink),
        );
      }
      segni.push({
        q: 'g',
        k: e.a.k,
        x: e.px,
        y: base - (e.liv * ONDA + (e.liv ? 0.5 : INCRESPO + 0.4)) * u,
        z: (FIGURA * u) / GLIFI.h,
        col: (e.a.spento && col.spento) || ink,
        n: n - 1,
      });
      if (nomi) {
        const c = (2.35 * u) / PT;
        let ty = base + (ONDA + 4) * u;
        for (const w of righe(e.a.nome ?? asana(e.a.k).n, T6, c, (e.w - 1.6) * u).slice(0, 3)) {
          segni.push({q: 't', t: w, x: e.px - larghezza(w, T6, c) / 2, y: ty, f: T6, c, col: col.nero, sp: 0});
          ty += 2.7 * u;
        }
        const m = e.a.et ?? dettaglio(e.a);
        const cm = (1.9 * u) / PT;
        segni.push({
          q: 't',
          t: m,
          x: e.px - larghezza(m, M5, cm) / 2,
          y: ty + 0.2 * u,
          f: M5,
          c: cm,
          col: col.grigio,
          sp: 0,
        });
      }
    });
  });
  return {
    segni,
    righi,
    voci: tutte,
    alto: alto * righi.length,
    largo: Math.max(0, ...righi.map(g => g.largo)) * u,
    base: ri => ri * alto + T * u,
    u,
    sotto: S * u,
  };
}
const punti = (x, y, u, col) =>
  [-1.1, 1.1].map(k => {
    const d = [];
    for (let a = 0; a < 12; a++) {
      d.push([x + 0.38 * u * Math.cos((a * Math.PI) / 6), y + k * u + 0.38 * u * Math.sin((a * Math.PI) / 6)]);
    }
    return {q: 'p', d, col};
  });
