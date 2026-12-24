// The pages of proofs and algorithms: index and single page. An idea is an entry of idee/indice.mjs with a file of
// its own, idee/<campo>/<id>.mjs, which is loaded only when its page is opened.
import {$, h} from '../interfaccia/dom.mjs';
import {glifo} from '../interfaccia/figure.mjs';
import {elencoFonti, sceltaCampo, segnoCampo, voltaPagina} from '../interfaccia/parti.mjs';
import {esponenti, ricco} from '../interfaccia/testo.mjs';
import {blocco} from '../contenuti/blocchi.mjs';
import {CAMPI} from '../contenuti/corrispondenze.mjs';
import {IDEE} from '../idee/indice.mjs';
import {segno} from '../idee/segni.mjs';
import {apriBlocco} from '../compositore/compositore.mjs';
import {caricaParole, tr} from '../nucleo/lingua.mjs';

const NELLA_PAGINA_INIZIALE = ['asta', 'specchio', 'triangolo', 'fermata'];

const etichette = x => h('p', {class: 'marks'}, segnoCampo(x.campo), h('span', {class: 'grade'}, x.tipo));
const carta = x =>
  h(
    'li',
    {class: x.campo},
    h('span', {class: 'sign'}, segno(x.id)),
    h('div', {}, etichette(x), h('h3', {}, h('a', {href: `#idea-${x.id}`}, x.titolo)), h('p', {}, x.sommario)),
  );

function indice(campo = '') {
  $('campi-idee').replaceChildren(...sceltaCampo(campo, indice));
  $('elenco-idee').replaceChildren(...IDEE.filter(x => !campo || x.campo === campo).map(carta));
}
export function avviaIdee() {
  $('idee-casa').replaceChildren(...NELLA_PAGINA_INIZIALE.map(id => carta(IDEE.find(x => x.id === id))));
  indice();
}

/* ---------- the page of an idea ---------- */
// The parts of a text, by name. A string alone is a paragraph.
const PARTI = {
  titolo: x => h('h2', {}, x),
  formula: x => h('p', {class: 'formula-line'}, esponenti(x)),
  codice: x => h('pre', {class: 'code', tabindex: 0, 'aria-label': tr`L’algoritmo in pseudocodice`}, x),
  conclusione: x =>
    h('p', {}, ricco(x), h('span', {class: 'qed', role: 'img', 'aria-label': tr`Fine della dimostrazione`}, ' ∎')),
  esperimento: (_, fai) => h('section', {class: 'trial', 'aria-label': tr`Esperimento`}, fai({apri: apriBlocco})),
};
function parte(x, esperimento) {
  if (typeof x === 'string') return h('p', {}, ricco(x));
  const [[tipo, contenuto]] = Object.entries(x);
  return PARTI[tipo](contenuto, esperimento);
}
const vicina = x => x && {href: `#idea-${x.id}`, testo: x.titolo};

/** Loads the file of an idea and returns the function that draws its page. */
export async function paginaIdea(idea) {
  await caricaParole(`idee/${idea.id}`);
  const {testo, nesso, fonti, esperimento} = await import(`../idee/${idea.campo}/${idea.id}.mjs`);
  return () => {
    const i = IDEE.indexOf(idea);
    const b = blocco(idea.sequenza);
    $('idea').replaceChildren(
      h('p', {class: 'path'}, h('a', {href: '#idee'}, tr`Dimostrazioni e algoritmi`), ' / ', CAMPI[idea.campo].nome),
      etichette(idea),
      h('h1', {}, idea.titolo),
      h('p', {class: 'ask'}, idea.sommario),
      h(
        'div',
        {class: `prose ${idea.campo}`},
        testo.map(x => parte(x, esperimento)),
      ),
      h(
        'section',
        {class: 'link'},
        h('span', {class: 'figure'}, glifo(b.figura, true)),
        h(
          'div',
          {},
          h('h2', {}, tr`Nella sequenza`),
          nesso.map(t => h('p', {}, ricco(t))),
          h('p', {}, h('a', {href: `#lettura-${b.id}`}, tr`La lettura di «${b.titolo}»`)),
        ),
      ),
      h('div', {class: 'prose'}, h('h2', {}, tr`Fonti`), elencoFonti(fonti)),
      voltaPagina(tr`Altre pagine`, vicina(IDEE[i - 1]), vicina(IDEE[i + 1])),
    );
  };
}
