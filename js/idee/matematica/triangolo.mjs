// Centottanta gradi, a una condizione.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {cursore, scritta, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Che la somma degli angoli di un triangolo sia di 180 gradi è fra le prime nozioni di geometria che si apprendono. La dimostrazione è breve, e contiene un passaggio che per duemila anni i matematici considerarono insoddisfacente.',
  {titolo: 'La dimostrazione'},
  'Sia ABC un triangolo. Per il vertice C si tracci la retta parallela al lato AB. Attorno a C, dalla parte del triangolo, si formano tre angoli adiacenti che insieme costituiscono un angolo piatto, ossia 180 gradi. Quello intermedio è l’angolo del triangolo in C.',
  'Gli altri due sono riconducibili agli angoli in A e in B. Il lato AC interseca due rette parallele e forma con esse angoli uguali, perciò l’angolo a sinistra di C è uguale a quello in A. Per la stessa ragione, considerando il lato BC, l’angolo a destra è uguale a quello in B.',
  {
    conclusione:
      'I tre angoli adiacenti in C sono dunque uguali a quelli in A, in C e in B, e la loro somma è di 180 gradi. Poiché sul triangolo non è stata formulata alcuna ipotesi, il risultato è valido per tutti i triangoli.',
  },
  {esperimento: true},
  {titolo: 'I corollari'},
  'Si dice corollario una proposizione che discende immediatamente da un teorema. In un triangolo rettangolo la somma dei due angoli acuti è di 90 gradi, essendo 90 l’ampiezza del terzo; in un triangolo equilatero ogni angolo misura 60 gradi. Un quadrilatero si suddivide mediante una diagonale in due triangoli, e la somma dei suoi angoli è di 360 gradi. In generale un poligono non intrecciato di n lati si suddivide in n − 2 triangoli, e la somma è (n − 2) · 180 gradi.',
  {titolo: 'La condizione'},
  'La dimostrazione comincia con il tracciamento della parallela per C, e nell’uguaglianza degli angoli si serve del fatto che tale parallela sia unica. Euclide aveva incluso questa proprietà fra i postulati, ossia fra le proposizioni che si chiede di ammettere senza dimostrazione. A molti essa parve troppo complessa per fungere da principio, e fino all’Ottocento si tentò di dedurla dagli altri postulati. Ogni tentativo introduceva tacitamente un’ipotesi equivalente.',
  'Nella prima metà dell’Ottocento Lobačevskij e Bolyai adottarono il procedimento opposto: ammisero che per un punto passassero più parallele e ne svilupparono le conseguenze. Ne risultò una geometria inconsueta e in apparenza priva di contraddizioni, nella quale la somma degli angoli di un triangolo è inferiore a 180 gradi. Nel 1868 Eugenio Beltrami mostrò come rappresentarla mediante oggetti della geometria ordinaria, cosicché un’eventuale contraddizione della nuova geometria implicherebbe una contraddizione dell’antica.',
  {
    conclusione:
      'Il modello risolve la questione. Una conseguenza degli altri assiomi dovrebbe essere vera in ogni modello che li soddisfi. Nel disco rappresentato sopra gli altri assiomi sono tutti verificati, mentre il postulato delle parallele è falso. Il postulato è dunque indipendente dagli altri, e la somma di 180 gradi ne richiede l’assunzione esplicita.',
  },
  {titolo: 'I triangoli sulla superficie terrestre'},
  'Su una superficie sferica lo scarto è di segno opposto. A partire dal Polo Nord si scenda all’equatore lungo un meridiano, si percorra un quarto dell’equatore e si ritorni al Polo: il triangolo così descritto ha tre angoli retti, per una somma di 270 gradi. Anche in un triangolo tracciato su un terreno la somma supera i 180 gradi, ma lo scarto è troppo piccolo per essere rilevato da uno strumento.',
]);

export const nesso = traduci([
  'Nella chiusura dell’Ashtanga da Sarvāṅgāsana si raggiungono Halāsana, Karṇapīḍāsana, Ūrdhva Padmāsana e Piṇḍāsana senza abbandonare l’appoggio sulle spalle, come corollari di una sola posizione.',
  'Anche in questo caso è necessaria una condizione preliminare, poiché due delle quattro posizioni richiedono il loto. Le āsana della Haṭhapradīpikā sono invece accostabili agli assiomi, in quanto il testo le presenta insieme e quasi nessuna ne prepara un’altra dell’elenco.',
]);

export const fonti = traduci([
  [
    'Non-Euclidean geometry, MacTutor, Università di St Andrews',
    'https://mathshistory.st-andrews.ac.uk/HistTopics/Non-Euclidean_geometry/',
  ],
  [
    'Eugenio Beltrami, MacTutor, Università di St Andrews',
    'https://mathshistory.st-andrews.ac.uk/Biographies/Beltrami/',
  ],
]);

/* ---------- the angles of a triangle on three surfaces ---------- */
export const angoloEquilatero = (l, geo) =>
  geo === 'piano'
    ? Math.PI / 3
    : geo === 'sfera'
      ? Math.acos(Math.cos(l) / (1 + Math.cos(l)))
      : Math.acos(Math.cosh(l) / (1 + Math.cosh(l)));
export function esperimento() {
  const GEO = [
    ['piano', tr`Piano`],
    ['sfera', tr`Sfera`],
    ['disco', tr`Disco iperbolico`],
  ];
  const svg = el('svg', {
    viewBox: '0 0 260 150',
    class: 'few',
    role: 'img',
    'aria-label': tr`Un triangolo e i suoi angoli`,
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const scelta = h('div', {class: 'chips', role: 'group', 'aria-label': tr`Superficie`});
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
    nota.textContent = tr`A ${A.v}°, B ${B.v}°, C ${180 - A.v - B.v}°. Nel vertice C i tre angoli sono adiacenti lungo la parallela e formano un angolo di 180 gradi.`;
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
    nota.textContent = tr`Triangolo con tre lati uguali. La somma degli angoli è di ${inCifre(tot, 1)} gradi: ${inCifre(Math.abs(tot - 180), 1)} ${geo === 'sfera' ? tr`in più` : tr`in meno`} rispetto a un triangolo del piano. Al ridursi delle dimensioni la differenza tende a zero.`;
  };
  const A = cursore(tr`Angolo in A`, {min: 20, max: 100, v: 62, mostra: x => `${x}°`, cambia: () => mostra()});
  const B = cursore(tr`Angolo in B`, {min: 20, max: 70, v: 44, mostra: x => `${x}°`, cambia: () => mostra()});
  const L = cursore(tr`Dimensione`, {min: 5, max: 100, passo: 1, v: 70, mostra: x => `${x}%`, cambia: () => mostra()});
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
        tr`La sfera è vista dal polo, con l’equatore come contorno. Il disco è uno dei modelli introdotti da Beltrami, nel quale le rette sono archi perpendicolari al bordo. Entrambe le rappresentazioni conservano gli angoli.`,
      ),
    ],
  );
}
