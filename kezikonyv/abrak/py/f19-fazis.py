"""Állapottér-modell: a hátralék és a kapacitás együttes pályája (18. fejezet)."""
import numpy as np
from _stilus import plt, PE, ment, tizedesvesszo


def palya(alfa, tau, x0=(40.0, 0.0), lepes=30):
    A = np.array([[1.0, -1.0], [alfa / tau, 1.0 - alfa]])
    x = np.array(x0); P = [x]
    for _ in range(lepes):
        x = A @ x; P.append(x)
    return np.array(P)


esetek = [(0.5, 2.0, PE["kek"], r"$\tau = 2$ hét: csillapodó lengés"),
          (1.0, 4.0, PE["zold"], r"$\tau = 4$ hét, $\alpha = 1$: lengés nélkül"),
          (0.5, 0.8, PE["piros"], r"$\tau = 0{,}8$ hét: növekvő lengés")]
fig, (a1, a2) = plt.subplots(1, 2, figsize=(5.3, 3.4), gridspec_kw={"width_ratios": [1.2, 1]})
for alfa, tau, szin, nev in esetek:
    P = palya(alfa, tau)[: 17 if tau < 1 else 31]
    a1.plot(P[:, 0], color=szin, lw=1.5, marker="o", ms=2.2, label=nev)
    a2.plot(P[:, 0], P[:, 1], color=szin, lw=1.1, marker="o", ms=2.2)
a1.axhline(0, color=PE["szurke"], lw=0.8)
a1.set_xlabel("hét"); a1.set_ylabel(r"hátralék eltérése, $x_1$ (ügy)")
a1.set_ylim(-110, 110); a1.set_xlim(0, 30)
fig.legend(*a1.get_legend_handles_labels(), loc="lower center", ncol=1, frameon=False, fontsize=9, bbox_to_anchor=(0.5, -0.02))
a2.axhline(0, color=PE["szurke"], lw=0.8); a2.axvline(0, color=PE["szurke"], lw=0.8)
a2.plot([40], [0], "s", color=PE["sotet"], ms=5)
a2.annotate("kezdőállapot", (40, 0), (45, -52), fontsize=9, ha="center",
            arrowprops=dict(arrowstyle="->", color=PE["sotet"], lw=0.7))
a2.set_xlabel(r"$x_1$ (ügy)"); a2.set_ylabel(r"$x_2$: többletkapacitás (ügy/hét)")
a2.set_xlim(-110, 110); a2.set_ylim(-75, 75)
a2.set_title("állapotsík", fontsize=9, color=PE["sotet"]); a1.set_title("időpálya", fontsize=9, color=PE["sotet"])
tizedesvesszo(a1); tizedesvesszo(a2)
fig.tight_layout(rect=(0, 0.2, 1, 1))
ment(fig, "f19-fazis")
