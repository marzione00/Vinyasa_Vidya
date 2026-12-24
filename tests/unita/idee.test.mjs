// The calculations of the experiments give the known results.
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {seme} from './preparazione.mjs';
import {SCHEDE} from '../../js/nucleo/repertorio.mjs';
import {blocco} from '../../js/contenuti/blocchi.mjs';
import * as L from '../../js/letture/calcolo.mjs';

const fisica = nome => import(`../../js/idee/fisica/${nome}.mjs`);
const chimica = nome => import(`../../js/idee/chimica/${nome}.mjs`);
const matematica = nome => import(`../../js/idee/matematica/${nome}.mjs`);
const informatica = nome => import(`../../js/idee/informatica/${nome}.mjs`);
const vicino = (a, b, errore = 1e-9) => assert.ok(Math.abs(a - b) < errore, `${a} non è ${b}`);
const interi = n => Array.from({length: n}, (_, i) => i);

test('asta: il tempo di caduta cresce con la radice della lunghezza', async () => {
  const {tempoCaduta} = await fisica('asta');
  vicino(tempoCaduta(2.8) / tempoCaduta(0.7), 2);
});
test('appoggio: angolo critico', async () => {
  const {critico} = await fisica('appoggio');
  vicino(critico(10, 109.2), 2.6, 0.05);
  vicino(critico(2, 1), 45);
});
test('uranio: ogni ordine dei passi porta al piombo 206', async () => {
  const {URANIO, nuclei} = await fisica('uranio');
  assert.deepEqual(nuclei(URANIO).at(-1), [82, 206]);
  assert.deepEqual(nuclei('bbbbbbaaaaaaaa').at(-1), [82, 206]);
});
test('ricottura: raffreddare lentamente trova più spesso la valle profonda', async () => {
  const {corsa} = await fisica('ricottura');
  const caso = seme(11);
  const conta = freddo => interi(400).filter(() => corsa(6000, freddo, caso)).length;
  assert.ok(conta(false) > conta(true) + 100);
});
test('cammino: nel punto più rapido vale la legge di Snell', async () => {
  const {rapido, viaggio} = await fisica('cammino');
  const x = rapido(1.33);
  const [i, r] = viaggio.seni(x);
  vicino(i / r, 1.33, 1e-6);
  for (const d of [-0.5, 0.5]) assert.ok(viaggio.tempo(x, 1.33) < viaggio.tempo(x + d, 1.33));
});
test('noether: ciascun mondo conserva ciò che la sua simmetria impone', async () => {
  const {ampiezza, moto} = await fisica('noether');
  const varia = mondo => {
    const o = moto(mondo);
    return [0, 1, 2, 3].map(j => ampiezza(o, j) > 1e-3 * Math.max(1, Math.abs(o[0].g[j])));
  };
  assert.deepEqual(varia('vuoto'), [false, false, false, false]);
  assert.deepEqual(varia('peso'), [false, true, true, false]);
  assert.deepEqual(varia('centro'), [true, true, false, false]);
  assert.deepEqual(varia('battito'), [true, true, false, true]);
});
test('luce: fattore di dilatazione', async () => {
  const {fattore} = await fisica('luce');
  vicino(fattore(0.8), 5 / 3);
});
test('acca: H scende all’equilibrio, e gli urti ripetuti al contrario riportano all’inizio', async () => {
  const {Hmin, gas} = await fisica('acca');
  const g = gas(500, 4, seme(7));
  g.urta(8000);
  vicino(g.H(), Hmin(4), 0.06);
  assert.equal(
    g.e.reduce((s, x) => s + x, 0),
    2000,
  );
  g.inverti();
  g.urta(8000);
  vicino(g.H(), 0);
  assert.ok(g.e.every(v => v === 4));
});
test('ergodico: media nel tempo e area coincidono soltanto se lo spazio è indivisibile', async () => {
  const {frazione} = await fisica('ergodico');
  vicino(frazione('deriva', [0.1, 0.2], 200_000), Math.PI * 0.09, 0.004);
  vicino(frazione('gatto', [0.1234, 0.4321], 200_000), Math.PI * 0.09, 0.004);
  assert.notEqual(frazione('razionale', [0.1, 0.1], 1000), frazione('razionale', [0.02, 0.02], 1000));
});
test('diavolo: il lavoro di un bit a 300 kelvin', async () => {
  const {bitLavoro} = await fisica('diavolo');
  assert.equal(bitLavoro(300).toExponential(2), '2.87e-21');
});
test('bell: nessun accordo vince più di tre volte su quattro, i fotoni sì', async () => {
  const {accordo, fotoni, partite, vince} = await fisica('bell');
  const domande = [
    [0, 0],
    [0, 1],
    [1, 0],
    [1, 1],
  ];
  const vittorie = interi(16)
    .map(n => [0, 1, 2, 3].map(j => (n >> j) & 1))
    .map(r => domande.filter(([x, y]) => vince(x, y, ...accordo(r)(x, y))).length);
  assert.equal(Math.max(...vittorie), 3);
  vicino(partite(200_000, fotoni, seme(3)), Math.cos(Math.PI / 8) ** 2, 0.005);
});

test('catena: massimo della sostanza di passaggio', async () => {
  const {massimo} = await chimica('catena');
  vicino(massimo(1, 10)[1], 0.0774, 1e-4);
  vicino(massimo(1, 1)[1], Math.exp(-1));
});
test('codoni: traduzione', async () => {
  const {amminoacidi} = await chimica('codoni');
  assert.equal(amminoacidi('AUGGCUAUCGUUAAAGGUCUGUAA').join(''), 'MAIVKGL*');
});
test('piega: la tabella e la lettura trovano le stesse coppie', async () => {
  const {tabella} = await chimica('piega');
  const k = L.una({sezioni: blocco('surya-a').sezioni}).map(e => e.a.k);
  assert.equal(tabella(11, (i, j) => k[i] === k[j]).coppie.length, L.piega(k).length);
  assert.equal(tabella(5, (i, j) => i === 0 && j === 4).forme, 2);
});

test('primi: il prodotto dei primi sei, più uno', async () => {
  const {scomponi} = await matematica('primi');
  assert.deepEqual(scomponi(30031), [59, 509]);
});
test('triangolo: gli angoli nelle tre geometrie', async () => {
  const {angoloEquilatero} = await matematica('triangolo');
  vicino((angoloEquilatero(Math.PI / 2, 'sfera') * 540) / Math.PI, 270, 1e-6);
  assert.ok(angoloEquilatero(2, 'disco') < Math.PI / 3);
});
test('godel: ogni formula ha un numero, da cui si ritrova', async () => {
  const {leggiFormula, numeroFormula} = await matematica('godel');
  assert.equal(numeroFormula([...'0=0']), 2430n);
  assert.equal(leggiFormula(numeroFormula([...'¬D(d(x))'])).join(''), '¬D(d(x))');
  assert.equal(leggiFormula(10n), null);
});
test('mappa: il punto fisso resta fermo', async () => {
  const {fisso} = await matematica('mappa');
  const [x, y] = fisso(0.5, 0.7, 9, 4);
  const c = 0.5 * Math.cos(0.7);
  const s = 0.5 * Math.sin(0.7);
  vicino(c * x - s * y + 9, x);
  vicino(s * x + c * y + 4, y);
});
test('thue: i turni pareggiano posti e quadrati dei posti', async () => {
  const {potenze, turni} = await matematica('thue');
  const t = turni(8, 'thue');
  assert.deepEqual(potenze(t, 1), [14, 14]);
  assert.deepEqual(potenze(t, 2), [70, 70]);
  assert.deepEqual(potenze(turni(8, 'alterna'), 1), [12, 16]);
});
test('metri: i ritmi di dieci unità sono 89', async () => {
  const {metri} = await matematica('metri');
  assert.equal(metri(10).length, 89);
});
test('euclide', async () => {
  const {euclide} = await matematica('euclide');
  assert.equal(euclide(30, 12).mcd, 6);
});

test('palindromo: un contatore con quattro stati si confonde a cinque passi', async () => {
  const {contatore} = await informatica('palindromo');
  assert.deepEqual([contatore(4, 5, 3), contatore(4, 3, 3), contatore(4, 5, 5)], [true, true, false]);
});
test('fermata: la grandine partita da 27', async () => {
  const {grandine} = await informatica('fermata');
  assert.equal(grandine(27).length - 1, 111);
  assert.equal(Math.max(...grandine(27)), 9232);
});
test('omega: limiti e prime cifre del linguaggio giocattolo', async () => {
  const {cifreBinarie, destino, stima} = await informatica('omega');
  assert.deepEqual(stima(0), [0.5, 1]);
  const [basso, alto] = stima(1000);
  vicino(basso, 0.8476, 1e-4);
  vicino(alto, 0.9408, 1e-4);
  assert.equal(cifreBinarie(basso, 3), '110');
  assert.equal(cifreBinarie(basso + 1 / 32, 3), '111');
  assert.deepEqual([destino(7)[0], destino(13)[0]], ['corso', 'ciclo']);
  assert.deepEqual(destino(15), ['fermo', 14]);
});
test('kolmogorov: i programmi scrivono le cifre promesse', async () => {
  const {FILE} = await informatica('kolmogorov');
  const cifre = k => FILE[k][1]();
  for (const k of ['periodo', 'interi', 'pi']) assert.equal(cifre(k).length, 1000);
  assert.ok(cifre('pi').startsWith('314159265358979') && cifre('pi').endsWith('4201989'.slice(0, 6)));
  assert.ok(String(FILE.pi[1]).length < 416, 'il programma è più corto dell’elenco');
});
test('ordine: le preparazioni vengono prima, e un cerchio si riconosce', async () => {
  const {antenati, kahn} = await informatica('ordine');
  const k = kahn(antenati('kapotasana'));
  assert.equal(k.resto.length, 0);
  assert.ok(k.ordine.every((x, i) => (SCHEDE[x].p ?? []).every(q => k.ordine.indexOf(q) < i)));
  assert.ok(kahn(antenati('padmasana')).resto.length > 0);
});
test('eulero: il giro percorre una volta ogni passaggio', async () => {
  const {giro} = await informatica('eulero');
  const g = giro(4);
  assert.equal(new Set(g.slice(1).map((b, i) => g[i] * 4 + b)).size, 12);
  assert.equal(g.length, 13);
  assert.equal(g[0], g.at(-1));
});
test('commesso: il metodo esatto non è mai peggiore dello scambio', async () => {
  const {dueOpt, heldKarp, lungo, piano} = await informatica('commesso');
  const {k, D} = piano('schiena');
  const base = interi(k.length);
  assert.ok(lungo(D, heldKarp(D)) <= lungo(D, dueOpt(D, base)) + 1e-9);
  assert.ok(lungo(D, dueOpt(D, base)) < lungo(D, base));
});
test('nofree: in media su tutte le regole ogni metodo vale una moneta', async () => {
  const {METODI, REGOLE8, ordinate, precisione} = await informatica('nofree');
  for (const visti of [[1, 4, 6], [0], [2, 3, 7], interi(7)]) {
    for (const m of Object.keys(METODI)) assert.equal(precisione(m, visti, REGOLE8), 0.5);
  }
  const regolari = REGOLE8.filter(ordinate);
  assert.equal(regolari.length, 16);
  assert.equal(precisione('vicino', [1, 4, 6], regolari), 0.875);
});
