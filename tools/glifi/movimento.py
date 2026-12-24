"""The sun salutation in motion, from the same body as the drawings: dati/movimento.json.
  python3 tools/glifi/movimento.py [contact_sheet.png]
Key poses are given in profile. Every quantity (pelvis, angles of spine, head, arms and feet, ankles)
runs through the keys on one monotone curve; a hand on the floor stays there by inverse kinematics.
In profile the two sides coincide, so one side is enough. The output holds only discs: the page joins
them as the model does, with convex hulls."""

import math
import sys
from pathlib import Path
import numpy as np
from scipy.interpolate import PchipInterpolator
from body import *

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from percorsi import DATI, scrivi_json

d = lambda a: V(math.cos(math.radians(a)), math.sin(math.radians(a)), 0)
W0 = (10, 2.8)  # the wrist on the floor
STEP, HOLD = 2.8, 1.4  # seconds of a movement and of the rest in a pose
# pelvis, spine at the pelvis and at the neck, neck, head, bulge, ankle, foot, toes, hands (angles of arm, forearm, hand, or W0)
K = dict(
    tada=dict(p=(0, 53), u=(89, 91), n=84, h=90, b=1, a=(-1, 4), f=0, t=0, m=(-93, -84, -86)),
    urdhva=dict(p=(1, 53), u=(86, 95), n=98, h=106, b=1.1, a=(-1, 4), f=0, t=0, m=(88, 90, 91)),
    piega=dict(p=(-6, 52), u=(28, 8), n=5, h=2, b=0.9, a=(-1, 4), f=0, t=0, m=(-28, -10, -14)),
    uttana=dict(p=(-3, 53), u=(-37, -97), n=-93, h=-93, b=0.7, a=(-1, 4), f=0, t=0, m=W0),
    ardha=dict(p=(-4, 52.6), u=(7, 0), n=17, h=41, b=1, a=(-1, 4), f=0, t=0, m=(-84, -78, -80)),
    appoggio=dict(p=(-5, 45), u=(-24, -42), n=-20, h=0, b=0.8, a=(-1, 4), f=0, t=0, m=W0),
    balzo=dict(p=(-13, 45), u=(-22, -30), n=-10, h=12, b=0.8, a=(-14, 15), f=-55, t=-20, m=W0),
    asse=dict(s=(20, 27), u=(-2, 6), n=6, h=20, b=0.8, a=(None, 11), f=-76, t=-4, m=W0),
    chatur=dict(s=(26.6, 18.3), u=(6, 6), n=8, h=24, b=0.7, a=(None, 9.2), f=-79, t=0, m=W0),
    umukha=dict(s=(9.6, 33.9), u=(37, 89), n=97, h=117, b=1, a=(None, 3.2), f=-177, t=-177, m=W0),
    amukha=dict(p=(-28.4, 48.4), u=(-51, -51), n=-65, h=-66, b=0.8, a=(-50.5, 4), f=0, t=0, m=W0),
    molla=dict(p=(-28, 43), u=(-44, -40), n=-25, h=-5, b=0.8, a=(-48, 7), f=-34, t=0, m=W0),
)
# key, seconds from the one before; a name in capitals marks the pose reached: asana, phase, number of the vinyasa
F = [
    ('tada', 0, None),
    ('urdhva', STEP, ('urdhva-vrksasana', 'i', 1)),
    ('urdhva', HOLD * 0.3, None),
    ('piega', STEP * 0.55, None),
    ('uttana', STEP * 0.5, ('uttanasana', 'e', 2)),
    ('uttana', HOLD * 0.3, None),
    ('ardha', STEP * 0.8, ('ardha-uttanasana', 'i', 3)),
    ('ardha', HOLD * 0.3, None),
    ('appoggio', STEP * 0.32, None),
    ('balzo', STEP * 0.24, None),
    ('asse', STEP * 0.26, None),
    ('chatur', STEP * 0.38, ('chaturanga-dandasana', 'e', 4)),
    ('chatur', HOLD * 0.3, None),
    ('umukha', STEP, ('urdhva-mukha-svanasana', 'i', 5)),
    ('umukha', HOLD * 0.3, None),
    ('amukha', STEP, ('adho-mukha-svanasana', 'e', 6)),
    ('amukha', 2 * STEP, None),
    ('molla', STEP * 0.3, None),
    ('balzo', STEP * 0.3, None),
    ('appoggio', STEP * 0.26, None),
    ('ardha', STEP * 0.4, ('ardha-uttanasana', 'i', 7)),
    ('ardha', HOLD * 0.3, None),
    ('uttana', STEP * 0.8, ('uttanasana', 'e', 8)),
    ('uttana', HOLD * 0.3, None),
    ('piega', STEP * 0.5, None),
    ('urdhva', STEP * 0.55, ('urdhva-vrksasana', 'i', 9)),
    ('urdhva', HOLD * 0.3, None),
    ('tada', STEP, ('tadasana', 'e', 0)),
    ('tada', 2 * STEP, None),
]


def spine(k):
    return Figure(
        (*k['p'], 0), d(k['u'][0]), d(k['u'][1]), neck=d(k['n']), head=d(k['h']), face=d(k['h'] - 90), bulge=k['b']
    )


def ang(v):
    return math.degrees(math.atan2(v[1], v[0]))


def shift(b):
    c, u, l, f = b.chest
    return u * 1.2


def shoulder(b):
    return b.S['R'] + shift(b)


def arm_angles(k):
    if len(k['m']) == 3:
        return k['m']
    s = shoulder(spine(k))
    w = V(*k['m'], s[2])
    dd = ang(w - s)
    e, w2 = ik(s, w, d(dd - 90), UPARM, FOREARM)
    assert np.linalg.norm(w2 - w) < 0.8, ('hand misses the floor', k, np.linalg.norm(w2 - w))
    un = lambda a: a - 360 if a > 100 else a
    return un(ang(e - s)), un(ang(w2 - e)), -7


for k in K.values():  # a key may give the shoulder: pelvis and ankle, with the leg straight, follow
    if 's' in k:
        o = shoulder(spine({**k, 'p': (0, 0)}))
        k['p'] = (k['s'][0] - o[0], k['s'][1] - o[1])
    if k['a'][0] is None:
        k['a'] = (k['p'][0] - math.sqrt(48.9**2 - (k['p'][1] - k['a'][1]) ** 2), k['a'][1])
T = np.cumsum([x[1] for x in F])
keys = [K[x[0]] for x in F]
rows = np.array(
    [[*k['p'], *k['u'], k['n'], k['h'], k['b'], *k['a'], k['f'], k['t'], *arm_angles(k)] for k in keys], float
)
curve = PchipInterpolator(T, rows)
floor = [len(k['m']) == 2 for k in keys]


def figure(t):
    v = curve(t)
    i = min(int(np.searchsorted(T, t, 'right')) - 1, len(T) - 2)
    breath = 0.12 * math.sin((t - T[i]) / STEP * math.pi) if F[i][0] == F[i + 1][0] and T[i + 1] - T[i] > STEP else 0
    b = spine(dict(p=v[:2], u=v[2:4], n=v[4], h=v[5], b=v[6] + breath))
    s = shoulder(b)
    h = b.H['R']
    a = V(v[7], v[8], h[2])
    low = min(q[1] - r for hs in b.foot(a, d(v[9]), d(v[9] - 90), d(v[10])) for q, r in hs)
    if low < 0:
        a[1] -= low  # the ankle rises while the foot rolls over the toes
    b.leg('R', a, d(ang(a - h) + 90), d(v[9]), d(v[9] - 90), toes=d(v[10]))
    if floor[i] and floor[i + 1]:
        w = V(*W0, s[2])
        pole = d(ang(w - s) - 90)
    else:
        e = s + d(v[11]) * UPARM
        w = e + d(v[12]) * FOREARM
        pole = (
            e - s - U(w - s) * ((e - s) @ U(w - s))
            if np.linalg.norm(np.cross(U(e - s), U(w - s))) > 1e-6
            else d(v[11] - 90)
        )
    b.arm('R', w, pole, d(v[13]), shift=shift(b))
    return b


THIN = {'torso': 4, 'thighR': 4, 'shankR': 4, 'uparmR': 4, 'farmR': 4}


def discs(b):
    """[(part, hulls as lists of discs)]: coincident discs are kept once, long chains are thinned."""
    out = []
    for n in ('torso', 'head', 'thighR', 'shankR', 'uparmR', 'farmR'):
        hs = [
            list({(round(q[0], 4), round(q[1], 4), round(r, 4)): (q[0], q[1], r) for q, r in h}.values())
            for h in b.parts[n].hulls
        ]
        [h for h in hs if len(h) == 2]
        m = THIN.get(n, 1)
        run, new = [], []
        for h in hs:  # a chain of joined pairs
            if len(h) == 2 and (not run or math.dist(run[-1][:2], h[0][:2]) < 1e-3):
                run = run or [h[0]]
                run.append(h[1])
            else:
                if run:
                    new += chain(run, m)
                run = []
                new.append(h) if len(h) != 2 else run.extend(h)
        if run:
            new += chain(run, m)
        out.append((n, new))
    return out


def chain(r, m):
    q = r[::m] if (len(r) - 1) % m == 0 else r[::m] + [r[-1]]
    return [[q[i], q[i + 1]] for i in range(len(q) - 1)]


if __name__ == '__main__':
    n = int(round(T[-1] * 4))
    ts = np.linspace(0, T[-1], n + 1)[:-1]  # four samples a second, joined by cubic curves in the page
    frames, shape = [], None
    for t in ts:
        b = figure(t)
        index, pts, form = {}, [], []
        for name, hs in discs(b):
            hh = []
            for h in hs:
                ii = []
                for x, y, r in h:
                    key = (round(x, 5), round(y, 5), round(r, 5), name)
                    if key not in index:
                        index[key] = len(pts)
                        pts.append((x, y, r))
                    ii.append(index[key])
                hh.append(ii)
            form.append((name, hh))
        sh = (form, [round(p[2], 2) for p in pts])
        shape = shape or sh
        assert sh == shape, ('the body changed its make at', t, len(pts), len(shape[1]))
        y = min(p[1] - p[2] for p in pts)
        if y < -1.4:
            print(f'below the floor at {t:.2f}: {y:.1f}')
        frames.append([v for x, yy, r in pts for v in (round(x * 50), round((yy - min(y, 0)) * 50))])
    F0 = frames
    delta = [frames[0]] + [
        [a - c for a, c in zip(x, y, strict=False)] for x, y in zip(frames[1:], frames, strict=False)
    ]
    data = dict(
        t=round(float(T[-1]), 3),
        g=GAP,
        parti=[[n[:5], h] for n, h in shape[0]],
        r=shape[1],
        fasi=[
            [round(float(T[i]), 3), round(float(T[j]), 3), *F[i][2]]
            for i in range(len(F))
            if F[i][2]
            for j in [next((j for j in range(i - 1, 0, -1) if F[j - 1][0] == F[j][0]), 0)]
        ],
        q=delta,
    )
    p = DATI / 'movimento.json'
    scrivi_json(p, data)
    print(len(frames), 'samples,', len(shape[1]), 'discs,', p.stat().st_size // 1024, 'kB')
    print(data['fasi'])
    if len(sys.argv) > 1:
        import cairosvg
        from outline import beziers, svg_path

        ts = np.linspace(0, T[-1] - 2 * STEP, 48)
        s = ''
        for i, t in enumerate(ts):
            b = figure(t)
            N, _ = b.draw(['torso', 'head', 'thighR', 'shankR', 'uparmR', 'farmR'])
            s += f'<svg x="{i % 8 * 240}" y="{i // 8 * 220}" width="240" height="220" viewBox="-80 -118 130 122"><path d="M-78 0H48" stroke="#ccc"/><path fill="#7a3e2a" d="{svg_path(beziers(N, fine=b.fine()))}"/><text x="-76" y="-108" font-size="7">{t:.1f}</text></svg>'
        cairosvg.svg2png(
            f'<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1320"><rect width="100%" height="100%" fill="#fff"/>{s}</svg>'.encode(),
            write_to=sys.argv[1],
        )
