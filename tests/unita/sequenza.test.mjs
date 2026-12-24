import assert from 'node:assert/strict';
import {test} from 'node:test';
import {leggi} from './preparazione.mjs';
import {conArticolo} from '../../js/nucleo/testo.mjs';
import {LIMITI, VERSIONE, pulita, quante, voce, vuota} from '../../js/nucleo/sequenza.mjs';
import {daLink, inLink, nomeFile} from '../../js/nucleo/scambio.mjs';
import {comeSequenza, dettaglio, durata, passi, secondi, totale} from '../../js/nucleo/tempi.mjs';
import {analizza} from '../../js/nucleo/equilibrio.mjs';
import {BLOCCHI, blocco, sequenzaDa} from '../../js/contenuti/blocchi.mjs';

globalThis.location = {href: 'https://esempio.it/#home'};

test('i file e i collegamenti della versione 1 si aprono sempre', async () => {
  const file = pulita(JSON.parse(leggi('tests/campioni/sequenza-v1.json')));
  const collegamento = await daLink(leggi('tests/campioni/collegamento-v1.txt').trim());
  assert.equal(file.titolo, 'Pratica breve');
  assert.equal(quante(file), 30);
  assert.equal(durata(totale(file)), '20 min');
  assert.deepEqual(collegamento, file);
  assert.equal(file.v, VERSIONE);
});

test('una sequenza pulita non cambia se la si pulisce ancora', () => {
  for (const b of BLOCCHI) {
    const q = sequenzaDa(b);
    assert.deepEqual(pulita(structuredClone(q)), q, b.id);
  }
});

test('ciò che viene da fuori è ridotto alla forma prevista', () => {
  const q = pulita({
    titolo: '<img src=x onerror=alert(1)>',
    ritmo: 'molto',
    sezioni: [
      {
        t: 'a\u202eb\u0000c',
        n: 1e9,
        a: [
          {k: 'padmasana', r: -5, u: 'r', n: 'x'.repeat(5000), altro: 1},
          {k: '__proto__'},
          {k: 'inesistente'},
          null,
          {k: 'tadasana', u: 'v', f: 'boh', r: 99},
        ],
      },
      null,
    ],
  });
  assert.equal(q.titolo, '<img src=x onerror=alert(1)>'); // it is text, and stays text
  assert.equal(q.ritmo, 5);
  assert.equal(q.sezioni[0].t, 'abc');
  assert.equal(q.sezioni[0].n, LIMITI.ripetizioni);
  assert.deepEqual(q.sezioni[0].a[0], {k: 'padmasana', u: 'r', r: 1, f: '', l: 'n', n: 'x'.repeat(LIMITI.notaAsana)});
  assert.deepEqual(q.sezioni[0].a[1], {k: 'tadasana', u: 'v', r: 1, f: 'i', l: 'n', n: ''});
  assert.equal(q.sezioni[0].a.length, 2);
  for (const x of [null, 3, 'ciao', {}, {sezioni: 'no'}]) assert.equal(pulita(x), null);
  const lunga = {sezioni: Array.from({length: 60}, () => ({a: Array(50).fill({k: 'tadasana'})}))};
  assert.equal(quante(pulita(lunga)), LIMITI.asana);
});

test('un collegamento porta la sequenza e rifiuta ciò che non lo è', async () => {
  const q = sequenzaDa(blocco('serie-1'));
  const indirizzo = await inLink(q);
  assert.deepEqual(await daLink(indirizzo.split('#sequenza=')[1]), q);
  for (const x of ['', 'abc', '%%%', 'A'.repeat(70_000)]) assert.equal(await daLink(x), null);
  const bomba = await inLink({...vuota(), nota: 'a'.repeat(3_000_000)});
  assert.equal(await daLink(bomba.split('#sequenza=')[1]), null);
});

test('tempi', () => {
  const a = {...voce('trikonasana'), r: 5};
  assert.equal(a.l, '2');
  assert.equal(secondi(a, 5), 50);
  assert.equal(secondi({...a, u: 'm', r: 2, l: 'n'}, 5), 120);
  assert.equal(secondi({...a, u: 'v', l: 'n'}, 5), 2.5);
  assert.equal(dettaglio(a), '5 respiri · due lati');
  assert.deepEqual([0, 40, 90, 3600, 5400].map(durata), ['0 min', '40 s', '2 min', '1 h', '1 h 30 min']);
  const q = comeSequenza([{t: '', n: 2, x: '', a: [a]}]);
  assert.deepEqual(
    passi(q).map(p => p.l + p.g),
    ['d1', 's1', 'd2', 's2'],
  );
  assert.equal(
    passi(q).reduce((s, p) => s + p.sec, 0),
    totale(q),
  );
});

test('nomi dei file', () => {
  assert.equal(nomeFile('Sūrya Namaskāra, giro 1'), 'Surya_Namaskara_giro_1');
  assert.equal(nomeFile('…'), 'sequenza');
});

test('osservazioni sull’equilibrio', () => {
  const q = comeSequenza([
    {t: 'x', n: 1, x: '', a: [{...voce('trikonasana'), l: 'd'}, voce('sirsasana'), {...voce('padmasana'), r: 200}]},
  ]);
  const testi = analizza(q).avvisi.map(a => a.t);
  assert.ok(testi.some(t => t.startsWith('Prima di Sālamba Śīrṣāsana')));
  assert.ok(testi.includes('Utthita Trikoṇāsana compare più volte a destra.'));
  assert.ok(testi.includes('La sequenza termina senza un riposo in Śavāsana.'));
  assert.deepEqual(analizza(vuota()).avvisi, []);
  for (const b of BLOCCHI) {
    const q = sequenzaDa(b);
    for (const a of analizza(q).avvisi) assert.ok(a.i <= q.sezioni[a.s].a.length, b.id);
  }
});

test('le percentuali prendono l’articolo italiano', () => {
  const casi = [
    ['il', 45, 0, 'il 45'],
    ['al', 80, 0, 'all’80'],
    ['il', 8, 0, 'l’8'],
    ['del', 11, 0, 'dell’11'],
    ['al', 1.5, 1, 'all’1,5'],
    ['del', 0.25, 2, 'dello 0,25'],
    ['il', 18, 0, 'il 18'],
    ['al', 100, 0, 'al 100'],
  ];
  for (const [articolo, x, d, atteso] of casi) assert.equal(conArticolo(articolo, x, d), atteso);
});
