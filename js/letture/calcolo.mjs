// Four readings of a sequence: motion, molecule, proof, message. Only computation; viste/ draws.
//   MECC[k] = [height of the centre of mass in % of stature, bend of the spine in degrees (+ extension, - flexion),
//              turn of the shoulders in degrees, 1 if the head is below the pelvis]   (tools/glifi/meccanica.py)
import {leggiJson} from '../nucleo/config.mjs';
import {asana, SCHEDE} from '../nucleo/repertorio.mjs';
import {respiri} from '../nucleo/tempi.mjs';
export let MECC;
export let MOTO;
export function installaMeccanica({p, moto}) {
  MECC = p;
  MOTO = moto;
}
export async function caricaMeccanica() {
  installaMeccanica(await leggiJson('meccanica.json'));
}
const G = 9.80665;
export const corpo = {massa: 70, statura: 1.75}; // example body, changed by the reader
export const joule = h => (corpo.massa * G * corpo.statura * h) / 100;
// One entry for every asana; markers have no body and are left out.
export const una = q => q.sezioni.flatMap((s, si) => s.a.map((a, i) => ({a, s, si, i}))).filter(e => MECC[e.a.k]);
// The sequence as it is performed, with the repetitions of its parts.
export function distesa(q, max = 600) {
  const o = [];
  for (const s of q.sezioni) {
    for (let g = 0; g < s.n; g++) {
      for (const a of s.a) {
        if (o.length >= max) return o;
        if (MECC[a.k]) o.push(a);
      }
    }
  }
  return o;
}

/* ---------- motion ---------- */
export function moto(q) {
  const v = una(q).map(e => MECC[e.a.k][0]);
  const d = distesa(q).map(a => MECC[a.k][0]);
  let su = 0;
  for (let i = 1; i < d.length; i++) su += Math.max(0, d[i] - d[i - 1]);
  let giro = 0;
  let curva = 0;
  let tempo = 0;
  for (const {a, s} of una(q)) {
    const [, c, t] = MECC[a.k];
    const n = s.n * respiri(a, q.ritmo);
    giro += a.l === '2' ? 0 : s.n * t * (a.l === 's' ? -1 : 1);
    curva += c * n;
    tempo += n;
  }
  return {min: Math.min(...v), max: Math.max(...v), su, giro, curva: curva / (tempo || 1)};
}

/* ---------- molecule ---------- */
export const SIMBOLI = ['Pi', 'Eq', 'Se', 'Fl', 'To', 'An', 'Ar', 'Br', 'Iv', 'Su', 'Qu', 'Re', 'Ma'];
export function formula(q) {
  const m = new Map();
  for (const a of distesa(q)) {
    const f = asana(a.k).f;
    m.set(f, (m.get(f) ?? 0) + 1);
  }
  return [...m].sort((a, b) => a[0] - b[0]).map(([f, n]) => [SIMBOLI[f], n]);
}
// log10 of the number of different orders of the same asanas: N! / (n1! n2! ...)
export function isomeri(q) {
  const m = conta(distesa(q).map(a => a.k));
  let s = 0;
  let n = 0;
  for (const x of m.values()) {
    n += x;
    for (let i = 2; i <= x; i++) s -= Math.log10(i);
  }
  for (let i = 2; i <= n; i++) s += Math.log10(i);
  return Math.max(0, s);
}
// Largest set of nested pairs of equal asanas with at least three between them: Nussinov's algorithm for RNA.
export function piega(chiavi, ansa = 3) {
  const n = chiavi.length;
  const F = Array.from({length: n + 1}, () => new Int16Array(n + 1));
  const f = (i, j) => (i > j || i < 0 || j < 0 ? 0 : F[i][j]);
  for (let l = ansa + 1; l < n; l++) {
    for (let i = 0; i + l < n; i++) {
      const j = i + l;
      let m = Math.max(f(i + 1, j), f(i, j - 1));
      if (chiavi[i] === chiavi[j]) m = Math.max(m, f(i + 1, j - 1) + 1);
      for (let k = i + 1; k < j; k++) {
        const x = F[i][k] + f(k + 1, j);
        if (x > m) m = x;
      }
      F[i][j] = m;
    }
  }
  const coppie = [];
  const pila = [[0, n - 1]];
  while (pila.length) {
    const [i, j] = pila.pop();
    if (j - i <= ansa || !f(i, j)) continue;
    if (chiavi[i] === chiavi[j] && f(i + 1, j - 1) + 1 === f(i, j)) {
      coppie.push([i, j]);
      pila.push([i + 1, j - 1]);
    } else if (f(i + 1, j) === f(i, j)) pila.push([i + 1, j]);
    else if (f(i, j - 1) === f(i, j)) pila.push([i, j - 1]);
    else {
      for (let k = i + 1; k < j; k++) {
        if (f(i, k) + f(k + 1, j) === f(i, j)) {
          pila.push([i, k], [k + 1, j]);
          break;
        }
      }
    }
  }
  return coppie.sort((a, b) => a[0] - b[0]);
}
// A single stem closed by one loop, if the pairs are all nested and touch each other.
export function forcina(coppie, n) {
  if (coppie.length < 2) return null;
  for (let i = 1; i < coppie.length; i++) {
    if (coppie[i][0] !== coppie[i - 1][0] + 1 || coppie[i][1] !== coppie[i - 1][1] - 1) return null;
  }
  const [a, b] = coppie.at(-1);
  return coppie[0][0] === 0 && coppie[0][1] === n - 1 ? {gambo: coppie.length, ansa: b - a - 1} : null;
}

/* ---------- proof ---------- */
// Every asana is a proposition, numbered where it first appears. Its premises are the preparations listed in its card
// that come earlier in the sequence; without any, it is assumed. The thesis is the deepest proposition, the last one if equal.
export function prova(q) {
  const v = una(q).map(e => e.a.k);
  const righe = [];
  const numero = new Map();
  for (const k of v) {
    if (!numero.has(k)) {
      numero.set(k, righe.length);
      righe.push({k, da: [], liv: 0});
    }
  }
  let tardi = 0;
  righe.forEach((r, i) => {
    for (const p of SCHEDE[r.k].p ?? []) {
      const j = numero.get(p);
      if (j === undefined) continue;
      if (j < i) r.da.push(j);
      else tardi++;
    }
    r.da.sort((a, b) => a - b);
    r.liv = r.da.length ? 1 + Math.max(...r.da.map(j => righe[j].liv)) : 0;
  });
  const alto = Math.max(...righe.map(r => r.liv));
  const tesi = alto ? righe.findLastIndex(r => r.liv === alto) : -1;
  const minima = new Set();
  const pila = tesi < 0 ? [] : [tesi];
  while (pila.length) {
    const i = pila.pop();
    if (minima.has(i)) continue;
    minima.add(i);
    pila.push(...righe[i].da);
  }
  return {
    righe,
    passi: v.map(k => numero.get(k)),
    alto,
    tesi,
    minima,
    tardi,
    assunte: righe.filter(r => !r.da.length).length,
  };
}
// Partial sums of the differences of height: they telescope to h(n) - h(0).
export function somme(q) {
  const v = una(q).map(e => MECC[e.a.k][0]);
  let s = 0;
  return v.map((x, n) => {
    const d = n ? x - v[n - 1] : 0;
    s += d;
    return {h: x, d, s: Math.abs(s) < 1e-9 ? 0 : s};
  });
}

/* ---------- message ---------- */
const conta = v => v.reduce((m, x) => m.set(x, (m.get(x) ?? 0) + 1), new Map());
export function entropia(v) {
  let h = 0;
  for (const x of conta(v).values()) h -= (x / v.length) * Math.log2(x / v.length);
  return h;
}
export function frasi(v) {
  // Lempel and Ziv 1976: how many new phrases are met while reading
  let c = 0;
  let i = 0;
  const s = v.map(x => `|${x}|`);
  while (i < s.length) {
    let l = 1;
    while (
      i + l <= s.length &&
      s
        .slice(0, i + l - 1)
        .join('')
        .includes(s.slice(i, i + l).join(''))
    ) {
      l++;
    }
    c++;
    i += l;
  }
  return c;
}
// The passage of two or more asanas whose repetition spares most: length x (times - 1).
export function motivo(v, max = 24) {
  let migliore = null;
  for (let l = 2; l <= Math.min(max, v.length >> 1); l++) {
    const m = new Map();
    for (let i = 0; i + l <= v.length; i++) {
      const k = v.slice(i, i + l).join(' ');
      const p = m.get(k);
      if (!p) m.set(k, [i]);
      else if (i >= p.at(-1) + l) p.push(i);
    }
    for (const p of m.values()) {
      if (p.length > 1) {
        const w = l * (p.length - 1);
        if (!migliore || w > migliore.w) migliore = {w, l, p};
      }
    }
  }
  return migliore && {chiavi: v.slice(migliore.p[0], migliore.p[0] + migliore.l), dove: migliore.p};
}
export function passaggi(v) {
  const m = new Map();
  for (let i = 1; i < v.length; i++) {
    const k = `${v[i - 1]} ${v[i]}`;
    m.set(k, (m.get(k) ?? 0) + 1);
  }
  return [...m].map(([k, n]) => [...k.split(' '), n]);
}
export function distanza(a, b) {
  let r = Array.from({length: b.length + 1}, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const s = [i];
    for (let j = 1; j <= b.length; j++) {
      s[j] = Math.min(r[j] + 1, s[j - 1] + 1, r[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    r = s;
  }
  return r[b.length];
}
