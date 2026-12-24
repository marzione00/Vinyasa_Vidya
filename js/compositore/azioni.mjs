// What can be done to the asanas and to the parts of the open sequence. Every action can be undone.
import * as stato from './stato.mjs';
import {avviso} from '../interfaccia/avviso.mjs';
import {asana} from '../nucleo/repertorio.mjs';
import {voce, vuota, quante, LIMITI} from '../nucleo/sequenza.mjs';
import {tr} from '../nucleo/lingua.mjs';

const {cambia, ridisegna, scegli, scelta, sequenza, voceScelta} = stato;
const inVista = () => document.querySelector('.row [aria-pressed=true]')?.scrollIntoView({block: 'nearest'});

/** Puts an asana after the chosen one, or at the end. */
export function aggiungi(k) {
  if (quante(sequenza()) >= LIMITI.asana) {
    avviso(tr`Una sequenza contiene al massimo ${LIMITI.asana} āsana.`);
    return;
  }
  const {sezioni} = sequenza();
  const ultima = sezioni.length - 1;
  const dove = voceScelta() ? {s: scelta().s, i: scelta().i + 1} : {s: ultima, i: sezioni[ultima].a.length};
  metti(voce(k), dove);
  inVista();
}
export function metti(nuova, dove) {
  cambia(q => q.sezioni[dove.s].a.splice(dove.i, 0, nuova));
  scegli(dove);
  ridisegna();
}
/** Accepts a remark of the balance page: {k, s, i} with a side l or a number of minutes m. */
export function inserisci(o) {
  const nuova = {...voce(o.k), ...(o.l ? {l: o.l} : {}), ...(o.m ? {u: 'm', r: o.m} : {})};
  metti(nuova, {s: o.s, i: o.i});
  avviso(tr`${asana(o.k).n} inserita.`, [tr`Annulla`, stato.annulla]);
}
/** a.i is the place in the row before the asana is lifted. */
export function sposta(da, a) {
  const stessaParte = da.s === a.s;
  if (stessaParte && (a.i === da.i || a.i === da.i + 1)) return;
  const i = stessaParte && a.i > da.i ? a.i - 1 : a.i;
  cambia(q => {
    const [x] = q.sezioni[da.s].a.splice(da.i, 1);
    q.sezioni[a.s].a.splice(i, 0, x);
  });
  scegli({s: a.s, i});
  ridisegna();
}
/** Moves the chosen asana one place before (-1) or after (1), also into the next part. */
export function spostaDiUno(verso) {
  const qui = scelta();
  const {s, i} = qui;
  const {sezioni} = sequenza();
  if (verso < 0) {
    if (i) sposta(qui, {s, i: i - 1});
    else if (s) sposta(qui, {s: s - 1, i: sezioni[s - 1].a.length});
  } else if (i < sezioni[s].a.length - 1) sposta(qui, {s, i: i + 2});
  else if (s < sezioni.length - 1) sposta(qui, {s: s + 1, i: 0});
}
export function togli() {
  if (!voceScelta()) return;
  const {s, i} = scelta();
  cambia(q => q.sezioni[s].a.splice(i, 1));
  const restano = sequenza().sezioni[s].a.length;
  scegli(restano ? {s, i: Math.min(i, restano - 1)} : null);
  ridisegna();
}
export function duplica() {
  const x = voceScelta();
  if (!x) return;
  const {s, i} = scelta();
  metti(structuredClone(x), {s, i: i + 1});
}

/* ---------- parts ---------- */
export function nuovaParte() {
  cambia(q => q.sezioni.push({t: tr`Nuova parte`, n: 1, x: '', a: []}));
  scegli(null);
  ridisegna();
}
export function spostaParte(da, a) {
  cambia(({sezioni}) => sezioni.splice(a, 0, ...sezioni.splice(da, 1)));
  scegli(null);
  ridisegna();
}
export function togliParte(s) {
  cambia(q => {
    q.sezioni.splice(s, 1);
    if (!q.sezioni.length) q.sezioni = vuota().sezioni;
  });
  scegli(null);
  ridisegna();
  avviso(tr`Parte eliminata.`, [tr`Annulla`, stato.annulla]);
}
/** Appends the parts of a ready block; an empty sequence is replaced. */
export function accoda(sezioni) {
  cambia(q => {
    if (q.sezioni.length === 1 && !q.sezioni[0].a.length) q.sezioni = [];
    q.sezioni.push(...sezioni);
  });
  ridisegna();
}
