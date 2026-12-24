// Un gioco che i fotoni vincono.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {tasto, scritta, pannello} from '../strumenti.mjs';

export const testo = [
  'Anna e Bruno giocano in squadra. Vengono chiusi in due stanze lontane, senza alcun modo di comunicare. A ciascuno un arbitro pone una di due domande, sorteggiata, che chiameremo 0 e 1, e ciascuno risponde sì o no. Vincono se danno la stessa risposta, con un’eccezione: quando a entrambi è toccata la domanda 1, vincono se danno risposte diverse.',
  'Prima di separarsi possono accordarsi come vogliono, e portare con sé qualunque appunto. Quante partite riusciranno a vincere?',
  {esperimento: true},
  {titolo: 'Il limite di ogni accordo'},
  'Un accordo stabilisce che cosa risponderà ciascuno a ciascuna domanda. Siano A₀ e A₁ le due risposte di Anna, B₀ e B₁ quelle di Bruno. Per vincere sempre dovrebbero valere quattro condizioni:',
  {formula: 'A₀ = B₀     A₀ = B₁     A₁ = B₀     A₁ ≠ B₁'},
  {
    conclusione:
      'Le prime tre danno A₁ = B₀ = A₀ = B₁, e contraddicono la quarta. Ogni accordo ne viola quindi almeno una. Le quattro coppie di domande sono ugualmente probabili, e la squadra vince al più tre volte su quattro. Tirare a sorte fra diversi accordi è inutile, perché la media di numeri che non superano il 75 per cento rimane sotto la stessa soglia.',
  },
  'Le ipotesi sono soltanto due. Ciascuno ha pronta una risposta per entrambe le domande, e la risposta di Bruno è indipendente dalla domanda posta ad Anna. Vale per gli appunti, per i gemelli, per qualunque meccanismo nascosto che i due portino con sé.',
  {titolo: 'Due fotoni'},
  'Anna e Bruno ricevono ora un fotone a testa, prodotti insieme in uno stato che i fisici chiamano entangled. Ciascuno fa passare il proprio attraverso un filtro polarizzatore, che orienta secondo la domanda ricevuta, e risponde sì se il fotone passa, no se viene fermato. Per coppie preparate in modo opportuno la meccanica quantistica prevede che i due risultati coincidano con probabilità cos² θ, dove θ è l’angolo fra i due filtri.',
  'Anna sceglie 0 gradi per la domanda 0 e 45 per la domanda 1. Bruno sceglie 22,5 gradi e −22,5. Nelle prime tre combinazioni i filtri formano un angolo di 22,5 gradi, e i risultati coincidono con probabilità cos² 22,5°, cioè 0,854. Nella quarta l’angolo è di 67,5 gradi. I risultati coincidono con probabilità 0,146, e differiscono, come richiede il gioco, con probabilità 0,854.',
  {
    conclusione:
      'Qualunque siano le domande, la squadra vince nell’85 per cento dei casi. Nessun accordo può arrivarci, e le previsioni della meccanica quantistica sono quindi incompatibili con l’idea che le risposte fossero già scritte nei fotoni alla partenza.',
  },
  {titolo: 'La natura ha giocato'},
  'John Bell trovò nel 1964 la prima disuguaglianza di questo tipo. Restava da vedere chi avesse ragione. John Clauser, Alain Aspect e Anton Zeilinger lo verificarono in esperimenti sempre più accurati, e per questo ricevettero il premio Nobel nel 2022. Nel 2015, a Delft, due elettroni distanti 1,3 chilometri furono interrogati tanto in fretta che nemmeno la luce avrebbe potuto portare notizia da uno all’altro. Il punteggio, tradotto nel nostro gioco, fu dell’80 per cento circa in 245 prove.',
  'Per questa via è comunque impossibile inviare un messaggio. Le risposte di Bruno, prese da sole, sono un’alternanza casuale di sì e di no, qualunque cosa faccia Anna. La coincidenza appare soltanto quando i due si incontrano e confrontano gli elenchi.',
];

export const nesso = [
  'Ogni torsione a destra ha la sua gemella a sinistra, con lo stesso angolo e il verso opposto. Chi vede un lato conosce l’altro, e la corrispondenza è perfetta.',
  'È una corrispondenza stabilita in anticipo da chi ha scritto la sequenza, cioè un accordo, e nel gioco di Anna e Bruno si fermerebbe al 75 per cento. Il criterio è utile anche altrove. Quando si sente chiamare «quantistico» un legame fra mente e corpo, si può chiedere quale esperimento abbia superato quella soglia.',
];

export const fonti = [
  [
    'B. Hensen e altri, Experimental loophole-free violation of a Bell inequality, 2015',
    'https://arxiv.org/abs/1508.05949',
  ],
  [
    'Explorers of Quantum Entanglement Win 2022 Nobel Prize in Physics, Scientific American',
    'https://www.scientificamerican.com/article/explorers-of-quantum-entanglement-win-2022-nobel-prize-in-physics/',
  ],
  ['Voce «Bell test», Wikipedia', 'https://en.wikipedia.org/wiki/Bell_test'],
];

/* ---------- a game for two ---------- */
export const vince = (x, y, a, b) => (a === b) === !(x && y);
export const ANGOLI = [
  [0, 45],
  [22.5, -22.5],
];
export const concordi = (x, y) => Math.cos(((ANGOLI[0][x] - ANGOLI[1][y]) * Math.PI) / 180) ** 2;
export function partite(n, risposta, caso = Math.random) {
  let v = 0;
  for (let i = 0; i < n; i++) {
    const x = caso() < 0.5 ? 1 : 0;
    const y = caso() < 0.5 ? 1 : 0;
    if (vince(x, y, ...risposta(x, y, caso))) v++;
  }
  return v / n;
}
export const accordo = r => (x, y) => [r[x], r[2 + y]];
export const fotoni = (x, y, caso) => {
  const a = caso() < 0.5 ? 1 : 0;
  return [a, caso() < concordi(x, y) ? a : 1 - a];
};
export function esperimento() {
  const r = [1, 1, 1, 1];
  const CHI = ['Anna, domanda 0', 'Anna, domanda 1', 'Bruno, domanda 0', 'Bruno, domanda 1'];
  const tasti = h('div', {class: 'answers'});
  const griglia = h('ol', {class: 'programs four'});
  const barre = el('svg', {viewBox: '0 0 260 48', class: 'few', role: 'img', 'aria-label': 'Percentuale di vittorie'});
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const esiti = [null, null];
  const mostra = () => {
    tasti.replaceChildren(
      ...CHI.map((t, i) =>
        h(
          'button',
          {
            type: 'button',
            'aria-label': `${t}: risponde ${r[i] ? 'sì' : 'no'}. Cambia`,
            onclick: () => {
              r[i] = 1 - r[i];
              esiti[0] = null;
              mostra();
            },
          },
          h('span', {}, t),
          h('strong', {}, r[i] ? 'sì' : 'no'),
        ),
      ),
    );
    const q = [
      [0, 0],
      [0, 1],
      [1, 0],
      [1, 1],
    ];
    const ok = q.map(([x, y]) => vince(x, y, r[x], r[2 + y]));
    griglia.replaceChildren(
      ...q.map(([x, y], i) =>
        h(
          'li',
          {class: ok[i] ? 'fermo' : ''},
          h('code', {}, `${x} e ${y}`),
          h('span', {}, `${r[x] ? 'sì' : 'no'} e ${r[2 + y] ? 'sì' : 'no'}`),
          h('span', {class: 'how'}, ok[i] ? 'vincono' : 'perdono'),
        ),
      ),
    );
    const X = p => 62 + p * 190;
    barre.replaceChildren(
      ...[
        ['accordo', esiti[0], 'var(--gold)'],
        ['fotoni', esiti[1], 'var(--campo)'],
      ].flatMap(([t, p, c], i) => [
        scritta(58, 13 + i * 14, t, {'text-anchor': 'end'}),
        el('rect', {
          x: X(0),
          y: 7 + i * 14,
          width: 190,
          height: 8,
          fill: 'none',
          stroke: 'var(--line-2)',
          'stroke-width': 0.4,
        }),
        p === null ? '' : el('rect', {x: X(0), y: 7 + i * 14, width: 190 * p, height: 8, fill: c, 'fill-opacity': 0.8}),
        p === null
          ? ''
          : scritta(X(0) + 4, 13 + i * 14, `${inCifre(p * 100, 1)}%`, {'text-anchor': 'start', fill: 'var(--deep)'}),
      ]),
      el('line', {
        x1: X(0.75),
        x2: X(0.75),
        y1: 4,
        y2: 34,
        stroke: 'var(--bright)',
        'stroke-width': 0.7,
        'stroke-dasharray': '2 1.5',
      }),
      scritta(X(0.75) + 4, 42, 'limite degli accordi, 75%', {'text-anchor': 'end'}),
    );
    const v = ok.filter(Boolean).length;
    nota.textContent = `Questo accordo vince con ${v} coppie di domande su 4. ${v === 3 ? 'È il massimo possibile.' : 'Cambiando una risposta si arriva a 3.'}${esiti[1] === null ? '' : ` I fotoni hanno vinto il ${inCifre(esiti[1] * 100, 1)} per cento delle partite; la previsione è 85,4.`}`;
  };
  mostra();
  return pannello(
    h('div', {}, tasti, griglia, barre),
    [
      tasto('Mille partite con l’accordo', () => {
        esiti[0] = partite(1000, accordo(r));
        mostra();
      }),
      tasto(
        'Mille partite con i fotoni',
        () => {
          esiti[1] = partite(1000, fotoni);
          mostra();
        },
        true,
      ),
    ],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        'Tocca le risposte per cambiare l’accordo. Gli accordi possibili sono sedici, e si possono provare tutti. I fotoni sono simulati al calcolatore con le probabilità della meccanica quantistica: il programma conosce entrambe le domande, cosa che ad Anna e Bruno è vietata.',
      ),
    ],
  );
}
