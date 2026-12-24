"""Builds every drawing of the site from one source: dati/glifi.json, immagini/glifi.svg and
latex/vinyasa.sty; it also calls tools/testi.py. Needs numpy, scipy and shapely.
  python3 tools/glifi/costruisci.py"""

import re
import sys
from pathlib import Path
import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import testi
from percorsi import DATI, IMMAGINI, LATEX, STRUMENTI, scrivi_json
from pose import POSES, disegno
from body import THIGH, SHANK, UPARM, FOREARM
from outline import beziers, svg_path

W, H, FLOOR = 110, 126, 2.2  # common box: every figure at one scale, 100 = standing height


def tikz(B):
    n = lambda v: ('%.2f' % (v + 0.0)).rstrip('0').rstrip('.').replace('-0', '-0') or '0'
    return ' '.join(
        f'({n(r[0][0][0])},{n(r[0][0][1])})'
        + ''.join('..controls({},{})and({},{})..({},{})'.format(*tuple(n(v) for v in c[1:].ravel())) for c in r)
        + '--cycle'
        for r in B
    )


# ---- redrawn figures -----------------------------------------------------------
G, STY = {}, {}
for k, (_name, fn) in POSES.items():
    b, order, far = fn()
    N, F = disegno(b, order, far)
    full = N if F is None or F.is_empty else N.union(F)
    x0, y0, x1, y1 = full.bounds
    for limb, (a, c, _) in b.report.items():
        t = (THIGH, SHANK) if 'leg' in limb else (UPARM, FOREARM)
        assert abs(a - t[0]) < 1e-6 and abs(c - t[1]) < 1e-6, (k, limb)
    q = min(1, 107.5 / (x1 - x0))
    assert q > 0.88 and q * (y1 - y0) < H - FLOOR, (k, x1 - x0, y1 - y0)  # splits and long reaches are reduced a little
    mv = lambda B: [[(c + np.array([-(x0 + x1) / 2, -y0])) * q for c in r] for r in B]
    near = mv(beziers(N, fine=b.fine()))
    back = mv(beziers(F, fine=b.fine())) if F is not None and not F.is_empty else []
    G[k] = dict(w=round(q * (x1 - x0), 1), h=round(q * (y1 - y0), 1), a=svg_path(near))
    STY[k] = (near, back)
    if back:
        G[k]['b'] = svg_path(back)

# ---- the web and the names -------------------------------------------------------
asana = testi.scrivi()
assert {a['k'] for a in asana} == set(G), set(G) ^ {a['k'] for a in asana}


def stretto(d):
    out, cur = '', (0, 0)
    for c, r in re.findall(r'([MLCZ])([^MLCZ]*)', d):
        n = [round(float(v) * 100) for v in re.findall(r'-?(?:\d+\.?\d*|\.\d+)', r)]
        step = 6 if c == 'C' else 2
        out += c.lower()
        first = True
        for i in range(0, len(n), step):
            for j, v in enumerate(n[i : i + step]):
                t = str(v - cur[j % 2])
                out += t if first or t[0] == '-' else ' ' + t
                first = False
            cur = (n[i + step - 2], n[i + step - 1])
    return out


scrivi_json(
    DATI / 'glifi.json',
    dict(
        w=W,
        h=H,
        floor=FLOOR,
        g={a['k']: {x: stretto(v) if x in 'ab' else v for x, v in G[a['k']].items()} for a in asana},
    ),
)
sym = lambda k, g: (
    f'<symbol id="{k}" viewBox="{-W / 2:g} {-(H - FLOOR):g} {W} {H}">'
    + (f'<path fill="currentColor" fill-opacity=".5" d="{g["b"]}"/>' if 'b' in g else '')
    + f'<path fill="currentColor" d="{g["a"]}"/></symbol>'
)
(IMMAGINI / 'glifi.svg').write_text(
    '<svg xmlns="http://www.w3.org/2000/svg">\n' + '\n'.join(sym(k, G[k]) for k in STY) + '\n</svg>\n'
)

# ---- LaTeX -----------------------------------------------------------------------
tex = '\n'.join(
    '\\vv@declare{{{}}}{{{}}}{{{}}}'.format(
        k, '\\path[vv far]' + tikz(b) + ';' if b else '', '\\path[vv near]' + tikz(n) + ';'
    )
    for k, (n, b) in STY.items()
)
head = (STRUMENTI / 'glifi' / 'vinyasa-testa.sty').read_text(encoding='utf8')
(LATEX / 'vinyasa.sty').write_text(head.replace('%%GLIFI%%', tex), encoding='utf8')
print(len(G), 'figures')
