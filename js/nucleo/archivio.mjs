// What this browser keeps: the sequences and a few preferences. Every key starts with CHIAVE.
import {CHIAVE} from './config.mjs';
import {pulita} from './sequenza.mjs';

const SEQUENZE = 'sequenze';

function leggi(nome, altro) {
  try {
    return JSON.parse(localStorage.getItem(`${CHIAVE}-${nome}`)) ?? altro;
  } catch {
    return altro;
  }
}
// False if the browser refuses to write.
function scrivi(nome, valore) {
  try {
    localStorage.setItem(`${CHIAVE}-${nome}`, JSON.stringify(valore));
    return true;
  } catch {
    return false;
  }
}

export const preferenza = leggi;
export const ricorda = scrivi;

/** @returns {Map<string, {q: import('../tipi').Sequenza, t: number}>} */
export function tutte() {
  const letto = leggi(SEQUENZE, {});
  const out = new Map();
  if (letto && typeof letto === 'object') {
    for (const [id, x] of Object.entries(letto)) {
      const q = pulita(x?.q);
      if (q) out.set(id, {q, t: Number(x.t) || 0});
    }
  }
  return out;
}
export const salva = sequenze => scrivi(SEQUENZE, Object.fromEntries(sequenze));
export const nuovoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
