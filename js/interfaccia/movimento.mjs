// The sun salutation in motion. tools/glifi/movimento.py samples the body four times a second as groups of
// discs; here the samples are joined by cubic curves and every group is drawn as its convex hull.
import {leggiJson} from '../nucleo/config.mjs';

let dati;
export async function caricaMovimento() {
  if (dati) return dati;
  const d = await leggiJson('movimento.json');
  for (let i = 1; i < d.q.length; i++) for (let j = 0; j < d.q[i].length; j++) d.q[i][j] += d.q[i - 1][j];
  d.q = d.q.map(v => Float32Array.from(v, x => x / 50));
  return (dati = d);
}
const LATI = 28;
const COS = Array.from({length: LATI}, (_, i) => Math.cos((2 * Math.PI * i) / LATI));
const SEN = Array.from({length: LATI}, (_, i) => Math.sin((2 * Math.PI * i) / LATI));
function involucro(p) {
  // convex hull, Andrew's monotone chain
  p.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const giro = v => {
    const o = [];
    for (const q of v) {
      while (o.length > 1) {
        const [a, b] = [o[o.length - 2], o[o.length - 1]];
        if ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]) > 0) break;
        o.pop();
      }
      o.push(q);
    }
    o.pop();
    return o;
  };
  return giro(p).concat(giro(p.reverse()));
}
export function saluto(tela, d, segui) {
  const c = tela.getContext('2d');
  const X0 = -70;
  const LARGO = 128;
  const ALTO = 126;
  const n = d.q[0].length;
  const v = new Float32Array(n);
  let t = 0;
  let via = 0;
  let prima = 0;
  const k = 1;
  let tinte = {};
  const passo = d.t / d.q.length;
  const posa = x => {
    const f = (((x % d.t) + d.t) % d.t) / passo;
    const i = Math.floor(f);
    const u = f - i;
    const N = d.q.length;
    const [a, b, e, g] = [-1, 0, 1, 2].map(j => d.q[(i + j + N) % N]);
    for (let j = 0; j < n; j++) {
      v[j] =
        0.5 *
        (2 * b[j] +
          (e[j] - a[j]) * u +
          (2 * a[j] - 5 * b[j] + 4 * e[j] - g[j]) * u * u +
          (3 * b[j] - a[j] - 3 * e[j] + g[j]) * u * u * u);
    }
  };
  const traccia = (gruppo, cresci) => {
    for (const h of gruppo) {
      const p = [];
      for (const i of h) {
        const x = v[2 * i];
        const y = v[2 * i + 1];
        const r = d.r[i] + cresci(x, y);
        for (let a = 0; a < LATI; a++) p.push([x + r * COS[a], y + r * SEN[a]]);
      }
      const q = involucro(p);
      q.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.closePath();
    }
  };
  // How far the breath has gone: 0 empty, 1 full.
  const respiro = x => {
    for (let i = 0; i < d.fasi.length; i++) {
      const [fine, inizio, , f] = d.fasi[i];
      if (x <= fine) {
        if (x >= inizio) {
          const u = (x - inizio) / (fine - inizio);
          const s = 0.5 - 0.5 * Math.cos(Math.PI * u);
          return f === 'i' ? s : 1 - s;
        }
        return fermo(x, i ? d.fasi[i - 1] : null, inizio);
      }
    }
    return fermo(x, d.fasi.at(-1), d.t);
  };
  const fermo = (x, p, fine) => {
    const da = p ? p[0] : 0;
    const livello = p?.[3] === 'i' ? 1 : 0;
    const giri = Math.round((fine - da) / 5.6);
    return giri ? 0.5 - 0.5 * Math.cos((2 * Math.PI * giri * (x - da)) / (fine - da)) : livello;
  };
  function disegna() {
    const l = tela.width / LARGO;
    const base = tela.height - 5 * l;
    posa(t);
    const r = respiro(t);
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, tela.width, tela.height);
    c.setTransform(l, 0, 0, -l, -X0 * l, base);
    // The figure, from the farthest part to the nearest; a clear line opens where one part
    // passes over another. Near the joint the cut stays inside the part that covers it, so that no hairline is left.
    c.fillStyle = tinte.oro;
    d.parti.forEach(([, gruppo], m) => {
      if (m > 1) {
        const i = gruppo[0][0];
        const qx = v[2 * i];
        const qy = v[2 * i + 1];
        const r0 = d.r[i] * 1.35 + 1;
        const r1 = d.r[i] * 3 + 2;
        c.globalCompositeOperation = 'destination-out';
        c.beginPath();
        traccia(
          gruppo,
          (x, y) => (d.g + 0.7) * Math.min(1, Math.max(0, (Math.hypot(x - qx, y - qy) - r0) / (r1 - r0))) - 0.7,
        );
        c.fill();
        c.globalCompositeOperation = 'source-over';
      }
      c.beginPath();
      traccia(gruppo, () => 0.02);
      c.fill();
    });
    // Behind it, the circle of the breath: wide when the lungs are full.
    c.globalCompositeOperation = 'destination-over';
    const cx = X0 + LARGO / 2;
    const cy = 52;
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i + Math.PI / 6;
      const R = 17 + 12 * r;
      c.beginPath();
      c.arc(cx + R * Math.cos(a), cy + R * Math.sin(a), R, 0, 2 * Math.PI);
      c.lineWidth = 0.22;
      c.strokeStyle = tinte.linea;
      c.globalAlpha = 0.28 + 0.3 * r;
      c.stroke();
    }
    c.globalAlpha = 0.9;
    c.beginPath();
    c.arc(cx, cy, 34 + 24 * r, 0, 2 * Math.PI);
    c.lineWidth = 0.35;
    c.strokeStyle = tinte.linea;
    c.stroke();
    c.globalAlpha = 1;
    c.beginPath();
    c.moveTo(X0, -0.2);
    c.lineTo(X0 + LARGO, -0.2);
    c.lineWidth = 0.35;
    c.strokeStyle = tinte.filo;
    c.stroke();
    c.globalCompositeOperation = 'source-over';
    // The pose towards which the body is moving; it stays while the body rests.
    let i = d.fasi.findIndex(p => t <= p[0]);
    if (i < 0) i = d.fasi.length - 1;
    else if (t < d.fasi[i][1] && i) i--;
    segui?.({t, i, fase: d.fasi[i], ferma: t > d.fasi[i][0], respiro: r});
  }
  const giro = x => {
    if (!via) return;
    t = (t + Math.min(0.1, (x - prima) / 1000) * k) % d.t;
    prima = x;
    disegna();
    via = requestAnimationFrame(giro);
  };
  const api = {
    misura() {
      const q = Math.min(2, devicePixelRatio || 1);
      const w = tela.clientWidth;
      if (!w) return;
      tela.width = Math.round(w * q);
      tela.height = Math.round((w * q * ALTO) / LARGO);
      const s = getComputedStyle(tela);
      tinte = {
        oro: s.getPropertyValue('--gold').trim(),
        linea: s.getPropertyValue('--line-2').trim(),
        filo: s.getPropertyValue('--edge').trim(),
      };
      disegna();
    },
    parti() {
      if (via) return;
      prima = performance.now();
      via = requestAnimationFrame(giro);
    },
    ferma() {
      cancelAnimationFrame(via);
      via = 0;
    },
    attivo: () => !!via,
    vai(x) {
      t = x;
      disegna();
    },
    dati: d,
  };
  return api;
}
