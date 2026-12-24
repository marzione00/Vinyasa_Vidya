// Centottanta gradi, a una condizione.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {cursore, scritta, pannello} from '../strumenti.mjs';

export const testo = [
  'Che gli angoli di un triangolo sommino a 180 gradi lo si impara presto e lo si dimentica raramente. La dimostrazione è breve e contiene un passaggio che per duemila anni ha messo a disagio i matematici.',
  {titolo: 'La dimostrazione'},
  'Sia ABC un triangolo. Per il vertice C si tracci la retta parallela al lato AB. Attorno a C, dalla parte del triangolo, si formano tre angoli affiancati che insieme riempiono mezzo giro, cioè 180 gradi. Quello di mezzo è l’angolo del triangolo in C.',
  'I due laterali si riconoscono. Il lato AC attraversa due rette parallele e forma con esse angoli uguali, perciò l’angolo a sinistra di C è uguale a quello in A. Per la stessa ragione, considerando il lato BC, quello a destra è uguale all’angolo in B.',
  {
    conclusione:
      'I tre angoli affiancati in C sono dunque quelli in A, in C e in B, e la loro somma è 180 gradi. Del triangolo non si è supposto nulla, e il risultato vale per tutti.',
  },
  {esperimento: true},
  {titolo: 'I corollari'},
  'Un corollario è una conseguenza che si raccoglie con poca fatica. In un triangolo rettangolo i due angoli acuti sommano a 90 gradi, perché l’altro ne occupa già 90. In un triangolo equilatero ogni angolo è di 60. Un quadrilatero si divide con una diagonale in due triangoli, e i suoi angoli sommano a 360. In generale un poligono di n lati senza intrecci si divide in n − 2 triangoli, e la somma è (n − 2) · 180 gradi.',
  {titolo: 'La condizione'},
  'La dimostrazione comincia tracciando la parallela per C, e nell’uguaglianza degli angoli sfrutta il fatto che ve ne sia una sola. Euclide lo aveva messo fra i postulati, cioè fra le cose che si chiede di concedere senza prova. A molti pareva troppo elaborato per un punto di partenza, e fino all’Ottocento si tentò di ricavarlo dagli altri. Ogni tentativo conteneva da qualche parte un’ipotesi equivalente introdotta senza accorgersene.',
  'Nella prima metà dell’Ottocento Lobačevskij e Bolyai seguirono la via opposta. Supposero che per un punto passassero più parallele e svilupparono le conseguenze. Ne uscì una geometria insolita e senza contraddizioni apparenti, nella quale gli angoli di un triangolo sommano a meno di 180 gradi. Nel 1868 Eugenio Beltrami mostrò come rappresentarla con oggetti della geometria ordinaria. Se quella nuova nascondesse una contraddizione, la nasconderebbe anche l’antica.',
  {
    conclusione:
      'Il modello chiude la questione. Una conseguenza degli altri assiomi dovrebbe valere in ogni modello che li soddisfa. Nel disco rappresentato qui sopra essi valgono tutti e il postulato delle parallele è falso. Il postulato non è dunque una conseguenza degli altri, e chi vuole i 180 gradi deve assumerlo.',
  },
  {titolo: 'Triangoli sulla Terra'},
  'Sulla superficie di una sfera l’eccesso va nell’altro senso. Si parta dal Polo Nord, si scenda all’equatore lungo un meridiano, si percorra un quarto dell’equatore e si torni al Polo. Il triangolo ha tre angoli retti, 270 gradi in tutto. Su un triangolo disegnato in un campo l’eccesso c’è ugualmente, ed è troppo piccolo perché uno strumento lo riveli.',
];

export const nesso = [
  'Nella chiusura dell’Ashtanga da Sarvāṅgāsana si raggiungono Halāsana, Karṇapīḍāsana, Ūrdhva Padmāsana e Piṇḍāsana senza mai lasciare l’appoggio sulle spalle, come corollari di una posizione sola.',
  'Anche qui c’è una condizione all’inizio: due di quelle quattro posizioni richiedono il loto. Le āsana della Haṭhapradīpikā somigliano piuttosto agli assiomi, perché il testo le presenta tutte insieme e quasi nessuna prepara un’altra dell’elenco.',
];

export const fonti = [
  [
    'Non-Euclidean geometry, MacTutor, Università di St Andrews',
    'https://mathshistory.st-andrews.ac.uk/HistTopics/Non-Euclidean_geometry/',
  ],
  [
    'Eugenio Beltrami, MacTutor, Università di St Andrews',
    'https://mathshistory.st-andrews.ac.uk/Biographies/Beltrami/',
  ],
];

/* ---------- the angles of a triangle on three surfaces ---------- */
export const angoloEquilatero = (l, geo) =>
  geo === 'piano'
    ? Math.PI / 3
    : geo === 'sfera'
      ? Math.acos(Math.cos(l) / (1 + Math.cos(l)))
      : Math.acos(Math.cosh(l) / (1 + Math.cosh(l)));
export function esperimento() {
  const GEO = [
    ['piano', 'Piano'],
    ['sfera', 'Sfera'],
    ['disco', 'Disco iperbolico'],
  ];
  const svg = el('svg', {
    viewBox: '0 0 260 150',
    class: 'few',
    role: 'img',
    'aria-label': 'Un triangolo e i suoi angoli',
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const scelta = h('div', {class: 'chips', role: 'group', 'aria-label': 'Superficie'});
  const TINTE = ['var(--gold)', 'var(--campo)', 'var(--bright)'];
  const G = Math.PI / 180;
  let geo = 'piano';
  const spicchio = (x, y, a, b, r, col) =>
    el('path', {
      d: `M${x} ${y}L${(x + r * Math.cos(a)).toFixed(2)} ${(y - r * Math.sin(a)).toFixed(2)}A${r} ${r} 0 0 0 ${(x + r * Math.cos(b)).toFixed(2)} ${(y - r * Math.sin(b)).toFixed(2)}Z`,
      fill: col,
      'fill-opacity': 0.75,
    });
  const piano = () => {
    const a = A.v * G;
    const b = B.v * G;
    const c = Math.PI - a - b;
    const w = Math.sin(c);
    const hh = Math.sin(a) * Math.sin(b);
    const z = Math.min(200 / w, 100 / hh);
    const base = w * z;
    const x0 = 130 - base / 2;
    const y0 = 134;
    const cx = x0 + Math.sin(b) * z * Math.cos(a);
    const cy = y0 - hh * z;
    const r = 15;
    svg.replaceChildren(
      el('line', {
        x1: 4,
        x2: 256,
        y1: cy,
        y2: cy,
        stroke: 'var(--muted)',
        'stroke-width': 0.8,
        'stroke-dasharray': '3 2',
      }),
      spicchio(x0, y0, 0, a, r, TINTE[0]),
      spicchio(x0 + base, y0, Math.PI - b, Math.PI, r, TINTE[1]),
      spicchio(cx, cy, Math.PI, Math.PI + a, r, TINTE[0]),
      spicchio(cx, cy, Math.PI + a, 2 * Math.PI - b, r, TINTE[2]),
      spicchio(cx, cy, 2 * Math.PI - b, 2 * Math.PI, r, TINTE[1]),
      el('path', {
        d: `M${x0} ${y0}H${x0 + base}L${cx} ${cy}Z`,
        fill: 'none',
        stroke: 'var(--ink)',
        'stroke-width': 1.3,
        'stroke-linejoin': 'round',
      }),
      scritta(x0 - 5, y0 + 5, 'A', {'text-anchor': 'end'}),
      scritta(x0 + base + 5, y0 + 5, 'B', {'text-anchor': 'start'}),
      scritta(cx, cy - 4, 'C'),
    );
    nota.textContent = `A ${A.v}°, B ${B.v}°, C ${180 - A.v - B.v}°. Nel vertice C i tre angoli si affiancano lungo la parallela e riempiono 180 gradi.`;
  };
  // Equilateral triangle centred in the drawing: sides are arcs of circle, both for the sphere seen from its pole and for the disk.
  const curvo = () => {
    const l = (L.v / 100) * (geo === 'sfera' ? 2 : 3.4);
    const an = angoloEquilatero(l, geo);
    const R =
      geo === 'sfera'
        ? Math.asin(Math.sin(l / 2) / Math.sin(Math.PI / 3))
        : Math.asinh(Math.sinh(l / 2) / Math.sin(Math.PI / 3));
    const r = geo === 'sfera' ? 72 * Math.tan(R / 2) : 62 * Math.tanh(R / 2);
    const P = [90, 210, 330].map(g => [130 + r * Math.cos(g * G), 76 - r * Math.sin(g * G)]);
    const corda = Math.hypot(P[0][0] - P[1][0], P[0][1] - P[1][1]);
    const piega = Math.abs(an - Math.PI / 3) / 2;
    const q = piega < 1e-4 ? 0 : corda / (2 * Math.sin(piega));
    const verso = geo === 'sfera' ? 0 : 1;
    const arco = (a, b) =>
      q ? `A${q.toFixed(2)} ${q.toFixed(2)} 0 0 ${verso} ${b[0].toFixed(2)} ${b[1].toFixed(2)}` : `L${b[0]} ${b[1]}`;
    const tot = (3 * an) / G;
    svg.replaceChildren(
      geo === 'disco'
        ? el('circle', {
            cx: 130,
            cy: 76,
            r: 62,
            fill: 'var(--campo)',
            'fill-opacity': 0.06,
            stroke: 'var(--campo)',
            'stroke-width': 0.8,
          })
        : el('circle', {
            cx: 130,
            cy: 76,
            r: 72,
            fill: 'var(--campo)',
            'fill-opacity': 0.06,
            stroke: 'var(--line-2)',
            'stroke-width': 0.6,
          }),
      el('path', {
        d: `M${P[0].map(x => x.toFixed(2)).join(' ')}${arco(P[0], P[1])}${arco(P[1], P[2])}${arco(P[2], P[0])}Z`,
        fill: 'var(--gold)',
        'fill-opacity': 0.22,
        stroke: 'var(--ink)',
        'stroke-width': 1.3,
        'stroke-linejoin': 'round',
      }),
      ...P.map((p, i) =>
        scritta(p[0] + [0, -4, 4][i], p[1] + [-4, 8, 8][i], `${inCifre(an / G, 1)}°`, {
          'text-anchor': ['middle', 'end', 'start'][i],
        }),
      ),
    );
    nota.textContent = `Triangolo con tre lati uguali. Gli angoli sommano a ${inCifre(tot, 1)} gradi: ${inCifre(Math.abs(tot - 180), 1)} ${geo === 'sfera' ? 'in più' : 'in meno'} di un triangolo del piano. Rimpicciolendolo la differenza svanisce.`;
  };
  const A = cursore('Angolo in A', {min: 20, max: 100, v: 62, mostra: x => `${x}°`, cambia: () => mostra()});
  const B = cursore('Angolo in B', {min: 20, max: 70, v: 44, mostra: x => `${x}°`, cambia: () => mostra()});
  const L = cursore('Grandezza', {min: 5, max: 100, passo: 1, v: 70, mostra: x => `${x}%`, cambia: () => mostra()});
  const mostra = () => {
    const p = geo === 'piano';
    A.host.hidden = B.host.hidden = !p;
    L.host.hidden = p;
    scelta.replaceChildren(
      ...GEO.map(([k, t]) =>
        h(
          'button',
          {
            type: 'button',
            'aria-pressed': k === geo,
            onclick: () => {
              geo = k;
              mostra();
            },
          },
          t,
        ),
      ),
    );
    p ? piano() : curvo();
  };
  mostra();
  return pannello(
    svg,
    [scelta, A.host, B.host, L.host],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        'La sfera è vista dal polo, con l’equatore come bordo. Il disco è uno dei modelli introdotti da Beltrami, e le sue rette sono archi perpendicolari al bordo. I due disegni conservano gli angoli.',
      ),
    ],
  );
}
