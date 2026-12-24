// Una frase che parla di sé.
import {h} from '../../interfaccia/dom.mjs';
import {tasto, pannello} from '../strumenti.mjs';

export const testo = [
  'Negli anni Venti David Hilbert aveva proposto un programma ambizioso. Tutta la matematica andava ricondotta a un elenco di assiomi e a regole di deduzione tanto precise da poter essere applicate da una macchina. Restavano da dimostrare due cose: che gli assiomi bastassero a decidere ogni questione, e che non portassero mai a una contraddizione. Nel 1931 il giovane Kurt Gödel mostrò che nessuna delle due si può ottenere nel modo sperato, neppure limitandosi ai numeri interi.',
  'Il cuore dell’argomento è una frase che dice di sé stessa di essere indimostrabile. Il linguaggio comune costruisce frasi simili senza sforzo, con parole come «questa frase». Il linguaggio dell’aritmetica parla soltanto di numeri, di somme e di prodotti, e per farlo parlare di sé occorre un artificio.',
  {titolo: 'Le formule diventano numeri'},
  'Una formula è una fila di segni. Si assegni a ogni segno un numero, 1 allo zero, 5 all’uguale e così via. La formula 0 = 0 corrisponde allora ai numeri 1, 5, 1. Per fonderli in uno solo Gödel li usò come esponenti dei primi 2, 3, 5: il risultato è 2¹ · 3⁵ · 5¹ = 2430. Poiché ogni intero si scompone in fattori primi in un solo modo, da 2430 si risale alla formula senza ambiguità.',
  {esperimento: true},
  'Anche una dimostrazione è una fila di formule, e riceve un numero con lo stesso procedimento. Controllare che una dimostrazione sia corretta significa esaminare segni secondo regole fisse, e diventa un calcolo sui numeri corrispondenti. L’affermazione «la formula numero n è dimostrabile» si traduce così in una proprietà aritmetica di n, complicata e perfettamente definita, che indicheremo con D(n). L’aritmetica, parlando di numeri, parla ora delle proprie dimostrazioni.',
  {titolo: 'La costruzione della frase'},
  'Serve ancora un’operazione. Si prenda una formula che contiene la lettera x e si metta al posto di x il numero della formula medesima. Se la formula ha numero n, si chiami d(n) il numero di quella che si ottiene. Anche questo è un calcolo.',
  'Si scriva ora la formula ¬D(d(x)), dove il segno ¬ significa «non». Essa dice che la formula numero d(x) è indimostrabile. Contiene la lettera x e ha un suo numero, che chiamiamo a. Al posto di x si metta a. Il risultato è la frase',
  {formula: 'G  =  ¬D(d(a))'},
  'Di quale formula parla G? Di quella che ha numero d(a), cioè, per definizione, di quella che si ottiene prendendo la formula numero a e mettendo a al posto di x. È appunto il modo in cui si è costruita G. La frase G afferma quindi di essere indimostrabile, e lo fa senza mai nominarsi, descrivendo un calcolo il cui risultato è il proprio numero.',
  {titolo: 'Il primo teorema'},
  'Si supponga che il sistema dimostri soltanto affermazioni vere sui numeri. Se G fosse dimostrabile, ciò che dice sarebbe falso, e il sistema avrebbe dimostrato una falsità. G è dunque indimostrabile, e poiché afferma esattamente questo è vera. La sua negazione è falsa, e il sistema non dimostra nemmeno quella.',
  {
    conclusione:
      'Esiste quindi una frase sui numeri che il sistema non può né dimostrare né confutare. Aggiungerla agli assiomi non è un rimedio. Il nuovo sistema ha un nuovo elenco di dimostrazioni, un nuovo D e una nuova frase G, e l’argomento si ripete. Vale per qualunque elenco di assiomi che una macchina sappia riconoscere e che contenga un minimo di aritmetica.',
  },
  'L’ipotesi si può indebolire. Se G avesse una dimostrazione, il sistema saprebbe controllarla con un calcolo e dimostrerebbe D(d(a)), che è la negazione di G. Avrebbe così dimostrato una frase e la sua contraria. Basta dunque che il sistema sia coerente perché G resti fuori dalla sua portata. Per escludere anche la dimostrazione della negazione Gödel ebbe bisogno di un’ipotesi un poco più forte, che John Barkley Rosser eliminò nel 1936 modificando la frase.',
  {titolo: 'Il secondo teorema'},
  'Si rilegga l’ultimo ragionamento. Stabilisce che, se il sistema è coerente, G è indimostrabile. Si tratta di un argomento sulle dimostrazioni, cioè sui numeri, e con pazienza si può svolgere dentro il sistema stesso. Il sistema dimostra allora che la propria coerenza implica l’indimostrabilità di G, ossia implica G.',
  {
    conclusione:
      'Se il sistema dimostrasse anche di essere coerente, unendo le due cose dimostrerebbe G, e si è appena visto che un sistema coerente non può. Nessun sistema coerente di questo genere dimostra la propria coerenza. Per fidarsi degli assiomi dell’aritmetica occorre appoggiarsi a qualcosa che sta fuori di essi.',
  },
  {titolo: 'Una seconda via, attraverso i programmi'},
  'Il primo teorema si ottiene anche dal [[fermata|problema della fermata]]. Che un certo programma si fermi è un’affermazione traducibile in aritmetica, perché ogni passo di un programma è un calcolo. Si supponga che un sistema dimostri soltanto cose vere e decida ogni questione. Per sapere se un programma si ferma basterebbe far elencare a una macchina tutte le dimostrazioni, una dopo l’altra, e attendere che compaia quella che lo afferma o quella che lo nega.',
  {
    conclusione:
      'Una delle due comparirebbe di sicuro, e il problema della fermata sarebbe risolto. Poiché è insolubile, il sistema lascia senza risposta almeno una domanda di quel tipo.',
  },
  {titolo: 'Che cosa i teoremi dicono e che cosa tacciono'},
  'L’incompletezza riguarda i sistemi capaci di esprimere somma e prodotto degli interi. Se si rinuncia al prodotto si ottiene l’aritmetica di Presburger, che è completa e per la quale un algoritmo risponde a ogni domanda. Lo stesso vale per la geometria elementare, come mostrò Alfred Tarski.',
  'Dei teoremi si è fatto uso per sostenere le tesi più diverse, sulla mente umana, sul diritto, sulla fede. Gli specialisti considerano controverse anche le applicazioni più caute. L’enunciato parla di assiomi, di macchine che li elencano e di numeri interi, e fuori da quel terreno va dimostrato di nuovo.',
];

export const nesso = [
  'La Haṭhapradīpikā presenta le sue posizioni una dopo l’altra, come gli assiomi di una teoria, e molto di ciò che serve per eseguirle si impara altrove. Viene la tentazione di vedervi un caso di incompletezza.',
  'Il paragone vale come immagine e basta. Un libro può sempre essere ampliato fino a contenere ciò che mancava, mentre il teorema di Gödel afferma che per l’aritmetica nessun ampliamento è sufficiente.',
];

export const fonti = [
  [
    'Gödel’s Incompleteness Theorems, Stanford Encyclopedia of Philosophy',
    'https://plato.stanford.edu/entries/goedel-incompleteness/',
  ],
  ['Y. Cheng, Current research on Gödel’s incompleteness theorems', 'https://arxiv.org/pdf/2009.04887'],
  ['Voce «Presburger arithmetic», Wikipedia', 'https://en.wikipedia.org/wiki/Presburger_arithmetic'],
];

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
    ['La formula di Gödel', '¬D(d(x))'],
  ];
  let v = [...PRONTE[0][1]];
  const formula = h('p', {class: 'sum'});
  const prodotto = h('p', {class: 'sum small'});
  const numero = h('p', {class: 'sum digits'});
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const tasti = h(
    'div',
    {class: 'chips', role: 'group', 'aria-label': 'Segni'},
    SEGNI.map((k, i) =>
      h(
        'button',
        {
          type: 'button',
          'aria-label': `segno ${k}, numero ${i + 1}`,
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
    'aria-label': 'Numero da decifrare',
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
      nota.textContent =
        'Questo numero non corrisponde a una fila di segni: la sua scomposizione salta un numero primo oppure ha un esponente troppo grande.';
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
    numero.textContent = v.length ? n.toLocaleString('it-IT') : '';
    nota.textContent = !v.length
      ? 'Componi una formula con i segni qui sotto. Ogni segno diventa l’esponente di un numero primo.'
      : t === PRONTE[2][1]
        ? `Questo numero di ${c} cifre è quello che nel testo si chiama a. Mettendolo al posto di x si ottiene la frase G, che parla della formula numero d(a), cioè di sé stessa.`
        : `La formula ha un numero di ${c} ${c === 1 ? 'cifra' : 'cifre'}. Scomponendolo in fattori primi si ritrovano i segni, nell’ordine.`;
  };
  mostra();
  return pannello(
    h('div', {class: 'sums-box'}, formula, prodotto, numero),
    [
      h(
        'div',
        {class: 'chips', role: 'group', 'aria-label': 'Esempi'},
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
      tasto('Cancella l’ultimo', () => {
        v.pop();
        mostra();
      }),
      tasto('Svuota', () => {
        v = [];
        mostra();
      }),
      h('label', {class: 'slide text'}, h('span', {}, 'Numero'), campo),
      tasto('Decifra', leggi, true),
    ],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        'S significa «il successivo di», e il numero 2 si scrive SS0. Il segno ¬ si legge «non», ∃ «esiste». D e d abbreviano formule molto lunghe. La corrispondenza fra segni e numeri è scelta per questa pagina.',
      ),
    ],
  );
}
