"""Négy elemi sejtautomata téridő-ábrája (21. fejezet)."""
import numpy as np
from matplotlib.colors import ListedColormap
from _stilus import plt, PE, ment


def elemi(szabaly, szelesseg=161, lepesek=80, veletlen=None):
    tabla = np.array([(szabaly >> k) & 1 for k in range(8)])
    if veletlen is not None:
        x = (np.random.default_rng(3).random(szelesseg) < veletlen).astype(int)
    else:
        x = np.zeros(szelesseg, int); x[szelesseg // 2] = 1
    S = [x]
    for _ in range(lepesek - 1):
        x = tabla[4 * np.roll(x, 1) + 2 * x + np.roll(x, -1)]; S.append(x)
    return np.array(S)


cmap = ListedColormap(["white", PE["sotet"]])
fig, axs = plt.subplots(1, 4, figsize=(5.3, 2.5))
for ax, (sz, vel, cim) in zip(axs, [(30, None, "30-as szabály\nkáosz"), (90, None, "90-es szabály\nönhasonló"),
                                     (110, 0.5, "110-es szabály\nkomplex"), (184, 0.55, "184-es szabály\ntorlódás")]):
    ax.imshow(elemi(sz, veletlen=vel), cmap=cmap, interpolation="nearest", aspect="auto")
    ax.set_title(cim, fontsize=9, color=PE["sotet"]); ax.set_xticks([]); ax.set_yticks([])
    for sp in ax.spines.values(): sp.set_color(PE["vilagos"])
axs[0].set_ylabel("idő →", fontsize=9)
fig.tight_layout()
ment(fig, "f22-wolfram")
