// The sequences kept in this browser, the files and the links that carry one.
import {CHIAVE} from './config.mjs';
import {pulita} from './sequenza.mjs';
const K = CHIAVE + '-sequenze', leggi = (k, altro) => { try { return JSON.parse(localStorage.getItem(k)) ?? altro; } catch { return altro; } };
export const scrivi = (k, v) => { try { localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); return true; } catch { return false; } };
export const preferenza = (k, altro) => leggi(CHIAVE + '-' + k, altro);
export const ricorda = (k, v) => scrivi(CHIAVE + '-' + k, JSON.stringify(v));
export function tutte() {
  const d = leggi(K, {}), out = new Map();
  if (d && typeof d === 'object') for (const [id, x] of Object.entries(d)) { const q = pulita(x?.q); if (q) out.set(id, {q, t: Number(x.t) || 0}); }
  return out;
}
export const salva = m => scrivi(K, Object.fromEntries(m));
export const nuovoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const passa = async (b, tubo) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(tubo)).arrayBuffer());
export async function inLink(q) {
  const b = await passa(new TextEncoder().encode(JSON.stringify(q)), new CompressionStream('deflate-raw')); let t = ''; for (const x of b) t += String.fromCharCode(x);
  return location.href.split('#')[0] + '#sequenza=' + btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export async function daLink(t) {
  if (t.length > 60000) return null;
  try {
    const b = Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)), r = new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(), parti = []; let n = 0;
    for (;;) { const {done, value} = await r.read(); if (done) break; n += value.length; if (n > 1e6) return null; parti.push(value); }
    return pulita(JSON.parse(await new Blob(parti).text()));
  } catch { return null; }
}
export const nomeFile = t => (t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'sequenza').slice(0, 60);
export async function scarica(nome, blob) {
  const d = await scarica.via?.(nome, blob); if (d) return;       // other ways to save, where the page offers them
  const a = document.createElement('a'), u = URL.createObjectURL(blob); a.href = u; a.download = nome; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 30000);
}
