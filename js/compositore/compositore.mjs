// The composer: it joins the state to the parts that draw it, and offers the other pages two ways in.
import * as stato from './stato.mjs';
import {avviaTavolo, disegnaTavolo, intestazione} from './tavolo.mjs';
import {avviaMateriali, disegnaArchivio} from './materiali.mjs';
import {avviaDocumento, apriScheda, disegnaDocumento, fermaGuida, schedaAperta, seguiIlTesto} from './documento.mjs';
import {caricaPreferenze, creaPdf} from './pannelli/anteprima.mjs';
import {avviaTrascinamento} from './trascina.mjs';
import {$, schermoStretto} from '../interfaccia/dom.mjs';
import {alCambioVista, vistaAttiva} from '../interfaccia/vista.mjs';
import {sequenzaDa} from '../contenuti/blocchi.mjs';
import {tr} from '../nucleo/lingua.mjs';

/* ---------- ways in ---------- */
export const apriBlocco = b => stato.apri(sequenzaDa(b));
export function praticaOra(b) {
  apriBlocco(b);
  location.hash = '#componi';
  apriPratica();
}
function apriPratica() {
  apriScheda('pratica');
  vaiArea('documento');
  allarga(true);
}

/* ---------- drawing ---------- */
function disegna() {
  const tavolo = $('tavolo');
  const y = tavolo.scrollTop;
  disegnaTavolo();
  tavolo.scrollTop = y;
  intestazione();
  disegnaDocumento();
  disegnaArchivio();
}
const AGGIORNA = {
  tutto: () => {
    if (vistaAttiva() === 'componi') disegna();
  },
  righe: () => {
    disegnaTavolo();
    intestazione();
  },
  testo: () => {
    intestazione();
    seguiIlTesto();
  },
  salvato: () => {
    $('salvato').textContent = stato.salvata()
      ? tr`Salvato nel browser`
      : tr`Il browser non permette di salvare: scarica il file`;
  },
};

// On a narrow screen one of the three areas is shown: studio, sequenza, documento.
function vaiArea(nome) {
  $('componi').dataset.area = nome;
  document.querySelectorAll('.areas-bar button').forEach(b => b.setAttribute('aria-pressed', b.dataset.area === nome));
}
function allarga(largo) {
  document.body.dataset.largo = largo;
  $('largo').textContent = largo ? tr`Torna alla sequenza` : tr`Allarga`;
}

function scorciatoie(e) {
  const scrive = /^(INPUT|TEXTAREA)$/.test(e.target.tagName);
  if (!(e.ctrlKey || e.metaKey) || vistaAttiva() !== 'componi' || scrive) return;
  const tasto = e.key.toLowerCase();
  if (tasto !== 'z' && tasto !== 'y') return;
  e.preventDefault();
  if (tasto === 'y' || e.shiftKey) stato.ripeti();
  else stato.annulla();
}

export function avviaCompositore() {
  stato.carica();
  caricaPreferenze();
  stato.osserva(che => AGGIORNA[che]());
  avviaMateriali({vaiArea});
  avviaDocumento();
  avviaTavolo({
    alTocco: () => {
      if (schedaAperta() === 'partitura') disegnaDocumento();
      else apriScheda('asana');
      if (schermoStretto()) vaiArea('documento');
    },
  });
  avviaTrascinamento({vaiArea});
  $('pdf').onclick = () => {
    creaPdf();
    apriScheda('anteprima');
  };
  $('pratica').onclick = apriPratica;
  $('largo').onclick = () => allarga(document.body.dataset.largo !== 'true');
  document.querySelectorAll('.areas-bar button').forEach(b => {
    b.onclick = () => vaiArea(b.dataset.area);
  });
  addEventListener('keydown', scorciatoie);
  alCambioVista((vista, {area}) => {
    if (vista !== 'componi') {
      fermaGuida();
      return;
    }
    if (area) vaiArea(area);
    disegna();
  });
}
