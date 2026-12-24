// Una carta posata sul suo territorio.
import {h, el, quieto} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {cursore, tasto, anima, pannello} from '../strumenti.mjs';

export const testo = [
  'Si stenda sul pavimento di una stanza di Milano una carta della Lombardia. Un punto della carta si trova esattamente sopra il luogo che rappresenta. Si può girare la carta, spostarla, posarla di traverso: il punto cambia, e ce n’è sempre uno e uno solo. L’affermazione vale per qualunque carta esatta stesa dentro il proprio territorio, ed è un caso particolare di un teorema pubblicato da Stefan Banach nel 1922.',
  {esperimento: true},
  {titolo: 'Seguire la carta'},
  'A ogni luogo x del territorio la carta associa un altro luogo, quello che sta sotto il punto della carta che rappresenta x. Lo si chiami f(x). La stanza di Milano, per esempio, ha sulla carta un puntino, e il puntino si trova sopra una certa piastrella. Cercare un punto che stia sopra sé stesso significa cercare un luogo p per cui f(p) = p. Un punto siffatto si dice punto fisso.',
  'La proprietà che conta è la riduzione in scala. Se due luoghi distano d, i loro corrispondenti distano k · d, dove k è un numero minore di 1. In una carta 1 a 250.000 è un duecentocinquantamillesimo.',
  {titolo: 'La dimostrazione'},
  'Si parta da un luogo qualsiasi x₀ e si applichi f più volte: x₁ = f(x₀), x₂ = f(x₁), e così di seguito. Se il primo passo è lungo D, il secondo è lungo kD, il terzo k²D. I passi si accorciano in proporzione costante, e la lunghezza totale di quelli che restano dopo i primi n non supera',
  {formula: 'kⁿD + kⁿ⁺¹D + kⁿ⁺²D + …  =  kⁿD / (1 − k)'},
  'che diventa piccola quanto si vuole. I punti si addensano attorno a una posizione p. Se f avvicina i luoghi fra loro, avvicina anche i corrispondenti: quando xₙ è vicinissimo a p, f(xₙ) è vicinissimo a f(p). Ma f(xₙ) è il punto successivo, che tende anch’esso a p. Le due posizioni coincidono e f(p) = p.',
  {
    conclusione:
      'Il punto fisso è uno solo. Se ve ne fossero due, p e q, la distanza fra i loro corrispondenti dovrebbe essere k volte quella di partenza. I corrispondenti sono però p e q medesimi, e una distanza uguale a k volte sé stessa, con k minore di 1, può essere soltanto zero.',
  },
  {titolo: 'Un metodo di calcolo'},
  'La dimostrazione indica anche la strada per trovare il punto: si parte da dove si vuole e si ripete. Con una calcolatrice regolata in radianti si scriva un numero e si prema molte volte il tasto del coseno. Il risultato si stabilizza su 0,739085, qualunque fosse il numero iniziale. È il punto fisso del coseno, l’unico numero uguale al proprio coseno. Molti programmi risolvono in questo modo equazioni per le quali manca una formula.',
];

export const nesso = [
  'Un respiro lento ripetuto a lungo ha qualcosa di questo procedimento. Il corpo, a ogni ciclo, torna quasi dov’era, e lo scarto si riduce finché la posizione resta quella.',
  'L’accostamento è un’immagine. Nessuno ha misurato il fattore k di una seduta, e il torace continua comunque a muoversi.',
];

export const fonti = [
  ['K. Conrad, The Contraction Mapping Theorem', 'https://kconrad.math.uconn.edu/blurbs/analysis/contraction.pdf'],
  ['Voce «Banach fixed-point theorem», Wikipedia', 'https://en.wikipedia.org/wiki/Banach_fixed-point_theorem'],
];

/* ---------- a map laid on its territory ---------- */
export function fisso(k, a, x, y) {
  const c = k * Math.cos(a);
  const s = k * Math.sin(a);
  const d = (1 - c) ** 2 + s ** 2;
  return [((1 - c) * x - s * y) / d, ((1 - c) * y + s * x) / d];
}
export function esperimento() {
  const svg = el('svg', {
    viewBox: '0 0 260 150',
    role: 'img',
    'aria-label': 'Una carta stesa dentro il territorio che rappresenta, più volte',
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const LARGO = 200;
  const ALTO = 128;
  let ferma = null;
  const mostra = () => {
    const k = K.v / 100;
    const a = (R.v * Math.PI) / 180;
    const c = Math.abs(Math.cos(a));
    const s = Math.abs(Math.sin(a));
    const gx = LARGO / 2 - (k * (LARGO * c + ALTO * s)) / 2;
    const gy = ALTO / 2 - (k * (LARGO * s + ALTO * c)) / 2;
    const tx = (X.v / 100) * gx;
    const ty = (-X.v / 100) * gy * 0.6;
    const f = ([x, y]) => [k * (Math.cos(a) * x - Math.sin(a) * y) + tx, k * (Math.sin(a) * x + Math.cos(a) * y) + ty];
    const S = ([x, y]) => `${(130 + x).toFixed(2)},${(75 + y).toFixed(2)}`;
    const N = Math.round(P.v);
    const casa = [
      [-26, 14],
      [-26, -10],
      [-8, -26],
      [10, -10],
      [10, 14],
    ];
    const via = [
      [-90, 40],
      [-40, 30],
      [20, 44],
      [88, 20],
    ];
    const pezzi = [];
    let q = [
      [-LARGO / 2, -ALTO / 2],
      [LARGO / 2, -ALTO / 2],
      [LARGO / 2, ALTO / 2],
      [-LARGO / 2, ALTO / 2],
    ];
    let u = casa;
    let w = via;
    let p = [-LARGO / 2 + 14, -ALTO / 2 + 14];
    const passi = [p];
    for (let i = 0; i <= N; i++) {
      pezzi.push(
        el('polygon', {
          points: q.map(S).join(' '),
          fill: 'var(--campo)',
          'fill-opacity': 0.09,
          stroke: 'var(--campo)',
          'stroke-width': Math.max(0.25, 1 - i * 0.1),
        }),
        el('polyline', {
          points: w.map(S).join(' '),
          fill: 'none',
          stroke: 'var(--muted)',
          'stroke-width': Math.max(0.15, 1.4 * k ** i),
        }),
        el('polygon', {
          points: u.map(S).join(' '),
          fill: 'none',
          stroke: 'var(--ink)',
          'stroke-width': Math.max(0.15, 1.1 * k ** i),
        }),
      );
      q = q.map(f);
      u = u.map(f);
      w = w.map(f);
      if (i < N) passi.push((p = f(p)));
    }
    const z = fisso(k, a, tx, ty);
    const D = Math.hypot(passi[0][0] - z[0], passi[0][1] - z[1]);
    svg.replaceChildren(
      ...pezzi,
      el('polyline', {points: passi.map(S).join(' '), fill: 'none', stroke: 'var(--gold)', 'stroke-width': 0.8}),
      ...passi.map(r => el('circle', {cx: 130 + r[0], cy: 75 + r[1], r: 1.5, fill: 'var(--gold)'})),
      el('circle', {cx: 130 + z[0], cy: 75 + z[1], r: 3, fill: 'none', stroke: 'var(--bright)', 'stroke-width': 1}),
    );
    nota.textContent = N
      ? `Dopo ${N} ${N === 1 ? 'applicazione' : 'applicazioni'} il punto di partenza, in alto a sinistra, è arrivato al ${inCifre((100 * Math.hypot(p[0] - z[0], p[1] - z[1])) / D, 1)} per cento della distanza iniziale dal punto fisso, segnato dal cerchio.`
      : 'Il territorio con la sua casa e la sua strada. Il cerchio segna il luogo che la carta, una volta stesa, lascerà al proprio posto.';
  };
  const P = cursore('Ripetizioni', {
    min: 0,
    max: 12,
    v: 1,
    mostra: String,
    cambia: () => {
      ferma?.();
      mostra();
    },
  });
  const K = cursore('Scala', {min: 30, max: 70, v: 55, mostra: x => `${x}%`, cambia: () => mostra()});
  const R = cursore('Rotazione', {min: -60, max: 60, v: 22, mostra: x => `${x}°`, cambia: () => mostra()});
  const X = cursore('Posizione', {min: -100, max: 100, v: 60, mostra: x => String(x), cambia: () => mostra()});
  mostra();
  return pannello(
    svg,
    [
      P.host,
      K.host,
      R.host,
      X.host,
      tasto(
        'Ripeti',
        () => {
          ferma?.();
          if (quieto()) {
            P.metti(12);
            return mostra();
          }
          let a = 0;
          P.metti(0);
          mostra();
          ferma = anima(svg, d => {
            a += d;
            if (a > 0.45) {
              a = 0;
              P.metti(P.v + 1);
              mostra();
            }
            return P.v < 12;
          });
        },
        true,
      ),
    ],
    nota,
  );
}
