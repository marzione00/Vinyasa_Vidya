// The lessons, their index and the page of the texts.
import {$, h} from '../interfaccia/dom.mjs';
import {glifo, fregio} from '../interfaccia/figure.mjs';
import {elencoFonti, voltaPagina} from '../interfaccia/parti.mjs';
import {ricco} from '../interfaccia/testo.mjs';
import {asana} from '../nucleo/repertorio.mjs';
import {blocco} from '../contenuti/blocchi.mjs';
import {FONTI} from '../contenuti/fonti.mjs';
import {LEZIONI, SIGLE} from '../contenuti/lezioni.mjs';
import {apriBlocco} from '../compositore/compositore.mjs';
import {tr} from '../nucleo/lingua.mjs';

export const eLezione = id => LEZIONI.some(l => l.id === id);

function indice() {
  const voce = (l, i) =>
    h(
      'li',
      {},
      h('span', {class: 'num', 'aria-hidden': 'true'}, String(i + 1).padStart(2, '0')),
      h('div', {}, h('h2', {}, h('a', {href: `#lezione-${l.id}`}, l.titolo)), h('p', {}, l.sommario)),
      fregio(l.figure, 5),
    );
  $('indice').replaceChildren(...LEZIONI.map(voce));
}

/* ---------- the parts of a lesson ---------- */
const tabella = ([capo, ...righe]) =>
  h(
    'div',
    {class: 'table'},
    h(
      'table',
      {},
      h(
        'thead',
        {},
        h(
          'tr',
          {},
          capo.map(x => h('th', {scope: 'col'}, x)),
        ),
      ),
      h(
        'tbody',
        {},
        righe.map(r =>
          h(
            'tr',
            {},
            r.map((x, i) => (i ? h('td', {}, x) : h('th', {scope: 'row'}, x))),
          ),
        ),
      ),
    ),
  );
const PARTI = {
  titolo: x => h('h2', {}, x),
  elenco: x =>
    h(
      'ul',
      {},
      x.map(y => h('li', {}, y)),
    ),
  tabella,
  sigle: () =>
    h(
      'dl',
      {class: 'facts'},
      Object.entries(SIGLE).flatMap(([k, v]) => [h('dt', {}, k), h('dd', {}, v)]),
    ),
};
function parte(x) {
  if (typeof x === 'string') return h('p', {}, ricco(x));
  const [[tipo, contenuto]] = Object.entries(x);
  return PARTI[tipo](contenuto);
}
const vicina = l => l && {href: `#lezione-${l.id}`, testo: l.titolo};

/** Draws a lesson and returns its title. */
export function lezione(id) {
  const i = LEZIONI.findIndex(l => l.id === id);
  const l = LEZIONI[i];
  const b = blocco(l.sequenza);
  const figura = k => h('li', {}, h('a', {href: `#asana-${k}`, 'aria-label': asana(k).n, title: asana(k).n}, glifo(k)));
  $('lezione').replaceChildren(
    h('p', {class: 'path'}, h('a', {href: '#lezioni'}, tr`Studia`), tr` / Lezione `, String(i + 1)),
    h('h1', {}, l.titolo),
    h('p', {class: 'ask'}, l.sommario),
    h('ul', {class: 'figures'}, l.figure.map(figura)),
    ...l.testo.map(parte),
    b
      ? h(
          'p',
          {class: 'again'},
          h(
            'a',
            {class: 'button primary', href: '#componi', onclick: () => apriBlocco(b)},
            tr`Apri «${b.titolo}» nel compositore`,
          ),
        )
      : '',
    h('h2', {}, tr`Fonti`),
    elencoFonti(l.fonti),
    voltaPagina(tr`Altre lezioni`, vicina(LEZIONI[i - 1]), vicina(LEZIONI[i + 1])),
  );
  return l.titolo;
}

/* ---------- texts and sources ---------- */
function testi() {
  const opera = ([titolo, quando, uso, indirizzo]) =>
    h(
      'li',
      {},
      h('h3', {}, indirizzo ? h('a', {href: indirizzo, rel: 'noopener'}, titolo) : titolo),
      h('span', {class: 'k'}, quando),
      h('p', {}, uso),
    );
  $('testi').replaceChildren(
    h('p', {class: 'path'}, h('a', {href: '#lezioni'}, tr`Studia`), tr` / Testi e fonti`),
    h('h1', {}, tr`Testi e fonti`),
    h(
      'p',
      {},
      tr`Le opere sono distinte per natura, poiché un trattato, uno studio e un elenco richiedono un diverso grado di cautela.`,
    ),
    ...FONTI.flatMap(g => [
      h('h2', {}, g.titolo),
      h('p', {class: 'under'}, g.presentazione),
      h('ul', {class: 'texts'}, g.opere.map(opera)),
    ]),
    h(
      'p',
      {class: 'note'},
      tr`Le sigle delle schede sono spiegate in `,
      h('a', {href: '#lezione-storia'}, tr`Storia e testi`),
      '.',
    ),
  );
}

export function avviaLezioni() {
  indice();
  testi();
}
