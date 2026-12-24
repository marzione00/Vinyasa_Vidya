// What a sequence lacks: preparations, counterposes, sides, a final rest. The remarks come from the cards.
import {SCHEDE, asana} from './repertorio.mjs';
import {quante} from './sequenza.mjs';
import {secondi, totale} from './tempi.mjs';
import {tr} from './lingua.mjs';

const RIPOSI = [
  'balasana',
  'paschimottanasana',
  'apanasana',
  'savasana',
  'supta-matsyendrasana',
  'uttanasana',
  'padahastasana',
  'adho-mukha-svanasana',
];
const DOPO = 4; // a counterpose is expected within this many places
const LUNGA = 600; // seconds after which a sequence should end with a rest

// Asanas that prepare more than three others are simple enough to need no preparation.
let prepara = null;
function semplice(k) {
  if (!prepara) {
    prepara = new Map();
    for (const s of Object.values(SCHEDE)) for (const x of s.p ?? []) prepara.set(x, (prepara.get(x) ?? 0) + 1);
  }
  return (prepara.get(k) ?? 0) > 3;
}

// e: {a, s, i, sec, x, z}: entry, part, place, seconds, cautions of the card, asana.
function mancaPreparazione(e, prima) {
  const serve = SCHEDE[e.a.k].p;
  if (!serve || e.a.u === 'v') return false;
  const impegnativa = e.x.includes('i') || (e.x.length > 1 && !semplice(e.a.k));
  if (!impegnativa) return false;
  const preparata = prima.some(p => serve.includes(p.a.k));
  const parente = p => p.z.f === e.z.f && (SCHEDE[p.a.k].p ?? []).some(k => serve.includes(k));
  return !preparata && !prima.some(parente);
}
function mancaCompenso(e, dopo) {
  const compensi = SCHEDE[e.a.k].q;
  const inversione = e.x.includes('i');
  const forte = e.x.includes('e') || (inversione && e.x.includes('c'));
  const tenuta = e.a.u === 'm' || (e.a.u === 'r' && e.a.r > 2);
  if (!compensi || !forte || !tenuta) return false;
  const continua = dopo[0]?.x.includes(inversione ? 'i' : 'e');
  const flessione = p => !inversione && /[fi]/.test(p.x) && !p.x.includes('e');
  const compensa = p => compensi.includes(p.a.k) || RIPOSI.includes(p.a.k) || flessione(p);
  return !continua && !dopo.some(compensa);
}
function contaLati(fila) {
  const lati = new Map();
  for (const e of fila) {
    if (!e.z.d) continue;
    const l = lati.get(e.a.k) ?? {d: 0, s: 0, n: 0, prima: e};
    if (e.a.l === '2') {
      l.d++;
      l.s++;
    } else l[e.a.l]++;
    lati.set(e.a.k, l);
  }
  return lati;
}

/** avvisi: [{t, k, s, i, l?, m?}], a remark and the asana that would answer it, with its place, side or minutes. */
export function analizza(q) {
  const avvisi = [];
  const tempi = new Map();
  const viste = new Set();
  const fila = q.sezioni.flatMap((s, si) =>
    s.a.map((a, i) => ({a, s: si, i, sec: secondi(a, q.ritmo) * s.n, x: SCHEDE[a.k].x ?? '', z: asana(a.k)})),
  );
  fila.forEach((e, n) => {
    const scheda = SCHEDE[e.a.k];
    tempi.set(e.z.f, (tempi.get(e.z.f) ?? 0) + e.sec);
    if (!viste.has(e.a.k) && mancaPreparazione(e, fila.slice(0, n))) {
      avvisi.push({
        t: tr`Prima di ${e.z.n} potrebbe essere necessaria una preparazione.`,
        k: scheda.p[0],
        s: e.s,
        i: e.i,
      });
    }
    viste.add(e.a.k);
    if (mancaCompenso(e, fila.slice(n + 1, n + 1 + DOPO))) {
      avvisi.push({t: tr`Dopo ${e.z.n} manca una posizione di compensazione.`, k: scheda.q[0], s: e.s, i: e.i + 1});
    }
  });
  for (const [k, l] of contaLati(fila)) {
    if (l.d === l.s) continue;
    const dove = l.d > l.s ? tr`più volte a destra` : tr`più volte a sinistra`;
    avvisi.push({t: tr`${asana(k).n} compare ${dove}.`, k, s: l.prima.s, i: l.prima.i + 1, l: l.d > l.s ? 's' : 'd'});
  }
  const ultima = fila.at(-1);
  const tot = totale(q);
  if (tot > LUNGA && ultima.a.k !== 'savasana') {
    const t = tr`La sequenza termina senza un riposo in Śavāsana.`;
    avvisi.push({t, k: 'savasana', s: ultima.s, i: ultima.i + 1, m: 5});
  }
  return {
    avvisi,
    tempi: [...tempi].sort((a, b) => b[1] - a[1]),
    tot,
    respiri: Math.round(tot / q.ritmo),
    diverse: viste.size,
    n: quante(q),
  };
}
