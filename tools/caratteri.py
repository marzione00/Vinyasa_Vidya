"""Builds the fonts of the site: Latin and transliteration letters only.
Chakra Petch has every letter. IBM Plex lacks the letters with a dot below or above: they are
composed here from its own glyphs. The result is renamed, as the Open Font License requires.
Usage: python3 caratteri.py folder-with-merged-ttf caratteri"""

import sys
import os
from percorsi import DATI, scrivi_json
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphComponent

src, out = sys.argv[1:3]
JOBS = [
    ('chakra-petch-600', 'Vidya Title', 600),
    ('chakra-petch-700', 'Vidya Title', 700),
    ('ibm-plex-sans-400', 'Vidya Sans', 400),
    ('ibm-plex-sans-600', 'Vidya Sans', 600),
    ('ibm-plex-mono-400', 'Vidya Mono', 400),
    ('ibm-plex-mono-500', 'Vidya Mono', 500),
]
BELOW = {
    'ṛ': 'r',
    'ṣ': 's',
    'ṭ': 't',
    'ḍ': 'd',
    'ṇ': 'n',
    'ṃ': 'm',
    'ḥ': 'h',
    'ḷ': 'l',
    'Ṛ': 'R',
    'Ṣ': 'S',
    'Ṭ': 'T',
    'Ḍ': 'D',
    'Ṇ': 'N',
    'Ṃ': 'M',
    'Ḥ': 'H',
}
ABOVE = {'ṅ': 'n', 'Ṅ': 'N'}
metrics = {}
for name, family, weight in JOBS:
    f = TTFont(f'{src}/{name}.ttf')
    cm = f.getBestCmap()
    gl = f['glyf']
    hm = f['hmtx']
    new = {}
    dot = cm[ord('.')]
    dg = gl[dot]
    dg.recalcBounds(gl)

    def box(g, gl=gl):
        q = gl[g]
        q.recalcBounds(gl)
        return q.xMin, q.yMin, q.xMax, q.yMax

    for table, below in ((BELOW, True), (ABOVE, False)):
        for ch, base in table.items():
            if ord(ch) in cm:
                continue
            b = cm[ord(base)]
            x0, y0, x1, y1 = box(b)
            g = Glyph()
            g.numberOfContours = -1
            g.components = []
            k = 0.86
            w = (dg.xMax - dg.xMin) * k
            h = (dg.yMax - dg.yMin) * k
            cx = (x0 + x1) / 2 if ch not in 'ṛ' else (x0 + x1) / 2 - 40
            y = -75 - h if below else y1 + 85
            for n, dx, dy, s in ((b, 0, 0, None), (dot, cx - w / 2 - dg.xMin * k, y - dg.yMin * k, k)):
                c = GlyphComponent()
                c.glyphName = n
                c.x, c.y = round(dx), round(dy)
                c.flags = 0x0004
                if s:
                    c.transform = [[s, 0], [0, s]]
                g.components.append(c)
            gn = f'uni{ord(ch):04X}'
            gl[gn] = g
            hm[gn] = hm[b]
            new[ord(ch)] = gn
    if ord('ṝ') not in cm and new:
        r, m = new[ord('ṛ')], cm[ord('ā')]
    f.setGlyphOrder(list(dict.fromkeys(f.getGlyphOrder() + list(new.values()))))
    f['maxp'].numGlyphs = len(f.getGlyphOrder())
    for t in f['cmap'].tables:
        if t.isUnicode():
            t.cmap.update(new)
    ps = family.replace(' ', '') + '-' + str(weight)
    for r in list(f['name'].names):
        if r.nameID in (1, 16):
            r.string = family
        elif r.nameID in (4,):
            r.string = f'{family} {weight}'
        elif r.nameID in (3, 6):
            r.string = ps
        elif r.nameID == 7:
            f['name'].names.remove(r)
    if 'GDEF' in f and new:
        del f['GDEF']
    if 'GPOS' in f and new:
        del f['GPOS']
    if 'GSUB' in f:
        del f['GSUB']
    for g in new.values():
        gl[g].recalcBounds(gl)
    slug = family.lower().replace(' ', '-') + f'-{weight}'
    f.save(f'{out}/{slug}.ttf')
    f = TTFont(f'{out}/{slug}.ttf')
    order = {n: i for i, n in enumerate(f.getGlyphOrder())}
    cm = f.getBestCmap()
    metrics[slug] = dict(
        name=ps,
        asc=f['hhea'].ascent,
        desc=f['hhea'].descent,
        bbox=[f['head'].xMin, f['head'].yMin, f['head'].xMax, f['head'].yMax],
        cap=getattr(f['OS/2'], 'sCapHeight', 700),
        n=len(order),
        glyphs={str(c): [order[g], f['hmtx'][g][0]] for c, g in sorted(cm.items())},
    )
    f.flavor = 'woff2'
    f.save(f'{out}/{slug}.woff2')
    missing = [c for c in 'āīūṛṣṭḍṇṅñśṃḥĀĪŪṚṢṬḌṆÑŚṂḤ’·–×àèéìòù«»' if ord(c) not in cm]
    print(slug, len(cm), os.path.getsize(f'{out}/{slug}.woff2'), 'missing', missing)
scrivi_json(DATI / 'metriche.json', metrics)
