// The link to the same page in the other language. Addresses after # are the same in all languages.
import {$} from './dom.mjs';

export function avviaCambioLingua() {
  const link = /** @type {HTMLAnchorElement} */ ($('lingua'));
  const segui = () => {
    link.hash = location.hash;
  };
  segui();
  addEventListener('hashchange', segui);
  for (const gesto of ['pointerdown', 'focus', 'click']) link.addEventListener(gesto, segui);
}
