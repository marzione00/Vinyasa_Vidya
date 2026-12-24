import assert from 'node:assert/strict';
import {test} from 'node:test';
import './preparazione.mjs';
import {larghezza, mancanti, righe, S4} from '../../js/stampa/caratteri.mjs';
import {FORMATI, impagina} from '../../js/stampa/impagina.mjs';
import {latex} from '../../js/stampa/latex.mjs';
import {BLOCCHI, sequenzaDa} from '../../js/contenuti/blocchi.mjs';

test('le righe stanno nella larghezza, anche con parole troppo lunghe', () => {
  const testo = 'Una riga di prova con Caturaṅgadaṇḍāsanacaturaṅgadaṇḍāsana in mezzo\ne un a capo';
  for (const r of righe(testo, S4, 10, 40)) assert.ok(larghezza(r, S4, 10) <= 40, r);
  assert.equal(righe(testo, S4, 10, 40).join('').replace(/\s/g, ''), testo.replace(/\s/g, ''));
  assert.equal(mancanti('Śīrṣāsana 漢'), '漢');
});

test('ogni sequenza si impagina in ogni formato, senza uscire dal foglio', () => {
  for (const b of BLOCCHI) {
    for (const formato of Object.keys(FORMATI)) {
      const {pagine, L, A} = impagina(sequenzaDa(b), {formato});
      assert.ok(pagine.length > 0, `${b.id} ${formato}`);
      for (const m of pagine.flat()) {
        if (m.q !== 't') continue;
        assert.ok(m.x >= 0 && m.x <= L && m.y >= 0 && m.y <= A, `${b.id} ${formato}: ${m.t}`);
      }
    }
  }
});

test('LaTeX: i segni riservati sono protetti', () => {
  const q = {...sequenzaDa(BLOCCHI[0]), titolo: '50% & $x_1$ {a} \\b', nota: 'fine'};
  const t = latex(q, 5);
  assert.ok(t.includes('50\\% \\& \\$x\\_1\\$ \\{a\\} \\textbackslash{}b'));
  assert.ok(t.trimEnd().endsWith('\\end{document}'));
});
