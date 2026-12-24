// The start: data first, then the parts of the site, then the page that the address asks for.
import {$} from './interfaccia/dom.mjs';
import {avviaTema} from './interfaccia/tema.mjs';
import {avviaCambioLingua} from './interfaccia/cambio-lingua.mjs';
import {caricaRepertorio} from './nucleo/repertorio.mjs';
import {caricaCaratteri} from './stampa/caratteri.mjs';
import {caricaMeccanica} from './letture/calcolo.mjs';
import {avviaCompositore} from './compositore/compositore.mjs';
import * as home from './pagine/home.mjs';
import {avviaRepertorio} from './pagine/repertorio.mjs';
import {avviaSequenze} from './pagine/sequenze.mjs';
import {avviaLezioni} from './pagine/lezioni.mjs';
import {avviaIdee} from './pagine/idee.mjs';
import {atlante} from './pagine/letture.mjs';
import {vaiAllIndirizzo} from './pagine/instradamento.mjs';

// Another site could show this one inside its own page and lead the reader to press something without knowing it. The
// security policy of a page written in HTML cannot forbid it, so a page shown in that way does not start.
function mostratoDaAltri() {
  if (window.top === window) return false;
  try {
    return window.top.location.origin !== location.origin;
  } catch {
    return true;
  }
}

async function avvia() {
  if (mostratoDaAltri()) {
    $('cornice').hidden = false;
    return;
  }
  avviaTema(home.misura);
  avviaCambioLingua();
  await home.caricaApertura();
  await Promise.all([caricaRepertorio(), caricaCaratteri(), caricaMeccanica()]);
  avviaCompositore();
  home.avviaHome();
  atlante();
  avviaIdee();
  avviaRepertorio();
  avviaSequenze();
  avviaLezioni();
  addEventListener('hashchange', vaiAllIndirizzo);
  document.body.dataset.pronto = 'si';
  await vaiAllIndirizzo();
}
avvia().catch(e => {
  console.error(e);
  $('guasto').hidden = false;
});
