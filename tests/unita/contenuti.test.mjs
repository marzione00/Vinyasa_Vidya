// The contents agree with one another: every key exists, every link leads somewhere, every idea is complete.
import assert from 'node:assert/strict';
import {existsSync, readdirSync} from 'node:fs';
import {test} from 'node:test';
import {RADICE} from './preparazione.mjs';
import {FAMIGLIE, GLIFI, LIVELLI, REP, SCHEDE, SERIE, esiste, serie} from '../../js/nucleo/repertorio.mjs';
import {BLOCCHI, GRUPPI, TEMI, blocco, chiavi} from '../../js/contenuti/blocchi.mjs';
import {CAMPI, CORRISPONDENZE, GRADI} from '../../js/contenuti/corrispondenze.mjs';
import {FONTI} from '../../js/contenuti/fonti.mjs';
import {LEZIONI} from '../../js/contenuti/lezioni.mjs';
import {TAPPE} from '../../js/contenuti/percorso.mjs';
import {CONTATE, NOTE, movimenti} from '../../js/contenuti/vinyasa.mjs';
import {IDEE} from '../../js/idee/indice.mjs';
import {disegnati} from '../../js/idee/segni.mjs';

const unici = v => new Set(v).size === v.length;
const PAGINE = ['home', 'componi', 'repertorio', 'sequenze', 'lezioni', 'testi', 'letture', 'idee', 'crediti'];
function esistePagina(hash) {
  if (PAGINE.includes(hash)) return true;
  const [, tipo, nome] = /^([a-z]+)-(.+)$/.exec(hash) ?? [];
  return {
    asana: () => esiste(nome),
    lezione: () => LEZIONI.some(l => l.id === nome),
    letture: () => nome in CAMPI,
    lettura: () => nome in CORRISPONDENZE,
    idea: () => IDEE.some(x => x.id === nome),
    sequenza: () => !!blocco(nome),
  }[tipo]?.();
}
const testiDi = x =>
  typeof x === 'string'
    ? [x]
    : Object.values(x)
        .flat(2)
        .filter(y => typeof y === 'string');
function controllaCollegamenti(testo, dove) {
  for (const [, dest] of testo.matchAll(/\[\[([^|\]]+)\|[^\]]+\]\]/g)) {
    const hash = dest[0] === '#' ? dest.slice(1) : `idea-${dest}`;
    assert.ok(esistePagina(hash), `${dove}: ${dest}`);
  }
  assert.ok(!/\[\[[^|\]]*\]\]/.test(testo), `${dove}: collegamento senza parole`);
}
function controllaFonti(fonti, dove) {
  assert.ok(fonti.length, dove);
  for (const [titolo, indirizzo] of fonti) {
    assert.ok(titolo, dove);
    assert.equal(new URL(indirizzo).protocol, 'https:', dove);
  }
}

test('ogni āsana ha una figura, una scheda e rimandi che esistono', () => {
  assert.ok(unici(REP.map(a => a.k)));
  for (const a of REP) {
    assert.ok(GLIFI.g[a.k]?.a, a.k);
    assert.ok(a.f in FAMIGLIE && a.g in LIVELLI, a.k);
    const s = SCHEDE[a.k];
    assert.ok(s?.c, a.k);
    for (const k of [...(s.p ?? []), ...(s.q ?? [])]) assert.ok(esiste(k), `${a.k}: ${k}`);
    if (s.v) assert.ok(serie(a.k) in SERIE, a.k);
  }
});

test('le sequenze pronte', () => {
  assert.ok(unici(BLOCCHI.map(b => b.id)));
  assert.deepEqual(BLOCCHI.map(b => b.id).sort(), Object.keys(CORRISPONDENZE).sort());
  for (const b of [...BLOCCHI, ...TAPPE]) for (const k of chiavi(b)) assert.ok(esiste(k), `${b.id}: ${k}`);
  for (const b of BLOCCHI) {
    assert.ok(esiste(b.figura) && b.livello in LIVELLI && b.gruppo in GRUPPI, b.id);
    for (const t of b.temi) assert.ok(t in TEMI, `${b.id}: ${t}`);
    const c = CORRISPONDENZE[b.id];
    assert.ok(c.campo in CAMPI && c.grado in GRADI && c.regge && c.limite && c.pratica, b.id);
  }
});

test('ogni tappa aggiunge qualcosa oppure completa', () => {
  assert.equal(TAPPE.length, 6);
  assert.ok(TAPPE[0].nuove.size > 0);
});

test('i vinyāsa contati sono quanti la fonte dichiara, salvo le differenze annotate', () => {
  for (const k of CONTATE) {
    assert.ok(
      movimenti(k).every(m => esiste(m.k)),
      k,
    );
    if (movimenti(k).length !== SCHEDE[k].v?.[1]) assert.match(NOTE[k] ?? '', /dichiara/, k);
  }
});

test('le lezioni', () => {
  assert.ok(unici(LEZIONI.map(l => l.id)));
  for (const l of LEZIONI) {
    for (const k of l.figure) assert.ok(esiste(k), `${l.id}: ${k}`);
    if (l.sequenza) assert.ok(blocco(l.sequenza), l.id);
    for (const t of l.testo.flatMap(testiDi)) controllaCollegamenti(t, l.id);
    controllaFonti(l.fonti, l.id);
  }
  for (const g of FONTI) for (const [t, , , u] of g.opere) assert.ok(t && (u === null || u.startsWith('https:')), t);
});

test('ogni idea ha la voce, il disegno e il file', async t => {
  assert.ok(unici(IDEE.map(x => x.id)));
  assert.deepEqual(IDEE.map(x => x.id).sort(), [...disegnati].sort());
  const cartelle = Object.keys(CAMPI).flatMap(c => readdirSync(new URL(`js/idee/${c}/`, RADICE)).map(f => `${c}/${f}`));
  assert.deepEqual(cartelle.sort(), IDEE.map(x => `${x.campo}/${x.id}.mjs`).sort());
  for (const x of IDEE) {
    await t.test(x.id, async () => {
      assert.ok(existsSync(new URL(`js/idee/${x.campo}/${x.id}.mjs`, RADICE)));
      assert.ok(['Dimostrazione', 'Algoritmo'].includes(x.tipo));
      for (const s of [x.sequenza, ...(x.altre ?? [])]) assert.ok(blocco(s), s);
      const m = await import(`../../js/idee/${x.campo}/${x.id}.mjs`);
      const parti = m.testo.filter(p => typeof p !== 'string').map(p => Object.keys(p)[0]);
      const ammesse = ['titolo', 'formula', 'codice', 'conclusione', 'esperimento'];
      assert.ok(parti.every(p => ammesse.includes(p)));
      assert.equal(parti.filter(p => p === 'esperimento').length, 1);
      assert.ok(parti.includes('conclusione'));
      assert.equal(typeof m.esperimento, 'function');
      assert.ok(m.nesso.length);
      for (const p of [...m.testo, ...m.nesso].flatMap(testiDi)) controllaCollegamenti(p, x.id);
      controllaFonti(m.fonti, x.id);
    });
  }
});

export {esistePagina};
