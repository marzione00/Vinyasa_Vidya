// The atlas of the correspondences and the page of a single reading.
import {h, $, glifo} from './dom.mjs';
import {asana, durata, totale} from './sequenza.mjs';
import {BLOCCHI} from './blocchi.mjs';
import {CAMPI, CORRISPONDENZE} from './corrispondenze.mjs';
import {scorri} from './partitura.mjs';
import {caricaMovimento} from './movimento.mjs';
import * as L from './letture.mjs';
import * as V from './viste.mjs';
import {suona, ferma, suonando} from './suono.mjs';
import {preferenza, ricorda} from './archivio.mjs';
const blocco = id => BLOCCHI.find(b => b.id === id);
export const segno = campo => h('span', {class: 'field ' + campo}, CAMPI[campo][0]);
export const eLettura = id => id === 'mia' || !!CORRISPONDENZE[id];
export function atlante(campo = '') {
  const filtro = [['', 'Tutte'], ...Object.entries(CAMPI).map(([k, v]) => [k, v[0]])], v = Object.entries(CORRISPONDENZE).filter(([, c]) => !campo || c[0] === campo);
  $('campi').replaceChildren(...filtro.map(([k, t]) => h('button', {type: 'button', class: k || null, 'aria-pressed': k === campo, onclick: () => atlante(k)}, t)));
  $('atlante').replaceChildren(...v.map(([id, [c, t, esatto]]) => { const b = blocco(id); return h('li', {class: c}, h('span', {class: 'figure'}, glifo(b.g, true)), segno(c), h('h2', {}, h('a', {href: '#lettura-' + id}, t)), h('p', {class: 'of'}, b.t), h('p', {}, esatto.split(/(?<=\.) /).slice(0, 2).join(' '))); }));
}
// A melody that can be heard; the figures light up in turn.
export function ascolta(vista) {
  const b = h('button', {type: 'button', class: 'primary', onclick: () => { if (suonando()) return ferma(); b.textContent = 'Ferma'; suona(vista.mel, {nota: i => vista.illumina(i, true), fine: () => { b.textContent = 'Ascolta'; }}); }}, 'Ascolta'); return b;
}
// The four readings of any sequence, as [field, title, text, element, readouts].
export function quattro(q, {ciclo, ridisegna} = {}) {
  const e = V.energia(q, {ciclo}), c = V.molecola(q), m = V.melodia(q), a = V.automa(q), P = (v, min, max, f) => h('input', {type: 'number', value: v, min, max, step: 1, onchange: x => { const y = +x.target.value; if (y >= min && y <= max) { f(y); ricorda('corpo', [L.corpo.massa, L.corpo.statura]); ridisegna?.(); } }});
  return [
    ['fisica', 'Il paesaggio di energia', 'L’altezza della linea è quella del baricentro, calcolata sul modello del corpo; moltiplicata per il peso dà l’energia potenziale in joule. Salire costa, scendere restituisce.', h('div', {}, e.host, h('div', {class: 'body-size'}, h('label', {}, 'Massa, kg', P(L.corpo.massa, 30, 200, y => { L.corpo.massa = y; })), h('label', {}, 'Statura, cm', P(Math.round(L.corpo.statura * 100), 120, 220, y => { L.corpo.statura = y / 100; })))), e.dati],
    ['chimica', 'La catena ripiegata', c.dati[1][1] === '0' ? 'Due āsana uguali possono legarsi se fra loro ce ne sono almeno tre. In questa sequenza nessuna posizione ritorna: la catena resta distesa.' : 'Due āsana uguali si legano se fra loro ce ne sono almeno tre, come le basi di un filamento di RNA. L’algoritmo di Nussinov trova il numero massimo di coppie annidate.', c.host, c.dati],
    ['musica', 'La melodia', 'Ogni altezza del baricentro diventa una nota di una scala pentatonica: distesi il suono più grave, in piedi il più acuto. Un movimento vale un battito, una posizione tenuta fino a quattro.', h('div', {}, m.host, h('div', {class: 'tools'}, ascolta(m))), m.dati],
    ['calcolo', 'Il messaggio', 'Ogni āsana è un simbolo. Il grafo mostra gli stati e i passaggi, tanto più marcati quanto più frequenti; i numeri dicono quanto la sequenza è varia e quanto si può abbreviare.', a.host, a.dati],
  ];
}
export async function lettura(id, {mia, apri, pratica}) {
  ferma(); const salvo = preferenza('corpo', null); if (Array.isArray(salvo) && salvo[0] >= 30 && salvo[0] <= 200 && salvo[1] >= 1.2 && salvo[1] <= 2.2) [L.corpo.massa, L.corpo.statura] = salvo;
  const b = blocco(id), q = b ? {ritmo: 5, sezioni: b.s} : mia, cor = CORRISPONDENZE[id], main = $('lettura');
  if (!L.una(q).length) return main.replaceChildren(h('h1', {}, 'La tua sequenza'), h('p', {}, 'La sequenza è ancora vuota. ', h('a', {href: '#componi'}, 'Aggiungi qualche āsana'), ' e torna qui.'));
  const ciclo = id === 'surya-a' ? await caricaMovimento().catch(() => null) : null, intera = {ritmo: q.ritmo, sezioni: q.sezioni};
  const disegna = () => {
    const y = scrollY, ids = Object.keys(CORRISPONDENZE), i = ids.indexOf(id), parti = quattro(intera, {ciclo, ridisegna: disegna});
    if (cor) parti.sort((x, z) => (z[0] === cor[0]) - (x[0] === cor[0]));
    main.replaceChildren(h('p', {class: 'path'}, h('a', {href: '#letture'}, 'Letture'), ' / ', b ? b.t : 'La tua sequenza'), cor ? segno(cor[0]) : '', h('h1', {}, cor ? cor[1] : q.titolo ?? 'La tua sequenza'), h('p', {class: 'ask'}, b ? `${b.t}, ${durata(totale(q))}` : 'La sequenza aperta nel compositore'),
      cor ? h('div', {class: 'verdict'}, h('div', {}, h('h2', {}, 'Dove regge'), h('p', {}, cor[2])), h('div', {}, h('h2', {}, 'Dove si ferma'), h('p', {}, cor[3]))) : '',
      b ? h('div', {class: 'tools'}, h('button', {type: 'button', class: 'primary', onclick: () => pratica(b)}, 'Pratica ora'), h('a', {class: 'button', href: '#componi', onclick: () => apri(b)}, 'Apri nel compositore')) : '',
      h('section', {class: 'reading'}, h('h2', {}, 'La sequenza'), h('div', {class: 'inout'}, scorri(q, {scala: 3.3}).host)),
      ...parti.map(([c, t, p, v, d]) => h('section', {class: 'reading ' + c}, segno(c), h('h2', {}, t), h('p', {class: 'under'}, p), c === 'calcolo' ? h('div', {class: 'two'}, v, V.tabella(d)) : h('div', {class: 'inout'}, v), c === 'fisica' && ciclo ? orbitaViva(ciclo) : '', c === 'calcolo' ? '' : V.tabella(d))),
      h('nav', {class: 'turn', 'aria-label': 'Altre letture'}, i > 0 ? h('a', {href: '#lettura-' + ids[i - 1]}, '← ' + CORRISPONDENZE[ids[i - 1]][1]) : h('span'), i >= 0 && i < ids.length - 1 ? h('a', {href: '#lettura-' + ids[i + 1]}, CORRISPONDENZE[ids[i + 1]][1] + ' →') : h('span')),
      h('p', {class: 'note'}, h('a', {href: '#lezione-processi'}, 'Definizioni, formule e limiti del metodo'), '.'));
    scrollTo(0, y);
  };
  disegna();
}
const orbitaViva = ciclo => { const o = V.orbita(ciclo, 320); return h('div', {class: 'two phase'}, h('div', {class: 'graph'}, o.svg), h('div', {}, h('h3', {}, 'Un’orbita chiusa'), h('p', {}, 'Nello spazio delle fasi, con l’altezza del baricentro in ascissa e la sua velocità in ordinata, il saluto disegna una curva che torna al punto di partenza. Ripeterlo significa percorrere di nuovo la stessa orbita: è un moto periodico. La curva attraversa l’asse orizzontale otto volte, quante sono le inversioni del baricentro fra salita e discesa.'))); };
