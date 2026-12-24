// Elements are built one by one: no text ever becomes markup.
export const $ = id => document.getElementById(id);

const vale = x => x !== null && x !== undefined && x !== false;

/** An HTML element. Attributes that start with «on» are listeners; null, undefined and false are left out. */
export function h(nome, attributi = {}, ...figli) {
  const e = document.createElement(nome);
  for (const [k, v] of Object.entries(attributi ?? {})) {
    const aria = k.startsWith('aria-');
    if (v === undefined || v === null || (v === false && !aria)) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'class') e.className = v;
    else if (k === 'value') e.value = v;
    else e.setAttribute(k, v === true && !aria ? '' : v);
  }
  e.append(...figli.flat().filter(vale));
  return e;
}

/** An SVG element. */
export function el(nome, attributi = {}, ...figli) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', nome);
  for (const [k, v] of Object.entries(attributi)) if (v !== undefined) e.setAttribute(k, v);
  e.append(...figli);
  return e;
}

export const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const schermoStretto = () => matchMedia('(max-width: 900px)').matches;
