"""Véletlen bolyongás: ezer képesség nélküli alapkezelő győzelmi többlete (16. fejezet)."""
import numpy as np
from _stilus import plt, PE, ment

rng = np.random.default_rng(2026)
gyoz = rng.random((1000, 10)) < 0.5
utak = np.cumsum(np.where(gyoz, 1, -1), axis=1)
t = np.arange(1, 11)
fig, ax = plt.subplots(figsize=(6.4, 3.0))
for u in utak[:60]:
    ax.plot(np.r_[0, t], np.r_[0, u], color=PE["szurke"], lw=0.6, alpha=0.45)
hos = np.where(gyoz[:, :5].all(axis=1))[0][:4]
for i in hos:
    ax.plot(np.r_[0, t], np.r_[0, utak[i]], color=PE["kek"], lw=1.6)
ax.plot(t, 2 * np.sqrt(t), "--", color=PE["kiemel"], lw=1.3); ax.plot(t, -2 * np.sqrt(t), "--", color=PE["kiemel"], lw=1.3)
ax.text(10.1, 2 * np.sqrt(10), r"$\pm 2\sqrt{t}$", color=PE["kiemel"], va="center", fontsize=8)
ax.text(0.3, 8.4, "kék: öt év sorozatos győzelem – pusztán szerencséből", color=PE["kek"], fontsize=8)
ax.set_xlabel("év"); ax.set_ylabel("győztes évek többlete\n(győzelem − vereség)")
ax.set_xlim(0, 11); ax.set_ylim(-8, 9.5); ax.set_xticks(range(0, 11))
ment(fig, "f16-bolyongas")
