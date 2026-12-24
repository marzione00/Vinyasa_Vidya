// The repertoire: names, families, figures and cards of the asanas, from the files that tools/ generates.
import {leggiJson} from './config.mjs';
import {piega} from './testo.mjs';

/** @type {import('../tipi').Asana[]} */
export let REP;
/** @type {{w: number, h: number, floor: number, g: Record<string, import('../tipi').Glifo>}} */
export let GLIFI;
/** @type {string[]} */
export let FAMIGLIE;
/** @type {Record<string, import('../tipi').Scheda>} */
export let SCHEDE;

export const DRSTI = {
  N: ['nāsāgre', 'punta del naso'],
  B: ['bhrūmadhye', 'fra le sopracciglia'],
  P: ['pādayoragre', 'dita dei piedi'],
  H: ['hastāgre', 'mano'],
  L: ['pārśva', 'di lato'],
  U: ['ūrdhvā', 'in alto'],
  A: ['aṅguṣṭhamadhye', 'pollici'],
  V: ['nābhicakre', 'ombelico'],
};
export const LIVELLI = {1: 'base', 2: 'intermedio', 3: 'avanzato'};
export const SERIE = {
  p: 'Ashtanga, posizioni in piedi',
  1: 'Ashtanga, prima serie',
  2: 'Ashtanga, serie intermedia',
  F: 'Ashtanga, chiusura',
};

/** @type {Map<string, import('../tipi').Asana>} */
const indice = new Map();
export const asana = k => indice.get(k);
export const esiste = k => indice.has(k);

// Families 0 and 1 are the standing ones: in the first series they form a part of their own.
export const serie = k => {
  const v = SCHEDE[k].v;
  if (!v) return '';
  return v[0] === '1' && asana(k).f < 2 ? 'p' : v[0];
};

// True if every word is found in the name, the translation, the other names or the key.
export const trova = (a, cercate) => {
  const dove = piega([a.n, a.i, a.e ?? '', a.k.replace(/-/g, ' ')].join(' '));
  return cercate.every(x => dove.includes(x));
};

export function installa({repertorio, glifi, schede}) {
  REP = repertorio.asana;
  FAMIGLIE = repertorio.famiglie;
  GLIFI = glifi;
  SCHEDE = schede;
  for (const g of Object.values(GLIFI.g)) {
    g.a = distendi(g.a);
    if (g.b) g.b = distendi(g.b);
  }
  indice.clear();
  REP.forEach(a => indice.set(a.k, a));
}

export async function caricaRepertorio() {
  const [repertorio, glifi, schede] = await Promise.all(
    ['repertorio.json', 'glifi.json', 'schede.json'].map(leggiJson),
  );
  installa({repertorio, glifi, schede});
}

// Paths are stored in hundredths of a unit, relative to the end of the segment before; here they become M, L, C, Z.
function distendi(d) {
  let x = 0;
  let y = 0;
  return d.replace(/([mlcz])([^mlcz]*)/g, (_, c, resto) => {
    if (c === 'z') return 'Z';
    const n = resto.match(/-?\d+/g).map(Number);
    const passo = c === 'c' ? 6 : 2;
    const out = [];
    for (let i = 0; i < n.length; i += passo) {
      for (let j = 0; j < passo; j += 2) out.push((x + n[i + j]) / 100, (y + n[i + j + 1]) / 100);
      x += n[i + passo - 2];
      y += n[i + passo - 1];
    }
    return c.toUpperCase() + out.join(' ');
  });
}
