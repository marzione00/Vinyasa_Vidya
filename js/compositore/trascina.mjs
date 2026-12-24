// Dragging the figures: mouse and pen at once, finger after a short hold, so that a page can still be scrolled.
import * as azioni from './azioni.mjs';
import {$, h, schermoStretto} from '../interfaccia/dom.mjs';
import {voce} from '../nucleo/sequenza.mjs';

const TENUTA = 380; // milliseconds before a finger lifts the figure
const SOGLIA = 7; // pixels before a movement counts as dragging
const BORDO = 40; // height of the strip that scrolls the board
const PASSO = 14;

// Where the figure would fall: part s, place i, and the neighbour before or after which it goes.
function luogo(x, y) {
  const parte = document
    .elementsFromPoint(x, y)
    .map(e => e.closest?.('.section'))
    .find(Boolean);
  const riga = parte?.querySelector('.row');
  if (!riga) return null;
  const s = +riga.dataset.s;
  let vicino = null;
  let minima = Infinity;
  for (const e of riga.querySelectorAll('.tile')) {
    const b = e.getBoundingClientRect();
    const dx = x - (b.left + b.width / 2);
    const dy = y - (b.top + b.height / 2);
    const d = dx * dx + dy * dy * 4; // rows count more than columns
    if (d < minima) {
      minima = d;
      vicino = {e, dopo: dx > 0};
    }
  }
  if (!vicino) return {riga, s, i: 0};
  return {riga, s, i: +vicino.e.dataset.i + (vicino.dopo ? 1 : 0), vicino: vicino.e.parentElement, dopo: vicino.dopo};
}
const togliSegni = () =>
  document.querySelectorAll('.prima, .dopo, .qui').forEach(e => e.classList.remove('prima', 'dopo', 'qui'));

/** vaiArea: shows one part of the composer on a narrow screen. */
export function avviaTrascinamento({vaiArea}) {
  let presa = null; // the figure under the pointer, from the press to the release
  let attesa = 0;
  let fermaClic = false; // the click that ends a drag must not open what lies under the pointer

  const muovi = (x, y) => {
    presa.ombra.style.transform = `translate(${x - 50}px, ${y - 60}px)`;
    togliSegni();
    const l = luogo(x, y);
    presa.luogo = l;
    if (l?.vicino) l.vicino.classList.add(l.dopo ? 'dopo' : 'prima');
    else l?.riga.classList.add('qui');
    const tavolo = $('tavolo');
    const {top, bottom} = tavolo.getBoundingClientRect();
    if (y < top + BORDO) tavolo.scrollTop -= PASSO;
    else if (y > bottom - BORDO) tavolo.scrollTop += PASSO;
  };
  const alza = () => {
    presa.alzata = true;
    presa.tessera.closest('li').classList.add('dragging');
    document.body.classList.add('trascina');
    presa.ombra = h('div', {class: 'ghost'}, presa.tessera.cloneNode(true));
    document.body.append(presa.ombra);
    muovi(presa.x, presa.y);
    if (presa.chiave && schermoStretto()) vaiArea('sequenza');
  };
  const lascia = valido => {
    clearTimeout(attesa);
    if (!presa) return;
    const p = presa;
    presa = null;
    if (!p.alzata) return;
    p.ombra.remove();
    p.tessera.closest('li')?.classList.remove('dragging');
    document.body.classList.remove('trascina');
    togliSegni();
    fermaClic = true;
    setTimeout(() => {
      fermaClic = false;
    }, 40);
    if (!valido || !p.luogo) return;
    const dove = {s: p.luogo.s, i: p.luogo.i};
    if (p.chiave) azioni.metti(voce(p.chiave), dove);
    else azioni.sposta(p.da, dove);
  };

  addEventListener('pointerdown', e => {
    const tessera = e.target.closest?.('#componi .tile');
    if (!tessera || e.button) return;
    const {k, s, i} = tessera.dataset;
    presa = {
      tessera,
      chiave: k, // set for the figures of the repertoire, which are copied
      da: k ? null : {s: +s, i: +i},
      puntatore: e.pointerId,
      dito: e.pointerType === 'touch',
      x: e.clientX,
      y: e.clientY,
      x0: e.clientX,
      y0: e.clientY,
    };
    if (presa.dito) attesa = setTimeout(() => presa && alza(), TENUTA);
  });
  addEventListener('pointermove', e => {
    if (!presa || e.pointerId !== presa.puntatore) return;
    presa.x = e.clientX;
    presa.y = e.clientY;
    if (presa.alzata) {
      muovi(presa.x, presa.y);
      return;
    }
    if (Math.hypot(presa.x - presa.x0, presa.y - presa.y0) <= SOGLIA) return;
    if (presa.dito) {
      clearTimeout(attesa);
      presa = null;
    } else alza();
  });
  addEventListener('pointerup', () => lascia(true));
  addEventListener('pointercancel', () => lascia(false));
  addEventListener('keydown', e => {
    if (e.key === 'Escape') lascia(false);
  });
  addEventListener(
    'touchmove',
    e => {
      if (presa?.alzata) e.preventDefault();
    },
    {passive: false},
  );
  addEventListener('contextmenu', e => {
    if (e.target.closest?.('#componi .tile') && presa?.dito) e.preventDefault();
  });
  addEventListener(
    'click',
    e => {
      if (!fermaClic) return;
      e.stopPropagation();
      e.preventDefault();
    },
    true,
  );
}
