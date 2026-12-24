// The measures of the typefaces, the same on the screen and in the file.
import {leggiJson} from '../nucleo/config.mjs';

export let METRICHE;
export function installaCaratteri(metriche) {
  METRICHE = metriche;
}
export async function caricaCaratteri() {
  installaCaratteri(await leggiJson('metriche.json'));
}
export const PT = 25.4 / 72; // one point in millimetres
export const T7 = 'vidya-title-700';
export const T6 = 'vidya-title-600';
export const S4 = 'vidya-sans-400';
export const S6 = 'vidya-sans-600';
export const M5 = 'vidya-mono-500';

export const larghezza = (t, f, c, sp = 0) => {
  const g = METRICHE[f].glyphs;
  let w = 0;
  for (const x of t) w += (g[x.codePointAt(0)] ?? g[63])[1];
  return (w / 1000) * c * PT + sp * [...t].length;
};
export const mancanti = t =>
  [...new Set([...t])].filter(x => x !== '\n' && !METRICHE[S4].glyphs[x.codePointAt(0)]).join('');
// The lines of a text no wider than max; a word that is too long is divided.
export function righe(t, f, c, max) {
  const out = [];
  for (const par of t.split('\n')) {
    let r = '';
    for (let p of par.split(/\s+/)) {
      const prova = r ? `${r} ${p}` : p;
      if (larghezza(prova, f, c) <= max) {
        r = prova;
        continue;
      }
      if (r) out.push(r);
      while (larghezza(p, f, c) > max) {
        let n = p.length - 1;
        while (n > 1 && larghezza(p.slice(0, n), f, c) > max) n--;
        out.push(p.slice(0, n));
        p = p.slice(n);
      }
      r = p;
    }
    out.push(r);
  }
  return out;
}
