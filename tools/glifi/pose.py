"""All the poses, in one dictionary, and the way each one is drawn."""

# Each file adds its poses to POSES when it is imported, and uses the helpers of those before it.
import pose_archi_appoggi  # noqa: F401
import pose_in_piedi  # noqa: F401
import pose_saluti  # noqa: F401
import pose_sedute  # noqa: F401
from pose_base import POSES
from shapely.geometry import box

__all__ = ['POSES', 'disegno']


def disegno(b, order, far):
    """The figure in two tones. A body seen from above lies on the outline of a mat."""
    N, F = b.draw(order, far)
    F = None if F is None or F.is_empty else F
    if b.el >= 1 and hasattr(b, 'pelvis') or getattr(b, 'mat', False):
        A = N if F is None else N.union(F)
        x0, y0, x1, y1 = A.bounds
        m = min(4, (119.5 - (y1 - y0)) / 2)
        c = (x0 + x1) / 2 if getattr(b, 'mat', False) else 0
        mat = box(c - 25, y0 - m, c + 25, y1 + m).buffer(1.5, quad_segs=12)
        mat = mat.difference(mat.buffer(-1.5)).difference(A.buffer(2.2))
        F = mat if F is None else F.union(mat)
    return N, F
