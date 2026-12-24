// The page of the document. It produces lists of marks in millimetres; svg() draws them on screen and
// pdf.mjs writes them in the file, with the same measures of the same typefaces.
import {GLIFI, SCHEDE, DRSTI, asana, dettaglio, tempo, LATI, durata, totale, quante, secondiSezione} from './sequenza.mjs';
import {s as el} from './dom.mjs';
import {NOME} from './config.mjs';
export let METRICHE;
export async function caricaMetriche(base = 'assets/') { METRICHE ??= await (await fetch(base + 'fonts/metriche.json')).json(); }
export const FORMATI = {scheda: 'Scheda a griglia', commentata: 'Sequenza commentata', figure: 'Solo figure'};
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
export function impagina(q, {formato = 'scheda', colonne = 5, inchiostro = 'terra', schede = true} = {}) {
  const INK = INCHIOSTRI[inchiostro]?.[1] ?? INCHIOSTRI.terra[1], NERO = '#1c1a16', GRIGIO = '#5d564a', FILO = '#cfc6b4';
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
export function svg({pagine, L, A}) {
  return pagine.map((segni, i) => {
    const e = el('svg', {viewBox: `0 0 ${L} ${A}`, role: 'img', 'aria-label': `Pagina ${i + 1} di ${pagine.length}`});
    for (const m of segni) {
      if (m.q === 't') { const [, f, w] = m.f.split('-'); const t = el('text', {x: m.x, y: m.y, 'font-family': FAMIGLIA[f], 'font-weight': w, 'font-size': m.c * PT, fill: m.col}); t.textContent = m.t; e.append(t); }
      else if (m.q === 'l') e.append(el('line', {x1: m.x1, y1: m.y1, x2: m.x2, y2: m.y2, stroke: m.col, 'stroke-width': m.w}));
      else if (m.q === 'p') e.append(el('path', {d: 'M' + m.d.map(v => v.join(' ')).join('L') + 'Z', fill: m.col}));
      else {
        const g = GLIFI.g[m.k], x = el('g', {transform: `translate(${m.x} ${m.y}) scale(${m.z})`});
        if (g.b) x.append(el('path', {d: g.b, fill: chiaro(m.col)})); if (g.a) x.append(el('path', {d: g.a, fill: m.col}));
        e.append(x);
      }
    }
    return e;
  });
}
// The lighter tone of the far side, as a full colour: it prints the same everywhere.
export const chiaro = c => '#' + [1, 3, 5].map(i => Math.round((parseInt(c.slice(i, i + 2), 16) + 255) / 2).toString(16).padStart(2, '0')).join('');
