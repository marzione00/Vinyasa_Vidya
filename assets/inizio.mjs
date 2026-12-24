// The entry page: the salutation in motion, one sequence for the time at hand, three doors.
import {h, $, glifo} from './dom.mjs';
import {asana, durata, totale} from './sequenza.mjs';
import {BLOCCHI} from './blocchi.mjs';
import {caricaMovimento, saluto} from './movimento.mjs';
import {scorri} from './partitura.mjs';
import * as V from './viste.mjs';
import {ascolta} from './pagina-letture.mjs';
import {CAMPI, CORRISPONDENZE} from './corrispondenze.mjs';
import {tocca as suonaNota, ferma as zittisci, suonando} from './suono.mjs';
import {preferenza, ricorda} from './archivio.mjs';
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
let corpo, pausa = quieto.matches, visibile = true, linea = null, voci = [], ultima = -1;
const NUMERI = ['', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove'];
const NOMI = {'urdhva-vrksasana': 'Ūrdhva Hastāsana', uttanasana: 'Uttānāsana', 'ardha-uttanasana': 'Ardha Uttānāsana', 'chaturanga-dandasana': 'Caturaṅga Daṇḍāsana', 'urdhva-mukha-svanasana': 'Ūrdhva Mukha Śvānāsana', 'adho-mukha-svanasana': 'Adho Mukha Śvānāsana', tadasana: 'Samasthiti'};

// Called before the drawings arrive: it needs the movement alone.
export async function apertura() {
  const d = await caricaMovimento(), tela = $('saluto');
  corpo = saluto(tela, d, ({t, i, fase, ferma, respiro}) => {
    if (i !== ultima || corpo?.ultimoFermo !== ferma) {
      ultima = i; if (corpo) corpo.ultimoFermo = ferma; const [, , k, f, n] = fase;
      $('posa').textContent = NOMI[k]; $('posa').href = '#asana-' + k; $('conteggio').textContent = n ? `Vinyāsa ${NUMERI[n]} di nove` : 'Stazione eretta'; $('fase').textContent = ferma ? 'respira' : f === 'i' ? 'inspira' : 'espira'; $('fase').dataset.f = ferma ? '' : f;
      linea?.illumina(i + 1, voci.length > 0 && !pausa);
    }
    if (linea) { const [n, u] = luogo(t, i, ferma); linea.muovi?.(n, u, t); } $('apertura').style.setProperty('--respiro', respiro.toFixed(3));
  });
  corpo.misura(); if (quieto.matches) corpo.vai(d.fasi[0][0]);
  new ResizeObserver(() => corpo.misura()).observe(tela); new IntersectionObserver(v => { visibile = v[0].isIntersecting; regola(); }).observe(tela); document.addEventListener('visibilitychange', regola);
  const muta = () => { pausa = !pausa; regola(); }; tela.onclick = muta; $('ferma-saluto').onclick = muta; regola();
}
function regola() { if (!corpo) return; const va = !pausa && visibile && !document.hidden && document.body.dataset.vista === 'home'; va ? corpo.parti() : corpo.ferma(); $('ferma-saluto').textContent = pausa ? 'Riprendi il movimento' : 'Ferma'; $('ferma-saluto').setAttribute('aria-pressed', pausa); }
export const entra = () => { regola(); requestAnimationFrame(() => corpo?.misura()); };
export const tema = () => corpo?.misura();
// Place on the drawing: the figure left behind and how far the body has gone towards the next one.
const luogo = (t, i, ferma) => { const [fine, inizio] = corpo?.dati.fasi[i] ?? [1, 0]; return ferma ? [i + 1, 0] : [i, Math.min(1, Math.max(0, (t - inizio) / (fine - inizio)))]; };

const LENTI = {
  partitura: ['Partitura', '', 'La linea sale inspirando e scende espirando.'],
  fisica: ['Moto', 'fisica', 'L’altezza della linea è quella del baricentro: il saluto è un giro chiuso, che torna all’energia di partenza.'],
  chimica: ['Molecola', 'chimica', 'Le prime quattro āsana ritornano alla fine in ordine inverso. La sequenza si ripiega come una forcina di RNA: un gambo di quattro coppie e un’ansa di tre.'],
  musica: ['Melodia', 'musica', 'Ogni altezza del baricentro diventa una nota: in piedi l’acuto, a terra il grave.'],
  calcolo: ['Messaggio', 'calcolo', 'Sette simboli e dieci passaggi: il saluto è una passeggiata chiusa su un grafo.'],
};
export function spartito(quale = 'partitura') {
  const s = BLOCCHI.find(b => b.id === 'surya-a').s[0], q = {ritmo: 5, sezioni: [{...s, n: 1}]}, fasi = corpo?.dati.fasi, larga = Math.min(1192, $('spartito').clientWidth || 1000), stretta = larga < 700; zittisci();
  const vai = n => { if (!fasi) return; pausa = true; regola(); corpo.vai(n ? fasi[n - 1][0] + .01 : 0); };
  if (quale === 'partitura') { const p = scorri(q, {scala: 3.9, tocca: vai, nome: 'Sūrya Namaskāra A, partitura'}); linea = {host: p.host, illumina: p.illumina, muovi: (n, u) => { const a = p.voci[n], b = p.voci[n + 1] ?? a; p.punto(a.x + (b.x - a.x) * u); }}; }
  if (quale === 'fisica') { const e = V.energia(q, {scala: 3.1, ciclo: corpo?.dati}), o = corpo ? V.orbita(corpo.dati, stretta ? 250 : 260) : null; linea = {host: h('div', {class: 'with-orbit'}, e.host, o ? h('div', {class: 'graph'}, o.svg) : ''), illumina: e.illumina, muovi: (n, u, t) => { e.punto(n, u); o?.a(t); }}; }
  if (quale === 'chimica') linea = V.molecola(q, {scala: stretta ? 3 : 3.7});
  if (quale === 'musica') { const m = V.melodia(q, {scala: 3.9}); let ultimaNota = -1, vivo = false; const b = h('button', {type: 'button', 'aria-pressed': false, onclick: () => { vivo = !vivo; b.setAttribute('aria-pressed', vivo); b.textContent = vivo ? 'Silenzia la figura' : 'Fai suonare la figura'; if (vivo) { zittisci(); if (pausa) { pausa = false; regola(); } } }}, 'Fai suonare la figura');
    linea = {host: h('div', {}, m.host, h('div', {class: 'tools centre'}, ascolta(m), b)), illumina: (n, x) => { if (suonando()) return; m.illumina(n, x); if (vivo && n !== ultimaNota && !pausa) suonaNota(m.mel[n].m); ultimaNota = n; }}; }
  if (quale === 'calcolo') linea = V.automa({ritmo: 5, sezioni: [{...s, n: 1}]}, {lato: stretta ? 330 : 360});
  voci = s.a; $('spartito').replaceChildren(linea.host); $('spiega').replaceChildren(h('p', {}, LENTI[quale][2]), quale === 'partitura' ? '' : h('a', {href: '#lettura-surya-a'}, 'La lettura completa'));
  $('lenti').replaceChildren(...Object.entries(LENTI).map(([k, [t, c]]) => h('button', {type: 'button', class: c || null, 'aria-pressed': k === quale, onclick: () => spartito(k)}, t))); ultima = -1; if (corpo && !corpo.attivo()) corpo.misura();
}

/* ---------- the sequence for the time at hand ---------- */
const TEMPI = ['surya-a', 'mattino', 'breve', 'dolce', 'serie-1'];
export function tempo(apri, pratica) {
  const v = TEMPI.map(id => BLOCCHI.find(b => b.id === id)), min = b => durata(totale({ritmo: 5, sezioni: b.s})), ora = new Date().getHours(), scelto = preferenza('tempo', ora >= 19 || ora < 4 ? 'dolce' : 'mattino');
  const mostra = id => {
    const b = v.find(x => x.id === id) ?? v[1]; ricorda('tempo', b.id); $('tempi').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.id === b.id));
    $('proposta').replaceChildren(h('div', {class: 'offer'}, h('div', {}, h('h3', {}, b.t), h('p', {class: 'use'}, b.uso), h('p', {}, b.testo)), h('div', {class: 'tools'}, h('button', {type: 'button', class: 'primary', onclick: () => pratica(b)}, 'Pratica ora'), h('a', {class: 'button', href: '#componi', onclick: () => apri(b)}, 'Apri nel compositore'))), scorri({ritmo: 5, sezioni: b.s}, {scala: 3.5, nome: `${b.t}, partitura`}).host);
  };
  $('tempi').replaceChildren(...v.map(b => h('button', {type: 'button', 'data-id': b.id, onclick: () => mostra(b.id)}, min(b)))); mostra(scelto);
}
export function porte() {
  const FIG = {fisica: 'schiena', chimica: 'surya-a', musica: 'surya-b', calcolo: 'serie-3'}, K = {fisica: 'ustrasana', chimica: 'chaturanga-dandasana', musica: 'virabhadrasana-i', calcolo: 'eka-pada-koundinyasana-i'};
  $('porte').replaceChildren(...Object.entries(CAMPI).map(([k, [nome, t, x]]) => { const n = Object.values(CORRISPONDENZE).filter(c => c[0] === k), e = CORRISPONDENZE[FIG[k]]; return h('li', {class: k}, h('span', {class: 'figure'}, glifo(K[k], true)), h('span', {class: 'field ' + k}, nome), h('h3', {}, h('a', {href: '#letture-' + k}, t)), h('p', {}, x), h('p', {class: 'eg'}, n.map(c => c[1]).slice(0, 4).join(', ') + '.')); }));
}
