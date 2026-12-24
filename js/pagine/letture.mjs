// The atlas of the correspondences and the page of a single reading.
import {$, h} from '../interfaccia/dom.mjs';
import {glifo} from '../interfaccia/figure.mjs';
import {caricaMovimento} from '../interfaccia/movimento.mjs';
import {scorri} from '../interfaccia/partitura.mjs';
import {sceltaCampo, segnoCampo, voltaPagina} from '../interfaccia/parti.mjs';
import {preferenza, ricorda} from '../nucleo/archivio.mjs';
import {comeSequenza, durata, totale} from '../nucleo/tempi.mjs';
import {blocco} from '../contenuti/blocchi.mjs';
import {CORRISPONDENZE, GRADI} from '../contenuti/corrispondenze.mjs';
import {ideeDi} from '../idee/indice.mjs';
import * as L from '../letture/calcolo.mjs';
import * as viste from '../letture/viste/viste.mjs';
import {comandi} from './offerta.mjs';

const LARGHEZZA_STRETTA = 760;

export const eLettura = id => id === 'mia' || Object.hasOwn(CORRISPONDENZE, id);
function segnoGrado(id) {
  const g = GRADI[CORRISPONDENZE[id].grado];
  return h('span', {class: 'grade', title: g.descrizione}, g.nome);
}

/* ---------- the atlas ---------- */
const primeFrasi = (testo, n) =>
  testo
    .split(/(?<=\.) /)
    .slice(0, n)
    .join(' ');
export function atlante(campo = '') {
  const carta = ([id, c]) =>
    h(
      'li',
      {class: c.campo},
      h('span', {class: 'figure'}, glifo(blocco(id).figura, true)),
      segnoCampo(c.campo),
      segnoGrado(id),
      h('h2', {}, h('a', {href: `#lettura-${id}`}, c.titolo)),
      h('p', {class: 'of'}, blocco(id).titolo),
      h('p', {}, primeFrasi(c.regge, 2)),
    );
  $('campi').replaceChildren(...sceltaCampo(campo, atlante));
  $('gradi').replaceChildren(
    ...Object.values(GRADI).map(g => h('span', {}, h('span', {class: 'grade'}, g.nome), g.descrizione)),
  );
  $('atlante').replaceChildren(
    ...Object.entries(CORRISPONDENZE)
      .filter(([, c]) => !campo || c.campo === campo)
      .map(carta),
  );
}

/* ---------- the four readings of a sequence ---------- */
// A reading is shown only where it says something about this sequence; otherwise the reason is given in one line.
const TACE = {
  fisica(q) {
    const m = L.moto(q);
    if (m.max - m.min >= 5) return '';
    const quanto = Math.max(1, Math.round(m.max - m.min));
    return `Moto: il baricentro si sposta di ${quanto} per cento della statura, quindi l’energia è quasi costante.`;
  },
  chimica: q =>
    L.piega(L.una(q).map(e => e.a.k)).length ? '' : 'Molecola: nessuna āsana ritorna, quindi la catena non si ripiega.',
  matematica(q) {
    const p = L.prova(q);
    const derivate = p.righe.length - p.assunte;
    if (derivate > 2) return '';
    if (!derivate) return 'Dimostrazione: nessuna posizione poggia su un’altra della sequenza.';
    const quali = derivate === 1 ? 'una sola posizione poggia' : 'due sole posizioni poggiano';
    return `Dimostrazione: ${quali} su altre della sequenza.`;
  },
  informatica: q =>
    L.motivo(L.distesa(q).map(a => a.k))
      ? ''
      : 'Messaggio: nessun passaggio si ripete, quindi non c’è nulla da abbreviare.',
};

const quarto = (campo, titolo, testo, corpo, dati) => ({campo, titolo, testo, corpo, dati});
function misureDelCorpo(ridisegna) {
  const campo = (nome, valore, min, max, cambia) => {
    const cambiato = e => {
      const v = +e.target.value;
      if (!(v >= min && v <= max)) return;
      cambia(v);
      ricorda('corpo', [L.corpo.massa, L.corpo.statura]);
      ridisegna();
    };
    return h('label', {}, nome, h('input', {type: 'number', value: valore, min, max, step: 1, onchange: cambiato}));
  };
  return h(
    'div',
    {class: 'body-size'},
    campo('Massa, kg', L.corpo.massa, 30, 200, v => {
      L.corpo.massa = v;
    }),
    campo('Statura, cm', Math.round(L.corpo.statura * 100), 120, 220, v => {
      L.corpo.statura = v / 100;
    }),
  );
}
function quattro(q, {ciclo, ridisegna}) {
  const stretta = innerWidth < LARGHEZZA_STRETTA;
  const e = viste.energia(q, {ciclo});
  const c = viste.molecola(q);
  const p = viste.prova(q, {essenziale: stretta});
  const a = viste.automa(q);
  const ripiegata = L.piega(L.una(q).map(x => x.a.k)).length > 0;
  const derivata = L.prova(q).tesi >= 0;
  return [
    quarto(
      'fisica',
      'Il paesaggio di energia',
      'La linea segue l’altezza del baricentro, calcolata sul modello del corpo. Moltiplicata per il peso, quell’altezza è l’energia potenziale, indicata in joule sotto ogni figura.',
      h('div', {}, e.host, misureDelCorpo(ridisegna)),
      e.dati,
    ),
    quarto(
      'chimica',
      'La catena ripiegata',
      ripiegata
        ? 'Due āsana uguali si legano quando fra loro ce ne sono almeno tre, come le basi di un filamento di RNA. Il disegno mostra il massimo numero di coppie che si possono formare senza incroci.'
        : 'Due āsana uguali possono legarsi quando fra loro ce ne sono almeno tre. In questa sequenza nessuna posizione ritorna e la catena resta distesa.',
      c.host,
      c.dati,
    ),
    quarto(
      'matematica',
      'La derivazione',
      derivata
        ? `Ogni āsana poggia sulle posizioni che la preparano, quando compaiono prima nella sequenza, e senza preparazioni è assunta come ipotesi. La posizione raggiunta dalla catena più lunga fa da tesi.${stretta ? ' Su uno schermo stretto compare la sola dimostrazione minima.' : ''}`
        : 'Ogni āsana poggia sulle posizioni che la preparano, quando compaiono prima nella sequenza. Qui nessuna ne ha, e tutte sono assunte come ipotesi.',
      p.host,
      p.dati,
    ),
    quarto(
      'informatica',
      'Il messaggio',
      'Ogni āsana è un simbolo. Il grafo mostra i passaggi dall’una all’altra, più marcati quando sono frequenti. I numeri indicano quanto la sequenza è varia e quanto si potrebbe abbreviare.',
      a.host,
      a.dati,
    ),
  ];
}

/* ---------- the page of a reading ---------- */
const SALUTO = 'surya-a'; // the one sequence whose motion is known at every instant: it has two sections of its own

const sommaChiusa = q =>
  h(
    'section',
    {class: 'reading matematica'},
    segnoCampo('matematica'),
    h('h2', {}, 'La somma che si chiude'),
    h(
      'p',
      {class: 'under'},
      'Ogni movimento solleva o abbassa il baricentro di un tratto Δh. S è la somma dei tratti percorsi fino a quel punto, in per cento della statura.',
    ),
    h('div', {class: 'inout'}, viste.telescopio(q, {scala: 4}).host),
    h(
      'div',
      {class: 'argument'},
      h(
        'p',
        {},
        'Sommando le differenze fra altezze vicine, ogni altezza intermedia compare due volte, una con il segno più e una con il segno meno, e si cancella. Rimane la differenza fra l’ultima e la prima. Il saluto finisce in piedi come era cominciato, e la somma è zero.',
      ),
      h(
        'p',
        {},
        'Il lavoro compiuto dal peso è proporzionale a quella somma ed è nullo a ogni giro. La fatica resta tutta, perché i muscoli spendono energia nel salire e la discesa non la rende.',
      ),
    ),
  );
const orbitaChiusa = ciclo =>
  h(
    'div',
    {class: 'two phase'},
    h('div', {class: 'graph'}, viste.orbita(ciclo, 320).svg),
    h(
      'div',
      {},
      h('h3', {}, 'Un’orbita chiusa'),
      h(
        'p',
        {},
        'Nello spazio delle fasi, con l’altezza del baricentro in ascissa e la sua velocità in ordinata, il saluto disegna una curva che torna al punto di partenza. Ripeterlo significa percorrere di nuovo la stessa orbita: è un moto periodico. La curva attraversa l’asse orizzontale otto volte, quante sono le inversioni del baricentro fra salita e discesa.',
      ),
    ),
  );
function sezioneLettura(x, ciclo) {
  const messaggio = x.campo === 'informatica';
  return h(
    'section',
    {class: `reading ${x.campo}`},
    segnoCampo(x.campo),
    h('h2', {}, x.titolo),
    h('p', {class: 'under'}, x.testo),
    messaggio ? h('div', {class: 'two'}, x.corpo, viste.tabella(x.dati)) : h('div', {class: 'inout'}, x.corpo),
    x.campo === 'fisica' && ciclo ? orbitaChiusa(ciclo) : '',
    messaggio ? '' : viste.tabella(x.dati),
  );
}
const giudizio = c =>
  h(
    'div',
    {class: 'verdict'},
    h('div', {}, h('h2', {}, 'Dove regge'), h('p', {}, c.regge)),
    h('div', {}, h('h2', {}, 'Dove si ferma'), h('p', {}, c.limite)),
    h('div', {class: 'use'}, h('h2', {}, 'Nella pratica'), h('p', {}, c.pratica)),
  );
function approfondimenti(id) {
  const idee = ideeDi(id);
  if (!idee.length) return '';
  const voci = idee.flatMap((x, i) => [i ? ', ' : '', h('a', {href: `#idea-${x.id}`}, x.titolo)]);
  return h('p', {class: 'deeper'}, 'Dimostrazioni e algoritmi su questa sequenza: ', voci, '.');
}
function leggiMisure() {
  const salvate = preferenza('corpo', null);
  if (!Array.isArray(salvate)) return;
  const [massa, statura] = salvate;
  if (massa >= 30 && massa <= 200 && statura >= 1.2 && statura <= 2.2) Object.assign(L.corpo, {massa, statura});
}
const vicina = id => id && {href: `#lettura-${id}`, testo: CORRISPONDENZE[id].titolo};

// Long drawings open on the part that matters.
function centraDisegni(pagina) {
  for (const x of pagina.querySelectorAll('.score')) {
    if (x.dataset.centro) x.scrollLeft = x.dataset.centro - x.clientWidth / 2;
  }
}

/** Prepares the reading of a ready sequence, or of the open one if id is «mia», and returns the function that draws it. */
export async function lettura(id, mia) {
  const b = blocco(id);
  const q = b ? comeSequenza(b.sezioni) : mia;
  const c = CORRISPONDENZE[id];
  const pagina = $('lettura');
  leggiMisure();
  if (!L.una(q).length) {
    return () =>
      pagina.replaceChildren(
        h('h1', {}, 'La tua sequenza'),
        h(
          'p',
          {},
          'La sequenza è ancora vuota. ',
          h('a', {href: '#componi'}, 'Aggiungi qualche āsana'),
          ' e torna qui.',
        ),
      );
  }
  const ciclo = id === SALUTO ? await caricaMovimento().catch(() => null) : null;
  const perche = x => {
    const sempre = x.campo === c?.campo || (x.campo === 'matematica' && id === SALUTO);
    return sempre ? '' : TACE[x.campo](q);
  };
  const disegna = () => {
    const y = scrollY;
    const tutte = quattro(q, {ciclo, ridisegna: disegna}).map(x => ({...x, tace: perche(x)}));
    const parlano = tutte.filter(x => !x.tace);
    const tacciono = tutte.filter(x => x.tace);
    if (c) parlano.sort((x, z) => (z.campo === c.campo) - (x.campo === c.campo));
    const ids = Object.keys(CORRISPONDENZE);
    const i = ids.indexOf(id);
    pagina.replaceChildren(
      h('p', {class: 'path'}, h('a', {href: '#letture'}, 'Letture'), ' / ', b ? b.titolo : 'La tua sequenza'),
      c ? h('p', {class: 'marks'}, segnoCampo(c.campo), segnoGrado(id)) : '',
      h('h1', {}, c ? c.titolo : (q.titolo ?? 'La tua sequenza')),
      h('p', {class: 'ask'}, b ? `${b.titolo}, ${durata(totale(q))}` : 'La sequenza aperta nel compositore'),
      c ? giudizio(c) : '',
      b ? comandi(b) : '',
      h(
        'section',
        {class: 'reading'},
        h('h2', {}, 'La sequenza'),
        h('div', {class: 'inout'}, scorri(q, {scala: 3.3}).host),
      ),
      ...parlano.map(x => (x.campo === 'matematica' && id === SALUTO ? sommaChiusa(q) : sezioneLettura(x, ciclo))),
      tacciono.length
        ? h(
            'section',
            {class: 'mute'},
            h('h2', {}, 'Letture che qui aggiungono poco'),
            h(
              'ul',
              {},
              tacciono.map(x => h('li', {}, x.tace)),
            ),
          )
        : '',
      voltaPagina('Altre letture', vicina(ids[i - 1]), i >= 0 ? vicina(ids[i + 1]) : null),
      approfondimenti(id),
      h('p', {class: 'note'}, h('a', {href: '#lezione-processi'}, 'Definizioni, formule e limiti del metodo'), '.'),
    );
    scrollTo(0, y);
    requestAnimationFrame(() => requestAnimationFrame(() => centraDisegni(pagina)));
  };
  return disegna;
}
