"""Builds every drawing of the site from one source: assets/glifi.json, assets/glifi.svg,
assets/repertorio.json and latex/vinyasa.sty. Needs numpy, scipy and shapely.
  python3 tools/glifi/costruisci.py"""
import json, math, os, re, sys
import numpy as np
from shapely.geometry import Point
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..', '..')
sys.path.insert(0, HERE)
from poses2 import POSES
from body import THIGH, SHANK, UPARM, FOREARM
from outline import beziers, svg_path
W, H, FLOOR = 110, 126, 2.2       # common box: every figure at one scale, 100 = standing height

def tikz(B):
    n = lambda v: ('%.2f' % (v + 0.0)).rstrip('0').rstrip('.').replace('-0', '-0') or '0'
    return ' '.join('(%s,%s)' % (n(r[0][0][0]), n(r[0][0][1])) + ''.join('..controls(%s,%s)and(%s,%s)..(%s,%s)' % tuple(n(v) for v in c[1:].ravel()) for c in r) + '--cycle' for r in B)

# ---- redrawn figures -----------------------------------------------------------
G, STY = {}, {}
for k, (name, fn) in POSES.items():
    b, order, far = fn(); N, F = b.draw(order, far)
    full = N if F is None or F.is_empty else N.union(F); x0, y0, x1, y1 = full.bounds
    for limb, (a, c, _) in b.report.items():
        t = (THIGH, SHANK) if 'leg' in limb else (UPARM, FOREARM)
        assert abs(a - t[0]) < 1e-6 and abs(c - t[1]) < 1e-6, (k, limb)
    assert x1 - x0 < W - 2 and y1 - y0 < H - FLOOR, (k, x1 - x0, y1 - y0)
    mv = lambda B: [[c + np.array([-(x0 + x1) / 2, -y0]) for c in r] for r in B]
    near = mv(beziers(N, fine=b.fine())); back = mv(beziers(F, fine=b.fine())) if F is not None and not F.is_empty else []
    G[k] = dict(n=1, w=round(x1 - x0, 1), h=round(y1 - y0, 1), a=svg_path(near)); STY[k] = (near, back)
    if back: G[k]['b'] = svg_path(back)

# ---- figures not redrawn yet: strokes of yogasana.sty, converted to paths ----------
src = open(os.path.join(HERE, 'yogasana.sty')).read()
old = dict(re.findall(r'\\newcommand\{\\(pose\w+)\}\{\\begin\{tikzpicture\}\[asanaglyph\]\\asanabbx(.*?)\\end\{tikzpicture\}\}', src, re.S))
reg = dict(re.findall(r'^\\DeclareAsana\{(.*?)\}\{\\(pose\w+)\}', src, re.M))
num = r'(-?[\d.]+)'; S = H / 22       # the old box is 22 units high
def polar(a, r): a = math.radians(float(a)); return float(r) * math.cos(a), float(r) * math.sin(a)
f = lambda v: ('%.2f' % v).rstrip('0').rstrip('.') if abs(v) > .004 else '0'
P = lambda x, y: f(x * S) + ' ' + f(-y * S)
def ring(x, y, r):
    k = .5523 * r
    return f'M{P(x+r,y)}C{P(x+r,y+k)} {P(x+k,y+r)} {P(x,y+r)}C{P(x-k,y+r)} {P(x-r,y+k)} {P(x-r,y)}C{P(x-r,y-k)} {P(x-k,y-r)} {P(x,y-r)}C{P(x+k,y-r)} {P(x+r,y-k)} {P(x+r,y)}Z'
def crescent(x, y, r, x2, y2, r2):
    g = Point(x, y).buffer(r, quad_segs=64).difference(Point(x2, y2).buffer(r2, quad_segs=64))
    return svg_path([[c * S for c in q] for q in beziers(g, sig=.05)])
def convert(body):
    body = re.sub(r'\\foreach \\a in \{0,45,\.\.\.,315\}\{(.*?;)\}', lambda m: ''.join(m[1].replace('\\a', str(a)) for a in range(0, 360, 45)), body, flags=re.S)
    strokes, fills = '', ''
    for st in map(str.strip, body.split(';')):
        if not st: continue
        m = re.match(r'\\(draw|fill)(\[[^\]]*\])?\s*', st); op, opt, r = m[1], m[2] or '', st[m.end():].strip()
        if 'even odd' in opt or 'white' in opt:
            c = [tuple(map(float, t)) for t in re.findall(rf'\({num},{num}\) circle\({num}\)', r)]
            if 'even odd' in opt: fills += crescent(*c[0], *c[1])
            else: fills = fills.replace(last_ring, crescent(*last, *c[0]))
            continue
        r = re.sub(rf'\(\[shift=\{{\({num},{num}\)\}}\]{num}:{num}\)', lambda k: '(%.4f,%.4f)' % (float(k[1]) + polar(k[3], k[4])[0], float(k[2]) + polar(k[3], k[4])[1]), r)
        k = re.fullmatch(rf'\({num},{num}\)\+\({num}:{num}\)--\+\({num}:{num}\)', r)
        if k:
            x, y = float(k[1]), float(k[2]); a, c = polar(k[3], k[4]), polar(k[5], k[6])
            strokes += f'M{P(x+a[0],y+a[1])}L{P(x+c[0],y+c[1])}'; continue
        d, cur, pos, pend = '', None, 0, 'M'
        while pos < len(r):
            for pat, kind in ((rf'\s*\({num},{num}\)', 'p'), (r'\s*--', 'L'), (rf'\s*to\[out={num},in={num}\]', 'C'), (rf'\s*circle\s*\({num}\)', 'O')):
                m = re.compile(pat).match(r, pos)
                if m: break
            else: raise SystemExit('not understood: ' + st)
            pos = m.end()
            if kind == 'p':
                p = (float(m[1]), float(m[2]))
                if isinstance(pend, tuple):
                    q = .3915 * math.dist(cur, p); o, i = polar(pend[0], q), polar(pend[1], q)
                    d += f'C{P(cur[0]+o[0],cur[1]+o[1])} {P(p[0]+i[0],p[1]+i[1])} {P(*p)}'
                else: d += pend + P(*p)
                cur, pend = p, 'M'
            elif kind == 'L': pend = 'L'
            elif kind == 'C': pend = (m[1], m[2])
            else: d = ring(*cur, float(m[1])); last = (*cur, float(m[1])); last_ring = d
        if op == 'draw': strokes += d
        else: fills += d
    return strokes, fills
BAR = round(1.25 * 25.4 / 72.27 / .62 * S, 2)
for k, c in reg.items():
    if k in G: continue
    s, a = convert(old[c]); xy = np.array([[float(v) for v in p.split()] for p in re.findall(r'-?[\d.]+ -?[\d.]+', s + a)])
    G[k] = dict(w=round(float(np.ptp(xy[:, 0])) + BAR, 1), h=round(float(-xy[:, 1].min()) + BAR / 2, 1), s=s, a=a)

# ---- repertoire ------------------------------------------------------------------
fams, asana = [], []
for line in open(os.path.join(HERE, '..', 'repertorio.txt'), encoding='utf8'):
    line = line.strip()
    if not line or line[0] == '#': continue
    if line[0] == '[': fams.append(line[1:-1]); continue
    k, n, it, *due = line.split('|'); asana.append(dict(k=k, n=n, i=it, f=len(fams) - 1, **({'d': 1} if due else {})))
assert {a['k'] for a in asana} == set(G) == set(reg), set(G) ^ {a['k'] for a in asana}
alias = {}
for a, k in re.findall(r'^\\AsanaAlias\{(.*?)\}\{(.*?)\}', src, re.M): alias.setdefault(k, []).append(a.replace('-', ' '))
alias['setu-bandha-sarvangasana'] = alias.pop('setu-bandhasana')      # «bridge» is the pose with the feet close to the pelvis
for a in asana:
    if a['k'] in alias: a['e'] = ', '.join(alias[a['k']])
out = lambda p, d: open(os.path.join(ROOT, 'assets', p), 'w', encoding='utf8').write(json.dumps(d, ensure_ascii=False, separators=(',', ':')))
out('glifi.json', dict(w=W, h=H, floor=FLOOR, bar=BAR, g={a['k']: G[a['k']] for a in asana}))
out('repertorio.json', dict(famiglie=fams, asana=asana))
sym = lambda k, g: f'<symbol id="{k}" viewBox="{-W/2:g} {-(H-FLOOR):g} {W} {H}">' + (f'<path fill="currentColor" fill-opacity=".5" d="{g["b"]}"/>' if 'b' in g else '') + f'<path fill="currentColor" d="{g["a"]}"/></symbol>'
open(os.path.join(ROOT, 'assets', 'glifi.svg'), 'w').write('<svg xmlns="http://www.w3.org/2000/svg">\n' + '\n'.join(sym(k, G[k]) for k in STY) + '\n</svg>\n')

# ---- LaTeX -----------------------------------------------------------------------
tex = '\n'.join('\\vv@declare{%s}{%s}{%s}' % (k, '\\path[vv far]' + tikz(b) + ';' if b else '', '\\path[vv near]' + tikz(n) + ';') for k, (n, b) in STY.items())
head = open(os.path.join(HERE, 'vinyasa-testa.sty'), encoding='utf8').read()
open(os.path.join(ROOT, 'latex', 'vinyasa.sty'), 'w', encoding='utf8').write(head.replace('%%GLIFI%%', tex))
print(len(STY), 'redrawn,', len(G) - len(STY), 'still in the first style;', len(asana), 'asanas in', len(fams), 'families')
