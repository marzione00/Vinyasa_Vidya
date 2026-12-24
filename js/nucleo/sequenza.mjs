// The sequence: its shape, its version, the checks on everything that comes from outside.
import {asana, esiste} from './repertorio.mjs';
import {tr} from './lingua.mjs';

// Version of the format of files, links and browser storage. Files of older versions are brought up to date one
// step at a time by MIGRAZIONI: MIGRAZIONI[n] receives a sequence of version n and returns one of version n + 1.
export const VERSIONE = 1;
export const MIGRAZIONI = {};

export const LIMITI = {
  asana: 600,
  parti: 40,
  ripetizioni: 108,
  respiri: 300,
  minuti: 90,
  titolo: 120,
  sottotitolo: 200,
  autore: 120,
  epigrafe: 800,
  fonte: 200,
  notaFinale: 2000,
  testoParte: 1000,
  notaAsana: 600,
};

/** @returns {import('../tipi').Voce} */
export const voce = k => ({k, r: 5, u: 'r', f: '', l: asana(k)?.d ? '2' : 'n', n: ''});

/** @returns {import('../tipi').Sequenza} */
export const vuota = () => ({
  v: VERSIONE,
  titolo: tr`Nuova sequenza`,
  sottotitolo: '',
  autore: '',
  epigrafe: '',
  fonte: '',
  nota: '',
  ritmo: 5,
  sezioni: [{t: tr`Prima parte`, n: 1, x: '', a: []}],
});

// Control characters and marks that reverse the direction of writing are left out, and so are halves of a character
// left by a cut.
// eslint-disable-next-line no-control-regex
const NASCOSTI = /[\u0000-\u0009\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g;
const testo = (v, max) =>
  typeof v === 'string'
    ? v
        .slice(0, 4 * max)
        .normalize('NFC')
        .replace(NASCOSTI, '')
        .slice(0, max)
        .toWellFormed()
    : '';
const numero = (v, min, max, altro) => {
  const x = Number(v);
  return Number.isFinite(x) ? Math.min(max, Math.max(min, x)) : altro;
};
const fra = (v, ammessi) => (ammessi.includes(v) ? v : ammessi[0]);

function aggiorna(d) {
  let versione = Number.isInteger(d.v) ? d.v : 1;
  while (versione < VERSIONE && MIGRAZIONI[versione]) d = MIGRAZIONI[versione++](d);
  return d;
}

const DURATA = {
  r: r => Math.round(numero(r, 1, LIMITI.respiri, 5)),
  m: r => numero(r, 0.5, LIMITI.minuti, 1),
  v: () => 1,
};
function vocePulita(a) {
  const u = fra(a.u, ['r', 'v', 'm']);
  return {
    k: a.k,
    u,
    r: DURATA[u](a.r),
    f: u === 'v' ? fra(a.f, ['i', 'e']) : '',
    l: fra(a.l, ['n', '2', 'd', 's']),
    n: testo(a.n, LIMITI.notaAsana),
  };
}

// Everything read from a file, a link or the browser passes from here. The answer is a sound sequence, or null.
/** @returns {import('../tipi').Sequenza | null} */
export function pulita(d) {
  if (!d || typeof d !== 'object' || !Array.isArray(d.sezioni)) return null;
  d = aggiorna(d);
  let resto = LIMITI.asana;
  const sezioni = d.sezioni.slice(0, LIMITI.parti).map(s => ({
    t: testo(s?.t, LIMITI.titolo),
    n: Math.round(numero(s?.n, 1, LIMITI.ripetizioni, 1)),
    x: testo(s?.x, LIMITI.testoParte),
    a: (Array.isArray(s?.a) ? s.a : []).filter(a => a && esiste(a.k) && resto-- > 0).map(vocePulita),
  }));
  return {
    v: VERSIONE,
    titolo: testo(d.titolo, LIMITI.titolo) || tr`Senza titolo`,
    sottotitolo: testo(d.sottotitolo, LIMITI.sottotitolo),
    autore: testo(d.autore, LIMITI.autore),
    epigrafe: testo(d.epigrafe, LIMITI.epigrafe),
    fonte: testo(d.fonte, LIMITI.fonte),
    nota: testo(d.nota, LIMITI.notaFinale),
    ritmo: numero(d.ritmo, 2, 20, 5),
    sezioni: sezioni.length ? sezioni : vuota().sezioni,
  };
}

export const quante = q => q.sezioni.reduce((t, s) => t + s.a.length, 0);
