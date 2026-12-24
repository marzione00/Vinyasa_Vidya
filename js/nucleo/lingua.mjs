// The language of the page. The texts are written in Italian inside the code and the contents; a page in another
// language replaces them with those of lingue/<language>/, whose keys are the Italian texts themselves.
//
//   tr`Passo ${n}`   a text, with values: its key is «Passo {0}»
//   tr(testo)        a text kept in a variable
//   traduci(dati)    a copy of some contents, with every text translated
//
// In a dictionary the value true means that the text is the same in both languages. A text without translation stays
// in Italian and is noted in «mancanti»: tests/unita/lingue.test.mjs lets none pass.

/** Languages of the site and the folder of their pages. */
export const LINGUE = {it: '', en: 'en/'};
const scritta = globalThis.document?.documentElement.lang ?? 'it';
/** @type {'it' | 'en'} */
export const lingua = Object.hasOwn(LINGUE, scritta) ? /** @type {'it' | 'en'} */ (scritta) : 'it';
/** For numbers. */
export const REGIONE = {it: 'it-IT', en: 'en-GB'}[lingua];

/** @type {Map<string, string | true>} */
const parole = new Map();
/** @type {Set<string>} */
export const mancanti = new Set();
const caricati = new Set();

/** Adds a dictionary: «sito» is loaded at once, the others when they are needed. */
export async function caricaParole(nome) {
  if (lingua === 'it' || caricati.has(nome)) return;
  const risposta = await fetch(new URL(`../../lingue/${lingua}/${nome}.json`, import.meta.url));
  if (!risposta.ok) throw new Error(nome);
  for (const [k, v] of Object.entries(await risposta.json())) parole.set(k, v);
  caricati.add(nome);
}

const cerca = chiave => {
  const v = parole.get(chiave);
  if (v === undefined) mancanti.add(chiave);
  return typeof v === 'string' ? v : chiave;
};

/**
 * @param {TemplateStringsArray | string} testo
 * @param {...any} valori
 */
export function tr(testo, ...valori) {
  if (typeof testo === 'string') return lingua === 'it' || !testo ? testo : cerca(testo);
  if (lingua === 'it') return String.raw({raw: testo}, ...valori);
  const chiave = testo.reduce((prima, dopo, i) => `${prima}{${i - 1}}${dopo}`);
  return cerca(chiave).replace(/\{(\d+)\}/g, (_, i) => valori[i]);
}

// Properties that hold names for the code, not words for the reader.
const NOMI = new Set(['id', 'figura', 'figure', 'campo', 'grado', 'sequenza', 'altre', 'temi', 'k', 'u', 'f', 'l']);
/**
 * @template T
 * @param {T} dati
 * @returns {T}
 */
export function traduci(dati) {
  if (lingua === 'it') return dati;
  /** @param {any} x @returns {any} */
  const copia = x => {
    if (typeof x === 'string') return x.startsWith('https:') ? x : tr(x);
    if (Array.isArray(x)) return x.map(copia);
    if (x?.constructor !== Object) return x;
    return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, NOMI.has(k) ? v : copia(v)]));
  };
  return copia(dati);
}

// Everything that uses these functions waits for the words.
await caricaParole('sito');
