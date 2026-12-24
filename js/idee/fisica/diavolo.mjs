// Il prezzo di dimenticare.
import {h, el, quieto} from '../../interfaccia/dom.mjs';
import {esponenti} from '../../interfaccia/testo.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {cursore, tasto, scritta, anima, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Nel 1867 James Clerk Maxwell immaginò un essere minuscolo, posto a guardia di uno sportello fra due camere piene d’aria, il quale consentisse il passaggio verso destra alle sole molecole veloci e verso sinistra alle sole lente. Dopo un certo tempo una camera risulterebbe calda e l’altra fredda, e la differenza di temperatura sarebbe sufficiente ad azionare un motore senza che alcun lavoro sia stato compiuto, in contrasto con il secondo principio della termodinamica. L’individuazione dell’errore richiese più di un secolo.',
  {titolo: 'Il motore di Szilard'},
  'Leo Szilard ricondusse la questione ai termini essenziali. Un recipiente contiene una sola molecola ed è a contatto con un ambiente a temperatura T. Il diavoletto inserisce una parete a metà, osserva in quale parte si trovi la molecola e colloca un pistone nella parte vuota. Gli urti della molecola sospingono il pistone fino all’estremità del recipiente, sollevando un peso; a ogni urto la molecola cede una piccola quantità di energia, che l’ambiente le restituisce sotto forma di calore. Al termine il recipiente si trova nello stato iniziale e il ciclo può ricominciare.',
  'Il lavoro ottenuto si calcola come segue. Una molecola in un volume V esercita una pressione kT/V, dove k è la costante di Boltzmann; quando il volume aumenta di una piccola quantità s, il lavoro è kT · s/V. La somma di questi contributi, mentre il volume raddoppia, fornisce',
  {formula: 'lavoro di un ciclo  =  kT · ln 2'},
  'A temperatura ambiente si tratta di circa 3 · 10⁻²¹ joule, quantità esigua e tuttavia sufficiente a contraddire il secondo principio, secondo il quale nessuna macchina ciclica può convertire in lavoro il calore sottratto a un solo ambiente.',
  {esperimento: true},
  {titolo: 'La memoria del diavoletto'},
  'Il calcolo precedente trascura il diavoletto stesso, il quale, per sapere da quale parte collocare il pistone, ha dovuto registrare «destra» o «sinistra», vale a dire un bit. Al termine del ciclo il recipiente è ritornato allo stato iniziale, mentre la memoria contiene un’annotazione supplementare. Poiché una macchina è ciclica soltanto se ogni sua parte ritorna allo stato di partenza, quel bit deve essere cancellato, ossia riportato al valore zero indipendentemente dal contenuto.',
  {titolo: 'La dimostrazione'},
  'Si supponga che la cancellazione di un bit richieda un lavoro inferiore a kT · ln 2. Il sistema formato dal recipiente e dalla memoria compirebbe allora un ciclo completo, cancellazione compresa, con un guadagno netto ricavato dal calore di un solo ambiente, circostanza che il secondo principio esclude. Il costo non può dunque essere inferiore a kT · ln 2.',
  'Il valore minimo è effettivamente raggiungibile. Si adotti come memoria un secondo recipiente contenente una molecola, la cui posizione rappresenta 0 nella metà sinistra e 1 nella metà destra. Rimossa la parete, la molecola può occupare l’intero volume; un pistone la comprime poi lentamente nella metà sinistra. L’operazione equivale all’espansione precedente eseguita in senso inverso e richiede un lavoro kT · ln 2, ceduto all’ambiente sotto forma di calore.',
  {
    conclusione:
      'Il costo minimo della cancellazione di un bit è perciò kT · ln 2 e uguaglia il guadagno del motore. Quando si tiene conto dell’intero sistema, il bilancio del diavoletto è nullo.',
  },
  'Il limite fu enunciato da Rolf Landauer nel 1961. Charles Bennett lo applicò al diavoletto e mostrò che l’osservazione può avvenire, in linea di principio, senza alcun costo, il quale interviene soltanto all’atto della cancellazione. Occorre rilevare che la dimostrazione presuppone il secondo principio, cosicché servirsene per difenderlo costituirebbe un circolo vizioso. Su questo punto il dibattito fra gli specialisti è tuttora aperto.',
  {titolo: 'La verifica sperimentale'},
  'Nel 2012 un gruppo di ricerca di Lione utilizzò come memoria una particella microscopica sospesa in un liquido e confinata in una di due buche di potenziale create dalla luce. Riportando la particella sempre nella stessa buca e misurando il calore ceduto, gli autori osservarono che, al crescere della durata della cancellazione, esso tende a kT · ln 2.',
  'I calcolatori in commercio dissipano per ogni operazione una quantità di energia molto superiore. Il limite riguarda inoltre le sole operazioni che comportano una perdita di informazione; un calcolo interamente reversibile ne sarebbe, in teoria, esente.',
]);

export const nesso = traduci([
  'La chiusura termina in Śavāsana, alla quale si attribuisce talvolta la funzione di svuotare la mente. Qualora l’espressione fosse intesa alla lettera, il limite di Landauer assegnerebbe all’operazione un costo minimo.',
  'Il calcolo mostra quanto l’osservazione sia priva di conseguenze. Alla temperatura corporea la cancellazione di un miliardo di miliardi di bit richiede almeno 3 millesimi di joule, mentre un corpo a riposo ne consuma circa ottanta al secondo. Non è noto, del resto, come esprimere in bit il contenuto della memoria umana.',
]);

export const fonti = traduci([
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
]);

/* ---------- the engine with one molecule ---------- */
export const bitLavoro = T => 1.380649e-23 * T * Math.LN2;
export function esperimento() {
  const POSTI = 8;
  const svg = el('svg', {
    viewBox: '0 0 260 104',
    class: 'few',
    role: 'img',
    'aria-label': tr`Un recipiente con una molecola, la memoria del diavoletto e il conto del lavoro`,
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
      scritta(X0 + W / 2, 11, fase === 'spinge' ? tr`la molecola spinge il pistone` : tr`una molecola`),
      scritta(X0 + W / 2, 66, tr`memoria del diavoletto`),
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
        [tr`ricavato`, avuto, 'var(--campo)'],
        [tr`speso`, speso, 'var(--red)'],
        [tr`netto`, avuto - speso, 'var(--gold)'],
      ].flatMap(([t, q, c], i) => {
        const alt = Math.min(q, POSTI);
        return [
          el('rect', {x: 148 + i * 38, y: Y(alt), width: 22, height: 88 - Y(alt), fill: c, 'fill-opacity': 0.7}),
          scritta(159 + i * 38, 96, t),
          scritta(159 + i * 38, Y(alt) - 3, zl(q * J), {fill: 'var(--bright)'}),
        ];
      }),
      scritta(197, 11, tr`lavoro, in 10⁻²¹ joule`),
    );
    nota.textContent =
      memoria.length === POSTI
        ? tr`La memoria è piena e non consente ulteriori annotazioni. Per proseguire occorre cancellarla.`
        : avuto && avuto === speso
          ? tr`La memoria è vuota come all’inizio. Il lavoro ricavato e quello richiesto dalla cancellazione si equivalgono.`
          : tr`A ${inCifre(T.v)} kelvin ogni bit vale almeno ${zl(J)} · 10⁻²¹ joule. ${avuto ? tr`Cicli compiuti ${inCifre(avuto)}, bit ancora in memoria ${memoria.length}.` : tr`La memoria è vuota.`}`;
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
  const T = cursore(tr`Temperatura`, {min: 3, max: 600, v: 300, mostra: x => `${inCifre(x)} K`, cambia: () => nuovo()});
  nuovo();
  return pannello(
    svg,
    [T.host, tasto(tr`Un ciclo`, ciclo, true), tasto(tr`Cancella la memoria`, cancella), tasto(tr`Ricomincia`, nuovo)],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        tr`Il calcolo suppone che ogni operazione avvenga in condizioni ideali, ossia con estrema lentezza. Una macchina reale produce un lavoro minore e ne richiede uno maggiore. Nella memoria 0 indica la sinistra, 1 la destra.`,
      ),
    ],
  );
}
