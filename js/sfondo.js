/* Sfondo «respiro», adattato da SistemiLab · «alveare», © 2026 Marzio De Corato e Danilo Bruschi, CC BY-NC-SA 4.0
   (https://github.com/marzione00/Archittetura_PUB_, sl/js/sfondo.js). Modifiche: gli esagoni sono sostituiti da cerchi
   intrecciati, i nodi da fiori di loto a sei petali e le onde seguono un respiro di dieci secondi: ambra quando
   l'onda si allarga (inspirazione), ciano quando si raccoglie (espirazione).
   È attivo soltanto alle larghezze da scrivania. Non conserva dati e non effettua richieste di rete.
   Con la preferenza di sistema per il movimento ridotto, e durante le verifiche automatiche, mostra un fotogramma fermo. */
(() => {
  'use strict';
  const LARGHEZZA_MINIMA = 900; // pixel: al di sotto lo sfondo è assente (la stessa soglia compare in home.css)
  const FORZA = 1; // intensità del disegno: 0.6 tenue, 1 media, 1.6 marcata
  const PERIODO = 10; // secondi di un respiro completo
  const PASSO_MS = 40; // intervallo minimo fra due fotogrammi
  const AMB = '242,182,72',
    CIA = '90,209,230';

  if (!window.matchMedia || !window.requestAnimationFrame) return;
  const tela = document.createElement('canvas');
  const c = tela.getContext && tela.getContext('2d');
  if (!c) return;
  tela.id = 'sfondo';
  tela.setAttribute('aria-hidden', 'true');
  const velo = document.createElement('div');
  velo.id = 'sfondo-velo';
  velo.setAttribute('aria-hidden', 'true');

  const largo = window.matchMedia('(min-width: ' + LARGHEZZA_MINIMA + 'px)');
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fermo = () => navigator.webdriver === true || quieto.matches;
  const ascolta = (m, f) => {
    if (m.addEventListener) m.addEventListener('change', f);
    else if (m.addListener) m.addListener(f);
  };

  let W = 0,
    H = 0,
    raggio = 38,
    celle = [],
    montato = false,
    giro = 0,
    ultimo = 0,
    attesa = 0;
  let tempo = fermo() ? 7.3 : 7.3 + (Date.now() % 100000) / 1000;

  const col = (rgb, a) => 'rgba(' + rgb + ',' + Math.max(0, Math.min(1, a * FORZA)).toFixed(3) + ')';
  const caso = seme => {
    let s = (seme * 2654435761) >>> 0;
    return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  };
  const h2 = (a, b) => {
    let x = (a * 73856093) ^ (b * 19349663);
    x = (x ^ (x >>> 13)) * 1274126177;
    return (x ^ (x >>> 16)) >>> 0;
  };
  const cerchio = (x, y, k) => {
    c.moveTo(x + k, y);
    c.arc(x, y, k, 0, Math.PI * 2);
  };
  // Un petalo è l'intersezione di due archi; sei petali fanno il fiore.
  const loto = (x, y, k) => {
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i + Math.PI / 6,
        u = Math.cos(a),
        v = Math.sin(a),
        l = k * 0.32;
      c.moveTo(x, y);
      c.quadraticCurveTo(x + u * k * 0.55 - v * l, y + v * k * 0.55 + u * l, x + u * k, y + v * k);
      c.quadraticCurveTo(x + u * k * 0.55 + v * l, y + v * k * 0.55 - u * l, x, y);
    }
  };

  // Le celle sono fissate dalla misura della finestra; una su ventitré, scelta in modo deterministico, è un nodo.
  const prepara = () => {
    celle = [];
    const hh = (raggio * Math.sqrt(3)) / 2;
    for (let r = -1; r * hh < H + raggio; r++)
      for (let q = -1; q * raggio < W + raggio; q++)
        celle.push({x: q * raggio + (r & 1 ? raggio / 2 : 0), y: r * hh, nodo: h2(q + 50, r + 50) % 23 === 0, b: 0});
  };

  const disegna = () => {
    // Un solo centro per respiro: il fronte si allarga per metà del periodo e poi torna indietro.
    const n0 = Math.floor(tempo / PERIODO),
      fase = tempo / PERIODO - n0,
      R = caso(n0 + 500);
    const cx = W * (0.15 + 0.7 * R()),
      cy = H * (0.2 + 0.6 * R()),
      dentro = fase < 0.5;
    const ampiezza = Math.hypot(W, H) * 0.42 * (0.5 - 0.5 * Math.cos(fase * Math.PI * 2)),
      luce = Math.sin(fase * Math.PI);
    const rgb = dentro ? AMB : CIA,
      vive = [];
    celle.forEach(e => {
      e.b = Math.exp(-Math.pow((Math.hypot(e.x - cx, e.y - cy) - ampiezza) / 60, 2)) * luce;
      if (e.b > 0.004) vive.push(e);
    });
    c.lineWidth = 1;
    c.beginPath();
    celle.forEach(e => cerchio(e.x, e.y, raggio));
    c.strokeStyle = col(AMB, 0.05);
    c.stroke();
    c.beginPath();
    celle.forEach(e => {
      if (e.nodo && e.b <= 0.004) loto(e.x, e.y, raggio * 0.55);
    });
    c.strokeStyle = col(AMB, 0.2);
    c.stroke();
    vive.forEach(e => {
      c.beginPath();
      cerchio(e.x, e.y, raggio);
      c.strokeStyle = col(rgb, e.b * 0.4);
      c.stroke();
      if (e.nodo) {
        c.beginPath();
        loto(e.x, e.y, raggio * 0.55);
        c.fillStyle = col(rgb, e.b * 0.22);
        c.fill();
        c.strokeStyle = col(rgb, 0.2 + e.b * 0.7);
        c.stroke();
      }
    });
  };

  const quadro = () => {
    const d = Math.min(1.5, window.devicePixelRatio || 1);
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, tela.width, tela.height);
    c.setTransform(d, 0, 0, d, 0, 0);
    disegna();
  };
  const misura = () => {
    const d = Math.min(1.5, window.devicePixelRatio || 1);
    W = window.innerWidth;
    H = window.innerHeight;
    tela.width = Math.round(W * d);
    tela.height = Math.round(H * d);
    prepara();
    quadro();
  };
  const passo = ora => {
    giro = requestAnimationFrame(passo);
    if (ora - ultimo < PASSO_MS) return;
    tempo += Math.min(0.1, (ora - ultimo) / 1000);
    ultimo = ora;
    quadro();
  };
  const arresta = () => {
    if (giro) cancelAnimationFrame(giro);
    giro = 0;
  };
  const avvia = () => {
    if (giro || !montato || !largo.matches || document.hidden || fermo()) return;
    ultimo = performance.now();
    giro = requestAnimationFrame(passo);
  };
  const aggiorna = () => {
    if (!largo.matches) {
      arresta();
      return;
    }
    if (!montato) {
      document.body.insertBefore(velo, document.body.firstChild);
      document.body.insertBefore(tela, velo);
      montato = true;
    }
    misura();
    avvia();
  };

  ascolta(largo, aggiorna);
  ascolta(quieto, () => {
    arresta();
    if (montato && largo.matches) quadro();
    avvia();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) arresta();
    else avvia();
  });
  window.addEventListener('resize', () => {
    clearTimeout(attesa);
    attesa = setTimeout(() => {
      if (montato && largo.matches) misura();
    }, 120);
  });
  if (document.body) aggiorna();
  else document.addEventListener('DOMContentLoaded', aggiorna);
})();
