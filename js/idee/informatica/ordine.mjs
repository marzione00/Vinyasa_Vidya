// Mettere in ordine ciò che dipende.
import {h, quieto} from '../../interfaccia/dom.mjs';
import {glifo} from '../../interfaccia/figure.mjs';
import {SCHEDE, asana} from '../../nucleo/repertorio.mjs';
import {voce} from '../../nucleo/sequenza.mjs';
import {tasto, anima} from '../strumenti.mjs';

export const testo = [
  'Per vestirsi occorre infilare i calzini prima delle scarpe e la camicia prima della giacca, mentre fra calzini e camicia l’ordine è indifferente. Un piano di studi, il montaggio di un mobile e la costruzione di un edificio pongono lo stesso problema con centinaia di voci. Alla fine degli anni Cinquanta le grandi opere di ingegneria avevano reti di attività così estese che ordinarle a mano era diventato un lavoro a sé. Nel 1962 A. B. Kahn pubblicò un algoritmo che lo affida al calcolatore.',
  'Qui le voci sono le āsana e i vincoli sono le preparazioni indicate nelle schede. Scelta una posizione, si raccolgono le sue preparazioni, le preparazioni delle preparazioni e così via, e si chiede un ordine nel quale ciascuna arrivi dopo quelle che richiede.',
  {esperimento: true},
  {titolo: 'Il procedimento'},
  'Accanto a ogni posizione si scrive quante preparazioni le mancano. Quelle con il numero zero sono pronte. Se ne esegue una e si abbassa di uno il numero di tutte quelle che la richiedevano. Qualcuna arriverà a zero e diventerà pronta a sua volta. Si continua finché ce ne sono.',
  {
    codice: [
      'pronte ← posizioni senza preparazioni',
      'finché pronte non è vuoto:',
      '    p ← togli la prima da pronte',
      '    scrivi p',
      '    per ogni q preparata da p:',
      '        mancanti[q] ← mancanti[q] − 1',
      '        se mancanti[q] = 0: aggiungi q a pronte',
      'se resta qualcuno: c’è un cerchio',
    ].join('\n'),
  },
  {titolo: 'Perché non si blocca'},
  'Una posizione viene scritta soltanto quando tutte le sue preparazioni sono già state scritte, e l’ordine ottenuto è quindi corretto. Resta il dubbio che a un certo punto nessuna sia pronta e alcune siano ancora in attesa.',
  'Si supponga che accada. Ogni posizione in attesa ne ha almeno un’altra che le manca, anch’essa in attesa. Si parta da una qualunque e si risalga a una che le manca, poi da questa a una che manca a lei, senza smettere. Le posizioni sono in numero finito e la risalita non termina mai, perciò prima o poi si passa di nuovo per una già visitata.',
  {
    conclusione:
      'Il cammino da quella posizione a sé stessa è un cerchio: la prima richiede la seconda, la seconda la terza, l’ultima la prima. Se le dipendenze non contengono cerchi il blocco è impossibile e l’algoritmo le ordina tutte. Se si blocca, invece, un cerchio c’è, e il procedimento lo ha appena scoperto.',
  },
  {titolo: 'Due esempi dalle schede'},
  'Per Kapotāsana le posizioni da ordinare sono diciotto e l’algoritmo le sistema senza incontrare ostacoli. Per Padmāsana non riesce a cominciare. Le schede indicano che Sukhāsana prepara Baddha Koṇāsana e che Baddha Koṇāsana prepara Sukhāsana. Per chi pratica la reciprocità è sensata, perché ognuna delle due posizioni aiuta l’altra. Un programma ha bisogno che qualcuno decida da quale delle due entrare.',
  'Ogni posizione e ogni legame vengono esaminati una volta sola, e il lavoro cresce in proporzione al loro numero. Per questo l’algoritmo si trova dappertutto, dai fogli di calcolo, che devono sapere in che ordine aggiornare le celle, ai programmi che installano altri programmi.',
];

export const nesso = [
  'La sequenza che si ottiene si può aprire nel compositore. Rispetta le preparazioni e ignora tutto il resto: durata, compensazioni, riposo, transizioni.',
  'Va presa come un’ossatura. Quando più posizioni sono pronte insieme l’algoritmo ne sceglie una per comodità, e chi compone può scegliere con criteri migliori.',
];

export const fonti = [
  [
    'A. B. Kahn, Topological sorting of large networks, Communications of the ACM, 1962',
    'https://doi.org/10.1145/368996.369025',
  ],
];

/* ---------- Kahn on the preparations of the cards ---------- */
export function antenati(k) {
  const s = new Set();
  const p = [k];
  while (p.length) {
    const x = p.pop();
    if (!s.has(x)) {
      s.add(x);
      p.push(...(SCHEDE[x].p ?? []));
    }
  }
  return s;
}
export function kahn(insieme) {
  // [states]: after each step, the order so far and how many preparations each one still lacks
  const v = [...insieme].reverse();
  const manca = new Map(v.map(k => [k, (SCHEDE[k].p ?? []).filter(p => insieme.has(p)).length]));
  const pronte = v.filter(k => !manca.get(k));
  const ordine = [];
  const stati = [{ordine: [], manca: new Map(manca), pronte: [...pronte]}];
  while (pronte.length) {
    const p = pronte.shift();
    ordine.push(p);
    for (const q of v) {
      if ((SCHEDE[q].p ?? []).includes(p)) {
        manca.set(q, manca.get(q) - 1);
        if (!manca.get(q)) pronte.push(q);
      }
    }
    stati.push({ordine: [...ordine], manca: new Map(manca), pronte: [...pronte]});
  }
  return {stati, ordine, resto: v.filter(k => !ordine.includes(k)), v};
}
export function esperimento({apri}) {
  const METE = ['hanumanasana', 'pincha-mayurasana', 'kapotasana', 'padmasana'];
  const griglia = h('ol', {class: 'kahn'});
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const scelta = h('div', {class: 'chips', role: 'group', 'aria-label': 'Posizione da preparare'});
  let r;
  let n = 0;
  let meta;
  let ferma = null;
  const crea = tasto('Apri nel compositore', () => {
    apri({titolo: `Verso ${asana(meta).n}`, sezioni: [{t: 'Preparazione', n: 1, x: '', a: r.ordine.map(voce)}]});
    location.hash = '#componi';
  });
  const mostra = () => {
    const st = r.stati[n];
    const fine = n === r.stati.length - 1;
    griglia.replaceChildren(
      ...r.v.map(k => {
        const i = st.ordine.indexOf(k);
        const m = st.manca.get(k);
        const stato = i >= 0 ? 'done' : !m ? 'ready' : fine ? 'stuck' : 'wait';
        return h(
          'li',
          {class: stato + (k === meta ? ' goal' : '')},
          glifo(k, true),
          h('span', {class: 'who'}, asana(k).n),
          h('span', {class: 'how'}, i >= 0 ? `${i + 1}ª` : !m ? 'pronta' : m === 1 ? 'manca 1' : `mancano ${m}`),
        );
      }),
    );
    crea.disabled = !fine || !!r.resto.length;
    const u = st.ordine.at(-1);
    nota.textContent =
      !n && !fine
        ? `Per ${asana(meta).n} servono ${r.v.length - 1} posizioni, contando le preparazioni delle preparazioni. Pronte: ${st.pronte.length}.`
        : !fine
          ? `Passo ${n}: ${asana(u).n}. Pronte: ${st.pronte.length ? st.pronte.map(k => asana(k).n).join(', ') : 'nessuna'}.`
          : r.resto.length
            ? cerchio()
            : `Fatto: ${r.ordine.length} posizioni in ordine, ciascuna dopo le proprie preparazioni.`;
  };
  const cerchio = () => {
    let k = r.resto[0];
    const via = [];
    while (!via.includes(k)) {
      via.push(k);
      k = SCHEDE[k].p.find(p => r.resto.includes(p));
    }
    const c = via.slice(via.indexOf(k));
    return `Nessuna posizione è pronta: l’algoritmo ${n ? 'si ferma' : 'non può cominciare'}, e ne restano ${r.resto.length}. C’è un cerchio: ${c.map((x, i) => `${asana(x).n} richiede ${asana(c[(i + 1) % c.length]).n}`).join(', ')}.`;
  };
  const scegli = k => {
    ferma?.();
    meta = k;
    r = kahn(antenati(k));
    n = 0;
    scelta.replaceChildren(
      ...METE.map(q => h('button', {type: 'button', 'aria-pressed': q === k, onclick: () => scegli(q)}, asana(q).n)),
    );
    mostra();
  };
  scegli(METE[0]);
  return h(
    'div',
    {},
    h('div', {class: 'controls'}, scelta),
    h('div', {class: 'stagebox flat'}, griglia),
    nota,
    h(
      'div',
      {class: 'controls'},
      tasto(
        'Un passo',
        () => {
          ferma?.();
          if (n < r.stati.length - 1) {
            n++;
            mostra();
          }
        },
        true,
      ),
      tasto('Fino in fondo', () => {
        ferma?.();
        if (quieto()) {
          n = r.stati.length - 1;
          return mostra();
        }
        let a = 1;
        ferma = anima(griglia, d => {
          a += d;
          if (a > 0.45) {
            a = 0;
            if (n < r.stati.length - 1) {
              n++;
              mostra();
            }
          }
          return n < r.stati.length - 1;
        });
      }),
      tasto('Da capo', () => {
        ferma?.();
        n = 0;
        mostra();
      }),
      crea,
    ),
  );
}

// A drawing centred on a point.
