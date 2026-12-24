// Ogni simmetria conserva qualcosa.
import {h, el, quieto} from '../../interfaccia/dom.mjs';
import {tasto, scritta, anima, pannello} from '../strumenti.mjs';

export const testo = [
  'Energia, quantità di moto e momento angolare si studiano a scuola come tre leggi separate, ciascuna con i propri esercizi. Nel 1918 Emmy Noether dimostrò che hanno la stessa origine. Ognuna esprime il fatto che una certa operazione, compiuta sull’intero esperimento, lascia le leggi come stanno.',
  'Le operazioni sono tre. Si può ripetere l’esperimento in un altro luogo, ruotare il laboratorio, oppure aspettare domani. Se le leggi sono indifferenti al luogo si conserva la quantità di moto. Se lo sono alla direzione si conserva il momento angolare, se lo sono all’ora l’energia.',
  {esperimento: true},
  {titolo: 'Il moto come scelta fra percorsi'},
  'Serve un modo diverso di descrivere il moto. Si immagini un corpo che va da un punto a un altro in un tempo fissato, e si considerino tutti i percorsi che potrebbe seguire. A ciascuno si assegna un numero, l’azione: istante per istante si prende l’energia cinetica K meno l’energia potenziale U, e si somma il risultato lungo tutto il percorso.',
  'Il percorso seguito davvero si riconosce da una proprietà. Se lo si modifica di pochissimo, tenendo fermi gli estremi, l’azione rimane la stessa, a parte quantità trascurabili. Accade così anche sul fondo di una valle, dove un passo in qualunque direzione lascia quasi alla stessa quota. Da questa condizione si ricava la meccanica di Newton, e una regola analoga governa [[cammino|il percorso della luce]].',
  {titolo: 'La dimostrazione'},
  'Si supponga che le leggi siano indifferenti al luogo: spostando un percorso di lato di un piccolo tratto ε, tutto intero, l’azione rimane uguale.',
  'Si prenda il percorso vero e lo si modifichi in questo modo. All’inizio, in un tempo brevissimo τ, il corpo si porta di lato di ε. Prosegue poi parallelo alla strada originale. Poco prima della fine, in un altro tempo τ, vi ritorna. Gli estremi sono rimasti fermi, quindi l’azione dev’essere la stessa di prima.',
  'Si guardi dove potrebbe essere cambiata. Nel lungo tratto centrale il percorso è soltanto spostato, e per la simmetria nulla è cambiato. Restano i due raccordi. Nel primo la velocità laterale v aumenta di ε/τ, e l’energia cinetica ½mv² cresce di mv · ε/τ. Il raccordo dura τ, e l’azione cresce di mvε. Nel secondo la velocità diminuisce di altrettanto e l’azione cala di mvε, dove v è ora la velocità finale. Nei raccordi cambia un poco anche l’energia potenziale, con un contributo proporzionale a ετ che svanisce accorciandoli.',
  {formula: 'm v(inizio) · ε  −  m v(fine) · ε  =  0'},
  {
    conclusione:
      'La quantità di moto mv ha perciò lo stesso valore all’inizio e alla fine. I due istanti erano stati scelti a piacere, e dunque mv è costante lungo tutto il moto.',
  },
  {titolo: 'Rotazioni e attese'},
  'Per le rotazioni si ripete ogni passaggio. Ruotando il percorso di un angolo ε attorno a un centro, un punto a distanza r si sposta di rε, e nei raccordi compare mvr · ε, dove v è la parte della velocità perpendicolare al raggio. A conservarsi è mvr, il momento angolare.',
  'Per il tempo il percorso viene ritardato di ε, anziché spostato. Il primo raccordo dura ε in più, e questo aggiunge all’azione (K − U)ε. Il corpo però lo percorre un poco più lento, e ciò toglie 2Kε. Il bilancio è −(K + U)ε, e all’arrivo si trova lo stesso termine con il segno opposto.',
  {
    conclusione:
      'Se le leggi sono indifferenti all’ora il tratto centrale non contribuisce, i due termini si compensano, e K + U, l’energia, è la stessa all’inizio e alla fine.',
  },
  {titolo: 'Leggere il teorema al contrario'},
  'Quando una grandezza varia, una simmetria manca. Un sasso che cade acquista quantità di moto verso il basso, perché la Terra rende diversi l’alto e il basso. In orizzontale tutti i luoghi si equivalgono, e lì la quantità di moto è costante.',
  'Noether arrivò al teorema studiando la relatività generale, dove il bilancio dell’energia metteva in difficoltà David Hilbert e Felix Klein. Il suo enunciato riguarda simmetrie continue, composte di spostamenti piccoli a piacere. Lo scambio fra destra e sinistra avviene in un colpo solo e rimane fuori da questa dimostrazione.',
];

export const nesso = [
  'In Prasārita Pādottānāsana le mani si dispongono in quattro modi, mentre la schiena resta sempre flessa di 63 gradi. È un invariante, trovato confrontando le figure.',
  'Il teorema di Noether offre qualcosa di più: una ragione per cui la costanza è inevitabile. Qui la ragione è la scelta di chi ha messo in fila le quattro forme. La simmetria fra destra e sinistra, che nelle sequenze ricorre ovunque, è del tipo di cui il teorema tace.',
];

export const fonti = [
  [
    'P. J. Olver, Emmy Noether: Symmetry and Conservation, 2017',
    'https://www-users.cse.umn.edu/~olver/t_/noether-sdea.pdf',
  ],
  ['C. Quigg, Colloquium: A Century of Noether’s Theorem', 'https://arxiv.org/pdf/1902.01989v1'],
  [
    'N. Byers, E. Noether’s Discovery of the Deep Connection Between Symmetries and Conservation Laws',
    'https://arxiv.org/pdf/physics/9807044',
  ],
];

/* ---------- a body in four worlds ---------- */
export const MONDI = {
  vuoto: {
    t: 'Nessuna forza',
    f: () => [0, 0],
    U: () => 0,
    da: [-50, -20, 14, 6],
    dice: 'Tutti i luoghi, le direzioni e gli istanti si equivalgono, e ogni grandezza è costante.',
  },
  peso: {
    t: 'Peso',
    f: () => [0, -6],
    U: (x, y) => 6 * y,
    da: [-52, -34, 13, 27],
    dice: 'Alto e basso sono diversi, e la quantità di moto verticale varia. In orizzontale i luoghi si equivalgono.',
  },
  centro: {
    t: 'Centro che attrae',
    f: (x, y) => forzaCentro(x, y, 1),
    U: (x, y) => potCentro(x, y, 1),
    da: [36, 0, 0, 12],
    dice: 'Ruotando attorno al centro nulla cambia, e il momento angolare è costante. I luoghi sono diversi fra loro, e la quantità di moto varia.',
  },
  battito: {
    t: 'Centro che pulsa',
    f: (x, y, t) => forzaCentro(x, y, 1 + 0.45 * Math.sin(1.1 * t)),
    U: (x, y, t) => potCentro(x, y, 1 + 0.45 * Math.sin(1.1 * t)),
    da: [36, 0, 0, 12],
    dice: 'L’attrazione cambia da un istante all’altro, e l’energia varia. Le direzioni si equivalgono ancora, e il momento angolare è costante.',
  },
};
const KC = 7000;
const SOFT = 60;
const forzaCentro = (x, y, s) => {
  const r = (x * x + y * y + SOFT) ** 1.5;
  return [(-s * KC * x) / r, (-s * KC * y) / r];
};
const potCentro = (x, y, s) => (-s * KC) / Math.sqrt(x * x + y * y + SOFT);
export function moto(id, T = 8, passi = 1600) {
  const m = MONDI[id];
  const dt = T / passi;
  const d = ([x, y, u, v], t) => [u, v, ...m.f(x, y, t)];
  const piu = (a, b, k) => a.map((q, i) => q + k * b[i]);
  const o = [];
  let s = m.da;
  for (let i = 0; i <= passi; i++) {
    const t = i * dt;
    const [x, y, u, v] = s;
    o.push({t, x, y, g: [u, v, x * v - y * u, (u * u + v * v) / 2 + m.U(x, y, t)]});
    const a = d(s, t);
    const b = d(piu(s, a, dt / 2), t + dt / 2);
    const c = d(piu(s, b, dt / 2), t + dt / 2);
    const e = d(piu(s, c, dt), t + dt);
    s = s.map((q, j) => q + (dt / 6) * (a[j] + 2 * b[j] + 2 * c[j] + e[j]));
  }
  return o;
}
export const ampiezza = (o, i) => Math.max(...o.map(p => p.g[i])) - Math.min(...o.map(p => p.g[i]));
export function esperimento() {
  const NOMI = ['moto orizzontale, mv', 'moto verticale, mv', 'momento angolare', 'energia'];
  const svg = el('svg', {
    viewBox: '0 0 260 124',
    class: 'few',
    role: 'img',
    'aria-label': 'La traiettoria di un corpo e l’andamento di quattro grandezze',
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const chi = h('div', {class: 'chips', role: 'group', 'aria-label': 'Mondo'});
  let o;
  let ferma = null;
  let palla;
  let segni;
  const X = x => 62 + x * 0.92;
  const Y = y => 62 - y * 0.92;
  const tx = i => 134 + (i / (o.length - 1)) * 120;
  const scala = [];
  const posa = i => {
    const p = o[i];
    palla.setAttribute('cx', X(p.x));
    palla.setAttribute('cy', Y(p.y));
    segni.forEach((e, j) => {
      e.setAttribute('cx', tx(i));
      e.setAttribute('cy', scala[j](p.g[j]));
    });
  };
  const scegli = k => {
    ferma?.();
    o = moto(k);
    chi.replaceChildren(
      ...Object.entries(MONDI).map(([q, m]) =>
        h('button', {type: 'button', 'aria-pressed': q === k, onclick: () => scegli(q)}, m.t),
      ),
    );
    const v = o.filter((_, i) => i % 8 === 0);
    const righe = NOMI.map((n, j) => {
      const a = ampiezza(o, j);
      const fisso = a < 1e-3 * Math.max(1, Math.abs(o[0].g[j]));
      const min = Math.min(...o.map(p => p.g[j]));
      const y0 = 16 + j * 29;
      scala[j] = q => (fisso ? y0 + 5 : y0 + 11 - ((q - min) / a) * 14);
      return [
        scritta(134, y0 - 7, n, {'text-anchor': 'start', fill: fisso ? 'var(--campo)' : 'var(--soft)'}),
        el('path', {
          d: v.map((p, i) => `${i ? 'L' : 'M'}${tx(i * 8).toFixed(1)} ${scala[j](p.g[j]).toFixed(1)}`).join(''),
          fill: 'none',
          stroke: fisso ? 'var(--campo)' : 'var(--muted)',
          'stroke-width': fisso ? 1.6 : 0.9,
        }),
      ];
    });
    palla = el('circle', {r: 3, fill: 'var(--bright)', stroke: 'var(--campo)', 'stroke-width': 1});
    segni = NOMI.map(() => el('circle', {r: 1.8, fill: 'var(--bright)'}));
    svg.replaceChildren(
      el('rect', {x: 4, y: 4, width: 116, height: 116, fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 0.5}),
      k === 'centro' || k === 'battito'
        ? el('circle', {cx: X(0), cy: Y(0), r: 4, fill: 'var(--gold)'})
        : k === 'peso'
          ? el('path', {d: 'M112 12V28M109 24L112 28L115 24', fill: 'none', stroke: 'var(--gold)', 'stroke-width': 1.2})
          : '',
      el('path', {
        d: v.map((p, i) => `${i ? 'L' : 'M'}${X(p.x).toFixed(1)} ${Y(p.y).toFixed(1)}`).join(''),
        fill: 'none',
        stroke: 'var(--gold)',
        'stroke-width': 0.7,
        'stroke-opacity': 0.7,
      }),
      palla,
      ...righe.flat(),
      ...segni,
    );
    posa(0);
    nota.textContent = MONDI[k].dice;
  };
  const via = () => {
    ferma?.();
    let t = 0;
    if (quieto()) return posa(o.length - 1);
    ferma = anima(svg, d => {
      t += d;
      posa(Math.min(o.length - 1, Math.round((t / 8) * (o.length - 1))));
      return t < 8;
    });
  };
  scegli('peso');
  return pannello(
    svg,
    [chi, tasto('Avvia', via, true)],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        'Le linee colorate sono le grandezze che si conservano. Il momento angolare è calcolato rispetto al centro del riquadro.',
      ),
    ],
  );
}
