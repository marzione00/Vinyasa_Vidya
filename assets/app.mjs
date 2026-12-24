// Vinyāsa Vidyā: the pages of the site and the composer.
import {h, $, glifo} from './dom.mjs';
import {REP, FAMIGLIE, SCHEDE, carica, asana, voce, vuota, pulita, secondiSezione, totale, quante, durata, dettaglio} from './sequenza.mjs';
import {BLOCCHI, GRUPPI} from './blocchi.mjs';
import {CAMPI, CORRISPONDENZE} from './corrispondenze.mjs';
import * as studio from './studio.mjs';
import * as inizio from './inizio.mjs';
import {scorri} from './partitura.mjs';
import * as letture from './pagina-letture.mjs';
import {indiceIdee, paginaIdea, eIdea, titoloIdea} from './idee.mjs';
import {caricaMeccanica, una} from './letture.mjs';
import * as V from './viste.mjs';
import {FORMATI, INCHIOSTRI, caricaMetriche, impagina, svg, mancanti} from './foglio.mjs';
import {tutte, salva, scrivi, preferenza, ricorda, nuovoId, inLink, daLink, nomeFile, scarica} from './archivio.mjs';
import {pdf} from './pdf.mjs';
import {latex} from './latex.mjs';
import {pratica} from './pratica.mjs';
import {NOME} from './config.mjs';

const VISTE = {home: `${NOME} · Comporre sequenze di āsana`, componi: `Componi · ${NOME}`, repertorio: `Repertorio · ${NOME}`, sequenze: `Pratica · ${NOME}`, lezioni: `Studia · ${NOME}`, testi: `Testi e fonti · ${NOME}`, letture: `Letture · ${NOME}`, idee: `Dimostrazioni e algoritmi · ${NOME}`, crediti: `Licenza e crediti · ${NOME}`};
const copia = x => structuredClone(x), {piega, fregio} = studio;
let destra, archivio, id, Q, sel = null, passato = [], futuro = [], guida = null, stampa = {formato: 'scheda', colonne: 5, inchiostro: 'terra', schede: true}, scheda = 'asana', attesa = 0;

/* ---------- messages ---------- */
let spegni = 0;
function avviso(testo, azione) {
  document.querySelector('.toast')?.remove(); clearTimeout(spegni);
  const t = h('div', {class: 'toast', role: 'status'}, testo, azione ? h('button', {type: 'button', onclick: () => { t.remove(); azione[1](); }}, azione[0]) : null);
  document.body.append(t); spegni = setTimeout(() => t.remove(), azione ? 9000 : 4500);
}

/* ---------- pages ---------- */
function vista(v, zona, titolo, sotto = v) {
  document.body.dataset.vista = v; document.title = titolo ? `${titolo} · ${NOME}` : VISTE[v];
  document.querySelectorAll('.languages a').forEach(a => a.toggleAttribute('aria-current', false)); document.querySelector(`.languages a[href="#${sotto}"]`)?.setAttribute('aria-current', 'page');
  if (v !== 'componi') { guida?.ferma(); scrollTo(0, 0); requestAnimationFrame(() => scrollTo(0, 0)); } else { if (zona) area(zona); disegna(); }
  if (v === 'home') riprendi(); inizio.entra();
}
async function indirizzo() {
  const t = ({pratica: 'sequenze', studia: 'lezioni'})[location.hash.slice(1)] ?? location.hash.slice(1);
  if (t.startsWith('sequenza=')) {
    const q = await daLink(t.slice(9)); history.replaceState(null, '', '#componi');
    if (q) { apri(q); vista('componi', 'sequenza'); avviso('Sequenza ricevuta e aggiunta alle tue.'); } else { vista('home'); avviso('Il collegamento non contiene una sequenza leggibile.'); }
    return;
  }
  if (t === 'tempo-tuo') { if (document.body.dataset.vista !== 'home') vista('home'); return; }
  const [, tipo, x] = /^(asana|lezione|sequenza|lettura|letture|idea)-(.+)$/.exec(t) ?? [];
  if (tipo === 'asana' && asana(x)) { studio.schedaAsana(x, k => { aggiungi(k); avviso(`${asana(k).n} aggiunta a «${Q.titolo}».`, ['Vedi', () => { location.hash = '#componi'; }]); }, k => { const q = pulita({titolo: `${asana(k).n}, con i vinyāsa`, sezioni: studio.conVinyasa(k, true).sezioni}); apri(q); location.hash = '#componi'; }); return vista('asana', '', asana(x).n, 'repertorio'); }
  if (tipo === 'lezione' && studio.eLezione(x)) return vista('lezione', '', studio.lezione(x, apriBlocco), 'lezioni');
  if (tipo === 'letture') { letture.atlante(CAMPI[x] ? x : ''); return vista('letture'); }
  if (tipo === 'lettura' && letture.eLettura(x)) { await letture.lettura(x, {mia: Q, apri: apriBlocco, pratica: praticaOra}); return vista('lettura', '', x === 'mia' ? Q.titolo : CORRISPONDENZE[x][1], 'letture'); }
  if (tipo === 'idea' && eIdea(x)) { paginaIdea(x, {apri: apriBlocco}); return vista('idea', '', titoloIdea(x), 'letture'); }
  if (t === 'idee') return vista(t, '', '', 'letture');
  if (tipo === 'sequenza' && BLOCCHI.some(b => b.id === x)) { vista('sequenze'); requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(t).scrollIntoView({block: 'center'}))); return; }
  if (t === 'testi') return vista(t, '', '', 'lezioni');
  vista(Object.hasOwn(VISTE, t) ? t : 'home');
}
const area = z => { $('componi').dataset.area = z; document.querySelectorAll('.areas-bar button').forEach(b => b.setAttribute('aria-pressed', b.dataset.area === z)); };
function riprendi() { const x = [...archivio].filter(([, v]) => quante(v.q)).sort((a, b) => b[1].t - a[1].t)[0], a = $('again'); a.hidden = !x; if (x) { a.textContent = 'Riprendi «' + x[1].q.titolo + '»'; a.onclick = () => { passaA(x[0]); }; } }
const daBlocco = b => pulita({titolo: b.t, ritmo: 5, sezioni: copia(b.s)}), apriBlocco = b => { apri(daBlocco(b)); };
const praticaOra = b => { apriBlocco(b); location.hash = '#componi'; $('pratica').click(); };
function home() {
  inizio.spartito(); inizio.tempo(apriBlocco, praticaOra); inizio.porte(); letture.atlante(); indiceIdee();
}

/* ---------- the sequence and its history ---------- */
function apri(q) { id = nuovoId(); archivio.set(id, {q, t: Date.now()}); Q = q; sel = null; passato = []; futuro = []; ricorda('attiva', id); conserva(); }
function passaA(x) { if (!archivio.has(x)) return; id = x; Q = archivio.get(x).q; sel = null; passato = []; futuro = []; ricorda('attiva', id); if (document.body.dataset.vista === 'componi') disegna(); }
function conserva() { archivio.set(id, {q: Q, t: Date.now()}); const ok = salva(archivio); $('salvato').textContent = ok ? 'Salvato nel browser' : 'Il browser non permette di salvare: scarica il file'; }
let gruppo = '';
function cambia(f, g = '') {          // g: changes of the same kind in a row are undone together
  if (!g || g !== gruppo) { passato.push(JSON.stringify(Q)); if (passato.length > 200) passato.shift(); } gruppo = g; futuro = []; f(); conserva();
}
function storia(da, verso) { if (!da.length) return; verso.push(JSON.stringify(Q)); Q = JSON.parse(da.pop()); gruppo = ''; sel = sel && Q.sezioni[sel.s]?.a[sel.i] ? sel : null; conserva(); disegna(); }
const scelta = () => sel && Q.sezioni[sel.s]?.a[sel.i];
function aggiungi(k) {
  let s = Q.sezioni.length - 1, i = Q.sezioni[s].a.length; if (scelta()) { s = sel.s; i = sel.i + 1; }
  if (quante(Q) >= 600) return avviso('Una sequenza contiene al massimo 600 āsana.');
  cambia(() => Q.sezioni[s].a.splice(i, 0, voce(k))); sel = {s, i}; disegna(); document.querySelector('.row [aria-pressed=true]')?.scrollIntoView({block: 'nearest'});
}
function sposta(da, a) {               // a.i is the place in the row before the asana is lifted
  if (da.s === a.s && (a.i === da.i || a.i === da.i + 1)) return;
  cambia(() => { const [x] = Q.sezioni[da.s].a.splice(da.i, 1), i = da.s === a.s && a.i > da.i ? a.i - 1 : a.i; Q.sezioni[a.s].a.splice(i, 0, x); sel = {s: a.s, i}; }); disegna();
}
function passoLato(v) {
  const {s, i} = sel;
  if (v < 0) { if (i) sposta(sel, {s, i: i - 1}); else if (s) sposta(sel, {s: s - 1, i: Q.sezioni[s - 1].a.length}); } else if (i < Q.sezioni[s].a.length - 1) sposta(sel, {s, i: i + 2}); else if (s < Q.sezioni.length - 1) sposta(sel, {s: s + 1, i: 0});
}
function togli() { if (!scelta()) return; const {s, i} = sel; cambia(() => Q.sezioni[s].a.splice(i, 1)); const n = Q.sezioni[s].a.length; sel = n ? {s, i: Math.min(i, n - 1)} : null; disegna(); }
function duplica() { const x = scelta(); if (!x) return; cambia(() => Q.sezioni[sel.s].a.splice(sel.i + 1, 0, copia(x))); sel = {s: sel.s, i: sel.i + 1}; disegna(); }

/* ---------- drawing the composer ---------- */
function disegna() { if (!Q) return; const b = $('tavolo'), y = b.scrollTop; tavolo(); b.scrollTop = y; intestazione(); documento(); archivioPagina(); }
function intestazione() {
  if (document.activeElement !== $('titolo')) $('titolo').value = Q.titolo;
  $('tempo').textContent = durata(totale(Q)); $('conto').textContent = `${quante(Q)} āsana in ${Q.sezioni.length} ${Q.sezioni.length === 1 ? 'parte' : 'parti'}`; $('annulla').disabled = !passato.length; $('ripeti').disabled = !futuro.length;
}
const tessera = (a, extra = {}) => { const z = asana(a.k); return h('button', {type: 'button', class: 'tile', ...extra}, glifo(a.k), h('span', {}, z.n)); };
function tavolo() {
  let n = 0;
  $('tavolo').replaceChildren(...Q.sezioni.map((s, si) => h('section', {class: 'section', 'aria-label': s.t || 'Parte'},
    h('header', {},
      h('input', {type: 'text', value: s.t, maxlength: 120, 'aria-label': 'Titolo della parte', oninput: e => { cambia(() => { s.t = e.target.value; }, 't' + si); rimanda(); }}),
      h('label', {}, 'volte', h('input', {type: 'number', min: 1, max: 108, value: s.n, 'aria-label': 'Quante volte si ripete', onchange: e => { cambia(() => { s.n = Math.min(108, Math.max(1, Math.round(+e.target.value) || 1)); }); disegna(); }})),
      h('span', {class: 'time'}, durata(secondiSezione(s, Q.ritmo))),
      h('button', {type: 'button', class: 'quiet', disabled: si === 0, 'aria-label': `Sposta in su ${s.t}`, onclick: () => { cambia(() => Q.sezioni.splice(si - 1, 0, Q.sezioni.splice(si, 1)[0])); sel = null; disegna(); }}, '↑'),
      h('button', {type: 'button', class: 'quiet', disabled: si === Q.sezioni.length - 1, 'aria-label': `Sposta in giù ${s.t}`, onclick: () => { cambia(() => Q.sezioni.splice(si + 1, 0, Q.sezioni.splice(si, 1)[0])); sel = null; disegna(); }}, '↓'),
      h('button', {type: 'button', class: 'quiet', 'aria-label': `Togli la parte ${s.t}`, onclick: () => { cambia(() => { Q.sezioni.splice(si, 1); if (!Q.sezioni.length) Q.sezioni = vuota().sezioni; }); sel = null; disegna(); avviso('Parte tolta.', ['Annulla', () => storia(passato, futuro)]); }}, 'Togli')),
    h('ol', {class: 'row', 'data-s': si}, s.a.length ? s.a.map((a, i) => { n++; const t = tessera(a, {'aria-pressed': sel?.s === si && sel?.i === i, 'data-s': si, 'data-i': i, title: asana(a.k).i}); t.append(h('span', {class: 'n'}, n), h('span', {class: 'd'}, dettaglio(a)), a.n ? h('span', {class: 'm', title: 'Ha una nota'}) : ''); return h('li', {}, t); })
      : h('li', {class: 'hint'}, 'Scegli un’āsana dal repertorio, oppure trascinala qui.')),
    s.x ? h('textarea', {rows: 2, maxlength: 1000, value: s.x, 'aria-label': 'Testo della parte', oninput: e => { cambia(() => { s.x = e.target.value; }, 'x' + si); rimanda(); }}) : null)));
  // The hint must not be squeezed in the width of a tile.
  document.querySelectorAll('.row .hint').forEach(e => { e.style.width = 'auto'; });
}
const rimanda = () => { intestazione(); clearTimeout(attesa); attesa = setTimeout(() => { if (['anteprima', 'equilibrio', 'partitura'].includes(scheda)) documento(); }, 350); };

/* ---------- left side ---------- */
function elenco() {
  const t = piega($('cerca').value.trim()).split(/\s+/).filter(Boolean), f = $('famiglia').value; const out = []; let ultima = -1;
  for (const a of REP) {
    if (f[0] === 'l' ? a.g !== +f[1] : f[0] === 's' ? studio.serie(a.k) !== f[1] : f !== '' && a.f !== +f) continue; if (!studio.trova(a, t)) continue;
    if (a.f !== ultima) { ultima = a.f; out.push(h('li', {class: 'title'}, FAMIGLIE[a.f])); }
    const b = tessera({k: a.k}, {'data-k': a.k, 'aria-label': `Aggiungi ${a.n}`}); b.append(h('small', {}, a.i)); out.push(h('li', {}, b));
  }
  $('elenco').replaceChildren(...(out.length ? out : [h('li', {class: 'title'}, 'Nessuna āsana con questo nome')]));
}
function blocchi() {
  $('blocchi').replaceChildren(...GRUPPI.flatMap((g, i) => [h('li', {class: 'title'}, g), ...BLOCCHI.filter(b => b.gr === i).map(b => h('li', {}, h('strong', {}, b.t), h('p', {}, b.testo), fregio(studio.chiavi(b), 14), h('p', {class: 'k'}, studio.misura(b)),
    h('div', {class: 'tools'}, h('button', {type: 'button', onclick: () => { cambia(() => { if (Q.sezioni.length === 1 && !Q.sezioni[0].a.length) Q.sezioni = []; Q.sezioni.push(...daBlocco(b).sezioni); }); disegna(); area('sequenza'); avviso(`«${b.t}» aggiunto in fondo.`, ['Annulla', () => storia(passato, futuro)]); $('tavolo').scrollTop = 1e6; }}, 'Aggiungi in fondo'))))]));
}
function archivioPagina() {
  $('mie').replaceChildren(...[...archivio].sort((a, b) => b[1].t - a[1].t).map(([x, v]) => h('li', {'aria-current': x === id}, h('strong', {}, v.q.titolo), h('p', {class: 'k'}, `${quante(v.q)} āsana · ${durata(totale(v.q))}`),
    h('div', {class: 'tools'}, x === id ? null : h('button', {type: 'button', onclick: () => passaA(x)}, 'Apri'), h('button', {type: 'button', onclick: () => { const q = copia(v.q); q.titolo = q.titolo.slice(0, 110) + ' (copia)'; apri(q); disegna(); }}, 'Duplica'),
      h('button', {type: 'button', onclick: () => { archivio.delete(x); salva(archivio); if (x === id) { const altra = [...archivio.keys()][0]; if (altra) passaA(altra); else apri(vuota()); } disegna(); avviso(`«${v.q.titolo}» eliminata.`, ['Annulla', () => { archivio.set(x, v); salva(archivio); passaA(x); disegna(); }]); }}, 'Elimina')))));
}

/* ---------- document side ---------- */
const campo = (nome, el, largo) => { const i = 'c' + Math.random().toString(36).slice(2, 8); el.id = i; return h('label', {for: i, class: largo ? 'wide' : null}, nome, el); };
const menu = (voci, v, f) => { const e = h('select', {onchange: x => f(x.target.value)}, Object.entries(voci).map(([k, t]) => h('option', {value: k}, t))); e.value = v; return e; };
function documento() {
  const host = $('pannello'); if (scheda !== 'pratica') { guida?.ferma(); guida = null; }
  if (scheda === 'asana') return paginaAsana(host);
  if (scheda === 'testi') return paginaTesti(host);
  if (scheda === 'partitura') return paginaPartitura(host);
  if (scheda === 'equilibrio') return studio.paginaEquilibrio(host, Q, inserisci);
  if (scheda === 'anteprima') return paginaAnteprima(host);
  guida?.ferma(); guida = pratica(host, copia(Q));
}
let lente = 'partitura';
function paginaPartitura(host) {
  if (!una(Q).length) return host.replaceChildren(h('p', {class: 'empty'}, 'Quando la sequenza contiene qualche āsana, qui compaiono le sue letture: partitura, moto, molecola, dimostrazione, messaggio.'));
  const x = host.querySelector('.score')?.scrollLeft ?? 0, fila = una(Q), qui = scelta() ? fila.findIndex(e => e.si === sel.s && e.i === sel.i) : -1; let v, sotto = '';
  if (lente === 'partitura') { v = scorri(Q, {tocca: n => { sel = {s: v.voci[n].si, i: v.voci[n].i}; tavolo(); v.illumina(n); document.querySelector('.row [aria-pressed=true]')?.scrollIntoView({block: 'nearest'}); }}); sotto = h('p', {class: 'note'}, 'La linea sale inspirando e scende espirando. Nelle posizioni tenute ha un’onda per ogni respiro. Si stampa su un foglio A3 dalla scheda Anteprima.'); if (scelta()) v.illumina(v.voci.findIndex(e => e.si === sel.s && e.i === sel.i), 'instant'); }
  else { v = {fisica: V.energia, chimica: V.molecola, matematica: V.prova, informatica: V.automa}[lente](Q); sotto = [V.tabella(v.dati), h('p', {class: 'note'}, h('a', {href: '#lettura-mia'}, 'Tutte le letture di questa sequenza'), '.')]; if (qui >= 0) v.illumina(qui, 'instant'); }
  host.replaceChildren(h('div', {class: 'chips lens small', role: 'group', 'aria-label': 'Lettura'}, [['partitura', 'Partitura'], ...Object.entries(CAMPI).map(([k, c]) => [k, c[1]])].map(([k, t]) => h('button', {type: 'button', class: k === 'partitura' ? null : k, 'aria-pressed': k === lente, onclick: () => { lente = k; paginaPartitura(host); }}, t))), v.host, ...[sotto].flat()); if (qui < 0) { const c = host.querySelector('.score'); if (c) c.scrollLeft = x; }
}
function inserisci(o) { cambia(() => Q.sezioni[o.s].a.splice(o.i, 0, {...voce(o.k), ...(o.l ? {l: o.l} : {}), ...(o.m ? {u: 'm', r: o.m} : {})})); sel = {s: o.s, i: o.i}; disegna(); avviso(`${asana(o.k).n} inserita.`, ['Annulla', () => storia(passato, futuro)]); }
function paginaAsana(host) {
  const a = scelta(); if (!a) return host.replaceChildren(h('p', {class: 'empty'}, 'Scegli un’āsana della sequenza per regolarne durata, lato e nota. Le āsana si spostano trascinandole; sul telefono tieni premuto prima di trascinare.'));
  const z = asana(a.k), m = (f, g) => { cambia(f, g); tavolo(); intestazione(); };
  const quanto = h('input', {type: 'number', min: a.u === 'm' ? .5 : 1, max: a.u === 'm' ? 90 : 300, step: a.u === 'm' ? .5 : 1, value: a.r, oninput: e => { const v = +e.target.value; if (v > 0) m(() => { a.r = a.u === 'm' ? Math.min(90, Math.max(.5, v)) : Math.min(300, Math.max(1, Math.round(v))); }, 'r'); }});
  const unita = a.u === 'v' ? 'v' + a.f : a.u;
  host.replaceChildren(h('div', {class: 'chosen'}, h('span', {class: 'stand'}, glifo(a.k)), h('div', {}, h('h2', {}, z.n), h('p', {}, z.i), h('p', {class: 'how'}, SCHEDE[a.k].c, ' ', h('a', {href: '#asana-' + a.k}, 'Scheda completa')),
    h('div', {class: 'fields'},
      campo('Si misura in', menu({r: 'respiri', m: 'minuti', vi: 'un’inspirazione', ve: 'un’espirazione'}, unita, v => { m(() => { a.u = v[0]; a.f = v[1] ?? ''; a.r = v === 'm' ? 1 : v === 'r' ? 5 : 1; }); paginaAsana(host); })),
      a.u === 'v' ? null : campo(a.u === 'm' ? 'Minuti' : 'Respiri', quanto),
      campo('Lato', menu({n: 'non indicato', 2: 'due lati', d: 'solo destra', s: 'solo sinistra'}, a.l, v => m(() => { a.l = v; }))),
      campo('Nota per chi pratica', h('textarea', {rows: 2, maxlength: 600, value: a.n, oninput: e => m(() => { a.n = e.target.value; }, 'n')}), true)),
    h('div', {class: 'tools'}, h('button', {type: 'button', onclick: () => passoLato(-1)}, '← Prima'), h('button', {type: 'button', onclick: () => passoLato(1)}, 'Dopo →'), h('button', {type: 'button', onclick: duplica}, 'Duplica'), h('button', {type: 'button', onclick: togli}, 'Togli')))));
}
function paginaTesti(host) {
  const c = (nome, k, max, righe, largo) => campo(nome, h(righe ? 'textarea' : 'input', {rows: righe, maxlength: max, value: Q[k], oninput: e => { cambia(() => { Q[k] = e.target.value; }, k); rimanda(); }}), largo);
  host.replaceChildren(h('div', {class: 'fields'}, c('Sottotitolo', 'sottotitolo', 200, 0, true), c('Insegnante o autore', 'autore', 120), campo('Secondi per un respiro', h('input', {type: 'number', min: 2, max: 20, step: .5, value: Q.ritmo, oninput: e => { const v = +e.target.value; if (v >= 2 && v <= 20) { cambia(() => { Q.ritmo = v; }, 'ritmo'); tavolo(); rimanda(); } }})),
    c('Epigrafe', 'epigrafe', 800, 3, true), c('Fonte dell’epigrafe', 'fonte', 200, 0, true), c('Nota finale', 'nota', 2000, 4, true)),
    h('p', {class: 'note'}, 'Il titolo si scrive sopra la sequenza. La durata è calcolata dai respiri e serve da orientamento.'));
}
function paginaAnteprima(host) {
  const m = k => v => { stampa[k] = k === 'colonne' ? +v : k === 'schede' ? v === 'si' : v; ricorda('stampa', stampa); paginaAnteprima(host); };
  const fogli = svg(impagina(Q, stampa)), ignoti = mancanti([Q.titolo, Q.sottotitolo, Q.autore, Q.epigrafe, Q.fonte, Q.nota, ...Q.sezioni.flatMap(s => [s.t, s.x, ...s.a.map(a => a.n)])].join(''));
  host.replaceChildren(h('div', {class: 'fields'}, campo('Formato', menu(FORMATI, stampa.formato, m('formato'))), stampa.formato === 'commentata' ? campo('Testo delle schede', menu({si: 'stampato', no: 'escluso'}, stampa.schede ? 'si' : 'no', m('schede'))) : stampa.formato === 'partitura' ? null : campo('Figure per riga', menu({4: '4', 5: '5', 6: '6'}, stampa.colonne, m('colonne'))), campo('Inchiostro', menu(Object.fromEntries(Object.entries(INCHIOSTRI).map(([k, v]) => [k, v[0]])), stampa.inchiostro, m('inchiostro')))),
    ignoti ? h('p', {class: 'note'}, `Questi segni non sono compresi nei caratteri del sito e nel PDF diventano un punto interrogativo: ${ignoti}`) : '',
    h('div', {class: 'preview'}, fogli), h('div', {class: 'tools'}, h('button', {type: 'button', class: 'primary', onclick: creaPdf}, 'Crea PDF'), h('button', {type: 'button', onclick: () => scarica(nomeFile(Q.titolo) + '.tex', new Blob([latex(Q, stampa.colonne)], {type: 'text/plain'}))}, 'Sorgente LaTeX')));
}
async function creaPdf() {
  if (!quante(Q)) return avviso('La sequenza è vuota.');
  try { const b = await pdf(impagina(Q, stampa), {titolo: Q.titolo, autore: Q.autore}); await scarica(nomeFile(Q.titolo) + '.pdf', b); avviso('PDF pronto.'); } catch (e) { console.error(e); avviso('Il PDF non è stato creato. Ricarica la pagina e riprova.'); }
}

/* ---------- dragging: mouse and pen at once, finger after a short hold ---------- */
function trascina() {
  let d = null, timer = 0;
  const luogo = (x, y) => {
    const r = document.elementsFromPoint(x, y).map(e => e.closest?.('.section')).find(Boolean)?.querySelector('.row'); if (!r) return null;
    const v = [...r.querySelectorAll('.tile')].map(e => [e, e.getBoundingClientRect()]); if (!v.length) return {r, s: +r.dataset.s, i: 0};
    let best = null, m = Infinity; for (const [e, b] of v) { const dx = x - (b.left + b.width / 2), dy = y - (b.top + b.height / 2), q = dx * dx + dy * dy * 4; if (q < m) { m = q; best = [e, dx > 0]; } }
    return {r, e: best[0].parentElement, dopo: best[1], s: +r.dataset.s, i: +best[0].dataset.i + (best[1] ? 1 : 0)};
  };
  const pulisci = () => { document.querySelectorAll('.prima, .dopo, .qui').forEach(e => e.classList.remove('prima', 'dopo', 'qui')); };
  const alza = () => { d.via = true; d.t.closest('li').classList.add('dragging'); document.body.classList.add('trascina'); d.g = h('div', {class: 'ghost'}, d.t.cloneNode(true)); document.body.append(d.g); muovi(d.x, d.y); if (d.k && matchMedia('(max-width: 900px)').matches) area('sequenza'); };
  const muovi = (x, y) => {
    d.g.style.transform = `translate(${x - 50}px, ${y - 60}px)`; pulisci(); const l = d.l = luogo(x, y); if (l?.e) l.e.classList.add(l.dopo ? 'dopo' : 'prima'); else l?.r.classList.add('qui');
    const b = $('tavolo'), q = b.getBoundingClientRect(); if (y < q.top + 40) b.scrollTop -= 14; else if (y > q.bottom - 40) b.scrollTop += 14;
  };
  const fine = ok => { clearTimeout(timer); if (!d) return; const x = d; d = null; if (!x.via) return; x.g.remove(); x.t.closest('li')?.classList.remove('dragging'); document.body.classList.remove('trascina'); pulisci(); fermaClic = true; setTimeout(() => { fermaClic = false; }, 40); if (ok && x.l) { if (x.k) { cambia(() => Q.sezioni[x.l.s].a.splice(x.l.i, 0, voce(x.k))); sel = {s: x.l.s, i: x.l.i}; disegna(); } else sposta(x.da, x.l); } };
  let fermaClic = false;       // the click that ends a drag must not open what lies under the pointer
  addEventListener('pointerdown', e => { const t = e.target.closest?.('#componi .tile'); if (!t || e.button) return; d = {t, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, k: t.dataset.k, da: t.dataset.k ? null : {s: +t.dataset.s, i: +t.dataset.i}, p: e.pointerId, dito: e.pointerType === 'touch'}; if (d.dito) timer = setTimeout(() => d && alza(), 380); });
  addEventListener('pointermove', e => { if (!d || e.pointerId !== d.p) return; d.x = e.clientX; d.y = e.clientY; if (d.via) return muovi(d.x, d.y); if (Math.hypot(d.x - d.x0, d.y - d.y0) > 7) { if (d.dito) { clearTimeout(timer); d = null; } else alza(); } });
  addEventListener('pointerup', () => fine(true)); addEventListener('pointercancel', () => fine(false)); addEventListener('keydown', e => { if (e.key === 'Escape') fine(false); });
  addEventListener('touchmove', e => { if (d?.via) e.preventDefault(); }, {passive: false}); addEventListener('contextmenu', e => { if (e.target.closest?.('#componi .tile') && d?.dito) e.preventDefault(); });
  addEventListener('click', e => { if (fermaClic) { e.stopPropagation(); e.preventDefault(); } }, true);
}

/* ---------- tabs ---------- */
function schede(lista, f) {
  const v = [...lista.querySelectorAll('[role=tab]')], vai = (t, fuoco) => { v.forEach(x => { x.setAttribute('aria-selected', x === t); x.tabIndex = x === t ? 0 : -1; }); if (fuoco) t.focus(); f(t.dataset.scheda); };
  v.forEach((t, i) => { t.onclick = () => vai(t); t.onkeydown = e => { const p = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (p) { e.preventDefault(); vai(v[(i + p + v.length) % v.length], true); } }; });
  return nome => vai(v.find(t => t.dataset.scheda === nome));
}

/* ---------- start ---------- */
async function parti() {
  $('theme').onclick = () => { const c = document.documentElement.dataset.theme === 'chiaro'; if (c) delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = 'chiaro'; try { localStorage.setItem('vinyasa-tema', c ? 'scuro' : 'chiaro'); } catch { /* the theme lasts for this visit */ } $('theme').textContent = c ? 'Tema chiaro' : 'Tema scuro'; inizio.tema(); };
  if (document.documentElement.dataset.theme === 'chiaro') $('theme').textContent = 'Tema scuro';
  if (/^#?(home|tempo-tuo)?$/.test(location.hash)) await inizio.apertura().catch(e => console.warn(e)); else setTimeout(() => inizio.apertura().then(() => { inizio.spartito(); inizio.entra(); }, console.warn), 1500);
  await Promise.all([carica(), caricaMetriche(), caricaMeccanica()]);
  archivio = tutte(); const a = preferenza('attiva', ''), p = preferenza('stampa', null); if (p && FORMATI[p.formato] && INCHIOSTRI[p.inchiostro]) stampa = {formato: p.formato, colonne: [4, 5, 6].includes(p.colonne) ? p.colonne : 5, inchiostro: p.inchiostro, schede: p.schede !== false};
  if (archivio.has(a)) { id = a; Q = archivio.get(a).q; } else if (archivio.size) { id = [...archivio.keys()][0]; Q = archivio.get(id).q; } else { id = nuovoId(); Q = vuota(); }
  home(); studio.repertorio(); studio.percorso(apriBlocco, praticaOra); studio.sequenze(apriBlocco); studio.lezioni(); studio.testi(); blocchi();
  $('famiglia').replaceChildren(h('option', {value: ''}, 'Tutte le famiglie'), ...FAMIGLIE.map((f, i) => h('option', {value: i}, f)), h('optgroup', {label: 'Livello'}, Object.entries(studio.GRADI).map(([k, t]) => h('option', {value: 'l' + k}, t))), h('optgroup', {label: 'Serie'}, Object.entries(studio.SERIE).map(([k, t]) => h('option', {value: 's' + k}, t)))); $('cerca').oninput = $('famiglia').onchange = elenco; elenco();
  $('elenco').onclick = e => { const t = e.target.closest('.tile'); if (t) { aggiungi(t.dataset.k); if (matchMedia('(max-width: 900px)').matches) avviso(`${asana(t.dataset.k).n} aggiunta.`, ['Vedi', () => area('sequenza')]); } };
  destra = schede($('schede-documento'), n => { scheda = n; documento(); });
  schede($('schede-studio'), n => document.querySelectorAll('#studio > .panel').forEach(x => { x.hidden = x.id !== 'studio-' + n; }));
  $('tavolo').addEventListener('click', e => { const t = e.target.closest('.tile'); if (!t) return; sel = {s: +t.dataset.s, i: +t.dataset.i}; tavolo(); document.querySelector(`.row .tile[data-s="${sel.s}"][data-i="${sel.i}"]`)?.focus({preventScroll: true}); if (scheda === 'partitura') documento(); else destra('asana'); if (matchMedia('(max-width: 900px)').matches) area('documento'); });
  $('tavolo').addEventListener('keydown', e => { const t = e.target.closest('.tile'); if (!t) return; sel = {s: +t.dataset.s, i: +t.dataset.i}; const f = () => document.querySelector('.row [aria-pressed=true]')?.focus(); if (e.altKey && e.key === 'ArrowLeft') { e.preventDefault(); passoLato(-1); f(); } else if (e.altKey && e.key === 'ArrowRight') { e.preventDefault(); passoLato(1); f(); } else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); togli(); f(); } });
  $('titolo').oninput = e => { cambia(() => { Q.titolo = e.target.value; }, 'titolo'); rimanda(); }; $('titolo').onchange = e => { if (!e.target.value.trim()) { Q.titolo = 'Senza titolo'; conserva(); intestazione(); } };
  $('annulla').onclick = () => storia(passato, futuro); $('ripeti').onclick = () => storia(futuro, passato);
  addEventListener('keydown', e => { if (!(e.ctrlKey || e.metaKey) || document.body.dataset.vista !== 'componi' || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return; const k = e.key.toLowerCase(); if (k === 'z') { e.preventDefault(); e.shiftKey ? storia(futuro, passato) : storia(passato, futuro); } else if (k === 'y') { e.preventDefault(); storia(futuro, passato); } });
  $('parte').onclick = () => { cambia(() => Q.sezioni.push({t: 'Nuova parte', n: 1, x: '', a: []})); sel = null; disegna(); $('tavolo').scrollTop = 1e6; const i = document.querySelectorAll('.section header input[type=text]'); i[i.length - 1].select(); };
  $('pdf').onclick = () => { creaPdf(); destra('anteprima'); }; $('pratica').onclick = () => { destra('pratica'); area('documento'); allarga(true); };
  const allarga = l => { document.body.dataset.largo = l; $('largo').textContent = l ? 'Torna alla sequenza' : 'Allarga'; }; $('largo').onclick = () => allarga(document.body.dataset.largo !== 'true');
  $('nuova').onclick = () => { apri(vuota()); disegna(); area('sequenza'); $('titolo').select(); };
  $('file-scarica').onclick = () => scarica(nomeFile(Q.titolo) + '.json', new Blob([JSON.stringify(Q, null, 1)], {type: 'application/json'}));
  $('file-apri').onclick = () => $('file').click(); $('file').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; let q = null; if (f.size < 2e6) try { q = pulita(JSON.parse(await f.text())); } catch { /* reported below */ } if (q) { apri(q); disegna(); avviso('Sequenza aperta.'); } else avviso('Il file non contiene una sequenza di questo sito.'); };
  $('link').onclick = async () => { const l = await inLink(Q); if (l.length > 16000) return avviso('La sequenza è troppo lunga per un collegamento: scarica il file.'); $('link-testo').value = l; $('link-riga').hidden = false; $('link-testo').select(); try { await navigator.clipboard.writeText(l); avviso('Collegamento copiato.'); } catch { avviso('Copia il collegamento dal riquadro.'); } };
  $('cancella').onclick = () => { const prima = new Map(archivio); archivio.clear(); salva(archivio); apri(vuota()); disegna(); avviso('Tutte le sequenze sono state cancellate da questo browser.', ['Annulla', () => { archivio = prima; salva(archivio); passaA([...prima.keys()][0]); disegna(); }]); };
  document.querySelectorAll('.areas-bar button').forEach(b => { b.onclick = () => area(b.dataset.area); });
  trascina(); addEventListener('hashchange', indirizzo); document.body.dataset.pronto = 'si'; await indirizzo();
}
parti().catch(e => { console.error(e); $('guasto').hidden = false; });
