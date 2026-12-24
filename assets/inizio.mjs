// The entry page: the salutation in motion, one sequence for the time at hand, three doors.
import {h, $, glifo} from './dom.mjs';
import {asana, durata, totale} from './sequenza.mjs';
import {BLOCCHI} from './blocchi.mjs';
import {caricaMovimento, saluto} from './movimento.mjs';
import {scorri} from './partitura.mjs';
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
      linea?.illumina(i + 1, voci.length && !pausa);
    }
    if (linea) linea.punto(luogo(t, i, ferma)); $('apertura').style.setProperty('--respiro', respiro.toFixed(3));
  });
  corpo.misura(); if (quieto.matches) corpo.vai(d.fasi[0][0]);
  new ResizeObserver(() => corpo.misura()).observe(tela); new IntersectionObserver(v => { visibile = v[0].isIntersecting; regola(); }).observe(tela); document.addEventListener('visibilitychange', regola);
  const muta = () => { pausa = !pausa; regola(); }; tela.onclick = muta; $('ferma-saluto').onclick = muta; regola();
}
function regola() { if (!corpo) return; const va = !pausa && visibile && !document.hidden && document.body.dataset.vista === 'home'; va ? corpo.parti() : corpo.ferma(); $('ferma-saluto').textContent = pausa ? 'Riprendi il movimento' : 'Ferma'; $('ferma-saluto').setAttribute('aria-pressed', pausa); }
export const entra = () => { regola(); requestAnimationFrame(() => corpo?.misura()); };
export const tema = () => corpo?.misura();
// Place on the score: the mark runs from one figure to the next while the body moves.
const luogo = (t, i, ferma) => { const v = voci, [fine, inizio] = corpo?.dati.fasi[i] ?? [1, 0], a = v[i], b = v[i + 1]; if (!b) return v.at(-1).x; return ferma ? b.x : a.x + (b.x - a.x) * Math.min(1, Math.max(0, (t - inizio) / (fine - inizio))); };

export function spartito() {
  const s = BLOCCHI.find(b => b.id === 'surya-a').s[0], q = {ritmo: 5, sezioni: [{...s, n: 1, a: s.a.map(a => a.k === 'adho-mukha-svanasana' ? a : {...a})}]};
  const fasi = corpo?.dati.fasi; linea = scorri(q, {scala: 3.9, tocca: n => { if (!fasi) return; pausa = true; regola(); corpo.vai(n ? fasi[n - 1][0] + .01 : 0); }, nome: 'Sūrya Namaskāra A, partitura'}); voci = linea.voci; $('spartito').replaceChildren(linea.host); ultima = -1; if (!corpo?.attivo()) corpo?.misura();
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
export function porte(n) {
  const P = [['#sequenze', 'Pratica', 'virabhadrasana-ii', `Un percorso in sei tappe, dal primo saluto alla prima serie completa, e ${n.sequenze} sequenze pronte da scegliere per livello, durata e tema.`], ['#componi', 'Componi', 'natarajasana', 'Le figure si dispongono trascinandole. La sequenza si stampa in PDF, anche come partitura in formato A3.'], ['#lezioni', 'Studia', 'padmasana', `Dieci lezioni, i testi e le fonti, una scheda per ciascuna delle ${n.asana} voci del repertorio.`]];
  $('porte').replaceChildren(...P.map(([a, t, k, x]) => h('li', {}, h('span', {class: 'figure'}, glifo(k, true)), h('h2', {}, h('a', {href: a}, t)), h('p', {}, x))));
}
