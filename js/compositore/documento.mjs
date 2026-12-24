// The right side of the composer: six panels over the same sequence, one at a time.
import {sequenza} from './stato.mjs';
import {avviaPratica} from './pratica.mjs';
import {pannelloAsana} from './pannelli/asana.mjs';
import {pannelloTesti} from './pannelli/testi.mjs';
import {pannelloLetture} from './pannelli/letture.mjs';
import {pannelloEquilibrio} from './pannelli/equilibrio.mjs';
import {pannelloAnteprima} from './pannelli/anteprima.mjs';
import {$} from '../interfaccia/dom.mjs';
import {schede} from '../interfaccia/schede.mjs';

const PANNELLI = {
  asana: pannelloAsana,
  testi: pannelloTesti,
  partitura: pannelloLetture,
  equilibrio: pannelloEquilibrio,
  anteprima: pannelloAnteprima,
  pratica: host => {
    guida = avviaPratica(host, structuredClone(sequenza()));
  },
};
// These panels show the whole sequence: they follow the words typed elsewhere, after a short pause.
const SEGUONO_IL_TESTO = new Set(['partitura', 'equilibrio', 'anteprima']);
const PAUSA = 350;

let scheda = 'asana';
let guida = null;
let attesa = 0;

export const schedaAperta = () => scheda;
export function fermaGuida() {
  guida?.ferma();
}
export function disegnaDocumento() {
  fermaGuida();
  guida = null;
  PANNELLI[scheda]($('pannello'));
}
export function seguiIlTesto() {
  clearTimeout(attesa);
  attesa = setTimeout(() => {
    if (SEGUONO_IL_TESTO.has(scheda)) disegnaDocumento();
  }, PAUSA);
}

let apriTasto;
export const apriScheda = nome => apriTasto(nome);
export function avviaDocumento() {
  apriTasto = schede($('schede-documento'), nome => {
    scheda = nome;
    disegnaDocumento();
  });
}
