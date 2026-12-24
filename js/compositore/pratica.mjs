// The guided practice: one figure at a time, with the breaths counted.
import {h} from '../interfaccia/dom.mjs';
import {glifo} from '../interfaccia/figure.mjs';
import {preferenza, ricorda} from '../nucleo/archivio.mjs';
import {asana} from '../nucleo/repertorio.mjs';
import {LATI, durata, passi, tempo} from '../nucleo/tempi.mjs';
import {tr} from '../nucleo/lingua.mjs';

/** Shows the practice in host and returns {ferma}. */
export function avviaPratica(host, q) {
  const P = passi(q);
  let i = 0;
  let t = 0;
  let via = 0;
  let ultimo = 0;
  let suono = preferenza('suono', false);
  let blocco = null;
  let audio = null;
  const nota = f => {
    if (!suono) return;
    try {
      audio ??= new AudioContext();
      const o = audio.createOscillator();
      const g = audio.createGain();
      const x = audio.currentTime;
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, x);
      g.gain.exponentialRampToValueAtTime(0.18, x + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, x + 1.4);
      o.connect(g).connect(audio.destination);
      o.start(x);
      o.stop(x + 1.5);
    } catch {
      suono = false;
    }
  };
  if (!P.length) {
    host.replaceChildren(h('p', {class: 'empty'}, tr`La sequenza è vuota. Aggiungi un’āsana dal repertorio.`));
    return {ferma() {}};
  }
  const stand = h('span', {class: 'stand'});
  const ora = h('p', {class: 'now'});
  const conta = h('p', {class: 'count', 'aria-live': 'off'});
  const riga = h('i');
  const poi = h('p', {class: 'next'});
  const nt = h('p');
  const dove = h('p', {class: 'eyebrow'});
  const avvia = h('button', {type: 'button', class: 'primary', onclick: () => (via ? ferma() : parti())}, tr`Comincia`);
  const mostra = () => {
    const p = P[i];
    const z = asana(p.a.k);
    const n = P[i + 1];
    stand.replaceChildren(glifo(p.a.k, true));
    dove.textContent = p.s.t + (p.s.n > 1 ? tr`, ${p.g} di ${p.s.n}` : '');
    ora.textContent = z.n + (p.l === 'd' || p.l === 's' ? `, ${LATI[p.l]}` : '');
    nt.textContent = p.a.n;
    nt.hidden = !p.a.n;
    poi.textContent = n
      ? tr`Poi: ${asana(n.a.k).n}${n.l === 'd' || n.l === 's' ? `, ${LATI[n.l]}` : ''}`
      : tr`È l’ultima posizione.`;
    segna();
  };
  const segna = () => {
    const p = P[i];
    const a = p.a;
    riga.style.width = `${Math.min(100, (t / p.sec) * 100)}%`;
    if (a.u === 'v') conta.textContent = tempo(a);
    else if (a.u === 'm') {
      const r = Math.ceil(p.sec - t);
      conta.textContent = `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`;
    } else {
      const x = t / q.ritmo;
      const n = Math.min(a.r, Math.floor(x) + 1);
      conta.textContent = tr`Respiro ${n} di ${a.r}${via ? (x % 1 < 0.5 ? tr` · inspira` : tr` · espira`) : ''}`;
    }
  };
  const vai = n => {
    if (n < 0 || n >= P.length) return;
    i = n;
    t = 0;
    mostra();
  };
  const giro = x => {
    if (!via) return;
    t += Math.min(1, (x - ultimo) / 1000);
    ultimo = x;
    if (t >= P[i].sec) {
      if (i === P.length - 1) {
        ferma();
        conta.textContent = tr`Fine della sequenza`;
        nota(262);
        return;
      }
      vai(i + 1);
      nota(P[i].a.u === 'v' ? 392 : 523);
    } else segna();
    via = requestAnimationFrame(giro);
  };
  const parti = () => {
    if (i === P.length - 1 && t >= P[i].sec) vai(0);
    ultimo = performance.now();
    avvia.textContent = tr`Pausa`;
    nota(523);
    via = requestAnimationFrame(giro);
    navigator.wakeLock?.request('screen').then(
      b => {
        blocco = b;
        if (!via) b.release();
      },
      () => {},
    );
  };
  const ferma = () => {
    cancelAnimationFrame(via);
    via = 0;
    avvia.textContent = tr`Riprendi`;
    blocco?.release?.();
    blocco = null;
    segna();
  };
  const spunta = h('input', {
    type: 'checkbox',
    id: 'suono',
    onchange: e => {
      suono = e.target.checked;
      ricorda('suono', suono);
      nota(523);
    },
  });
  spunta.checked = suono;
  host.replaceChildren(
    h(
      'div',
      {class: 'practice'},
      stand,
      h(
        'div',
        {},
        dove,
        ora,
        conta,
        h('div', {class: 'bar'}, riga),
        h(
          'div',
          {class: 'tools'},
          h('button', {type: 'button', onclick: () => vai(i - 1)}, tr`Precedente`),
          avvia,
          h('button', {type: 'button', onclick: () => vai(i + 1)}, tr`Successiva`),
        ),
        nt,
        poi,
        h('p', {}, h('label', {for: 'suono'}, h('span', {}, spunta, tr` Segnale acustico a ogni cambio di posizione`))),
        h(
          'p',
          {class: 'note'},
          tr`${P.length} passaggi, ${durata(P.reduce((s, p) => s + p.sec, 0))}. Una pratica guidata da uno schermo non sostituisce un insegnante.`,
        ),
      ),
    ),
  );
  mostra();
  return {ferma};
}
