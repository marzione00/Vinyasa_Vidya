// The panel of the printed page: format, ink, preview, PDF and LaTeX.
import * as stato from '../stato.mjs';
import {h} from '../../interfaccia/dom.mjs';
import {campo, menu} from '../../interfaccia/campi.mjs';
import {avviso} from '../../interfaccia/avviso.mjs';
import {preferenza, ricorda} from '../../nucleo/archivio.mjs';
import {quante} from '../../nucleo/sequenza.mjs';
import {nomeFile, scarica} from '../../nucleo/scambio.mjs';
import {mancanti} from '../../stampa/caratteri.mjs';
import {FORMATI, INCHIOSTRI, impagina} from '../../stampa/impagina.mjs';
import {fogli} from '../../stampa/disegno.mjs';
import {pdf} from '../../stampa/pdf.mjs';
import {latex} from '../../stampa/latex.mjs';
import {tr} from '../../nucleo/lingua.mjs';

const COLONNE = {4: '4', 5: '5', 6: '6'};
let stampa = {formato: 'scheda', colonne: 5, inchiostro: 'terra', schede: true};

export function caricaPreferenze() {
  const p = preferenza('stampa', null);
  if (!p || !FORMATI[p.formato] || !INCHIOSTRI[p.inchiostro]) return;
  stampa = {
    formato: p.formato,
    colonne: COLONNE[p.colonne] ? p.colonne : 5,
    inchiostro: p.inchiostro,
    schede: p.schede !== false,
  };
}

export async function creaPdf() {
  const q = stato.sequenza();
  if (!quante(q)) {
    avviso(tr`La sequenza è vuota.`);
    return;
  }
  try {
    const file = await pdf(impagina(q, stampa), {titolo: q.titolo, autore: q.autore});
    await scarica(`${nomeFile(q.titolo)}.pdf`, file);
    avviso(tr`PDF pronto.`);
  } catch (e) {
    console.error(e);
    avviso(tr`Il PDF non è stato creato. Ricarica la pagina e ripeti l’operazione.`);
  }
}
function creaLatex() {
  const q = stato.sequenza();
  return scarica(`${nomeFile(q.titolo)}.tex`, new Blob([latex(q, stampa.colonne)], {type: 'text/plain'}));
}

const tuttiITesti = q =>
  [
    q.titolo,
    q.sottotitolo,
    q.autore,
    q.epigrafe,
    q.fonte,
    q.nota,
    ...q.sezioni.flatMap(s => [s.t, s.x, ...s.a.map(a => a.n)]),
  ].join('');

export function pannelloAnteprima(host) {
  const q = stato.sequenza();
  const cambia = nuovo => {
    stampa = {...stampa, ...nuovo};
    ricorda('stampa', stampa);
    pannelloAnteprima(host);
  };
  const secondoCampo = {
    commentata: () =>
      campo(
        tr`Testo delle schede`,
        menu({si: tr`stampato`, no: tr`escluso`}, stampa.schede ? 'si' : 'no', v => cambia({schede: v === 'si'})),
      ),
    partitura: () => null,
  }[stampa.formato];
  const colonne = () =>
    campo(
      tr`Figure per riga`,
      menu(COLONNE, stampa.colonne, v => cambia({colonne: +v})),
    );
  const inchiostri = Object.fromEntries(Object.entries(INCHIOSTRI).map(([k, v]) => [k, v[0]]));
  const ignoti = mancanti(tuttiITesti(q));
  host.replaceChildren(
    h(
      'div',
      {class: 'fields'},
      campo(
        tr`Formato`,
        menu(FORMATI, stampa.formato, v => cambia({formato: v})),
      ),
      (secondoCampo ?? colonne)(),
      campo(
        tr`Inchiostro`,
        menu(inchiostri, stampa.inchiostro, v => cambia({inchiostro: v})),
      ),
    ),
    ignoti
      ? h(
          'p',
          {class: 'note'},
          tr`Questi segni non sono compresi nei caratteri del sito e nel PDF sono sostituiti da un punto interrogativo: ${ignoti}`,
        )
      : '',
    h('div', {class: 'preview'}, fogli(impagina(q, stampa))),
    h(
      'div',
      {class: 'tools'},
      h('button', {type: 'button', class: 'primary', onclick: creaPdf}, tr`Crea PDF`),
      h('button', {type: 'button', onclick: creaLatex}, tr`Sorgente LaTeX`),
    ),
  );
}
