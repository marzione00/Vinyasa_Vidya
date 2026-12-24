// Una frase che parla di sé.
import {h} from '../../interfaccia/dom.mjs';
import {tasto, pannello} from '../strumenti.mjs';
import {REGIONE, tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Negli anni Venti David Hilbert aveva formulato un programma ambizioso: ricondurre l’intera matematica a un insieme di assiomi e a regole di deduzione così precise da poter essere applicate da una macchina. Rimanevano da dimostrare due proprietà, ossia che gli assiomi fossero sufficienti a decidere ogni questione e che non conducessero mai a una contraddizione. Nel 1931 il giovane Kurt Gödel dimostrò che nessuna delle due può essere ottenuta nella forma auspicata, neppure limitandosi ai numeri interi.',
  'Il nucleo dell’argomento è un enunciato che afferma la propria indimostrabilità. Nella lingua naturale enunciati autoreferenziali si costruiscono senza difficoltà, mediante espressioni quali «questa frase». Il linguaggio dell’aritmetica si riferisce invece soltanto a numeri, somme e prodotti, e per ottenere l’autoriferimento è necessario un artificio.',
  {titolo: 'La codifica delle formule'},
  'Una formula è una successione di segni. Si associ a ogni segno un numero, 1 allo zero, 5 all’uguale e così via: alla formula 0 = 0 corrisponde allora la successione 1, 5, 1. Per riunire questi valori in un unico numero Gödel li impiegò come esponenti dei primi 2, 3, 5, ottenendo 2¹ · 3⁵ · 5¹ = 2430. Poiché la scomposizione di un intero in fattori primi è unica, da 2430 si risale alla formula senza ambiguità.',
  {esperimento: true},
  'Anche una dimostrazione, in quanto successione di formule, riceve un numero con il medesimo procedimento. Verificarne la correttezza significa esaminare segni secondo regole fisse, operazione che si traduce in un calcolo sui numeri corrispondenti. L’affermazione «la formula numero n è dimostrabile» diviene così una proprietà aritmetica di n, complessa ma perfettamente definita, che si indicherà con D(n). L’aritmetica, il cui oggetto sono i numeri, acquista in tal modo la capacità di riferirsi alle proprie dimostrazioni.',
  {titolo: 'La costruzione dell’enunciato'},
  'È necessaria un’ulteriore operazione. Data una formula che contiene la lettera x, si sostituisca a x il numero della formula medesima. Se n è il numero della formula di partenza, si indichi con d(n) il numero di quella che ne risulta. Anche in questo caso si tratta di un calcolo.',
  'Si consideri ora la formula ¬D(d(x)), dove il segno ¬ significa «non»: essa afferma che la formula numero d(x) è indimostrabile. Contiene la lettera x e possiede a sua volta un numero, che si indicherà con a. Sostituendo a al posto di x si ottiene l’enunciato',
  {formula: 'G  =  ¬D(d(a))'},
  'Resta da stabilire a quale formula si riferisca G. Si tratta della formula numero d(a), vale a dire, per definizione, di quella che si ottiene dalla formula numero a sostituendo a al posto di x; ma tale è precisamente la costruzione di G. L’enunciato G afferma dunque la propria indimostrabilità senza mai nominarsi, attraverso la descrizione di un calcolo il cui risultato è il suo stesso numero.',
  {titolo: 'Il primo teorema'},
  'Si supponga che il sistema dimostri soltanto proposizioni vere sui numeri. Se G fosse dimostrabile, ciò che afferma sarebbe falso, e il sistema avrebbe dimostrato una proposizione falsa. G è dunque indimostrabile e, poiché afferma esattamente questo, è vera. La sua negazione è falsa, e pertanto neppure essa è dimostrabile nel sistema.',
  {
    conclusione:
      'Esiste quindi una proposizione sui numeri che il sistema non può né dimostrare né confutare. L’aggiunta di G agli assiomi non costituisce un rimedio, poiché al nuovo sistema corrispondono un nuovo insieme di dimostrazioni, un nuovo D e un nuovo enunciato G, ai quali l’argomento si applica nuovamente. Il risultato è valido per qualunque insieme di assiomi riconoscibile da una macchina e contenente un frammento minimo di aritmetica.',
  },
  'L’ipotesi può essere indebolita. Se G ammettesse una dimostrazione, il sistema potrebbe verificarla mediante un calcolo e dimostrerebbe D(d(a)), ossia la negazione di G: avrebbe così dimostrato sia un enunciato sia il suo contrario. La sola coerenza del sistema è dunque sufficiente a garantire l’indimostrabilità di G. Per escludere anche la dimostrazione della negazione Gödel dovette ricorrere a un’ipotesi lievemente più forte, eliminata nel 1936 da John Barkley Rosser mediante una modifica dell’enunciato.',
  {titolo: 'Il secondo teorema'},
  'Il ragionamento appena svolto stabilisce che, se il sistema è coerente, G è indimostrabile. Trattandosi di un argomento sulle dimostrazioni, e dunque sui numeri, esso può essere formalizzato, sia pure laboriosamente, all’interno del sistema stesso. Il sistema dimostra allora che la propria coerenza implica l’indimostrabilità di G, ossia implica G.',
  {
    conclusione:
      'Se il sistema dimostrasse anche la propria coerenza, dalle due proposizioni dedurrebbe G, il che, come si è visto, è impossibile per un sistema coerente. Nessun sistema coerente di questo genere può dunque dimostrare la propria coerenza. La fiducia negli assiomi dell’aritmetica deve fondarsi su principi a essi esterni.',
  },
  {titolo: 'Una seconda dimostrazione, attraverso i programmi'},
  'Il primo teorema si può dedurre anche dal [[fermata|problema della fermata]]. Che un determinato programma si arresti è un’affermazione esprimibile in aritmetica, poiché ogni passo di un programma è un calcolo. Si supponga che un sistema dimostri soltanto proposizioni vere e decida ogni questione. Per stabilire se un programma si arresta sarebbe sufficiente far elencare a una macchina tutte le dimostrazioni, in successione, e attendere quella che lo afferma oppure quella che lo nega.',
  {
    conclusione:
      'Una delle due comparirebbe certamente, e il problema della fermata sarebbe risolto. Poiché esso è insolubile, il sistema lascia indecisa almeno una questione di questo tipo.',
  },
  {titolo: 'La portata dei teoremi'},
  'L’incompletezza riguarda i sistemi capaci di esprimere la somma e il prodotto degli interi. Rinunciando al prodotto si ottiene l’aritmetica di Presburger, che è completa e per la quale un algoritmo risponde a ogni domanda. La stessa proprietà appartiene alla geometria elementare, come dimostrò Alfred Tarski.',
  'I teoremi sono stati invocati a sostegno delle tesi più diverse, sulla mente umana, sul diritto, sulla fede, e fra gli specialisti risultano controverse anche le applicazioni più caute. L’enunciato riguarda assiomi, macchine che li elencano e numeri interi; ogni estensione ad altri ambiti richiede una dimostrazione autonoma.',
]);

export const nesso = traduci([
  'La Haṭhapradīpikā espone le posizioni in successione, come gli assiomi di una teoria, e molto di quanto è necessario per eseguirle si apprende al di fuori del testo. Si potrebbe essere indotti a ravvisarvi un caso di incompletezza.',
  'L’analogia ha soltanto il valore di un’immagine. Un libro può sempre essere ampliato fino a comprendere ciò che mancava, mentre il teorema di Gödel afferma che per l’aritmetica nessun ampliamento è sufficiente.',
]);

export const fonti = traduci([
  [
    'Gödel’s Incompleteness Theorems, Stanford Encyclopedia of Philosophy',
    'https://plato.stanford.edu/entries/goedel-incompleteness/',
  ],
  ['Y. Cheng, Current research on Gödel’s incompleteness theorems', 'https://arxiv.org/pdf/2009.04887'],
  ['Voce «Presburger arithmetic», Wikipedia', 'https://en.wikipedia.org/wiki/Presburger_arithmetic'],
]);

/* ---------- formulas as numbers ---------- */
const SEGNI = ['0', 'S', '+', '·', '=', '¬', '∃', 'x', '(', ')', 'D', 'd'];
const PRIMI = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53];
export const numeroFormula = v => v.reduce((p, k, i) => p * BigInt(PRIMI[i]) ** BigInt(SEGNI.indexOf(k) + 1), 1n);
export function leggiFormula(n) {
  const v = [];
  for (const p of PRIMI) {
    if (n === 1n) break;
    let e = 0;
    while (n % BigInt(p) === 0n) {
      n /= BigInt(p);
      e++;
    }
    if (!e || e > SEGNI.length) return null;
    v.push(SEGNI[e - 1]);
  }
  return n === 1n && v.length ? v : null;
}
export function esperimento() {
  const PRONTE = [
    ['0 = 0', '0=0'],
    ['1 + 1 = 2', 'S0+S0=SS0'],
    [tr`La formula di Gödel`, '¬D(d(x))'],
  ];
  let v = [...PRONTE[0][1]];
  const formula = h('p', {class: 'sum'});
  const prodotto = h('p', {class: 'sum small'});
  const numero = h('p', {class: 'sum digits'});
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const tasti = h(
    'div',
    {class: 'chips', role: 'group', 'aria-label': tr`Segni`},
    SEGNI.map((k, i) =>
      h(
        'button',
        {
          type: 'button',
          'aria-label': tr`segno ${k}, numero ${i + 1}`,
          onclick: () => {
            if (v.length < PRIMI.length) v.push(k);
            mostra();
          },
        },
        k,
        h('sub', {}, String(i + 1)),
      ),
    ),
  );
  const campo = h('input', {
    type: 'text',
    inputmode: 'numeric',
    maxlength: 160,
    'aria-label': tr`Numero da decodificare`,
    placeholder: '2430',
  });
  const leggi = () => {
    const t = campo.value.replace(/\D/g, '');
    if (!t) return;
    const r = leggiFormula(BigInt(t));
    if (r) {
      v = r;
      mostra();
    } else {
      nota.textContent = tr`Il numero non corrisponde ad alcuna successione di segni: nella scomposizione manca un numero primo intermedio, oppure un esponente è troppo grande.`;
    }
  };
  const mostra = () => {
    const t = v.join('');
    const n = numeroFormula(v);
    const c = String(n).length;
    formula.textContent = t || ' ';
    prodotto.replaceChildren(
      ...v.flatMap((k, i) => [(i ? ' · ' : '') + PRIMI[i], h('sup', {}, String(SEGNI.indexOf(k) + 1))]),
    );
    numero.textContent = v.length ? n.toLocaleString(REGIONE) : '';
    nota.textContent = !v.length
      ? tr`Componi una formula con i segni sottostanti. Ogni segno diviene l’esponente di un numero primo.`
      : t === PRONTE[2][1]
        ? tr`Questo numero di ${c} cifre è quello indicato nel testo con a. Sostituendolo a x si ottiene l’enunciato G, che si riferisce alla formula numero d(a), ossia a sé stesso.`
        : tr`Il numero della formula ha ${c} ${c === 1 ? tr`cifra` : tr`cifre`}. La scomposizione in fattori primi restituisce i segni nell’ordine originale.`;
  };
  mostra();
  return pannello(
    h('div', {class: 'sums-box'}, formula, prodotto, numero),
    [
      h(
        'div',
        {class: 'chips', role: 'group', 'aria-label': tr`Esempi`},
        PRONTE.map(([t, f]) =>
          h(
            'button',
            {
              type: 'button',
              onclick: () => {
                v = [...f];
                mostra();
              },
            },
            t,
          ),
        ),
      ),
      tasti,
      tasto(tr`Cancella l’ultimo`, () => {
        v.pop();
        mostra();
      }),
      tasto(tr`Svuota`, () => {
        v = [];
        mostra();
      }),
      h('label', {class: 'slide text'}, h('span', {}, tr`Numero`), campo),
      tasto(tr`Decodifica`, leggi, true),
    ],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        tr`S significa «il successivo di», e il numero 2 si scrive SS0. Il segno ¬ si legge «non», ∃ «esiste». D e d abbreviano formule molto lunghe. La corrispondenza fra segni e numeri è stata scelta per questa pagina.`,
      ),
    ],
  );
}
