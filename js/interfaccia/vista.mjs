// Which page is shown. The style sheet reads data-vista on the body and hides the others.
import {NOME} from '../nucleo/config.mjs';
import {tr} from '../nucleo/lingua.mjs';

const TITOLI = {
  home: tr`${NOME} · Comporre sequenze di āsana`,
  componi: tr`Componi · ${NOME}`,
  repertorio: tr`Repertorio · ${NOME}`,
  sequenze: tr`Pratica · ${NOME}`,
  lezioni: tr`Studia · ${NOME}`,
  testi: tr`Testi e fonti · ${NOME}`,
  letture: tr`Letture · ${NOME}`,
  idee: tr`Dimostrazioni e algoritmi · ${NOME}`,
  crediti: tr`Licenza e crediti · ${NOME}`,
};
const ascoltatori = [];
export const alCambioVista = f => ascoltatori.push(f);
export const vistaAttiva = () => document.body.dataset.vista;
export const eVista = nome => Object.hasOwn(TITOLI, nome);

/**
 * titolo: title of a page that has no fixed one; voce: entry of the menu to light up; area: area of the composer.
 * @param {string} vista
 * @param {{titolo?: string, voce?: string, area?: string}} [opzioni]
 */
export function mostraVista(vista, {titolo, voce = vista, area} = {}) {
  document.body.dataset.vista = vista;
  document.title = titolo ? `${titolo} · ${NOME}` : TITOLI[vista];
  document.querySelectorAll('.languages a').forEach(a => {
    if (a.getAttribute('href') === `#${voce}`) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (vista !== 'componi') {
    scrollTo(0, 0);
    requestAnimationFrame(() => scrollTo(0, 0));
  }
  ascoltatori.forEach(f => f(vista, {area}));
}
