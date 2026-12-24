// More experiments: theoretical computer science, sequences, chains. Same rules as esperimenti.mjs.
import {h, s as el, glifo} from './dom.mjs';
import {BLOCCHI} from './blocchi.mjs';
import {GLIFI, asana, voce} from './sequenza.mjs';
import {una, MECC} from './letture.mjs';
import {it, quieto, cursore, tasto, scritta, anima, pannello} from './esperimenti.mjs';
// A drawing centred on a point.
const sagomina = (k, x, y, alto, col = 'var(--gold)') => { const G = GLIFI.g[k], z = alto / GLIFI.h, e = el('g', {transform: `translate(${x.toFixed(1)} ${(y + G.h * z / 2).toFixed(1)}) scale(${z.toFixed(4)})`, fill: col}); if (G.b) e.append(el('path', {d: G.b, 'fill-opacity': .5})); e.append(el('path', {d: G.a})); return e; };

/* ---------- tipping ---------- */
export const critico = (b, a) => Math.atan(b / (2 * a)) * 180 / Math.PI;
function appoggio() {
  const svg = el('svg', {viewBox: '0 0 260 132', role: 'img', 'aria-label': 'Un corpo rigido inclinato sul bordo della base'}), nota = h('p', {class: 'reading-line', role: 'status'}), PRE = [['vrksasana', 10, 'Su un piede'], ['tadasana', 20, 'Piedi uniti'], ['prasarita-padottanasana-a', 110, 'Gambe larghe']];
  const mostra = () => { const b = B.v, a = A.v, t = T.v * Math.PI / 180, s = .5, px = 150, py = 122, R = (x, y) => [px + (x * Math.cos(t) + y * Math.sin(t)) * s, py - (-x * Math.sin(t) + y * Math.cos(t)) * s], c = R(-b / 2, a), fuori = c[0] > px + 1e-9, sale = Math.hypot(a, b / 2) - a;
    svg.replaceChildren(el('line', {x1: 6, x2: 254, y1: py + .6, y2: py + .6, stroke: 'var(--edge)', 'stroke-width': .6}), el('line', {x1: px - b * s, x2: px, y1: py + 2.6, y2: py + 2.6, stroke: 'var(--gold)', 'stroke-width': 2}), el('polygon', {points: [R(0, 0), R(-b, 0), R(-b, 2 * a), R(0, 2 * a)].map(p => p.map(x => x.toFixed(1)).join(',')).join(' '), fill: 'var(--campo)', 'fill-opacity': .12, stroke: 'var(--campo)', 'stroke-width': 1}), el('line', {x1: c[0], x2: c[0], y1: c[1], y2: py, stroke: fuori ? 'var(--red)' : 'var(--bright)', 'stroke-width': .8, 'stroke-dasharray': '2 2'}), el('circle', {cx: c[0], cy: c[1], r: 2.6, fill: fuori ? 'var(--red)' : 'var(--bright)'}));
    nota.textContent = `Angolo critico ${it(critico(b, a), 1)}°. Con un’inclinazione di ${T.v}° la verticale del baricentro cade ${fuori ? 'fuori dalla base: il corpo si rovescia' : 'dentro la base: il corpo torna in piedi'}. Per rovesciarlo il baricentro deve salire di ${it(sale, 1)} centimetri, cioè ${it(70 * 9.80665 * sale / 100)} joule per 70 chili.`; };
  const B = cursore('Larghezza della base', {min: 5, max: 120, passo: 5, v: 20, mostra: x => x + ' cm', cambia: () => mostra()}), A = cursore('Altezza del baricentro', {min: 20, max: 110, v: 100, mostra: x => x + ' cm', cambia: () => mostra()}), T = cursore('Inclinazione', {min: 0, max: 60, v: 4, mostra: x => x + '°', cambia: () => mostra()});
  mostra(); return pannello(svg, [h('div', {class: 'chips', role: 'group', 'aria-label': 'Esempi'}, PRE.map(([k, b, t]) => h('button', {type: 'button', onclick: () => { B.metti(b); A.metti(Math.round(MECC[k][0] * 1.75)); mostra(); }}, t))), B.host, A.host, T.host], [nota, h('p', {class: 'note'}, 'Negli esempi l’altezza del baricentro viene dal modello del corpo, per una statura di 1,75 metri; la larghezza della base è indicativa. In oro la base.')]);
}

/* ---------- from uranium to lead ---------- */
const SIMB = ['Os', 'Ir', 'Pt', 'Au', 'Hg', 'Tl', 'Pb', 'Bi', 'Po', 'At', 'Rn', 'Fr', 'Ra', 'Ac', 'Th', 'Pa', 'U', 'Np', 'Pu', 'Am', 'Cm', 'Bk', 'Cf'];   // from Z = 76
export const URANIO = 'abbaaaaabbabba';
export const nuclei = passi => { let Z = 92, A = 238; const o = [[Z, A]]; for (const p of passi) { if (p === 'a') { Z -= 2; A -= 4; } else Z += 1; o.push([Z, A]); } return o; };
function uranio() {
  const svg = el('svg', {viewBox: '0 0 260 130', class: 'few', role: 'img', 'aria-label': 'La catena di decadimenti nel piano di protoni e nucleoni'}), nota = h('p', {class: 'reading-line', role: 'status'}); let ordine = URANIO;
  const mostra = () => { const n = P.v, v = nuclei(ordine), zs = v.map(x => x[0]), z0 = Math.min(...zs) - 1, z1 = Math.max(...zs) + 1, X = z => 26 + (z - z0) / (z1 - z0) * 222, Y = a => 14 + (238 - a) / 32 * 100, largo = z1 - z0 <= 14, nome = ([z, a]) => `${SIMB[z - 76]}-${a}`, na = [...ordine.slice(0, n)].filter(x => x === 'a').length;
    svg.replaceChildren(...[238, 230, 222, 214, 206].flatMap(a => [el('line', {x1: 22, x2: 252, y1: Y(a), y2: Y(a), stroke: 'var(--line)', 'stroke-width': .3}), scritta(3, Y(a) + 1.5, a, {'text-anchor': 'start'})]),
      ...v.slice(1).map((q, i) => el('line', {x1: X(v[i][0]), y1: Y(v[i][1]), x2: X(q[0]), y2: Y(q[1]), stroke: ordine[i] === 'a' ? 'var(--gold)' : 'var(--campo)', 'stroke-width': 1.5, 'stroke-linecap': 'round', opacity: i < n ? 1 : .16})),
      ...v.flatMap((q, i) => [el('circle', {cx: X(q[0]), cy: Y(q[1]), r: i === n ? 2.8 : 1.7, fill: i <= n ? 'var(--bright)' : 'var(--muted)', opacity: i <= n ? 1 : .4}), i <= n && (largo || !i || i === v.length - 1) ? scritta(X(q[0]) + (i && ordine[i - 1] === 'b' ? 0 : -4), Y(q[1]) + (i && ordine[i - 1] === 'b' ? -3.4 : 1.4), SIMB[q[0] - 76], {'text-anchor': i && ordine[i - 1] === 'b' ? 'middle' : 'end'}) : '']));
    nota.textContent = !n ? 'Uranio-238: 92 protoni, 238 nucleoni. Ogni passo è un decadimento α oppure β.' : `Passo ${n}: ${nome(v[n])}. Finora ${na} α e ${n - na} β.` + (n === 14 ? ` Arrivo al piombo-206${ordine === URANIO ? '' : ', anche con quest’ordine inventato'}.` : ''); };
  const P = cursore('Passi', {min: 0, max: 14, v: 0, mostra: String, cambia: () => mostra()}), caso = () => { const a = [...URANIO]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } ordine = a.join(''); P.metti(14); mostra(); };
  mostra(); return pannello(svg, [P.host, tasto('Un passo', () => { P.metti(Math.min(14, P.v + 1)); mostra(); }, true), tasto('Ordine a caso', caso), tasto('Ordine naturale', () => { ordine = URANIO; P.metti(0); mostra(); })], [nota, h('p', {class: 'note'}, 'In orizzontale il numero di protoni, in verticale il numero di nucleoni. In oro i decadimenti α, nel colore della materia i β. L’ordine a caso è inventato: serve a mostrare che l’arrivo è lo stesso.')]);
}

/* ---------- A -> B -> C ---------- */
export const massimo = (k1, k2) => Math.abs(k1 - k2) < 1e-9 ? [1 / k1, Math.exp(-1)] : [Math.log(k1 / k2) / (k1 - k2), (k1 / k2) ** (k2 / (k2 - k1))];
function catena() {
  const svg = el('svg', {viewBox: '0 0 260 112', class: 'few', role: 'img', 'aria-label': 'Le quantità di A, B e C nel tempo'}), nota = h('p', {class: 'reading-line', role: 'status'});
  const mostra = () => { const k1 = K1.v, k2 = K2.v, [tm, bm] = massimo(k1, k2), T = Math.max(4 * tm, 3 / Math.min(k1, k2)), X = t => 12 + t / T * 240, Y = c => 100 - c * 86, a = t => Math.exp(-k1 * t), b = t => Math.abs(k1 - k2) < 1e-9 ? k1 * t * Math.exp(-k1 * t) : k1 / (k2 - k1) * (Math.exp(-k1 * t) - Math.exp(-k2 * t)), linea = (f, col, w) => { let d = ''; for (let i = 0; i <= 160; i++) { const t = T * i / 160; d += `${i ? 'L' : 'M'}${X(t).toFixed(1)} ${Y(f(t)).toFixed(1)}`; } return el('path', {d, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linejoin': 'round'}); };
    svg.replaceChildren(el('line', {x1: 12, x2: 252, y1: 100, y2: 100, stroke: 'var(--edge)', 'stroke-width': .5}), el('line', {x1: X(tm), x2: X(tm), y1: Y(bm), y2: 100, stroke: 'var(--bright)', 'stroke-width': .5, 'stroke-dasharray': '1.5 2'}), linea(a, 'var(--gold)', .9), linea(t => 1 - a(t) - b(t), 'var(--muted)', .9), linea(b, 'var(--campo)', 1.8), scritta(16, 12, 'A', {fill: 'var(--gold)', 'text-anchor': 'start'}), scritta(X(tm), Y(bm) - 3, 'B', {fill: 'var(--campo)'}), scritta(250, 20, 'C', {fill: 'var(--muted)', 'text-anchor': 'end'}), scritta(X(tm), 108, 't*'));
    nota.textContent = `B è massima dopo ${it(tm, 2)} unità di tempo, quando contiene il ${it(bm * 100)} per cento della sostanza iniziale. In quell’istante si forma tanto in fretta quanto si consuma.`; };
  const K1 = cursore('Prima tappa, k₁', {min: .2, max: 5, passo: .1, v: 1, mostra: x => it(x, 1), cambia: () => mostra()}), K2 = cursore('Seconda tappa, k₂', {min: .2, max: 5, passo: .1, v: .5, mostra: x => it(x, 1), cambia: () => mostra()});
  mostra(); return pannello(svg, [K1.host, K2.host], nota);
}

/* ---------- words of three letters ---------- */
const CODICE = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG', TRE = {A: 'Ala', R: 'Arg', N: 'Asn', D: 'Asp', C: 'Cys', Q: 'Gln', E: 'Glu', G: 'Gly', H: 'His', I: 'Ile', L: 'Leu', K: 'Lys', M: 'Met', F: 'Phe', P: 'Pro', S: 'Ser', T: 'Thr', W: 'Trp', Y: 'Tyr', V: 'Val', '*': 'stop'};
export const traduci = rna => { const o = [], n = c => 'UCAG'.indexOf(c); for (let i = 0; i + 3 <= rna.length; i += 3) o.push(CODICE[n(rna[i]) * 16 + n(rna[i + 1]) * 4 + n(rna[i + 2])]); return o; };
function codoni() {
  const prima = h('ol', {class: 'codons'}), dopo = h('ol', {class: 'codons'}), nota = h('p', {class: 'reading-line', role: 'status'});
  const riga = (rna, conf) => { let finita = false; return traduci(rna).map((x, i) => { const c = finita ? 'after' : x === '*' ? 'stop' : conf && conf[i] !== x ? 'changed' : null; if (x === '*') finita = true; return h('li', {class: c}, h('code', {}, rna.slice(3 * i, 3 * i + 3)), h('span', {}, TRE[x])); }); };
  const mostra = () => { const r = testo.value, n = Math.min(T.v, r.length), m = n ? r.slice(0, n - 1) + r.slice(n) : r, a = traduci(r), b = traduci(m), diversi = b.filter((x, i) => x !== a[i]).length; T.host.querySelector('input').max = r.length; prima.replaceChildren(...riga(r)); dopo.replaceChildren(...riga(m, a));
    nota.textContent = n ? `Tolta la lettera ${n}: delle ${b.length} parole rimaste, ${diversi} hanno cambiato significato${a.includes('*') && !b.includes('*') ? ', e il segnale di arresto è scomparso' : ''}.` : 'Nessuna lettera tolta: le due righe coincidono. Sposta il cursore per toglierne una.'; };
  const testo = h('input', {type: 'text', value: 'AUGGCUAUCGUUAAAGGUCUGUAA', maxlength: 45, spellcheck: false, autocapitalize: 'characters', 'aria-label': 'Sequenza di RNA', oninput: () => { testo.value = testo.value.toUpperCase().replace(/T/g, 'U').replace(/[^ACGU]/g, ''); mostra(); }}), T = cursore('Lettera da togliere', {min: 0, max: 24, v: 0, mostra: x => x ? x + 'ª' : 'nessuna', cambia: () => mostra()});
  mostra(); return pannello(h('div', {class: 'frames'}, h('p', {}, 'Lettura originale'), prima, h('p', {}, 'Con una lettera in meno'), dopo), [h('label', {class: 'slide text'}, h('span', {}, 'Basi'), testo), T.host], [nota, h('p', {class: 'note'}, 'Parole possibili: 4 di una lettera, 16 di due, 64 di tre. Gli amminoacidi sono 20. Le parole dopo un segnale di arresto restano non lette.')]);
}

/* ---------- taking turns ---------- */
export const turni = (n, modo) => Array.from({length: n}, (_, i) => modo === 'alterna' ? i % 2 : modo === 'coppie' ? [0, 1, 1, 0][i % 4] : i.toString(2).replace(/0/g, '').length % 2);
export const potenze = (v, p) => [0, 1].map(l => v.reduce((s, x, i) => x === l ? s + i ** p : s, 0));
function thue() {
  const MODI = [['alterna', 'Sempre la destra per prima'], ['coppie', 'A coppie rovesciate'], ['thue', 'Thue e Morse']], svg = el('svg', {viewBox: '0 0 260 96', class: 'few', role: 'img', 'aria-label': 'Qualità di ogni turno, per lato'}), nota = h('p', {class: 'reading-line', role: 'status'}), scelta = h('div', {class: 'chips', role: 'group', 'aria-label': 'Ordine dei turni'}); let modo = 'alterna';
  const mostra = () => { const n = 2 ** E.v, v = turni(n, modo), q = i => 100 - A.v * i - B.v * i * i, w = 244 / n, m = [0, 1].map(l => v.reduce((s, x, i) => x === l ? s + q(i) : s, 0) / (n / 2)), [p1, p2, p3] = [1, 2, 3].map(p => potenze(v, p));
    svg.replaceChildren(el('line', {x1: 8, x2: 252, y1: 80.5, y2: 80.5, stroke: 'var(--edge)', 'stroke-width': .5}), ...v.flatMap((x, i) => [el('rect', {x: 8 + i * w + w * .1, width: w * .8, y: 80 - q(i) * .7, height: q(i) * .7, fill: x ? 'var(--campo)' : 'var(--gold)', 'fill-opacity': .85}), scritta(8 + i * w + w / 2, 90, x ? 'S' : 'D', {fill: x ? 'var(--campo)' : 'var(--gold)'})]));
    scelta.replaceChildren(...MODI.map(([k, t]) => h('button', {type: 'button', 'aria-pressed': k === modo, onclick: () => { modo = k; mostra(); }}, t)));
    nota.textContent = `Qualità media dei turni: destra ${it(m[0], 2)}, sinistra ${it(m[1], 2)}. Somme dei numeri di turno, contati da zero: ${p1[0]} e ${p1[1]}; dei quadrati: ${it(p2[0])} e ${it(p2[1])}; dei cubi: ${it(p3[0])} e ${it(p3[1])}.`; };
  const E = cursore('Turni', {min: 1, max: 4, v: 3, mostra: x => String(2 ** x), cambia: () => mostra()}), A = cursore('Calo a ogni turno', {min: 0, max: 3, passo: .25, v: 2, mostra: x => it(x, 2), cambia: () => mostra()}), B = cursore('Calo che accelera', {min: 0, max: .2, passo: .02, v: .1, mostra: x => it(x, 2), cambia: () => mostra()});
  mostra(); return pannello(svg, [scelta, E.host, A.host, B.host], nota);
}

/* ---------- short and long ---------- */
export const metri = n => n === 0 ? [[]] : n < 0 ? [] : [...metri(n - 1).map(v => [...v, 1]), ...metri(n - 2).map(v => [...v, 2])];
function ritmi() {
  const svg = el('svg', {class: 'few', role: 'img', 'aria-label': 'Tutte le sequenze di brevi e lunghe della durata scelta'}), nota = h('p', {class: 'reading-line', role: 'status'});
  const mostra = n => { const v = metri(n), a = metri(n - 1).length, b = v.length - a, ra = Math.ceil(a / 2), rb = Math.ceil(b / 2), U = Math.min(9, 58 / n), R = Math.max(3.6, Math.min(7, 90 / Math.max(ra, rb))), alto = Math.max(44, 16 + Math.max(ra, rb) * R), pezzi = [scritta(4, 8, `ultima breve: ${a}`, {'text-anchor': 'start'}), scritta(134, 8, `ultima lunga: ${b}`, {'text-anchor': 'start'})];
    v.forEach((riga, i) => { const sin = i < a, j = sin ? i : i - a, per = sin ? ra : rb, y = 13 + (j % per) * R; let x = (sin ? 4 : 134) + Math.floor(j / per) * 62; riga.forEach((d, q) => { pezzi.push(el('rect', {x, y, width: d * U - .7, height: R - 1.1, fill: d === 1 ? 'var(--campo)' : 'var(--gold)', 'fill-opacity': q === riga.length - 1 ? 1 : .5})); x += d * U; }); });
    svg.setAttribute('viewBox', `0 0 260 ${alto.toFixed(0)}`); svg.replaceChildren(...pezzi);
    nota.textContent = n === 1 ? 'Durata 1: un solo modo, una breve.' : n === 2 ? 'Durata 2: 2 modi, due brevi oppure una lunga.' : `Durata ${n}: ${v.length} modi. ${a} finiscono con una breve, quanti sono i modi di durata ${n - 1}; ${b} con una lunga, quanti quelli di durata ${n - 2}.`; };
  const N = cursore('Durata', {min: 1, max: 10, v: 6, mostra: String, cambia: x => mostra(x)});
  mostra(6); return pannello(svg, [N.host], [nota, h('p', {class: 'note'}, 'Ogni riga è una sequenza. Le brevi hanno il colore della materia, le lunghe sono in oro; l’ultimo elemento è più marcato.')]);
}

/* ---------- out and back: a counter with k states and a stack ---------- */
export const contatore = (k, n, m) => { let s = Math.min(k - 1, n); for (let i = 0; i < m; i++) { if (!s) return false; s--; } return s === 0; };
function palindromo() {
  const svg = el('svg', {viewBox: '0 0 260 112', class: 'few', role: 'img', 'aria-label': 'Andata e ritorno, la pila e gli stati dell’automa'}), nota = h('p', {class: 'reading-line', role: 'status'});
  const mostra = () => { const n = N.v, m = M.v, k = K.v, y0 = 12 + 9 * Math.max(0, m - n), vero = n === m, aut = contatore(k, n, m), pezzi = [el('path', {d: `M8 ${y0}${'h10v9'.repeat(n)}`, fill: 'none', stroke: 'var(--gold)', 'stroke-width': 1.4}), el('path', {d: `M${8 + 10 * n} ${y0 + 9 * n}${'h10v-9'.repeat(m)}h8`, fill: 'none', stroke: 'var(--campo)', 'stroke-width': 1.4}), scritta(218, 109, 'pila'), scritta(246, 109, 'stati')];
    for (let i = 0; i < n; i++) pezzi.push(el('rect', {x: 209, width: 18, y: 93 - i * 8.5, height: 7, fill: 'var(--gold)', 'fill-opacity': i < n - m ? .9 : 0, stroke: 'var(--gold)', 'stroke-width': .5, 'stroke-dasharray': i < n - m ? null : '1.5 1.5'}));
    for (let j = 0; j < k; j++) pezzi.push(el('circle', {cx: 246, cy: 96 - j * 11, r: 4.2, fill: j === Math.min(k - 1, n) ? 'var(--campo)' : 'none', stroke: 'var(--campo)', 'stroke-width': .7}));
    svg.replaceChildren(...pezzi);
    nota.textContent = `Andata ${n}, ritorno ${m}: la sequenza è ${vero ? 'da accettare' : 'da rifiutare'}. La pila ${vero ? 'torna vuota e accetta' : m > n ? 'si svuota troppo presto e rifiuta' : 'resta carica e rifiuta'}. L’automa a ${k} stati ${aut ? 'accetta' : 'rifiuta'}${aut === vero ? '.' : `: sbaglia, perché oltre ${k - 1} passi di andata smette di distinguerli.`}`; };
  const N = cursore('Passi di andata', {min: 0, max: 9, v: 4, mostra: String, cambia: () => mostra()}), M = cursore('Passi di ritorno', {min: 0, max: 9, v: 4, mostra: String, cambia: () => mostra()}), K = cursore('Stati dell’automa', {min: 2, max: 8, v: 6, mostra: String, cambia: () => mostra()});
  mostra(); return pannello(svg, [N.host, M.host, K.host, tasto('Inganna l’automa', () => { N.metti(Math.min(9, K.v + 1)); M.metti(K.v - 1); mostra(); }, true)], [nota, h('p', {class: 'note'}, 'In oro l’andata, nel colore della materia il ritorno. I gettoni tratteggiati sono quelli tolti durante il ritorno; il cerchio pieno è lo stato dell’automa alla fine dell’andata.')]);
}

/* ---------- every passage once ---------- */
// Hierholzer on the complete directed graph of k points: a closed walk through every ordered pair.
export function giro(k) { const usata = new Set(), pila = [0], out = []; while (pila.length) { const p = pila.at(-1); let q = -1; for (let j = 1; j < k && q < 0; j++) { const c = (p + j) % k; if (!usata.has(p * k + c)) q = c; } if (q < 0) out.push(pila.pop()); else { usata.add(p * k + q); pila.push(q); } } return out.reverse(); }
function eulero({apri}) {
  const TUTTE = ['tadasana', 'uttanasana', 'adho-mukha-svanasana', 'virabhadrasana-ii', 'trikonasana', 'utkatasana'], scelte = new Set(TUTTE.slice(0, 3)), svg = el('svg', {viewBox: '-74 -66 148 132', role: 'img', 'aria-label': 'Grafo dei passaggi fra le posizioni scelte'}), fila = h('ol', {class: 'kahn'}), nota = h('p', {class: 'reading-line', role: 'status'}), chips = h('div', {class: 'chips', role: 'group', 'aria-label': 'Posizioni'}), id = 'fe' + Math.random().toString(36).slice(2, 7); let seq = [], frecce = [], ferma = null;
  const accendi = x => { const k = scelte.size, tot = k * (k - 1); frecce.forEach((f, i) => { f.setAttribute('opacity', i < x ? 1 : .2); f.setAttribute('stroke-width', i === x - 1 ? 2.2 : 1); }); [...fila.children].forEach((li, i) => { li.className = i <= x ? 'done' : 'wait'; }); nota.textContent = x ? `Passaggio ${x} di ${tot}: da ${asana(seq[x - 1]).n} a ${asana(seq[x]).n}.` + (x === tot ? ' Il giro è chiuso: ogni coppia ordinata è comparsa una volta.' : '') : `${k} posizioni, ${tot} passaggi da una all’altra. Il giro li contiene tutti, una volta ciascuno.`; };
  const passi = cursore('Passaggi percorsi', {min: 0, max: 6, v: 0, mostra: String, cambia: x => { ferma?.(); accendi(x); }});
  const prepara = () => { ferma?.(); const v = TUTTE.filter(q => scelte.has(q)), k = v.length, g = giro(k), pos = v.map((_, i) => { const a = 2 * Math.PI * i / k - Math.PI / 2; return [48 * Math.cos(a), 48 * Math.sin(a)]; }); seq = g.map(i => v[i]);
    frecce = g.slice(1).map((b, i) => { const [x0, y0] = pos[g[i]], [x1, y1] = pos[b], l = Math.hypot(x1 - x0, y1 - y0), cx = (x0 + x1) / 2 - (y1 - y0) * .16, cy = (y0 + y1) / 2 + (x1 - x0) * .16, e = (x, y) => { const q = Math.hypot(cx - x, cy - y); return `${(x + (cx - x) / q * 14).toFixed(1)} ${(y + (cy - y) / q * 14).toFixed(1)}`; }; return el('path', {d: `M${e(x0, y0)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${e(x1, y1)}`, fill: 'none', stroke: 'var(--campo)', 'stroke-width': 1, 'marker-end': `url(#${id})`}); });
    svg.replaceChildren(el('defs', {}, el('marker', {id, viewBox: '0 0 6 6', refX: 5, refY: 3, markerWidth: 4, markerHeight: 4, orient: 'auto-start-reverse'}, el('path', {d: 'M0 0L6 3L0 6Z', fill: 'var(--campo)'}))), ...frecce, ...v.flatMap((q, i) => [el('circle', {cx: pos[i][0], cy: pos[i][1], r: 12.5, fill: 'var(--deep)', stroke: 'var(--edge)', 'stroke-width': .6}), sagomina(q, pos[i][0], pos[i][1], 20)]));
    fila.replaceChildren(...seq.map((q, i) => h('li', {}, glifo(q, true), h('span', {class: 'who'}, asana(q).n), h('span', {class: 'how'}, i ? `${i}º` : 'partenza'))));
    chips.replaceChildren(...TUTTE.map(q => h('button', {type: 'button', 'aria-pressed': scelte.has(q), onclick: () => { if (scelte.has(q)) { if (scelte.size > 2) scelte.delete(q); } else if (scelte.size < 5) scelte.add(q); prepara(); }}, asana(q).n)));
    passi.host.querySelector('input').max = k * (k - 1); passi.metti(0); accendi(0); };
  const percorri = () => { ferma?.(); const tot = scelte.size * (scelte.size - 1); if (quieto()) { passi.metti(tot); return accendi(tot); } let x = 0, a = 1; ferma = anima(svg, d => { a += d; if (a > .4) { a = 0; x++; passi.metti(x); accendi(x); } return x < tot; }); };
  prepara(); return h('div', {}, h('div', {class: 'controls'}, chips), h('div', {class: 'stagebox'}, svg), h('div', {class: 'controls'}, passi.host, tasto('Percorri', percorri, true), tasto('Apri nel compositore', () => { apri({t: 'Tutti i passaggi', s: [{t: 'Giro', n: 1, x: '', a: seq.map(voce)}]}); location.hash = '#componi'; })), nota, h('div', {class: 'stagebox flat'}, fila), h('p', {class: 'note'}, 'Da due a cinque posizioni. L’ultima casella ripete la prima, perché il giro si chiude.'));
}

/* ---------- the shortest order ---------- */
export const lungo = (D, o) => o.reduce((s, x, i) => i ? s + D[o[i - 1]][x] : 0, 0);
export function heldKarp(D) {            // shortest path through all the points, free ends: exact, n^2 2^n steps
  const n = D.length, F = 1 << n, dp = Array.from({length: F}, () => new Float64Array(n).fill(Infinity)), da = Array.from({length: F}, () => new Int8Array(n).fill(-1));
  for (let j = 0; j < n; j++) dp[1 << j][j] = 0;
  for (let m = 1; m < F; m++) for (let j = 0; j < n; j++) { const c = dp[m][j]; if (c === Infinity) continue; for (let k = 0; k < n; k++) if (!((m >> k) & 1)) { const x = c + D[j][k], q = m | (1 << k); if (x < dp[q][k]) { dp[q][k] = x; da[q][k] = j; } } }
  let j = 0; for (let k = 1; k < n; k++) if (dp[F - 1][k] < dp[F - 1][j]) j = k; const o = []; for (let m = F - 1; j >= 0;) { o.push(j); const p = da[m][j]; m ^= 1 << j; j = p; } return o.reverse();
}
export function dueOpt(D, o) {           // reverses a stretch whenever that shortens the path, until nothing improves
  o = [...o]; const n = o.length; for (let meglio = true; meglio;) { meglio = false; for (let i = 0; i < n - 1; i++) for (let j = i + 1; j < n; j++) { const a = i ? D[o[i - 1]][o[i]] : 0, b = j < n - 1 ? D[o[j]][o[j + 1]] : 0, c = i ? D[o[i - 1]][o[j]] : 0, d = j < n - 1 ? D[o[i]][o[j + 1]] : 0; if (c + d < a + b - 1e-9) { for (let x = i, y = j; x < y; x++, y--) [o[x], o[y]] = [o[y], o[x]]; meglio = true; } } } return o;
}
export function piano(id) { const k = [...new Set(una({sezioni: BLOCCHI.find(b => b.id === id).s}).map(e => e.a.k))], P = k.map(q => [22 + (MECC[q][1] + 90) / 240 * 230, 134 - MECC[q][0] / 66 * 118]); return {k, P, D: P.map(a => P.map(b => Math.hypot(a[0] - b[0], a[1] - b[1])))}; }
function commesso() {
  const SEQ = ['schiena', 'in-piedi', 'serie-2'], svg = el('svg', {viewBox: '0 0 260 150', class: 'few', role: 'img', 'aria-label': 'Le posizioni nel piano di curvatura e altezza, unite da un percorso'}), nota = h('p', {class: 'reading-line', role: 'status'}), scelta = h('div', {class: 'chips', role: 'group', 'aria-label': 'Sequenza'}), esatto = tasto('Il più corto', () => { modo = 'esatto'; mostra(); }); let quale = SEQ[0], modo = 'base', S;
  const mostra = () => { const {k, P, D} = S, n = k.length, base = k.map((_, i) => i), o = modo === 'base' ? base : modo === 'opt' ? dueOpt(D, base) : heldKarp(D), l0 = lungo(D, base), l = lungo(D, o), via = (v, a) => el('path', {d: v.map((i, j) => `${j ? 'L' : 'M'}${P[i][0].toFixed(1)} ${P[i][1].toFixed(1)}`).join(''), fill: 'none', 'stroke-linejoin': 'round', ...a}); let f = 1; for (let i = 3; i <= n; i++) f *= i; const ordini = n <= 12 ? it(f) : `circa 10 alla ${Math.round(Math.log10(f))}`;
    svg.replaceChildren(el('line', {x1: 22 + 90 / 240 * 230, x2: 22 + 90 / 240 * 230, y1: 10, y2: 136, stroke: 'var(--line-2)', 'stroke-width': .3, 'stroke-dasharray': '1 2'}), el('line', {x1: 20, x2: 254, y1: 136, y2: 136, stroke: 'var(--edge)', 'stroke-width': .5}), scritta(22, 146, 'flessione', {'text-anchor': 'start'}), scritta(252, 146, 'estensione', {'text-anchor': 'end'}), scritta(4, 9, 'altezza del baricentro', {'text-anchor': 'start'}), modo === 'base' ? '' : via(base, {stroke: 'var(--muted)', 'stroke-width': .4, 'stroke-dasharray': '1.5 1.5'}), via(o, {stroke: 'var(--campo)', 'stroke-width': 1.1}), ...k.map((q, i) => sagomina(q, P[i][0], P[i][1], n > 20 ? 11 : 15)), ...[o[0], o.at(-1)].map(i => el('circle', {cx: P[i][0], cy: P[i][1], r: 1.6, fill: 'var(--bright)'})));
    scelta.replaceChildren(...SEQ.map(id => h('button', {type: 'button', 'aria-pressed': id === quale, onclick: () => prepara(id)}, BLOCCHI.find(b => b.id === id).t))); esatto.disabled = n > 12;
    nota.textContent = modo === 'base' ? `${n} posizioni nell’ordine della sequenza: il percorso è lungo ${it(l0)} unità del disegno. Gli ordini possibili sono ${ordini}.` + (n > 12 ? ' Sono troppi per la tabella esatta: resta lo scioglimento degli incroci.' : '') : modo === 'opt' ? `Sciolti gli incroci, il percorso è lungo ${it(l)}: il ${it((1 - l / l0) * 100)} per cento in meno. Nessun rovesciamento lo accorcia ancora, e tuttavia un ordine migliore può esistere.` : `Il più corto fra tutti gli ordini è lungo ${it(l)}: il ${it((1 - l / l0) * 100)} per cento in meno dell’ordine della sequenza. Lo garantisce la tabella di Held e Karp, con ${it(n * n * 2 ** n)} operazioni al posto di ${ordini} tentativi.`; };
  const prepara = id => { quale = id; S = piano(id); modo = 'base'; mostra(); };
  prepara(quale); return pannello(svg, [scelta, tasto('Ordine della sequenza', () => { modo = 'base'; mostra(); }), tasto('Sciogli gli incroci', () => { modo = 'opt'; mostra(); }, true), esatto], [nota, h('p', {class: 'note'}, 'In orizzontale la curvatura della schiena, in verticale l’altezza del baricentro, dal modello del corpo. I punti chiari sono gli estremi del percorso; tratteggiato, l’ordine della sequenza.')]);
}

/* ---------- does it stop? ---------- */
export function grandine(n) { const v = [n]; while (n !== 1 && v.length < 5000) { n = n % 2 ? 3 * n + 1 : n / 2; v.push(n); } return v; }
function fermata() {
  const svg = el('svg', {viewBox: '0 0 260 112', class: 'few', role: 'img', 'aria-label': 'I valori della sequenza, passo dopo passo'}), nota = h('p', {class: 'reading-line', role: 'status'}), fila = h('p', {class: 'note'});
  const mostra = () => { const n = Math.floor(+campo.value); if (!(n >= 1 && n <= 999999)) { nota.textContent = 'Scegli un numero intero fra 1 e 999 999.'; return; }
    const v = grandine(n), max = Math.max(...v), L = Math.log(Math.max(2, max)), X = i => 10 + i / Math.max(1, v.length - 1) * 240, Y = x => 100 - Math.log(x) / L * 82;
    svg.replaceChildren(el('line', {x1: 10, x2: 250, y1: 100, y2: 100, stroke: 'var(--edge)', 'stroke-width': .5}), el('path', {d: v.map((x, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(x).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--campo)', 'stroke-width': .9, 'stroke-linejoin': 'round'}), ...(v.length <= 40 ? v.map((x, i) => el('circle', {cx: X(i), cy: Y(x), r: 1.3, fill: 'var(--campo)'})) : []), scritta(10, 109, '1', {'text-anchor': 'start'}), scritta(10, 10, it(max), {'text-anchor': 'start'}), scritta(250, 10, 'scala logaritmica', {'text-anchor': 'end'}));
    nota.textContent = `Da ${it(n)} si arriva a 1 in ${it(v.length - 1)} ${v.length === 2 ? 'passo' : 'passi'}; il valore più alto è ${it(max)}.`; fila.textContent = v.slice(0, 14).map(x => it(x)).join(' → ') + (v.length > 14 ? ' → …' : ''); };
  const campo = h('input', {type: 'number', min: 1, max: 999999, step: 1, value: 27, inputmode: 'numeric', 'aria-label': 'Numero di partenza', oninput: () => mostra()});
  const lento = () => { let m = 1, p = 0; for (let n = 1; n < 10000; n++) { let x = n, c = 0; while (x !== 1) { x = x % 2 ? 3 * x + 1 : x / 2; c++; } if (c > p) { p = c; m = n; } } campo.value = m; mostra(); };
  mostra(); return pannello(svg, [h('label', {class: 'slide text'}, h('span', {}, 'Partenza'), campo), tasto('Più uno', () => { campo.value = Math.min(999999, Math.floor(+campo.value || 0) + 1); mostra(); }, true), tasto('Il più lento sotto 10 000', lento)], [nota, fila]);
}
export const ALTRI = {appoggio, uranio, catena, codoni, thue, metri: ritmi, palindromo, eulero, commesso, fermata};
