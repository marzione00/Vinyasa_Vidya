// The name of the site, its data folder and its limits, in one place.
export const NOME = 'Vinyāsa Vidyā';
// Prefix of what is kept in the browser. Changing it would hide the sequences already saved.
export const CHIAVE = 'vinyasa';
export const DATI = new URL('../../dati/', import.meta.url).href;
export const CARATTERI = new URL('../../caratteri/', import.meta.url).href;

export async function leggiJson(nome) {
  const risposta = await fetch(DATI + nome);
  if (!risposta.ok) throw new Error(nome);
  return risposta.json();
}
