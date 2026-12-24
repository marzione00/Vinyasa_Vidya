// A short message at the bottom of the page, with at most one action: [label, function].
import {h} from './dom.mjs';

let attesa = 0;
export function avviso(testo, azione) {
  document.querySelector('.toast')?.remove();
  clearTimeout(attesa);
  const e = h('div', {class: 'toast', role: 'status'}, testo);
  if (azione) {
    const [nome, fai] = azione;
    const premuto = () => {
      e.remove();
      fai();
    };
    e.append(h('button', {type: 'button', onclick: premuto}, nome));
  }
  document.body.append(e);
  attesa = setTimeout(() => e.remove(), azione ? 9000 : 4500);
}
