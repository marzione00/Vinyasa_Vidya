// The other languages: every text has its translation, and a translation keeps values, links and numbers.
import assert from 'node:assert/strict';
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {test} from 'node:test';
import {dimenticate, dizionario, raccogli} from '../../tools/parole.mjs';

const CARTELLA = new URL('../../lingue/en/', import.meta.url);
const gruppi = await raccogli();
const coppie = Object.keys(gruppi).flatMap(nome =>
  Object.entries(dizionario('en', nome)).map(([it, en]) => ({nome, it, en: en === true ? it : en})),
);
const trova = (testo, segno) => [...testo.matchAll(segno)].map(m => m[1]).sort();

test('ogni testo ha una traduzione, e nessuna traduzione è rimasta senza testo', () => {
  for (const [nome, chiavi] of Object.entries(gruppi)) {
    const parole = dizionario('en', nome);
    assert.deepEqual(
      [...chiavi].filter(k => !(typeof parole[k] === 'string' || parole[k] === true)),
      [],
      `${nome}: testi da tradurre`,
    );
    assert.deepEqual(
      Object.keys(parole).filter(k => !chiavi.has(k)),
      [],
      `${nome}: traduzioni da togliere`,
    );
  }
});

test('nessun testo del codice è mostrato senza passare per tr', () => {
  const js = new URL('../../js/', import.meta.url);
  const moduli = readdirSync(js, {recursive: true}).filter(f => f.endsWith('.mjs') && !f.startsWith('contenuti/'));
  assert.deepEqual(
    moduli.flatMap(f => dimenticate(`js/${f}`).map(t => `${f}: ${t}`)),
    [],
  );
});

test('le traduzioni conservano valori e collegamenti', () => {
  for (const {nome, it, en} of coppie) {
    assert.deepEqual(trova(en, /\{(\d+)\}/g), trova(it, /\{(\d+)\}/g), `${nome}: valori di «${it}»`);
    assert.deepEqual(trova(en, /\[\[([^|\]]+)/g), trova(it, /\[\[([^|\]]+)/g), `${nome}: collegamenti di «${it}»`);
    assert.equal(/^\s/.test(en), /^\s/.test(it), `${nome}: spazio iniziale di «${it}»`);
    assert.equal(/\s$/.test(en), /\s$/.test(it), `${nome}: spazio finale di «${it}»`);
  }
});

test('i segni di scrittura sono quelli della lingua', () => {
  for (const {nome, it, en} of coppie) {
    assert.ok(!/[—"]/.test(en + it) || nome === 'idee/kolmogorov', `${nome}: «${en}»`);
    if (en !== it) assert.ok(!/[«»]| \d+,\d+ per cent/.test(en), `${nome}: «${en}»`);
  }
});

test('ogni dizionario appartiene a una parte del sito', () => {
  const file = readdirSync(CARTELLA, {recursive: true}).filter(f => f.endsWith('.json'));
  const noti = new Set([...Object.keys(gruppi), 'pagina'].map(n => `${n}.json`));
  assert.deepEqual(
    file.filter(f => !noti.has(f)),
    [],
  );
  for (const f of file) JSON.parse(readFileSync(new URL(f, CARTELLA), 'utf8'));
  assert.ok(existsSync(new URL('../../en/index.html', CARTELLA)));
});
