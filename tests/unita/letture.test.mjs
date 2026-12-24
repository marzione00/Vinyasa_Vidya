import assert from 'node:assert/strict';
import {test} from 'node:test';
import './preparazione.mjs';
import * as L from '../../js/letture/calcolo.mjs';
import {BLOCCHI, blocco} from '../../js/contenuti/blocchi.mjs';
import {comeSequenza} from '../../js/nucleo/tempi.mjs';

const sequenza = id => comeSequenza(blocco(id).sezioni);
const chiavi = id => L.una(sequenza(id)).map(e => e.a.k);

test('molecola: il primo saluto è una forcina con quattro coppie e un’ansa di tre', () => {
  assert.deepEqual(L.forcina(L.piega(chiavi('surya-a')), 11), {gambo: 4, ansa: 3});
});

test('messaggio: il vinyāsa ritorna tre volte nel secondo saluto', () => {
  const m = L.motivo(chiavi('surya-b'));
  assert.deepEqual(m.chiavi, ['chaturanga-dandasana', 'urdhva-mukha-svanasana', 'adho-mukha-svanasana']);
  assert.equal(m.dove.length, 3);
  assert.equal(L.entropia(['a', 'a', 'b', 'b']), 1);
  assert.equal(L.distanza([...'gatto'], [...'ratti']), 2);
});

test('moto: nelle torsioni i due lati si compensano', () => {
  assert.equal(L.moto(sequenza('torsioni')).giro, 0);
});

test('dimostrazione: le premesse precedono sempre le conclusioni', () => {
  for (const b of BLOCCHI) {
    const p = L.prova(sequenza(b.id));
    assert.ok(
      p.righe.every((r, i) => r.da.every(j => j < i)),
      b.id,
    );
  }
  const seconda = L.prova(sequenza('serie-2'));
  assert.equal(seconda.righe[seconda.tesi].k, 'kapotasana');
  assert.equal(seconda.alto, 3);
  assert.equal(L.prova(sequenza('hatha')).assunte, 13);
  assert.equal(L.prova(sequenza('bihar')).alto, 0);
});

test('la somma dei dislivelli del saluto si chiude', () => {
  assert.equal(L.somme(sequenza('surya-a')).at(-1).s, 0);
});
