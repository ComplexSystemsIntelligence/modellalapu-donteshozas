"""A centrális határeloszlás-tétel: kockadobások és ferde eloszlású tagok összege (15. fejezet)."""
import numpy as np
from scipy.stats import norm, gamma
from _stilus import plt, PE, ment, tizedesvesszo

fig, axs = plt.subplots(2, 4, figsize=(5.3, 3.6))
kocka = np.ones(6) / 6
for ax, n in zip(axs[0], [1, 2, 5, 30]):
    p = np.array([1.0])
    for _ in range(n): p = np.convolve(p, kocka)
    e = np.arange(n, 6 * n + 1)
    ax.bar(e, p, width=0.85 if n < 10 else 1.0, color=PE["vilagos"], edgecolor="none")
    x = np.linspace(e[0] - 0.5, e[-1] + 0.5, 300)
    ax.plot(x, norm.pdf(x, 3.5 * n, np.sqrt(35 / 12 * n)), color=PE["kiemel"], lw=1.4)
    ax.set_title(f"{n} kocka" if n > 1 else "egy kocka", fontsize=9)
    ax.set_yticks([]); ax.grid(False)
    if n == 30: ax.set_xlim(70, 140)
for ax, n in zip(axs[1], [1, 2, 5, 30]):
    x = np.linspace(0, max(4, n + 5 * np.sqrt(n)), 300)
    ax.fill_between(x, gamma.pdf(x, n), color=PE["vilagos"], lw=0)
    ax.plot(x, norm.pdf(x, n, np.sqrt(n)), color=PE["kiemel"], lw=1.4)
    ax.set_title(f"{n} tag" if n > 1 else "egy tag", fontsize=9)
    ax.set_yticks([]); ax.grid(False)
    if n >= 5: ax.set_xlim(max(0, n - 4.5 * np.sqrt(n)), n + 4.5 * np.sqrt(n))
    tizedesvesszo(ax, y=False)
axs[0, 0].set_ylabel("kockák\nösszege", fontsize=9); axs[1, 0].set_ylabel("exponenciális\ntagok összege", fontsize=9)
fig.tight_layout(h_pad=1.2, w_pad=0.6)
ment(fig, "f16-clt")
