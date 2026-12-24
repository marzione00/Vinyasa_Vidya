// Il prezzo di dimenticare.
import {h, el, quieto} from '../../interfaccia/dom.mjs';
import {esponenti} from '../../interfaccia/testo.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {cursore, tasto, scritta, anima, pannello} from '../strumenti.mjs';

export const testo = [
  'Nel 1867 James Clerk Maxwell immaginò un essere minuscolo, di guardia a uno sportello fra due stanze piene d’aria. Lascia passare verso destra le molecole veloci e verso sinistra quelle lente. Dopo un poco una stanza è calda e l’altra fredda, e la differenza basterebbe a far girare un motore. Nessuno ha compiuto lavoro, e il secondo principio della termodinamica dichiara impossibile un risultato simile. Trovare l’errore richiese più di un secolo.',
  {titolo: 'Un motore con una molecola'},
  'Leo Szilard ridusse la questione all’essenziale. Un recipiente contiene una sola molecola ed è a contatto con un ambiente a temperatura T. Il diavoletto inserisce una parete a metà, guarda da che parte è rimasta la molecola e appoggia un pistone dalla parte vuota. La molecola, urtandolo, lo spinge fino in fondo e solleva un peso. A ogni urto perde un poco di energia, che l’ambiente le restituisce come calore. Alla fine il recipiente è come all’inizio, e si può ricominciare.',
  'Quanto lavoro si ottiene? Una molecola in un volume V esercita una pressione kT/V, dove k è la costante di Boltzmann. Se il volume cresce di un piccolo tratto s, il lavoro è kT · s/V. Sommando questi contributi mentre il volume raddoppia si trova',
  {formula: 'lavoro di un ciclo  =  kT · ln 2'},
  'A temperatura ambiente sono circa 3 · 10⁻²¹ joule. È poco, e tuttavia basta a contraddire il secondo principio, secondo cui nessuna macchina ciclica può trasformare in lavoro il calore di un solo ambiente.',
  {esperimento: true},
  {titolo: 'La memoria del diavoletto'},
  'Nel conto manca il diavoletto. Per sapere dove mettere il pistone ha dovuto annotare «destra» o «sinistra», cioè un bit. A fine ciclo il recipiente è tornato com’era, e la sua memoria contiene un’annotazione in più. Una macchina è ciclica quando tutte le sue parti ritornano allo stato iniziale. Occorre dunque cancellare quel bit, portando la memoria a zero qualunque cosa vi sia scritto.',
  {titolo: 'La dimostrazione'},
  'Si supponga che cancellare un bit costi un lavoro minore di kT · ln 2. La macchina formata dal recipiente e dalla memoria compirebbe allora l’intero ciclo, cancellazione compresa, e lascerebbe un guadagno, ricavato dal calore di un solo ambiente. Il secondo principio lo esclude. Il costo è almeno kT · ln 2.',
  'Con questa cifra ci si riesce. Si usi come memoria un altro recipiente con una molecola, che vale 0 quando sta a sinistra e 1 quando sta a destra. Si toglie la parete, e la molecola può essere ovunque. Poi un pistone la comprime lentamente nella metà sinistra. È l’espansione di prima, percorsa al contrario, e costa kT · ln 2, che finiscono nell’ambiente come calore.',
  {
    conclusione:
      'Il costo minimo di un bit cancellato è perciò kT · ln 2, e pareggia il guadagno del motore. Il diavoletto, contato per intero, lavora per nulla.',
  },
  'Il limite fu enunciato da Rolf Landauer nel 1961. Charles Bennett lo applicò al diavoletto e mostrò che osservare, in linea di principio, è gratuito: si paga quando si dimentica. La dimostrazione prende per buono il secondo principio, e chi volesse servirsene per difenderlo ragionerebbe in circolo. Su questo punto la discussione fra gli specialisti continua.',
  {titolo: 'La misura'},
  'Nel 2012 un gruppo di Lione ha usato come memoria una particella microscopica sospesa in un liquido, intrappolata in una di due buche create dalla luce. Spostandola sempre nella stessa buca e misurando il calore ceduto, ha visto che per cancellazioni sempre più lente esso si avvicina a kT · ln 2.',
  'I calcolatori in commercio dissipano per ogni operazione molto più di così. Il limite riguarda inoltre le sole operazioni che perdono informazione. Un calcolo organizzato in modo da poter essere ripercorso all’indietro ne sarebbe, in teoria, esente.',
];

export const nesso = [
  'La chiusura termina in Śavāsana, e si sente dire che serve a svuotare la mente. Preso alla lettera, il limite di Landauer assegnerebbe a questa operazione un costo minimo.',
  'Il conto mostra quanto poco se ne ricavi. Alla temperatura del corpo, cancellare un miliardo di miliardi di bit costa almeno 3 millesimi di joule, mentre un corpo a riposo ne consuma circa ottanta al secondo. Come i ricordi siano scritti nel cervello, del resto, nessuno sa contarlo in bit.',
];

export const fonti = [
  [
    'A. Bérut e altri, Experimental verification of Landauer’s principle, Nature, 2012',
    'https://pubmed.ncbi.nlm.nih.gov/22398556/',
  ],
  [
    'S. Ciliberto, Landauer’s Bound and Maxwell’s Demon, Séminaire Poincaré, 2018',
    'https://perso.ens-lyon.fr/nicolas.barros/agreg/LP/Thermo%20%20Phystat/Entropie%20Statistique/ciliberto.pdf',
  ],
  [
    'Y. Jun, M. Gavrilov, J. Bechhoefer, High-precision test of Landauer’s principle in a feedback trap',
    'https://arxiv.org/pdf/1408.5089',
  ],
];

/* ---------- the engine with one molecule ---------- */
export const bitLavoro = T => 1.380649e-23 * T * Math.LN2;
export function esperimento() {
  const POSTI = 8;
  const svg = el('svg', {
    viewBox: '0 0 260 104',
    class: 'few',
    role: 'img',
    'aria-label': 'Un recipiente con una molecola, la memoria del diavoletto e il conto del lavoro',
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  let memoria;
  let avuto;
  let speso;
  let ferma = null;
  let lato = 0;
  let apre = 1;
  let fase = 'libera';
  const zl = x => inCifre(x * 1e21, 1);
  const mostra = () => {
    const X0 = 10;
    const W = 104;
    const meta = X0 + W / 2;
    const pist = lato ? X0 + ((1 - apre) * W) / 2 : X0 + W - ((1 - apre) * W) / 2;
    const mol = fase === 'libera' ? meta - 20 : lato ? (pist + X0 + W) / 2 : (X0 + pist) / 2;
    const J = bitLavoro(T.v);
    const Y = q => 88 - (q / POSTI) * 56;
    svg.replaceChildren(
      el('rect', {x: X0, y: 16, width: W, height: 36, fill: 'none', stroke: 'var(--edge)', 'stroke-width': 1}),
      fase === 'spinge' ? el('rect', {x: pist - 1.5, y: 16, width: 3, height: 36, fill: 'var(--gold)'}) : '',
      el('circle', {cx: mol, cy: 34, r: 3.4, fill: 'var(--campo)'}),
      scritta(X0 + W / 2, 11, fase === 'spinge' ? 'la molecola spinge il pistone' : 'una molecola'),
      scritta(X0 + W / 2, 66, 'memoria del diavoletto'),
      ...Array.from({length: POSTI}, (_, i) => [
        el('rect', {
          x: X0 + i * 13,
          y: 72,
          width: 11,
          height: 15,
          fill: memoria[i] === undefined ? 'none' : 'var(--campo)',
          'fill-opacity': 0.25,
          stroke: memoria[i] === undefined ? 'var(--line-2)' : 'var(--campo)',
          'stroke-width': 0.7,
        }),
        memoria[i] === undefined
          ? ''
          : scritta(X0 + i * 13 + 5.5, 82, memoria[i], {'font-size': 6, fill: 'var(--bright)'}),
      ]).flat(),
      el('line', {x1: 140, x2: 254, y1: 88, y2: 88, stroke: 'var(--line-2)', 'stroke-width': 0.5}),
      ...[
        ['ricavato', avuto, 'var(--campo)'],
        ['speso', speso, 'var(--red)'],
        ['netto', avuto - speso, 'var(--gold)'],
      ].flatMap(([t, q, c], i) => {
        const alt = Math.min(q, POSTI);
        return [
          el('rect', {x: 148 + i * 38, y: Y(alt), width: 22, height: 88 - Y(alt), fill: c, 'fill-opacity': 0.7}),
          scritta(159 + i * 38, 96, t),
          scritta(159 + i * 38, Y(alt) - 3, zl(q * J), {fill: 'var(--bright)'}),
        ];
      }),
      scritta(197, 11, 'lavoro, in 10⁻²¹ joule'),
    );
    nota.textContent =
      memoria.length === POSTI
        ? 'La memoria è piena: il diavoletto non può annotare altro. Per continuare deve cancellare.'
        : avuto && avuto === speso
          ? 'La memoria è vuota come all’inizio. Il lavoro ricavato e quello speso per cancellare si pareggiano.'
          : `A ${inCifre(T.v)} kelvin ogni bit vale almeno ${zl(J)} · 10⁻²¹ joule. ${avuto ? `Cicli compiuti ${inCifre(avuto)}, bit ancora in memoria ${memoria.length}.` : 'La memoria è vuota.'}`;
    nota.replaceChildren(...esponenti(nota.textContent));
  };
  const ciclo = () => {
    if (memoria.length === POSTI || fase === 'spinge') return;
    lato = Math.random() < 0.5 ? 1 : 0;
    memoria.push(lato);
    fase = 'spinge';
    apre = 0;
    const fine = () => {
      fase = 'libera';
      apre = 1;
      avuto++;
      mostra();
    };
    if (quieto()) return fine();
    ferma = anima(svg, d => {
      apre = Math.min(1, apre + d * 1.1);
      if (apre < 1) {
        mostra();
        return true;
      }
      fine();
      return false;
    });
  };
  const cancella = () => {
    if (fase === 'spinge') return;
    speso += memoria.length;
    memoria = [];
    mostra();
  };
  const nuovo = () => {
    ferma?.();
    memoria = [];
    avuto = speso = 0;
    fase = 'libera';
    mostra();
  };
  const T = cursore('Temperatura', {min: 3, max: 600, v: 300, mostra: x => `${inCifre(x)} K`, cambia: () => nuovo()});
  nuovo();
  return pannello(
    svg,
    [T.host, tasto('Un ciclo', ciclo, true), tasto('Cancella la memoria', cancella), tasto('Ricomincia', nuovo)],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        'Il conto suppone che ogni passaggio sia compiuto nel modo più lento e accurato possibile. Una macchina reale ricava di meno e spende di più. Nella memoria 0 significa sinistra, 1 destra.',
      ),
    ],
  );
}
