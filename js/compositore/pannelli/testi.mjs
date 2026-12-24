// The panel of the words around the sequence.
import * as stato from '../stato.mjs';
import {h} from '../../interfaccia/dom.mjs';
import {campo} from '../../interfaccia/campi.mjs';
import {LIMITI} from '../../nucleo/sequenza.mjs';
import {tr} from '../../nucleo/lingua.mjs';

function scritto(nome, chiave, {max, righe, largo}) {
  const cambiato = e => {
    stato.cambia(q => {
      q[chiave] = e.target.value;
    }, chiave);
    stato.ridisegna('testo');
  };
  const attributi = {rows: righe, maxlength: max, value: stato.sequenza()[chiave], oninput: cambiato};
  return campo(nome, h(righe ? 'textarea' : 'input', attributi), largo);
}

export function pannelloTesti(host) {
  const cambiaRitmo = e => {
    const v = +e.target.value;
    if (!(v >= 2 && v <= 20)) return;
    stato.cambia(q => {
      q.ritmo = v;
    }, 'ritmo');
    stato.ridisegna('righe');
    stato.ridisegna('testo');
  };
  const ritmo = h('input', {
    type: 'number',
    min: 2,
    max: 20,
    step: 0.5,
    value: stato.sequenza().ritmo,
    oninput: cambiaRitmo,
  });
  host.replaceChildren(
    h(
      'div',
      {class: 'fields'},
      scritto(tr`Sottotitolo`, 'sottotitolo', {max: LIMITI.sottotitolo, largo: true}),
      scritto(tr`Insegnante o autore`, 'autore', {max: LIMITI.autore}),
      campo(tr`Secondi per un respiro`, ritmo),
      scritto(tr`Epigrafe`, 'epigrafe', {max: LIMITI.epigrafe, righe: 3, largo: true}),
      scritto(tr`Fonte dell’epigrafe`, 'fonte', {max: LIMITI.fonte, largo: true}),
      scritto(tr`Nota finale`, 'nota', {max: LIMITI.notaFinale, righe: 4, largo: true}),
    ),
    h(
      'p',
      {class: 'note'},
      tr`Il titolo si inserisce sopra la sequenza. La durata, calcolata dai respiri, ha valore indicativo.`,
    ),
  );
}
