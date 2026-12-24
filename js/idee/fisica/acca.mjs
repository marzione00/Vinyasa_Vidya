// Il teorema H e la freccia del tempo.
import {h, el, quieto} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {cursore, tasto, scritta, anima, pannello} from '../strumenti.mjs';

export const testo = [
  'Una goccia d’inchiostro si diffonde nell’acqua, e nessuno l’ha mai vista raccogliersi di nuovo. Le leggi che muovono le molecole, però, funzionano altrettanto bene al contrario: il filmato di un urto fra due palle da biliardo, proiettato all’indietro, mostra un altro urto possibile. Come può una folla di eventi reversibili procedere sempre nello stesso verso? Nel 1872 Ludwig Boltzmann ritenne di averlo dimostrato.',
  {titolo: 'Una quantità chiamata H'},
  'Si consideri un gas nel quale ogni molecola possiede una certa energia, e a ogni urto due molecole si ridistribuiscono la somma delle loro. Si chiami f(a) la frazione di molecole che hanno energia a. Con queste frazioni Boltzmann costruì una quantità:',
  {formula: 'H  =  somma di f(a) · ln f(a), su tutte le energie a'},
  'H è alta quando le molecole si concentrano su poche energie e bassa quando si distribuiscono su molte. Cambiata di segno, è una misura dell’entropia.',
  {esperimento: true},
  {titolo: 'L’ipotesi'},
  'Si prenda un tipo di urto, quello in cui due molecole di energia a e b escono con energie c e d. Quanti ne avvengono in un secondo? Boltzmann suppose che il loro numero sia proporzionale al prodotto f(a) · f(b), come se le due molecole si incontrassero per caso, senza alcun legame precedente. Gli urti inversi, da c e d verso a e b, sono allora proporzionali a f(c) · f(d). La costante di proporzionalità k è la stessa, perché ogni urto si può percorrere nei due versi.',
  {titolo: 'La dimostrazione'},
  'Si indichino con p il prodotto f(a) · f(b) e con q il prodotto f(c) · f(d). A conti fatti f(a) e f(b) diminuiscono con velocità k(p − q), e f(c) e f(d) aumentano con la stessa velocità. Se q è maggiore di p accade il contrario, e il segno ne tiene conto.',
  'Quando una frazione f cresce di una quantità piccolissima s, il termine f · ln f cresce di s(ln f + 1). Qui due frazioni calano e due crescono della stessa quantità, quindi gli 1 si cancellano e restano i logaritmi. La somma di due logaritmi è il logaritmo del prodotto. La velocità con cui H cambia, per effetto di questo tipo di urti, risulta',
  {formula: '−k (p − q)(ln p − ln q)'},
  {
    conclusione:
      'Il logaritmo cresce insieme al numero a cui si applica, perciò p − q e ln p − ln q hanno sempre lo stesso segno. Il loro prodotto è positivo oppure nullo, e il contributo, che porta il segno meno, è negativo oppure nullo. Vale per ogni tipo di urto, e dunque per la somma: H può soltanto diminuire o restare ferma.',
  },
  'Resta ferma quando p = q per ogni urto, cioè quando il prodotto f(a) · f(b) dipende soltanto dalla somma a + b. Le funzioni con questa proprietà sono gli esponenziali. Il gas in equilibrio ha poche molecole di energia alta e molte di energia bassa, secondo la curva disegnata nell’esperimento, che porta i nomi di Maxwell e Boltzmann.',
  {titolo: 'Due obiezioni'},
  'Nel 1876 Josef Loschmidt fece notare che, invertendo in un istante tutte le velocità, il gas ripercorrerebbe la propria storia e H salirebbe. Le leggi degli urti lo consentono, quindi da sole non possono garantire una discesa. Il tasto «Inverti» compie l’operazione. La crescita è possibile perché, dopo l’inversione, le molecole che stanno per urtarsi si sono già incontrate, e il prodotto f(a) · f(b) ne conta male gli urti. L’ipotesi del caso vale per le molecole prima dell’incontro e fallisce per le stesse molecole dopo. La direzione del tempo era entrata da lì.',
  'Vent’anni dopo Ernst Zermelo ricordò un teorema di Poincaré: un sistema isolato ripassa, prima o poi, vicino allo stato di partenza. Boltzmann rispose che si tratta di aspettare un tempo smisurato.',
  'Il teorema si legge oggi come un’affermazione sulla probabilità. H può risalire, e con venti molecole lo fa di continuo. In un bicchiere d’acqua, che ne contiene circa 10²⁵, una risalita visibile richiederebbe un’attesa senza paragone con l’età dell’universo. Chi tentasse di provocarla scegliendo le molecole una per una incontrerebbe [[diavolo|un altro ostacolo]].',
];

export const nesso = [
  'La sequenza sale fino a Vṛkṣāsana e finisce in Śavāsana, con il baricentro al 6 per cento della statura. La si direbbe un sistema che scivola verso l’equilibrio.',
  'Un corpo sdraiato ne è lontanissimo. Mantiene trentasette gradi, consuma ossigeno, tiene separate sostanze che da sole si mescolerebbero. L’entropia aumenta soprattutto nella stanza, a cui il corpo cede calore. Il riposo della pratica e quello della termodinamica hanno in comune il nome.',
];

export const fonti = [
  [
    'J. Uffink, Boltzmann’s Work in Statistical Physics, Stanford Encyclopedia of Philosophy',
    'https://plato.stanford.edu/entries/statphys-Boltzmann/',
  ],
  [
    'H. R. Brown, W. Myrvold, Boltzmann’s H-theorem, its limitations, and the birth of (fully) statistical mechanics',
    'https://arxiv.org/pdf/0809.1304',
  ],
];

/* ---------- collisions, and collisions played backwards ---------- */
// Two molecules share the sum of their energies, every way of sharing being equally likely: a collision and its inverse have the same probability.
export function gas(n, media = 4, caso = Math.random) {
  const e = new Int32Array(n).fill(media);
  const conta = new Map([[media, n]]);
  const storia = [];
  let indietro = false;
  const metti = (i, v) => {
    conta.set(e[i], conta.get(e[i]) - 1);
    e[i] = v;
    conta.set(v, (conta.get(v) || 0) + 1);
  };
  const H = () => {
    let s = 0;
    for (const c of conta.values()) if (c) s += (c / n) * Math.log(c / n);
    return s;
  };
  const urta = k => {
    for (let q = 0; q < k; q++) {
      if (indietro) {
        const u = storia.pop();
        if (!u) {
          indietro = false;
          return;
        }
        metti(u[0], u[2]);
        metti(u[1], u[3]);
      } else {
        const i = Math.floor(caso() * n);
        let j = Math.floor(caso() * (n - 1));
        if (j >= i) j++;
        const s = e[i] + e[j];
        const a = Math.floor(caso() * (s + 1));
        storia.push([i, j, e[i], e[j]]);
        metti(i, a);
        metti(j, s - a);
      }
    }
  };
  return {
    e,
    conta,
    H,
    urta,
    inverti() {
      indietro = !indietro;
    },
    get indietro() {
      return indietro;
    },
    get urti() {
      return storia.length;
    },
  };
}
export const Hmin = m => m * Math.log(m) - (m + 1) * Math.log(m + 1);
export function esperimento() {
  const TAGLIE = [20, 100, 500, 3000];
  const svg = el('svg', {
    viewBox: '0 0 260 118',
    class: 'few',
    role: 'img',
    'aria-label': 'Quante molecole hanno ciascuna energia e l’andamento di H',
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const M = 4;
  const FONDO = Hmin(M);
  let g;
  let n;
  let traccia;
  let ferma = null;
  let svolta = [];
  const mostra = () => {
    const Y = v => 14 + ((0.05 - v) / (0.05 - FONDO * 1.16)) * 88;
    const tx = i => 134 + (i / Math.max(240, traccia.length - 1)) * 120;
    const curva = Array.from({length: 21}, (_, a) => (M / (M + 1)) ** a / (M + 1));
    const alto = Math.max(0.24, ...[...g.conta.values()].map(c => c / n));
    svg.replaceChildren(
      ...curva.map((_, a) => {
        const p = (g.conta.get(a) || 0) / n;
        return el('rect', {
          x: 8 + a * 5.4,
          y: 100 - (p / alto) * 86,
          width: 4.4,
          height: (p / alto) * 86,
          fill: 'var(--campo)',
          'fill-opacity': 0.75,
        });
      }),
      el('path', {
        d: curva
          .map((p, a) => `${a ? 'L' : 'M'}${(10.2 + a * 5.4).toFixed(1)} ${(100 - (p / alto) * 86).toFixed(1)}`)
          .join(''),
        fill: 'none',
        stroke: 'var(--gold)',
        'stroke-width': 0.9,
        'stroke-dasharray': '2 1.5',
      }),
      el('line', {x1: 6, x2: 124, y1: 100, y2: 100, stroke: 'var(--line-2)', 'stroke-width': 0.5}),
      scritta(64, 109, 'energia della molecola'),
      scritta(64, 9, 'quante molecole'),
      el('line', {
        x1: 134,
        x2: 254,
        y1: Y(FONDO),
        y2: Y(FONDO),
        stroke: 'var(--gold)',
        'stroke-width': 0.6,
        'stroke-dasharray': '2 1.5',
      }),
      ...svolta.map(i =>
        el('line', {x1: tx(i), x2: tx(i), y1: 14, y2: 102, stroke: 'var(--muted)', 'stroke-width': 0.5}),
      ),
      el('path', {
        d: traccia.map((v, i) => `${i ? 'L' : 'M'}${tx(i).toFixed(1)} ${Y(v).toFixed(1)}`).join(''),
        fill: 'none',
        stroke: 'var(--campo)',
        'stroke-width': 1.3,
        'stroke-linejoin': 'round',
      }),
      scritta(194, 9, 'H'),
      scritta(194, 109, 'urti'),
    );
    const v = traccia.at(-1);
    nota.textContent = g.indietro
      ? `Le velocità sono state invertite: gli stessi urti si ripetono al contrario e H risale. Ora vale ${inCifre(v, 2)}.`
      : `${inCifre(n)} molecole, ${inCifre(g.urti)} urti. H vale ${inCifre(v, 2)}; all’equilibrio, con molte molecole, ${inCifre(FONDO, 2)}.`;
  };
  const nuovo = () => {
    ferma?.();
    ferma = null;
    n = TAGLIE[N.v];
    g = gas(n, M);
    traccia = [g.H()];
    svolta = [];
    mostra();
  };
  const corri = () => {
    ferma?.();
    const k = Math.max(1, Math.round(n / 40));
    let resta = 240;
    const passo = () => {
      const era = g.indietro;
      g.urta(k);
      traccia.push(g.H());
      if (era && !g.indietro) {
        svolta.push(traccia.length - 1);
        resta = Math.min(resta, 90);
      }
      return --resta > 0;
    };
    if (quieto()) {
      while (passo());
      return mostra();
    }
    ferma = anima(svg, () => {
      const via = passo();
      mostra();
      return via;
    });
  };
  const N = cursore('Molecole', {min: 0, max: 3, v: 2, mostra: i => inCifre(TAGLIE[i]), cambia: () => nuovo()});
  nuovo();
  return pannello(
    svg,
    [
      N.host,
      tasto('Fai urtare', () => corri(), true),
      tasto('Inverti le velocità', () => {
        if (g.urti) {
          g.inverti();
          svolta.push(traccia.length - 1);
          corri();
        }
      }),
      tasto('Ricomincia', nuovo),
    ],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        'All’inizio tutte le molecole hanno energia 4. In oro la distribuzione di equilibrio e il valore di H che le corrisponde. Dopo l’inversione il gas torna allo stato iniziale e poi riprende a urtare a caso.',
      ),
    ],
  );
}
