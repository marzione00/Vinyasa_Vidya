"""Parametric body for yoga pictograms.

A 3D skeleton with fixed segment lengths is posed by contact points (inverse
kinematics) and dressed with sphere-swept volumes. Under orthographic
projection the silhouette of two joined spheres is the convex hull of two
discs, so every outline is exact and stays anatomically proportioned.
Units: 100 = standing stature. Axes: x right, y up, z towards the viewer.
"""

import math
import numpy as np
from shapely.geometry import Point, Polygon
from shapely.ops import unary_union
from scipy.interpolate import CubicSpline

# segment lengths ---------------------------------------------------------
SPINE, NECK = 29.0, 4.6
THIGH, SHANK = 24.5, 24.5
UPARM, FOREARM = 17.0, 14.5
HIP, SHO = 4.7, 9.0  # half widths of the joint axes
SHO_S = 0.93  # height of the shoulder line along the spine
GAP = 1.55  # white line that separates overlapping parts
Q = 24


def V(*a):
    return np.array(a, float)


def U(v):
    v = np.asarray(v, float)
    return v / np.linalg.norm(v)


def mix(a, b, t):
    return U((1 - t) * np.asarray(a, float) + t * np.asarray(b, float))


def ik(root, target, pole, l1, l2):
    """Middle joint and end of a two-segment limb. The end is moved onto the
    reachable sphere when the target is out of range."""
    root, target = V(*root), V(*target)
    d = target - root
    D = np.linalg.norm(d)
    u = d / D
    D = min(max(D, abs(l1 - l2) + 1e-6), l1 + l2 - 1e-6)
    a = (l1 * l1 - l2 * l2 + D * D) / (2 * D)
    h = math.sqrt(max(l1 * l1 - a * a, 0))
    p = V(*pole)
    p = p - u * (p @ u)
    p = U(p) if np.linalg.norm(p) > 1e-9 else V(0, 0, 0)
    return root + u * a + p * h, root + u * D


class Part:
    """hulls: list of lists of (point3, radius). chain: axis for the halo."""

    def __init__(s, name, hulls, chain, root_ramp=(0, 0), tip_ramp=None, parent=None):
        s.name, s.hulls, s.chain = name, hulls, chain
        s.root_ramp, s.parent = root_ramp, parent
        s.extra = []


def smooth_chain(pts, n=10):
    """Catmull-Rom resampling of (point, radius) lists."""
    P = np.array([[*p, r] for p, r in pts], float)
    P = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]])
    out = []
    for i in range(1, len(P) - 2):
        a, b, c, d = P[i - 1 : i + 3]
        for t in np.linspace(0, 1, n, endpoint=False):
            out.append(
                0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t**3)
            )
    out.append(P[-2])
    return [(q[:3], max(q[3], 0.3)) for q in out]


def links(ch):
    return [[ch[i], ch[i + 1]] for i in range(len(ch) - 1)]


class Figure:
    def __init__(
        s,
        pelvis,
        up0,
        up1,
        left0=(0, 0, -1),
        left1=None,
        mid=None,
        neck=None,
        head=None,
        face=None,
        az=0,
        el=0,
        bulge=1.0,
    ):
        """up0/up1: spine direction (pelvis to neck) at the two ends.
        left0/left1: direction of the body's own left side at hips and chest."""
        s.az, s.el = math.radians(az), math.radians(el)
        s.parts, s.report = {}, {}
        left1 = left0 if left1 is None else left1
        N = 48
        p = V(*pelvis)
        s.sp = []
        for i in range(N + 1):
            t = i / N
            tt = t * t * (3 - 2 * t)
            if mid is None:
                u = mix(up0, up1, tt)
            else:
                u = mix(up0, mid, min(1, 2 * t)) if t < 0.5 else mix(mid, up1, 2 * t - 1)
            l = mix(left0, left1, tt)
            l = U(l - u * (l @ u))
            f = np.cross(l, u)
            s.sp.append((p.copy(), u, l, f))
            p = p + u * SPINE / N
        s.pelvis = s.sp[0][0]
        s.c7 = s.sp[-1][0]
        # torso cross sections: s, half width, radius, forward offset
        S = np.array(
            [
                [-0.09, 3.0, 4.5, -0.7],
                [0.0, 3.7, 5.3, -1.0],
                [0.10, 3.8, 5.2, -0.8],
                [0.28, 3.1, 4.4, 0.1],
                [0.45, 2.9, 4.2, 0.5],
                [0.65, 3.8, 4.9, 0.6],
                [0.80, 4.8, 4.9, 0.3],
                [0.92, 5.4, 3.9, -0.2],
                [1.02, 2.8, 3.0, -0.4],
            ]
        )
        sec = [CubicSpline(S[:, 0], S[:, k]) for k in (1, 2, 3)]
        secs = []
        for t in np.linspace(S[0, 0], S[-1, 0], 60):
            w, r, o = (float(q(t)) for q in sec)
            c, u, l, f = s.at(t)
            c = c + f * o * bulge
            secs.append([(c + l * w, r), (c - l * w, r)])
        hulls = [secs[i] + secs[i + 1] for i in range(len(secs) - 1)]
        s.S = {}
        s.H = {}
        c, u, l, f = s.sp[0]
        s.H['L'], s.H['R'] = c + l * HIP, c - l * HIP
        c, u, l, f = s.at(SHO_S)
        s.S['L'], s.S['R'] = c + l * SHO, c - l * SHO
        s.chest = (c, u, l, f)
        s.torso_hulls = hulls
        # neck and head
        n = U(neck if neck is not None else s.sp[-1][1])
        h = U(head if head is not None else n)
        fc = V(*(face if face is not None else s.sp[-1][3]))
        fc = U(fc - h * (fc @ h))
        B = s.c7 + n * NECK
        s.crown = B + h * 11.6
        cr, fo = (B + h * 6.4 - fc * 0.5, 5.1), (B + h * 6.5 + fc * 1.1, 4.7)
        ja, ch = (B + h * 2.6 + fc * 0.6, 3.2), (B + h * 1.1 + fc * 3.9, 1.35)
        br, no, li = (B + h * 5.2 + fc * 5.0, 0.75), (B + h * 3.7 + fc * 6.35, 0.5), (B + h * 2.5 + fc * 4.9, 0.7)
        hh = [[cr, fo], [cr, ja, ch], [fo, ch, ja, li], [fo, br, li], [br, no, li]]
        nk = links([(s.c7 - s.sp[-1][1] * 1.2, 3.0), (s.c7 + n * 1.6, 2.65), (B + h * 2.4 - fc * 0.6, 2.7)])
        s.fine3 = [(B + h * 3.2 + fc * 5.2, 4.2)]
        s.add('torso', hulls, None)
        s.add('head', hh + nk, [(s.c7, 2.8), (B + h * 6, 5.0)], ramp=(3, 7), parent='torso')

    def at(s, t):
        N = len(s.sp) - 1
        if t <= 0:
            c, u, l, f = s.sp[0]
            return c + u * t * SPINE, u, l, f
        if t >= 1:
            c, u, l, f = s.sp[-1]
            return c + u * (t - 1) * SPINE, u, l, f
        i = min(int(t * N), N - 1)
        k = t * N - i
        a, b = s.sp[i], s.sp[i + 1]
        return a[0] * (1 - k) + b[0] * k, mix(a[1], b[1], k), mix(a[2], b[2], k), mix(a[3], b[3], k)

    def add(s, name, hulls, chain, ramp=(0, 0), parent=None):
        s.parts[name] = Part(name, hulls, chain, ramp, parent=parent)

    # limbs ---------------------------------------------------------------
    def leg(s, side, ankle, pole, foot, sole, toes=None):
        h = s.H[side]
        k, a = ik(h, ankle, pole, THIGH, SHANK)
        s.report[side + ' leg'] = (np.linalg.norm(k - h), np.linalg.norm(a - k), np.linalg.norm(a - V(*ankle)))
        ax = U(k - h)
        th = smooth_chain([(h, 5.35), (h + (k - h) * 0.33, 4.75), (h + (k - h) * 0.7, 3.6), (k, 2.95)])
        s.add('thigh' + side, links(th), th, ramp=(5, 12), parent='torso')
        d = U(a - k)
        back = U(np.cross(np.cross(d, ax), d)) if np.linalg.norm(np.cross(d, ax)) > 0.12 else V(0, 0, 0)
        # calf lies on the flexion side; for a straight leg use the hip frame
        if not back.any():
            f = s.sp[0][3]
            back = -U(f - d * (f @ d))
        else:
            back = -back
        s.joint = getattr(s, 'joint', {})
        s.joint[side + 'K'], s.joint[side + 'A'] = k, a
        sh = smooth_chain(
            [
                (k, 2.95),
                (k + d * SHANK * 0.28 + back * 0.75, 3.05),
                (k + d * SHANK * 0.62 + back * 0.25, 2.2),
                (a, 1.65),
            ]
        )
        hulls = links(sh) + s.foot(a, foot, sole, toes)
        s.add('shank' + side, hulls, sh + s._footchain, ramp=(2.6, 7), parent='thigh' + side)
        return k, a

    def foot(s, a, d, sole, toes=None):
        d = U(d)
        n = V(*sole)
        n = U(n - d * (n @ d))
        t = d if toes is None else U(toes)
        w = np.cross(d, n)
        he = (a - d * 2.4 + n * 2.35, 1.65)
        ar = (a + d * 3.4 + n * 1.2, 1.75)
        b0 = a + d * 8.0 + n * 2.9
        ba, bb = (b0 + w * 1.5, 1.1), (b0 - w * 1.5, 1.1)
        t0 = b0 + t * 3.4 + (n * 0.25 if toes is None else 0)
        ta, tb = (t0 + w * 1.2, 0.85), (t0 - w * 1.2, 0.85)
        an = (a, 1.65)
        s._footchain = [(a + d * 4 + n * 1.2, 1.9), (b0, 1.2), (t0, 0.9)]
        return [[an, he], [an, he, ar], [he, ar, ba, bb], [ba, bb, ta, tb]]

    def arm(s, side, wrist, pole, hand, thumb=None, shift=(0, 0, 0), curl=None, wide=(0, 0, 1), palm=1.2):
        c, u, l, f = s.chest
        sh = s.S[side] + V(*shift)
        e, w = ik(sh, wrist, pole, UPARM, FOREARM)
        s.report[side + ' arm'] = (np.linalg.norm(e - sh), np.linalg.norm(w - e), np.linalg.norm(w - V(*wrist)))
        s.joint = getattr(s, 'joint', {})
        s.joint[side + 'E'], s.joint[side + 'W'], s.joint[side + 'S'] = e, w, sh
        up = smooth_chain([(sh, 3.0), (sh + (e - sh) * 0.35, 2.65), (e, 1.95)])
        s.parts['torso'].hulls.append(
            [(sh, 3.0), (c + (sh - c) * 0.35 + u * 1.2, 2.9), (c + (sh - c) * 0.5 - u * 5, 3.6)]
        )
        s.add('uparm' + side, links(up), up, ramp=(3, 7.5), parent='torso')
        fo = smooth_chain([(e, 1.95), (e + (w - e) * 0.3, 2.05), (w, 1.2)])
        d = U(hand)
        wd = V(*wide)
        wd = U(wd - d * (wd @ d))
        m0 = w + d * 3.8
        t0 = w + d * 8.6 if curl is None else m0 + U(curl) * 4.4
        mid, tip = (m0, 1.35), (t0, 0.75)
        hh = [
            [(w, 1.2), (m0 + wd * palm, 1.15), (m0 - wd * palm, 1.15)],
            [(m0 + wd * palm, 1.15), (m0 - wd * palm, 1.15), (t0 + wd * 0.35, 0.75), (t0 - wd * 0.35, 0.75)],
        ]
        if thumb is not None:
            tt = U(thumb)
            hh += links([(w + d * 1.4, 1.0), (w + d * 2.4 + tt * 2.6, 0.75), (w + d * 4.4 + tt * 3.3, 0.55)])
        s.fine3.append((m0, 5.0))
        s.add('farm' + side, links(fo) + hh, fo + [mid, tip], ramp=(2, 5.5), parent='uparm' + side)
        return e, w

    # projection ----------------------------------------------------------
    def cam(s, p):
        x, y, z = p
        ca, sa = math.cos(s.az), math.sin(s.az)
        x, z = ca * x + sa * z, -sa * x + ca * z
        ce, se = math.cos(s.el), math.sin(s.el)
        y, z = ce * y - se * z, se * y + ce * z
        return V(x, y, z)

    def fine(s):
        return [(*s.cam(p)[:2], r) for p, r in s.fine3]

    def disc(s, p, r):
        q = s.cam(p)
        return Point(q[0], q[1]).buffer(r, quad_segs=Q)

    def hull(s, hs):
        return unary_union([unary_union([s.disc(*q) for q in h]).convex_hull for h in hs])

    def joint_of(s, a, b):
        """(position, radius) of the joint shared by two parts, or None."""
        A, B = s.parts[a], s.parts[b]
        c = A if A.parent == b else B if B.parent == a else None
        if c is None and b[:-1] in ('uparm', 'thigh') and (a == 'head' or a[:-1] == b[:-1]):
            c = B  # limb roots merge into the trunk
        return None if c is None else c.chain[0]

    def cut(s, n, m, poly, g):
        """Region that part m removes from the farther part n. Between
        neighbours the white line opens gradually away from the joint."""
        j = s.joint_of(n, m)
        if j is None:
            return poly[m].buffer(g, quad_segs=Q)
        q = Point(*s.cam(j[0])[:2])
        r0, r1 = j[1] * 1.35 + 1, j[1] * 3 + 2
        out = [poly[m]]
        for i in range(10):
            out.append(
                poly[m].buffer(g * (i + 1) / 10, quad_segs=Q).difference(q.buffer(r0 + (r1 - r0) * i / 9, quad_segs=48))
            )
        return unary_union(out)

    def draw(s, order, far=(), g=GAP, fillet=2.2, merge=()):
        """order: part names from the farthest to the nearest."""
        merge = set(merge) | set(getattr(s, 'merge', ()))
        poly = {n: s.hull(p.hulls) for n, p in s.parts.items()}
        # fillets where a part leaves its parent
        for n, p in s.parts.items():
            if p.parent and p.chain:
                a, b = poly[n], poly[p.parent]
                r = Point(*s.cam(p.chain[0][0])[:2]).buffer(p.chain[0][1] * 2.3)
                m = a.union(b).intersection(r)
                cl = m.buffer(fillet, quad_segs=Q).buffer(-fillet, quad_segs=Q).intersection(r)
                add = cl.difference(a.union(b)).buffer(0.02)
                lower = n if order.index(n) < order.index(p.parent) else p.parent
                poly[lower] = poly[lower].union(add)
        near, back = [], []
        for i, n in enumerate(order):
            q = poly[n]
            cut = [poly[m] if (n, m) in merge else s.cut(n, m, poly, g) for m in order[i + 1 :]]
            if cut:
                q = q.difference(unary_union(cut))
            (back if n in far else near).append(q)
        near += getattr(s, 'extra', [])
        fin = lambda L: tidy(unary_union([x.buffer(0.015) for x in L])) if L else None
        N, B = fin(near), fin(back)
        for x, y0, y1 in getattr(s, 'seams', []):  # symmetric line between the legs
            w = g / 2
            N = tidy(
                N.difference(
                    Polygon(
                        [(x - 0.2, y0), (x - w, y0 + 14), (x - w, y1), (x + w, y1), (x + w, y0 + 14), (x + 0.2, y0)]
                    )
                )
            )
        if B is not None and N is not None:
            B = tidy(B.difference(N.buffer(0.6)), small=9)
        return N, B


def tidy(g, e=0.22, small=2.5):
    g = g.buffer(-e, quad_segs=Q).buffer(e, quad_segs=Q)
    g = g.buffer(0.42, quad_segs=Q).buffer(-0.42, quad_segs=Q)
    ps = list(g.geoms) if hasattr(g, 'geoms') else [g]
    ps = [Polygon(p.exterior, [h for h in p.interiors if Polygon(h).area > 0.35]) for p in ps if p.area > small]
    return unary_union(ps)
