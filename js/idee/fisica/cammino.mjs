// La strada più rapida.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre, conArticolo} from '../../nucleo/testo.mjs';
import {cursore, tasto, scritta, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Un bagnino scorge al largo una persona in difficoltà, in posizione laterale rispetto alla torretta. Il percorso rettilineo, pur essendo il più breve, richiede un tempo maggiore del necessario, dal momento che sulla sabbia la corsa procede a sette metri al secondo e il nuoto a due soltanto: conviene pertanto prolungare il tratto sulla spiaggia e ridurre quello in acqua. La luce che passa dall’aria all’acqua obbedisce al medesimo criterio, e il punto in cui il raggio si piega è quello che rende minimo il tempo complessivo.',
  {esperimento: true},
  {titolo: 'Da Erone a Fermat'},
  'Per la riflessione l’idea è antica. Già Erone di Alessandria osservò che il raggio riflesso segue il cammino più breve fra quelli che toccano lo specchio. Lo si riconosce sostituendo al punto di arrivo la sua immagine speculare: ogni spezzata acquista la lunghezza di una linea che attraversa lo specchio, e la più breve di tali linee è il segmento rettilineo, che forma con lo specchio angoli uguali.',
  'Nel passaggio dall’aria all’acqua il criterio della lunghezza minima fallisce, giacché il raggio si piega mentre il cammino più breve è rettilineo. Nel 1662 Pierre de Fermat propose di sostituire alla lunghezza il tempo, supponendo che nell’acqua la luce procedesse più lentamente; nessuno strumento dell’epoca consentiva di verificarlo.',
  {titolo: 'La dimostrazione'},
  'Sia dato un punto di partenza nell’aria e un punto di arrivo nell’acqua, situato più a destra, e siano v₁ e v₂ le velocità della luce nei due mezzi. Si indichino con i e con r gli angoli che il raggio forma con la verticale rispettivamente nell’aria e nell’acqua, e con C il punto di attraversamento della superficie.',
  'Si sposti C verso destra di un tratto piccolissimo s. Il percorso nell’aria si allunga di s · sin i, poiché dello spostamento conta soltanto la componente diretta lungo il raggio; quello nell’acqua si accorcia, per la stessa ragione, di s · sin r. All’aumento di tempo s · sin i / v₁ si contrappone la diminuzione s · sin r / v₂. Quando prevale la diminuzione è vantaggioso proseguire lo spostamento, quando prevale l’aumento conviene invertirlo; nel punto di tempo minimo le due quantità si equivalgono:',
  {formula: 'sin i / v₁  =  sin r / v₂'},
  {
    conclusione:
      'Il punto così individuato è unico. Al procedere di C verso destra l’angolo i aumenta e r diminuisce, cosicché il primo membro cresce mentre il secondo decresce, e l’uguaglianza può verificarsi una sola volta. Poiché prima di quel punto il tempo diminuisce e dopo aumenta, si tratta di un minimo. L’uguaglianza trovata è la legge della rifrazione, che Snell aveva stabilito per via sperimentale nel 1621.',
  },
  'Nell’acqua la luce procede 1,33 volte più lentamente che nell’aria. Un raggio con incidenza di 45 gradi prosegue a 32, e a ciò si deve l’apparenza spezzata di un cucchiaio immerso in un bicchiere.',
  {titolo: 'L’interpretazione ondulatoria'},
  'Enunciato in questi termini, il principio parrebbe attribuire alla luce un’intenzione. Una spiegazione si ottiene dalla natura ondulatoria: la luce percorre tutti i cammini, e nel punto di arrivo le onde si sovrappongono. In prossimità del cammino più rapido un piccolo spostamento lascia il tempo quasi invariato, cosicché molte onde giungono in fase e si rinforzano; lontano da esso cammini vicini richiedono tempi diversi, le creste si sovrappongono alle valli e i contributi si annullano.',
  'Il ragionamento presuppone soltanto che il tempo sia quasi costante nell’intorno del cammino percorso. Tale condizione si realizza di solito in corrispondenza di un minimo, ma con determinati specchi concavi si realizza in corrispondenza di un massimo, e la luce segue ugualmente quel cammino. Un principio analogo consente di descrivere l’intera meccanica e costituisce la premessa del [[noether|teorema di Noether]].',
]);

export const nesso = traduci([
  'La lettura di questa sequenza la descrive come un cammino in uno spazio di angoli. Fra due posizioni i cammini possibili sono infiniti, e la composizione consiste nel selezionarne uno, come nel caso del bagnino.',
  'Per la luce il criterio è unico, ed è il tempo. Per il corpo concorrono la fatica, il carico sulle ginocchia e il ritmo del respiro, senza che sia definita una sola grandezza da rendere minima; fino a che questa manca, qualificare una transizione come «la più naturale» equivale a esprimere una preferenza.',
]);

export const fonti = traduci([
  ['Voce «Fermat’s principle», Wikipedia', 'https://en.wikipedia.org/wiki/Fermat%27s_principle'],
  ['K. Brown, Stationary Paths, MathPages', 'https://www.mathpages.com/rr/s3-04/3-04.htm'],
  ['A Brief Survey of the History of the Calculus of Variations', 'https://arxiv.org/pdf/math/0402357'],
]);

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
    'aria-label': tr`Un raggio che passa dall’aria all’acqua e il tempo richiesto al variare del punto di ingresso`,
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
      scritta(254, 51, tr`aria`, {'text-anchor': 'end'}),
      scritta(6, 66, tr`acqua`, {'text-anchor': 'start'}),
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
      scritta(128, 156, tr`tempo del percorso, per ogni punto di ingresso`),
    );
    const pc = (t / tm - 1) * 100;
    nota.textContent =
      pc < 0.005
        ? tr`È il cammino più rapido. Il rapporto sin i / sin r vale ${inCifre(si / sr, 2)}, quanto il rapporto fra le due velocità.`
        : tr`Questo cammino richiede un tempo superiore al minimo ${conArticolo('del', pc, pc < 1 ? 2 : 1)} per cento. Il rapporto sin i / sin r è ${sr < 1e-6 ? tr`infinito` : inCifre(si / sr, 2)}, quello fra le velocità ${inCifre(n, 2)}.`;
  };
  const X = cursore(tr`Punto di ingresso`, {
    min: 30,
    max: 226,
    passo: 0.5,
    v: 128,
    mostra: x => `${inCifre((x - 30) / 1.96)}%`,
    cambia: () => mostra(),
  });
  const N = cursore(tr`Velocità in aria rispetto all’acqua`, {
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
        tr`Individua il più rapido`,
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
        tr`Al valore 1 corrispondono due mezzi uguali, per i quali il cammino più rapido è rettilineo. Per l’acqua il valore è 1,33, per il diamante 2,42.`,
      ),
    ],
  );
}
