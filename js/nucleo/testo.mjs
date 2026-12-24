// Text and numbers, in the language of the page.
import {REGIONE, lingua, tr} from './lingua.mjs';

// Without accents and in lower case, for searching: «Śīrṣāsana» becomes «sirsasana».
export const piega = testo =>
  testo
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/’/g, "'")
    .toLowerCase();

export const parole = testo => piega(testo.trim()).split(/\s+/).filter(Boolean);

export const maiuscola = testo => testo[0].toUpperCase() + testo.slice(1);

// A number with exactly d decimals and a true minus sign.
export const inCifre = (x, d = 0) =>
  x.toLocaleString(REGIONE, {maximumFractionDigits: d, minimumFractionDigits: d}).replace('-', '−');

// A percentage with its article or preposition: «il 45», «l’8», «all’80», «dello 0,5». Italian elides
// before the numbers read otto, ottanta, undici, uno, and uses «lo» before zero. Other languages need only the figure.
const ELISIONE = {il: 'l’', al: 'all’', del: 'dell’'};
const ZERO = {il: 'lo', al: 'allo', del: 'dello'};
export function conArticolo(articolo, x, d = 0) {
  const cifra = inCifre(x, d);
  if (lingua !== 'it') return cifra;
  const intero = cifra.split(',')[0];
  if (/^(1|11|8\d?)$/.test(intero)) return ELISIONE[articolo] + cifra;
  return `${intero === '0' ? ZERO[articolo] : articolo} ${cifra}`;
}

export const inBit = (x, d = 0) => (x === 1 ? tr`1 bit` : tr`${arrotonda(x, d)} bit`);

// A number with at most d decimals.
export const arrotonda = (x, d = 0) => x.toLocaleString(REGIONE, {maximumFractionDigits: d, minimumFractionDigits: 0});
