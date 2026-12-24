// From the address to the page. Addresses are part of what the site promises: links already shared must keep working.
import {asana} from '../nucleo/repertorio.mjs';
import {pulita} from '../nucleo/sequenza.mjs';
import {daLink} from '../nucleo/scambio.mjs';
import {CAMPI, CORRISPONDENZE} from '../contenuti/corrispondenze.mjs';
import {blocco} from '../contenuti/blocchi.mjs';
import {IDEE} from '../idee/indice.mjs';
import * as stato from '../compositore/stato.mjs';
import * as azioni from '../compositore/azioni.mjs';
import {avviso} from '../interfaccia/avviso.mjs';
import {eVista, mostraVista, vistaAttiva} from '../interfaccia/vista.mjs';
import {conVinyasa, schedaAsana} from './asana.mjs';
import {eLezione, lezione} from './lezioni.mjs';
import {atlante, eLettura, lettura} from './letture.mjs';
import {paginaIdea} from './idee.mjs';
import {tr} from '../nucleo/lingua.mjs';

const ANTICHI = new Map([
  ['pratica', 'sequenze'],
  ['studia', 'lezioni'],
]); // names used by earlier versions of the site
const VOCI = {idee: 'letture', testi: 'lezioni'}; // entry of the menu, where it differs from the page

let visita = 0; // a page that arrives late must not cover the one requested after it

/* ---------- pages with a name after the hyphen: each answers false if the name is unknown ---------- */
const CON_NOME = {
  asana(k) {
    if (!asana(k)) return false;
    schedaAsana(k, {
      aggiungi() {
        azioni.aggiungi(k);
        const vedi = () => {
          location.hash = '#componi';
        };
        avviso(tr`${asana(k).n} aggiunta a «${stato.sequenza().titolo}».`, [tr`Vedi`, vedi]);
      },
      componi() {
        stato.apri(pulita({titolo: tr`${asana(k).n}, con i vinyāsa`, sezioni: conVinyasa(k, true).sezioni}));
        location.hash = '#componi';
      },
    });
    mostraVista('asana', {titolo: asana(k).n, voce: 'repertorio'});
  },
  lezione(id) {
    if (!eLezione(id)) return false;
    mostraVista('lezione', {titolo: lezione(id), voce: 'lezioni'});
  },
  letture(campo) {
    atlante(Object.hasOwn(CAMPI, campo) ? campo : '');
    mostraVista('letture');
  },
  async lettura(id) {
    if (!eLettura(id)) return false;
    const mia = ++visita;
    const disegna = await lettura(id, stato.sequenza());
    if (mia !== visita) return;
    disegna();
    const titolo = id === 'mia' ? stato.sequenza().titolo : CORRISPONDENZE[id].titolo;
    mostraVista('lettura', {titolo, voce: 'letture'});
  },
  async idea(id) {
    const idea = IDEE.find(x => x.id === id);
    if (!idea) return false;
    const mia = ++visita;
    const disegna = await paginaIdea(idea);
    if (mia !== visita) return;
    disegna();
    mostraVista('idea', {titolo: idea.titolo, voce: 'letture'});
  },
  sequenza(id) {
    if (!blocco(id)) return false;
    mostraVista('sequenze');
    const centra = () => document.getElementById(`sequenza-${id}`).scrollIntoView({block: 'center'});
    requestAnimationFrame(() => requestAnimationFrame(centra));
  },
};

async function riceviSequenza(testo) {
  const q = await daLink(testo);
  history.replaceState(null, '', '#componi');
  if (!q) {
    mostraVista('home');
    avviso(tr`Il collegamento non contiene una sequenza leggibile.`);
    return;
  }
  stato.apri(q);
  mostraVista('componi', {area: 'sequenza'});
  avviso(tr`Sequenza ricevuta e aggiunta a quelle conservate.`);
}

export async function vaiAllIndirizzo() {
  visita++;
  const scritto = location.hash.slice(1);
  const indirizzo = ANTICHI.get(scritto) ?? scritto;
  if (indirizzo.startsWith('sequenza=')) {
    await riceviSequenza(indirizzo.slice('sequenza='.length));
    return;
  }
  if (indirizzo === 'tempo-tuo') {
    // A place of the entry page, not a page.
    if (vistaAttiva() !== 'home') mostraVista('home');
    return;
  }
  const [, tipo, nome] = /^([a-z]+)-(.+)$/.exec(indirizzo) ?? [];
  if (Object.hasOwn(CON_NOME, tipo ?? '') && (await CON_NOME[tipo](nome)) !== false) return;
  const vista = eVista(indirizzo) ? indirizzo : 'home';
  mostraVista(vista, {voce: VOCI[vista]});
}
