"""A logisztikus leképezés pókhálóábrái és az érzékeny függés (18. fejezet)."""
import numpy as np
from _stilus import plt, PE, ment, tizedesvesszo


def palya(R, x0, n):
    x = [x0]
    for _ in range(n):
        x.append(R * x[-1] * (1 - x[-1]))
    return np.array(x)


fig, axs = plt.subplots(2, 2, figsize=(5.3, 5.0))
xs = np.linspace(0, 1, 300)
for ax, (R, cim) in zip(axs.flat[:3], [(2.8, "R = 2,8: egyensúlyhoz tart"), (3.3, "R = 3,3: kétlépéses ciklus"),
                                       (3.9, "R = 3,9: káosz")]):
    p = palya(R, 0.15, 45 if R > 3.5 else 60)
    ax.plot(xs, R * xs * (1 - xs), color=PE["kek"], lw=1.6)
    ax.plot([0, 1], [0, 1], color=PE["szurke"], lw=0.9, ls="--")
    vx, vy = [p[0]], [0]
    for t in range(len(p) - 1):
        vx += [p[t], p[t + 1]]; vy += [p[t + 1], p[t + 1]]
    ax.plot(vx, vy, color=PE["kiemel"], lw=0.7, alpha=0.85)
    ax.set_xlim(0, 1); ax.set_ylim(0, 1); ax.set_aspect("equal")
    ax.set_title(cim.replace(".", ","), fontsize=9, color=PE["sotet"])
    ax.set_xlabel(r"$x_t$"); ax.set_ylabel(r"$x_{t+1}$")
    tizedesvesszo(ax, d=1)
ax = axs[1, 1]
a, b = palya(3.9, 0.2, 40), palya(3.9, 0.2001, 40)
ax.plot(a, color=PE["kek"], lw=1.3, marker="o", ms=2, label=r"$x_0 = 0{,}2$")
ax.plot(b, color=PE["kiemel"], lw=1.3, marker="o", ms=2, ls="--", label=r"$x_0 = 0{,}2001$")
ax.set_xlabel("lépés"); ax.set_ylabel(r"$x_t$"); ax.set_ylim(0, 1.32); ax.set_yticks([0, 0.2, 0.4, 0.6, 0.8, 1.0])
ax.set_title("R = 3,9: két közeli kezdőérték", fontsize=9, color=PE["sotet"])
ax.legend(loc="upper left", ncol=2, frameon=False, fontsize=9)
tizedesvesszo(ax, x=False, d=1)
fig.tight_layout()
ment(fig, "f19-pokhalo")
