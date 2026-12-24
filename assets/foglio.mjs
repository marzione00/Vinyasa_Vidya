// The page of the document. It produces lists of marks in millimetres; svg() draws them on screen and
// pdf.mjs writes them in the file, with the same measures of the same typefaces.
import {GLIFI, SCHEDE, DRSTI, asana, dettaglio, tempo, LATI, durata, totale, quante, secondiSezione} from './sequenza.mjs';
import {s as el} from './dom.mjs';
import {NOME} from './config.mjs';
export let METRICHE;
export async function caricaMetriche(base = 'assets/') { METRICHE ??= await (await fetch(base + 'fonts/metriche.json')).json(); }
export const FORMATI = {scheda: 'Scheda a griglia', commentata: 'Sequenza commentata', figure: 'Solo figure', partitura: 'Partitura, foglio A3'};
export const INCHIOSTRI = {terra: ['Terracotta', '#7a3e2a'], ambra: ['Ambra scura', '#7d5200'], ciano: ['Ciano scuro', '#0a5c6c'], nero: ['Nero', '#1c1a16']};
const PT = 25.4 / 72, L = 210, A = 297, M = 15, W = L - 2 * M, FONDO = A - 16;
const T7 = 'vidya-title-700', T6 = 'vidya-title-600', S4 = 'vidya-sans-400', S6 = 'vidya-sans-600', M5 = 'vidya-mono-500';
export const larghezza = (t, f, c, sp = 0) => { const g = METRICHE[f].glyphs; let w = 0; for (const x of t) w += (g[x.codePointAt(0)] ?? g[63])[1]; return w / 1000 * c * PT + sp * [...t].length; };
export const mancanti = t => [...new Set([...t])].filter(x => x !== '\n' && !METRICHE[S4].glyphs[x.codePointAt(0)]).join('');
function righe(t, f, c, max) {
  const out = [];
  for (const par of t.split('\n')) {
    let r = '';
    for (let p of par.split(/\s+/)) {
      const prova = r ? r + ' ' + p : p;
      if (larghezza(prova, f, c) <= max) { r = prova; continue; }
      if (r) out.push(r);
      while (larghezza(p, f, c) > max) { let n = p.length - 1; while (n > 1 && larghezza(p.slice(0, n), f, c) > max) n--; out.push(p.slice(0, n)); p = p.slice(n); }
      r = p;
    }
    out.push(r);
  }
  return out;
}
/* ---------- the score: figures on a line that follows the breath ----------
   A movement is half a wave: the line climbs while breathing in and falls while breathing out. A pose that is
   held shows one small wave for every breath. Everything is laid out in units; u is the length of one, in millimetres. */
const ONDA = 4.2, INCRESPO = 1.1, FIGURA = 27, PASSO = 24;
export function battute(q) {
  return q.sezioni.flatMap((s, si) => s.a.map((a, i) => { const n = (a.u === 'v' ? .5 : a.u === 'm' ? a.r * 60 / q.ritmo : a.r) * (a.l === '2' ? 2 : 1); return {a, s, si, i, n, w: a.u === 'v' ? PASSO : Math.max(PASSO, Math.min(PASSO + 3 * (n - 5), 72)), liv: a.u === 'v' ? a.f === 'e' ? -1 : 1 : 0}; }));
}
function rigo(b) {                     // one line of the score: places of the figures and height of the wave at each x
  const nodi = [[0, 0]]; let x = 0;
  for (const e of b) { e.x = x + e.w / 2; if (e.liv) nodi.push([e.x, e.liv * ONDA]); else { const m = Math.min(5, e.w / 6); nodi.push([x + m, 0, e.n, x + e.w - m], [x + e.w - m, 0]); } x += e.w; }
  nodi.push([x, 0]);
  const quota = t => { let i = 0; while (i < nodi.length - 2 && nodi[i + 1][0] <= t) i++; const [x0, y0, n] = nodi[i], [x1, y1] = nodi[i + 1], v = Math.min(1, Math.max(0, (t - x0) / (x1 - x0 || 1))); return n ? INCRESPO * Math.min(1, (x1 - x0) / n / 2.2) * Math.sin(2 * Math.PI * n * v) : y0 + (y1 - y0) * (.5 - .5 * Math.cos(Math.PI * v)); };
  return {b, largo: x, quota};
}
export function partitura(q, {largo = Infinity, u = 1, col, nomi = true}) {
  const tutte = battute(q), righi = [], segni = []; let r = [], x = 0;
  for (const e of tutte) { if (x + e.w > largo / u && r.length) { righi.push(rigo(r)); r = []; x = 0; } r.push(e); x += e.w; }
  if (r.length) righi.push(rigo(r));
  if (largo < Infinity) righi.forEach((g, i) => { if (i === righi.length - 1 && g.largo < .8 * largo / u) return; const k = largo / u / g.largo; g.b.forEach(e => { e.w *= k; }); righi[i] = rigo(g.b); });   // full lines reach the margin
  const T = FIGURA + ONDA + 9, S = ONDA + (nomi ? 13 : 3), alto = (T + S) * u, ink = col.ink; let n = 0;
  righi.forEach((g, ri) => {
    const base = ri * alto + T * u, y = t => base - g.quota(t) * u, d = []; for (const e of g.b) { const m = Math.max(e.w / .35, e.liv ? 0 : 14 * e.n); for (let j = 0; j < m; j++) { const t = e.x - e.w / 2 + e.w * j / m; d.push([t * u, y(t)]); } } d.push([g.largo * u, y(g.largo)]);
    segni.push({q: 'o', d, w: .32 * u, col: col.linea});
    g.b.forEach((e, j) => {
      const primo = e.i === 0, ultimo = e.i === e.s.a.length - 1, sx = (e.x - e.w / 2) * u, dx = (e.x + e.w / 2) * u, su = base - (ONDA + 3.4) * u, giu = base + (ONDA + 1.4) * u; e.riga = ri; e.px = e.x * u; e.py = y(e.x); n++;
      if (primo || j === 0) { const t = primo ? e.s.t + (e.s.n > 1 ? `, ${e.s.n} volte` : '') : ''; if (t) segni.push({q: 't', t, x: sx + 1.2 * u, y: base - (FIGURA + ONDA + 4.4) * u, f: T6, c: 3.6 * u / PT, col: col.nero, sp: 0}); }
      if (primo && (e.si || e.s.n > 1)) { segni.push({q: 'l', x1: sx + .2 * u, y1: su, x2: sx + .2 * u, y2: giu, w: .3 * u, col: ink}); if (e.s.n > 1) segni.push(...punti(sx + 1.3 * u, base, u, ink)); }
      if (ultimo && e.s.n > 1) segni.push({q: 'l', x1: dx - .3 * u, y1: su, x2: dx - .3 * u, y2: giu, w: .3 * u, col: ink}, ...punti(dx - 1.4 * u, base, u, ink));
      segni.push({q: 'g', k: e.a.k, x: e.px, y: base - (e.liv * ONDA + (e.liv ? .5 : INCRESPO + .4)) * u, z: FIGURA * u / GLIFI.h, col: e.a.spento && col.spento || ink, n: n - 1});
      if (nomi) {
        const c = 2.35 * u / PT; let ty = base + (ONDA + 4) * u; for (const w of righe(e.a.nome ?? asana(e.a.k).n, T6, c, (e.w - 1.6) * u).slice(0, 3)) { segni.push({q: 't', t: w, x: e.px - larghezza(w, T6, c) / 2, y: ty, f: T6, c, col: col.nero, sp: 0}); ty += 2.7 * u; }
        const m = e.a.et ?? dettaglio(e.a), cm = 1.9 * u / PT; segni.push({q: 't', t: m, x: e.px - larghezza(m, M5, cm) / 2, y: ty + .2 * u, f: M5, c: cm, col: col.grigio, sp: 0});
      }
    });
  });
  return {segni, righi, voci: tutte, alto: alto * righi.length, largo: Math.max(0, ...righi.map(g => g.largo)) * u, base: ri => ri * alto + T * u, u, sotto: S * u};
}
const punti = (x, y, u, col) => [-1.1, 1.1].map(k => { const d = []; for (let a = 0; a < 12; a++) d.push([x + .38 * u * Math.cos(a * Math.PI / 6), y + k * u + .38 * u * Math.sin(a * Math.PI / 6)]); return {q: 'p', d, col}; });
function tavola(q, INK, NERO, GRIGIO, FILO) {
  const L = 420, A = 297, M = 14, capo = 25; let u = 1.42, s;
  const col = {ink: INK, nero: NERO, grigio: GRIGIO, linea: INK};
  do s = partitura(q, {largo: L - 2 * M, u: u -= .02, col}); while (s.alto > A - 2 * M - capo - 6 && u > .5);
  const alto = s.alto / Math.max(1, s.righi.length), per = Math.max(1, Math.floor((A - 2 * M - capo - 6) / (alto || 1))), pagine = [], quanti = Math.max(1, Math.ceil(s.righi.length / per));
  const sposta = (m, dx, dy) => m.d ? {...m, d: m.d.map(([x, y]) => [x + dx, y + dy])} : m.q === 'l' ? {...m, x1: m.x1 + dx, x2: m.x2 + dx, y1: m.y1 + dy, y2: m.y2 + dy} : {...m, x: m.x + dx, y: m.y + dy};
  const riga = m => Math.min(s.righi.length - 1, Math.max(0, Math.floor((m.d ? m.d[0][1] : m.y1 ?? m.y) / (alto || 1))));
  for (let i = 0; i < quanti; i++) {
    const p = [], t = (t, x, y, f, c, col, dx) => t && p.push({q: 't', t, x: dx ? x - larghezza(t, f, c) : x, y, f, c, col, sp: 0}); let c = 30; while (c > 12 && larghezza(q.titolo, T7, c) > (L - 2 * M) * .68) c--;
    t(q.titolo, M, M + 9, T7, c, INK); t(q.sottotitolo, M, M + 16, S4, 12, NERO); t([q.autore, `${quante(q)} āsana`, durata(totale(q))].filter(Boolean).join('  ·  '), L - M, M + 9, M5, 9, GRIGIO, true);
    p.push({q: 'l', x1: M, y1: M + 19, x2: L - M, y2: M + 19, w: .4, col: INK});
    const mie = s.segni.filter(m => Math.floor(riga(m) / per) === i), libero = quanti > 1 ? 0 : Math.max(0, A - 2 * M - capo - 6 - s.alto) / (s.righi.length + 1);
    mie.forEach(m => p.push(sposta(m, M, M + capo + (quanti > 1 ? 0 : Math.min(libero, 14) * (riga(m) + .5)) - i * per * alto)));
    t(NOME, M, A - 8, M5, 7.5, GRIGIO); t('Mezza onda, un movimento; un’onda piccola, un respiro' + (quanti > 1 ? `  ·  ${i + 1} / ${quanti}` : ''), L - M, A - 8, M5, 7.5, GRIGIO, true); pagine.push(p);
  }
  return {pagine, L, A};
}
export function impagina(q, {formato = 'scheda', colonne = 5, inchiostro = 'terra', schede = true} = {}) {
  const INK = INCHIOSTRI[inchiostro]?.[1] ?? INCHIOSTRI.terra[1], NERO = '#1c1a16', GRIGIO = '#5d564a', FILO = '#cfc6b4';
  if (formato === 'partitura') return tavola(q, INK, NERO, GRIGIO, FILO);
  const pagine = []; let p, y;
  const testo = (t, x, yy, f, c, col = NERO, al = 'l', sp = 0) => { if (!t) return; const w = al === 'l' ? 0 : larghezza(t, f, c, sp); p.push({q: 't', t, x: al === 'c' ? x - w / 2 : al === 'r' ? x - w : x, y: yy, f, c, col, sp}); };
  const linea = (x1, y1, x2, y2, w, col) => p.push({q: 'l', x1, y1, x2, y2, w, col});
  const disegno = (k, x, base, alto) => p.push({q: 'g', k, x, y: base, z: alto / GLIFI.h, col: INK});
  const nuova = () => { p = []; pagine.push(p); y = M + 3; if (pagine.length > 1) { testo(q.titolo, M, M, S6, 8.5, GRIGIO); linea(M, M + 2.4, L - M, M + 2.4, .2, FILO); y = M + 9; } };
  const spazio = n => { if (y + n > FONDO) nuova(); };
  nuova();
  // Heading
  y += 4;
  for (const r of righe(q.titolo, T7, 25, W)) { testo(r, M, y, T7, 25, INK); y += 9.8; }
  y -= 3.4;
  if (q.sottotitolo) for (const r of righe(q.sottotitolo, S4, 12, W)) { testo(r, M, y + 1, S4, 12, NERO); y += 5.4; }
  y += .6; linea(M, y, L - M, y, .5, INK); y += 5;
  testo([q.autore, `${quante(q)} āsana`, durata(totale(q)), `${String(q.ritmo).replace('.', ',')} s per respiro`].filter(Boolean).join('  ·  '), M, y, M5, 8.2, GRIGIO); y += 4;
  if (q.epigrafe) {
    const larga = W * .62, x = L - M - larga; y += 3;
    for (const r of righe(q.epigrafe, S4, 10, larga)) { spazio(5); testo(r, x, y, S4, 10, NERO); y += 4.6; }
    if (q.fonte) for (const r of righe(q.fonte, S4, 8.6, larga)) { spazio(5); testo(r, L - M, y, S4, 8.6, GRIGIO, 'r'); y += 4.2; }
  }
  const alto = {scheda: {4: 28, 5: 24, 6: 20}[colonne] ?? 24, commentata: 24, figure: {4: 32, 5: 26, 6: 22}[colonne] ?? 26}[formato];
  const testa = (s, dopo) => {
    const note = s.x ? righe(s.x, S4, 9, W) : [];
    spazio(12 + note.length * 4.2 + dopo); y += 7;
    p.push({q: 'p', d: [[M, y - 4.4], [M + 2.6, y - 4.4], [M, y - 1.8]], col: INK});
    const dx = [s.n > 1 ? s.n + ' volte' : '', durata(secondiSezione(s, q.ritmo))].filter(Boolean).join(' · ');
    const lib = W - larghezza(dx, M5, 8.2) - 8; let t = s.t; while (t.length > 4 && larghezza(t, T6, 13.5) > lib) t = t.slice(0, -2) + '…';
    testo(t, M + 4, y, T6, 13.5, NERO); testo(dx, L - M, y, M5, 8.2, INK, 'r'); y += 2; linea(M, y, L - M, y, .2, FILO); y += 1;
    for (const r of note) { y += 4.2; testo(r, M, y, S4, 9, GRIGIO); }
    if (note.length) y += 1.6;
  };
  let n = 0; const dette = new Set();      // the text of a card is printed once, the first time its asana appears
  for (const s of q.sezioni) {
    if (!s.a.length && !s.x) continue;
    if (formato === 'commentata') {
      const blocchi = s.a.map(a => {
        const z = asana(a.k), xt = 36, lt = 62, ln = W - xt - lt - 6;
        const nome = righe(z.n, T6, 11.5, lt), com = righe(z.i, S4, 9, lt), nota = a.n ? righe(a.n, S4, 9.2, ln) : [], c = SCHEDE[a.k], forma = schede && !dette.has(a.k) ? righe(c.c + (c.d ? ' Dṛṣṭi: ' + [...c.d].map(x => DRSTI[x][0]).join(', ') + '.' : ''), S4, 8.6, ln) : [], g = Math.max(9, GLIFI.g[a.k].h * alto / GLIFI.h);
        dette.add(a.k); return {a, nome, com, nota, forma, g, xt, lt, alto: Math.max(g + 4, 5 + nome.length * 4.8 + com.length * 4 + 5, forma.length * 3.9 + nota.length * 4.3 + 5)};
      });
      testa(s, blocchi[0]?.alto ?? 0);
      blocchi.forEach((b, i) => {
        spazio(b.alto); n++;
        testo(String(n), M, y + 5, M5, 7.5, GRIGIO); disegno(b.a.k, M + 20, y + b.alto - 2, alto);
        let t = y + 5; for (const r of b.nome) { testo(r, M + b.xt, t, T6, 11.5, NERO); t += 4.8; } for (const r of b.com) { testo(r, M + b.xt, t - .4, S4, 9, GRIGIO); t += 4; }
        testo(dettaglio(b.a), M + b.xt, t + .2, M5, 8.2, INK);
        b.nota.forEach((r, j) => testo(r, M + b.xt + b.lt + 6, y + 5 + j * 4.3, S4, 9.2, NERO)); b.forma.forEach((r, j) => testo(r, M + b.xt + b.lt + 6, y + 5 + b.nota.length * 4.3 + j * 3.9, S4, 8.6, GRIGIO));
        y += b.alto; if (i < blocchi.length - 1) linea(M, y, L - M, y, .12, FILO);
      });
      continue;
    }
    const lc = W / colonne, file = [];
    for (let i = 0; i < s.a.length; i += colonne) {
      const v = s.a.slice(i, i + colonne).map(a => {
        const c = colonne === 6 ? 8.2 : 9;
        return formato === 'figure' ? {a, nome: [], nota: [], det: [(a.u === 'v' ? tempo(a) : a.u === 'm' ? tempo(a) : String(a.r)) + (a.l === 'n' ? '' : ' · ' + LATI[a.l])], c}
          : {a, nome: righe(asana(a.k).n, T6, c, lc - 4), det: larghezza(dettaglio(a), M5, 7) > lc - 2 ? dettaglio(a).split(' · ') : [dettaglio(a)], nota: a.n ? righe(a.n, S4, 7.6, lc - 4) : [], c};
      });
      const g = Math.max(...v.map(b => GLIFI.g[b.a.k].h)) * alto / GLIFI.h, sotto = Math.max(...v.map(b => b.nome.length * 3.7 + b.det.length * 3.1 + b.nota.length * 3.3));
      file.push({v, g, alto: g + sotto + 9});
    }
    testa(s, file[0]?.alto ?? 0);
    for (const r of file) {
      spazio(r.alto); const base = y + 4 + r.g;
      r.v.forEach((b, i) => {
        const x = M + lc * (i + .5); n++; disegno(b.a.k, x, base, alto); let t = base + 4.6;
        if (formato !== 'figure') testo(String(n), M + lc * i + 1, base - r.g + 1.6, M5, 6.6, GRIGIO);
        for (const w of b.nome) { testo(w, x, t, T6, b.c, NERO, 'c'); t += 3.7; } for (const w of b.det) { testo(w, x, t, M5, 7, INK, 'c'); t += 3.1; } for (const w of b.nota) { testo(w, x, t + .2, S4, 7.6, GRIGIO, 'c'); t += 3.3; }
      });
      y += r.alto;
    }
  }
  if (q.nota) { const r = righe(q.nota, S4, 10, W); spazio(Math.min(r.length, 6) * 4.8 + 9); y += 6; linea(M, y, L - M, y, .2, FILO); y += 5.5; for (const w of r) { spazio(5); testo(w, M, y, S4, 10, NERO); y += 4.8; } }
  pagine.forEach((g, i) => { p = g; testo(NOME, M, A - 9, M5, 7, GRIGIO); testo(`${i + 1} / ${pagine.length}`, L - M, A - 9, M5, 7, GRIGIO, 'r'); });
  return {pagine, L, A};
}
const FAMIGLIA = {title: 'Vidya Title', sans: 'Vidya Sans', mono: 'Vidya Mono'};
export const svg = ({pagine, L, A}) => pagine.map((segni, i) => disegna(el('svg', {viewBox: `0 0 ${L} ${A}`, role: 'img', class: L > A ? 'wide' : 'tall', 'aria-label': `Pagina ${i + 1} di ${pagine.length}`}), segni));
export function disegna(e, segni) {
    for (const m of segni) {
      if (m.q === 't') { const [, f, w] = m.f.split('-'); const t = el('text', {x: m.x, y: m.y, 'font-family': FAMIGLIA[f], 'font-weight': w, 'font-size': m.c * PT, fill: m.col}); t.textContent = m.t; e.append(t); }
      else if (m.q === 'l') e.append(el('line', {x1: m.x1, y1: m.y1, x2: m.x2, y2: m.y2, stroke: m.col, 'stroke-width': m.w}));
      else if (m.q === 'o') e.append(el('path', {d: 'M' + m.d.map(v => v.map(x => x.toFixed(2)).join(' ')).join('L'), fill: 'none', stroke: m.col, 'stroke-width': m.w, 'stroke-linejoin': 'round'}));
      else if (m.q === 'p') e.append(el('path', {d: 'M' + m.d.map(v => v.join(' ')).join('L') + 'Z', fill: m.col}));
      else {
        const g = GLIFI.g[m.k], x = el('g', {transform: `translate(${m.x} ${m.y}) scale(${m.z})`});
        if (g.b) x.append(el('path', m.col[0] === '#' ? {d: g.b, fill: chiaro(m.col)} : {d: g.b, fill: m.col, 'fill-opacity': '.5'})); if (m.n !== undefined) x.dataset.n = m.n; if (g.a) x.append(el('path', {d: g.a, fill: m.col}));
        e.append(x);
      }
    }
    return e;
}
// The lighter tone of the far side, as a full colour: it prints the same everywhere.
export const chiaro = c => '#' + [1, 3, 5].map(i => Math.round((parseInt(c.slice(i, i + 2), 16) + 255) / 2).toString(16).padStart(2, '0')).join('');
