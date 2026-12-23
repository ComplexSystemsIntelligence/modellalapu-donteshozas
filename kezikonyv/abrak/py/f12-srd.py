"""SRD: a bírálók rangsorkülönbség-összege és a véletlen rangsorok eloszlása (12. fejezet)."""
import numpy as np
from scipy.stats import rankdata
from _stilus import plt, PE, ment

B = {"B1": [9, 8, 8, 7, 6, 6, 5, 4, 4, 2], "B2": [8, 9, 7, 7, 7, 5, 5, 5, 3, 3], "B3": [9, 7, 8, 6, 7, 6, 4, 5, 3, 2],
     "B4": [4, 5, 3, 6, 5, 7, 6, 8, 7, 9], "B5": [6, 4, 7, 5, 8, 7, 6, 5, 7, 4]}
S = np.array(list(B.values()), float).T
ref = S.mean(axis=1); n = len(ref); smax = n * n // 2
rr = rankdata(-ref)
rng = np.random.default_rng(2026)
rand = np.array([np.abs(rng.permutation(n) + 1 - rr).sum() for _ in range(20000)])
q5, q95 = np.percentile(rand, [5, 95])
srd = {k: np.abs(rankdata(-S[:, j]) - rr).sum() for j, k in enumerate(B)}

fig, ax = plt.subplots(figsize=(5.3, 2.9))
bins = np.arange(-0.5, smax + 1.5, 1)
ax.hist(100 * rand / smax, bins=100 * bins / smax, color=PE["vilagos"], edgecolor="white", linewidth=0.3, density=True)
ax.axvspan(0, 100 * q5 / smax, color=PE["zold"], alpha=0.10)
ax.axvspan(100 * q95 / smax, 100, color=PE["piros"], alpha=0.08)
szin = {"B1": PE["kek"], "B2": PE["kek"], "B3": PE["kek"], "B4": PE["piros"], "B5": PE["kiemel"]}
ymax = ax.get_ylim()[1]
for i, (k, v) in enumerate(srd.items()):
    x = 100 * v / smax
    ax.axvline(x, color=szin[k], lw=1.8)
    jobb = x > 90
    ax.text(x - 0.8 if jobb else x + 0.8, ymax * (0.92 - 0.12 * (i % 3)), f"{k}: {x:.0f}%".replace(".", ","), color=szin[k], fontsize=9,
            ha="right" if jobb else "left")
doboz = dict(fc="white", ec="none", alpha=0.85, pad=1.5)
ax.text(21.5, ymax * 0.58, "szignifikánsan\nközel a\nkonszenzushoz", fontsize=9, color=PE["zold"], va="top", bbox=doboz)
ax.text(95, ymax * 0.70, "szisztematikusan\nellentétes", fontsize=9, color=PE["piros"], va="top", ha="right", bbox=doboz)
ax.set_xlim(0, 100); ax.set_xlabel("normált rangsorkülönbség-összeg, SRD (%)"); ax.set_ylabel("véletlen rangsorok\n(relatív gyakoriság)")
ax.set_yticks([])
ment(fig, "f12-srd")
