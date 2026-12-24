// The study pages: repertoire with filters, cards of the asanas, ready sequences, lessons, balance of a sequence.
import {h, $, glifo, ricco} from './dom.mjs';
import {REP, FAMIGLIE, SCHEDE, DRSTI, asana, durata, totale, secondi, secondiSezione, quante} from './sequenza.mjs';
import {BLOCCHI, GRUPPI, TEMI} from './blocchi.mjs';
import {TAPPE} from './percorso.mjs';
import {CAMPI, CORRISPONDENZE} from './corrispondenze.mjs';
import {FONTI} from './fonti.mjs';
import {movimenti, NOTE} from './vinyasa.mjs';
import {scorri} from './partitura.mjs';
import {preferenza, ricorda} from './archivio.mjs';
import {LEZIONI, SIGLE} from './lezioni.mjs';

export const SERIE = {p: 'Ashtanga, posizioni in piedi', 1: 'Ashtanga, prima serie', 2: 'Ashtanga, serie intermedia', 3: 'Ashtanga, serie avanzata A', F: 'Ashtanga, chiusura'};
const CAUTELE = {
  i: ['Inversione', 'In caso di glaucoma o altre malattie dell’occhio, ipertensione o disturbi cerebrovascolari occorre prima un parere medico.'],
  t: ['Torsione', 'Si ruota dalla parte alta della schiena, con il bacino stabile. In gravidanza si scelgono torsioni aperte.'],
  e: ['Estensione', 'L’arco si distribuisce su tutta la colonna. Un dolore lombare indica di ridurre l’ampiezza.'],
  f: ['Flessione', 'Il movimento parte dalle anche. Con dolore lombare o alla parte posteriore della coscia si flettono le ginocchia.'],
  g: ['Ginocchia', 'La rotazione viene dalle anche. Un dolore al ginocchio interrompe la posizione.'],
  p: ['Polsi e spalle', 'Il carico cresce per gradi, dopo un riscaldamento di polsi e spalle.'],
  c: ['Tratto cervicale', 'La testa non si gira durante la posizione. Con problemi cervicali si sceglie un’alternativa.'],
  q: ['Equilibrio', 'Chi comincia pratica vicino a una parete.'],
};
export const GRADI = {1: 'base', 2: 'intermedio', 3: 'avanzato'};
const EVITA = {i: 'senza inversioni', c: 'senza carico cervicale', p: 'senza carico sui polsi', g: 'senza carico sulle ginocchia', e: 'senza estensioni', f: 'senza flessioni intense', t: 'senza torsioni'};
export const piega = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'").toLowerCase();
export const serie = k => { const v = SCHEDE[k].v; return !v ? '' : v[0] === '1' && asana(k).f < 2 ? 'p' : v[0]; };
export const trova = (a, parole) => { const dove = piega([a.n, a.i, a.e ?? '', a.k.replace(/-/g, ' ')].join(' ')); return parole.every(x => dove.includes(x)); };
const maiuscola = t => t[0].toUpperCase() + t.slice(1);
const figura = k => h('li', {}, h('a', {href: '#asana-' + k}, glifo(k), h('strong', {}, asana(k).n), h('span', {}, asana(k).i)));
export const fregio = (chiavi, n) => h('div', {class: 'strip', 'aria-hidden': 'true'}, chiavi.slice(0, n).map(k => glifo(k)), chiavi.length > n ? h('span', {class: 'more'}, `+ ${chiavi.length - n}`) : null);
export const chiavi = b => b.s.flatMap(s => s.a.map(a => a.k));
export const misura = b => `${chiavi(b).length} passaggi, ${durata(totale({ritmo: 5, sezioni: b.s}))}`;

/* ---------- repertoire ---------- */
export function repertorio() {
  const menu = (id, nome, voci) => h('label', {}, nome, h('select', {id, onchange: mostra}, h('option', {value: ''}, 'tutte'), voci.map(([v, t]) => h('option', {value: v}, t))));
  $('filtri').replaceChildren(h('label', {}, 'Cerca', h('input', {type: 'search', id: 'r-cerca', placeholder: 'sirsasana, triangolo, warrior', autocomplete: 'off', spellcheck: 'false', oninput: mostra})),
    menu('r-famiglia', 'Famiglia', FAMIGLIE.map((f, i) => [i, f])), menu('r-livello', 'Livello', Object.entries(GRADI)), menu('r-serie', 'Serie', Object.entries(SERIE)), menu('r-drsti', 'Dṛṣṭi', Object.entries(DRSTI).map(([k, v]) => [k, `${v[0]}, ${v[1]}`])), menu('r-evita', 'Attenzioni', Object.entries(EVITA)));
  mostra();
}
function mostra() {
  const parole = piega($('r-cerca').value.trim()).split(/\s+/).filter(Boolean), [f, l, s, d, e] = ['famiglia', 'livello', 'serie', 'drsti', 'evita'].map(x => $('r-' + x).value);
  const v = REP.filter(a => (f === '' || a.f === +f) && (!l || a.g === +l) && (!s || serie(a.k) === s) && (!d || (SCHEDE[a.k].d ?? '').includes(d)) && (!e || !(SCHEDE[a.k].x ?? '').includes(e)) && trova(a, parole));
  $('quante').textContent = v.length === REP.length ? `${REP.length} āsana in ${FAMIGLIE.length} famiglie. Ogni figura apre la propria scheda.` : v.length === 1 ? 'Una āsana.' : `${v.length} āsana.`;
  $('famiglie').replaceChildren(...FAMIGLIE.map((nome, i) => [nome, v.filter(a => a.f === i)]).filter(x => x[1].length).map(([nome, a]) => h('section', {class: 'family'}, h('h2', {}, nome, h('small', {}, a.length)), h('ul', {class: 'gallery'}, a.map(x => figura(x.k))))));
}

/* ---------- the card of an asana ---------- */
const sigle = t => t.split(/(?<![\p{L}])(DU|PŚV|AS|GŚ|VM|ŚS|HYP|GhS|HR|BH|HAP|ŚT|YS|TK|TB|LoY|V)(?![\p{L}])/u).map((x, i) => i % 2 ? h('abbr', {title: SIGLE[x]}, x) : x);
// The numbered movements of an asana as a sequence: the pose is held five breaths, the rest follows the breath.
export function conVinyasa(k, scritto) {
  const m = movimenti(k), lato = x => /^(destra|sinistra)$/.test(x.t); if (!m) return null;
  return {ritmo: 5, sezioni: [{t: `${asana(k).n}, dall’inizio alla fine`, n: 1, x: '', a: m.map(x => { const b = {k: x.k, u: x.posa ? 'r' : 'v', r: x.posa ? 5 : 1, f: x.posa ? '' : x.f, l: 'n', n: scritto ? `${x.n}. ${x.t || 'posizione'}` : ''}; return scritto ? b : {...b, nome: x.posa ? asana(x.k).n + (x.t && !lato(x) ? ', ' + x.t : '') : maiuscola(x.t), et: `${x.n} ${x.f === 'i' ? 'inspira' : 'espira'}${lato(x) ? ', ' + x.t : ''}`, spento: !x.posa}; })}]};
}
function entrare(k, componi) {
  const q = conVinyasa(k); if (!q) return [];
  const p = scorri(q, {scala: 3.7, verso: q.sezioni[0].a.findIndex(a => !a.spento), nome: 'Movimenti per entrare e uscire'}), n = q.sezioni[0].a.length;
  return [h('h2', {}, 'Entrare e uscire'), h('p', {class: 'under'}, `${n} movimenti numerati, dalla stazione eretta al ritorno. In oro la posizione, tenuta cinque respiri. Fra due numeri possono trovarsi respiri che il conteggio non comprende.`), h('div', {class: 'inout'}, p.host),
    h('p', {class: 'note'}, NOTE[k] ? NOTE[k] + ' ' : '', 'Conteggio di ', h('a', {href: 'https://www.ashtangayoga.info/', rel: 'noopener'}, 'AshtangaYoga.info'), '. '), h('div', {class: 'tools'}, h('button', {type: 'button', onclick: () => componi(k)}, 'Porta questi movimenti nel compositore'))];
}
export function schedaAsana(k, aggiungi, componi) {
  const a = asana(k), s = SCHEDE[k], i = REP.indexOf(a), v = s.v, dove = BLOCCHI.filter(b => chiavi(b).includes(k)), riga = (n, ...x) => [h('dt', {}, n), h('dd', {}, ...x)];
  const gruppo = (t, l) => l?.length ? [h('h2', {}, t), h('ul', {class: 'gallery'}, l.map(figura))] : [];
  $('asana').replaceChildren(h('p', {class: 'path'}, h('a', {href: '#repertorio'}, 'Repertorio'), ' / ', FAMIGLIE[a.f]),
    h('div', {class: 'card-head'}, h('div', {class: 'plate'}, glifo(k, true)), h('div', {}, h('h1', {}, a.n), h('p', {class: 'use'}, maiuscola(a.i)), h('p', {class: 'form'}, s.c),
      h('dl', {class: 'facts'}, ...[riga('Nome', s.s), s.d ? riga('Dṛṣṭi', [...s.d].map(x => `${DRSTI[x][0]}, ${DRSTI[x][1]}`).join('; ')) : [], v ? riga('Serie', SERIE[serie(k)]) : [], v?.[1] ? riga('Vinyāsa', v[2] ? `${v[1]} in tutto; la posizione si raggiunge al numero ${v[2].replace(/,/g, ', ').replace(/, (\d+)$/, ' e $1')}` : `${v[1]} in tutto`) : [], s.o ? riga('Attestazione', ...sigle(s.o)) : [], riga('Livello', GRADI[a.g]), riga('Lati', a.d ? 'si esegue a destra e a sinistra' : 'simmetrica'), a.e ? riga('Altri nomi', a.e) : []].flat()),
      h('div', {class: 'tools'}, h('button', {type: 'button', class: 'primary', onclick: () => aggiungi(k)}, 'Aggiungi alla sequenza')))),
    ...entrare(k, componi),
    ...(s.x ? [h('h2', {}, 'Attenzioni'), h('ul', {class: 'warnings'}, [...s.x].map(x => h('li', {}, h('strong', {}, CAUTELE[x][0]), ' ', CAUTELE[x][1])))] : []),
    ...gruppo('Preparano', s.p), ...gruppo('Vengono bene dopo', s.q), ...(dove.length ? [h('h2', {}, 'Sequenze che la contengono'), h('p', {}, ...dove.flatMap((b, j) => [j ? ', ' : '', h('a', {href: '#sequenza-' + b.id}, b.t)]), '.')] : []),
    h('nav', {class: 'turn', 'aria-label': 'Altre schede'}, i ? h('a', {href: '#asana-' + REP[i - 1].k}, '← ' + REP[i - 1].n) : h('span'), i < REP.length - 1 ? h('a', {href: '#asana-' + REP[i + 1].k}, REP[i + 1].n + ' →') : h('span')),
    h('p', {class: 'note'}, 'La scheda ha valore di studio. ', h('a', {href: '#lezione-storia'}, 'Significato delle sigle'), '. ', h('a', {href: '#testi'}, 'Testi e fonti'), '. ', h('a', {href: '#lezione-prudenza'}, 'Indicazioni di prudenza'), '.'));
}

/* ---------- the path ---------- */
export function percorso(apri, pratica) {
  let qui = Math.min(TAPPE.length - 1, Math.max(0, +preferenza('tappa', 0) || 0));
  const mostra = i => {
    const p = TAPPE[i], fatte = Math.min(TAPPE.length, Math.max(0, +preferenza('tappa', 0) || 0)), q = {ritmo: 5, sezioni: p.s.map(s => ({...s, a: s.a.map(a => ({...a, spento: !p.nuove.has(a.k)}))}))}, prima = i && !p.nuove.size, nuove = [...p.nuove];
    $('tappe').replaceChildren(...TAPPE.map((x, j) => h('button', {type: 'button', 'aria-pressed': j === i, class: j < fatte ? 'done' : null, onclick: () => mostra(j)}, h('span', {class: 'num'}, j + 1), h('span', {}, x.t), h('small', {}, durata(totale({ritmo: 5, sezioni: x.s}))))));
    const riga = scorri(q, {scala: 3.5, verso: q.sezioni.flatMap(s => s.a).findIndex(a => !a.spento), nome: `${p.t}, partitura`});
    $('tappa').replaceChildren(h('div', {class: 'offer'}, h('div', {}, h('h3', {}, p.t), h('p', {}, p.testo)), h('div', {class: 'tools'}, h('button', {type: 'button', class: 'primary', onclick: () => pratica(p)}, 'Pratica ora'), h('a', {class: 'button', href: '#componi', onclick: () => apri(p)}, 'Apri nel compositore'))), riga.host,
      h('div', {class: 'news'}, h('h4', {}, prima ? 'Nessuna āsana nuova' : i ? `Che cosa si aggiunge: ${nuove.length} āsana` : `${nuove.length} āsana`), h('ul', {class: 'gallery small'}, nuove.map(figura))),
      h('p', {class: 'reach'}, h('label', {}, h('input', {type: 'checkbox', checked: i < fatte, onchange: e => { ricorda('tappa', e.target.checked ? i + 1 : i); mostra(i); }}), ' Questa tappa la conosco a memoria')));
  };
  mostra(qui);
}
/* ---------- ready sequences ---------- */
const rigaBlocco = (b, apri) => h('li', {id: 'sequenza-' + b.id}, h('span', {class: 'stand'}, glifo(b.g, true)), h('div', {}, h('h3', {}, h('a', {href: '#componi', onclick: () => apri(b)}, b.t)), h('p', {class: 'use'}, b.uso), h('p', {}, b.testo), h('p', {class: 'eyebrow'}, `${misura(b)}, ${GRADI[b.l]}`), h('p', {class: 'reads'}, h('a', {href: '#lettura-' + b.id}, h('span', {class: 'field ' + CORRISPONDENZE[b.id][0]}, CAMPI[CORRISPONDENZE[b.id][0]][0]), ' ', CORRISPONDENZE[b.id][1]))), fregio(chiavi(b), 24));
export function sequenze(apri) {
  const scelta = (id, nome, voci) => h('label', {}, nome, h('select', {id, onchange: elenca}, h('option', {value: ''}, 'tutti'), voci.map(([v, t]) => h('option', {value: v}, t))));
  const elenca = () => {
    const [l, d, t] = ['livello', 'durata', 'tema'].map(x => $('s-' + x).value), min = b => totale({ritmo: 5, sezioni: b.s}) / 60, v = BLOCCHI.filter(b => (!l || b.l === +l) && (!t || b.tema.split(' ').includes(t)) && (!d || (d === 'a' ? min(b) <= 10 : d === 'b' ? min(b) > 10 && min(b) <= 25 : min(b) > 25)));
    $('quante-sequenze').textContent = v.length === 1 ? 'Una sequenza.' : v.length ? `${v.length} sequenze. Le durate contano cinque secondi per respiro.` : 'Nessuna sequenza con queste caratteristiche: allarga la ricerca.';
    $('gruppi').replaceChildren(...GRUPPI.map((g, i) => [g, v.filter(b => b.gr === i)]).filter(x => x[1].length).flatMap(([g, x]) => [h('h3', {class: 'group'}, g), h('ol', {class: 'choices'}, x.map(b => rigaBlocco(b, apri)))]));
  };
  $('filtri-sequenze').replaceChildren(scelta('s-livello', 'Livello', Object.entries(GRADI)), scelta('s-durata', 'Durata', [['a', 'fino a 10 minuti'], ['b', 'da 10 a 25 minuti'], ['c', 'oltre 25 minuti']]), scelta('s-tema', 'Tema', Object.entries(TEMI))); elenca();
}
/* ---------- texts and sources ---------- */
export function testi() {
  $('testi').replaceChildren(h('p', {class: 'path'}, h('a', {href: '#lezioni'}, 'Studia'), ' / Testi e fonti'), h('h1', {}, 'Testi e fonti'), h('p', {}, 'Le opere sono distinte per natura, perché un trattato, uno studio e un elenco meritano una fiducia diversa.'),
    ...FONTI.flatMap(g => [h('h2', {}, g.t), h('p', {class: 'under'}, g.p), h('ul', {class: 'texts'}, g.v.map(([t, d, x, u]) => h('li', {}, h('h3', {}, u ? h('a', {href: u, rel: 'noopener'}, t) : t), h('span', {class: 'k'}, d), h('p', {}, x))))]),
    h('p', {class: 'note'}, 'Le sigle delle schede sono spiegate in ', h('a', {href: '#lezione-storia'}, 'Storia e testi'), '.'));
}

/* ---------- lessons ---------- */
export function lezioni() {
  $('indice').replaceChildren(...LEZIONI.map((l, i) => h('li', {}, h('span', {class: 'num', 'aria-hidden': 'true'}, String(i + 1).padStart(2, '0')), h('div', {}, h('h2', {}, h('a', {href: '#lezione-' + l.id}, l.t)), h('p', {}, l.s)), fregio(l.f, 5))));
}
const tabella = ([capo, ...righe]) => h('div', {class: 'table'}, h('table', {}, h('thead', {}, h('tr', {}, capo.map(x => h('th', {scope: 'col'}, x)))), h('tbody', {}, righe.map(r => h('tr', {}, r.map((x, i) => i ? h('td', {}, x) : h('th', {scope: 'row'}, x)))))));
export function lezione(id, apri) {
  const i = LEZIONI.findIndex(l => l.id === id), l = LEZIONI[i], b = BLOCCHI.find(x => x.id === l.blocco); if (!l) return false;
  $('lezione').replaceChildren(h('p', {class: 'path'}, h('a', {href: '#lezioni'}, 'Studia'), ' / Lezione ', String(i + 1)), h('h1', {}, l.t), h('p', {class: 'ask'}, l.s),
    h('ul', {class: 'figures'}, l.f.map(k => h('li', {}, h('a', {href: '#asana-' + k, 'aria-label': asana(k).n, title: asana(k).n}, glifo(k))))),
    ...l.b.map(x => typeof x === 'string' ? h('p', {}, ricco(x)) : x.h ? h('h2', {}, x.h) : x.l ? h('ul', {}, x.l.map(y => h('li', {}, y))) : x.t ? tabella(x.t) : h('dl', {class: 'facts'}, Object.entries(SIGLE).flatMap(([k, v]) => [h('dt', {}, k), h('dd', {}, v)]))),
    b ? h('p', {class: 'again'}, h('a', {class: 'button primary', href: '#componi', onclick: () => apri(b)}, `Apri «${b.t}» nel compositore`)) : '',
    h('h2', {}, 'Fonti'), h('ul', {class: 'sources'}, l.fonti.map(([t, u]) => h('li', {}, h('a', {href: u, rel: 'noopener'}, t)))),
    h('nav', {class: 'turn', 'aria-label': 'Altre lezioni'}, i ? h('a', {href: '#lezione-' + LEZIONI[i - 1].id}, '← ' + LEZIONI[i - 1].t) : h('span'), i < LEZIONI.length - 1 ? h('a', {href: '#lezione-' + LEZIONI[i + 1].id}, LEZIONI[i + 1].t + ' →') : h('span')));
  return l.t;
}
export const eLezione = id => LEZIONI.some(l => l.id === id);

/* ---------- balance of a sequence ---------- */
const RIPOSI = ['balasana', 'paschimottanasana', 'apanasana', 'savasana', 'supta-matsyendrasana', 'uttanasana', 'padahastasana', 'adho-mukha-svanasana'];
let base;           // asanas that prepare many others need no preparation of their own
const semplice = k => { base ??= Object.values(SCHEDE).flatMap(s => s.p ?? []).reduce((m, x) => m.set(x, (m.get(x) ?? 0) + 1), new Map()); return (base.get(k) ?? 0) > 3; };
export function analizza(q) {
  const fila = q.sezioni.flatMap((s, si) => s.a.map((a, i) => ({a, s: si, i, sec: secondi(a, q.ritmo) * s.n, x: SCHEDE[a.k].x ?? '', z: asana(a.k)}))), avvisi = [], tempi = new Map(), viste = new Set(), lati = new Map();
  fila.forEach((e, n) => {
    const S = SCHEDE[e.a.k]; tempi.set(e.z.f, (tempi.get(e.z.f) ?? 0) + e.sec);
    if (e.z.d) { const l = lati.get(e.a.k) ?? {d: 0, s: 0, n: 0, e}; if (e.a.l === '2') { l.d++; l.s++; } else l[e.a.l]++; lati.set(e.a.k, l); }
    if (!viste.has(e.a.k) && S.p && e.a.u !== 'v' && (e.x.includes('i') || (e.x.length > 1 && !semplice(e.a.k)))) { const prima = fila.slice(0, n); if (!prima.some(p => S.p.includes(p.a.k)) && !prima.some(p => (SCHEDE[p.a.k].p ?? []).some(k => S.p.includes(k)) && p.z.f === e.z.f)) avvisi.push({t: `Prima di ${e.z.n} può servire una preparazione.`, k: S.p[0], s: e.s, i: e.i}); }
    viste.add(e.a.k);
    const dopo = fila.slice(n + 1, n + 5), forte = e.x.includes('e') || (e.x.includes('i') && e.x.includes('c')), tipo = e.x.includes('i') ? 'i' : 'e';
    if (forte && e.a.u !== 'v' && (e.a.u === 'm' || e.a.r > 2) && !(fila[n + 1]?.x.includes(tipo)) && S.q && !dopo.some(p => S.q.includes(p.a.k) || RIPOSI.includes(p.a.k) || (tipo === 'e' && /[fi]/.test(p.x) && !p.x.includes('e')))) avvisi.push({t: `Dopo ${e.z.n} manca una posizione di compenso.`, k: S.q[0], s: e.s, i: e.i + 1});
  });
  for (const [k, l] of lati) if (l.d !== l.s) avvisi.push({t: `${asana(k).n} compare ${l.d > l.s ? 'più volte a destra' : 'più volte a sinistra'}.`, k, s: l.e.s, i: l.e.i + 1, l: l.d > l.s ? 's' : 'd'});
  const u = fila.at(-1); if (totale(q) > 600 && u.a.k !== 'savasana') avvisi.push({t: 'La sequenza finisce senza un riposo in Śavāsana.', k: 'savasana', s: u.s, i: u.i + 1, m: 5});
  return {avvisi, tempi: [...tempi].sort((a, b) => b[1] - a[1]), tot: totale(q), respiri: Math.round(totale(q) / q.ritmo), diverse: viste.size, n: quante(q)};
}
export function paginaEquilibrio(host, q, inserisci) {
  const r = analizza(q); if (!r.n) return host.replaceChildren(h('p', {class: 'empty'}, 'Quando la sequenza contiene qualche āsana, qui compare la distribuzione del tempo.'));
  const barra = (nome, sec) => { const i = h('i'); i.style.width = 100 * sec / r.tot + '%'; return h('li', {}, h('span', {}, nome), h('div', {class: 'bar'}, i), h('output', {}, durata(sec))); };
  host.replaceChildren(h('p', {class: 'k'}, `${r.diverse} āsana diverse, circa ${r.respiri} respiri, ${durata(r.tot)}`),
    h('h3', {}, 'Tempo per famiglia'), h('ul', {class: 'bars'}, r.tempi.map(([f, s]) => barra(FAMIGLIE[f], s))),
    h('h3', {}, 'Tempo per parte'), h('ul', {class: 'bars'}, q.sezioni.filter(s => s.a.length).map(s => barra(s.t || 'Parte', secondiSezione(s, q.ritmo)))),
    h('h3', {}, 'Osservazioni'), r.avvisi.length ? h('ul', {class: 'cards remarks'}, r.avvisi.slice(0, 12).map(o => h('li', {}, h('p', {}, o.t), h('button', {type: 'button', onclick: () => inserisci(o)}, `Inserisci ${asana(o.k).n}${o.l ? o.l === 'd' ? ' a destra' : ' a sinistra' : ''}`)))) : h('p', {}, 'Nessuna mancanza evidente fra preparazioni, compensi, lati e riposo.'),
    h('p', {class: 'note'}, 'Le osservazioni nascono dalle schede delle āsana e valgono come promemoria. L’ordine definitivo spetta a chi insegna.'));
}
