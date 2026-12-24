// Le brevi e le lunghe di Hemacandra.
import {h, el} from '../../interfaccia/dom.mjs';
import {cursore, scritta, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'La metrica sanscrita distingue le sillabe brevi dalle lunghe e attribuisce a queste ultime una durata doppia. In molti metri è fissata la durata complessiva del verso, mentre il numero e l’ordine delle sillabe rimangono liberi. Agli autori dei trattati si poneva quindi un problema di conteggio: determinare quanti versi diversi abbiano una durata assegnata.',
  'La regola compare in Virahāṅka, fra il 600 e l’800, quindi in Gopāla, prima del 1135, e in Hemacandra, intorno al 1150. In Europa gli stessi numeri furono introdotti nel 1202 dal Liber abaci di Leonardo Pisano, detto Fibonacci, in relazione alla crescita di una famiglia di conigli.',
  {esperimento: true},
  {titolo: 'La regola'},
  'Si indichi con M(n) il numero dei versi di durata n. Per la durata 1 esiste il solo verso formato da una breve; per la durata 2 si hanno due brevi oppure una lunga, e M(2) = 2. Per durate maggiori si consideri l’ultima sillaba.',
  'Se l’ultima sillaba è breve, sopprimendola si ottiene un verso di durata n − 1, e ogni verso di tale durata si ottiene in questo modo una sola volta. Se è lunga, si ottiene un verso qualsiasi di durata n − 2. Ogni verso rientra in uno e uno solo dei due casi.',
  {formula: 'M(n) = M(n − 1) + M(n − 2)'},
  {
    conclusione:
      'Ogni numero è la somma dei due precedenti: 1, 2, 3, 5, 8, 13, 21, 34, 55, 89. I versi di durata dieci sono 89, risultato ottenuto con otto sole addizioni.',
  },
  {titolo: 'Un secondo conteggio'},
  'Contare i medesimi oggetti in modo diverso consente spesso di individuare una nuova proprietà. Si considerino i versi di durata n + 2, escludendo quello composto di sole brevi. Ciascuno dei rimanenti contiene almeno una lunga, e la classificazione può essere condotta secondo la posizione dell’ultima. Dopo di essa si trovano soltanto brevi, prima un verso qualsiasi, la cui durata può essere n, n − 1, n − 2 e così via fino a zero.',
  {
    conclusione:
      'Sommando tutti i casi si ottiene 1 + M(1) + M(2) + … + M(n) = M(n + 2) − 1, dove il primo 1 corrisponde al verso vuoto. La somma dei termini fino a un indice determinato si ricava dunque, a meno di un’unità, dal termine situato due posizioni più avanti. Per n = 5 si ha 1 + 1 + 2 + 3 + 5 + 8 = 20, e M(7) vale 21.',
  },
  {titolo: 'La crescita'},
  'I rapporti fra termini consecutivi sono 1,5, poi 1,667, 1,6, 1,625, e convergono a 1,618. Il valore si deduce dalla regola: se il rapporto tende a un numero r, dividendo per M(n − 1) si ottiene r = 1 + 1/r, la cui unica soluzione positiva è (1 + √5)/2, la sezione aurea. Ogni unità di durata aggiuntiva moltiplica pertanto le possibilità per 1,618.',
]);

export const nesso = traduci([
  'La composizione di una sequenza pone un problema analogo, con movimenti di mezzo respiro e tenute di un respiro intero. Cinque respiri, pari a dieci mezzi respiri, possono essere suddivisi in 89 modi.',
  'Il numero esprime l’ampiezza delle scelte possibili già in mezzo minuto di pratica. Quale di esse sia opportuna è questione che compete all’insegnamento.',
]);

export const fonti = traduci([
  [
    'P. Singh, The So-called Fibonacci Numbers in Ancient and Medieval India, Historia Mathematica, 1985',
    'https://doi.org/10.1016/0315-0860(85)90021-7',
  ],
  [
    'R. W. Hall, Math for Poets and Drummers',
    'https://sanskrit.uohyd.ac.in/Algorithms_in_Ancient_India/Material/mathforpoets.pdf',
  ],
]);

/* ---------- short and long ---------- */
export const metri = n =>
  n === 0 ? [[]] : n < 0 ? [] : [...metri(n - 1).map(v => [...v, 1]), ...metri(n - 2).map(v => [...v, 2])];
export function esperimento() {
  const svg = el('svg', {
    class: 'few',
    role: 'img',
    'aria-label': tr`Tutte le sequenze di brevi e lunghe della durata scelta`,
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const mostra = n => {
    const v = metri(n);
    const a = metri(n - 1).length;
    const b = v.length - a;
    const ra = Math.ceil(a / 2);
    const rb = Math.ceil(b / 2);
    const U = Math.min(9, 58 / n);
    const R = Math.max(3.6, Math.min(7, 90 / Math.max(ra, rb)));
    const alto = Math.max(44, 16 + Math.max(ra, rb) * R);
    const pezzi = [
      scritta(4, 8, tr`ultima breve: ${a}`, {'text-anchor': 'start'}),
      scritta(134, 8, tr`ultima lunga: ${b}`, {'text-anchor': 'start'}),
    ];
    v.forEach((riga, i) => {
      const sin = i < a;
      const j = sin ? i : i - a;
      const per = sin ? ra : rb;
      const y = 13 + (j % per) * R;
      let x = (sin ? 4 : 134) + Math.floor(j / per) * 62;
      riga.forEach((d, q) => {
        pezzi.push(
          el('rect', {
            x,
            y,
            width: d * U - 0.7,
            height: R - 1.1,
            fill: d === 1 ? 'var(--campo)' : 'var(--gold)',
            'fill-opacity': q === riga.length - 1 ? 1 : 0.5,
          }),
        );
        x += d * U;
      });
    });
    svg.setAttribute('viewBox', `0 0 260 ${alto.toFixed(0)}`);
    svg.replaceChildren(...pezzi);
    nota.textContent =
      n === 1
        ? tr`Durata 1: un solo modo, una breve.`
        : n === 2
          ? tr`Durata 2: 2 modi, due brevi oppure una lunga.`
          : tr`Durata ${n}: ${v.length} modi. In ${a} l’ultima sillaba è breve, quanti sono i modi di durata ${n - 1}; in ${b} è lunga, quanti sono quelli di durata ${n - 2}.`;
  };
  const N = cursore(tr`Durata`, {min: 1, max: 10, v: 6, mostra: String, cambia: x => mostra(x)});
  mostra(6);
  return pannello(
    svg,
    [N.host],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        tr`Ogni riga rappresenta una sequenza. Le brevi hanno il colore della materia, le lunghe sono in oro; l’ultimo elemento è evidenziato.`,
      ),
    ],
  );
}
