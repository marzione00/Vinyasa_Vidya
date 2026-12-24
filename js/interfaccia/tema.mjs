// The button that changes the theme. js/tema.js applies the choice before the page is drawn, and reads the same key.
import {$} from './dom.mjs';
import {CHIAVE} from '../nucleo/config.mjs';
import {tr} from '../nucleo/lingua.mjs';

const radice = document.documentElement;
const chiaro = () => radice.dataset.theme === 'chiaro';
const etichetta = () => {
  $('theme').textContent = chiaro() ? tr`Tema scuro` : tr`Tema chiaro`;
};

export function avviaTema(cambiato) {
  etichetta();
  $('theme').onclick = () => {
    if (chiaro()) delete radice.dataset.theme;
    else radice.dataset.theme = 'chiaro';
    try {
      localStorage.setItem(`${CHIAVE}-tema`, chiaro() ? 'chiaro' : 'scuro');
    } catch {
      /* the theme lasts for this visit */
    }
    etichetta();
    cambiato();
  };
}
