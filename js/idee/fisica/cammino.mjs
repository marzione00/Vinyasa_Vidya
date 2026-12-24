// La strada più rapida.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {cursore, tasto, scritta, pannello} from '../strumenti.mjs';

export const testo = [
  'Un bagnino vede una persona in difficoltà al largo, spostata di lato rispetto alla sua torretta. Potrebbe raggiungerla in linea retta, ed è la strada più corta. Sulla sabbia però corre a sette metri al secondo e in acqua ne nuota due. Gli conviene allungare il tratto di corsa e abbreviare quello a nuoto, entrando in mare un poco più avanti. La luce che passa dall’aria all’acqua si comporta allo stesso modo, e il punto in cui si piega è quello che le fa guadagnare più tempo.',
  {esperimento: true},
  {titolo: 'Da Erone a Fermat'},
  'Per gli specchi l’idea è antica. Erone di Alessandria osservò che la luce, riflettendosi, prende la via più corta fra quelle che toccano lo specchio. Per vederlo si sostituisce il punto di arrivo con la sua immagine dall’altra parte. Ogni strada spezzata diventa lunga quanto una strada che attraversa lo specchio, e la più corta è la retta, che forma con lo specchio angoli uguali.',
  'Quando la luce entra nell’acqua si piega, e la via più corta sarebbe invece diritta. Nel 1662 Pierre de Fermat propose di sostituire la lunghezza con il tempo, supponendo che nell’acqua la luce andasse più lenta. Nessuno era allora in grado di misurarlo.',
  {titolo: 'La dimostrazione'},
  'La luce parte da un punto nell’aria e arriva a un punto nell’acqua, più a destra. Va veloce v₁ sopra la superficie e v₂ sotto. Si chiami i l’angolo che il raggio forma con la verticale nell’aria, r quello che forma nell’acqua, e C il punto in cui attraversa la superficie.',
  'Si sposti C verso destra di un tratto piccolissimo s. Il percorso nell’aria si allunga di s · sin i, perché soltanto la parte dello spostamento diretta lungo il raggio conta. Quello nell’acqua si accorcia, per la stessa ragione, di s · sin r. Il tempo perso è s · sin i / v₁, quello guadagnato s · sin r / v₂. Se il guadagno prevale conviene spostarsi ancora, se prevale la perdita conviene tornare indietro. Nel punto più rapido le due quantità sono uguali:',
  {formula: 'sin i / v₁  =  sin r / v₂'},
  {
    conclusione:
      'Un punto simile è uno solo. Spostando C verso destra l’angolo i aumenta e r diminuisce: il primo membro cresce, il secondo cala, e possono incontrarsi una volta sola. Prima di quel punto conviene avanzare, dopo conviene arretrare, dunque lì il tempo è minimo. L’uguaglianza trovata è la legge della rifrazione, che Snell aveva scoperto con le misure nel 1621.',
  },
  'Nell’acqua la luce è 1,33 volte più lenta che nell’aria. Un raggio che arriva a 45 gradi prosegue a 32, e un cucchiaio nel bicchiere sembra spezzato.',
  {titolo: 'Come fa la luce a saperlo'},
  'Detta così, la legge sembra attribuire alla luce un’intenzione. La spiegazione viene dalle onde. La luce percorre tutte le strade, e in arrivo le onde si sommano. Vicino alla strada più rapida un piccolo spostamento lascia il tempo quasi invariato, perciò molte onde arrivano insieme, cresta su cresta, e si rinforzano. Lontano da essa strade vicine impiegano tempi diversi, le creste cadono sulle valli e si cancellano.',
  'Il ragionamento chiede soltanto che il tempo sia quasi costante attorno alla strada percorsa. Di solito questo accade in un minimo. Con certi specchi concavi accade in un massimo, e la luce segue quella strada senza difficoltà. La meccanica intera si può descrivere con un principio analogo, dal quale nasce il [[noether|teorema di Noether]].',
];

export const nesso = [
  'La lettura di questa sequenza la descrive come un cammino in uno spazio di angoli. Fra due posizioni i cammini possibili sono infiniti, e chi compone ne sceglie uno, come il bagnino.',
  'Per la luce il criterio è unico, il tempo. Per il corpo contano insieme la fatica, il rischio per le ginocchia, il ritmo del respiro. Finché manca una sola grandezza da rendere minima, dire che una transizione è «la più naturale» esprime una preferenza.',
];

export const fonti = [
  ['Voce «Fermat’s principle», Wikipedia', 'https://en.wikipedia.org/wiki/Fermat%27s_principle'],
  ['K. Brown, Stationary Paths, MathPages', 'https://www.mathpages.com/rr/s3-04/3-04.htm'],
  ['A Brief Survey of the History of the Calculus of Variations', 'https://arxiv.org/pdf/math/0402357'],
];

/* ---------- the quickest way across the surface ---------- */
const TERRA_A = [30, 12];
const MARE_B = [226, 100];
const RIVA = 56;
const tempoVia = (x, n) =>
  Math.hypot(x - TERRA_A[0], RIVA - TERRA_A[1]) + n * Math.hypot(MARE_B[0] - x, MARE_B[1] - RIVA);
const seni = x => [
  (x - TERRA_A[0]) / Math.hypot(x - TERRA_A[0], RIVA - TERRA_A[1]),
  (MARE_B[0] - x) / Math.hypot(MARE_B[0] - x, MARE_B[1] - RIVA),
];
export function rapido(n) {
  let a = TERRA_A[0];
  let b = MARE_B[0];
  for (let i = 0; i < 60; i++) {
    const x = (a + b) / 2;
    const [i1, r] = seni(x);
    if (i1 < n * r) a = x;
    else b = x;
  }
  return (a + b) / 2;
}
export const viaggio = {tempo: tempoVia, seni};
export function esperimento() {
  const svg = el('svg', {
    viewBox: '0 0 260 160',
    class: 'few',
    role: 'img',
    'aria-label': 'Un raggio che passa dall’aria all’acqua e il tempo che impiega al variare del punto di ingresso',
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const mostra = () => {
    const x = X.v;
    const n = N.v;
    const m = rapido(n);
    const t = tempoVia(x, n);
    const tm = tempoVia(m, n);
    const su = Math.max(tempoVia(30, n), tempoVia(226, n));
    const Y = q => 146 - ((tempoVia(q, n) - tm) / (su - tm)) * 32;
    const [si, sr] = seni(x);
    const curva = Array.from({length: 99}, (_, i) => {
      const q = 30 + i * 2;
      return `${i ? 'L' : 'M'}${q} ${Y(q).toFixed(1)}`;
    }).join('');
    svg.replaceChildren(
      el('rect', {x: 0, y: RIVA, width: 260, height: 52, fill: 'var(--campo)', 'fill-opacity': 0.12}),
      el('line', {x1: 0, x2: 260, y1: RIVA, y2: RIVA, stroke: 'var(--edge)', 'stroke-width': 0.6}),
      scritta(254, 51, 'aria', {'text-anchor': 'end'}),
      scritta(6, 66, 'acqua', {'text-anchor': 'start'}),
      el('line', {
        x1: x,
        x2: x,
        y1: RIVA - 26,
        y2: RIVA + 26,
        stroke: 'var(--muted)',
        'stroke-width': 0.5,
        'stroke-dasharray': '2 2',
      }),
      el('polyline', {
        points: `${TERRA_A} ${x},${RIVA} ${MARE_B}`,
        fill: 'none',
        stroke: 'var(--gold)',
        'stroke-width': 1.8,
      }),
      ...[TERRA_A, MARE_B].map(([cx, cy]) => el('circle', {cx, cy, r: 3, fill: 'var(--bright)'})),
      el('path', {d: curva, fill: 'none', stroke: 'var(--campo)', 'stroke-width': 1}),
      el('circle', {cx: x, cy: Y(x), r: 2.6, fill: 'var(--bright)', stroke: 'var(--campo)'}),
      scritta(128, 156, 'tempo del percorso, per ogni punto di ingresso'),
    );
    const pc = (t / tm - 1) * 100;
    nota.textContent =
      pc < 0.005
        ? `È la strada più rapida. Il rapporto sin i / sin r vale ${inCifre(si / sr, 2)}, quanto il rapporto fra le due velocità.`
        : `Questa strada richiede il ${inCifre(pc, pc < 1 ? 2 : 1)} per cento di tempo in più della più rapida. Il rapporto sin i / sin r vale ${sr < 1e-6 ? 'infinito' : inCifre(si / sr, 2)}, quello fra le velocità ${inCifre(n, 2)}.`;
  };
  const X = cursore('Punto di ingresso', {
    min: 30,
    max: 226,
    passo: 0.5,
    v: 128,
    mostra: x => `${inCifre((x - 30) / 1.96)}%`,
    cambia: () => mostra(),
  });
  const N = cursore('Velocità in aria rispetto all’acqua', {
    min: 1,
    max: 2.5,
    passo: 0.01,
    v: 1.33,
    mostra: x => inCifre(x, 2),
    cambia: () => mostra(),
  });
  X.host.querySelector('input').step = 'any';
  mostra();
  return pannello(
    svg,
    [
      X.host,
      N.host,
      tasto(
        'Trova la più rapida',
        () => {
          X.metti(rapido(N.v));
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
        'Con il valore 1 i due mezzi sono uguali e la strada più rapida è la retta. Per l’acqua il valore è 1,33, per il diamante 2,42.',
      ),
    ],
  );
}
