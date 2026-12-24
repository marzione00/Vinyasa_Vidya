// The same sequence as a LaTeX source, for editions finished by hand.
import {asana} from '../nucleo/repertorio.mjs';
import {quante} from '../nucleo/sequenza.mjs';
import {lingua, tr} from '../nucleo/lingua.mjs';
import {dettaglio, durata, secondiSezione, totale} from '../nucleo/tempi.mjs';
const SEGNI = {
  '\\': '\\textbackslash{}',
  '{': '\\{',
  '}': '\\}',
  $: '\\$',
  '&': '\\&',
  '#': '\\#',
  '%': '\\%',
  _: '\\_',
  '^': '\\textasciicircum{}',
  '~': '\\textasciitilde{}',
};
const tex = t => t.replace(/[\\{}$&#%_^~]/g, x => SEGNI[x]).replace(/\n+/g, '\\par ');
export function latex(q, colonne = 5) {
  const r = [
    tr`% Da compilare con LuaLaTeX o XeLaTeX. Serve, nella stessa cartella, vinyasa.sty.`,
    '\\documentclass[a4paper,11pt]{article}',
    '\\usepackage[margin=18mm]{geometry}',
    '\\usepackage{fontspec}',
    `\\usepackage[${{it: 'italian', en: 'british'}[lingua]}]{babel}`,
    '\\usepackage{vinyasa}',
    `\\renewcommand{\\vvcolumns}{${colonne}}`,
    '\\setlength{\\parindent}{0pt}',
    '\\begin{document}',
    `{\\Huge\\bfseries ${tex(q.titolo)}\\par}`,
  ];
  if (q.sottotitolo) r.push(`\\smallskip{\\large ${tex(q.sottotitolo)}\\par}`);
  r.push(
    `\\medskip{\\small ${tex([q.autore, tr`${quante(q)} āsana`, durata(totale(q))].filter(Boolean).join(' · '))}\\par}`,
  );
  if (q.epigrafe) {
    r.push(
      `\\bigskip\\hfill\\begin{minipage}{.62\\linewidth}\\itshape ${tex(q.epigrafe)}\\par\\hfill{\\normalfont\\small ${tex(q.fonte)}}\\end{minipage}\\par`,
    );
  }
  for (const s of q.sezioni) {
    if (!s.a.length && !s.x) continue;
    r.push(
      '',
      `\\vvsection{${tex(s.t)}}{${tex((s.n > 1 ? `${tr`${s.n} volte`} · ` : '') + durata(secondiSezione(s, q.ritmo)))}}`,
    );
    if (s.x) r.push(`${tex(s.x)}\\par\\medskip\\noindent`);
    s.a.forEach(a => r.push(`\\vvasana{${a.k}}{${tex(asana(a.k).n)}}{${tex(dettaglio(a))}}{${tex(a.n)}}`));
    r.push('\\vvend');
  }
  if (q.nota) r.push('', `\\bigskip ${tex(q.nota)}\\par`);
  return r.concat('\\end{document}', '').join('\n');
}
