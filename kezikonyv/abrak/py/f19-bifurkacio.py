"""A logisztikus leképezés bifurkációs ábrája és Ljapunov-exponense (18. fejezet)."""
import numpy as np
from _stilus import plt, PE, ment, tizedesvesszo

R = np.linspace(2.5, 4.0, 3000)
x = np.full_like(R, 0.2)
for _ in range(800):
    x = R * x * (1 - x)
RR, XX, lyap = [], [], np.zeros_like(R)
for k in range(400):
    x = R * x * (1 - x)
    lyap += np.log(np.abs(R * (1 - 2 * x)) + 1e-12)
    if k < 160:
        RR.append(R); XX.append(x)
lyap /= 400
fig, (a1, a2) = plt.subplots(2, 1, figsize=(5.3, 4.4), sharex=True, gridspec_kw={"height_ratios": [2.2, 1]})
a1.plot(np.ravel(RR), np.ravel(XX), ",", color=PE["sotet"], alpha=0.35)
for r, nev, y in [(3.0, "3", 0.03), (1 + 6 ** 0.5, "3,449", 0.03), (3.5699, "3,570", 0.13)]:
    a1.axvline(r, color=PE["kiemel"], lw=0.8, ls="--"); a2.axvline(r, color=PE["kiemel"], lw=0.8, ls="--")
    a1.text(r - 0.012, y, nev, color=PE["kiemel"], fontsize=9, ha="right")
a1.text(2.52, 1.12, "egy egyensúly", fontsize=9, color=PE["kek"])
a1.text(3.03, 1.12, "kettőződések", fontsize=9, color=PE["kek"], ha="left")
a1.text(3.79, 1.12, "káosz", fontsize=9, color=PE["kek"], ha="center")
a1.set_ylabel("hosszú távú $x$ értékek"); a1.set_ylim(0, 1.22); a1.set_yticks([0, 0.2, 0.4, 0.6, 0.8, 1.0])
a2.plot(R, lyap, color=PE["kek"], lw=0.8)
a2.axhline(0, color=PE["szurke"], lw=0.9)
a2.fill_between(R, 0, lyap, where=lyap > 0, color=PE["piros"], alpha=0.3, lw=0)
a2.set_ylim(-1.6, 0.9); a2.set_xlabel("$R$ (szaporodási paraméter)"); a2.set_ylabel("Ljapunov-\nexponens")
a2.text(3.62, 0.55, "pozitív: káosz", color=PE["piros"], fontsize=9)
tizedesvesszo(a1, d=None); tizedesvesszo(a2)
fig.tight_layout()
ment(fig, "f19-bifurkacio")
