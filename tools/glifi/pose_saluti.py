"""Second set: sun salutations, standing, seated and closing asanas."""

from pose_base import *

NEARLAST = ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'thighR', 'shankR', 'uparmR', 'farmR']
HEADTOP = [n for n in NEARLAST if n != 'head'] + ['head']
FRONT = ['head', 'torso', 'thighR', 'thighL', 'shankR', 'shankL', 'uparmL', 'uparmR', 'farmL', 'farmR']


def both(b, leg=None, arm=None):
    for s, z in (('R', 1), ('L', -1)):
        if leg:
            b.leg(s, *leg(z))
        if arm:
            a = arm(z)
            b.arm(s, *a[0], **a[1])


def A(*a, **k):
    return a, k


@pose('tadasana', 'Tāḍāsana')
def f():
    b = Figure((0, 53, 0), Y, Y, left0=X, face=Z)
    for s, k in (('L', 1), ('R', -1)):
        b.leg(s, (3.6 * k, 4, 0), (0, 0, 1), (0.22 * k, 0, 1), -Y)
        b.arm(s, (13.5 * k, 48.5, 2), (k, 0, -0.6), (0.05 * k, -1, 0.1), wide=Z)
    b.seams = [(0, 47, 0)]
    return b, FRONT, ()


@pose('urdhva-vrksasana', 'Ūrdhva Hastāsana')
def f():
    b = Figure((0, 53, 0), Y, Y, left0=X, face=Z)
    for s, k in (('L', 1), ('R', -1)):
        b.leg(s, (3.6 * k, 4, 0), (0, 0, 1), (0.22 * k, 0, 1), -Y)
        b.arm(s, (1.6 * k, 110, 0), (k, 0, -0.2), (-0.02 * k, 1, 0), shift=(-1.2 * k, 2.5, 0), wide=Z)
    b.seams = [(0, 47, 0)]
    return b, FRONT, ()


@pose('uttanasana', 'Uttānāsana')
def f():
    b = Figure(
        (-3, 53, 0),
        (0.8, -0.6, 0),
        (-0.12, -1, 0),
        neck=(-0.05, -1, 0),
        head=(-0.05, -1, 0),
        face=(-1, 0, 0),
        bulge=0.7,
    )
    both(b, lambda z: ((-1, 4, z), (1, 0, 0), X, -Y), lambda z: A((10, 2.8, 8 * z), (1, 0.2, 0.2 * z), (1, -0.1, 0)))
    return b, NEARLAST, FAR


@pose('ardha-uttanasana', 'Ardha Uttānāsana')
def f():
    b = Figure(
        (-4, 52.6, 0), (0.97, 0.12, 0), (1, 0.0, 0), neck=(0.95, 0.3, 0), head=(0.75, 0.66, 0), face=(0.66, -0.75, 0)
    )
    both(b, lambda z: ((-1, 4, z), (1, 0, 0), X, -Y), lambda z: A((9, 26, 8 * z), (1, 0, 0), (-0.35, -1, 0)))
    return b, NEARLAST, FAR


def plank(sh, el):
    def f():
        ax = 9.2
        up = U((76, sh - ax, 0))
        V(-48.9 * 0.0, 0, 0)
        p = V(0, ax, 0) + up * 48.95
        b = Figure(p, up, up, neck=up, head=U(up + V(0, 0.12, 0)), face=(0.1, -1, 0), bulge=0.7)
        w = b.S['R']
        both(
            b,
            lambda z: ((0, ax, z), (0, 1, 0), (0.2, -1, 0), (-1, -0.2, 0), (1, 0.1, 0)),
            lambda z: A((w[0] - el, 2.8, 9 * z), (-1, -0.1, 0), (1, -0.13, 0)),
        )
        if el > 5:
            b.merge = {(a, c) for a in ('torso', 'thighR', 'head') for c in ('uparmR', 'farmR')}
        return b, NEARLAST, FAR

    return f


pose('chaturanga-dandasana', 'Caturaṅga Daṇḍāsana')(plank(18.3, 16.8))
pose('phalakasana', 'Phalakāsana')(plank(37.2, 0.5))


@pose('urdhva-mukha-svanasana', 'Ūrdhva Mukha Śvānāsana')
def f():
    b = Figure((0, 12.6, 0), (0.8, 0.6, 0), (0.02, 1, 0), neck=(-0.12, 1, 0), head=(-0.45, 0.9, 0), face=(0.9, 0.45, 0))
    sx = b.S['R'][0]
    both(
        b,
        lambda z: ((-48.2, 3.2, z), (0, 1, 0), (-1, -0.05, 0), (0, 1, 0)),
        lambda z: A((sx + 0.5, 2.8, 9 * z), (-1, 0, 0), (1, -0.13, 0)),
    )
    return b, NEARLAST, FAR


@pose('utkatasana', 'Utkaṭāsana')
def f():
    b = Figure(
        (-15, 33.5, 0), (0.62, 0.8, 0), (0.3, 0.96, 0), neck=(0.2, 1, 0), head=(-0.42, 0.9, 0), face=(0.9, 0.42, 0)
    )
    both(
        b,
        lambda z: ((0, 4, z), (1, 0, 0), X, -Y),
        lambda z: A((12.5, 88, 5 * z), (1, 0, 0), (0.36, 0.93, 0), shift=(0.8, 2.5, 0)),
    )
    return b, NEARLAST, FAR


@pose('virabhadrasana-i', 'Vīrabhadrāsana I')
def f():
    b = Figure(
        (0, 30.5, 0), (0.12, 1, 0), (-0.05, 1, 0), neck=(-0.1, 1, 0), head=(-0.55, 0.84, 0), face=(0.84, 0.55, 0)
    )
    b.leg('R', (24.5, 4, 3), (1, 0.3, 0), X, -Y)
    b.leg('L', (-41, 4, -3), (0, 1, 0), (0.8, 0, -0.6), -Y)
    both(b, None, lambda z: A((0, 90, 3 * z), (1, 0, 0), (-0.02, 1, 0), shift=(0, 2.5, 0)))
    return b, NEARLAST, FAR


@pose('virabhadrasana-ii', 'Vīrabhadrāsana II')
def f():
    b = Figure((0, 30.5, 0), Y, Y, left0=X, face=X)
    b.leg('L', (28.5, 4, 0), (1, 0.4, 0), X, -Y)
    b.leg('R', (-45.5, 4, 0), (0, 0, 1), (-0.35, 0, 0.94), -Y)
    b.arm('L', (40.4, 57.6, 0), (0, 0, -1), X)
    b.arm('R', (-40.4, 57.6, 0), (0, 0, -1), -X)
    return b, FRONT, ()


@pose('parsvakonasana', 'Utthita Pārśvakoṇāsana')
def f():
    b = Figure(
        (0, 31, 0),
        (0.8, 0.6, 0),
        (0.86, 0.5, 0),
        left0=(0.6, -0.8, 0),
        left1=(0.5, -0.86, 0),
        neck=(0.86, 0.5, 0),
        head=(0.8, 0.6, 0),
        face=(-0.5, 0.8, 0.4),
    )
    b.leg('L', (28, 4, -2), (1, 0.4, 0), X, -Y)
    b.leg('R', (-40, 4, 0), (0, 0, 1), (-0.35, 0, 0.94), -Y)
    b.arm('L', (31.5, 3.2, 9), (0, 0, 1), (0.9, -0.15, 0.1))
    b.arm('R', (47, 71, -3), (0, 0, 1), (0.86, 0.5, 0), shift=(1.5, 1, 0))
    return b, ['thighR', 'shankR', 'uparmR', 'farmR', 'head', 'torso', 'thighL', 'shankL', 'uparmL', 'farmL'], ()


@pose('prasarita-padottanasana-a', 'Prasārita Pādottānāsana A')
def f():
    b = Figure(
        (0, 41, 0), (0, -0.55, 0.85), (0, -1, -0.1), left0=X, neck=(0, -1, -0.1), head=(0, -1, -0.15), face=(0, 0.1, -1)
    )
    for s, k in (('L', 1), ('R', -1)):
        b.leg(s, (35 * k, 4, 0), (0, 0, 1), (0.35 * k, 0, 0.94), -Y)
        b.arm(s, (12.5 * k, 3, 4), (0.7 * k, 0.2, 1), (0.05 * k, -0.25, 1), wide=X)
    return b, ['shankR', 'shankL', 'thighR', 'thighL', 'head', 'torso', 'uparmL', 'uparmR', 'farmL', 'farmR'], ()


@pose('parsvottanasana', 'Pārśvottānāsana')
def f():
    b = Figure(
        (0, 48, 0),
        (0.9, -0.1, 0),
        (0.55, -0.84, 0),
        neck=(0.45, -0.9, 0),
        head=(0.4, -0.92, 0),
        face=(-0.9, -0.4, 0),
        bulge=0.7,
    )
    b.leg('R', (20.5, 4, 3), (1, 0, 0), X, -Y)
    b.leg('L', (-21, 4, -3), (1, 0, 0), (0.8, 0, -0.6), -Y)
    c, u, l, fw = b.at(0.62)
    both(
        b, None, lambda z: A(c - fw * 5.5 + V(0, 0, 3 * z), -u * 1 - fw * 0.25 + V(0, 0, 0.5 * z), u - V(0, 0, 0.3 * z))
    )
    return b, ['farmL', 'uparmL', 'shankL', 'thighL', 'thighR', 'shankR', 'torso', 'head', 'uparmR', 'farmR'], FAR


@pose('utthita-hasta-padangusthasana', 'Utthita Hasta Pādāṅguṣṭhāsana')
def f():
    b = Figure((0, 53, 0), Y, Y)
    b.leg('L', (0, 4, -2), (1, 0, 0), X, -Y)
    b.leg('R', (41, 79.5, 4), (0, 1, 0), (-0.45, 0.9, 0), (0.9, 0.45, 0))
    b.arm('R', (28.5, 86, 7), (0, -1, 0), (0.95, 0.3, 0))
    b.arm('L', (1.5, 56, -9), (-1, 0, 0), (0.5, -0.8, 0.3))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'thighR', 'shankR', 'uparmR', 'farmR'],
        ('farmL', 'uparmL'),
    )


@pose('vrksasana', 'Vṛkṣāsana')
def f():
    b = Figure((0, 53, 0), Y, Y, left0=X, face=Z)
    b.leg('R', (-1.5, 4, 0), (0, 0, 1), (-0.15, 0, 1), -Y)
    b.leg('L', (1.5, 44, 4), (1, -0.35, 0.25), (-0.12, -1, 0), (-1, 0.1, 0.1))
    for s, k in (('L', 1), ('R', -1)):
        b.arm(s, (1.6 * k, 108, 0), (k, 0, -0.2), (-0.02 * k, 1, 0), shift=(-1.2 * k, 2.5, 0), wide=Z)
    return b, ['head', 'torso', 'thighR', 'shankR', 'thighL', 'shankL', 'uparmL', 'uparmR', 'farmL', 'farmR'], ()


@pose('dandasana', 'Daṇḍāsana')
def f():
    b = Figure((0, 7.3, 0), Y, Y)
    both(
        b,
        lambda z: ((48.8, 4.8, z), (0, 1, 0), (0.1, 1, 0), (1, 0, 0)),
        lambda z: A((2.5, 3, 10 * z), (-1, 0, 0), (1, -0.13, 0)),
    )
    return b, NEARLAST, FAR


@pose('paschimottanasana', 'Paścimottānāsana')
def f():
    b = Figure(
        (0, 7.3, 0),
        (0.62, 0.78, 0),
        (1, -0.22, 0),
        neck=(1, -0.2, 0),
        head=(1, -0.15, 0),
        face=(-0.1, -1, 0),
        bulge=0.6,
    )
    both(
        b,
        lambda z: ((48.8, 4.8, z), (0, 1, 0), (0.1, 1, 0), (1, 0, 0)),
        lambda z: A((50, 13.5, 6 * z), (0, 1, 0.3 * z), (1, -0.2, 0)),
    )
    return b, ['farmL', 'uparmL', 'shankL', 'thighL', 'thighR', 'shankR', 'torso', 'head', 'uparmR', 'farmR'], FAR


@pose('janu-sirsasana', 'Jānu Śīrṣāsana')
def f():
    b = Figure(
        (0, 7.3, 0),
        (0.62, 0.78, 0),
        (1, -0.22, 0),
        neck=(1, -0.2, 0),
        head=(1, -0.15, 0),
        face=(-0.1, -1, 0),
        bulge=0.6,
    )
    b.leg('L', (48.8, 4.8, -4), (0, 1, 0), (0.1, 1, 0), (1, 0, 0))
    b.leg('R', (12, 3.2, 2), (0.35, -0.05, 1), (0.9, 0, -0.3), (0, -0.2, -1))
    both(b, None, lambda z: A((50, 13.5, 6 * z - 4), (0, 1, 0.3 * z), (1, -0.2, 0)))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'uparmR', 'farmR', 'shankR', 'thighR'],
        ('farmL', 'uparmL'),
    )


@pose('purvottanasana', 'Pūrvottānāsana')
def f():
    u = U((-0.925, 0.38, 0))
    b = Figure((0, 25.2, 0), u, u, neck=(-0.97, 0.1, 0), head=(-0.9, -0.45, 0), face=(-0.45, 0.9, 0))
    sx = b.S['R'][0]
    both(
        b,
        lambda z: ((45, 7.4, z), (0, 1, 0), (0.9, -0.42, 0), (-0.42, -0.9, 0)),
        lambda z: A((sx - 0.5, 2.8, 9 * z), (-1, 0, 0), (1, -0.13, 0)),
    )
    return b, NEARLAST, FAR


@pose('navasana', 'Nāvāsana')
def f():
    b = Figure((0, 7, 0), (-0.72, 0.7, 0), (-0.5, 0.87, 0), neck=(-0.35, 0.94, 0), head=(-0.2, 1, 0), face=(1, 0.15, 0))
    both(
        b,
        lambda z: ((35.5, 40.5, z), (0, 1, 0), (0.75, 0.66, 0), (0.66, -0.75, 0)),
        lambda z: A((13.5, 30.5, 9 * z), (0, -1, 0), (1, 0.08, 0)),
    )
    return b, NEARLAST, FAR


@pose('urdhva-dhanurasana', 'Ūrdhva Dhanurāsana')
def f():
    b = Figure(
        (9, 41, 0),
        (-0.93, 0.38, 0),
        (-0.5, -0.87, 0),
        mid=(-1, -0.12, 0),
        neck=(-0.1, -1, 0),
        head=(0.25, -1, 0),
        face=(-1, -0.2, 0),
    )
    both(
        b,
        lambda z: ((26, 4, 3 * z), (1, 0.6, 0), X, -Y),
        lambda z: A((-26.5, 3, 8 * z), (-1, 0.4, 0), (1, -0.13, 0), shift=(-1, -2, 0)),
    )
    return b, NEARLAST, FAR


def shoulderstand(leg, arm, up0=(0.08, -1, 0), order=None):
    b = Figure((-2.5, 34, 0), up0, (0.02, -1, 0), left0=Z, neck=(1, 0.02, 0), head=X, face=Y)
    for s, z in (('R', -1), ('L', 1)):
        b.leg(s, *leg(z))
        a = arm(z)
        b.arm(s, *a[0], **a[1])
    return b, order or SIDEI, FARI


@pose('sarvangasana', 'Sālamba Sarvāṅgāsana')
def f():
    return shoulderstand(
        lambda z: ((-1.5, 83, z), (1, 0, 0), (0.1, 1, 0), (-1, 0, 0)),
        lambda z: A((-9.5, 19, 7 * z), (-1, -1, 0), (0.55, 0.85, 0)),
    )


@pose('halasana', 'Halāsana')
def f():
    return shoulderstand(
        lambda z: ((39.8, 9.6, z), (0, 1, 0), (-0.12, -1, 0), (1, -0.1, 0), (-1, 0.05, 0)),
        lambda z: A((-34, 3, 6 * z), (0, 1, 0), (-1, -0.05, 0)),
    )


@pose('matsyasana', 'Matsyāsana')
def f():
    b = Figure(
        (0, 6.8, 0), (-0.6, 0.8, 0), (-0.93, -0.36, 0), neck=(-0.6, -0.8, 0), head=(0.1, -1, 0), face=(-1, -0.1, 0)
    )
    b.leg('R', (7, 7.5, -5), (1, -0.2, 0.35), (-0.5, 0.2, -0.8), (0.2, 1, 0.2))
    b.leg('L', (7, 7.5, 5), (1, -0.2, -0.35), (-0.5, 0.2, 0.8), (0.2, 1, -0.2))
    both(b, None, lambda z: A((5, 13.5, 8 * z), (-0.2, -1, 0.4 * z), (1, -0.15, -0.2 * z)))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'shankR', 'thighL', 'torso', 'head', 'thighR', 'uparmR', 'farmR'],
        ('farmL', 'uparmL', 'thighL'),
    )


@pose('balasana', 'Bālāsana')
def f():
    b = Figure(
        (0, 14, 0),
        (0.95, 0.3, 0),
        (0.8, -0.6, 0),
        neck=(0.85, -0.5, 0),
        head=(0.95, -0.3, 0),
        face=(-0.3, -0.95, 0),
        bulge=0.6,
    )
    both(
        b,
        lambda z: ((-2.5, 2.9, 3 * z), (1, -0.4, 0), (-1, 0, 0), (0, 1, 0)),
        lambda z: A((60, 2.8, 8 * z), (0, 1, 0), (1, -0.1, 0)),
    )
    return b, NEARLAST, FAR


@pose('savasana', 'Śavāsana')
def f():
    b = Figure(
        (0, 6.2, 0), (-1, 0.0, 0), (-1, -0.03, 0), neck=(-1, 0.04, 0), head=(-1, 0, 0), face=(0, 1, 0), bulge=0.6
    )
    both(
        b,
        lambda z: ((48.8, 4.3, 5 * z), (0, 1, 0), (0.45, 0.8, 0.5 * z), (0.9, -0.45, 0)),
        lambda z: A((4, 2.8, 15 * z), (0, 0, z), (1, 0.1, 0.2 * z)),
    )
    return b, NEARLAST, FAR


@pose('baddha-konasana', 'Baddha Koṇāsana')
def f():
    b = Figure((0, 6.8, 0), Y, Y, left0=X, el=17, face=Z)
    for s, k in (('L', 1), ('R', -1)):
        b.leg(s, (2.4 * k, 4, 15.5), (k, -0.08, 0.12), (0.0, -0.1, 1), (-k, 0.1, 0))
        b.arm(s, (6.2 * k, 11.5, 14), (k, 0.15, -0.5), (-0.45 * k, -0.55, 0.6), wide=X, palm=0.7)
    return b, ['head', 'torso', 'uparmL', 'uparmR', 'thighR', 'thighL', 'shankR', 'shankL', 'farmL', 'farmR'], ()


@pose('sukhasana', 'Sukhāsana')
def f():
    b = Figure((0, 7.2, 0), Y, Y, left0=X, el=18, face=Z)
    b.leg('R', (6, 3, 12), (-1, 0.06, -0.12), (0.95, -0.1, -0.1), (0, -0.9, 0.4))
    b.leg('L', (-6, 3, 18), (1, 0.06, -0.12), (-0.95, -0.1, -0.1), (0, -0.9, 0.4))
    for s, k in (('L', 1), ('R', -1)):
        b.arm(s, (20.5 * k, 11.5, 10), (0.55 * k, -0.1, -1), (0.05 * k, -0.5, 0.8), wide=X, palm=0.6)
    return b, ['head', 'torso', 'uparmL', 'uparmR', 'thighR', 'thighL', 'shankR', 'shankL', 'farmL', 'farmR'], ()


@pose('bhujangasana', 'Bhujaṅgāsana')
def f():
    b = Figure((0, 6, 0), (0.96, 0.28, 0), (0.15, 1, 0), neck=(0.0, 1, 0), head=(-0.25, 1, 0), face=(1, 0.25, 0))
    both(
        b,
        lambda z: ((-48.7, 3, z), (0, 1, 0), (-1, -0.05, 0), (0, 1, 0)),
        lambda z: A((b.S['R'][0] + 1, 2.8, 9 * z), (-1, 0, 0.1 * z), (1, -0.13, 0)),
    )
    return b, NEARLAST, FAR


@pose('setu-bandha-sarvangasana', 'Setu Bandha Sarvāṅgāsana')
def f():
    b = Figure(
        (0, 26, 0),
        (-0.95, 0.1, 0),
        (-0.5, -0.87, 0),
        mid=(-0.8, -0.6, 0),
        neck=(-1, 0.02, 0),
        head=(-1, 0, 0),
        face=(0, 1, 0),
    )
    both(b, lambda z: ((23, 4, 3 * z), (1, 1, 0), X, -Y), lambda z: A((7.5, 3, 5 * z), (0, -1, 0.3 * z), (1, -0.08, 0)))
    return b, NEARLAST, FAR


@pose('ustrasana', 'Uṣṭrāsana')
def f():
    b = Figure(
        (12, 27.6, 0),
        (-0.1, 1, 0),
        (-0.85, -0.42, 0),
        mid=(-0.75, 0.66, 0),
        neck=(-0.9, -0.4, 0),
        head=(-0.6, -0.8, 0),
        face=(-0.8, 0.6, 0),
    )
    both(
        b,
        lambda z: ((-14.5, 3, 4 * z), (1, -0.5, 0), (-1, 0, 0), (0, 1, 0)),
        lambda z: A((-13.5, 9, 8 * z), (-1, 0, 0), (-0.15, -1, 0)),
    )
    return b, NEARLAST, FAR


@pose('adho-mukha-vrksasana', 'Adho Mukha Vṛkṣāsana')
def f():
    b = Figure((0, 61.6, 0), -Y, -Y, left0=Z, neck=-Y, head=(-0.15, -1, 0), face=(1, -0.2, 0))
    for s, z in (('R', -1), ('L', 1)):
        b.leg(s, (0, 110.4, z), (1, 0, 0), (0.1, 1, 0), (-1, 0, 0))
        b.arm(s, (0, 2.8, 9 * z), (-1, 0, 0), (1, -0.13, 0), shift=(0, 0.3, 0))
    return b, SIDEI, FARI


@pose('anjaneyasana', 'Āñjaneyāsana')
def f():
    b = Figure((0, 24, 0), (0.1, 1, 0), (-0.12, 1, 0), neck=(-0.12, 1, 0), head=(-0.3, 0.95, 0), face=(0.95, 0.3, 0))
    b.leg('R', (25, 4, 3), (1, 1, 0), X, -Y)
    b.leg('L', (-38, 3, -3), (0.0, -1, 0), (-1, 0, 0), (0, 1, 0))
    both(b, None, lambda z: A((-1.5, 83.5, 3 * z), (1, 0, 0), (-0.05, 1, 0), shift=(0, 2.5, 0)))
    return b, NEARLAST, ('farmL', 'uparmL')
