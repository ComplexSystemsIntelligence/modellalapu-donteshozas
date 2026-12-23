"""Átlagos ügyintézési idő a kihasználtság függvényében: külön és közös sor (19. fejezet)."""
import math
import numpy as np
from _stilus import plt, PE, ment, tizedesvesszo


def W(lam, mu, c):
    a, rho = lam / mu, lam / (c * mu)
    if rho >= 1:
        return np.nan
    s = sum(a ** k / math.factorial(k) for k in range(c)); u = a ** c / math.factorial(c) / (1 - rho)
    return (u / (s + u)) / (c * mu - lam) + 1 / mu


mu = 10.0
rho = np.linspace(0.05, 0.97, 300)
kulon = [60 * W(r * mu, mu, 1) for r in rho]
kozos = [60 * W(2 * r * mu, mu, 2) for r in rho]
fig, ax = plt.subplots(figsize=(5.3, 3.0))
ax.plot(rho, kulon, color=PE["piros"], lw=1.8, label="két külön sor (2 × M/M/1)")
ax.plot(rho, kozos, color=PE["kek"], lw=1.8, label="egy közös sor, két ablak (M/M/2)")
ax.axhline(6, color=PE["szurke"], lw=0.9, ls=":")
ax.annotate("maga az ügyintézés: 6 perc", (0.32, 6), (0.22, 24), fontsize=9, color=PE["szurke"], arrowprops=dict(arrowstyle="->", color=PE["szurke"], lw=0.7))
for y, szin in [(30.0, PE["piros"]), (16.7, PE["kek"])]:
    ax.plot([0.8], [y], "o", color=szin, ms=5)
ax.annotate("30 perc", (0.8, 30), (0.62, 40), fontsize=9, color=PE["piros"], arrowprops=dict(arrowstyle="->", color=PE["piros"], lw=0.7))
ax.annotate("16,7 perc", (0.8, 16.7), (0.86, 9), fontsize=9, color=PE["kek"], arrowprops=dict(arrowstyle="->", color=PE["kek"], lw=0.7))
ax.set_xlim(0, 1); ax.set_ylim(0, 90)
ax.set_xlabel(r"kihasználtság, $\rho = \lambda / (c\mu)$"); ax.set_ylabel("átlagos idő a rendszerben (perc)")
ax.legend(loc="upper left", frameon=False)
tizedesvesszo(ax)
from matplotlib.ticker import PercentFormatter
ax.xaxis.set_major_formatter(PercentFormatter(1.0, decimals=0))
ment(fig, "f20-sor")
