"""Az álló ováció modellje díszvendégekkel és nélkülük (21. fejezet)."""
import numpy as np
from matplotlib.colors import ListedColormap
from matplotlib.patches import Patch
from _stilus import plt, PE, ment


def ovacio(q, vip=0, sorok=12, oszl=20, sd=0.15, kuszob=0.6, mely=4, mag=0):
    rng = np.random.default_rng(mag)
    all_ = q + sd * rng.standard_normal((sorok, oszl)) > kuszob
    if vip:
        k = (oszl - vip) // 2; all_[0, k:k + vip] = True
    kezdo = all_.copy()
    for _ in range(50):
        uj = all_.copy()
        for r in range(1, sorok):
            for c in range(oszl):
                lat = [all_[rr, cc] for rr in range(max(0, r - mely), r) for cc in range(oszl) if abs(cc - c) <= r - rr]
                a = np.mean(lat)
                if a > 0.5: uj[r, c] = True
                elif a < 0.5: uj[r, c] = False
        if (uj == all_).all(): break
        all_ = uj
    return kezdo, all_


# reprezentatív közönség: amelynél a két végkimenet közel áll az átlaghoz (32% és 66%)
jo = min(range(40), key=lambda m: abs(ovacio(0.55, 0, mag=m)[1].mean() - 0.32) + abs(ovacio(0.55, 8, mag=m)[1].mean() - 0.66))
cmap = ListedColormap([PE["szurkeH"], PE["kek"], PE["vilagos"], PE["kiemelH"] if "kiemelH" in PE else "#FBE7D9", PE["kiemel"]])
fig, axs = plt.subplots(2, 2, figsize=(7.0, 4.6))
for i, vip in enumerate([0, 8]):
    k0, kv = ovacio(0.55, vip, mag=jo)
    A = k0.astype(int)
    if vip:
        k = (20 - vip) // 2; A[0, k:k + vip] = 4
    B = np.where(k0 & kv, 1, np.where(~k0 & kv, 2, np.where(k0 & ~kv, 3, 0)))
    if vip:
        B[0, k:k + vip] = 4
    for j, (M, cim) in enumerate([(A, f"kezdetben: {k0.mean():.0%} áll"), (B, f"a végén: {kv.mean():.0%} áll")]):
        ax = axs[i, j]
        ax.imshow(M, cmap=cmap, vmin=0, vmax=4, interpolation="nearest")
        ax.set_xticks(np.arange(-0.5, 20, 1), minor=True); ax.set_yticks(np.arange(-0.5, 12, 1), minor=True)
        ax.grid(which="minor", color="white", lw=0.8); ax.grid(which="major", visible=False)
        ax.tick_params(which="both", length=0, labelbottom=False, labelleft=False)
        for sp in ax.spines.values(): sp.set_visible(False)
        ax.set_title(("díszvendégek nélkül" if vip == 0 else "nyolc díszvendég az első sorban") + " – " + cim.replace(".", ","),
                     fontsize=8, color=PE["sotet"])
fig.legend(handles=[Patch(color=PE["kek"], label="áll (saját benyomás alapján)"), Patch(color=PE["vilagos"], label="később állt fel"),
                    Patch(color="#FBE7D9", label="később leült"), Patch(color=PE["kiemel"], label="díszvendég"),
                    Patch(color=PE["szurkeH"], label="ül")], loc="lower center", ncol=5, frameon=False, fontsize=7.2, bbox_to_anchor=(0.5, -0.03))
fig.tight_layout(rect=(0, 0.05, 1, 1))
ment(fig, "f21-ovacio")
print("mag:", jo)
