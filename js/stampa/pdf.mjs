// Writes the PDF: vector drawings, embedded typefaces, text that can be searched and copied. No library.
import {CARATTERI} from '../nucleo/config.mjs';
import {GLIFI} from '../nucleo/repertorio.mjs';
import {lingua} from '../nucleo/lingua.mjs';
import {METRICHE} from './caratteri.mjs';
import {chiaro} from './disegno.mjs';
const K = 72 / 25.4;
const enc = new TextEncoder();
const f = v => {
  const t = v.toFixed(3).replace(/\.?0+$/, '');
  return t === '-0' ? '0' : t;
};
const rgb = c => [1, 3, 5].map(i => f(parseInt(c.slice(i, i + 2), 16) / 255)).join(' ');
const hex = t =>
  `<FEFF${[...t]
    .map(x => {
      const n = x.codePointAt(0);
      return (n > 0xffff ? [0xd800 + ((n - 0x10000) >> 10), 0xdc00 + ((n - 0x10000) & 1023)] : [n])
        .map(v => v.toString(16).padStart(4, '0'))
        .join('');
    })
    .join('')
    .toUpperCase()}>`;
async function comprimi(b) {
  return new Uint8Array(
    await new Response(new Blob([b]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer(),
  );
}
// Paths of the drawings hold only M, L, C and Z with absolute coordinates.
const tracciati = new Map();
function tracciato(d) {
  if (!tracciati.has(d)) {
    tracciati.set(
      d,
      [...d.matchAll(/([MLCZ])([^MLCZ]*)/g)]
        .map(([, c, r]) => {
          const n = (r.match(/-?(?:\d+\.?\d*|\.\d+)/g) ?? []).map(Number);
          const op = {M: 'm', L: 'l', C: 'c'}[c];
          if (!op) return 'h';
          const passo = c === 'C' ? 6 : 2;
          const out = [];
          for (let i = 0; i + passo <= n.length; i += passo) {
            out.push(
              `${n
                .slice(i, i + passo)
                .map((v, j) => f(j % 2 ? -v : v))
                .join(' ')} ${op}`,
            );
          }
          return out.join('\n');
        })
        .join('\n'),
    );
  }
  return tracciati.get(d);
}
export async function pdf({pagine, L, A}, {titolo, autore, creato = new Date()}) {
  const ogg = [];
  const nuovo = () => ogg.push(null);
  const usati = new Map();
  const catalogo = nuovo();
  const albero = nuovo();
  const risorse = nuovo();
  const info = nuovo();
  const flusso = async (diz, dati) => {
    const b = typeof dati === 'string' ? enc.encode(dati) : dati;
    const z = await comprimi(b);
    return [
      enc.encode(`<< ${diz} /Filter /FlateDecode /Length ${z.length} >>\nstream\n`),
      z,
      enc.encode('\nendstream'),
    ];
  };
  const kids = [];
  for (const segni of pagine) {
    const o = [];
    for (const m of segni) {
      if (m.q === 't') {
        if (!usati.has(m.f)) usati.set(m.f, {n: `F${usati.size + 1}`, g: new Map()});
        const u = usati.get(m.f);
        const tab = METRICHE[m.f].glyphs;
        let h = '';
        for (const x of m.t) {
          const c = x.codePointAt(0);
          const [id, w] = tab[c] ?? tab[63];
          u.g.set(id, [tab[c] ? c : 63, w]);
          h += id.toString(16).padStart(4, '0');
        }
        o.push(`BT /${u.n} ${f(m.c)} Tf ${rgb(m.col)} rg ${f(m.x * K)} ${f((A - m.y) * K)} Td <${h}> Tj ET`);
      } else if (m.q === 'l') {
        o.push(
          `${rgb(m.col)} RG ${f(m.w * K)} w ${f(m.x1 * K)} ${f((A - m.y1) * K)} m ${f(m.x2 * K)} ${f((A - m.y2) * K)} l S`,
        );
      } else if (m.q === 'o') {
        o.push(
          `${rgb(m.col)} RG ${f(m.w * K)} w 1 J 1 j ${m.d.map(([x, y], i) => `${f(x * K)} ${f((A - y) * K)} ${i ? 'l' : 'm'}`).join(' ')} S 0 J 0 j`,
        );
      } else if (m.q === 'p') {
        o.push(
          `${rgb(m.col)} rg ${m.d.map(([x, y], i) => `${f(x * K)} ${f((A - y) * K)} ${i ? 'l' : 'm'}`).join(' ')} h f`,
        );
      } else {
        const g = GLIFI.g[m.k];
        const z = m.z * K;
        o.push(`q ${z.toFixed(5)} 0 0 ${z.toFixed(5)} ${f(m.x * K)} ${f((A - m.y) * K)} cm`);
        if (g.b) o.push(`${rgb(chiaro(m.col))} rg\n${tracciato(g.b)}\nf`);
        if (g.a) o.push(`${rgb(m.col)} rg\n${tracciato(g.a)}\nf`);
        o.push('Q');
      }
    }
    const c = nuovo();
    const pg = nuovo();
    ogg[c - 1] = await flusso('', o.join('\n'));
    kids.push(pg);
    ogg[pg - 1] =
      `<< /Type /Page /Parent ${albero} 0 R /MediaBox [0 0 ${f(L * K)} ${f(A * K)}] /Resources ${risorse} 0 R /Contents ${c} 0 R >>`;
  }
  const voci = [];
  for (const [nome, u] of usati) {
    const m = METRICHE[nome];
    const file = new Uint8Array(await (await fetch(`${CARATTERI}${nome}.ttf`)).arrayBuffer());
    const [t0, cid, des, ff, uni] = [nuovo(), nuovo(), nuovo(), nuovo(), nuovo()];
    const ids = [...u.g].sort((a, b) => a[0] - b[0]);
    ogg[t0 - 1] =
      `<< /Type /Font /Subtype /Type0 /BaseFont /${m.name} /Encoding /Identity-H /DescendantFonts [${cid} 0 R] /ToUnicode ${uni} 0 R >>`;
    ogg[cid - 1] =
      `<< /Type /Font /Subtype /CIDFontType2 /BaseFont /${m.name} /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /FontDescriptor ${des} 0 R /CIDToGIDMap /Identity /DW 600 /W [${ids.map(([id, [, w]]) => `${id} [${w}]`).join(' ')}] >>`;
    ogg[des - 1] =
      `<< /Type /FontDescriptor /FontName /${m.name} /Flags 4 /FontBBox [${m.bbox.join(' ')}] /ItalicAngle 0 /Ascent ${m.asc} /Descent ${m.desc} /CapHeight ${m.cap} /StemV 80 /FontFile2 ${ff} 0 R >>`;
    ogg[ff - 1] = await flusso(`/Length1 ${file.length}`, file);
    const h4 = n => n.toString(16).padStart(4, '0');
    const gruppi = [];
    for (let i = 0; i < ids.length; i += 100) {
      const g = ids.slice(i, i + 100);
      gruppi.push(`${g.length} beginbfchar\n${g.map(([id, [c]]) => `<${h4(id)}> <${h4(c)}>`).join('\n')}\nendbfchar`);
    }
    ogg[uni - 1] = await flusso(
      '',
      `/CIDInit /ProcSet findresource begin 12 dict begin begincmap /CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def /CMapName /Adobe-Identity-UCS def /CMapType 2 def 1 begincodespacerange <0000> <ffff> endcodespacerange\n${gruppi.join('\n')}\nendcmap CMapName currentdict /CMap defineresource pop end end`,
    );
    voci.push(`/${u.n} ${t0} 0 R`);
  }
  const d2 = n => String(n).padStart(2, '0');
  const data = `D:${creato.getUTCFullYear()}${d2(creato.getUTCMonth() + 1)}${d2(creato.getUTCDate())}${d2(creato.getUTCHours())}${d2(creato.getUTCMinutes())}${d2(creato.getUTCSeconds())}Z`;
  ogg[catalogo - 1] =
    `<< /Type /Catalog /Pages ${albero} 0 R /Lang (${lingua}) /ViewerPreferences << /DisplayDocTitle true >> >>`;
  ogg[albero - 1] = `<< /Type /Pages /Count ${kids.length} /Kids [${kids.map(k => `${k} 0 R`).join(' ')}] >>`;
  ogg[risorse - 1] = `<< /Font << ${voci.join(' ')} >> >>`;
  ogg[info - 1] =
    `<< /Title ${hex(titolo)}${autore ? ` /Author ${hex(autore)}` : ''} /Creator ${hex('Vinyāsa Vidyā')} /CreationDate (${data}) >>`;
  const pezzi = [enc.encode('%PDF-1.5\n%\u00e2\u00e3\u00cf\u00d3\n')];
  const pos = [];
  let n = pezzi[0].length;
  const metti = b => {
    const x = typeof b === 'string' ? enc.encode(b) : b;
    pezzi.push(x);
    n += x.length;
  };
  ogg.forEach((o, i) => {
    pos.push(n);
    metti(`${i + 1} 0 obj\n`);
    (Array.isArray(o) ? o : [o]).forEach(metti);
    metti('\nendobj\n');
  });
  const x = n;
  metti(
    `xref\n0 ${ogg.length + 1}\n0000000000 65535 f \n${pos.map(v => `${String(v).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${ogg.length + 1} /Root ${catalogo} 0 R /Info ${info} 0 R >>\nstartxref\n${x}\n%%EOF\n`,
  );
  return new Blob(pezzi, {type: 'application/pdf'});
}
