// The document in one of its formats. To add a format: a name in FORMATI and a function in IMPAGINA, which receives the
// sequence and {inchiostro, colonne, schede} and returns {pagine, L, A}: lists of marks, width and height of the sheet.
import {commentata} from './formati/commentata.mjs';
import {griglia} from './formati/griglia.mjs';
import {tavola} from './formati/tavola.mjs';
import {tr} from '../nucleo/lingua.mjs';

export const FORMATI = {
  scheda: tr`Scheda a griglia`,
  commentata: tr`Sequenza commentata`,
  figure: tr`Solo figure`,
  partitura: tr`Partitura, foglio A3`,
};
const IMPAGINA = {
  scheda: griglia,
  commentata,
  figure: (q, scelte) => griglia(q, {...scelte, soloFigure: true}),
  partitura: tavola,
};
export const INCHIOSTRI = {
  terra: [tr`Terracotta`, '#7a3e2a'],
  ambra: [tr`Ambra scura`, '#7d5200'],
  ciano: [tr`Ciano scuro`, '#0a5c6c'],
  nero: [tr`Nero`, '#1c1a16'],
};

export function impagina(q, {formato = 'scheda', colonne = 5, inchiostro = 'terra', schede = true} = {}) {
  const [, colore] = INCHIOSTRI[inchiostro] ?? INCHIOSTRI.terra;
  return (IMPAGINA[formato] ?? griglia)(q, {inchiostro: colore, colonne, schede});
}
