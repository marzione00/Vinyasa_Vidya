// The left side of the composer: repertoire, ready blocks, files.
import * as stato from './stato.mjs';
import * as azioni from './azioni.mjs';
import {tessera, inFondo} from './tavolo.mjs';
import {$, h, schermoStretto} from '../interfaccia/dom.mjs';
import {fregio} from '../interfaccia/figure.mjs';
import {schede} from '../interfaccia/schede.mjs';
import {avviso} from '../interfaccia/avviso.mjs';
import {REP, FAMIGLIE, LIVELLI, SERIE, asana, serie, trova} from '../nucleo/repertorio.mjs';
import {vuota, quante} from '../nucleo/sequenza.mjs';
import {durata, totale} from '../nucleo/tempi.mjs';
import {parole} from '../nucleo/testo.mjs';
import {inLink, daFile, nomeFile, scarica} from '../nucleo/scambio.mjs';
import {BLOCCHI, GRUPPI, chiavi, misura, sequenzaDa} from '../contenuti/blocchi.mjs';

const MASSIMO_INDIRIZZO = 16_000; // longer addresses are cut by some programs

/* ---------- repertoire ---------- */
// The menu mixes families (a number), levels (l1) and series (s1).
function passaFiltro(a, filtro) {
  if (filtro === '') return true;
  if (filtro[0] === 'l') return a.g === +filtro.slice(1);
  if (filtro[0] === 's') return serie(a.k) === filtro.slice(1);
  return a.f === +filtro;
}
function disegnaElenco() {
  const cercate = parole($('cerca').value);
  const filtro = $('famiglia').value;
  const out = [];
  let famiglia = -1;
  for (const a of REP) {
    if (!passaFiltro(a, filtro) || !trova(a, cercate)) continue;
    if (a.f !== famiglia) {
      famiglia = a.f;
      out.push(h('li', {class: 'title'}, FAMIGLIE[a.f]));
    }
    const t = tessera(a.k, {'data-k': a.k, 'aria-label': `Aggiungi ${a.n}`});
    t.append(h('small', {}, a.i));
    out.push(h('li', {}, t));
  }
  if (!out.length) out.push(h('li', {class: 'title'}, 'Nessuna āsana con questo nome'));
  $('elenco').replaceChildren(...out);
}
function avviaElenco(vaiArea) {
  const voci = (tipo, x) => Object.entries(x).map(([k, t]) => h('option', {value: tipo + k}, t));
  $('famiglia').replaceChildren(
    h('option', {value: ''}, 'Tutte le famiglie'),
    ...voci('', FAMIGLIE),
    h('optgroup', {label: 'Livello'}, voci('l', LIVELLI)),
    h('optgroup', {label: 'Serie'}, voci('s', SERIE)),
  );
  $('cerca').oninput = disegnaElenco;
  $('famiglia').onchange = disegnaElenco;
  $('elenco').onclick = e => {
    const t = e.target.closest('.tile');
    if (!t) return;
    azioni.aggiungi(t.dataset.k);
    if (schermoStretto()) avviso(`${asana(t.dataset.k).n} aggiunta.`, ['Vedi', () => vaiArea('sequenza')]);
  };
  disegnaElenco();
}

/* ---------- ready blocks ---------- */
function disegnaBlocchi(vaiArea) {
  const aggiungi = b => {
    azioni.accoda(sequenzaDa(b).sezioni);
    vaiArea('sequenza');
    avviso(`«${b.titolo}» aggiunto in fondo.`, ['Annulla', stato.annulla]);
    inFondo();
  };
  const carta = b =>
    h(
      'li',
      {},
      h('strong', {}, b.titolo),
      h('p', {}, b.testo),
      fregio(chiavi(b), 14),
      h('p', {class: 'k'}, misura(b)),
      h('div', {class: 'tools'}, h('button', {type: 'button', onclick: () => aggiungi(b)}, 'Aggiungi in fondo')),
    );
  $('blocchi').replaceChildren(
    ...GRUPPI.flatMap((g, i) => [h('li', {class: 'title'}, g), ...BLOCCHI.filter(b => b.gruppo === i).map(carta)]),
  );
}

/* ---------- files and sequences of this browser ---------- */
export function disegnaArchivio() {
  const duplica = q => {
    const copia = structuredClone(q);
    copia.titolo = `${copia.titolo.slice(0, 110)} (copia)`;
    stato.apri(copia);
    stato.ridisegna();
  };
  const elimina = (x, titolo) => avviso(`«${titolo}» eliminata.`, ['Annulla', stato.elimina(x)]);
  const tasto = (nome, fai) => h('button', {type: 'button', onclick: fai}, nome);
  $('mie').replaceChildren(
    ...stato.elenco().map(([x, {q}]) =>
      h(
        'li',
        {'aria-current': x === stato.aperta()},
        h('strong', {}, q.titolo),
        h('p', {class: 'k'}, `${quante(q)} āsana · ${durata(totale(q))}`),
        h(
          'div',
          {class: 'tools'},
          x === stato.aperta() ? null : tasto('Apri', () => stato.passaA(x)),
          tasto('Duplica', () => duplica(q)),
          tasto('Elimina', () => elimina(x, q.titolo)),
        ),
      ),
    ),
  );
}
async function apriFile(e) {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  const q = await daFile(file);
  if (!q) {
    avviso('Il file non contiene una sequenza creata con questo sito.');
    return;
  }
  stato.apri(q);
  stato.ridisegna();
  avviso('Sequenza aperta.');
}
async function creaLink() {
  const indirizzo = await inLink(stato.sequenza());
  if (indirizzo.length > MASSIMO_INDIRIZZO) {
    avviso('La sequenza è troppo lunga per un collegamento: è possibile scaricarne il file.');
    return;
  }
  $('link-testo').value = indirizzo;
  $('link-riga').hidden = false;
  $('link-testo').select();
  try {
    await navigator.clipboard.writeText(indirizzo);
    avviso('Collegamento copiato.');
  } catch {
    avviso('Copia il collegamento dal riquadro.');
  }
}
function avviaFile(vaiArea) {
  $('nuova').onclick = () => {
    stato.apri(vuota());
    stato.ridisegna();
    vaiArea('sequenza');
    $('titolo').select();
  };
  $('file-scarica').onclick = () => {
    const q = stato.sequenza();
    return scarica(`${nomeFile(q.titolo)}.json`, new Blob([JSON.stringify(q, null, 1)], {type: 'application/json'}));
  };
  $('file-apri').onclick = () => $('file').click();
  $('file').onchange = apriFile;
  $('link').onclick = creaLink;
  $('cancella').onclick = () =>
    avviso('Tutte le sequenze sono state cancellate da questo browser.', ['Annulla', stato.eliminaTutte()]);
}

export function avviaMateriali({vaiArea}) {
  avviaElenco(vaiArea);
  disegnaBlocchi(vaiArea);
  avviaFile(vaiArea);
  schede($('schede-studio'), nome =>
    document.querySelectorAll('#studio > .panel').forEach(x => {
      x.hidden = x.id !== `studio-${nome}`;
    }),
  );
}
