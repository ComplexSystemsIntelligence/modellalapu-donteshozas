"""Externália: az irodai nap értéke és a csapat többlete (23. fejezet)."""
import numpy as np
from _stilus import plt, PE, ment, tizedesvesszo

u = lambda n: 10 + 0.4 * n - 0.006 * n ** 2
n = np.linspace(0, 100, 1001)
fig, (a1, a2) = plt.subplots(2, 1, figsize=(5.3, 5.8))
a1.plot(n, u(n), color=PE["kek"], lw=1.8, label="irodai nap, u(n)")
a1.axhline(12, color=PE["szurke"], lw=1.1, label="otthoni nap (12)")
a1.axhline(16.24, color=PE["kiemel"], lw=1.1, ls="--", label="otthoni nap + Pigou-díj")
for x, y, txt, sz, dx in [(61.2, 12, "egyéni egyensúly\n61 fő", PE["kek"], 3), (5.45, 12, "billenési pont\n5,4 fő", PE["piros"], 3),
                          (41.8, 16.24, "díjjal: 42 fő", PE["kiemel"], -2), (24.9, 16.24, "billenés\ndíjjal: 25 fő", PE["kiemel"], -2)]:
    a1.plot([x], [y], "o", color=sz, ms=5, zorder=5)
a1.annotate("egyéni\negyensúly:\n61 fő", (61.2, 12), (70, 12.6), fontsize=9, color=PE["kek"], arrowprops=dict(arrowstyle="->", color=PE["kek"], lw=0.7))
a1.annotate("billenési pont: 5,4 fő", (5.45, 12), (8, 9.2), fontsize=9, color=PE["piros"], arrowprops=dict(arrowstyle="->", color=PE["piros"], lw=0.7))
a1.annotate("díjjal: 42 fő", (41.8, 16.24), (50, 17.6), fontsize=9, color=PE["kiemel"], arrowprops=dict(arrowstyle="->", color=PE["kiemel"], lw=0.7))
a1.annotate("billenés díjjal: 25 fő", (24.9, 16.24), (2, 17.6), fontsize=9, color=PE["kiemel"], arrowprops=dict(arrowstyle="->", color=PE["kiemel"], lw=0.7))
a1.set_xlabel("bent lévő kollégák száma, n"); a1.set_ylabel("egy nap értéke (pont)"); a1.set_ylim(6, 19); a1.set_xlim(0, 100)
a1.legend(loc="upper center", frameon=False, fontsize=9, ncol=3, bbox_to_anchor=(0.5, -0.2), handlelength=1.5, columnspacing=1.0)
a1.set_title("a) egyéni döntés", fontsize=9, loc="left", color=PE["sotet"])
t = n * (u(n) - 12)
a2.plot(n, t, color=PE["zold"], lw=1.8); a2.axhline(0, color=PE["szurke"], lw=0.9)
a2.fill_between(n, 0, t, where=t > 0, color=PE["zold"], alpha=0.12)
a2.plot([41.8], [t.max()], "o", color=PE["zold"], ms=5); a2.annotate("közösségi optimum:\n42 fő, 177 pont", (41.8, t.max()), (50, 150), fontsize=9, color=PE["zold"],
                                                                    arrowprops=dict(arrowstyle="->", color=PE["zold"], lw=0.7))
a2.plot([61.2], [0], "o", color=PE["kek"], ms=5); a2.annotate("egyéni egyensúly:\nnulla többlet", (61.2, 0), (66, 60), fontsize=9, color=PE["kek"],
                                                             arrowprops=dict(arrowstyle="->", color=PE["kek"], lw=0.7))
a2.set_xlabel("bent lévő kollégák száma, n"); a2.set_ylabel("csapattöbblet (pont)"); a2.set_xlim(0, 100); a2.set_ylim(-250, 220)
a2.set_title("b) a csapat összesen", fontsize=9, loc="left", color=PE["sotet"])
tizedesvesszo(a1); tizedesvesszo(a2)
fig.tight_layout()
ment(fig, "f24-iroda")
