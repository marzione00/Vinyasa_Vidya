// How long asanas, parts and sequences last, and how it is written.
import {tr} from './lingua.mjs';
import {arrotonda} from './testo.mjs';

export const RITMO = 5; // seconds for a breath, when the sequence does not say otherwise

// A list of parts as a sequence with the ordinary rhythm.
export const comeSequenza = sezioni => ({ritmo: RITMO, sezioni});

const LATI_ESEGUITI = a => (a.l === '2' ? 2 : 1);
export const secondi = (a, ritmo) => {
  const uno = {m: a.r * 60, v: ritmo / 2, r: a.r * ritmo}[a.u];
  return uno * LATI_ESEGUITI(a);
};
export const respiri = (a, ritmo) => {
  const uno = {m: (a.r * 60) / ritmo, v: 0.5, r: a.r}[a.u];
  return uno * LATI_ESEGUITI(a);
};
export const secondiSezione = (s, ritmo) => s.n * s.a.reduce((t, a) => t + secondi(a, ritmo), 0);
export const totale = q => q.sezioni.reduce((t, s) => t + secondiSezione(s, q.ritmo), 0);

export function durata(s) {
  if (!s) return '0 min';
  if (s < 60) return `${Math.round(s)} s`;
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min`;
  return tr`${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`;
}

export const LATI = {n: '', 2: tr`due lati`, d: tr`destra`, s: tr`sinistra`};
export function tempo(a) {
  if (a.u === 'v') return a.f === 'e' ? tr`espira` : tr`inspira`;
  if (a.u === 'm') return `${arrotonda(a.r, 2)} min`;
  return a.r === 1 ? tr`1 respiro` : tr`${a.r} respiri`;
}
export const dettaglio = a => tempo(a) + (a.l === 'n' ? '' : ` · ${LATI[a.l]}`);

// The steps of the guided practice: repetitions and sides one after the other.
export function passi(q) {
  const out = [];
  for (const s of q.sezioni) {
    for (let g = 1; g <= s.n; g++) {
      for (const a of s.a) {
        const lati = a.l === '2' ? ['d', 's'] : [a.l];
        for (const l of lati) out.push({a, l, s, g, sec: secondi({...a, l}, q.ritmo)});
      }
    }
  }
  return out;
}
