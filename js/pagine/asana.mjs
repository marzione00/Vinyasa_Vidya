// The card of an asana.
import {$, h} from '../interfaccia/dom.mjs';
import {glifo, tesseraScheda} from '../interfaccia/figure.mjs';
import {voltaPagina} from '../interfaccia/parti.mjs';
import {scorri} from '../interfaccia/partitura.mjs';
import {REP, FAMIGLIE, SCHEDE, DRSTI, LIVELLI, SERIE, asana, serie} from '../nucleo/repertorio.mjs';
import {comeSequenza} from '../nucleo/tempi.mjs';
import {maiuscola} from '../nucleo/testo.mjs';
import {BLOCCHI, chiavi} from '../contenuti/blocchi.mjs';
import {SIGLE} from '../contenuti/lezioni.mjs';
import {NOTE, movimenti} from '../contenuti/vinyasa.mjs';
import {tr} from '../nucleo/lingua.mjs';

const CAUTELE = {
  i: [
    tr`Inversione`,
    tr`In caso di glaucoma o altre malattie dell’occhio, ipertensione o disturbi cerebrovascolari è necessario un parere medico preventivo.`,
  ],
  t: [
    tr`Torsione`,
    tr`La rotazione ha origine nella parte superiore della schiena, con il bacino stabile. In gravidanza si scelgono torsioni aperte.`,
  ],
  e: [
    tr`Estensione`,
    tr`L’arco deve essere distribuito su tutta la colonna. In presenza di dolore lombare occorre ridurre l’ampiezza.`,
  ],
  f: [
    tr`Flessione`,
    tr`Il movimento ha origine nelle anche. In presenza di dolore lombare o alla parte posteriore della coscia si flettono le ginocchia.`,
  ],
  g: [
    tr`Ginocchia`,
    tr`La rotazione deve provenire dalle anche. Un dolore al ginocchio impone di interrompere la posizione.`,
  ],
  p: [tr`Polsi e spalle`, tr`Il carico deve aumentare per gradi, dopo un riscaldamento di polsi e spalle.`],
  c: [
    tr`Tratto cervicale`,
    tr`Durante la posizione la testa non deve ruotare. In presenza di problemi cervicali si sceglie un’alternativa.`,
  ],
  q: [tr`Equilibrio`, tr`Ai principianti si consiglia di praticare in prossimità di una parete.`],
};

/* ---------- entering and leaving ---------- */
const eLato = t => /^(destra|sinistra)$/.test(t);

/** The numbered movements of an asana as a sequence: the pose is held five breaths, the rest follows the breath.
    With «scritto» the numbers become notes, for the composer; without, the figures carry labels for the page. */
export function conVinyasa(k, scritto) {
  const lista = movimenti(k);
  if (!lista) return null;
  const voci = lista.map(x => {
    const base = {k: x.k, u: x.posa ? 'r' : 'v', r: x.posa ? 5 : 1, f: x.posa ? '' : x.f, l: 'n', n: ''};
    if (scritto) return {...base, n: `${x.n}. ${x.t || tr`posizione`}`};
    const variante = x.t && !eLato(x.t) ? `, ${x.t}` : '';
    const lato = eLato(x.t) ? `, ${x.t}` : '';
    return {
      ...base,
      nome: x.posa ? asana(x.k).n + variante : maiuscola(x.t),
      et: `${x.n} ${x.f === 'i' ? tr`inspira` : tr`espira`}${lato}`,
      spento: !x.posa,
    };
  });
  return comeSequenza([{t: tr`${asana(k).n}, dall’inizio alla fine`, n: 1, x: '', a: voci}]);
}
function entrareEUscire(k, componi) {
  const q = conVinyasa(k);
  if (!q) return [];
  const voci = q.sezioni[0].a;
  const riga = scorri(q, {
    scala: 3.7,
    verso: voci.findIndex(a => !a.spento),
    nome: tr`Movimenti di ingresso e di uscita`,
  });
  return [
    h('h2', {}, tr`Ingresso e uscita`),
    h(
      'p',
      {class: 'under'},
      tr`${voci.length} movimenti numerati, dalla stazione eretta al ritorno. In oro la posizione, tenuta cinque respiri. Fra due numeri possono essere compresi respiri esclusi dal conteggio.`,
    ),
    h('div', {class: 'inout'}, riga.host),
    h(
      'p',
      {class: 'note'},
      NOTE[k] ? `${NOTE[k]} ` : '',
      tr`Conteggio di `,
      h('a', {href: 'https://www.ashtangayoga.info/', rel: 'noopener'}, 'AshtangaYoga.info'),
      '. ',
    ),
    h(
      'div',
      {class: 'tools'},
      h('button', {type: 'button', onclick: componi}, tr`Trasferisci questi movimenti nel compositore`),
    ),
  ];
}

/* ---------- the facts ---------- */
const TROVA_SIGLE = new RegExp(
  `(?<![\\p{L}])(${Object.keys(SIGLE)
    .sort((a, b) => b.length - a.length)
    .join('|')})(?![\\p{L}])`,
  'u',
);
const sigle = testo => testo.split(TROVA_SIGLE).map((x, i) => (i % 2 ? h('abbr', {title: SIGLE[x]}, x) : x));

function conteggio([, quanti, posizione]) {
  if (!posizione) return tr`${quanti} in tutto`;
  const numeri = posizione.replace(/,/g, ', ').replace(/, (\d+)$/, (_, n) => tr` e ${n}`);
  return tr`${quanti} in tutto; la posizione si raggiunge al numero ${numeri}`;
}
function fatti(a, s) {
  const righe = [
    [tr`Nome`, s.s],
    s.d && ['Dṛṣṭi', [...s.d].map(x => `${DRSTI[x][0]}, ${DRSTI[x][1]}`).join('; ')],
    s.v && [tr`Serie`, SERIE[serie(a.k)]],
    s.v?.[1] && ['Vinyāsa', conteggio(s.v)],
    s.o && [tr`Attestazione`, ...sigle(s.o)],
    [tr`Livello`, LIVELLI[a.g]],
    [tr`Lati`, a.d ? tr`si esegue a destra e a sinistra` : tr`simmetrica`],
    a.e && [tr`Altri nomi`, a.e],
  ];
  return h(
    'dl',
    {class: 'facts'},
    righe.filter(Boolean).flatMap(([nome, ...valore]) => [h('dt', {}, nome), h('dd', {}, ...valore)]),
  );
}

const galleria = (titolo, lista) =>
  lista?.length ? [h('h2', {}, titolo), h('ul', {class: 'gallery'}, lista.map(tesseraScheda))] : [];
function attenzioni(x) {
  if (!x) return [];
  const voce = c => h('li', {}, h('strong', {}, CAUTELE[c][0]), ' ', CAUTELE[c][1]);
  return [h('h2', {}, tr`Attenzioni`), h('ul', {class: 'warnings'}, [...x].map(voce))];
}
function contenutaIn(k) {
  const blocchi = BLOCCHI.filter(b => chiavi(b).includes(k));
  if (!blocchi.length) return [];
  const voci = blocchi.flatMap((b, i) => [i ? ', ' : '', h('a', {href: `#sequenza-${b.id}`}, b.titolo)]);
  return [h('h2', {}, tr`Sequenze che la contengono`), h('p', {}, ...voci, '.')];
}
const vicina = a => a && {href: `#asana-${a.k}`, testo: a.n};

/** aggiungi and componi are called when the reader takes the asana, or its movements, into the composer. */
export function schedaAsana(k, {aggiungi, componi}) {
  const a = asana(k);
  const s = SCHEDE[k];
  const i = REP.indexOf(a);
  $('asana').replaceChildren(
    h('p', {class: 'path'}, h('a', {href: '#repertorio'}, tr`Repertorio`), ' / ', FAMIGLIE[a.f]),
    h(
      'div',
      {class: 'card-head'},
      h('div', {class: 'plate'}, glifo(k, true)),
      h(
        'div',
        {},
        h('h1', {}, a.n),
        h('p', {class: 'use'}, maiuscola(a.i)),
        h('p', {class: 'form'}, s.c),
        fatti(a, s),
        h(
          'div',
          {class: 'tools'},
          h('button', {type: 'button', class: 'primary', onclick: aggiungi}, tr`Aggiungi alla sequenza`),
        ),
      ),
    ),
    ...entrareEUscire(k, componi),
    ...attenzioni(s.x),
    ...galleria(tr`Posizioni preparatorie`, s.p),
    ...galleria(tr`Posizioni di compensazione`, s.q),
    ...contenutaIn(k),
    voltaPagina(tr`Altre schede`, vicina(REP[i - 1]), vicina(REP[i + 1])),
    h(
      'p',
      {class: 'note'},
      tr`La scheda ha finalità di studio. `,
      h('a', {href: '#lezione-storia'}, tr`Significato delle sigle`),
      '. ',
      h('a', {href: '#testi'}, tr`Testi e fonti`),
      '. ',
      h('a', {href: '#lezione-prudenza'}, tr`Indicazioni di prudenza`),
      '.',
    ),
  );
}
