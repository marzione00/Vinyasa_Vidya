// Elements are built one by one: no text ever becomes markup.
import {GLIFI} from './sequenza.mjs';
export const h = (nome, attr = {}, ...figli) => {
  const e = document.createElement(nome);
  for (const [k, v] of Object.entries(attr || {})) {
    if (v === undefined || v === null || (v === false && !k.startsWith('aria-'))) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'class') e.className = v;
    else if (k === 'value') e.value = v;
    else e.setAttribute(k, v === true && !k.startsWith('aria-') ? '' : v);
  }
  e.append(...figli.flat().filter(x => x !== null && x !== undefined && x !== false));
  return e;
};
const NS = 'http://www.w3.org/2000/svg';
export const s = (nome, attr = {}, ...figli) => { const e = document.createElementNS(NS, nome); for (const [k, v] of Object.entries(attr)) if (v !== undefined) e.setAttribute(k, v); e.append(...figli); return e; };
// The drawing of an asana. «crop» cuts the empty space above low figures.
export function glifo(k, crop) {
  const g = GLIFI.g[k], alto = crop ? Math.max(g.h + 5, 58) : GLIFI.h - GLIFI.floor, largo = crop ? Math.max(g.w + 8, 58) : GLIFI.w;
  const e = s('svg', {viewBox: `${-largo / 2} ${-alto} ${largo} ${alto + GLIFI.floor}`, 'aria-hidden': 'true'});
  if (g.b) e.append(s('path', {d: g.b, fill: 'currentColor', 'fill-opacity': '.5'}));
  if (g.a) e.append(s('path', {d: g.a, fill: 'currentColor'}));
  return e;
}
export const $ = id => document.getElementById(id);
// Text with links: [[id|words]] leads to an idea, [[#hash|words]] to any page of the site.
// Raised and lowered characters come from different fonts at different sizes, so they are set as real exponents and indices.
const ALTI = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿᵈ', BASSI = '₀₁₂₃₄₅₆₇₈₉ₙ';
export const esponenti = t => t.split(/([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿᵈ]+|[₀₁₂₃₄₅₆₇₈₉ₙ]+)/).map((x, i) => i % 2 ? ALTI.includes(x[0]) ? h('sup', {}, [...x].map(c => '0123456789+−nd'[ALTI.indexOf(c)]).join('')) : h('sub', {}, [...x].map(c => '0123456789n'[BASSI.indexOf(c)]).join('')) : x);
export const ricco = t => t.split(/(\[\[[^\]|]+\|[^\]]+\]\])/).map(x => { const m = /^\[\[([^|]+)\|(.+)\]\]$/.exec(x); return m ? h('a', {href: m[1][0] === '#' ? m[1] : '#idea-' + m[1]}, m[2]) : esponenti(x); }).flat();
