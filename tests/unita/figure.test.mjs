// The rules for the figures, explained in docs/LINEE_GUIDA.md: āsanas, small signs, experiments, colours.
import assert from 'node:assert/strict';
import {readdirSync} from 'node:fs';
import {test} from 'node:test';
import {RADICE, leggi} from './preparazione.mjs';
import {GLIFI, REP} from '../../js/nucleo/repertorio.mjs';
import {IDEE} from '../../js/idee/indice.mjs';

const moduli = readdirSync(new URL('js/', RADICE), {recursive: true}).filter(f => f.endsWith('.mjs'));
const originali = JSON.parse(leggi('dati/glifi.json'));

test('ogni āsana ha una figura nel riquadro comune', () => {
  assert.deepEqual(Object.keys(GLIFI.g).sort(), REP.map(a => a.k).sort());
  for (const [k, g] of Object.entries(GLIFI.g)) {
    assert.ok(g.w > 0 && g.w <= GLIFI.w - 2 && g.h > 0 && g.h <= GLIFI.h - 2, `${k}: ${g.w} × ${g.h}`);
    for (const d of [g.a, g.b].filter(Boolean)) {
      const punti = [...d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(([, x, y]) => [Number(x), Number(y)]);
      assert.ok(punti.length > 8, k);
      // Control points of the curves may go slightly beyond the outline.
      for (const [x, y] of punti)
        assert.ok(Math.abs(x) < GLIFI.w / 2 + 2 && y > 2 - GLIFI.h && y < 4, `${k}: ${x} ${y}`);
    }
  }
});

test('le figure sono tracciati leggeri, senza altri comandi', () => {
  for (const [k, g] of Object.entries(originali.g)) {
    for (const d of [g.a, g.b].filter(Boolean)) assert.match(d, /^(?:m[-\d ]+(?:[lc][-\d ]+)+z)+$/, k);
    assert.ok(g.a.length + (g.b?.length ?? 0) <= 4000, `${k}: ${g.a.length + (g.b?.length ?? 0)} caratteri`);
  }
});

test('ogni idea ha un piccolo segno, e nessun segno è di troppo', () => {
  const nomi = [...leggi('js/idee/segni.mjs').matchAll(/^ {2}(\w+): \(\) =>/gm)].map(m => m[1]);
  assert.deepEqual(nomi.sort(), IDEE.map(i => i.id).sort());
});

test('i colori delle figure vengono dal tema', () => {
  for (const f of moduli.filter(f => !f.startsWith('stampa/'))) {
    const colori = leggi(`js/${f}`).match(/['"`](?:#(?:[\da-f]{3}|[\da-f]{6})|(?:rgb|hsl)a?\(.*?)['"`]/gi);
    assert.equal(colori, null, `${f}: ${colori}`);
  }
});

test('ogni esperimento animato rispetta la preferenza per il movimento ridotto', () => {
  for (const f of moduli.filter(f => /^idee\/\w+\//.test(f))) {
    const testo = leggi(`js/${f}`);
    if (/\banima\(|requestAnimationFrame|setInterval/.test(testo)) assert.match(testo, /\bquieto\(\)/, f);
  }
});

// Contrast between two colours, as defined by WCAG.
const luce = c => {
  const [r, g, b] = c.match(/[\da-f]{2}/gi).map(x => {
    const v = parseInt(x, 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrasto = (a, b) => {
  const [x, y] = [luce(a), luce(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

test('i colori dei testi si leggono su ogni fondo, nei due temi', () => {
  const css = leggi('css/tema.css');
  const temi = ['', "[data-theme='chiaro']"].map(s => {
    const blocco = css.split(`:root${s} {`)[1].split('}')[0];
    return Object.fromEntries([...blocco.matchAll(/--([\w-]+): (#[\da-f]{6});/g)].map(m => [m[1], m[2]]));
  });
  assert.deepEqual(Object.keys(temi[0]), Object.keys(temi[1]), 'le stesse voci');
  for (const t of temi) {
    for (const testo of ['ink', 'soft', 'muted', 'bright', 'gold', 'gold-2', 'cyan']) {
      for (const fondo of ['bg', 'deep', 'surface', 'raised', 'field']) {
        const c = contrasto(t[testo], t[fondo]);
        assert.ok(c >= 5.5, `${testo} su ${fondo}: ${c.toFixed(2)}`);
      }
    }
    assert.ok(contrasto(t['on-gold'], t.gold) >= 5.5);
  }
});
