// The entry page: the salutation in motion, its five views, one sequence for the time at hand, four doors.
import {$, h, quieto} from '../interfaccia/dom.mjs';
import {glifo} from '../interfaccia/figure.mjs';
import {caricaMovimento, saluto} from '../interfaccia/movimento.mjs';
import {scorri} from '../interfaccia/partitura.mjs';
import {segnoCampo} from '../interfaccia/parti.mjs';
import {alCambioVista, vistaAttiva} from '../interfaccia/vista.mjs';
import {preferenza, ricorda} from '../nucleo/archivio.mjs';
import {quante} from '../nucleo/sequenza.mjs';
import {comeSequenza, durata, totale} from '../nucleo/tempi.mjs';
import {blocco} from '../contenuti/blocchi.mjs';
import {CAMPI, CORRISPONDENZE} from '../contenuti/corrispondenze.mjs';
import * as viste from '../letture/viste/viste.mjs';
import * as stato from '../compositore/stato.mjs';
import {offerta} from './offerta.mjs';
import {tr} from '../nucleo/lingua.mjs';

/* ---------- the moving figure ---------- */
const NUMERI = ['', tr`uno`, tr`due`, tr`tre`, tr`quattro`, tr`cinque`, tr`sei`, tr`sette`, tr`otto`, tr`nove`];
// The figure starts before the repertoire arrives, so its names are written here.
const NOMI = {
  tadasana: 'Samasthiti',
  'urdhva-vrksasana': 'Ūrdhva Hastāsana',
  uttanasana: 'Uttānāsana',
  'ardha-uttanasana': 'Ardha Uttānāsana',
  'chaturanga-dandasana': 'Caturaṅga Daṇḍāsana',
  'urdhva-mukha-svanasana': 'Ūrdhva Mukha Śvānāsana',
  'adho-mukha-svanasana': 'Adho Mukha Śvānāsana',
};
const RITARDO = 1500; // milliseconds left to the page asked for, when it is not this one

let corpo = null;
let pausa = quieto();
let visibile = true;
let vista = null; // the drawing under the figure
let voci = [];
let ultima = ''; // the phase written in the caption

function regola() {
  if (!corpo) return;
  if (!pausa && visibile && !document.hidden && vistaAttiva() === 'home') corpo.parti();
  else corpo.ferma();
  $('ferma-saluto').textContent = pausa ? tr`Riprendi il movimento` : tr`Ferma`;
  $('ferma-saluto').setAttribute('aria-pressed', pausa);
}
function didascalia(i, [, , k, verso, numero], ferma) {
  $('posa').textContent = NOMI[k];
  $('posa').href = `#asana-${k}`;
  $('conteggio').textContent = numero ? tr`Vinyāsa ${NUMERI[numero]} di nove` : tr`Stazione eretta`;
  if (ferma) $('fase').textContent = tr`respira`;
  else $('fase').textContent = verso === 'i' ? tr`inspira` : tr`espira`;
  $('fase').dataset.f = ferma ? '' : verso;
  vista?.illumina(i + 1, voci.length > 0 && !pausa);
}
// Place on the drawing: the figure left behind and how far the body has gone towards the next one.
function luogo(t, i, ferma) {
  if (ferma) return [i + 1, 0];
  const [fine, inizio] = corpo?.dati.fasi[i] ?? [1, 0];
  return [i, Math.min(1, Math.max(0, (t - inizio) / (fine - inizio)))];
}
function segui({t, i, fase, ferma, respiro}) {
  const ora = `${i} ${ferma}`;
  if (ora !== ultima) {
    ultima = ora;
    didascalia(i, fase, ferma);
  }
  if (vista?.muovi) vista.muovi(...luogo(t, i, ferma), t);
  $('apertura').style.setProperty('--respiro', respiro.toFixed(3));
}
async function apertura() {
  const tela = $('saluto');
  const dati = await caricaMovimento();
  corpo = saluto(tela, dati, segui);
  corpo.misura();
  if (quieto()) corpo.vai(dati.fasi[0][0]);
  new ResizeObserver(() => corpo.misura()).observe(tela);
  new IntersectionObserver(v => {
    visibile = v[0].isIntersecting;
    regola();
  }).observe(tela);
  document.addEventListener('visibilitychange', regola);
  const muta = () => {
    pausa = !pausa;
    regola();
  };
  tela.onclick = muta;
  $('ferma-saluto').onclick = muta;
  regola();
}
/** The figure needs its own file alone: on the entry page it moves before the rest of the site is ready. */
export async function caricaApertura() {
  if (/^#?(home|tempo-tuo)?$/.test(location.hash)) {
    await apertura().catch(console.warn);
    return;
  }
  setTimeout(() => {
    apertura().then(() => {
      spartito();
      entra();
    }, console.warn);
  }, RITARDO);
}
export const misura = () => corpo?.misura();
function entra() {
  regola();
  requestAnimationFrame(misura);
}

/* ---------- five views of the same salutation ---------- */
const LENTI = {
  partitura: [tr`Partitura`, '', tr`La linea sale durante l’inspirazione e scende durante l’espirazione.`],
  fisica: [
    tr`Moto`,
    'fisica',
    tr`La linea rappresenta l’altezza del baricentro. Il saluto comincia e termina nella stazione eretta, e l’energia finale è uguale a quella iniziale.`,
  ],
  chimica: [
    tr`Molecola`,
    'chimica',
    tr`Le prime quattro āsana ritornano al termine in ordine inverso, e la sequenza si ripiega come una forcina di RNA, con un gambo di quattro coppie e un’ansa di tre.`,
  ],
  matematica: [
    tr`Dimostrazione`,
    'matematica',
    tr`In un giro del saluto il lavoro del peso è nullo. Nella somma dei dislivelli Δh le altezze intermedie si elidono, e il totale S è zero.`,
  ],
  informatica: [
    tr`Messaggio`,
    'informatica',
    tr`Con sette simboli e dieci passaggi il saluto descrive un cammino chiuso, che ritorna al punto di partenza.`,
  ],
};
// Each view answers {host, illumina(n), muovi?(n, u, t)}: figure n, fraction u of the way to the next one, time t.
const DISEGNA = {
  partitura(q, {vai}) {
    const p = scorri(q, {scala: 3.9, tocca: vai, nome: 'Sūrya Namaskāra A, partitura'});
    const muovi = (n, u) => {
      const a = p.voci[n];
      const b = p.voci[n + 1] ?? a;
      p.punto(a.x + (b.x - a.x) * u);
    };
    return {host: p.host, illumina: p.illumina, muovi};
  },
  fisica(q, {stretta}) {
    const e = viste.energia(q, {scala: 3.1, ciclo: corpo?.dati});
    const orbita = corpo ? viste.orbita(corpo.dati, stretta ? 250 : 260) : null;
    const muovi = (n, u, t) => {
      e.punto(n, u);
      orbita?.a(t);
    };
    const host = h('div', {class: 'with-orbit'}, e.host, orbita ? h('div', {class: 'graph'}, orbita.svg) : '');
    return {host, illumina: e.illumina, muovi};
  },
  chimica: (q, {stretta}) => viste.molecola(q, {scala: stretta ? 3 : 3.7}),
  matematica: (q, {stretta}) => viste.telescopio(q, {scala: stretta ? 3.2 : 4.05}),
  informatica: (q, {stretta}) => viste.automa(q, {lato: stretta ? 330 : 360}),
};
function spartito(quale = 'partitura') {
  const parte = {...blocco('surya-a').sezioni[0], n: 1};
  const stretta = Math.min(1192, $('spartito').clientWidth || 1000) < 700;
  const vai = n => {
    const fasi = corpo?.dati.fasi;
    if (!fasi) return;
    pausa = true;
    regola();
    corpo.vai(n ? fasi[n - 1][0] + 0.01 : 0);
  };
  vista = DISEGNA[quale](comeSequenza([parte]), {stretta, vai});
  voci = parte.a;
  $('spartito').replaceChildren(vista.host);
  $('spiega').replaceChildren(
    h('p', {}, LENTI[quale][2]),
    quale === 'partitura' ? '' : h('a', {href: '#lettura-surya-a'}, tr`La lettura completa`),
  );
  $('lenti').replaceChildren(
    ...Object.entries(LENTI).map(([k, [nome, classe]]) =>
      h(
        'button',
        {type: 'button', class: classe || null, 'aria-pressed': k === quale, onclick: () => spartito(k)},
        nome,
      ),
    ),
  );
  ultima = '';
  if (corpo && !corpo.attivo()) corpo.misura();
}

/* ---------- the sequence for the time at hand ---------- */
const PROPOSTE = ['surya-a', 'mattino', 'breve', 'dolce', 'serie-1'];
function tempo() {
  const mostra = id => {
    const b = blocco(PROPOSTE.includes(id) ? id : 'mattino');
    ricorda('tempo', b.id);
    $('tempi')
      .querySelectorAll('button')
      .forEach(x => x.setAttribute('aria-pressed', x.dataset.id === b.id));
    $('proposta').replaceChildren(
      offerta(b, [h('h3', {}, b.titolo), h('p', {class: 'use'}, b.uso), h('p', {}, b.testo)]),
      scorri(comeSequenza(b.sezioni), {scala: 3.5, nome: tr`${b.titolo}, partitura`}).host,
    );
  };
  $('tempi').replaceChildren(
    ...PROPOSTE.map(id =>
      h(
        'button',
        {type: 'button', 'data-id': id, onclick: () => mostra(id)},
        durata(totale(comeSequenza(blocco(id).sezioni))),
      ),
    ),
  );
  const ora = new Date().getHours();
  mostra(preferenza('tempo', ora >= 19 || ora < 4 ? 'dolce' : 'mattino'));
}

/* ---------- four doors, and the way back to the last sequence ---------- */
const FIGURE_PORTE = {
  fisica: 'ustrasana',
  chimica: 'chaturanga-dandasana',
  matematica: 'virabhadrasana-i',
  informatica: 'eka-pada-koundinyasana-i',
};
function porte() {
  const porta = ([k, c]) => {
    const esempi = Object.values(CORRISPONDENZE)
      .filter(x => x.campo === k)
      .map(x => x.titolo)
      .slice(0, 4);
    return h(
      'li',
      {class: k},
      h('span', {class: 'figure'}, glifo(FIGURE_PORTE[k], true)),
      segnoCampo(k),
      h('h3', {}, h('a', {href: `#letture-${k}`}, c.lettura)),
      h('p', {}, c.descrizione),
      h('p', {class: 'eg'}, `${esempi.join(', ')}.`),
    );
  };
  $('porte').replaceChildren(...Object.entries(CAMPI).map(porta));
}
function riprendi() {
  const [id, ultimaAperta] = stato.elenco().find(([, x]) => quante(x.q)) ?? [];
  const a = $('again');
  a.hidden = !id;
  if (!id) return;
  a.textContent = tr`Riprendi «${ultimaAperta.q.titolo}»`;
  a.onclick = () => stato.passaA(id);
}

export function avviaHome() {
  spartito();
  tempo();
  porte();
  alCambioVista(attiva => {
    if (attiva === 'home') riprendi();
    entra();
  });
}
