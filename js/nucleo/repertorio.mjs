// The repertoire: names, families, figures and cards of the asanas, from the files that tools/ generates.
import {leggiJson} from './config.mjs';
import {piega} from './testo.mjs';
import {caricaParole, tr} from './lingua.mjs';

/** @type {import('../tipi').Asana[]} */
export let REP;
/** @type {{w: number, h: number, floor: number, g: Record<string, import('../tipi').Glifo>}} */
export let GLIFI;
/** @type {string[]} */
export let FAMIGLIE;
/** @type {Record<string, import('../tipi').Scheda>} */
export let SCHEDE;

export const DRSTI = {
  N: ['nāsāgre', tr`punta del naso`],
  B: ['bhrūmadhye', tr`fra le sopracciglia`],
  P: ['pādayoragre', tr`dita dei piedi`],
  H: ['hastāgre', tr`mano`],
  L: ['pārśva', tr`di lato`],
  U: ['ūrdhvā', tr`in alto`],
  A: ['aṅguṣṭhamadhye', tr`pollici`],
  V: ['nābhicakre', tr`ombelico`],
};
export const LIVELLI = {1: tr`base`, 2: tr`intermedio`, 3: tr`avanzato`};
export const SERIE = {
  p: tr`Ashtanga, posizioni in piedi`,
  1: tr`Ashtanga, prima serie`,
  2: tr`Ashtanga, serie intermedia`,
  F: tr`Ashtanga, chiusura`,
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
  // The names and the cards in the language of the page.
  FAMIGLIE = FAMIGLIE.map(f => tr(f));
  for (const a of REP) {
    a.i = tr(a.i);
    const s = SCHEDE[a.k];
    s.s = tr(s.s);
    s.c = tr(s.c);
    if (s.o) s.o = tr(s.o);
  }
  indice.clear();
  REP.forEach(a => indice.set(a.k, a));
}

export async function caricaRepertorio() {
  const [repertorio, glifi, schede] = await Promise.all(
    ['repertorio.json', 'glifi.json', 'schede.json'].map(leggiJson),
  );
  await caricaParole('repertorio');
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
