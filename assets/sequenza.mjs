// The sequence: shape, checks on what comes from outside, times, steps of the practice.
export let REP, GLIFI, FAMIGLIE, SCHEDE;
export const DRSTI = {N: ['nāsāgre', 'punta del naso'], B: ['bhrūmadhye', 'fra le sopracciglia'], P: ['pādayoragre', 'dita dei piedi'], H: ['hastāgre', 'mano'], L: ['pārśva', 'di lato'], U: ['ūrdhvā', 'in alto'], A: ['aṅguṣṭhamadhye', 'pollici'], V: ['nābhicakre', 'ombelico']};
const indice = new Map();
export const asana = k => indice.get(k);
export async function carica(base = 'assets/') {
  const [r, g, s] = await Promise.all(['repertorio.json', 'glifi.json', 'schede.json'].map(async f => { const x = await fetch(base + f); if (!x.ok) throw new Error(f); return x.json(); }));
  REP = r.asana; FAMIGLIE = r.famiglie; GLIFI = g; for (const x of Object.values(g.g)) { x.a = disteso(x.a); if (x.b) x.b = disteso(x.b); } SCHEDE = s; REP.forEach(a => indice.set(a.k, a));
}
// Paths are stored in hundredths of a unit, relative to the end of the segment before; here they become M, L, C, Z.
function disteso(d) {
  let x = 0, y = 0;
  return d.replace(/([mlcz])([^mlcz]*)/g, (_, c, r) => {
    if (c === 'z') return 'Z';
    const n = r.match(/-?\d+/g).map(Number), passo = c === 'c' ? 6 : 2, out = [];
    for (let i = 0; i < n.length; i += passo) { for (let j = 0; j < passo; j += 2) out.push((x + n[i + j]) / 100, (y + n[i + j + 1]) / 100); x += n[i + passo - 2]; y += n[i + passo - 1]; }
    return c.toUpperCase() + out.join(' ');
  });
}
const testo = (v, max) => typeof v === 'string' ? v.normalize('NFC').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '').slice(0, max) : '';
const numero = (v, min, max, altro) => { const x = Number(v); return Number.isFinite(x) ? Math.min(max, Math.max(min, x)) : altro; };
export const voce = k => ({k, r: 5, u: 'r', f: '', l: asana(k)?.d ? '2' : 'n', n: ''});
export const vuota = () => ({v: 1, titolo: 'Nuova sequenza', sottotitolo: '', autore: '', epigrafe: '', fonte: '', nota: '', ritmo: 5, sezioni: [{t: 'Prima parte', n: 1, x: '', a: []}]});
// Everything read from a file, a link or the browser passes from here.
export function pulita(d) {
  if (!d || typeof d !== 'object' || !Array.isArray(d.sezioni)) return null;
  let resto = 600;
  const sezioni = d.sezioni.slice(0, 40).map(s => ({t: testo(s?.t, 120), n: Math.round(numero(s?.n, 1, 108, 1)), x: testo(s?.x, 1000),
    a: (Array.isArray(s?.a) ? s.a : []).filter(a => a && indice.has(a.k) && resto-- > 0).map(a => {
      const u = ['r', 'v', 'm'].includes(a.u) ? a.u : 'r';
      return {k: a.k, u, r: u === 'v' ? 1 : u === 'm' ? numero(a.r, .5, 90, 1) : Math.round(numero(a.r, 1, 300, 5)), f: u === 'v' ? (a.f === 'e' ? 'e' : 'i') : '', l: ['n', '2', 'd', 's'].includes(a.l) ? a.l : 'n', n: testo(a.n, 600)};
    })}));
  return {v: 1, titolo: testo(d.titolo, 120) || 'Senza titolo', sottotitolo: testo(d.sottotitolo, 200), autore: testo(d.autore, 120), epigrafe: testo(d.epigrafe, 800), fonte: testo(d.fonte, 200), nota: testo(d.nota, 2000), ritmo: numero(d.ritmo, 2, 20, 5), sezioni: sezioni.length ? sezioni : vuota().sezioni};
}
export const secondi = (a, ritmo) => (a.u === 'm' ? a.r * 60 : a.u === 'v' ? ritmo / 2 : a.r * ritmo) * (a.l === '2' ? 2 : 1);
export const secondiSezione = (s, ritmo) => s.n * s.a.reduce((t, a) => t + secondi(a, ritmo), 0);
export const totale = q => q.sezioni.reduce((t, s) => t + secondiSezione(s, q.ritmo), 0);
export const quante = q => q.sezioni.reduce((t, s) => t + s.a.length, 0);
export function durata(s) {
  if (!s) return '0 min';
  if (s < 60) return Math.round(s) + ' s';
  const m = Math.round(s / 60);
  return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + m % 60 + ' min' : '');
}
const dec = x => String(x).replace('.', ',');
export const LATI = {n: '', 2: 'due lati', d: 'destra', s: 'sinistra'};
export const tempo = a => a.u === 'v' ? (a.f === 'e' ? 'espira' : 'inspira') : a.u === 'm' ? dec(a.r) + ' min' : a.r + (a.r === 1 ? ' respiro' : ' respiri');
export const dettaglio = a => tempo(a) + (a.l === 'n' ? '' : ' · ' + LATI[a.l]);
// The steps of the guided practice: repetitions and sides one after the other.
export function passi(q) {
  const out = [];
  q.sezioni.forEach(s => { for (let g = 1; g <= s.n; g++) s.a.forEach(a => (a.l === '2' ? ['d', 's'] : [a.l]).forEach(l => out.push({a, l, s, g, sec: secondi({...a, l}, q.ritmo)}))); });
  return out;
}
