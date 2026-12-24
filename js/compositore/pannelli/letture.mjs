// The panel of the readings: the score, or one of the four drawings.
import * as stato from '../stato.mjs';
import {h} from '../../interfaccia/dom.mjs';
import {scorri} from '../../interfaccia/partitura.mjs';
import {CAMPI} from '../../contenuti/corrispondenze.mjs';
import {una} from '../../letture/calcolo.mjs';
import * as viste from '../../letture/viste/viste.mjs';

let lente = 'partitura';

function partitura() {
  const qui = stato.scelta();
  const v = scorri(stato.sequenza(), {
    tocca: n => {
      stato.scegli({s: v.voci[n].si, i: v.voci[n].i});
      stato.ridisegna('righe');
      v.illumina(n);
      document.querySelector('.row [aria-pressed=true]')?.scrollIntoView({block: 'nearest'});
    },
  });
  if (stato.voceScelta()) {
    v.illumina(
      v.voci.findIndex(e => e.si === qui.s && e.i === qui.i),
      'instant',
    );
  }
  const nota =
    'La linea sale inspirando e scende espirando. Nelle posizioni tenute ha un’onda per ogni respiro. Si stampa su un foglio A3 dalla scheda Anteprima.';
  return [v.host, h('p', {class: 'note'}, nota)];
}
function lettura(posto) {
  const v = viste.PER_CAMPO[lente](stato.sequenza());
  if (posto >= 0) v.illumina(posto, 'instant');
  const tutte = h('a', {href: '#lettura-mia'}, 'Tutte le letture di questa sequenza');
  return [v.host, viste.tabella(v.dati), h('p', {class: 'note'}, tutte, '.')];
}

export function pannelloLetture(host) {
  const fila = una(stato.sequenza());
  if (!fila.length) {
    host.replaceChildren(
      h(
        'p',
        {class: 'empty'},
        'Quando la sequenza contiene qualche āsana, qui compaiono le sue letture: partitura, moto, molecola, dimostrazione, messaggio.',
      ),
    );
    return;
  }
  const scorrimento = host.querySelector('.score')?.scrollLeft ?? 0;
  const qui = stato.voceScelta() ? stato.scelta() : null;
  const posto = qui ? fila.findIndex(e => e.si === qui.s && e.i === qui.i) : -1;
  const lenti = [['partitura', 'Partitura'], ...Object.entries(CAMPI).map(([k, c]) => [k, c.lettura])];
  const tasto = ([k, nome]) => {
    const premuto = () => {
      lente = k;
      pannelloLetture(host);
    };
    const classe = k === 'partitura' ? null : k;
    return h('button', {type: 'button', class: classe, 'aria-pressed': k === lente, onclick: premuto}, nome);
  };
  host.replaceChildren(
    h('div', {class: 'chips lens small', role: 'group', 'aria-label': 'Lettura'}, lenti.map(tasto)),
    ...(lente === 'partitura' ? partitura() : lettura(posto)),
  );
  const riga = host.querySelector('.score');
  if (posto < 0 && riga) riga.scrollLeft = scorrimento;
}
