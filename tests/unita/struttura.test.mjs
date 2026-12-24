// The rules of the architecture described in docs/ARCHITETTURA.md.
import assert from 'node:assert/strict';
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {dirname, join, relative} from 'node:path';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';

const RADICE = fileURLToPath(new URL('../../', import.meta.url));
const moduli = readdirSync(join(RADICE, 'js'), {recursive: true})
  .filter(f => f.endsWith('.mjs'))
  .map(f => join('js', f));
const importa = new Map(
  moduli.map(f => {
    const testo = readFileSync(join(RADICE, f), 'utf8');
    const nomi = [...testo.matchAll(/^(?:import|export)[^'\n]*(?:\n[^'\n]*)*? from '(\.[^']+)'/gm)].map(m => m[1]);
    return [f, nomi.map(n => relative(RADICE, join(RADICE, dirname(f), n)))];
  }),
);
const strato = f => f.split('/')[1];

// Which layers each layer may use, beside itself.
const PERMESSI = {
  nucleo: [],
  contenuti: ['nucleo'],
  stampa: ['nucleo', 'interfaccia'],
  interfaccia: ['nucleo', 'contenuti', 'stampa'],
  letture: ['nucleo', 'interfaccia', 'stampa'],
  idee: ['nucleo', 'contenuti', 'interfaccia', 'letture'],
  compositore: ['nucleo', 'contenuti', 'interfaccia', 'letture', 'stampa'],
  pagine: ['nucleo', 'contenuti', 'interfaccia', 'letture', 'idee', 'stampa', 'compositore'],
};

test('ogni modulo importa file che esistono', () => {
  for (const [f, altri] of importa) for (const a of altri) assert.ok(existsSync(join(RADICE, a)), `${f}: ${a}`);
});

test('gli strati si usano in un solo verso', () => {
  for (const [f, altri] of importa) {
    const mio = strato(f);
    if (!PERMESSI[mio]) continue; // avvio.mjs joins everything
    for (const a of altri) {
      const suo = strato(a);
      assert.ok(suo === mio || PERMESSI[mio].includes(suo), `${f} non può importare ${a}`);
    }
  }
});

test('nessun giro di importazioni', () => {
  const stato = new Map();
  const visita = (f, strada) => {
    if (stato.get(f) === 'finito') return;
    assert.notEqual(stato.get(f), 'aperto', [...strada, f].join(' → '));
    stato.set(f, 'aperto');
    for (const a of importa.get(f) ?? []) visita(a, [...strada, f]);
    stato.set(f, 'finito');
  };
  moduli.forEach(f => visita(f, []));
});

test('nessun modulo dimenticato', () => {
  const raggiunti = new Set();
  const visita = f => {
    if (raggiunti.has(f)) return;
    raggiunti.add(f);
    (importa.get(f) ?? []).forEach(visita);
  };
  visita('js/avvio.mjs');
  moduli.filter(f => /^js\/idee\/\w+\//.test(f)).forEach(visita); // loaded when their page is opened
  assert.deepEqual(
    moduli.filter(f => !raggiunti.has(f)),
    [],
  );
});

test('le pagine usano file che esistono, e nulla da altri siti', () => {
  for (const cartella of ['', 'en']) {
    const pagina = readFileSync(join(RADICE, cartella, 'index.html'), 'utf8');
    for (const [riga, , indirizzo] of pagina.matchAll(/<(?:script|link|img)[^>]*? (src|href)="([^"#]+)"/g)) {
      if (/ rel="(?:license|canonical|alternate)"/.test(riga)) continue; // for reference, the browser loads nothing
      assert.ok(!/^\w+:/.test(indirizzo), indirizzo);
      assert.ok(existsSync(join(RADICE, cartella, indirizzo)), indirizzo);
    }
  }
  for (const f of readdirSync(join(RADICE, 'css'))) {
    for (const [, u] of readFileSync(join(RADICE, 'css', f), 'utf8').matchAll(/url\(([^)]+)\)/g)) {
      const pulito = u.replace(/['"]/g, '');
      if (!pulito.startsWith('data:')) assert.ok(existsSync(join(RADICE, 'css', pulito)), `${f}: ${pulito}`);
    }
  }
  for (const cartella of ['', 'en']) {
    const {icons} = JSON.parse(readFileSync(join(RADICE, cartella, 'manifest.webmanifest'), 'utf8'));
    for (const i of icons) assert.ok(existsSync(join(RADICE, cartella, i.src)), i.src);
  }
});
