// I numeri primi non finiscono.
import {h} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Si dice primo un numero divisibile soltanto per 1 e per sé stesso. I primi sono 2, 3, 5, 7, 11, 13, e la loro frequenza decresce progressivamente: fra 1 e 100 se ne contano 25, fra 1001 e 1100 sedici. È dunque ragionevole domandarsi se da un certo punto in poi si esauriscano. Il calcolo diretto non può fornire una risposta, in quanto ogni ricerca si arresta a un numero finito. La soluzione fu data da Euclide intorno al 300 a.C., nella proposizione 20 del nono libro degli Elementi.',
  'La dimostrazione è un esempio di teorema fondato su lemmi, ossia su risultati stabiliti in precedenza in vista del loro impiego successivo.',
  {titolo: 'Primo lemma: ogni numero ha un divisore primo'},
  'Sia n un intero maggiore di 1, e si considerino i suoi divisori maggiori di 1. L’insieme non è vuoto, poiché contiene n stesso, e possiede quindi un elemento minimo p. Se p non fosse primo, ammetterebbe un divisore d maggiore di 1 e minore di p. Ma d dividerebbe anche n, e sarebbe un divisore di n inferiore al minimo, il che è assurdo. Ne consegue che p è primo.',
  {titolo: 'Secondo lemma: due numeri consecutivi non hanno divisori comuni'},
  'Un numero che divide sia a sia a + 1 divide anche la loro differenza, che è 1. L’unico divisore positivo di 1 è 1 stesso.',
  {titolo: 'Il teorema'},
  'Sia dato un elenco finito qualsiasi di numeri primi. Si calcoli il prodotto a di tutti i numeri dell’elenco e vi si aggiunga 1. Per il primo lemma, a + 1 ammette un divisore primo p.',
  {
    conclusione:
      'Si supponga che p appartenga all’elenco. Dividerebbe allora a, che è il prodotto di tutti i suoi elementi, e dividerebbe al tempo stesso a + 1, in contraddizione con il secondo lemma. Il numero primo p è dunque estraneo all’elenco, e ogni elenco finito, per quanto esteso, risulta incompleto.',
  },
  {esperimento: true},
  {titolo: 'Un equivoco frequente'},
  'Si legge talvolta che il prodotto aumentato di 1 sia sempre primo. L’affermazione è vera per i primi elenchi: 2 · 3 + 1 = 7, 2 · 3 · 5 + 1 = 31, poi 211 e 2311. Con i primi sei si ottiene invece 30.031, che è uguale a 59 · 509. La dimostrazione conserva la propria validità, poiché richiede soltanto che i divisori primi del nuovo numero siano assenti dall’elenco, come accade per 59 e 509.',
  {titolo: 'Intervalli privi di numeri primi'},
  'L’infinità dei primi è compatibile con l’esistenza di intervalli di lunghezza arbitraria che ne sono privi. Per ottenerne uno di almeno mille numeri si calcoli il prodotto P di tutti gli interi da 1 a 1001. Allora P + 2 è divisibile per 2, P + 3 per 3, e così via fino a P + 1001, divisibile per 1001: si tratta di mille numeri consecutivi, nessuno dei quali è primo. Sulla distribuzione dei primi rimangono aperte questioni antiche; non si sa, per esempio, se le coppie come 11 e 13 oppure 17 e 19 siano infinite.',
]);

export const nesso = traduci([
  'Anche una serie può comprendere una posizione di arrivo e un numero ridotto di altre che la rendono accessibile. Nella serie intermedia l’arrivo è Kapotāsana e i lemmi sono tre. La loro conoscenza indica quali posizioni conservare quando il tempo è limitato, così come il ricordo dei lemmi di Euclide permette di ricostruire il teorema.',
]);

export const fonti = traduci([
  [
    'Euclide, Elementi, libro IX, proposizione 20, edizione di D. E. Joyce',
    'https://mathcs.clarku.edu/~djoyce/elements/bookIX/propIX20.html',
  ],
  ['R. Meštrović, Euclid’s theorem on the infinitude of primes, rassegna storica', 'https://arxiv.org/pdf/1202.3670'],
]);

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
  const chips = h('div', {class: 'chips', role: 'group', 'aria-label': tr`Elenco di numeri primi`});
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
      f.length > 1 ? `${inCifre(a + 1)} = ${f.map(x => inCifre(x)).join(' · ')}` : tr`${inCifre(a + 1)} è primo`;
    nota.textContent = tr`Nell’elenco ${v.length === 1 ? tr`manca` : tr`mancavano`} ${f.length > 1 ? tr`i primi` : tr`il primo`} ${[...new Set(f)].map(x => inCifre(x)).join(', ')}. La divisione di ${inCifre(a + 1)} per un numero dell’elenco dà sempre resto 1.`;
  };
  mostra();
  return pannello(h('div', {class: 'sums-box'}, conto, esito), [h('span', {class: 'lab'}, tr`Elenco`), chips], nota);
}
