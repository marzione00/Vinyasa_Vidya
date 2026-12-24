// The board in the middle: the parts of the sequence, with their figures.
import * as stato from './stato.mjs';
import * as azioni from './azioni.mjs';
import {$, h} from '../interfaccia/dom.mjs';
import {glifo} from '../interfaccia/figure.mjs';
import {asana} from '../nucleo/repertorio.mjs';
import {quante, LIMITI} from '../nucleo/sequenza.mjs';
import {durata, dettaglio, secondiSezione, totale} from '../nucleo/tempi.mjs';
import {tr} from '../nucleo/lingua.mjs';

const {cambia, ridisegna, scegli, scelta, sequenza} = stato;

export const tessera = (k, attributi = {}) =>
  h('button', {type: 'button', class: 'tile', ...attributi}, glifo(k), h('span', {}, asana(k).n));

export function intestazione() {
  const q = sequenza();
  if (document.activeElement !== $('titolo')) $('titolo').value = q.titolo;
  $('tempo').textContent = durata(totale(q));
  $('conto').textContent =
    tr`${quante(q)} āsana in ${q.sezioni.length} ${q.sezioni.length === 1 ? tr`parte` : tr`parti`}`;
  $('annulla').disabled = !stato.siAnnulla();
  $('ripeti').disabled = !stato.siRipete();
}

function testata(s, si) {
  const cambiaTitolo = e => {
    cambia(() => {
      s.t = e.target.value;
    }, `t${si}`);
    ridisegna('testo');
  };
  const cambiaVolte = e => {
    cambia(() => {
      s.n = Math.min(LIMITI.ripetizioni, Math.max(1, Math.round(+e.target.value) || 1));
    });
    ridisegna();
  };
  const comando = (nome, segno, fai, disabled) =>
    h('button', {type: 'button', class: 'quiet', disabled, 'aria-label': `${nome} ${s.t}`, onclick: fai}, segno);
  return h(
    'header',
    {},
    h('input', {type: 'text', value: s.t, maxlength: 120, 'aria-label': tr`Titolo della parte`, oninput: cambiaTitolo}),
    h(
      'label',
      {},
      tr`volte`,
      h('input', {
        type: 'number',
        min: 1,
        max: LIMITI.ripetizioni,
        value: s.n,
        'aria-label': tr`Quante volte si ripete`,
        onchange: cambiaVolte,
      }),
    ),
    h('span', {class: 'time'}, durata(secondiSezione(s, sequenza().ritmo))),
    comando(tr`Sposta in su`, '↑', () => azioni.spostaParte(si, si - 1), si === 0),
    comando(tr`Sposta in giù`, '↓', () => azioni.spostaParte(si, si + 1), si === sequenza().sezioni.length - 1),
    comando(tr`Togli la parte`, tr`Togli`, () => azioni.togliParte(si)),
  );
}

export function disegnaTavolo() {
  const qui = scelta();
  let numero = 0;
  const casella = (a, si, i) => {
    numero++;
    const t = tessera(a.k, {
      'aria-pressed': qui?.s === si && qui?.i === i,
      'data-s': si,
      'data-i': i,
      title: asana(a.k).i,
    });
    t.append(
      h('span', {class: 'n'}, numero),
      h('span', {class: 'd'}, dettaglio(a)),
      a.n ? h('span', {class: 'm', title: tr`Ha una nota`}) : '',
    );
    return h('li', {}, t);
  };
  const cambiaTesto = (s, si) => e => {
    cambia(() => {
      s.x = e.target.value;
    }, `x${si}`);
    ridisegna('testo');
  };
  $('tavolo').replaceChildren(
    ...sequenza().sezioni.map((s, si) =>
      h(
        'section',
        {class: 'section', 'aria-label': s.t || tr`Parte`},
        testata(s, si),
        h(
          'ol',
          {class: 'row', 'data-s': si},
          s.a.length
            ? s.a.map((a, i) => casella(a, si, i))
            : h('li', {class: 'hint'}, tr`Scegli un’āsana dal repertorio, oppure trascinala qui.`),
        ),
        s.x
          ? h('textarea', {
              rows: 2,
              maxlength: LIMITI.testoParte,
              value: s.x,
              'aria-label': tr`Testo della parte`,
              oninput: cambiaTesto(s, si),
            })
          : null,
      ),
    ),
  );
  // The hint must not be squeezed in the width of a tile.
  document.querySelectorAll('.row .hint').forEach(e => {
    e.style.width = 'auto';
  });
}

const posto = t => ({s: +t.dataset.s, i: +t.dataset.i});
const inFondo = () => {
  $('tavolo').scrollTop = $('tavolo').scrollHeight;
};
export {inFondo};

/** alTocco: called when a figure of the board is chosen. */
export function avviaTavolo({alTocco}) {
  $('tavolo').addEventListener('click', e => {
    const t = e.target.closest('.tile');
    if (!t) return;
    const {s, i} = posto(t);
    scegli({s, i});
    disegnaTavolo();
    document.querySelector(`.row .tile[data-s="${s}"][data-i="${i}"]`)?.focus({preventScroll: true});
    alTocco();
  });
  $('tavolo').addEventListener('keydown', e => {
    const t = e.target.closest('.tile');
    if (!t) return;
    scegli(posto(t));
    let fai = null;
    if (e.altKey && e.key === 'ArrowLeft') fai = () => azioni.spostaDiUno(-1);
    else if (e.altKey && e.key === 'ArrowRight') fai = () => azioni.spostaDiUno(1);
    else if (e.key === 'Delete' || e.key === 'Backspace') fai = azioni.togli;
    if (!fai) return;
    e.preventDefault();
    fai();
    document.querySelector('.row [aria-pressed=true]')?.focus();
  });
  $('titolo').oninput = e => {
    cambia(q => {
      q.titolo = e.target.value;
    }, 'titolo');
    ridisegna('testo');
  };
  $('titolo').onchange = e => {
    if (e.target.value.trim()) return;
    sequenza().titolo = tr`Senza titolo`;
    stato.conserva();
    intestazione();
  };
  $('annulla').onclick = stato.annulla;
  $('ripeti').onclick = stato.ripeti;
  $('parte').onclick = () => {
    azioni.nuovaParte();
    inFondo();
    [...document.querySelectorAll('.section header input[type=text]')].at(-1).select();
  };
}
