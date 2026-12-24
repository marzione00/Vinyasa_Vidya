// Labelled fields and menus of the composer.
import {h} from './dom.mjs';

let ultimo = 0;
export function campo(nome, controllo, largo) {
  controllo.id = `campo-${++ultimo}`;
  return h('label', {for: controllo.id, class: largo ? 'wide' : null}, nome, controllo);
}
export function menu(voci, valore, cambiato) {
  const e = h(
    'select',
    {onchange: x => cambiato(x.target.value)},
    Object.entries(voci).map(([k, t]) => h('option', {value: k}, t)),
  );
  e.value = valore;
  return e;
}
