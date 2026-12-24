// Sequences that travel: inside a link, or as a file.
import {pulita} from './sequenza.mjs';

const MASSIMO_LINK = 60_000; // characters accepted from an address
const MASSIMO_TESTO = 1_000_000; // bytes accepted once expanded
const MASSIMO_FILE = 2_000_000;

export async function inLink(q) {
  const compresso = new Blob([JSON.stringify(q)]).stream().pipeThrough(new CompressionStream('deflate-raw'));
  const byte = new Uint8Array(await new Response(compresso).arrayBuffer());
  let binario = '';
  for (const x of byte) binario += String.fromCharCode(x);
  const testo = btoa(binario).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `${location.href.split('#')[0]}#sequenza=${testo}`;
}

/** The sequence carried by a link, or null. Reading stops as soon as the text grows beyond the limit. */
export async function daLink(testo) {
  if (testo.length > MASSIMO_LINK) return null;
  try {
    const byte = Uint8Array.from(atob(testo.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    const lettore = new Blob([byte]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
    const parti = [];
    let letti = 0;
    for (;;) {
      const {done, value} = await lettore.read();
      if (done) break;
      letti += value.length;
      if (letti > MASSIMO_TESTO) return null;
      parti.push(value);
    }
    return pulita(JSON.parse(await new Blob(parti).text()));
  } catch {
    return null;
  }
}

export async function daFile(file) {
  if (file.size >= MASSIMO_FILE) return null;
  try {
    return pulita(JSON.parse(await file.text()));
  } catch {
    return null;
  }
}

export const nomeFile = titolo =>
  (
    titolo
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^A-Za-z0-9]+/g, '_')
      .replace(/^_|_$/g, '') || 'sequenza'
  ).slice(0, 60);

// Another way to save, where the page that hosts the site offers one: it answers true when it has taken the file.
let altraVia = null;
export const salvaAttraverso = via => {
  altraVia = via;
};

export async function scarica(nome, blob) {
  if (await altraVia?.(nome, blob)) return;
  const a = document.createElement('a');
  const indirizzo = URL.createObjectURL(blob);
  a.href = indirizzo;
  a.download = nome;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(indirizzo), 30_000);
}
