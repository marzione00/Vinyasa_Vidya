// What could be used against the site or its readers: contents from outside, the policy of the pages, the code itself,
// the way it is published. The rules are explained in docs/LINEE_GUIDA.md.
import assert from 'node:assert/strict';
import {readdirSync} from 'node:fs';
import {test} from 'node:test';
import {RADICE, leggi, seme} from './preparazione.mjs';
import {esiste} from '../../js/nucleo/repertorio.mjs';
import {LIMITI, pulita, quante} from '../../js/nucleo/sequenza.mjs';
import {daLink, nomeFile} from '../../js/nucleo/scambio.mjs';
import {blocco, sequenzaDa} from '../../js/contenuti/blocchi.mjs';
import {FORMATI, impagina} from '../../js/stampa/impagina.mjs';
import {latex} from '../../js/stampa/latex.mjs';

const OSTILI = [
  '<img src=x onerror=alert(1)>',
  '<script>alert(1)</script>',
  '"><svg onload=alert(1)>',
  'javascript:alert(1)',
  '\\input{/etc/passwd}',
  '\\write18{rm -rf ~}',
  '\\end{document}$^^5cinput',
  '%\n\\immediate\\openout1=x',
  ') /OpenAction << /S /JavaScript /JS (app.alert(1)) >> (',
  '{0}{1}$&$1',
  '\u202egnp.exe',
  '\ud800',
  '../../../etc/passwd',
  '__proto__',
  'constructor',
];

test('nessun dato casuale o ostile produce una sequenza fuori norma', () => {
  const caso = seme(20261224);
  const scegli = v => v[Math.floor(caso() * v.length)];
  const NOMI = 'v titolo sottotitolo autore epigrafe fonte nota ritmo sezioni t n x a k r u f l __proto__ altro'.split(
    ' ',
  );
  const SEMPLICI = [
    null,
    true,
    -1,
    0.5,
    1e308,
    NaN,
    '',
    'r',
    'v',
    'm',
    'padmasana',
    'tadasana',
    '9'.repeat(400),
    ...OSTILI,
  ];
  const valore = p => {
    const x = caso();
    if (p > 5 || x < 0.45) return scegli(SEMPLICI);
    if (x < 0.65) return Array.from({length: Math.floor(caso() * 5)}, () => valore(p + 1));
    const o = {};
    for (let i = 0; i < 7; i++) {
      const nome = scegli(NOMI);
      Object.defineProperty(o, nome, {value: valore(p + 1), enumerable: true, configurable: true});
    }
    return o;
  };
  const sana = (q, d) => {
    assert.deepEqual(Object.keys(q).sort().join(), 'autore,epigrafe,fonte,nota,ritmo,sezioni,sottotitolo,titolo,v', d);
    assert.ok(q.sezioni.length >= 1 && q.sezioni.length <= LIMITI.parti && quante(q) <= LIMITI.asana, d);
    assert.ok(q.ritmo >= 2 && q.ritmo <= 20, d);
    for (const s of q.sezioni) {
      assert.ok(Number.isInteger(s.n) && s.n >= 1 && s.n <= LIMITI.ripetizioni, d);
      for (const a of s.a) assert.ok(esiste(a.k) && a.r >= 0.5 && 'rvm'.includes(a.u) && 'n2ds'.includes(a.l), d);
    }
    assert.ok(JSON.stringify(q).isWellFormed(), d);
    assert.deepEqual(pulita(structuredClone(q)), q, d);
  };
  let buone = 0;
  for (let i = 0; i < 4000; i++) {
    const dato = i % 2 ? {...Object(valore(0)), sezioni: [valore(1), valore(1)]} : valore(0);
    const q = pulita(dato);
    if (q) sana(q, `caso ${i}`);
    buone += !!q;
  }
  assert.ok(buone > 1500);
  assert.equal(Object.prototype.titolo, undefined);
});

test('un collegamento rovinato non dà mai errore', async () => {
  const caso = seme(7);
  const buono = leggi('tests/campioni/collegamento-v1.txt').trim();
  for (let i = 0; i < 300; i++) {
    const t = [...buono];
    for (let j = 0; j <= i % 5; j++)
      t[Math.floor(caso() * t.length)] = String.fromCharCode(33 + Math.floor(caso() * 90));
    const q = await daLink(t.join('').slice(0, i % 3 ? undefined : Math.floor(caso() * t.length)));
    if (q) assert.deepEqual(pulita(structuredClone(q)), q);
  }
});

const ostile = t => {
  const q = sequenzaDa(blocco('surya-a'));
  Object.assign(q, {titolo: t, sottotitolo: t, autore: t, epigrafe: t, fonte: t, nota: t});
  q.sezioni.forEach(s => {
    Object.assign(s, {t, x: t});
    s.a.forEach(a => Object.assign(a, {n: t}));
  });
  return pulita(q);
};

test('nel sorgente LaTeX un testo non diventa mai un comando', () => {
  const comandi = q => new Set(latex(q).match(/\\(?:[a-zA-Z]+|.)/g));
  const ammessi = comandi(ostile('testo'));
  for (const c of ['textbackslash', 'textasciicircum', 'textasciitilde', '{', '}', '$', '&', '#', '%', '_', 'par']) {
    ammessi.add(`\\${c}`);
  }
  for (const t of OSTILI) {
    for (const c of comandi(ostile(t))) assert.ok(ammessi.has(c), `${t}: ${c}`);
    assert.ok(!/(?<!\\)\^/.test(latex(ostile(t))), t);
  }
});

test('ogni formato di stampa accoglie qualunque testo', () => {
  for (const t of OSTILI) for (const formato of Object.keys(FORMATI)) assert.ok(impagina(ostile(t), {formato}), t);
  for (const t of OSTILI) assert.match(nomeFile(t), /^[A-Za-z0-9_]{1,60}$/);
});

const PAGINE = ['index.html', 'en/index.html'];
const POLITICA = {
  'default-src': "'none'",
  'script-src': "'self'",
  'style-src': "'self'",
  'img-src': "'self'",
  'font-src': "'self'",
  'connect-src': "'self'",
  'manifest-src': "'self'",
  'frame-src': "'none'",
  'object-src': "'none'",
  'base-uri': "'none'",
  'form-action': "'none'",
  'require-trusted-types-for': "'script'",
  'trusted-types': "'none'",
};

test('la politica di sicurezza delle pagine è quella stabilita', () => {
  for (const p of PAGINE) {
    const pagina = leggi(p);
    const [, scritta] = /<meta http-equiv="Content-Security-Policy" content="([^"]+)">/.exec(pagina);
    const voci = Object.fromEntries(scritta.split('; ').map(v => [v.split(' ')[0], v.split(' ').slice(1).join(' ')]));
    assert.deepEqual(voci, POLITICA, p);
    assert.ok(
      pagina.indexOf('Content-Security-Policy') < pagina.search(/<(?:script|link|style)/),
      'prima di ogni file',
    );
    assert.ok(
      !/<script(?![^>]* src=)|<style|\sstyle=|\son\w+=|javascript:|<iframe|<object|<embed|<base/i.test(pagina),
      p,
    );
    for (const [a] of pagina.matchAll(/<a [^>]*target="_blank"[^>]*>/g)) assert.match(a, /rel="noopener"/, a);
    assert.ok(!/(?:href|src)="http:/.test(pagina), p);
  }
});

test('il codice del sito non usa strumenti pericolosi', () => {
  const VIETATI = new RegExp(
    [
      '\\.(?:innerHTML|outerHTML|srcdoc)\\b|insertAdjacentHTML|document\\.write|createContextualFragment|DOMParser',
      '\\beval\\(|new Function\\b|setTimeout\\(\\s*[\'"`]|setInterval\\(\\s*[\'"`]|javascript:',
      'document\\.cookie|postMessage|importScripts|serviceWorker|XMLHttpRequest|WebSocket|EventSource|sendBeacon',
      'https?://(?!www\\.w3\\.org/2000/svg)[^\\s\'"]+[\'"]\\s*\\)\\.then',
    ].join('|'),
  );
  for (const f of readdirSync(new URL('js/', RADICE), {recursive: true})) {
    if (!/\.m?js$/.test(f)) continue;
    const testo = leggi(`js/${f}`);
    assert.ok(!VIETATI.test(testo), `${f}: ${VIETATI.exec(testo)?.[0]}`);
    // The only modules loaded by name are those of the ideas, whose names come from js/idee/indice.mjs.
    for (const [, x] of testo.matchAll(/\bimport\((?!'..\/tipi'|'.\/tipi')([^)]*)\)/g)) {
      assert.equal(x, '`../idee/${idea.campo}/${idea.id}.mjs`', f);
    }
  }
});

test('le azioni di GitHub sono fissate e hanno i permessi minimi', () => {
  for (const f of readdirSync(new URL('.github/workflows/', RADICE))) {
    const testo = leggi(`.github/workflows/${f}`);
    for (const [, x] of testo.matchAll(/uses: (.+)/g)) assert.match(x, /^[\w/-]+@[0-9a-f]{40} # v\d+$/, `${f}: ${x}`);
    assert.match(testo, /\npermissions:\n {2}contents: read\njobs:/, f);
    assert.ok(!/pull_request_target|secrets\.|run:.*\$\{\{/.test(testo), f);
    assert.equal(testo.match(/actions\/checkout@/g).length, testo.match(/persist-credentials: false/g).length, f);
    assert.ok(!/npm (?:i|install)\b|npm ci(?! --ignore-scripts)|pip install(?! --require-hashes)/.test(testo), f);
  }
  assert.ok(!('dependencies' in JSON.parse(leggi('package.json'))), 'il sito non ha dipendenze');
});
