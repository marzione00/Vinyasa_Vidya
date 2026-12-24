// The open sequence, its history and the others kept in this browser. Nothing is drawn here: the parts of the
// composer subscribe with osserva() and receive one of these words when something has changed.
//   tutto     everything must be drawn again
//   righe     the board and the heading; the panel in which the change was made stays as it is
//   testo     only words or numbers: the heading at once, the panels shortly after
//   salvato   the result of the last writing is in salvata()
import {tutte, salva, preferenza, ricorda, nuovoId} from '../nucleo/archivio.mjs';
import {vuota} from '../nucleo/sequenza.mjs';

const MASSIMA_STORIA = 200;

/** @type {ReturnType<typeof tutte>} */
let archivio = new Map();
let id = '';
let q = vuota();
let selezione = null; // {s: part, i: place in the part}
let passato = [];
let futuro = [];
let gruppo = '';
let scritta = true;

const osservatori = new Set();
export const osserva = f => osservatori.add(f);
export const ridisegna = (che = 'tutto') => osservatori.forEach(f => f(che));

export const sequenza = () => q;
export const aperta = () => id;
export const salvata = () => scritta;
export const scelta = () => selezione;
export const voceScelta = () => (selezione && q.sezioni[selezione.s]?.a[selezione.i]) || null;
export const scegli = dove => {
  selezione = dove;
};
export const siAnnulla = () => passato.length > 0;
export const siRipete = () => futuro.length > 0;

/* ---------- the sequences of this browser, the most recent first ---------- */
export const elenco = () => [...archivio].sort((a, b) => b[1].t - a[1].t);

export function conserva() {
  archivio.set(id, {q, t: Date.now()});
  scritta = salva(archivio);
  ridisegna('salvato');
}
function mostra(nuovoIdentificativo, nuova) {
  id = nuovoIdentificativo;
  q = nuova;
  selezione = null;
  passato = [];
  futuro = [];
  ricorda('attiva', id);
}
/** Opens a sequence as a new entry of the archive. */
export function apri(nuova) {
  mostra(nuovoId(), nuova);
  conserva();
}
export function passaA(x) {
  if (!archivio.has(x)) return;
  mostra(x, archivio.get(x).q);
  ridisegna();
}
/** Removes a sequence and returns the function that puts it back. */
export function elimina(x) {
  const tolta = archivio.get(x);
  archivio.delete(x);
  salva(archivio);
  if (x === id) {
    const altra = archivio.keys().next().value;
    if (altra) passaA(altra);
    else apri(vuota());
  }
  ridisegna();
  return () => {
    archivio.set(x, tolta);
    salva(archivio);
    passaA(x);
  };
}
/** Removes every sequence and returns the function that puts them back. */
export function eliminaTutte() {
  const prima = new Map(archivio);
  archivio.clear();
  salva(archivio);
  apri(vuota());
  ridisegna();
  return () => {
    archivio = prima;
    salva(archivio);
    passaA(prima.keys().next().value);
  };
}
export function carica() {
  archivio = tutte();
  const attiva = preferenza('attiva', '');
  if (archivio.has(attiva)) id = attiva;
  else if (archivio.size) id = archivio.keys().next().value;
  else {
    id = nuovoId();
    q = vuota();
    return;
  }
  q = archivio.get(id).q;
}

/* ---------- changes and their history ---------- */
/** Changes of the same kind in a row, such as the letters of a title, are undone together. */
export function cambia(f, genere = '') {
  if (!genere || genere !== gruppo) {
    passato.push(JSON.stringify(q));
    if (passato.length > MASSIMA_STORIA) passato.shift();
  }
  gruppo = genere;
  futuro = [];
  f(q);
  conserva();
}
function torna(da, verso) {
  if (!da.length) return;
  verso.push(JSON.stringify(q));
  q = JSON.parse(da.pop());
  gruppo = '';
  if (!voceScelta()) selezione = null;
  conserva();
  ridisegna();
}
export const annulla = () => torna(passato, futuro);
export const ripeti = () => torna(futuro, passato);
