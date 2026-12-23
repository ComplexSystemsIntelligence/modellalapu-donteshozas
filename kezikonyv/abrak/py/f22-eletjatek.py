"""Életjáték: sikló és R-pentominó népessége (21. fejezet)."""
import numpy as np
from matplotlib.colors import ListedColormap
from _stilus import plt, PE, ment, tizedesvesszo


def lepes(G):
    N = sum(np.roll(np.roll(G, i, 0), j, 1) for i in (-1, 0, 1) for j in (-1, 0, 1) if (i, j) != (0, 0))
    return ((N == 3) | ((G == 1) & (N == 2))).astype(np.uint8)


fig = plt.figure(figsize=(5.3, 3.5))
gs = fig.add_gridspec(2, 5, height_ratios=[1, 1.35], hspace=0.55, wspace=0.25)
G = np.zeros((7, 7), np.uint8)
for r, c in [(1, 2), (2, 3), (3, 1), (3, 2), (3, 3)]:
    G[r, c] = 1
cmap = ListedColormap([PE["szurkeH"], PE["kek"]])
for t in range(5):
    ax = fig.add_subplot(gs[0, t])
    ax.imshow(G, cmap=cmap, vmin=0, vmax=1)
    ax.set_xticks(np.arange(-0.5, 7, 1), minor=True); ax.set_yticks(np.arange(-0.5, 7, 1), minor=True)
    ax.grid(which="minor", color="white", lw=1); ax.grid(which="major", visible=False)
    ax.tick_params(which="both", length=0, labelbottom=False, labelleft=False)
    for sp in ax.spines.values(): sp.set_visible(False)
    ax.set_title(f"{t}. lépés", fontsize=9, color=PE["sotet"])
    G = lepes(G)
fig.text(0.02, 0.97, "a) sikló", fontsize=9, fontweight="semibold", color=PE["sotet"])
n = 900
G = np.zeros((n, n), np.uint8)
for r, c in [(0, 1), (0, 2), (1, 0), (1, 1), (2, 1)]:
    G[n // 2 + r, n // 2 + c] = 1
nep = [5]
for t in range(1400):
    G = lepes(G); nep.append(int(G.sum()))
ax = fig.add_subplot(gs[1, :])
ax.plot(nep, color=PE["kek"], lw=1.1)
ax.plot([821], [319], "o", color=PE["kiemel"], ms=5); ax.annotate("csúcs: 319 sejt (821. lépés)", (821, 319), (560, 330), fontsize=9, color=PE["kiemel"], va="center", ha="right",
                                                                 arrowprops=dict(arrowstyle="->", color=PE["kiemel"], lw=0.7))
ax.axvline(1103, color=PE["zold"], ls="--", lw=0.9); ax.text(1125, 300, "1103. lépés:\nbeáll\n116 sejtre", fontsize=9, color=PE["zold"], va="top")
ax.set_xlabel("lépés"); ax.set_ylabel("élő sejtek"); ax.set_xlim(0, 1400); ax.set_ylim(0, 360)
ax.set_title("b) az R-pentominó népessége", fontsize=9, loc="left", color=PE["sotet"])
ment(fig, "f22-eletjatek")
