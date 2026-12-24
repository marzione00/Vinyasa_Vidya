// Una traiettoria vale per tutte.
import {h, el, quieto} from '../../interfaccia/dom.mjs';
import {inCifre, conArticolo} from '../../nucleo/testo.mjs';
import {tasto, scritta, anima, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Un termometro collocato in una stanza è soggetto, per la durata della misura, agli urti di miliardi di molecole, e ne registra la media temporale. La meccanica statistica calcola una grandezza diversa, la media sull’insieme di tutti gli stati che l’aria della stanza potrebbe assumere. Maxwell e Boltzmann supposero che i due valori coincidessero; fra il 1931 e il 1932 George Birkhoff e John von Neumann dimostrarono, in due forme distinte, a quali condizioni l’ipotesi è valida.',
  {titolo: 'Le definizioni e le ipotesi'},
  'Lo stato del sistema sia rappresentato da un punto in uno spazio, e l’evoluzione temporale da una trasformazione che a ogni passo sposta il punto. Sia A una regione dello spazio, per esempio quella degli stati nei quali uno strumento segna più di venti gradi. La media temporale è la frazione dei passi che il punto trascorre in A; la media spaziale è il volume di A, che si indica con |A|, posto uguale a 1 il volume totale.',
  'Le condizioni sono due. La prima richiede che la trasformazione conservi i volumi: un insieme di punti può deformarsi, ma occupa sempre lo stesso volume. Per i sistemi meccanici la proprietà è garantita da un teorema di Joseph Liouville. La seconda richiede che lo spazio sia indecomponibile. Se fosse divisibile in due parti dalle quali i punti non escono mai, una traiettoria iniziata nella prima non conterrebbe alcuna informazione sulla seconda, e la relativa media temporale sarebbe parziale. Una trasformazione che non ammette suddivisioni di questo genere si dice ergodica.',
  {esperimento: true},
  {titolo: 'La costanza della media quasi ovunque'},
  'Fissato un punto iniziale x, si consideri la frazione di tempo trascorsa in A al crescere del numero dei passi. In linea di principio essa potrebbe oscillare indefinitamente; si indichi allora con m(x) il valore più alto al quale ritorna ad avvicinarsi infinite volte. Poiché l’aggiunta o la soppressione di un passo iniziale è irrilevante su un numero di passi molto grande, m assume lo stesso valore in un punto e nel successivo.',
  'I punti nei quali m supera un determinato valore formano di conseguenza una parte dello spazio che la trasformazione non abbandona. Per l’ipotesi di indecomponibilità, tale parte ha volume totale oppure nullo. Poiché ciò si verifica per qualunque valore prescelto, m è un unico numero, comune a tutti i punti a eccezione di un insieme di volume nullo.',
  {titolo: 'La dimostrazione'},
  'Si intende dimostrare che m non supera |A|. Sia ε una tolleranza piccola a piacere. Per definizione di m, a partire da qualunque x la frazione di tempo trascorsa in A raggiunge, dopo un numero opportuno di passi, almeno il valore m − ε. Sia n(x) tale numero, e si supponga provvisoriamente che non superi mai un certo M.',
  'Si consideri una traiettoria di N passi, con N molto grande, e la si suddivida in blocchi. Il primo ha inizio in x e dura n(x) passi; il secondo ha inizio nel punto così raggiunto e dura il numero di passi che gli corrisponde, e così di seguito. In ogni blocco la frazione dei passi in A è almeno m − ε. Al termine rimane un blocco incompleto, di lunghezza inferiore a M. I passi trascorsi in A sono pertanto almeno (m − ε)(N − M).',
  'Si calcoli ora la media di questo numero su tutti i punti iniziali. A ogni passo l’insieme dei punti che si trovano in A ha volume |A|, poiché la trasformazione conserva i volumi, e su N passi la media è esattamente N · |A|. Ne segue',
  {formula: 'N · |A|  ≥  (m − ε)(N − M)'},
  'Dividendo per N e facendo crescere N, il rapporto M/N tende a zero e si ottiene |A| ≥ m − ε. Essendo ε arbitrario, m non supera |A|.',
  'Resta da rimuovere l’ipotesi su M. Scelto M sufficientemente grande, i punti che richiedono più di M passi occupano un volume inferiore a ε. Li si consideri come appartenenti ad A, assegnando a ciascuno un blocco di un solo passo: il volume di A aumenta così di una quantità minore di ε, e la conclusione rimane invariata.',
  {
    conclusione:
      'Lo stesso ragionamento, applicato al complementare di A, il cui volume è 1 − |A|, mostra che il valore più basso al quale la frazione ritorna ad avvicinarsi infinite volte è almeno |A|. Poiché il più alto non supera |A|, i due valori coincidono: le oscillazioni si estinguono e la frazione di tempo trascorsa in A tende al volume di A.',
  },
  'La dimostrazione originale di Birkhoff era assai più lunga. Quella qui esposta segue un’idea di Teturo Kamae, semplificata da Yitzhak Katznelson e Benjamin Weiss nel 1982.',
  {titolo: 'I limiti del teorema'},
  'Dimostrare l’ergodicità di un sistema concreto è in genere molto difficile, e il risultato è stato ottenuto per pochi modelli, fra i quali alcuni biliardi. Il teorema, inoltre, non fornisce indicazioni sui tempi: perché un gas percorra anche una piccola parte dei propri stati l’età dell’universo è insufficiente. L’affidabilità dei termometri dipende da una ragione ulteriore. Temperatura e pressione assumono quasi lo stesso valore nella quasi totalità degli stati, e il gas vi perviene rapidamente, come mostra il [[acca|teorema H]].',
]);

export const nesso = traduci([
  'L’altezza media del baricentro nella prima serie può essere determinata in due modi: seguendo una persona dall’inizio alla fine, oppure esaminando in un solo istante una sala nella quale ciascuno si trovi in un punto diverso della serie. Se i praticanti sono distribuiti uniformemente lungo la sua durata, i due risultati coincidono.',
  'L’ipotesi essenziale è che tutti eseguano la medesima serie. In una sala nella quale metà dei presenti pratichi la prima e metà l’intermedia lo spazio è decomponibile, e l’osservazione di una sola persona fornisce un’immagine distorta dell’insieme. Lo stesso errore si commette quando dall’esperienza di un singolo praticante si traggono conclusioni valide per chiunque.',
]);

export const fonti = traduci([
  [
    'C. C. Moore, Ergodic theorem, ergodic theory, and statistical mechanics, 2015',
    'https://pmc.ncbi.nlm.nih.gov/articles/PMC4343160',
  ],
  ['Y. Katznelson, B. Weiss, A simple proof of some ergodic theorems, 1982', 'https://doi.org/10.1007/BF02761409'],
  [
    'P. Duarte, Birkhoff and Kingman’s Theorems, Università di Lisbona',
    'https://webpages.ciencias.ulisboa.pt/~pmduarte/teoria_ergodica/Birkhoff-Kingman.pdf',
  ],
]);

/* ---------- time average and space average ---------- */
const GRANDE = 2147483647;
export const REGOLE = {
  deriva: {
    t: tr`Passo irrazionale`,
    f: ([x, y]) => [(x + Math.SQRT2 - 1) % 1, (y + Math.sqrt(3) - 1) % 1],
    dice: tr`Lo spazio è indecomponibile e la traiettoria lo ricopre per intero.`,
  },
  gatto: {
    t: tr`Dilata e ripiega`,
    f: ([x, y]) => {
      const a = Math.round(x * GRANDE);
      const b = Math.round(y * GRANDE);
      return [((2 * a + b) % GRANDE) / GRANDE, ((a + b) % GRANDE) / GRANDE];
    },
    dice: tr`A ogni passo il quadrato viene dilatato e ripiegato. La traiettoria ha un aspetto casuale e ricopre l’intero spazio.`,
  },
  razionale: {
    t: tr`Passo razionale`,
    f: ([x, y]) => [(x + 0.2) % 1, (y + 0.4) % 1],
    dice: tr`La traiettoria si richiude dopo cinque passi. Lo spazio si decompone in infinite parti, e il risultato dipende dal punto iniziale.`,
  },
};
const RAGGIO = 0.3;
const AREA = Math.PI * RAGGIO ** 2;
const dentro = ([x, y]) => (x - 0.5) ** 2 + (y - 0.5) ** 2 < RAGGIO ** 2;
export function frazione(id, da, n) {
  let p = da;
  let k = 0;
  for (let i = 0; i < n; i++) {
    if (dentro(p)) k++;
    p = REGOLE[id].f(p);
  }
  return k / n;
}
export function esperimento() {
  const svg = el('svg', {
    viewBox: '0 0 260 122',
    class: 'few',
    role: 'img',
    'aria-label': tr`I punti toccati da una traiettoria in un quadrato e la frazione di tempo trascorsa nel cerchio`,
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const chi = h('div', {class: 'chips', role: 'group', 'aria-label': tr`Regola`});
  const TOT = 3000;
  const X = x => 6 + x * 110;
  const Y = y => 116 - y * 110;
  let id = 'deriva';
  let p;
  let n;
  let k;
  let dIn;
  let dOut;
  let linea;
  let ferma = null;
  let a;
  let b;
  let l;
  const nuovo = () => {
    ferma?.();
    ferma = null;
    p = [Math.random(), Math.random()];
    n = k = 0;
    dIn = dOut = linea = '';
    a = el('path', {
      fill: 'none',
      stroke: 'var(--campo)',
      'stroke-width': id === 'razionale' ? 5 : 1.5,
      'stroke-linecap': 'round',
    });
    b = el('path', {
      fill: 'none',
      stroke: 'var(--muted)',
      'stroke-width': id === 'razionale' ? 5 : 1.5,
      'stroke-linecap': 'round',
    });
    l = el('path', {fill: 'none', stroke: 'var(--campo)', 'stroke-width': 1.1});
    chi.replaceChildren(
      ...Object.entries(REGOLE).map(([q, r]) =>
        h(
          'button',
          {
            type: 'button',
            'aria-pressed': q === id,
            onclick: () => {
              id = q;
              nuovo();
              corri();
            },
          },
          r.t,
        ),
      ),
    );
    svg.replaceChildren(
      el('rect', {x: 6, y: 6, width: 110, height: 110, fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 0.5}),
      el('circle', {
        cx: X(0.5),
        cy: Y(0.5),
        r: RAGGIO * 110,
        fill: 'var(--gold)',
        'fill-opacity': 0.13,
        stroke: 'var(--gold)',
        'stroke-width': 0.7,
      }),
      scritta(X(0.5), Y(0.5) + 1.5, 'A', {fill: 'var(--gold)', 'font-size': 7}),
      b,
      a,
      el('line', {
        x1: 134,
        x2: 254,
        y1: 116 - AREA * 100,
        y2: 116 - AREA * 100,
        stroke: 'var(--gold)',
        'stroke-width': 0.8,
        'stroke-dasharray': '2 1.5',
      }),
      scritta(254, 124 - AREA * 100, tr`area di A`, {'text-anchor': 'end', fill: 'var(--gold)'}),
      scritta(194, 9, tr`frazione di tempo in A`),
      l,
    );
    nota.textContent = REGOLE[id].dice;
  };
  const avanza = m => {
    for (let i = 0; i < m && n < TOT; i++) {
      const s = `M${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}h0`;
      n++;
      if (dentro(p)) {
        k++;
        dIn += s;
      } else dOut += s;
      if (n < 60 || n % 12 === 0) {
        linea += `${linea ? 'L' : 'M'}${(134 + Math.sqrt(n / TOT) * 120).toFixed(1)} ${(116 - (k / n) * 100).toFixed(1)}`;
      }
      p = REGOLE[id].f(p);
    }
    a.setAttribute('d', dIn);
    b.setAttribute('d', dOut);
    l.setAttribute('d', linea);
    nota.textContent = tr`Dopo ${inCifre(n)} passi il punto ha trascorso in A ${conArticolo('il', (k / n) * 100, 1)} per cento del tempo. L’area di A è ${conArticolo('il', AREA * 100, 1)} per cento. ${REGOLE[id].dice}`;
  };
  const corri = () => {
    ferma?.();
    if (quieto()) return avanza(TOT);
    ferma = anima(svg, () => {
      avanza(n < 40 ? 1 : 14);
      return n < TOT;
    });
  };
  nuovo();
  avanza(400);
  return pannello(
    svg,
    [
      chi,
      tasto(
        tr`Altro punto iniziale`,
        () => {
          nuovo();
          corri();
        },
        true,
      ),
    ],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        tr`Il quadrato rappresenta lo spazio degli stati e ha area 1; un punto che esce da un lato rientra da quello opposto. Le tre trasformazioni conservano le aree.`,
      ),
    ],
  );
}
