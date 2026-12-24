// I numeri primi non finiscono.
import {h} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {pannello} from '../strumenti.mjs';

export const testo = [
  'Un numero primo si divide soltanto per 1 e per sé stesso. I primi sono 2, 3, 5, 7, 11, 13, e proseguendo si diradano: fra 1 e 100 ce ne sono 25, fra 1001 e 1100 sedici. È ragionevole domandarsi se a un certo punto si esauriscano. Con il calcolo non si arriva a una risposta, perché qualunque ricerca si ferma a un numero finito. Euclide rispose intorno al 300 a.C., nella proposizione 20 del nono libro degli Elementi.',
  'La sua dimostrazione è un esempio di teorema con lemmi. Un lemma è un risultato che si stabilisce prima, per averlo pronto quando servirà.',
  {titolo: 'Primo lemma: ogni numero ha un divisore primo'},
  'Si prenda un intero n maggiore di 1 e si considerino i suoi divisori maggiori di 1. Ce n’è almeno uno, n medesimo, e fra essi uno è il più piccolo. Lo si chiami p. Se p non fosse primo avrebbe un divisore d più piccolo di lui e maggiore di 1. Ma d dividerebbe anche n, e sarebbe un divisore di n più piccolo del più piccolo. È assurdo, e p è primo.',
  {titolo: 'Secondo lemma: due numeri consecutivi non hanno divisori comuni'},
  'Se un numero divide sia a sia a + 1, divide anche la loro differenza, che è 1. L’unico divisore di 1 è 1.',
  {titolo: 'Il teorema'},
  'Qualcuno presenti un elenco finito di numeri primi. Si calcoli il prodotto a di tutti i numeri dell’elenco e gli si aggiunga 1. Il primo lemma assicura che a + 1 ha un divisore primo p.',
  {
    conclusione:
      'Il numero p può stare nell’elenco? Se vi stesse dividerebbe a, che è il prodotto di tutto l’elenco, e dividerebbe insieme a + 1, contro il secondo lemma. Dunque p è un numero primo che mancava. Qualunque elenco finito, per quanto lungo, è incompleto.',
  },
  {esperimento: true},
  {titolo: 'Un equivoco frequente'},
  'Si legge talvolta che il prodotto aumentato di 1 sia sempre primo. Lo è per i primi elenchi: 2 · 3 + 1 = 7, 2 · 3 · 5 + 1 = 31, poi 211 e 2311. Con i primi sei si ottiene 30.031, che è 59 · 509. La dimostrazione resta valida, perché chiede soltanto che i divisori primi del nuovo numero siano assenti dall’elenco, e 59 e 509 lo sono.',
  {titolo: 'Deserti lunghi quanto si vuole'},
  'I primi sono infiniti e tuttavia lasciano intervalli vuoti di ogni lunghezza. Per averne uno di almeno mille numeri si calcoli il prodotto P di tutti gli interi da 1 a 1001. Allora P + 2 è divisibile per 2, P + 3 per 3, e così via fino a P + 1001, che è divisibile per 1001. Sono mille numeri consecutivi senza un solo primo. Subito dopo la serie riprende, e su come i primi si distribuiscano restano aperte domande antiche. Nessuno sa, per esempio, se le coppie come 11 e 13 o 17 e 19 siano infinite.',
];

export const nesso = [
  'Anche una serie può avere una posizione d’arrivo e poche altre che la rendono accessibile. Nella serie intermedia l’arrivo è Kapotāsana e i lemmi sono tre. Chi li conosce sa quali posizioni conservare quando il tempo è poco, come chi ricorda i lemmi di Euclide ricostruisce il teorema da solo.',
];

export const fonti = [
  [
    'Euclide, Elementi, libro IX, proposizione 20, edizione di D. E. Joyce',
    'https://mathcs.clarku.edu/~djoyce/elements/bookIX/propIX20.html',
  ],
  ['R. Meštrović, Euclid’s theorem on the infinitude of primes, rassegna storica', 'https://arxiv.org/pdf/1202.3670'],
];

/* ---------- a list of primes is never complete ---------- */
export const scomponi = n => {
  const f = [];
  for (let d = 2; d * d <= n; d++) {
    while (n % d === 0) {
      f.push(d);
      n /= d;
    }
  }
  if (n > 1) f.push(n);
  return f;
};
export function esperimento() {
  const TUTTI = [2, 3, 5, 7, 11, 13, 17];
  const scelti = new Set([2, 3, 5, 7, 11, 13]);
  const chips = h('div', {class: 'chips', role: 'group', 'aria-label': 'Elenco di numeri primi'});
  const conto = h('p', {class: 'sum'});
  const esito = h('p', {class: 'sum'});
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const mostra = () => {
    const v = TUTTI.filter(p => scelti.has(p));
    const a = v.reduce((x, y) => x * y, 1);
    const f = scomponi(a + 1);
    chips.replaceChildren(
      ...TUTTI.map(p =>
        h(
          'button',
          {
            type: 'button',
            'aria-pressed': scelti.has(p),
            onclick: () => {
              if (!scelti.has(p)) scelti.add(p);
              else if (scelti.size > 1) scelti.delete(p);
              mostra();
            },
          },
          String(p),
        ),
      ),
    );
    conto.textContent = `${v.join(' · ')} + 1 = ${inCifre(a + 1)}`;
    esito.textContent =
      f.length > 1 ? `${inCifre(a + 1)} = ${f.map(x => inCifre(x)).join(' · ')}` : `${inCifre(a + 1)} è primo`;
    nota.textContent = `Nell’elenco ${v.length === 1 ? 'manca' : 'mancavano'} ${f.length > 1 ? 'i primi' : 'il primo'} ${[...new Set(f)].map(x => inCifre(x)).join(', ')}. Dividendo ${inCifre(a + 1)} per un numero dell’elenco il resto è sempre 1.`;
  };
  mostra();
  return pannello(h('div', {class: 'sums-box'}, conto, esito), [h('span', {class: 'lab'}, 'Elenco'), chips], nota);
}
