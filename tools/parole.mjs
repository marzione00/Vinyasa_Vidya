// The texts of the site and their translations.
//
//   node tools/parole.mjs            lists the texts without translation and the translations no longer used
//   node tools/parole.mjs --scrivi   puts the dictionaries in the order of the code, removes what is no longer used
//                                    and adds the new texts with the value null, to be translated
//
// The texts inside the code are found by reading it; those of the contents by loading them as an English page does.
import {existsSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {parse} from 'espree';

const RADICE = new URL('../', import.meta.url);
const leggi = f => readFileSync(new URL(f, RADICE), 'utf8');
const LINGUE = ['en'];

/** Keys of the tr`…` written in a module. */
function scritte(file) {
  const chiavi = [];
  const visita = n => {
    if (Array.isArray(n)) n.forEach(visita);
    else if (n && typeof n === 'object') {
      if (n.type === 'TaggedTemplateExpression' && n.tag.name === 'tr') {
        chiavi.push(n.quasi.quasis.map(q => q.value.cooked).reduce((a, b, i) => `${a}{${i - 1}}${b}`));
      }
      Object.values(n).forEach(visita);
    }
  };
  visita(parse(leggi(file), {ecmaVersion: 'latest', sourceType: 'module'}));
  return chiavi;
}

/** Texts that a module shows without passing them to tr or traduci. */
export function dimenticate(file) {
  const trovate = [];
  const sospetto = /^[A-Z][a-z]+ [a-z]+|[àèéìòù]|\w \b(?:di|che|per|con|una?|la|il|si|del|della)\b|^una? \w/;
  const visita = n => {
    if (Array.isArray(n)) return n.forEach(visita);
    if (!n || typeof n !== 'object') return;
    if (n.type === 'TaggedTemplateExpression' && n.tag.name === 'tr') return visita(n.quasi.expressions);
    if (n.type === 'CallExpression' && ['tr', 'traduci'].includes(n.callee.name)) return;
    if (n.type === 'Literal' && typeof n.value === 'string' && sospetto.test(n.value)) trovate.push(n.value);
    if (n.type === 'TemplateElement' && sospetto.test(n.value.cooked)) trovate.push(n.value.cooked);
    Object.values(n).forEach(visita);
  };
  visita(parse(leggi(file), {ecmaVersion: 'latest', sourceType: 'module'}));
  return trovate;
}

/** The keys of each dictionary: «sito», «repertorio» and one for each idea. */
export async function raccogli() {
  // An English page without words: every text asked for is noted as missing.
  Object.assign(globalThis, {
    document: {documentElement: {lang: 'en'}},
    fetch: async () => ({ok: true, json: async () => ({})}),
  });
  const carica = f => import(new URL(`js/${f}.mjs`, RADICE).href);
  const {mancanti} = await carica('nucleo/lingua');
  const chieste = () => {
    const k = [...mancanti];
    mancanti.clear();
    return k;
  };
  const moduli = readdirSync(new URL('js/', RADICE), {recursive: true})
    .filter(f => f.endsWith('.mjs'))
    .sort();
  const sito = new Set(moduli.filter(f => !/^idee\/\w+\//.test(f)).flatMap(f => scritte(`js/${f}`)));
  for (const f of moduli.filter(x => x.startsWith('contenuti/'))) await carica(f.slice(0, -4));
  const {CONTATE, movimenti} = await carica('contenuti/vinyasa');
  CONTATE.forEach(movimenti);
  const {IDEE} = await carica('idee/indice');
  const {installa} = await carica('nucleo/repertorio');
  chieste().forEach(k => sito.add(k));
  const [repertorio, glifi, schede] = ['repertorio', 'glifi', 'schede'].map(n => JSON.parse(leggi(`dati/${n}.json`)));
  installa({repertorio, glifi, schede});
  const gruppi = {sito, repertorio: new Set(chieste())};
  for (const {id, campo} of IDEE) {
    await carica(`idee/${campo}/${id}`);
    gruppi[`idee/${id}`] = new Set([...scritte(`js/idee/${campo}/${id}.mjs`), ...chieste()]);
  }
  for (const [nome, chiavi] of Object.entries(gruppi)) {
    if (nome !== 'sito') for (const k of chiavi) if (sito.has(k)) chiavi.delete(k);
  }
  return gruppi;
}

export const dizionario = (lingua, nome) => {
  const f = `lingue/${lingua}/${nome}.json`;
  return existsSync(new URL(f, RADICE)) ? JSON.parse(leggi(f)) : {};
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const gruppi = await raccogli();
  let guasti = 0;
  for (const lingua of LINGUE) {
    for (const [nome, chiavi] of Object.entries(gruppi)) {
      const parole = dizionario(lingua, nome);
      const nuove = [...chiavi].filter(k => (parole[k] ?? null) === null);
      const vecchie = Object.keys(parole).filter(k => !chiavi.has(k));
      nuove.forEach(k => console.log(`${lingua}/${nome}: manca «${k}»`));
      vecchie.forEach(k => console.log(`${lingua}/${nome}: non serve più «${k}»`));
      guasti += nuove.length + vecchie.length;
      if (process.argv.includes('--scrivi')) {
        const ordinate = Object.fromEntries([...chiavi].map(k => [k, parole[k] ?? null]));
        writeFileSync(new URL(`lingue/${lingua}/${nome}.json`, RADICE), `${JSON.stringify(ordinate, null, 2)}\n`);
      }
    }
  }
  process.exitCode = guasti ? 1 : 0;
}
