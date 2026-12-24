"""All the poses, in one dictionary."""
import importlib, os
from shapely.geometry import box
from poses2 import POSES
for f in ('poses3', 'poses4', 'poses5', 'poses6'):
    if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), f + '.py')): importlib.import_module(f)

def disegno(b, order, far):
    """The figure in two tones. A body seen from above lies on the outline of a mat."""
    N, F = b.draw(order, far); F = None if F is None or F.is_empty else F
    if b.el >= 1 and hasattr(b, 'pelvis') or getattr(b, 'mat', False):
        A = N if F is None else N.union(F); x0, y0, x1, y1 = A.bounds; m = min(4, (119.5 - (y1 - y0)) / 2); c = (x0 + x1) / 2 if getattr(b, 'mat', False) else 0
        mat = box(c - 25, y0 - m, c + 25, y1 + m).buffer(1.5, quad_segs=12); mat = mat.difference(mat.buffer(-1.5)).difference(A.buffer(2.2)); F = mat if F is None else F.union(mat)
    return N, F
