// The drawings of the four readings. Each returns {host, illumina(n), punto(t)?, dati}: n is the place of the asana.
import {h, s as el} from './dom.mjs';
import {GLIFI, asana, durata} from './sequenza.mjs';
import {battute} from './foglio.mjs';
import * as L from './letture.mjs';
const it = (x, d = 0) => x.toLocaleString('it-IT', {maximumFractionDigits: d, minimumFractionDigits: 0});
const TONO = {fisica: 'var(--fisica)', chimica: 'var(--chimica)', matematica: 'var(--matematica)', informatica: 'var(--informatica)'};
const testo = (x, y, t, c, col = 'var(--ink)', al = 'middle', f = 'Vidya Title') => el('text', {x, y, 'font-size': c <= 2.3 ? c * 1.2 : c, fill: col, 'text-anchor': al, 'font-family': f, 'font-weight': f === 'Vidya Title' ? 600 : 500}, t);
function figura(k, x, base, alto, col = 'var(--gold)') { const g = GLIFI.g[k], z = alto / GLIFI.h, e = el('g', {transform: `translate(${x} ${base}) scale(${z})`, fill: col}); if (g.b) e.append(el('path', {d: g.b, 'fill-opacity': '.5'})); e.append(el('path', {d: g.a})); return e; }
function parole(t, max) { const o = ['']; for (const w of t.split(' ')) if ((o.at(-1) + ' ' + w).trim().length <= max) o[o.length - 1] = (o.at(-1) + ' ' + w).trim(); else o.push(w); return o.filter(Boolean).slice(0, 3); }
function scena(w, alto, scala, nome, classe = 'score') {
  const svg = el('svg', {viewBox: `0 0 ${w} ${alto}`, width: w * scala, height: alto * scala}), host = h('div', {class: classe, role: 'img', tabindex: 0, 'aria-label': nome}, svg);
  return {svg, host, centra: (x, segui) => { if (segui && host.scrollWidth > host.clientWidth + 4) host.scrollTo({left: x * scala - host.clientWidth / 2, behavior: segui === true ? 'smooth' : segui}); }};
}
const voci = q => battute(q).filter(e => L.MECC[e.a.k]).reduce((o, e) => { e.x = (o.at(-1)?.fine ?? 0) + e.w / 2; e.fine = (o.at(-1)?.fine ?? 0) + e.w; o.push(e); return o; }, []);

/* ---------- motion: potential energy along the sequence ---------- */
export function energia(q, {scala = 3.6, ciclo} = {}) {
  const v = voci(q), W = v.at(-1).fine, K = .62, SU = 34, base = SU + 67 * K, y = x => base - x * K, m = L.moto(q), alto = base + 27, {svg, host, centra} = scena(W + 26, alto, scala, `Energia potenziale lungo la sequenza, da ${it(L.joule(m.min))} a ${it(L.joule(m.max))} joule`);
  const luce = el('rect', {class: 'here', y: 1, height: alto - 2, width: 0, x: 0}), segno = el('circle', {class: 'mark f', r: 1.2, cx: -9, cy: 0});
  svg.append(luce); for (const [q, t] of [[57, 'in piedi'], [20, 'seduti'], [6.4, 'distesi']]) svg.append(el('line', {x1: 0, x2: W, y1: y(q), y2: y(q), stroke: 'var(--line-2)', 'stroke-width': .2, 'stroke-dasharray': '1 1.4'}), testo(W + 1.6, y(q) + .7, `${t}, ${it(L.joule(q))} J`, 2, 'var(--muted)', 'start', 'Vidya Mono'));
  // Between two asanas the true path is known only for the salutation; elsewhere the curve is a plain join.
  const quota = x => { let i = v.findIndex(e => x <= e.x); if (i === 0) return L.MECC[v[0].a.k][0]; if (i < 0) return L.MECC[v.at(-1).a.k][0]; const a = v[i - 1], b = v[i];
    if (ciclo) { const [fine, inizio] = ciclo.fasi[i - 1], u = (x - a.x) / (b.x - a.x), t = (inizio + u * (fine - inizio)) / ciclo.t * L.MOTO.length, j = Math.floor(t), r = t - j, N = L.MOTO.length; return L.MOTO[j % N] * (1 - r) + L.MOTO[(j + 1) % N] * r; }
    const p = a.liv ? 0 : a.w / 2 - 4, d = b.liv ? 0 : b.w / 2 - 4, u = Math.min(1, Math.max(0, (x - a.x - p) / (b.x - a.x - p - d))); return L.MECC[a.a.k][0] + (L.MECC[b.a.k][0] - L.MECC[a.a.k][0]) * (.5 - .5 * Math.cos(Math.PI * u)); };
  let d = ''; for (let x = 0; x <= W; x += .4) d += `${d ? 'L' : 'M'}${x.toFixed(1)} ${y(quota(x)).toFixed(2)}`;
  svg.append(el('path', {d: d + `L${W} ${base}L0 ${base}Z`, fill: TONO.fisica, 'fill-opacity': .1}), el('path', {d, fill: 'none', stroke: TONO.fisica, 'stroke-width': .5, 'stroke-linejoin': 'round'}), el('line', {x1: 0, x2: W, y1: base, y2: base, stroke: 'var(--edge)', 'stroke-width': .35}));
  // Bend of the spine: above the line in extension, below in flexion.
  const zero = base + 12; svg.append(el('line', {x1: 0, x2: W, y1: zero, y2: zero, stroke: 'var(--line-2)', 'stroke-width': .2}));
  v.forEach(e => { const [q0, c] = L.MECC[e.a.k], z = c / 140 * 9; svg.append(figura(e.a.k, e.x, y(q0) - 1, 22), testo(e.x, y(q0) + 3.4, it(L.joule(q0)), 2, TONO.fisica, 'middle', 'Vidya Mono')); if (Math.abs(c) > 4) svg.append(el('rect', {x: e.x - 3, width: 6, y: z > 0 ? zero - z : zero, height: Math.abs(z), fill: c > 0 ? TONO.fisica : 'var(--edge)', 'fill-opacity': .75})); if (Math.abs(c) > 4) svg.append(testo(e.x, c > 0 ? zero + 3 : zero - 1.2, `${c > 0 ? '+' : '−'}${Math.abs(c)}°`, 1.9, 'var(--muted)', 'middle', 'Vidya Mono')); });
  svg.append(testo(1, base + 25.4, 'curvatura della schiena: sopra estensione, sotto flessione', 1.9, 'var(--muted)', 'start', 'Vidya Mono'), segno);
  return {host, illumina(n, segui) { const e = v[n]; if (!e) return; luce.setAttribute('x', e.x - e.w / 2); luce.setAttribute('width', e.w); centra(e.x, segui); }, punto(n, u) { const a = v[n], b = v[n + 1] ?? a, x = a.x + (b.x - a.x) * u; segno.setAttribute('cx', x); segno.setAttribute('cy', y(quota(x))); },
    dati: [['Escursione', `${it(L.joule(m.max - m.min))} J`, `${it(m.max - m.min)} per cento della statura`], ['Lavoro contro la gravità', `${it(L.joule(m.su))} J`, 'somma delle risalite fra una posizione e la successiva, ripetizioni comprese'], ['Curvatura media', `${m.curva >= .5 ? '+' : m.curva <= -.5 ? '−' : ''}${it(Math.abs(m.curva))}°`, m.curva > 5 ? 'prevale l’estensione' : m.curva < -5 ? 'prevale la flessione' : 'estensione e flessione si compensano'], ['Torsione netta', `${it(Math.abs(m.giro))}°`, m.giro ? 'un lato riceve più dell’altro' : 'destra e sinistra si annullano']]};
}
// Phase portrait of the salutation: height of the centre of mass and its speed. A practice that repeats is a closed orbit.
export function orbita(ciclo, lato = 300) {
  // The samples are smoothed over about one second and refined, so that the speed is not the noise of the sampling.
  const Z = L.MOTO.length, K = 5, N = Z * K, nucleo = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(i => [i, Math.exp(-i * i / 6)]), somma = nucleo.reduce((s, x) => s + x[1], 0), H = L.MOTO.map((_, i) => nucleo.reduce((s, [d, p]) => s + p * L.MOTO[(i + d + Z) % Z], 0) / somma);
  const M = Array.from({length: N}, (_, n) => { const i = Math.floor(n / K), u = n / K - i, [a, b, c, d] = [-1, 0, 1, 2].map(j => H[(i + j + Z) % Z]); return .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3); }), dt = ciclo.t / N, lis = M.map((_, i) => (M[(i + 3) % N] - M[(i - 3 + N) % N]) / (6 * dt)), V = Math.max(...lis.map(Math.abs)) * 1.12;
  const X = a => 8 + (a - 10) / 55 * 84, Y = b => 50 - b / V * 42, svg = el('svg', {viewBox: '0 0 100 100', width: lato, height: lato, role: 'img', 'aria-label': 'Orbita del saluto al sole nello spazio delle fasi'}); let d = ''; for (let i = 0; i < N; i++) d += `${d ? 'L' : 'M'}${X(M[i]).toFixed(2)} ${Y(lis[i]).toFixed(2)}`;
  const p = el('circle', {r: 1.7, class: 'mark f', cx: X(M[0]), cy: Y(lis[0])});
  svg.append(el('line', {x1: 6, x2: 96, y1: 50, y2: 50, stroke: 'var(--line-2)', 'stroke-width': .3}), testo(99, 47.5, 'altezza', 3.2, 'var(--muted)', 'end', 'Vidya Mono'), testo(8, 6, 'velocità verso l’alto', 3.2, 'var(--muted)', 'start', 'Vidya Mono'), testo(8, 97, 'velocità verso il basso', 3.2, 'var(--muted)', 'start', 'Vidya Mono'), el('path', {d: d + 'Z', fill: TONO.fisica, 'fill-opacity': .07, stroke: TONO.fisica, 'stroke-width': .6, 'stroke-linejoin': 'round'}), p);
  return {svg, a(t) { const f = (t % ciclo.t) / dt, i = Math.floor(f) % N, u = f - Math.floor(f), j = (i + 1) % N; p.setAttribute('cx', X(M[i] * (1 - u) + M[j] * u)); p.setAttribute('cy', Y(lis[i] * (1 - u) + lis[j] * u)); }};
}

/* ---------- molecule: the chain folded on itself ---------- */
export function molecola(q, {scala = 3.6} = {}) {
  const v = L.una(q), k = v.map(e => e.a.k), n = k.length, cp = L.piega(k), f = L.forcina(cp, n), compagno = new Map(cp.flatMap(([i, j]) => [[i, j], [j, i]])), iso = L.isomeri(q);
  const dati = [['Formula grezza', h('span', {class: 'formula'}, L.formula(q).flatMap(([s, x]) => [s, x > 1 ? h('sub', {}, String(x)) : ''])), 'un simbolo per famiglia, con le ripetizioni'], ['Coppie', String(cp.length), cp.length ? `${n - 2 * cp.length} posizioni restano libere` : 'nessuna āsana torna a distanza sufficiente'], ['Isomeri', iso > 6 ? h('span', {}, '10', h('sup', {}, it(iso))) : it(10 ** iso), 'ordini diversi delle stesse āsana']];
  if (f) {                             // hairpin: two strands and a loop
    const G = 27, A = 23, X = i => 16 + i * G, alto = 82, ys = 28, yg = 70, cx = X(f.gambo - 1) + 17, r = f.ansa, W = cx + 58, {svg, host, centra} = scena(W, alto, scala, `Forcina con ${f.gambo} coppie e un’ansa di ${f.ansa}`), pos = [];
    for (let i = 0; i < n; i++) if (i < f.gambo) pos.push([X(i), ys]); else if (i >= n - f.gambo) pos.push([X(n - 1 - i), yg]); else { const a = -Math.PI / 2 + Math.PI * (i - f.gambo + .5) / r; pos.push([cx + 26 * Math.cos(a), 49 + 26 * Math.sin(a) + 4]); }
    const luci = pos.map(([x, y]) => el('circle', {cx: x, cy: y - 10, r: 12.5, class: 'node', fill: TONO.chimica, 'fill-opacity': 0}));
    cp.forEach(([i, j]) => { for (const o of [-1.2, 1.2]) svg.append(el('line', {x1: pos[i][0] + o, x2: pos[j][0] + o, y1: ys + 5.6, y2: yg - A - .5, stroke: TONO.chimica, 'stroke-width': .6})); });
    svg.append(el('path', {d: 'M' + pos.map(([x, y]) => `${x} ${y + 1.2}`).join('L'), fill: 'none', stroke: 'var(--edge)', 'stroke-width': .5, 'stroke-linejoin': 'round'}), ...luci);
    pos.forEach(([x, y], i) => { svg.append(figura(k[i], x, y, A, compagno.has(i) ? 'var(--gold)' : TONO.chimica)); const giu = i >= n - f.gambo || i >= f.gambo, t = parole(asana(k[i]).n, 16); t.forEach((w, j) => svg.append(testo(x, y + 4 + j * 2.6, w, 2, 'var(--soft)'))); });
    svg.append(testo(2, ys - 23, '5′', 3, 'var(--muted)', 'start', 'Vidya Mono'), testo(2, yg + 10, '3′', 3, 'var(--muted)', 'start', 'Vidya Mono'));
    return {host, illumina(m, segui) { luci.forEach((c, i) => c.setAttribute('fill-opacity', i === m ? .32 : i === compagno.get(m) ? .16 : 0)); if (pos[m]) centra(pos[m][0], segui); }, dati};
  }
  const P = n > 45 ? 15 : 21, W = n * P + 4, X = i => 2 + P * (i + .5), lungo = Math.max(1, ...cp.map(([i, j]) => j - i)), prof = cp.length ? Math.min(46, lungo * P * .24) : 0, base = prof + 24, alto = base + 12, {svg, host, centra} = scena(W, alto, scala, `Catena di ${n} āsana con ${cp.length} coppie`), archi = cp.map(([i, j]) => { const r = prof * (j - i) / lungo; return el('path', {d: `M${X(i)} ${base - 19}C${X(i)} ${base - 19 - r * 1.33} ${X(j)} ${base - 19 - r * 1.33} ${X(j)} ${base - 19}`, fill: 'none', stroke: TONO.chimica, 'stroke-width': .5, 'stroke-opacity': .8}); }), luce = el('rect', {class: 'here', y: 1, height: alto - 2, width: P, x: -99});
  svg.append(luce, ...archi, el('line', {x1: X(0), x2: X(n - 1), y1: base + 1.4, y2: base + 1.4, stroke: 'var(--edge)', 'stroke-width': .4}));
  k.forEach((x, i) => { svg.append(figura(x, X(i), base, P * .85, compagno.has(i) ? 'var(--gold)' : 'var(--spento)')); if (P > 18) parole(asana(x).n, 14).forEach((w, j) => svg.append(testo(X(i), base + 4.4 + j * 2.5, w, 1.85, 'var(--soft)'))); });
  return {host, illumina(m, segui) { luce.setAttribute('x', X(m) - P / 2); archi.forEach((a, i) => a.setAttribute('stroke-width', cp[i].includes(m) ? 1.3 : .5)); centra(X(m), segui); }, dati};
}

/* ---------- proof: premises above, conclusion below, as in natural deduction ---------- */
export function prova(q, {scala = 3.6, essenziale = false} = {}) {
  const p = L.prova(q), n = p.righe.length, si = i => !essenziale || p.tesi < 0 || p.minima.has(i), posto = new Map(p.righe.map((_, i) => i).filter(si).map((i, j) => [i, j])), P = n > 45 && !essenziale ? 23 : 26, A = 18, W = posto.size * P + 4, X = i => 2 + P * (posto.get(i) + .5), C = TONO.matematica, corsie = [];
  // Each column holds one figure, so a line that runs down its own column and across between two levels meets no figure.
  // Lines towards different conclusions of the same level run on different lanes.
  const corsia = p.righe.map((r, i) => { if (!r.liv || !si(i)) return 0; const a = Math.min(...r.da) - .4, b = i + .4, v = corsie[r.liv] ??= []; let k = v.findIndex(o => o.every(([x, y]) => b < x || a > y)); if (k < 0) k = v.push([]) - 1; v[k].push([a, b]); return k; });
  const terra = [A + 4]; for (let l = 1; l <= p.alto; l++) terra[l] = terra[l - 1] + 11 + 4 + (corsie[l]?.length ?? 0) * 2 + 2 + A; const Y = i => terra[p.righe[i].liv], alto = terra[p.alto] + 13;
  const {svg, host, centra} = scena(W, alto, scala, p.tesi < 0 ? `${n} posizioni assunte, nessuna derivata` : `Derivazione di ${asana(p.righe[p.tesi].k).n} in ${p.alto} passaggi`), luce = el('rect', {class: 'here', y: 1, height: alto - 2, width: P, x: -99}); svg.append(luce);
  const archi = p.righe.flatMap((r, i) => (si(i) ? r.da : []).map(j => { const x0 = X(j), y0 = Y(j) + 11.4, x1 = X(i), y1 = Y(i) - A - 1.6, y = y1 - 2 - corsia[i] * 2, forte = p.minima.has(i); return {i, forte, e: el('path', {d: `M${x0} ${y0}V${y - 1}Q${x0} ${y} ${x0 + 1} ${y}H${x1 - 1}Q${x1} ${y} ${x1} ${y + 1}V${y1}`, fill: 'none', stroke: C, 'stroke-width': forte ? .75 : .35, 'stroke-opacity': forte ? .95 : .55})}; }));
  svg.append(...archi.filter(a => !a.forte).map(a => a.e), ...archi.filter(a => a.forte).map(a => a.e));
  p.righe.forEach((r, i) => { if (!si(i)) return; const x = X(i), y = Y(i), t = parole(asana(r.k).n, 15).slice(0, 2); if (r.liv) svg.append(el('line', {x1: x - P * .36, x2: x + P * .36, y1: y - A - 1.6, y2: y - A - 1.6, stroke: C, 'stroke-width': .4})); svg.append(figura(r.k, x, y, A, i === p.tesi ? C : p.minima.has(i) || p.tesi < 0 ? 'var(--gold)' : 'var(--spento)')); t.forEach((w, j) => svg.append(testo(x, y + 3.2 + j * 2.7, w, 2, 'var(--soft)'))); svg.append(testo(x, y + 3.4 + t.length * 2.7, `${i + 1}. ${r.da.length ? 'da ' + r.da.map(j => j + 1).join(', ') : 'assunta'}`, 1.9, r.da.length ? C : 'var(--muted)', 'middle', 'Vidya Mono')); });
  if (p.tesi >= 0) host.dataset.centro = Math.round((X(Math.min(...p.minima)) + X(p.tesi)) / 2 * scala);   // where the page opens
  const z = p.tesi < 0 ? '' : asana(p.righe[p.tesi].k).n;
  return {host, illumina(m, segui) { const i = p.passi[m]; if (!posto.has(i)) return; luce.setAttribute('x', X(i) - P / 2); archi.forEach(a => a.e.setAttribute('stroke-width', a.i === i ? 1.4 : a.forte ? .75 : .35)); centra(X(i), segui); },
    dati: [['Tesi', z || 'nessuna', z ? `la posizione più profonda: ${p.alto === 1 ? 'un passaggio' : p.alto + ' passaggi'} dalle ipotesi` : 'ogni posizione è assunta'], ...(z ? [['Dimostrazione minima', `${p.minima.size} āsana`, `la tesi e le posizioni da cui dipende, su ${n} diverse`]] : []), ['Derivate', String(n - p.assunte), `le altre ${p.assunte} sono assunte`], ['Premesse in ritardo', String(p.tardi), p.tardi ? 'preparazioni che arrivano dopo la posizione che le richiede' : 'nessuna preparazione arriva dopo']]};
}
// A theorem on the salutation itself: the differences of height telescope and the sum closes at zero.
export function telescopio(q, {scala = 3.6} = {}) {
  const v = L.una(q), s = L.somme(q), n = v.length, P = 25, W = n * P + 16, X = i => 14 + P * (i + .5), K = .62, SU = 25, zero = SU + Math.max(...s.map(x => x.s)) * K + 1, y = x => zero - x * K, fondo = y(Math.min(...s.map(x => x.s))), T = fondo + 7, alto = T + 15, C = TONO.matematica, {svg, host, centra} = scena(W, alto, scala, 'Somma telescopica delle differenze di altezza: torna a zero'), num = x => (x > 0 ? '+' : x < 0 ? '−' : '') + it(Math.abs(x), 1);
  const luce = el('rect', {class: 'here', y: 1, height: alto - 2, width: P, x: -99}); svg.append(luce, el('line', {x1: 14, x2: W, y1: zero, y2: zero, stroke: 'var(--line-2)', 'stroke-width': .3, 'stroke-dasharray': '1 1.4'}));
  const barre = s.map((x, i) => i ? el('line', {x1: X(i) - P / 2, x2: X(i) - P / 2, y1: y(s[i - 1].s), y2: y(x.s), stroke: C, 'stroke-width': 1.1}) : null), piani = s.map((x, i) => el('line', {x1: X(i) - P / 2, x2: X(i) + P / 2, y1: y(x.s), y2: y(x.s), stroke: C, 'stroke-width': .5}));
  svg.append(...piani, ...barre.filter(Boolean)); [['n', 2], ['Δh', 6], ['S', 10]].forEach(([t, d]) => svg.append(testo(2, T + d, t, 2.4, 'var(--muted)', 'start', 'Vidya Mono')));
  s.forEach((x, i) => svg.append(figura(v[i].a.k, X(i), y(x.s) - .6, 22), testo(X(i), T + 2, String(i), 2.1, 'var(--muted)', 'middle', 'Vidya Mono'), testo(X(i), T + 6, i ? num(x.d) : '', 2.1, 'var(--soft)', 'middle', 'Vidya Mono'), testo(X(i), T + 10, num(x.s) || '0', 2.3, C, 'middle', 'Vidya Mono')));
  return {host, illumina(m, segui) { luce.setAttribute('x', X(m) - P / 2); barre.forEach((b, i) => b?.setAttribute('stroke-width', i === m ? 2 : 1.1)); centra(X(m), segui); }};
}

/* ---------- message: the sequence as a string and its automaton ---------- */
export function automa(q, {lato = 420} = {}) {
  const d = L.distesa(q).map(a => a.k), nodi = [...new Set(d)], N = nodi.length, archi = L.passaggi(d), max = Math.max(1, ...archi.map(a => a[2])), R = 78, svg = el('svg', {viewBox: '-100 -100 200 200', width: lato, height: lato}), pos = new Map(nodi.map((k, i) => { const a = 2 * Math.PI * i / N - Math.PI / 2; return [k, [R * Math.cos(a), R * Math.sin(a)]]; })), g = N <= 12 ? 25 : N <= 20 ? 19 : N <= 34 ? 13 : 8, id = 'fr' + Math.random().toString(36).slice(2, 7);
  svg.append(el('defs', {}, el('marker', {id, viewBox: '0 0 6 6', refX: 5, refY: 3, markerWidth: 3.4, markerHeight: 3.4, orient: 'auto-start-reverse'}, el('path', {d: 'M0 0L6 3L0 6Z', fill: TONO.informatica}))));
  const linee = archi.map(([a, b, n]) => { const [x0, y0] = pos.get(a), [x1, y1] = pos.get(b), l = Math.hypot(x1 - x0, y1 - y0) || 1, r = g * .62, u = (x1 - x0) / l, w = (y1 - y0) / l, cx = (x0 + x1) / 2 * .62 - w * l * .1, cy = (y0 + y1) / 2 * .62 + u * l * .1; if (a === b) return el('path', {d: '', fill: 'none'}); const p = (x, y) => { const k = Math.hypot(cx - x, cy - y) || 1; return [x + (cx - x) / k * r, y + (cy - y) / k * r]; }, [ax, ay] = p(x0, y0), [bx, by] = p(x1, y1); return el('path', {d: `M${ax.toFixed(1)} ${ay.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`, fill: 'none', stroke: TONO.informatica, 'stroke-width': .35 + 1.5 * n / max, 'stroke-opacity': .3 + .5 * n / max, 'marker-end': `url(#${id})`}); });
  const cerchi = new Map(nodi.map(k => { const [x, y] = pos.get(k); return [k, el('circle', {cx: x, cy: y, r: g * .56, fill: 'var(--deep)', stroke: 'var(--edge)', 'stroke-width': .5})]; })); svg.append(...linee, ...cerchi.values()); nodi.forEach(k => { const [x, y] = pos.get(k), e = figura(k, x, y + Math.min(g * .42, GLIFI.g[k].h * g * .8 / GLIFI.h / 2), g * .8); e.append(el('title', {}, asana(k).n)); svg.append(e); });
  const H = L.entropia(d), Hm = Math.log2(N), frasi = d.length <= 200 ? L.frasi(d) : null, m = L.motivo(d), v = L.una(q).map(e => e.a.k);
  return {host: h('div', {class: 'graph', role: 'img', 'aria-label': `Automa con ${N} stati e ${archi.length} passaggi`}, svg), illumina(n) { cerchi.forEach((c, k) => { c.setAttribute('stroke', k === v[n] ? TONO.informatica : 'var(--edge)'); c.setAttribute('stroke-width', k === v[n] ? 2 : .5); }); },
    dati: [['Alfabeto', `${N} simboli`, `${d.length} passi eseguiti, ${archi.length} passaggi diversi`], ['Entropia', `${it(H, 2)} bit`, `per posizione; il massimo, con questo alfabeto, è ${it(Hm, 2)}`], ...(frasi ? [['Frasi nuove', String(frasi), `di Lempel e Ziv, su ${d.length} passi: ${frasi / d.length < .4 ? 'molto si ripete' : frasi / d.length < .8 ? 'qualcosa si ripete' : 'quasi nulla si ripete'}`]] : []), ['Motivo', m ? `${m.chiavi.length} āsana, ${m.dove.length} volte` : 'nessuno', m ? 'il passaggio la cui ripetizione fa risparmiare di più' : 'nessun passaggio di due o più āsana ritorna']]};
}
export const tabella = dati => h('dl', {class: 'readouts'}, dati.map(([t, v, n]) => h('div', {}, h('dt', {}, t), h('dd', {}, v), h('dd', {class: 'n'}, n))));
