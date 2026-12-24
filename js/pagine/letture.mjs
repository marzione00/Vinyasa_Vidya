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
import {tr} from '../nucleo/lingua.mjs';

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
    return tr`Moto: l’altezza del baricentro varia di ${quanto} per cento della statura, e l’energia è quasi costante.`;
  },
  chimica: q =>
    L.piega(L.una(q).map(e => e.a.k)).length
      ? ''
      : tr`Molecola: nessuna āsana ricorre a distanza sufficiente, e la catena non si ripiega.`,
  matematica(q) {
    const p = L.prova(q);
    const derivate = p.righe.length - p.assunte;
    if (derivate > 2) return '';
    if (!derivate) return tr`Dimostrazione: nessuna posizione si fonda su un’altra della sequenza.`;
    const quali = derivate === 1 ? tr`una sola posizione si fonda` : tr`due sole posizioni si fondano`;
    return tr`Dimostrazione: ${quali} su altre della sequenza.`;
  },
  informatica: q =>
    L.motivo(L.distesa(q).map(a => a.k))
      ? ''
      : tr`Messaggio: nessun passaggio si ripete, e non è possibile alcuna abbreviazione.`,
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
    campo(tr`Massa, kg`, L.corpo.massa, 30, 200, v => {
      L.corpo.massa = v;
    }),
    campo(tr`Statura, cm`, Math.round(L.corpo.statura * 100), 120, 220, v => {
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
      tr`Il paesaggio di energia`,
      tr`La linea rappresenta l’altezza del baricentro, calcolata sul modello del corpo. Moltiplicata per il peso, tale altezza fornisce l’energia potenziale, indicata in joule sotto ogni figura.`,
      h('div', {}, e.host, misureDelCorpo(ridisegna)),
      e.dati,
    ),
    quarto(
      'chimica',
      tr`La catena ripiegata`,
      ripiegata
        ? tr`Due āsana uguali si legano quando sono separate da almeno altre tre, come le basi di un filamento di RNA. Il disegno mostra il massimo numero di coppie che si possono formare senza intersezioni.`
        : tr`Due āsana uguali possono legarsi quando sono separate da almeno altre tre. In questa sequenza nessuna posizione ricorre a distanza sufficiente, e la catena rimane distesa.`,
      c.host,
      c.dati,
    ),
    quarto(
      'matematica',
      tr`La derivazione`,
      derivata
        ? tr`Ogni āsana si fonda sulle posizioni che la preparano, quando compaiono in precedenza nella sequenza, e in assenza di preparazioni è assunta come ipotesi. La posizione raggiunta dalla catena più lunga assume il ruolo di tesi.${stretta ? tr` Su uno schermo stretto è rappresentata la sola dimostrazione minima.` : ''}`
        : tr`Ogni āsana si fonda sulle posizioni che la preparano, quando compaiono in precedenza nella sequenza. In questo caso nessuna ne possiede, e tutte sono assunte come ipotesi.`,
      p.host,
      p.dati,
    ),
    quarto(
      'informatica',
      tr`Il messaggio`,
      tr`Ogni āsana è un simbolo. Il grafo rappresenta i passaggi dall’una all’altra, con un tratto più marcato per i più frequenti. I valori numerici esprimono la varietà della sequenza e la misura in cui potrebbe essere abbreviata.`,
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
    h('h2', {}, tr`Una somma nulla`),
    h(
      'p',
      {class: 'under'},
      tr`Ogni movimento innalza o abbassa il baricentro di un tratto Δh. S è la somma dei tratti percorsi fino a quel punto, in per cento della statura.`,
    ),
    h('div', {class: 'inout'}, viste.telescopio(q, {scala: 4}).host),
    h(
      'div',
      {class: 'argument'},
      h(
        'p',
        {},
        tr`Sommando le differenze fra altezze consecutive, ogni altezza intermedia compare due volte, con segni opposti, e si elide. Rimane la differenza fra l’ultima e la prima. Poiché il saluto comincia e termina nella stazione eretta, la somma è nulla.`,
      ),
      h(
        'p',
        {},
        tr`Il lavoro compiuto dal peso è proporzionale a tale somma ed è nullo a ogni giro. Ciò non riduce il dispendio muscolare, in quanto l’energia impiegata nella salita non viene restituita nella discesa.`,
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
      h('h3', {}, tr`Un’orbita chiusa`),
      h(
        'p',
        {},
        tr`Nello spazio delle fasi, con l’altezza del baricentro in ascissa e la sua velocità in ordinata, il saluto descrive una curva che ritorna al punto di partenza. La sua ripetizione equivale a percorrere nuovamente la stessa orbita, e il moto è dunque periodico. La curva interseca l’asse orizzontale otto volte, quante sono le inversioni del moto del baricentro.`,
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
    h('div', {}, h('h2', {}, tr`Fondamento`), h('p', {}, c.regge)),
    h('div', {}, h('h2', {}, tr`Limiti`), h('p', {}, c.limite)),
    h('div', {class: 'use'}, h('h2', {}, tr`Indicazioni per la pratica`), h('p', {}, c.pratica)),
  );
function approfondimenti(id) {
  const idee = ideeDi(id);
  if (!idee.length) return '';
  const voci = idee.flatMap((x, i) => [i ? ', ' : '', h('a', {href: `#idea-${x.id}`}, x.titolo)]);
  return h('p', {class: 'deeper'}, tr`Dimostrazioni e algoritmi collegati a questa sequenza: `, voci, '.');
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
        h('h1', {}, tr`La tua sequenza`),
        h(
          'p',
          {},
          tr`La sequenza è vuota. Per ottenerne la lettura è necessario `,
          h('a', {href: '#componi'}, tr`aggiungere almeno un’āsana nel compositore`),
          '.',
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
      h('p', {class: 'path'}, h('a', {href: '#letture'}, tr`Letture`), ' / ', b ? b.titolo : tr`La tua sequenza`),
      c ? h('p', {class: 'marks'}, segnoCampo(c.campo), segnoGrado(id)) : '',
      h('h1', {}, c ? c.titolo : (q.titolo ?? tr`La tua sequenza`)),
      h('p', {class: 'ask'}, b ? `${b.titolo}, ${durata(totale(q))}` : tr`La sequenza aperta nel compositore`),
      c ? giudizio(c) : '',
      b ? comandi(b) : '',
      h(
        'section',
        {class: 'reading'},
        h('h2', {}, tr`La sequenza`),
        h('div', {class: 'inout'}, scorri(q, {scala: 3.3}).host),
      ),
      ...parlano.map(x => (x.campo === 'matematica' && id === SALUTO ? sommaChiusa(q) : sezioneLettura(x, ciclo))),
      tacciono.length
        ? h(
            'section',
            {class: 'mute'},
            h('h2', {}, tr`Letture poco significative per questa sequenza`),
            h(
              'ul',
              {},
              tacciono.map(x => h('li', {}, x.tace)),
            ),
          )
        : '',
      voltaPagina(tr`Altre letture`, vicina(ids[i - 1]), i >= 0 ? vicina(ids[i + 1]) : null),
      approfondimenti(id),
      h('p', {class: 'note'}, h('a', {href: '#lezione-processi'}, tr`Definizioni, formule e limiti del metodo`), '.'),
    );
    scrollTo(0, y);
    requestAnimationFrame(() => requestAnimationFrame(() => centraDisegni(pagina)));
  };
  return disegna;
}
