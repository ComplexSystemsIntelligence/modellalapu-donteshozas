"""A kétharmados szépségverseny: gondolkodási szintek és ismételt játék (23. fejezet)."""
import numpy as np
from math import exp, factorial
from _stilus import plt, PE, ment, tizedesvesszo


def ch(tau, p=2/3, K=12):
    f = np.array([exp(-tau) * tau**k / factorial(k) for k in range(K)]); f /= f.sum()
    g = [50.0]
    for k in range(1, K):
        w = f[:k] / f[:k].sum(); g.append(p * np.dot(w, g))
    return np.array(g), f, float(np.dot(f, g))


g, f, atl = ch(1.5)
fig, (a1, a2) = plt.subplots(1, 2, figsize=(7.0, 2.9), gridspec_kw={"width_ratios": [1.15, 1]})
szintek = np.arange(6)
a1.bar(szintek, g[:6], color=PE["vilagos"], edgecolor=PE["kek"])
for k in szintek:
    a1.text(k, g[k] + 1.2, f"{g[k]:.1f}".replace(".", ","), ha="center", fontsize=7.5)
    a1.text(k, 3, f"{f[k]:.0%}", ha="center", fontsize=7, color=PE["sotet"])
a1.axhline(atl, color=PE["kiemel"], ls="--", lw=1); a1.text(5.55, atl, f"átlag\n{atl:.1f}".replace(".", ","), color=PE["kiemel"], fontsize=7.5, ha="left", va="center")
a1.axhline(2 / 3 * atl, color=PE["zold"], ls=":", lw=1.2); a1.text(5.55, 2 / 3 * atl - 2, f"nyerő\nszám\n{2 / 3 * atl:.1f}".replace(".", ","), color=PE["zold"], fontsize=7.5, ha="left", va="top")
a1.set_xlim(-0.6, 6.4); a1.set_xticks(szintek); a1.set_xlabel("gondolkodási szint (alul: a szint aránya)"); a1.set_ylabel("tipp")
a1.set_ylim(0, 58); a1.set_title("a) kognitív hierarchia, átlag 1,5 lépés", fontsize=8.5, color=PE["sotet"], loc="left")
rng = np.random.default_rng(4)
t = np.clip(rng.normal(atl, 15, 50), 0, 100); hist = []
for kor in range(8):
    hist.append(t.copy()); t = np.clip(2 / 3 * t.mean() * rng.lognormal(0, 0.3, 50), 0, 100)
for k, h in enumerate(hist):
    a2.scatter(np.full(len(h), k + 1) + rng.uniform(-0.18, 0.18, len(h)), h, s=5, color=PE["kozep"], alpha=0.6)
a2.plot(np.arange(1, 9), [h.mean() for h in hist], "o-", color=PE["kiemel"], lw=1.4, label="átlag")
a2.set_xlabel("kör"); a2.set_ylabel("tippek"); a2.set_ylim(0, 80); a2.legend(frameon=False, loc="upper right")
a2.set_title("b) ismételt játék: lecsúszás a nulla felé", fontsize=8.5, color=PE["sotet"], loc="left")
tizedesvesszo(a2)
fig.tight_layout()
ment(fig, "f23-szepsegverseny")
