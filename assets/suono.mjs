// Plays a sequence as a melody: soft tones over a held fifth. Nothing is loaded; the browser makes the sound.
let ctx = null, corrente = null;
const hz = m => 440 * 2 ** ((m - 69) / 12);
const contesto = () => { ctx ??= new AudioContext(); if (ctx.state === 'suspended') ctx.resume(); return ctx; };
function tono(m, da, dura, forza, dove) {
  for (const [k, g] of [[1, 1], [2, .28], [3, .09]]) { const o = ctx.createOscillator(), a = ctx.createGain(); o.frequency.value = hz(m) * k; a.gain.setValueAtTime(.0001, da); a.gain.exponentialRampToValueAtTime(forza * g, da + .04); a.gain.exponentialRampToValueAtTime(forza * g * .4, da + Math.max(.08, dura * .8)); a.gain.exponentialRampToValueAtTime(.0001, da + dura + .35); o.connect(a).connect(dove); o.start(da); o.stop(da + dura + .4); }
}
export function tocca(m, dura = 1.4) { try { contesto(); const u = ctx.createGain(); u.gain.value = .5; u.connect(ctx.destination); tono(m, ctx.currentTime + .01, dura, .16, u); } catch { /* no sound here */ } }
export function ferma() { if (!corrente) return; const c = corrente; corrente = null; clearTimeout(c.t); try { c.u.gain.cancelScheduledValues(ctx.currentTime); c.u.gain.setTargetAtTime(0, ctx.currentTime, .06); setTimeout(() => c.u.disconnect(), 500); } catch { /* already silent */ } c.fine?.(); }
export function suona(mel, {battuta = .42, nota, fine} = {}) {
  ferma(); contesto(); const u = ctx.createGain(); u.gain.value = .5; u.connect(ctx.destination); const io = corrente = {u, fine, t: 0}; let i = 0, quando = ctx.currentTime + .08;
  const bordone = d => { tono(45, quando, d, .05, u); tono(52, quando, d, .035, u); };
  const passo = () => { if (corrente !== io) return; if (i >= mel.length) return ferma(); const x = mel[i], d = x.b * battuta; if (i % 6 === 0) bordone(Math.min(6, mel.slice(i, i + 6).reduce((s, y) => s + y.b, 0) * battuta)); tono(x.m, quando, d, .15, u); nota?.(i); i++; quando += d; io.t = setTimeout(passo, Math.max(0, (quando - ctx.currentTime - .06) * 1000)); };
  passo();
}
export const suonando = () => !!corrente;
