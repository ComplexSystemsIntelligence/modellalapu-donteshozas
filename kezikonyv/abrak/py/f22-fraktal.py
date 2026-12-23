"""Káoszjáték, dobozszámlálás és Mandelbrot-halmaz (21. fejezet)."""
import numpy as np
from _stilus import plt, PE, ment, tizedesvesszo

rng = np.random.default_rng(0)
cs = np.array([[0, 0], [1, 0], [0.5, np.sqrt(3) / 2]])
p = np.array([0.3, 0.3]); P = np.empty((60000, 2))
for i in range(len(P)):
    p = (p + cs[rng.integers(3)]) / 2; P[i] = p
P = P[100:]
eps = np.array([1/8, 1/16, 1/32, 1/64, 1/128])
db = np.array([len(np.unique(np.floor(P / e), axis=0)) for e in eps])
m, b = np.polyfit(np.log(1 / eps), np.log(db), 1)
x, y = np.meshgrid(np.linspace(-2.2, 0.8, 700), np.linspace(-1.3, 1.3, 600))
c = x + 1j * y; z = np.zeros_like(c); L = np.zeros(c.shape)
for k in range(90):
    bel = np.abs(z) <= 2; z[bel] = z[bel] ** 2 + c[bel]; L[bel] += 1
fig, (a1, a2, a3) = plt.subplots(1, 3, figsize=(5.3, 2.4), gridspec_kw={"width_ratios": [1, 0.9, 1.1]})
a1.scatter(P[:, 0], P[:, 1], s=0.05, color=PE["sotet"], rasterized=True)
a1.set_aspect("equal"); a1.axis("off"); a1.set_title("a) káoszjáték", fontsize=9, color=PE["sotet"])
a2.plot(np.log(1 / eps), np.log(db), "o", color=PE["kek"])
xx = np.linspace(np.log(6), np.log(150), 10); a2.plot(xx, m * xx + b, color=PE["kiemel"], lw=1.2)
a2.text(0.97, 0.05, f"meredekség:\n{m:.2f}".replace(".", ","), fontsize=9, color=PE["kiemel"], transform=a2.transAxes, ha="right")
a2.set_xlabel(r"$\ln(1/\varepsilon)$"); a2.set_ylabel(r"$\ln N(\varepsilon)$"); a2.set_title("b) dobozszámlálás", fontsize=9, color=PE["sotet"])
tizedesvesszo(a2, d=1)
a3.imshow(L, cmap="Blues_r", extent=(-2.2, 0.8, -1.3, 1.3), interpolation="bilinear")
a3.set_xlabel("Re c"); a3.set_ylabel("Im c"); a3.set_title("c) Mandelbrot", fontsize=9, color=PE["sotet"]); a3.grid(False)
tizedesvesszo(a3, d=1)
fig.tight_layout()
ment(fig, "f22-fraktal")
