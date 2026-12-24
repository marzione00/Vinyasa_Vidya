"""Backbends, arm balances, inversions, supine and kneeling asanas, breath."""

from pose_sedute import *
from pose_in_piedi import sun, moon


def prone(y=5.6, up=X, up1=X, **k):
    return Figure(
        (0, y, 0), up, up1, **{**dict(neck=(1, 0.1, 0), head=(1, 0.25, 0), face=(0.25, -1, 0), bulge=0.6), **k}
    )


BACK = lambda z: ((-48.8, 3.2, 2 * z), (0, 1, 0), (-1, -0.05, 0), Y)


@pose('salamba-bhujangasana', 'Sālamba Bhujaṅgāsana')
def f():
    b = prone(5.8, (0.97, 0.1, 0), (0.55, 0.84, 0), neck=(0.3, 1, 0), head=(0, 1, 0), face=X)
    x = b.S['R'][0]
    both(b, BACK, lambda z: A((x + 14.5, 2.4, 7 * z), (0, -1, 0), (1, 0, 0)))
    return b, NEARLAST, FAR


@pose('shalabhasana', 'Śalabhāsana')
def f():
    b = prone(5.8, (0.93, 0.3, 0), (0.72, 0.7, 0), neck=(0.6, 0.8, 0), head=(0.35, 0.94, 0), face=(0.94, -0.35, 0))
    both(
        b,
        lambda z: ((-46.5, 18, 2 * z), (0, 1, 0), (-1, 0.3, 0), (0.3, 1, 0)),
        lambda z: A((-9, 14, 9 * z), (0, -1, 0), (-1, 0.1, 0)),
    )
    return b, NEARLAST, FAR


@pose('purna-salabhasana', 'Pūrṇa Śalabhāsana')
def f():
    b = Figure(
        (0, 25, 0),
        (0.35, -0.94, 0),
        (0.97, -0.05, 0),
        neck=(1, -0.1, 0),
        head=(1, 0.1, 0),
        face=(0.1, -1, 0),
        bulge=0.6,
    )
    both(
        b,
        lambda z: ((9, 72.5, z), (-1, 0.2, 0), (0.35, 0.94, 0), (-0.94, 0.35, 0)),
        lambda z: A((-13, 2.6, 5 * z), (0, 1, 0), (-1, 0, 0)),
    )
    return b, NEARLAST, FAR


@pose('viparita-salabhasana', 'Viparīta Śalabhāsana')
def f():
    b = Figure(
        (-2, 30, 0), (-0.15, -1, 0), (0.9, -0.45, 0), neck=(1, 0.05, 0), head=(1, 0.2, 0), face=(0.2, -1, 0), bulge=0.6
    )
    both(
        b,
        lambda z: ((26, 47, 2 * z), (0, 1, 0), (0.7, -0.7, 0), (0.7, 0.7, 0)),
        lambda z: A((-22, 2.6, 5 * z), (0, 1, 0), (-1, 0, 0)),
    )
    return b, ['farmL', 'uparmL', 'shankL', 'thighL', 'head', 'torso', 'thighR', 'shankR', 'uparmR', 'farmR'], FAR


@pose('bhekasana', 'Bhekāsana')
def f():
    b = prone(5.8, (0.9, 0.4, 0), (0.4, 0.9, 0), neck=(0.2, 1, 0), head=(-0.1, 1, 0), face=X)
    both(
        b,
        lambda z: ((-3, 11, 9 * z), (-1, -0.02, 0), (0.9, -0.2, 0), (0, -1, 0)),
        lambda z: A((2.5, 13.5, 10 * z), (-0.9, 1, 0.3 * z), (0.8, -0.6, 0)),
    )
    return b, NEARLAST, FAR


@pose('ardha-bhekasana', 'Ardha Bhekāsana')
def f():
    b = prone(5.8, (0.95, 0.2, 0), (0.55, 0.84, 0), neck=(0.3, 1, 0), head=(0, 1, 0), face=X)
    x = b.S['R'][0]
    b.leg('L', *BACK(-1))
    b.leg('R', (-3, 11, 9), (-1, -0.02, 0), (0.9, -0.2, 0), (0, -1, 0))
    b.arm('R', (2.5, 13.5, 10), (-0.9, 1, 0.3), (0.8, -0.6, 0))
    b.arm('L', (x + 14, 2.4, -7), (0, -1, 0), X)
    return b, NEARLAST, FAR


def bow(**k):
    b = Figure(
        (0, 6.4, 0),
        (0.85, 0.5, 0),
        (0.25, 0.97, 0),
        neck=(0.1, 1, 0),
        head=(-0.2, 1, 0),
        face=(1, 0.2, 0),
        bulge=0.8,
        **k,
    )
    both(
        b,
        lambda z: ((-14, 38.5, 4 * z), (-1, 0.2, 0), (-0.2, 1, 0), (-1, -0.2, 0)),
        lambda z: A((-11.5, 38, 7 * z), (0, 1, 0.2 * z), (-1, 0.1, 0)),
    )
    return b


@pose('dhanurasana', 'Dhanurāsana')
def f():
    return bow(), NEARLAST, FAR


@pose('parsva-dhanurasana', 'Pārśva Dhanurāsana')
def f():
    r = lambda x, y, z=0: (-y, x, z)  # the bow lies on its side, seen from above
    b = Figure(
        (0, 30, 0),
        r(0.85, 0.5),
        r(0.25, 0.97),
        left0=(0, 0, -1),
        neck=r(0.1, 1),
        head=r(-0.2, 1),
        face=r(1, 0.2),
        bulge=0.8,
    )
    o = b.pelvis
    both(
        b,
        lambda z: (o + V(*r(-14, 32.1, 4 * z)), r(-1, 0.2), r(-0.2, 1), r(-1, -0.2)),
        lambda z: A(o + V(*r(-11.5, 31.6, 7 * z)), r(0, 1, 0.2 * z), r(-1, 0.1)),
    )
    b.mat = True
    return b, NEARLAST, FAR


@pose('laghu-vajrasana', 'Laghu Vajrāsana')
def f():
    b = Figure(
        (23, 27, 0),
        (-0.72, 0.7, 0),
        (-0.72, -0.7, 0),
        mid=(-1, -0.02, 0),
        neck=(-0.45, -0.9, 0),
        head=(0.05, -1, 0),
        face=(-1, 0, 0),
    )
    both(
        b,
        lambda z: ((1.5, 2.6, 5 * z), (1, -0.5, 0), (-1, 0.02, 0), Y),
        lambda z: A((21.5, 7.5, 8 * z), (0, -1, 0), (0.9, -0.2, 0)),
    )
    return b, NEARLAST, FAR


def vipdanda(leg):
    b = Figure(
        (8, 30, 0),
        (-0.96, 0.28, 0),
        (-0.5, -0.87, 0),
        mid=(-1, -0.2, 0),
        neck=(-0.35, -0.94, 0),
        head=(0.35, -0.94, 0),
        face=(-0.94, -0.35, 0),
    )
    leg(b)
    both(b, None, lambda z: A((-15, 2.4, 3 * z), (-1, -0.5, 0.3 * z), (1, 0, -0.4 * z), shift=(-1, -2, 0)))
    return b


@pose('dwi-pada-viparita-dandasana', 'Dvi Pāda Viparīta Daṇḍāsana')
def f():
    return (
        vipdanda(lambda b: both(b, lambda z: ((49.5, 8, z), (0, 1, 0), (0.85, -0.5, 0), (-0.5, -0.85, 0)))),
        NEARLAST,
        FAR,
    )


@pose('eka-pada-viparita-dandasana', 'Eka Pāda Viparīta Daṇḍāsana')
def f():
    def leg(b):
        b.leg('L', (28, 4, -3), (1, 1, 0), X, -Y)
        b.leg('R', (12, 78.5, 3), (1, 0, 0), (0.1, 1, 0), (1, 0, 0))

    return vipdanda(leg), NEARLAST, FAR


@pose('eka-pada-urdhva-dhanurasana', 'Eka Pāda Ūrdhva Dhanurāsana')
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
    b.leg('L', (26, 4, -3), (1, 0.6, 0), X, -Y)
    b.leg('R', (18, 89, 3), (1, 0, 0), (0.15, 1, 0), (1, -0.1, 0))
    both(b, None, lambda z: A((-26.5, 3, 8 * z), (-1, 0.4, 0), (1, -0.13, 0), shift=(-1, -2, 0)))
    return b, NEARLAST, FAR


@pose('eka-pada-setu-bandhasana', 'Eka Pāda Setu Bandhāsana')
def f():
    b = Figure(
        (0, 26, 0), (-0.95, 0.1, 0), (-0.5, -0.87, 0), mid=(-0.8, -0.6, 0), neck=(-1, 0.02, 0), head=(-1, 0, 0), face=Y
    )
    b.leg('L', (23, 4, -3), (1, 1, 0), X, -Y)
    b.leg('R', (12, 73, 3), (1, 0, 0), (0.1, 1, 0), (1, -0.1, 0))
    both(b, None, lambda z: A((-3, 19, 7 * z), (1, -1, 0.2 * z), (0.6, 0.8, 0)))
    return b, NEARLAST, FAR


@pose('camatkarasana', 'Camatkārāsana')
def f():
    b = Figure(
        (3, 32, 0),
        (-0.95, 0.25, 0),
        (-0.95, -0.12, 0),
        left0=(0.1, 0.1, -1),
        left1=(-0.3, 0.5, -0.8),
        neck=(-0.8, -0.1, 0),
        head=(-0.5, -0.8, 0),
        face=(-0.8, 0.5, 0.3),
    )
    b.leg('L', (42, 7, -3), (0, 1, 0), (0.85, -0.5, 0), (-0.5, -0.85, 0))
    b.leg('R', (25, 8, 6), (0.6, 1, 0), (0.7, -0.7, 0), (-0.7, -0.7, 0))
    b.arm('R', (-25, 2.8, 5), (-1, 0, 0), (-0.95, -0.13, 0.2))
    b.arm('L', (-50, 48, -3), (0.3, 1, 0), (-1, 0.05, 0))
    return b, ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'uparmR', 'farmR', 'thighR', 'shankR'], ()


@pose('uttana-padasana', 'Uttāna Pādāsana')
def f():
    b = Figure(
        (0, 7.5, 0), (-0.6, 0.8, 0), (-0.85, -0.45, 0), neck=(-0.6, -0.8, 0), head=(0.1, -1, 0), face=(-1, -0.1, 0)
    )
    both(
        b,
        lambda z: ((36, 40.5, z), (0, 1, 0), (0.75, 0.66, 0), (0.66, -0.75, 0)),
        lambda z: A((3, 34, 2 * z), (0.3, 1, 0.3 * z), (0.75, 0.66, 0)),
    )
    return b, NEARLAST, FAR


@pose('anuvittasana', 'Anuvittāsana')
def f():
    b = Figure(
        (6, 52, 0),
        (-0.05, 1, 0),
        (-0.9, 0.42, 0),
        mid=(-0.45, 0.9, 0),
        neck=(-0.9, 0.1, 0),
        head=(-0.95, -0.3, 0),
        face=(-0.3, 0.95, 0),
    )
    both(
        b,
        lambda z: ((-1, 4, 3 * z), (1, 0, 0), X, -Y),
        lambda z: A((-1.5, 53, 7 * z), (-1, -0.2, 0.4 * z), (0.6, 0.8, 0)),
    )
    return b, NEARLAST, FAR


@pose('naukasana', 'Naukāsana')
def f():
    b = prone(6, (0.9, 0.42, 0), (0.72, 0.7, 0), neck=(0.6, 0.8, 0), head=(0.35, 0.94, 0), face=(0.94, -0.35, 0))
    both(
        b,
        lambda z: ((-45, 21.5, 2 * z), (0, 1, 0), (-1, 0.35, 0), (0.35, 1, 0)),
        lambda z: A((47, 41, 6 * z), (0, 1, 0), (0.9, 0.4, 0), shift=(2, 1, 0)),
    )
    return b, NEARLAST, FAR


# ---- arm balances
@pose('makara-adho-mukha-svanasana', 'Makara Adho Mukha Śvānāsana')
def f():
    u = U((76, 12.5, 0))
    b = Figure(V(0, 9.2, 0) + u * 48.95, u, u, neck=u, head=U(u + V(0, 0.12, 0)), face=(0.1, -1, 0), bulge=0.7)
    x = b.S['R'][0]
    both(
        b,
        lambda z: ((0, 9.2, z), (0, 1, 0), (0.2, -1, 0), (-1, -0.2, 0), X),
        lambda z: A((x + 14, 2.4, 7 * z), (0, -1, 0), X),
    )
    return b, NEARLAST, FAR


@pose('vasisthasana', 'Vasiṣṭhāsana')
def f():
    u = U((71, 31, 0))
    b = Figure(V(0, 6, 0) + u * 48.95 + V(0, 2, 0), u, u, left0=(u[1], -u[0], 0), neck=u, head=u, face=(-0.3, 0.6, 0.7))
    s = b.S['L']
    b.leg('L', (1, 5, 0), (0, 0, 1), (0.2, -0.2, 1), (-0.9, -0.4, 0))
    b.leg('R', (-0.5, 9, 1), (0, 0, 1), (0.2, -0.2, 1), (-0.9, -0.4, 0))
    b.arm('L', (s[0] + 3, 3, 0), (0, 0, 1), (0.3, -0.2, 1), wide=X)
    r = b.S['R']
    b.arm('R', (r[0], r[1] + 31, 0), (0, 0, 1), Y, wide=X)
    return b, ['uparmR', 'farmR', 'thighL', 'shankL', 'thighR', 'shankR', 'torso', 'head', 'uparmL', 'farmL'], ()


@pose('visvamitrasana', 'Viśvāmitrāsana')
def f():
    b = Figure(
        (0, 30, 0),
        (0.72, 0.69, 0),
        (0.86, 0.5, 0),
        left0=(0.6, -0.75, 0.2),
        left1=(0.5, -0.86, 0),
        neck=(0.7, 0.7, 0),
        head=(0.5, 0.87, 0),
        face=(-0.4, 0.5, 0.75),
    )
    b.leg('R', (-41, 4, -3), (0, 0, 1), (-0.5, 0, 0.85), -Y)
    b.leg('L', (45, 47, 8), (0, -1, 0.2), (0.55, 0.83, 0), (0.8, -0.55, 0.2))
    b.arm('L', (20, 3, 5), (0, 0, 1), (0.8, -0.15, 0.4), wide=Z)
    b.arm('R', (37, 63, 2), (-0.3, 1, 0), (0.8, -0.3, 0.3))
    return b, ['thighR', 'shankR', 'uparmR', 'torso', 'head', 'uparmL', 'farmL', 'thighL', 'shankL', 'farmR'], ()


@pose('kasyapasana', 'Kaśyapāsana')
def f():
    u = U((71, 31, 0))
    b = Figure(V(0, 6, 0) + u * 48.95 + V(0, 2, 0), u, u, left0=(u[1], -u[0], 0), neck=u, head=u, face=(-0.3, 0.6, 0.7))
    s, h = b.S['L'], b.H['R']
    b.leg('L', (1, 5, 0), (0, 0, 1), (0.2, -0.2, 1), (-0.9, -0.4, 0))
    b.leg('R', h + V(5, -4, 9), (-1, 0.2, 0.5), (0.6, -0.75, -0.1), (0, 0.4, 0.9))
    b.arm('L', (s[0] + 3, 3, 0), (0, 0, 1), (0.3, -0.2, 1), wide=X)
    b.arm('R', h + V(8, 1, -8), (-0.6, 1, 0), (-0.3, -0.9, 0.2))
    return b, ['farmR', 'uparmR', 'thighL', 'shankL', 'torso', 'head', 'thighR', 'shankR', 'uparmL', 'farmL'], ()


@pose('kala-bhairavasana', 'Kāla Bhairavāsana')
def f():
    u = U((71, 33, 0))
    b = Figure(V(0, 6, 0) + u * 48.95 + V(0, 2, 0), u, u, left0=(u[1], -u[0], 0), neck=u, head=u, face=(-0.3, 0.6, 0.7))
    s, c = b.S['L'], b.c7
    b.leg('L', (1, 5, 0), (0, 0, 1), (0.2, -0.2, 1), (-0.9, -0.4, 0))
    b.leg('R', c + V(-2, 5, -3), (-0.3, 1, 0.7), (0.7, -0.4, -0.5), (0, 0.3, -1))
    b.arm('L', (s[0] + 3, 3, 0), (0, 0, 1), (0.3, -0.2, 1), wide=X)
    b.arm('R', b.H['R'] + V(-8, 3, 6), (0, 1, 0.5), (-0.9, -0.4, 0))
    return b, ['shankR', 'thighL', 'shankL', 'torso', 'head', 'thighR', 'uparmR', 'farmR', 'uparmL', 'farmL'], ()


def crow(
    p=(-19, 34, 0),
    arm=lambda z: A((3, 2.4, 8 * z), (0.2, 0, z), (1, -0.13, 0)),
    leg=lambda z: ((-23, 24.5, 5 * z), (1, -0.3, 0), (-0.95, 0.3, 0), (0.3, 0.95, 0)),
    u=(0.8, 0.5, 0),
    u1=(0.75, -0.6, 0),
):
    b = Figure(p, u, u1, neck=(0.95, 0.1, 0), head=(0.55, 0.83, 0), face=(0.83, -0.5, 0))
    both(b, None, arm)
    if leg:
        both(b, leg)
    return b


CR = ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'uparmR', 'farmR', 'thighR', 'shankR']


@pose('kakasana', 'Kākāsana')
def f():
    return (
        crow(
            (-17, 26, 0),
            lambda z: A((2, 2.4, 8 * z), (-1, 0.1, 0.5 * z), (1, -0.13, 0)),
            lambda z: ((-23, 17.5, 6 * z), (1, -0.15, 0), (-0.95, 0.3, 0), (0.3, 0.95, 0)),
        ),
        CR,
        FAR,
    )


@pose('eka-pada-bakasana', 'Eka Pāda Bakāsana')
def f():
    b = crow((-16, 27, 0), lambda z: A((2, 2.4, 8 * z), (-1, 0.1, 0.5 * z), (1, -0.13, 0)), None)
    b.leg('R', (-22, 18, 6), (1, -0.15, 0), (-0.95, 0.3, 0), (0.3, 0.95, 0))
    b.leg('L', (-60, 47, -4), (0, 1, 0), (-1, 0.4, 0), (0.4, 1, 0))
    return b, CR, ('farmL', 'uparmL')


@pose('parsva-bakasana', 'Pārśva Bakāsana')
def f():
    b = Figure(
        (-12, 28, -3),
        (0.75, 0.5, 0.2),
        (0.8, -0.45, 0),
        left0=(-0.2, -0.8, -0.5),
        left1=(0, 0, -1),
        neck=(0.95, 0.1, 0),
        head=(0.55, 0.83, 0),
        face=(0.83, -0.4, 0.3),
        az=-20,
    )
    both(b, None, lambda z: A((4, 2.4, 8 * z), (-1, 0.1, 0.5 * z), (1, -0.13, 0)))
    b.leg('L', (-14, 21, 29), (1, -0.1, 1), (-0.8, 0.1, 0.6), (0.3, 0.9, 0))
    b.leg('R', (-14, 25, 29), (1, 0.1, 1), (-0.8, 0.2, 0.6), (0.3, 0.9, 0))
    return b, ['farmL', 'uparmL', 'torso', 'head', 'uparmR', 'farmR', 'thighL', 'shankL', 'thighR', 'shankR'], ()


def armseat(y, tilt=(0, 0.85, 0.5), legs=None, el=5, hx=8.5, hz=2, pole=(1, 0, -0.6), **k):
    b = Figure(
        (0, y, -2),
        tilt,
        tilt if 'up1' not in k else k.pop('up1'),
        left0=X,
        neck=(0, 0.9, 0.4),
        head=(0, 1, 0.1),
        face=(0, -0.1, 1),
        el=el,
    )
    for s, q in LR:
        b.arm(s, (hx * q, 3, hz), (pole[0] * q, pole[1], pole[2]), (0.15 * q, -0.12, 1), wide=X, shift=(0, -2, 0))
        b.leg(s, *legs(q))
    return b


AS = ['head', 'torso', 'uparmL', 'uparmR', 'farmL', 'farmR', 'thighR', 'thighL', 'shankR', 'shankL']


@pose('bhujapidasana', 'Bhujapīḍāsana')
def f():
    return armseat(12, legs=lambda q: ((-3 * q, 15 + q, 24), (q, 0.5, 0.3), (-0.8 * q, 0.3, 0.4), (0, 0.2, 1))), AS, ()


@pose('dwi-hasta-bhujasana', 'Dvi Hasta Bhujāsana')
def f():
    return armseat(14, legs=lambda q: ((19 * q, 7, 26), (0.6 * q, 1, 0.3), (0.2 * q, -0.3, 1), (0, -1, -0.3))), AS, ()


@pose('tittibhasana', 'Ṭiṭṭibhāsana')
def f():
    return armseat(13, legs=lambda q: ((38 * q, 42, 18), (0, 1, 0), (0.7 * q, 0.7, 0.1), (0.6 * q, -0.6, 0.3))), AS, ()


@pose('tittibhasana-b', 'Ṭiṭṭibhāsana B')
def f():
    b = Figure(
        (-6, 44, 0),
        (0.6, -0.75, 0),
        (-0.75, -0.66, 0),
        neck=(-0.7, -0.7, 0),
        head=(-0.7, -0.7, 0),
        face=(-0.6, 0.7, 0),
        bulge=0.5,
    )
    both(
        b,
        lambda z: ((2, 4, 8 * z), (1, 0.1, 0.3 * z), X, -Y),
        lambda z: A((-7, 35, 9 * z), (1, 0.1, 0.8 * z), (-0.8, 0.5, -0.3 * z)),
    )
    return (
        b,
        ['shankL', 'thighL', 'farmL', 'uparmL', 'head', 'torso', 'thighR', 'shankR', 'uparmR', 'farmR'],
        ('shankL', 'thighL'),
    )


@pose('eka-hasta-bhujasana', 'Eka Hasta Bhujāsana')
def f():
    b = lifted(13, lambda b: None, hz=-3, hx=9, el=0)
    b = Figure((0, 13, 0), (0.1, 1, 0), (0.15, 1, 0), neck=(0.1, 1, 0), face=X)
    b.leg('L', (48, 18, -3), (0, 1, 0), (0.1, 1, 0), (1, -0.1, 0))
    b.leg('R', (22, 21, 13), (0, 1, 0.1), (0.95, -0.2, 0), (-0.2, -0.95, 0))
    both(b, None, lambda z: A((6, 3, 9 * z), (-1, 0, 0), (1, -0.13, 0), shift=(0, -5, 0)))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'uparmR', 'farmR', 'thighR', 'shankR'],
        ('farmL', 'uparmL'),
    )


@pose('chakorasana', 'Cakorāsana')
def f():
    b = Figure((0, 16, 0), (-0.05, 1, 0), (0.12, 1, 0), neck=(0.4, 0.92, 0), head=(0.1, 1, 0))
    b.leg('L', (32, 52, -3), (0, 1, 0), (0.7, 0.7, 0), (0.7, -0.7, 0))
    b.leg('R', (-3, 51, 2), (-1, 0.2, 0.5), (0.35, 0.25, -0.9), (-0.8, 0.5, 0))
    both(b, None, lambda z: A((3, 3, 9 * z), (-1, 0, 0), (1, -0.13, 0), shift=(0, -8, 0)))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'thighL', 'shankR', 'torso', 'head', 'uparmR', 'farmR', 'thighR'],
        ('farmL', 'uparmL'),
    )


@pose('astavakrasana', 'Aṣṭāvakrāsana')
def f():
    b = Figure(
        (-6, 18, 0),
        (0.55, 0.1, 0.83),
        (0.3, -0.1, 0.95),
        left0=(0.83, 0, -0.55),
        left1=(0.95, 0, -0.3),
        neck=(0.2, 0.4, 0.9),
        head=(0.1, 0.8, 0.6),
        face=(0, -0.5, 0.85),
        el=10,
        az=42,
    )
    b.arm('L', (12, 3, 24), (1, 0.3, -0.3), (0.1, -0.12, 1), wide=X)
    b.arm('R', (-8, 3, 27), (-1, 0.3, -0.3), (-0.1, -0.12, 1), wide=X)
    b.leg('L', (47, 17, 16), (0, 1, 0.5), (0.95, 0.2, 0.2), (0.3, -0.9, 0))
    b.leg('R', (46, 21, 11), (0, 1, 0.5), (0.95, 0.2, 0.2), (0.3, -0.9, 0))
    return b, ['thighR', 'shankR', 'torso', 'thighL', 'shankL', 'head', 'uparmL', 'uparmR', 'farmL', 'farmR'], ()


def koundinya(l, r, **k):
    b = Figure(
        (-14, 24, 0),
        (0.9, 0.1, 0),
        (0.95, -0.15, 0),
        neck=(0.95, 0.1, 0),
        head=(0.6, 0.8, 0),
        face=(0.8, -0.6, 0),
        bulge=0.7,
        **k,
    )
    both(b, None, lambda z: A((1.5, 2.4, 9 * z), (-1, 0.4, 0), (1, -0.13, 0)))
    b.leg('L', *l)
    b.leg('R', *r)
    return b


@pose('eka-pada-koundinyasana-i', 'Eka Pāda Kauṇḍinyāsana I')
def f():
    return (
        koundinya(
            ((14, 19, 38), (0.3, 0.2, -1), (0.5, 0.1, 0.85), (0.8, -0.3, -0.3)),
            ((-60, 38, 0), (0, 1, 0), (-1, 0.3, 0), (0.3, 1, 0)),
            az=-30,
        ),
        ['farmL', 'uparmL', 'shankR', 'thighR', 'torso', 'head', 'uparmR', 'farmR', 'thighL', 'shankL'],
        (),
    )


@pose('eka-pada-koundinyasana-ii', 'Eka Pāda Kauṇḍinyāsana II')
def f():
    return (
        koundinya(
            ((-60, 36, -3), (0, 1, 0), (-1, 0.3, 0), (0.3, 1, 0)),
            ((32, 26, 16), (0, 1, 0.2), (0.95, 0.2, 0.1), (0.2, -0.95, 0)),
        ),
        CR,
        ('farmL', 'uparmL'),
    )


@pose('dwi-pada-koundinyasana', 'Dvi Pāda Kauṇḍinyāsana')
def f():
    b = Figure(
        (-14, 25, 0),
        (0.9, 0.1, 0),
        (0.95, -0.15, 0),
        left0=(0, -0.85, -0.5),
        left1=(0, 0, -1),
        neck=(0.95, 0.1, 0),
        head=(0.6, 0.8, 0),
        face=(0.8, -0.6, 0),
        bulge=0.7,
        az=-34,
    )
    both(b, None, lambda z: A((1.5, 2.4, 9 * z), (-1, 0.4, 0), (1, -0.13, 0)))
    b.leg('L', (4, 17, 44), (0, 1, 0), (0.3, 0.1, 0.95), (0.95, -0.1, -0.3))
    b.leg('R', (4, 22, 44), (0, 1, 0), (0.3, 0.1, 0.95), (0.95, -0.1, -0.3))
    return b, ['farmL', 'uparmL', 'torso', 'head', 'uparmR', 'farmR', 'thighL', 'shankL', 'thighR', 'shankR'], ()


@pose('galavasana', 'Gālavāsana')
def f():
    b = crow(
        (-18, 30, 0),
        lambda z: A((2, 2.4, 8 * z), (-1, 0.1, 0.5 * z), (1, -0.13, 0)),
        None,
        u=(0.95, 0.2, 0),
        u1=(0.9, -0.4, 0),
    )
    b.leg('R', (0, 23, -8), (0.6, -0.4, 1), (0.2, -0.2, -1), (-0.3, 0.9, 0))
    b.leg('L', (-62, 49, -4), (0, 1, 0), (-1, 0.4, 0), (0.4, 1, 0))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'thighL', 'shankR', 'torso', 'head', 'uparmR', 'farmR', 'thighR'],
        ('farmL', 'uparmL'),
    )


def plankon(hand, y=18.5, tip=2, wx=2):
    u = U((1, 0.04, 0))
    b = Figure((0, y, 0), u, u, neck=(1, 0.15, 0), head=(1, 0.3, 0), face=(0.3, -0.95, 0), bulge=0.6)
    both(
        b,
        lambda z: ((-48.8, y + tip, z), (0, 1, 0), (-1, 0.1, 0), (0.1, 1, 0)),
        lambda z: A((b.S['R'][0] - 20 + wx, 2.8, 4 * z), (-0.6, 0.3, 0.2 * z), hand),
    )
    return b


@pose('mayurasana', 'Mayūrāsana')
def f():
    return plankon((-1, -0.12, 0)), NEARLAST, FAR


@pose('hamsasana', 'Haṃsāsana')
def f():
    b = (
        plankon((1, -0.12, 0), 17.5, -8.5, 3)
        if False
        else Figure((0, 17.5, 0), X, X, neck=(1, 0.15, 0), head=(1, 0.3, 0), face=(0.3, -0.95, 0), bulge=0.6)
    )
    both(
        b,
        lambda z: ((-48, 9.2, z), (0, 1, 0), (0.25, -1, 0), (-1, -0.25, 0), X),
        lambda z: A((9, 2.8, 4 * z), (-0.6, 0.3, 0.2 * z), (1, -0.12, 0)),
    )
    return b, NEARLAST, FAR


@pose('nakrasana', 'Nakrāsana')
def f():
    b = Figure(
        (0, 17, 0), (1, 0.06, 0), (1, 0.02, 0), neck=(1, 0.15, 0), head=(1, 0.3, 0), face=(0.3, -0.95, 0), bulge=0.6
    )
    x = b.S['R'][0]
    both(
        b,
        lambda z: ((-48.5, 15, z), (0, 1, 0), (-0.6, -0.8, 0), (-0.8, 0.6, 0)),
        lambda z: A((x - 13, 8, 9 * z), (-1, 0.1, 0), (0.75, -0.65, 0)),
    )
    b.merge = {(a, c) for a in ('torso', 'thighR', 'head') for c in ('uparmR', 'farmR')}
    return b, NEARLAST, FAR


@pose('lolasana', 'Lolāsana')
def f():
    b = Figure((0, 13, 0), (0.15, 1, 0), (0.55, 0.84, 0), neck=(0.7, 0.7, 0), head=(0.4, 0.9, 0), face=(0.9, -0.4, 0))
    both(
        b,
        lambda z: ((-3, 9.5 - z, 2 * z), (1, 0.4, 0), (-0.95, -0.1, 0), (0, 1, 0)),
        lambda z: A((9, 2.8, 8 * z), (-1, 0, 0), (1, -0.13, 0), shift=(0, -3, 0)),
    )
    return b, ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'shankR', 'thighR', 'uparmR', 'farmR'], FAR


def forearms(up=(0, -1, 0), up1=(0, -1, 0), y=46.5, **k):
    b = Figure(
        (0, y, 0), up, up1, left0=Z, **{**dict(neck=(0.3, -1, 0), head=(0.75, -0.66, 0), face=(0.6, 0.75, 0)), **k}
    )
    x = b.S['L'][0]
    for s, z in (('R', -1), ('L', 1)):
        b.arm(s, (x + 14.6, 2.4, 9 * z), (0, -1, 0), X)
    return b


@pose('pincha-mayurasana', 'Piñcha Mayūrāsana')
def f():
    b = forearms()
    for s, z in (('R', -1), ('L', 1)):
        b.leg(s, (0, 95, z), (1, 0, 0), (0.1, 1, 0), (-1, 0, 0))
    return b, SIDEI, FARI


@pose('karandavasana', 'Kāraṇḍavāsana')
def f():
    b = forearms((0.35, -0.94, 0), (0.1, -1, 0), 44)
    b.leg('R', (18, 32, 5), (1, -0.3, -0.4), (-0.3, 0.3, 0.9), (0.5, -0.6, 0))
    b.leg('L', (18, 30, -5), (1, -0.3, 0.4), (-0.3, 0.3, -0.9), (0.5, -0.6, 0))
    return (
        b,
        ['farmR', 'uparmR', 'shankL', 'shankR', 'thighR', 'torso', 'head', 'thighL', 'uparmL', 'farmL'],
        ('farmR', 'uparmR'),
    )


@pose('vrschikasana', 'Vṛścikāsana')
def f():
    b = forearms(
        (0.55, -0.84, 0), (-0.25, -0.97, 0), 45, neck=(0.7, -0.6, 0), head=(0.95, -0.1, 0), face=(0.1, 0.95, 0)
    )
    for s, z in (('R', -1), ('L', 1)):
        b.leg(s, (15.5, 39, 2 * z), (-0.2, 1, 0.2 * z), (0.75, -0.66, 0), (0.66, 0.75, 0))
    return b, SIDEI, FARI


@pose('urdhva-kukkutasana', 'Ūrdhva Kukkuṭāsana')
def f():
    b = Figure(
        (-15, 33, 0), (0.8, 0.5, 0), (0.75, -0.6, 0), neck=(0.95, 0.1, 0), head=(0.55, 0.83, 0), face=(0.83, -0.5, 0)
    )
    both(b, None, lambda z: A((5, 2.4, 8 * z), (-0.2, 0, z), (1, -0.13, 0)))
    b.leg('R', (-3, 23, -5), (1, -0.5, 0.4), (-0.3, 0.3, -0.9), (0.2, -1, 0))
    b.leg('L', (-3, 23, 5), (1, -0.5, -0.4), (-0.3, 0.3, 0.9), (0.2, -1, 0))
    return (
        b,
        ['farmL', 'uparmL', 'shankR', 'thighL', 'torso', 'head', 'uparmR', 'farmR', 'thighR', 'shankL'],
        ('farmL', 'uparmL'),
    )


@pose('viranchyasana', 'Virañcyāsana')
def f():
    b = Figure((0, 7.3, 0), (0.1, 1, 0), (0.12, 1, 0), neck=(0.4, 0.92, 0), head=(0.1, 1, 0))
    b.leg('L', (7, 8, 2), (1, -0.1, -0.5), (-0.3, 0.3, 0.9), (0.4, 0.9, 0))
    b.leg('R', (-1, 42.5, 2), (-1, 0.2, 0.5), (0.35, 0.25, -0.9), (-0.8, 0.5, 0))
    both(b, None, lambda z: A((16, 27, 1.6 * z), (0, -1, 0.6 * z), (0.1, 1, 0)))
    return (
        b,
        ['farmL', 'uparmL', 'thighL', 'shankR', 'torso', 'shankL', 'head', 'thighR', 'uparmR', 'farmR'],
        ('farmL', 'uparmL'),
    )


# ---- inversions
def headfront(arm, order=None, y=45.4, leg=None, az=-90, up=(0, -1, 0)):
    b = Figure((0, y, 0), up, -Y, left0=Z, neck=-Y, head=-Y, face=X, az=az)
    for s, z in (('R', -1), ('L', 1)):
        b.leg(s, *(leg(z) if leg else ((0, 94.2, z * 2.4), (1, 0, 0), (0.1, 1, 0), (-1, 0, 0))))
        a = arm(z)
        b.arm(s, *a[0], **a[1])
    if not leg:
        b.seams = [(0, 58, 120)]
        b.merge = {(a + 'R', c + 'L') for a in ('thigh', 'shank') for c in ('thigh', 'shank')}
    return (
        b,
        order or ['shankR', 'thighR', 'torso', 'head', 'thighL', 'shankL', 'uparmL', 'uparmR', 'farmL', 'farmR'],
        (),
    )


@pose('sirsasana-ii', 'Sālamba Śīrṣāsana II')
def f():
    return headfront(lambda z: A((13, 2.6, 10 * z), (0, 0.6, z), (1, -0.1, 0.1 * z), wide=Z))


@pose('mukta-hasta-sirsasana', 'Mukta Hasta Śīrṣāsana')
def f():
    return headfront(lambda z: A((13, 2.6, 31 * z), (0, 0.4, z), (0.4, -0.1, z), wide=X))


@pose('baddha-hasta-sirsasana', 'Baddha Hasta Śīrṣāsana')
def f():
    return headfront(lambda z: A((9, 2.4, -6 * z), (0.6, -0.6, z), (0.1, 0, -z), wide=X))


@pose('urdhva-dandasana', 'Ūrdhva Daṇḍāsana')
def f():
    b = Figure((-6, 45, 0), (0.25, -1, 0), (0.12, -1, 0), left0=Z, neck=-Y, head=-Y, face=X)
    for s, z in (('R', -1), ('L', 1)):
        b.leg(s, (42.5, 47, z), (0, 1, 0), (0.1, -1, 0), (1, 0.1, 0))
        b.arm(s, (-6, 2, 3 * z), (1, 0, 0.3 * z), (-1, 0, -z))
    return b, SIDEI, FARI


@pose('karnapidasana', 'Karṇapīḍāsana')
def f():
    b = Figure((-3, 27.5, 0), (-0.7, -0.7, 0), (0.6, -0.8, 0), left0=Z, neck=(1, 0.02, 0), head=X, face=Y, bulge=0.4)
    for s, z in (('R', -1), ('L', 1)):
        b.leg(s, (32, 3.6, 7 * z), (-0.2, -1, 0), (1, 0.02, 0), Y)
        b.arm(s, (-37, 3, 6 * z), (0, 1, 0), (-1, -0.05, 0))
    return b, SIDEI, FARI


@pose('parsva-halasana', 'Pārśva Halāsana')
def f():
    b = Figure(
        (-2.5, 34, 0),
        (0.08, -1, 0),
        (0.02, -1, 0),
        left0=(-0.5, 0, 0.85),
        left1=Z,
        neck=(1, 0.02, 0),
        head=X,
        face=Y,
        az=-20,
    )
    for s, z in (('R', -1), ('L', 1)):
        b.leg(s, (28, 9.6, 30 + z * 1.5), (0, 1, 0), (-0.08, -1, -0.08), (0.7, -0.1, 0.7), (-0.7, 0.05, -0.7))
        b.arm(s, (-9.5, 19, 7 * z), (-1, -1, 0), (0.55, 0.85, 0))
    return b, ['farmR', 'uparmR', 'torso', 'head', 'uparmL', 'farmL', 'shankR', 'thighR', 'thighL', 'shankL'], ()


@pose('eka-pada-sarvangasana', 'Eka Pāda Sarvāṅgāsana')
def f():
    b, o, r = shoulderstand(
        lambda z: (
            ((-1.5, 83, z), (1, 0, 0), (0.1, 1, 0), (-1, 0, 0))
            if z < 0
            else ((40, 9.6, 2), (0, 1, 0), (-0.12, -1, 0), (1, -0.1, 0), (-1, 0.05, 0))
        ),
        lambda z: A((-9.5, 19, 7 * z), (-1, -1, 0), (0.55, 0.85, 0)),
    )
    return b, o, ('farmR', 'uparmR')


def lotus_inv(b, h, d):
    b.leg('R', h + V(*d[0]), d[1], (-0.3, 0.3, 0.9), d[3])
    b.leg('L', h + V(d[0][0], d[0][1] - 1, 5), d[2], (-0.3, 0.3, -0.9), d[3])


@pose('urdhva-padmasana', 'Ūrdhva Padmāsana')
def f():
    b = Figure((-1, 34, 0), (0.05, -1, 0), (0, -1, 0), left0=Z, neck=(1, 0.02, 0), head=X, face=Y)
    b.leg('R', (7, 40, 5), (1, 0.1, -0.5), (-0.3, 0.4, 0.9), (0, 1, 0.3))
    b.leg('L', (7, 38, -5), (1, 0.1, 0.5), (-0.3, 0.4, -0.9), (0, 1, 0.3))
    for s, z in (('R', -1), ('L', 1)):
        b.arm(s, (13, 31, 9 * z), (-0.8, 0.2, 0.3 * z), (0.6, 0.8, 0))
    return (
        b,
        ['farmR', 'uparmR', 'shankL', 'thighR', 'shankR', 'torso', 'head', 'thighL', 'uparmL', 'farmL'],
        ('farmR', 'uparmR'),
    )


@pose('pindasana', 'Piṇḍāsana')
def f():
    b = Figure((-4, 31, 0), (-0.25, -0.97, 0), (0.3, -0.95, 0), left0=Z, neck=(1, 0.02, 0), head=X, face=Y, bulge=0.6)
    b.leg('R', (7, 25, 5), (1, -0.3, -0.5), (-0.3, 0.3, 0.9), (0.6, 0.8, 0))
    b.leg('L', (7, 24, -5), (1, -0.3, 0.5), (-0.3, 0.3, -0.9), (0.6, 0.8, 0))
    for s, z in (('R', -1), ('L', 1)):
        b.arm(s, (15.5, 30, 6 * z), (-0.4, 1, 0.7 * z), (0.4, -0.6, -0.7 * z))
    return (
        b,
        ['farmR', 'uparmR', 'shankL', 'thighR', 'shankR', 'head', 'torso', 'thighL', 'uparmL', 'farmL'],
        ('farmR', 'uparmR'),
    )


@pose('viparita-karani', 'Viparīta Karaṇī')
def f():
    b = Figure((6, 23, 0), (-0.6, -0.75, 0), (-0.8, -0.6, 0), neck=(-1, 0.02, 0), head=(-1, 0, 0), face=Y)
    both(
        b,
        lambda z: ((13, 71.5, z), (1, 0, 0), (0.15, 1, 0), (1, -0.15, 0)),
        lambda z: A((-1, 16.5, 7 * z), (1, -1, 0.2 * z), (0.6, 0.8, 0)),
    )
    return b, NEARLAST, FAR


@pose('catur-svanasana', 'Ardha Piñcha Mayūrāsana')
def f():
    u = U((27, -35, 0))
    b = Figure((0, 47.5, 0), u, u, neck=(0.42, -0.9, 0), head=(0.4, -0.92, 0), face=(-0.9, -0.4, 0), bulge=0.8)
    both(b, lambda z: ((-22, 4, z), (1, 0, 0), X, -Y), lambda z: A((43, 2.4, 7 * z), (0, -1, 0), X, shift=u * 1.5))
    return b, NEARLAST, FAR


@pose('ganda-bherundasana', 'Gaṇḍa Bheruṇḍāsana')
def f():
    b = Figure(
        (-6, 30, 0), (-0.1, -1, 0), (0.92, -0.4, 0), neck=(1, 0.05, 0), head=(1, 0.2, 0), face=(0.2, -1, 0), bulge=0.6
    )
    both(
        b,
        lambda z: ((27, 13, 6 * z), (0, 1, 0), (0.75, -0.65, 0), (0.65, 0.75, 0)),
        lambda z: A((-8, 2.6, 8 * z), (-0.2, 1, 0.3 * z), (-1, 0, 0)),
    )
    return b, ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'uparmR', 'farmR', 'thighR', 'shankR'], FAR


# ---- supine and prone
@pose('apanasana', 'Apānāsana')
def f():
    b = supine()
    both(
        b,
        lambda z: ((1, 17, 3 * z), (-0.4, 1, 0), (0.9, 0.3, 0), (0.3, -0.9, 0)),
        lambda z: A((-3, 23.5, 5 * z), (0.2, -1, 0.8 * z), (0.6, 0.1, -0.7 * z)),
    )
    return b, NEARLAST, FAR


@pose('ardha-apanasana', 'Ardha Apānāsana')
def f():
    b = supine()
    b.leg('L', (48.8, 4.5, -4), (0, 1, 0), (0.35, 0.93, 0), (0.93, -0.35, 0))
    b.leg('R', (1, 17, 3), (-0.4, 1, 0), (0.9, 0.3, 0), (0.3, -0.9, 0))
    both(b, None, lambda z: A((-3, 23.5, 3 + 4 * z), (0.2, -1, 0.8 * z), (0.6, 0.1, -0.7 * z)))
    return b, NEARLAST, ('farmL', 'uparmL')


@pose('ananda-balasana', 'Ānanda Bālāsana')
def f():
    b = supine(az=-90, el=62)
    both(
        b,
        lambda z: ((-12, 30, 17 * z), (-1, 0, 0.6 * z), (-0.5, 0.4, -0.2 * z), (0, 1, 0)),
        lambda z: A((-17, 29, 16 * z), (0.6, 0.2, z), (0.2, 0.9, 0.1 * z)),
    )
    return b, ['head', 'torso', 'thighL', 'thighR', 'uparmL', 'uparmR', 'shankL', 'shankR', 'farmL', 'farmR'], ()


@pose('advasana', 'Advāsana')
def f():
    b = prone(5.4, X, X, az=90, el=64, neck=(1, 0, 0), head=(1, -0.02, 0), face=(0, -1, 0))
    both(
        b,
        lambda z: ((-48.8, 3.2, 3 * z), (0, 1, 0), (-1, -0.05, 0), Y),
        lambda z: A((57, 2.8, 8 * z), (0, 1, 0), X, shift=(2, -1, 0)),
    )
    return b, ['uparmL', 'uparmR', 'farmL', 'farmR', 'head', 'torso', 'thighL', 'thighR', 'shankL', 'shankR'], ()


@pose('makarasana', 'Makarāsana')
def f():
    b = prone(5.6, X, (0.9, 0.42, 0), neck=(0.75, 0.66, 0), head=(0.6, 0.8, 0), face=(0.8, -0.6, 0))
    x = b.S['R'][0]
    both(b, BACK, lambda z: A((x + 9, 15.5, 5 * z), (0.3, -1, 0), (0.2, 1, -0.2 * z)))
    return b, NEARLAST, FAR


@pose('matsya-kridasana', 'Matsya Krīḍāsana')
def f():
    b = Figure(
        (0, 6, 0),
        (-1, 0, 0),
        (-1, 0.02, 0),
        left0=(0.05, 0, 1),
        neck=(-1, 0, 0),
        head=(-1, 0, 0),
        face=(0, -0.1, 1),
        bulge=0.6,
        az=-90,
        el=64,
    )
    b.leg('R', (48.7, 4, -5), (0, 1, 0), (1, 0, 0), Y)
    b.leg('L', (3, 5, 27), (-0.7, 0, 1), (0.8, 0, 0.4), (0, 1, 0))
    b.arm('L', (-30, 4, 14), (0.7, 0, 1), (-0.4, 0, -1), wide=X)
    b.arm('R', (-37, 4, -11), (0.2, 0, -1), (0, 0, 1), wide=X)
    return b, ['thighR', 'shankR', 'uparmR', 'farmR', 'uparmL', 'farmL', 'torso', 'head', 'thighL', 'shankL'], ()


@pose('urdhva-prasarita-padasana', 'Ūrdhva Prasārita Pādāsana')
def f():
    b = supine()
    both(
        b,
        lambda z: ((0, 55.3, z), (1, 0, 0), (0, 1, 0), (1, 0, 0)),
        lambda z: A((-60, 4, 8 * z), (0, 1, 0), (-1, 0, 0), shift=(-2, 0, 0)),
    )
    return b, NEARLAST, FAR


@pose('yastikasana', 'Yaṣṭikāsana')
def f():
    b = supine(az=-90, el=64)
    both(
        b,
        lambda z: ((48.8, 4.3, 3 * z), (0, 1, 0), (0.8, 0.55, 0), (0.55, -0.8, 0)),
        lambda z: A((-57, 4, 8 * z), (0, 0, z), (-1, 0, 0), shift=(-1, 0, 0)),
    )
    b.seams = []
    return b, ['uparmL', 'uparmR', 'farmL', 'farmR', 'torso', 'head', 'thighL', 'thighR', 'shankL', 'shankR'], ()


# ---- on all fours
def table(up, up1, **k):
    b = Figure(
        (-10, 27.8, 0), up, up1, **{**dict(neck=(1, 0.1, 0), head=(1, 0.1, 0), face=(0.1, -1, 0), bulge=0.8), **k}
    )
    return b


def quad(b, lift=None):
    x = b.S['R'][0]
    if lift:
        b.leg('L', (-34.5, 3, -4), (1, -0.5, 0), (-1, 0, 0), Y)
        b.leg('R', *lift)
    else:
        both(b, lambda z: ((-34.5, 3, 4 * z), (1, -0.5, 0), (-1, 0, 0), Y))
    both(b, None, lambda z: A((x + 0.5, 2.8, 9 * z), (-1, 0, 0), (1, -0.13, 0)))
    return b, NEARLAST, FAR


@pose('bharmanasana', 'Bharmanāsana')
def f():
    return quad(table((1, 0.15, 0), (1, 0.1, 0)))


@pose('marjaryasana', 'Mārjāryāsana')
def f():
    return quad(
        table((0.8, 0.62, 0), (0.78, -0.63, 0), neck=(0.55, -0.84, 0), head=(0.2, -1, 0), face=(-1, -0.2, 0), bulge=0.4)
    )


@pose('bitilasana', 'Bitilāsana')
def f():
    return quad(
        table((0.88, -0.3, 0), (0.9, 0.52, 0), neck=(0.6, 0.8, 0), head=(0.1, 1, 0), face=(1, 0.05, 0), bulge=1)
    )


@pose('vyaghrasana', 'Vyāghrāsana')
def f():
    return quad(
        table((0.92, -0.15, 0), (0.92, 0.45, 0), neck=(0.6, 0.8, 0), head=(0.1, 1, 0), face=(1, 0.05, 0)),
        ((-26, 54, 4), (-1, -0.4, 0), (0.6, 0.8, 0), (-0.8, 0.6, 0)),
    )


@pose('anahatasana', 'Anāhatāsana')
def f():
    b = table((0.85, -0.2, 0), (0.88, -0.45, 0), neck=(0.95, -0.1, 0), head=(1, 0.1, 0), face=(0.1, -1, 0))
    both(
        b,
        lambda z: ((-34.5, 3, 4 * z), (1, -0.5, 0), (-1, 0, 0), Y),
        lambda z: A((47, 3, 8 * z), (0, 1, 0), (1, -0.05, 0), shift=(1, 0, 0)),
    )
    return b, NEARLAST, FAR


@pose('parsva-balasana', 'Pārśva Bālāsana')
def f():
    b = table(
        (0.85, -0.2, 0),
        (0.82, -0.5, 0),
        left1=(0.1, 0.75, -0.65),
        neck=(0.9, -0.3, 0),
        head=(1, -0.05, 0),
        face=(0, 0.1, 1),
    )
    both(b, lambda z: ((-34.5, 3, 4 * z), (1, -0.5, 0), (-1, 0, 0), Y))
    b.arm('R', (4, 2.8, -20), (0, 0, 1), (-0.3, 0, -1))
    b.arm('L', (43, 3, -6), (0, 1, 0), (1, -0.05, 0))
    return (
        b,
        ['farmR', 'farmL', 'uparmL', 'uparmR', 'shankL', 'thighL', 'torso', 'head', 'thighR', 'shankR'],
        ('shankL', 'thighL'),
    )


# ---- breath and stillness
def breath(arms, order=None):
    b = seat()
    shin(b, 'R', 5, 3, 10)
    shin(b, 'L', 5, 6, 13.5)
    arms(b)
    return b, order or SEATF, ()


def knee_l(b, s='L'):
    k = 1 if s == 'L' else -1
    b.arm(s, (20 * k, 11.5, 12), (0.55 * k, -0.1, -1), (0.2 * k, -0.35, 0.85), wide=X, palm=0.6)


@pose('ujjayi', 'Ujjāyī')
def f():
    return breath(lambda b: (knee_l(b), knee_l(b, 'R')))


@pose('nadi-shodhana', 'Nāḍī Śodhana')
def f():
    def a(b):
        knee_l(b)
        b.arm('R', (-5.5, 36.5, 8), (-1, -0.5, 0.1), (0.5, 0.85, 0), wide=X, palm=0.7)

    return breath(a, ['torso', 'uparmL', 'uparmR', 'thighR', 'thighL', 'shankR', 'shankL', 'head', 'farmL', 'farmR'])


@pose('bhramari', 'Bhrāmarī')
def f():
    def a(b):
        for s, k in LR:
            b.arm(s, (14.5 * k, 42.5, 1), (k, -0.1, 0), (-0.95 * k, 0.2, 0), wide=Y, palm=0.8)

    return breath(a, ['torso', 'uparmL', 'uparmR', 'thighR', 'thighL', 'shankR', 'shankL', 'head', 'farmL', 'farmR'])


@pose('dhyana', 'Dhyāna')
def f():
    b = seat()
    lotus(b)
    for s, k in LR:
        b.arm(s, (4 * k, 15.5, 12.5), (k, -0.1, -0.3), (-0.9 * k, 0.05, 0.2), wide=(0, 0.5, 1), palm=0.8)
    return b, SEATF, ()


# ---- signs
class Sign:
    """A flat drawing with the interface of a figure."""

    el, report = 1, {}

    def __init__(s, shapes):
        s.g = unary_union(shapes)

    def draw(s, order, far, **k):
        return s.g, None

    def fine(s):
        return [(0, 45, 60)]


@pose('surya', 'Sūrya')
def f():
    return Sign(sun(0, 45, 15)), [], ()


@pose('chandra', 'Candra')
def f():
    return Sign(moon(0, 45, 24)), [], ()


@pose('jala', 'Jala')
def f():
    w = lambda y: LineString([(x / 4, y + 4.5 * math.sin(x / 4 / 7.6)) for x in range(-170, 171)]).buffer(
        2.6, quad_segs=16
    )
    return Sign([w(32), w(45), w(58)]), [], ()
