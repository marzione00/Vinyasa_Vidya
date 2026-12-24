// What the experiments share: sliders, buttons, labels, animation, layout.
import {h, el} from '../interfaccia/dom.mjs';
import {GLIFI} from '../nucleo/repertorio.mjs';

export const cursore = (nome, {min, max, passo = 1, v, mostra = x => x, cambia}) => {
  const o = h('output', {}, mostra(v));
  const i = h('input', {
    type: 'range',
    min,
    max,
    step: passo,
    value: v,
    oninput: () => {
      o.textContent = mostra(+i.value);
      cambia(+i.value);
    },
  });
  return {
    host: h('label', {class: 'slide'}, h('span', {}, nome), i, o),
    get v() {
      return +i.value;
    },
    metti(x) {
      i.value = x;
      o.textContent = mostra(x);
    },
  };
};
export const tasto = (t, f, primo) => h('button', {type: 'button', class: primo ? 'primary' : null, onclick: f}, t);
export const scritta = (x, y, t, a = {}) =>
  el(
    'text',
    {x, y, 'font-size': 4, fill: 'var(--soft)', 'text-anchor': 'middle', 'font-family': 'Vidya Mono', ...a},
    t,
  );
// Calls f once per frame while the element is in the page and f answers true.
export function anima(host, f) {
  let prima = 0;
  let vivo = true;
  const giro = t => {
    if (!vivo || !host.isConnected) return;
    const d = prima ? Math.min(0.05, (t - prima) / 1000) : 0;
    prima = t;
    if (f(d)) requestAnimationFrame(giro);
  };
  requestAnimationFrame(giro);
  return () => {
    vivo = false;
  };
}
export const pannello = (figura, comandi, nota) =>
  h('div', {}, h('div', {class: 'stagebox'}, figura), h('div', {class: 'controls'}, comandi), nota);
// The drawing of an asana centred on a point.
export const figurina = (k, x, y, alto, col = 'var(--gold)') => {
  const G = GLIFI.g[k];
  const z = alto / GLIFI.h;
  const e = el('g', {
    transform: `translate(${x.toFixed(1)} ${(y + (G.h * z) / 2).toFixed(1)}) scale(${z.toFixed(4)})`,
    fill: col,
  });
  if (G.b) e.append(el('path', {d: G.b, 'fill-opacity': 0.5}));
  e.append(el('path', {d: G.a}));
  return e;
};
