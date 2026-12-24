// The guided practice: one figure at a time, with the breaths counted.
import {h, glifo} from './dom.mjs';
import {passi, asana, LATI, tempo, durata} from './sequenza.mjs';
import {preferenza, ricorda} from './archivio.mjs';
export function pratica(host, q) {
  const P = passi(q); let i = 0, t = 0, via = 0, ultimo = 0, suono = preferenza('suono', false), blocco = null, audio = null;
  const nota = f => { if (!suono) return; try { audio ??= new AudioContext(); const o = audio.createOscillator(), g = audio.createGain(), x = audio.currentTime; o.frequency.value = f; g.gain.setValueAtTime(.0001, x); g.gain.exponentialRampToValueAtTime(.18, x + .02); g.gain.exponentialRampToValueAtTime(.0001, x + 1.4); o.connect(g).connect(audio.destination); o.start(x); o.stop(x + 1.5); } catch { suono = false; } };
  if (!P.length) { host.replaceChildren(h('p', {class: 'empty'}, 'La sequenza è vuota: aggiungi qualche āsana dal repertorio.')); return {ferma() {}}; }
  const stand = h('span', {class: 'stand'}), ora = h('p', {class: 'now'}), conta = h('p', {class: 'count', 'aria-live': 'off'}), riga = h('i'), poi = h('p', {class: 'next'}), nt = h('p'), dove = h('p', {class: 'eyebrow'});
  const avvia = h('button', {type: 'button', class: 'primary', onclick: () => via ? ferma() : parti()}, 'Comincia');
  const mostra = () => {
    const p = P[i], z = asana(p.a.k), n = P[i + 1]; stand.replaceChildren(glifo(p.a.k, true));
    dove.textContent = p.s.t + (p.s.n > 1 ? `, ${p.g} di ${p.s.n}` : ''); ora.textContent = z.n + (p.l === 'd' || p.l === 's' ? ', ' + LATI[p.l] : ''); nt.textContent = p.a.n; nt.hidden = !p.a.n;
    poi.textContent = n ? 'Poi: ' + asana(n.a.k).n + (n.l === 'd' || n.l === 's' ? ', ' + LATI[n.l] : '') : 'È l’ultima posizione.'; segna();
  };
  const segna = () => {
    const p = P[i], a = p.a; riga.style.width = Math.min(100, t / p.sec * 100) + '%';
    if (a.u === 'v') conta.textContent = tempo(a);
    else if (a.u === 'm') { const r = Math.ceil(p.sec - t); conta.textContent = `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`; }
    else { const x = t / q.ritmo, n = Math.min(a.r, Math.floor(x) + 1); conta.textContent = `Respiro ${n} di ${a.r}` + (via ? (x % 1 < .5 ? ' · inspira' : ' · espira') : ''); }
  };
  const vai = n => { if (n < 0 || n >= P.length) return; i = n; t = 0; mostra(); };
  const giro = x => { if (!via) return; t += Math.min(1, (x - ultimo) / 1000); ultimo = x; if (t >= P[i].sec) { if (i === P.length - 1) { ferma(); conta.textContent = 'Fine della sequenza'; nota(262); return; } vai(i + 1); nota(P[i].a.u === 'v' ? 392 : 523); } else segna(); via = requestAnimationFrame(giro); };
  const parti = () => { if (i === P.length - 1 && t >= P[i].sec) vai(0); ultimo = performance.now(); avvia.textContent = 'Pausa'; nota(523); via = requestAnimationFrame(giro); navigator.wakeLock?.request('screen').then(b => { blocco = b; if (!via) b.release(); }, () => {}); };
  const ferma = () => { cancelAnimationFrame(via); via = 0; avvia.textContent = 'Riprendi'; blocco?.release?.(); blocco = null; segna(); };
  const spunta = h('input', {type: 'checkbox', id: 'suono', onchange: e => { suono = e.target.checked; ricorda('suono', suono); nota(523); }}); spunta.checked = suono;
  host.replaceChildren(h('div', {class: 'practice'}, stand, h('div', {}, dove, ora, conta, h('div', {class: 'bar'}, riga), h('div', {class: 'tools'}, h('button', {type: 'button', onclick: () => vai(i - 1)}, 'Precedente'), avvia, h('button', {type: 'button', onclick: () => vai(i + 1)}, 'Successiva')), nt, poi,
    h('p', {}, h('label', {for: 'suono'}, h('span', {}, spunta, ' Un suono al cambio di posizione'))), h('p', {class: 'note'}, `${P.length} passaggi, ${durata(P.reduce((s, p) => s + p.sec, 0))}. Una pratica guidata da uno schermo non sostituisce un insegnante.`))));
  mostra(); return {ferma};
}
