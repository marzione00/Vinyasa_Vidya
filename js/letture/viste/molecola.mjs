// Molecule: the chain folded on itself, as a hairpin or as an arc diagram.
import {h, el} from '../../interfaccia/dom.mjs';
import {figura} from '../../interfaccia/figure.mjs';
import {asana} from '../../nucleo/repertorio.mjs';
import {arrotonda} from '../../nucleo/testo.mjs';
import {TONO, testo, parole, scena} from './comune.mjs';
import * as L from '../calcolo.mjs';
import {tr} from '../../nucleo/lingua.mjs';

export function molecola(q, {scala = 3.6} = {}) {
  const v = L.una(q);
  const k = v.map(e => e.a.k);
  const n = k.length;
  const cp = L.piega(k);
  const f = L.forcina(cp, n);
  const compagno = new Map(
    cp.flatMap(([i, j]) => [
      [i, j],
      [j, i],
    ]),
  );
  const iso = L.isomeri(q);
  const dati = [
    [
      tr`Formula grezza`,
      h(
        'span',
        {class: 'formula'},
        L.formula(q).flatMap(([s, x]) => [s, x > 1 ? h('sub', {}, String(x)) : '']),
      ),
      tr`un simbolo per famiglia, con le ripetizioni`,
    ],
    [
      tr`Coppie`,
      String(cp.length),
      cp.length
        ? tr`${n - 2 * cp.length} posizioni rimangono libere`
        : tr`nessuna āsana ricorre a distanza sufficiente`,
    ],
    [
      tr`Isomeri`,
      iso > 6 ? h('span', {}, '10', h('sup', {}, arrotonda(iso))) : arrotonda(10 ** iso),
      tr`ordini diversi delle stesse āsana`,
    ],
  ];
  if (f) {
    // hairpin: two strands and a loop
    const G = 27;
    const A = 23;
    const X = i => 16 + i * G;
    const alto = 82;
    const ys = 28;
    const yg = 70;
    const cx = X(f.gambo - 1) + 17;
    const r = f.ansa;
    const W = cx + 58;
    const {svg, host, centra} = scena(W, alto, scala, tr`Forcina con ${f.gambo} coppie e un’ansa di ${f.ansa}`);
    const pos = [];
    for (let i = 0; i < n; i++) {
      if (i < f.gambo) pos.push([X(i), ys]);
      else if (i >= n - f.gambo) pos.push([X(n - 1 - i), yg]);
      else {
        const a = -Math.PI / 2 + (Math.PI * (i - f.gambo + 0.5)) / r;
        pos.push([cx + 26 * Math.cos(a), 49 + 26 * Math.sin(a) + 4]);
      }
    }
    const luci = pos.map(([x, y]) =>
      el('circle', {cx: x, cy: y - 10, r: 12.5, class: 'node', fill: TONO.chimica, 'fill-opacity': 0}),
    );
    cp.forEach(([i, j]) => {
      for (const o of [-1.2, 1.2]) {
        svg.append(
          el('line', {
            x1: pos[i][0] + o,
            x2: pos[j][0] + o,
            y1: ys + 5.6,
            y2: yg - A - 0.5,
            stroke: TONO.chimica,
            'stroke-width': 0.6,
          }),
        );
      }
    });
    svg.append(
      el('path', {
        d: `M${pos.map(([x, y]) => `${x} ${y + 1.2}`).join('L')}`,
        fill: 'none',
        stroke: 'var(--edge)',
        'stroke-width': 0.5,
        'stroke-linejoin': 'round',
      }),
      ...luci,
    );
    pos.forEach(([x, y], i) => {
      svg.append(figura(k[i], x, y, A, compagno.has(i) ? 'var(--gold)' : TONO.chimica));
      const t = parole(asana(k[i]).n, 16);
      t.forEach((w, j) => svg.append(testo(x, y + 4 + j * 2.6, w, 2, 'var(--soft)')));
    });
    svg.append(
      testo(2, ys - 23, '5′', 3, 'var(--muted)', 'start', 'Vidya Mono'),
      testo(2, yg + 10, '3′', 3, 'var(--muted)', 'start', 'Vidya Mono'),
    );
    return {
      host,
      illumina(m, segui) {
        luci.forEach((c, i) => c.setAttribute('fill-opacity', i === m ? 0.32 : i === compagno.get(m) ? 0.16 : 0));
        if (pos[m]) centra(pos[m][0], segui);
      },
      dati,
    };
  }
  const P = n > 45 ? 15 : 21;
  const W = n * P + 4;
  const X = i => 2 + P * (i + 0.5);
  const lungo = Math.max(1, ...cp.map(([i, j]) => j - i));
  const prof = cp.length ? Math.min(46, lungo * P * 0.24) : 0;
  const base = prof + 24;
  const alto = base + 12;
  const {svg, host, centra} = scena(W, alto, scala, tr`Catena di ${n} āsana con ${cp.length} coppie`);
  const archi = cp.map(([i, j]) => {
    const r = (prof * (j - i)) / lungo;
    return el('path', {
      d: `M${X(i)} ${base - 19}C${X(i)} ${base - 19 - r * 1.33} ${X(j)} ${base - 19 - r * 1.33} ${X(j)} ${base - 19}`,
      fill: 'none',
      stroke: TONO.chimica,
      'stroke-width': 0.5,
      'stroke-opacity': 0.8,
    });
  });
  const luce = el('rect', {class: 'here', y: 1, height: alto - 2, width: P, x: -99});
  svg.append(
    luce,
    ...archi,
    el('line', {x1: X(0), x2: X(n - 1), y1: base + 1.4, y2: base + 1.4, stroke: 'var(--edge)', 'stroke-width': 0.4}),
  );
  k.forEach((x, i) => {
    svg.append(figura(x, X(i), base, P * 0.85, compagno.has(i) ? 'var(--gold)' : 'var(--spento)'));
    if (P > 18) {
      parole(asana(x).n, 14).forEach((w, j) => svg.append(testo(X(i), base + 4.4 + j * 2.5, w, 1.85, 'var(--soft)')));
    }
  });
  return {
    host,
    illumina(m, segui) {
      luce.setAttribute('x', X(m) - P / 2);
      archi.forEach((a, i) => a.setAttribute('stroke-width', cp[i].includes(m) ? 1.3 : 0.5));
      centra(X(m), segui);
    },
    dati,
  };
}
