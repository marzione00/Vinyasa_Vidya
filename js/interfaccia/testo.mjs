// From the notation used in the contents to elements of the page.
import {h} from './dom.mjs';

// Raised and lowered characters come from different fonts at different sizes, so they are set as real exponents and indices.
const ALTI = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿᵈ';
const ALTI_PIANI = '0123456789+−nd';
const BASSI = '₀₁₂₃₄₅₆₇₈₉ₙ';
const BASSI_PIANI = '0123456789n';
const SEGNI = new RegExp(`([${ALTI}]+|[${BASSI}]+)`);
const traduci = (t, da, a) => [...t].map(c => a[da.indexOf(c)]).join('');

export const esponenti = testo =>
  testo.split(SEGNI).map((x, i) => {
    if (i % 2 === 0) return x;
    if (ALTI.includes(x[0])) return h('sup', {}, traduci(x, ALTI, ALTI_PIANI));
    return h('sub', {}, traduci(x, BASSI, BASSI_PIANI));
  });

// [[id|words]] leads to an idea, [[#hash|words]] to any page of the site.
export const ricco = testo =>
  testo
    .split(/(\[\[[^\]|]+\|[^\]]+\]\])/)
    .map(x => {
      const m = /^\[\[([^|]+)\|(.+)\]\]$/.exec(x);
      if (!m) return esponenti(x);
      const [, dove, parole] = m;
      return h('a', {href: dove[0] === '#' ? dove : `#idea-${dove}`}, parole);
    })
    .flat();
