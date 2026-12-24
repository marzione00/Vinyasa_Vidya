// Text and numbers, in Italian.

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
  x.toLocaleString('it-IT', {maximumFractionDigits: d, minimumFractionDigits: d}).replace('-', '−');

// A number with at most d decimals.
export const arrotonda = (x, d = 0) => x.toLocaleString('it-IT', {maximumFractionDigits: d, minimumFractionDigits: 0});
