#!/usr/bin/env python3
"""A Döntés közben Colab-notebookjainak előállítása és ellenőrző futtatása.
Futtatás: python3 _keszit.py [szűrő]  (nbformat, nbclient szükséges). A notebookok kimenettel együtt kerülnek a tárolóba."""
import nbformat as nbf
from nbclient import NotebookClient
from pathlib import Path
import sys

REPO = "ComplexSystemsIntelligence/modellalapu-donteshozas"
HERE = Path(__file__).parent
LOGO = ('<img src="https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/assets/logo/pe-cimer-nevjel-fekvo-kek.png" '
        'alt="Pannon Egyetem – University of Pannonia" height="56">\n\n')

def fejlec(nev):
    return LOGO + (f"[Megnyitás a Google Colabban](https://colab.research.google.com/github/{REPO}/blob/main/gyakorlat/notebookok/{nev}) · "
                   "*Modellalapú döntéshozatal – Döntés közben* · © 2026 Abonyi János, Pannon Egyetem · kód: MIT, szöveg: CC BY-NC-SA 4.0")

ALAP = f'''# Közös beállítások: csomagok, PE-színek, magyar számformátum és a tároló adatainak betöltése
import json, sys, urllib.request
from pathlib import Path
import numpy as np, pandas as pd, matplotlib.pyplot as plt
PE = {{"kek": "#285780", "kiemel": "#00B0B9", "zold": "#3E8E63", "piros": "#B83A3A", "lila": "#7A5C99", "sotet": "#1B3A57", "szurke": "#6B7280"}}
plt.rcParams.update({{"figure.figsize": (7.5, 4.0), "axes.grid": True, "grid.color": "#e6e9ee", "axes.spines.top": False, "axes.spines.right": False,
                     "axes.prop_cycle": plt.cycler(color=list(PE.values()))}})
def hu(x, d=3): return f"{{x:.{{d}}f}}".replace(".", ",")
HELYI = Path("../../_shared/esetek")
RAW = "https://raw.githubusercontent.com/{REPO}/main/_shared/esetek/"
def betolt(fajl):
    """A könyv esetfájljának betöltése: helyben a tárolóból, Colabban a GitHubról letöltve."""
    p = HELYI / fajl
    if not p.exists():
        p = Path(fajl)
        if not p.exists(): urllib.request.urlretrieve(RAW + fajl, p)
    return p
def referencia(fajl): return json.loads(betolt(fajl).read_text(encoding="utf-8"))
def egyezik(nev, ertek, ref, tol=1e-3):
    ok = abs(ertek - ref) <= tol * max(1, abs(ref)); print(f"{{'megfelel' if ok else 'ELTÉR':10s}} {{nev}}: {{ertek:.4f}} (tankönyv: {{ref:.4f}})"); return ok
'''

def nb(cim, cel, cellak):
    return [("md", f"# {cim}\n\n{cel}"), ("code", ALAP)] + cellak

C2 = '''# CASE02 adatai (a tankönyv D. függeléke)
ALT = ["A", "B", "C", "D", "E"]; KRIT = ["C1 költség", "C2 kibocsátás", "C3 hatótáv", "C4 kiesés", "C5 szerviz", "C6 komfort"]
IRANY = ["min", "min", "max", "min", "max", "max"]
L = np.array([8, 0, 200, 0, 0, 0.]); U = np.array([18, 200, 600, 20, 10, 100.])
W = np.array([0.35, 0.15, 0.15, 0.15, 0.10, 0.10])
X = np.array([[10, 150, 600, 6, 8, 65], [12, 90, 550, 5, 8, 75], [14, 30, 400, 4, 7, 85], [11, 70, 450, 3, 9, 80], [9, 10, 180, 4, 7, 70.]])
ok = X[:, 2] >= 250; Xf = X[ok]; AF = [a for a, o in zip(ALT, ok) if o]
print("Előszűrés (hatótáv ≥ 250 km):", dict(zip(ALT, ok)))
pd.DataFrame(X, index=ALT, columns=KRIT)'''

NB = {}
NB["N08.ipynb"] = nb("8. gyakorlat – Értékfüggvények és súlyozott összeg", "A notebook a CASE02 additív értékmodelljét számolja végig: lineáris értékfüggvények, súlyozott összeg, hozzájárulások és a költségsúly küszöbe.", [
 ("code", C2),
 ("md", "## Értékfüggvények és additív érték\n\nNövekvő kritériumra $v_j(x) = 100\\,(x-L_j)/(U_j-L_j)$, csökkenőre $v_j(x) = 100\\,(U_j-x)/(U_j-L_j)$; az összesített érték $V = \\sum_j w_j v_j$."),
 ("code", '''V = np.where(np.array(IRANY) == "max", 100 * (Xf - L) / (U - L), 100 * (U - Xf) / (U - L))
Vt = V @ W
df = pd.DataFrame(V * W, index=AF, columns=KRIT); df["összesen"] = Vt
print("Rangsor:", "".join(np.array(AF)[np.argsort(-Vt)])); df.round(3)'''),
 ("code", '''ax = df.drop(columns="összesen").plot.barh(stacked=True, figsize=(7.5, 3.2)); ax.set_xlabel("hozzájárulás az összesített értékhez"); ax.invert_yaxis(); plt.tight_layout()'''),
 ("md", "## Érzékenység: a költségsúly küszöbe\n\nA költségsúlyt $t$-re állítjuk, a többit eredeti arányukban $1-t$ összegre normáljuk."),
 ("code", '''def ujrasulyoz(w, j, t):
    m = np.ones(len(w), bool); m[j] = False; u = w.copy(); u[j] = t; u[m] = w[m] / w[m].sum() * (1 - t); return u
ts = np.linspace(0, 0.9, 181); VA = [V[0] @ ujrasulyoz(W, 0, t) for t in ts]; VD = [V[3] @ ujrasulyoz(W, 0, t) for t in ts]
# a különbség t-ben lineáris, így a küszöb két pontból számolható
d0, d1 = (V[0] - V[3]) @ ujrasulyoz(W, 0, 0), (V[0] - V[3]) @ ujrasulyoz(W, 0, 1)
kuszob = d0 / (d0 - d1); print("A és D egyenlő, ha a költségsúly t* =", hu(kuszob, 5))
plt.plot(ts, VA, label="A"); plt.plot(ts, VD, label="D"); plt.axvline(kuszob, ls="--", color=PE["szurke"]); plt.xlabel("költségsúly"); plt.ylabel("összesített érték"); plt.legend(); plt.tight_layout()'''),
 ("md", "**Feladat.** Ismételd meg a küszöbszámítást a kibocsátás súlyára (tankönyv: D elveszíti az első helyet, ha a kibocsátás súlya 0,1140 alá csökken)!\n\n## Ellenőrzés a tankönyv referenciaértékeivel"),
 ("code", '''ref = referencia("case02_eredmenyek.json")
all([egyezik(f"V({a})", v, ref["additiv"][a]) for a, v in zip(AF, Vt)] + [egyezik("költségsúly-küszöb", kuszob, ref["kuszob_koltsegsuly_A_D"])])'''),
])
NB["N09.ipynb"] = nb("9. gyakorlat – AHP: sajátvektor és konzisztencia", "A notebook páros összehasonlító mátrixokból sajátvektoros és geometriai átlagos prioritást, valamint CI-t és CR-t számol.", [
 ("code", '''RI = {3: 0.58, 4: 0.90, 5: 1.12}
def ahp(A):
    vals, vecs = np.linalg.eig(A); k = np.argmax(vals.real); w = np.abs(vecs[:, k].real); w /= w.sum()
    n = len(A); lam = vals[k].real; CI = (lam - n) / (n - 1); return w, lam, CI, CI / RI[n]
def geom(A): g = np.prod(A, axis=1) ** (1 / len(A)); return g / g.sum()
peldak = {"konzisztens": np.array([[1, 2, 4], [1/2, 1, 2], [1/4, 1/2, 1]]),
          "CASE02 célcsoportok": np.array([[1, 3, 1], [1/3, 1, 1/3], [1, 3, 1.]]),
          "ellentmondó": np.array([[1, 3, 1/2], [1/3, 1, 3], [2, 1/3, 1.]])}
sor = []
for nev, A in peldak.items():
    w, lam, CI, CR = ahp(A); sor.append([nev, np.round(w, 4), np.round(geom(A), 4), round(lam, 4), round(CI, 4), round(CR, 4)])
pd.DataFrame(sor, columns=["mátrix", "sajátvektor", "geometriai átlag", "λmax", "CI", "CR"])'''),
 ("md", "**Értelmezés.** A konzisztens mátrixnál $\\lambda_{\\max}=3$ és $CR=0$; az ellentmondó mátrix CR-je messze 0,10 fölött van, ezért az ítéleteket újra kell gondolni.\n\n**Feladat.** Fordítsd meg a konzisztens mátrix harmadik ítéletét ($a_{23} = 1/2$), és számold ki a CR-t (tankönyv-alkalmazás: ≈ 0,187)!\n\n## Ellenőrzés"),
 ("code", '''ref = referencia("case02_eredmenyek.json")
w1, *_ = ahp(peldak["konzisztens"]); w2, *_ = ahp(peldak["CASE02 célcsoportok"]); _, l3, _, c3 = ahp(peldak["ellentmondó"])
all([egyezik("konzisztens w1", w1[0], 4/7), egyezik("célcsoport w1", w2[0], ref["ahp_celcsoport"]["w"][0]), egyezik("ellentmondó λmax", l3, ref["ahp_ellentmondo"]["lambda"]), egyezik("ellentmondó CR", c3, ref["ahp_ellentmondo"]["CR"])])'''),
])
NB["N10.ipynb"] = nb("10. gyakorlat – TOPSIS", "A notebook a TOPSIS lépéseit számolja a CASE02 előszűrt adatain, és bemutatja a rangsorfordulást egy dominált jelölt hozzáadásakor.", [
 ("code", C2),
 ("code", '''def topsis(X, w, irany=IRANY):
    R = X / np.sqrt((X ** 2).sum(axis=0)); Z = R * w
    plus = np.where(np.array(irany) == "max", Z.max(0), Z.min(0)); minus = np.where(np.array(irany) == "max", Z.min(0), Z.max(0))
    dp = np.sqrt(((Z - plus) ** 2).sum(1)); dm = np.sqrt(((Z - minus) ** 2).sum(1)); return dm / (dp + dm), dp, dm
c, dp, dm = topsis(Xf, W)
print("Rangsor:", "".join(np.array(AF)[np.argsort(-c)]))
pd.DataFrame({"d+": dp, "d-": dm, "közelség": c}, index=AF).round(4)'''),
 ("md", "## Rangsorfordulás\n\nAdjunk hozzá egy dominált jelöltet, F = (12; 200; 250; 8; 7; 60)! B minden kritériumon legalább olyan jó."),
 ("code", '''XF = np.vstack([Xf, [12, 200, 250, 8, 7, 60]]); c2, *_ = topsis(XF, W)
print("F nélkül:", "".join(np.array(AF)[np.argsort(-c)]), " F-fel (F nélkül kiírva):", "".join([a for a in np.array(AF + ["F"])[np.argsort(-c2)] if a != "F"]))'''),
 ("md", "**Értelmezés.** A dominált F hozzáadása megváltoztatja C és B sorrendjét, mert a normalizálás és az ideálpontok a jelölthalmaztól függenek.\n\n## Ellenőrzés"),
 ("code", '''ref = referencia("case02_eredmenyek.json")
all(egyezik(f"közelség({a})", x, ref["topsis"][a]) for a, x in zip(AF, c))'''),
])
NB["N11.ipynb"] = nb("11. gyakorlat – PROMETHEE és ELECTRE I", "A notebook a PROMETHEE II páros preferenciatábláját és áramait, valamint az ELECTRE I-relációt számolja a CASE02-n.", [
 ("code", C2),
 ("code", '''QP = [(0.5, 2), (10, 50), (20, 100), (1, 4), (1, 3), (5, 20)]
n = len(Xf); pi = np.zeros((n, n))
for a in range(n):
    for b in range(n):
        if a == b: continue
        for j in range(6):
            d = (Xf[a, j] - Xf[b, j]) * (1 if IRANY[j] == "max" else -1); q, p = QP[j]
            pi[a, b] += W[j] * (0 if d <= q else 1 if d >= p else (d - q) / (p - q))
fp, fm = pi.sum(1) / (n - 1), pi.sum(0) / (n - 1); net = fp - fm
print("PROMETHEE II:", "".join(np.array(AF)[np.argsort(-net)]), "· a nettó áramok összege:", round(net.sum(), 12))
pd.DataFrame({"Φ+": fp, "Φ-": fm, "Φ": net}, index=AF).round(4)'''),
 ("code", '''V = np.where(np.array(IRANY) == "max", (Xf - L) / (U - L), (U - Xf) / (U - L))
C = np.array([[W[V[a] >= V[b]].sum() if a != b else np.nan for b in range(n)] for a in range(n)])
D = np.array([[max(0, (V[b] - V[a]).max()) if a != b else np.nan for b in range(n)] for a in range(n)])
S = (C >= 0.65) & (D <= 0.40)
print("ELECTRE I (ĉ = 0,65; d̂ = 0,40):", [f"{AF[a]} S {AF[b]}" for a in range(n) for b in range(n) if a != b and S[a, b]])'''),
 ("md", "**Feladat.** Csökkentsd a költség preferenciaküszöbét 1 millió Ft-ra: hogyan változik A és D nettó árama?\n\n## Ellenőrzés"),
 ("code", '''ref = referencia("case02_eredmenyek.json")
all(egyezik(f"Φ({a})", x, ref["promethee"][a]["netto"]) for a, x in zip(AF, net))'''),
])
NB["N12.ipynb"] = nb("12. gyakorlat – Érintetti profilok, szavazás és rangelfogadottság", "A notebook a három érintetti profil rangsorát, a Borda- és a Condorcet-összesítést, valamint a súlybizonytalanság melletti rangelfogadottságot számolja.", [
 ("code", C2),
 ("code", '''V = np.where(np.array(IRANY) == "max", 100 * (Xf - L) / (U - L), 100 * (U - Xf) / (U - L))
PROF = {"pénzügy": [0.50, 0.10, 0.10, 0.15, 0.10, 0.05], "felhasználó": [0.20, 0.05, 0.25, 0.20, 0.10, 0.20], "fenntarthatóság": [0.20, 0.40, 0.10, 0.10, 0.10, 0.10]}
rang = {p: "".join(np.array(AF)[np.argsort(-(V @ np.array(w)))]) for p, w in PROF.items()}; print(rang)
borda = {a: sum(3 - r.index(a) for r in rang.values()) for a in AF}; print("Borda:", borda)
cond = [a for a in AF if all(a == b or sum(r.index(a) < r.index(b) for r in rang.values()) >= 2 for b in AF)]; print("Condorcet-győztes:", cond)'''),
 ("code", '''rng = np.random.default_rng(20261122)
Wm = rng.dirichlet(np.ones(6), size=20000); R = np.argsort(-(Wm @ V.T), axis=1)
egyenletes = {a: [float(np.mean(R[:, r] == i)) for r in range(4)] for i, a in enumerate(AF)}
Wp = W * rng.uniform(0.7, 1.3, size=(20000, 6)); Wp /= Wp.sum(1, keepdims=True); R2 = np.argsort(-(Wp @ V.T), axis=1)
pm30 = {a: [float(np.mean(R2[:, r] == i)) for r in range(4)] for i, a in enumerate(AF)}
pd.DataFrame(pm30, index=["1. hely", "2. hely", "3. hely", "4. hely"]).T.round(3)'''),
 ("md", "**Értelmezés.** ±30%-os súlybizonytalanság mellett D az esetek 83,2%-ában első; a maradékban A.\n\n## Ellenőrzés"),
 ("code", '''ref = referencia("case02_eredmenyek.json")
all([egyezik("D első (±30%)", pm30["D"][0], ref["rangelfogadottsag_pm30"]["D"][0]), egyezik("D első (egyenletes)", egyenletes["D"][0], ref["rangelfogadottsag_egyenletes"]["D"][0]), egyezik("Borda D", borda["D"], ref["borda"]["D"])])'''),
])
NB["N13.ipynb"] = nb("13. gyakorlat – Portfólióválasztás teljes felsorolással", "A notebook a CASE03 mind a 256 csomagját felsorolja, megkeresi a megengedetteket, a Pareto-frontot, a súlyozott összeg és az epszilon-korlát megoldását.", [
 ("code", '''from itertools import product
P = ["P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8"]; K = np.array([3, 4, 2, 5, 1, 3, 4, 2]); O = np.array([5, 4, 3, 6, 2, 3, 5, 2])
E = np.array([8, 10, 6, 14, 3, 7, 11, 5]); F = np.array([4, 5, 2, 8, 1, 6, 7, 3])
osszes = np.array(list(product([0, 1], repeat=8)))
meg = osszes[(osszes @ K <= 12) & (osszes @ O <= 15) & (osszes[:, 3] <= osszes[:, 1]) & (osszes[:, 0] + osszes[:, 6] <= 1)]
e, f = meg @ E, meg @ F; print("megengedett csomagok:", len(meg))
front = [(int(a), int(b)) for a, b in sorted(set(zip(e, f))) if not any((e >= a) & (f >= b) & ((e > a) | (f > b)))]; print("Pareto-front (eredmény; fenntarthatóság):", front)
best = meg[np.lexsort((-f, -e))[0]]; print("legnagyobb eredmény:", "+".join(np.array(P)[best == 1]), int(best @ E), int(best @ F))'''),
 ("code", '''plt.scatter(e, f, s=12, color=PE["szurke"], label="megengedett"); fa = np.array(front); plt.plot(fa[:, 0], fa[:, 1], "o-", color=PE["zold"], label="Pareto-front")
plt.xlabel("eredményérték"); plt.ylabel("fenntarthatósági hozzájárulás"); plt.legend(); plt.tight_layout()
for eps in [16, 18, 19]:
    m = meg[f >= eps]; b = m[np.argmax(m @ E * 100 + m @ F)]; print(f"ε-korlát (fenntarthatóság ≥ {eps}):", "+".join(np.array(P)[b == 1]), int(b @ E), int(b @ F))'''),
 ("md", "**Feladat.** Számold ki a mohó (eredmény/költség arány szerinti) megoldást, és hasonlítsd össze az optimummal!\n\n## Ellenőrzés"),
 ("code", '''ref = referencia("case03_eredmenyek.json")
all([egyezik("megengedett", len(meg), ref["megengedett"]), egyezik("max. eredmény", int(best @ E), ref["max_eredmeny"][0]["eredmeny"])])'''),
])
NB["N14.ipynb"] = nb("14. gyakorlat – Döntési fa, hasznosság és küszöb", "A notebook a szállítási döntés fáját göngyölíti vissza (közúti szállítás késési kockázattal vagy biztos légi szállítás, ezer Ft), exponenciális hasznossággal biztos egyenértéket és döntési küszöböket számol.", [
 ("code", '''olcso, uj, kesoi, p = 200, 400, 400, 0.4   # közúti díj, pótlás késés esetén, légi díj (ezer Ft), késési esély
EV = (1 - p) * olcso + p * (olcso + uj); print("közúti szállítás várható költsége:", EV, "· légi szállítás:", kesoi)
def CE(R, p=p): return R * np.log((1 - p) * np.exp(olcso / R) + p * np.exp((olcso + uj) / R))
print("biztos egyenérték (R = 300):", hu(CE(300), 1))
from scipy.optimize import brentq
Rstar = brentq(lambda R: CE(R) - kesoi, 100, 5000); pstar = brentq(lambda q: CE(300, q) - kesoi, 0.01, 0.99)
print("indifferens kockázattűrés R* =", hu(Rstar, 1), "· kockázatkerülő küszöb p*(R = 300) =", hu(pstar, 3), "· kockázatsemleges küszöb:", (kesoi - olcso) / uj)'''),
 ("code", '''qs = np.linspace(0, 1, 101); plt.plot(qs, (1 - qs) * olcso + qs * (olcso + uj), label="várható költség"); plt.plot(qs, [CE(300, q) for q in qs], label="biztos egyenérték (R = 300)")
plt.axhline(kesoi, ls="--", color=PE["szurke"], label="légi szállítás"); plt.xlabel("a késés valószínűsége"); plt.ylabel("költség (ezer Ft)"); plt.legend(); plt.tight_layout()'''),
 ("md", "## Ellenőrzés a tankönyv számaival (360; 425; 493; 0,339)"),
 ("code", '''all([egyezik("EV", EV, 360), egyezik("CE", CE(300), 425, 2e-3), egyezik("R*", Rstar, 493, 2e-3), egyezik("p*", pstar, 0.339, 3e-3)])'''),
])
NB["N14b.ipynb"] = nb("14. gyakorlat – Bayes-frissítés, EVPI és EVSI", "A notebook a CASE07 bevezetési döntésére számolja a poszteriorokat, a tökéletes és a mintainformáció várható értékét, természetes gyakoriságokkal is.", [
 ("code", '''prior, siker, kudarc, tal, teves, dij = 0.4, 60, -30, 0.8, 0.2, 2
ev = lambda q: max(0, q * siker + (1 - q) * kudarc)
Pp = tal * prior + teves * (1 - prior); ps = tal * prior / Pp; ns = (1 - tal) * prior / (1 - Pp)
EV0 = ev(prior); EVPI = prior * siker - EV0; EVSI = Pp * ev(ps) + (1 - Pp) * ev(ns) - EV0
print(f"P(+) = {hu(Pp)}, P(siker|+) = {hu(ps)}, P(siker|−) = {hu(ns)}"); print(f"EV = {EV0}, EVPI = {EVPI}, EVSI = {hu(EVSI, 2)}, nettó = {hu(EVSI - dij, 2)}")
print("Természetes gyakoriságok 1000 piacon:", {"siker és +": 1000 * prior * tal, "kudarc és +": 1000 * (1 - prior) * teves})'''),
 ("code", '''qs = np.linspace(0, 1, 201)
def evsi(q): P = tal * q + teves * (1 - q); a = tal * q / P; b = (1 - tal) * q / (1 - P); return P * ev(a) + (1 - P) * ev(b) - ev(q)
plt.plot(qs, [q * siker - ev(q) for q in qs], label="EVPI"); plt.plot(qs, [evsi(q) for q in qs], label="EVSI"); plt.axhline(dij, ls="--", color=PE["szurke"], label="díj")
plt.xlabel("prior P(siker)"); plt.ylabel("M Ft"); plt.legend(); plt.tight_layout()'''),
 ("md", "## Ellenőrzés (EV 6; EVPI 18; EVSI 9,6)"),
 ("code", '''all([egyezik("P(siker|+)", ps, 0.727, 1e-3), egyezik("EVPI", EVPI, 18), egyezik("EVSI", EVSI, 9.6)])'''),
])
NB["N15.ipynb"] = nb("15. gyakorlat – Monte Carlo-szimuláció", "A notebook a CASE02 ötéves költségét szimulálja korrelált energiaárakkal és ritka javítási tétellel; a rögzített mintatáblán a munkafüzettel és az alkalmazással azonos számot ad.", [
 ("code", '''sys.path.insert(0, str(betolt("case02_mc.py").parent)); import case02_mc as mc
T = mc.tco(*mc.mintak(20000)); E = mc.osszegez(T)
pd.DataFrame({k: E[k] for k in mc.ALT}).T[["atlag", "szoras", "p05", "p50", "p95", "p_keret_folott"]].round(3)'''),
 ("code", '''for k in mc.ALT: plt.hist(T[k], bins=60, histtype="step", density=True, label=k, lw=1.6)
plt.axvline(mc.KERET, ls="--", color=PE["piros"]); plt.xlabel("ötéves költség (M Ft)"); plt.legend(); plt.tight_layout()
T0 = mc.tco(*mc.mintak(20000, rho=0.0)); print("P(D < A): korrelált", hu(np.mean(T["D"] < T["A"])), "· független", hu(np.mean(T0["D"] < T0["A"])))'''),
 ("code", '''# a rögzített mintatábla: ugyanaz a számítás minden környezetben
M = pd.read_csv(betolt("case02_mintatabla.csv")); km, pu, pv = M.km5ev.values, M.uzemanyag_ft_l.values, M.villany_ft_kwh.values
Tm = mc.tco(km, pu, pv, {k: M["u" + k].values for k in mc.ALT}); print({k: round(float(v.mean()), 3) for k, v in Tm.items()})'''),
 ("md", "## Ellenőrzés"),
 ("code", '''ref = referencia("case02_mc_eredmenyek.json")
all([egyezik("D átlag", E["D"]["atlag"], ref["fuggo"]["D"]["atlag"]), egyezik("D P95", E["D"]["p95"], ref["fuggo"]["D"]["p95"]), egyezik("P(D<A)", E["P(D<A)"], ref["fuggo"]["P(D<A)"])])'''),
])
NB["N16.ipynb"] = nb("16. gyakorlat – Forgatókönyvek, maximin és minimax megbánás", "A notebook a CASE02 öt forgatókönyvére számolja a maximin és a minimax megbánás választását.", [
 ("code", '''F = pd.DataFrame({"bázis": [71.75, 69.125, 61.75, 73.375], "energiaár-ugrás": [67.71, 62.25, 52.05, 63.13], "infrastruktúra-kiesés": [71.75, 68.38, 54.25, 65.31],
                  "pénzügyi szigor": [66.5, 67.38, 60.0, 68.12], "nagy futás": [65.61, 64.39, 58.41, 69.89]}, index=list("ABCD"))
megbanas = F.max(axis=0) - F
osszegzes = pd.DataFrame({"legrosszabb": F.min(axis=1), "legnagyobb megbánás": megbanas.max(axis=1), "nyert forgatókönyv": (F == F.max(axis=0)).sum(axis=1)})
print("maximin:", osszegzes["legrosszabb"].idxmax(), "· minimax megbánás:", osszegzes["legnagyobb megbánás"].idxmin()); osszegzes.round(2)'''),
 ("code", '''megbanas.T.plot.bar(figsize=(7.5, 3.4)); plt.ylabel("megbánás (pont)"); plt.xticks(rotation=20); plt.tight_layout()'''),
 ("md", "**Feladat.** Adj hozzá egy hatodik, tartós kiesési forgatókönyvet (A −6, B −6, C −14, D −16 a bázishoz képest), és számold újra a választást!\n\n## Ellenőrzés"),
 ("code", '''all([egyezik("A legnagyobb megbánása", osszegzes.loc["A", "legnagyobb megbánás"], 4.28, 1e-2), egyezik("D legnagyobb megbánása", osszegzes.loc["D", "legnagyobb megbánás"], 6.44, 1e-2)])'''),
])
NB["N17.ipynb"] = nb("17. gyakorlat – Előrejelzés időrendi felosztással", "A notebook a CASE04 napi igényét előrejelzi három modellel, időrendi tanuló–teszt felosztással, és megmutatja az adatszivárgás hatását.", [
 ("code", '''D = pd.read_csv(betolt("case04_napi_igeny.csv")); t, hn, y = D.nap.values, D.het_napja.values, D.igeny.values.astype(float)
nyitva = hn != 6; tr, te = (t < 547) & nyitva, (t >= 547) & nyitva; print("tanuló:", tr.sum(), "nap · teszt:", te.sum(), "nap")
def X(idx): return np.column_stack([np.ones(len(idx)), t[idx] / 365] + [(hn[idx] == d).astype(float) for d in range(1, 6)])
itr, ite = np.where(tr)[0], np.where(te)[0]; beta, *_ = np.linalg.lstsq(X(itr), y[itr], rcond=None)
P = {"átlagmodell": np.full(len(ite), y[itr].mean()), "szezonális naiv": y[ite - 7], "regresszió": X(ite) @ beta}
iall = np.where(nyitva)[0]; bl, *_ = np.linalg.lstsq(X(iall), y[iall], rcond=None); P["regresszió, szivárgással (hibás)"] = X(ite) @ bl
H = pd.DataFrame({n: {"MAE": np.mean(np.abs(y[ite] - p)), "RMSE": np.sqrt(np.mean((y[ite] - p) ** 2))} for n, p in P.items()}).T; H.round(1)'''),
 ("code", '''plt.plot(t[ite][:70], y[ite][:70], label="tény"); plt.plot(t[ite][:70], P["regresszió"][:70], "--", label="regresszió"); plt.xlabel("nap"); plt.ylabel("igény"); plt.legend(); plt.tight_layout()
assert not set(itr) & set(ite), "a tesztadat nem vehet részt az illesztésben"; print("A tanuló- és a tesztadat diszjunkt.")'''),
 ("md", "## Ellenőrzés"),
 ("code", '''ref = referencia("case04_eredmenyek.json")["elorejelzes"]
all(egyezik(f"MAE – {n}", H.loc[n, "MAE"], ref[n]["MAE"]) for n in P)'''),
])
NB["N18.ipynb"] = nb("18. gyakorlat – Készletek, áramok és visszacsatolás", "A notebook a CASE04 hátralékának heti pályáját számolja egyszeri és tartós beavatkozással és késleltetett visszacsatolással, majd egy gyártási lánc belülről jövő hullámát szimulálja.", [
 ("code", '''def hatralek(hetek=20, be=500, kap=480, extra_het=(4,), extra=150, B0=300, tartos=None, kes=0):
    B = [B0]
    for h in range(hetek):
        k = kap + (extra if h in extra_het else 0)
        if tartos and h >= tartos[0] + kes: k += tartos[1]
        B.append(max(0.0, B[-1] + be - k))           # ügy = ügy + ügy/hét · 1 hét
    return np.array(B)
H1 = hatralek(); H2 = hatralek(extra_het=(), tartos=(4, 40), kes=2)
plt.plot(H1, label="egyszeri pluszhét"); plt.plot(H2, label="tartós +40, 2 hét késéssel"); plt.xlabel("hét"); plt.ylabel("nyitott ügyek"); plt.legend(); plt.tight_layout()
print("20. hét:", H1[20], H2[20], "· a tartós beavatkozás csúcsa:", H2.max(), "a", H2.argmax(), ". héten")'''),
 ("code", '''def visszacs(g, kes, hetek=40, cel=200):
    B = [300.0]
    for h in range(hetek): k = 480 + max(0, g * (B[max(0, len(B) - 1 - kes)] - cel)); B.append(max(0, B[-1] + 500 - k))
    return B
for g, kes in [(0.3, 0), (0.3, 3), (0.8, 3)]: plt.plot(visszacs(g, kes), label=f"erősség {g}, késés {kes}")
plt.xlabel("hét"); plt.legend(); plt.tight_layout()'''),
 ("md", "## Belülről jövő hullám: rendelés az úton lévő mennyiség figyelembevételével\n\nA vevői kereslet a 10. héten egyszer, 10%-kal megnő. A gyár a rendelést a raktárhiány alapján igazítja; a β paraméter azt adja meg, mennyire veszi számba a hathetes gyártásban már úton lévő mennyiséget."),
 ("code", '''def hullam(Ti=4, beta=0, L=6, Ts=4, fedez=2, D0=100, D1=110, het=10, hetek=150):
    Dv, I, pipe, P = D0, fedez * D0, [D0] * L, []
    for h in range(hetek + 1):
        D = D1 if h >= het else D0
        kesz = pipe.pop(0); I += kesz - D; Dv += (D - Dv) / Ts           # raktár (db) és simított kereslet (db/hét)
        O = max(0, Dv + (fedez * Dv - I) / Ti + beta * (L * Dv - sum(pipe)) / Ti); pipe.append(O); P.append(kesz)
    return np.array(P)
for Ti, b in [(4, 0), (4, 1), (2, 0)]: plt.plot(hullam(Ti, b), label=f"igazítási idő {Ti} hét, β = {b}")
plt.axhline(110, ls="--", color=PE["szurke"]); plt.ylim(0, 200); plt.xlabel("hét"); plt.ylabel("termelés (db/hét)"); plt.legend(); plt.tight_layout()
print("csúcs β = 0:", hullam().max().round(1), "· β = 1:", hullam(beta=1).max().round(1))'''),
 ("md", "## Ellenőrzés (550; csúcs 420 a 6. héten; a hullám csúcsa 129)"),
 ("code", '''ref = referencia("case04_eredmenyek.json")
all([egyezik("egyszeri, 20. hét", H1[20], ref["hatralek_egyszeri"][20]), egyezik("tartós, 20. hét", H2[20], ref["hatralek_tartos"][20]), egyezik("csúcs", H2.max(), 420), egyezik("hullám csúcsa (β = 0)", hullam().max(), 129, 2e-3)])'''),
])
NB["N19.ipynb"] = nb("19. gyakorlat – Markov-lánc: rendelkezésre állás, elnyelés, költség", "A notebook a CASE02 járművének háromállapotú Markov-láncával két karbantartási politikát hasonlít össze, majd egy ügyfélszolgálati iroda várakozási sorait számolja.", [
 ("code", '''P_h = np.array([[0.85, 0.12, 0.03], [0.60, 0.35, 0.05], [0, 0, 1.]]); P_k = np.array([[0.92, 0.07, 0.01], [0.60, 0.35, 0.05], [0, 0, 1.]])
assert np.allclose(P_h.sum(1), 1) and np.allclose(P_k.sum(1), 1), "minden sor összege 1"
p0 = np.array([1, 0, 0.]); print("két hónap után (halasztás):", (p0 @ np.linalg.matrix_power(P_h, 2)).round(4))
def politika(P, karb):
    p = p0.copy(); rend = kolt = 0
    for _ in range(12): kolt += p @ np.array([0.04 if karb else 0, 0.30, 0.50]); p = p @ P; rend += p[0]   # költség a hónap eleji állapot szerint
    N = np.linalg.inv(np.eye(2) - P[:2, :2]); return rend / 12, kolt, (N @ np.ones(2))[0]
pd.DataFrame({"halasztás": politika(P_h, False), "karbantartás": politika(P_k, True)}, index=["rendelkezésre állás", "12 havi költség (M Ft, hónap eleji állapot)", "várható idő a cseréig (hó)"]).round(3)'''),
 ("code", '''Pc = P_h.copy(); Pc[2] = [1, 0, 0]; vals, vecs = np.linalg.eig(Pc.T); pi = np.abs(vecs[:, np.argmin(abs(vals - 1))].real); pi /= pi.sum(); print("stacionárius eloszlás (cserével):", pi.round(3))
s = [p0]; [s.append(s[-1] @ P_h) for _ in range(36)]; plt.plot(np.array(s)); plt.legend(["működik", "javítás alatt", "cserére vár"]); plt.xlabel("hónap"); plt.tight_layout()'''),
 ("md", "## Várakozási sorok: két külön sor, közös sor, harmadik ablak\n\nÓránként átlagosan 16 ügyfél érkezik, egy ügyintézés átlagosan 6 percig tart (μ = 10 ügyfél/óra)."),
 ("code", '''from math import factorial
def mmc(lam, mu, c):
    """Az M/M/c sor átlagos átfutási ideje (perc) és a rendszerben lévők átlagos száma."""
    a, r = lam / mu, lam / (c * mu); assert r < 1, "a terheltség legyen 1 alatt"
    p0 = 1 / (sum(a**k / factorial(k) for k in range(c)) + a**c / (factorial(c) * (1 - r)))
    Lq = p0 * a**c * r / (factorial(c) * (1 - r) ** 2); W = Lq / lam + 1 / mu; return W * 60, lam * W
for nev, (lam, c) in {"két külön sor (ablakonként)": (8, 1), "közös sor, két ablak": (16, 2), "közös sor, három ablak": (16, 3), "18 ügyfél/óra, külön sorok": (9, 1), "18 ügyfél/óra, közös sor": (18, 2)}.items():
    W, Lr = mmc(lam, 10, c); print(f"{nev:28s} W = {hu(W, 1)} perc · L = λW = {hu(Lr, 2)}")'''),
 ("md", "## Ellenőrzés"),
 ("code", '''ref = referencia("case02_markov.json"); h, k = politika(P_h, False), politika(P_k, True)
all([egyezik("külön sorok (perc)", mmc(8, 10, 1)[0], 30), egyezik("közös sor (perc)", mmc(16, 10, 2)[0], 16.667), egyezik("három ablak (perc)", mmc(16, 10, 3)[0], 7.17, 2e-3), egyezik("2 hónap működik", (p0 @ np.linalg.matrix_power(P_h, 2))[0], 0.7945), egyezik("elnyelés (halasztás)", h[2], 30.2, 2e-3), egyezik("elnyelés (karbantartás)", k[2], 72.0, 2e-3), egyezik("költség (halasztás)", h[1], ref["halasztás"]["koltseg_12"]), egyezik("költség (karbantartás)", k[1], ref["karbantartás"]["koltseg_12"])])'''),
])
NB["N20.ipynb"] = nb("20. gyakorlat – Diffúzió, küszöbkaszkád és útfüggőség", "A notebook a Bass-modellt, a Granovetter-féle küszöbkaszkádot és a Pólya-urnát szimulálja; azonos beállítású futásokat hasonlít össze.", [
 ("code", '''p, q, m = 0.03, 0.38, 1000; N = 0; uj = []
for t in range(30): n = (p + q * N / m) * (m - N); N += n; uj.append(n)
print("a folytonos modell csúcsa: t* = ln(q/p)/(p+q) =", hu(np.log(q / p) / (p + q), 2)); plt.plot(range(1, 31), uj); plt.xlabel("időszak"); plt.ylabel("új elfogadók"); plt.tight_layout()'''),
 ("code", '''def kaszkad(k):
    n, elozo = 0, -1
    while n != elozo: elozo, n = n, int((np.array(k) <= n).sum())
    return n
k = list(range(100)); k2 = k.copy(); k2[1] = 2; print("küszöbök 0..99:", kaszkad(k), "fő · egy küszöb 1→2:", kaszkad(k2), "fő")'''),
 ("code", '''rng = np.random.default_rng(2026)
for f in range(5):
    a = b = 1; ut = []
    for i in range(500): a, b = (a + 1, b) if rng.random() < a / (a + b) else (a, b + 1); ut.append(a / (a + b))
    plt.plot(ut)
plt.xlabel("húzás"); plt.ylabel("piros arány"); plt.title("öt futás azonos szabállyal"); plt.tight_layout()'''),
 ("md", "## Ellenőrzés"),
 ("code", '''all([egyezik("Bass-csúcs", np.log(q / p) / (p + q), 6.2, 1e-2), egyezik("teljes kaszkád", kaszkad(k), 100), egyezik("megakadt kaszkád", kaszkad(k2), 1)])'''),
])
NB["N21.ipynb"] = nb("21. gyakorlat – Hálózati mutatók és Schelling-modell", "A notebook szomszédsági táblából építi fel a hálózatokat, kiszámítja a fokszámot, az úthosszt, a csoportosulást és a közöttiséget, majd Schelling-szimulációt futtat dokumentált frissítési sorrenddel.", [
 ("code", '''from collections import deque
def mutatok(n, E):
    A = [[] for _ in range(n)]
    for a, b in E: A[a].append(b); A[b].append(a)
    bc = np.zeros(n); L = []
    for s in range(n):   # Brandes-algoritmus
        d = [-1] * n; sig = [0] * n; P = [[] for _ in range(n)]; d[s] = 0; sig[s] = 1; Q = deque([s]); rend = []
        while Q:
            v = Q.popleft(); rend.append(v)
            for w in A[v]:
                if d[w] < 0: d[w] = d[v] + 1; Q.append(w)
                if d[w] == d[v] + 1: sig[w] += sig[v]; P[w].append(v)
        dl = [0.0] * n
        for w in reversed(rend):
            for v in P[w]: dl[v] += sig[v] / sig[w] * (1 + dl[w])
            if w != s: bc[w] += dl[w]
        L += [x for t, x in enumerate(d) if t > s]
    C = [0 if len(nb) < 2 else 2 * sum(b in A[a] for i, a in enumerate(nb) for b in nb[i + 1:]) / (len(nb) * (len(nb) - 1)) for nb in A]
    return [len(x) for x in A], bc / ((n - 1) * (n - 2)), np.mean(L), np.mean(C)
KIS = [(0, 1), (0, 2), (1, 2), (2, 3), (1, 3), (3, 4), (4, 5), (5, 6), (5, 7), (6, 7), (4, 6)]
fok, bc, _, _ = mutatok(8, KIS); print("fokszám:", fok); print("közöttiség:", bc.round(3))
gyuru = [(i, (i + j) % 20) for i in range(20) for j in (1, 2)]; *_, L0, C0 = mutatok(20, gyuru); *_, L1, C1 = mutatok(20, gyuru + [(0, 10), (5, 15)])
print(f"gyűrű: L = {hu(L0)}, C = {hu(C0)} · két távoli kapcsolattal: L = {hu(L1)}, C = {hu(C1)}")'''),
 ("code", '''def schelling(N=20, ures=0.1, kusz=1/3, seed=1, korok=60):
    """Egymás utáni (aszinkron) frissítés véletlen sorrendben, Moore-szomszédság, zárt rácsszél."""
    rng = np.random.default_rng(seed); g = rng.choice([0, 1, 2], size=(N, N), p=[ures, (1 - ures) / 2, (1 - ures) / 2])
    def arany(i, j):
        s = g[max(0, i - 1):i + 2, max(0, j - 1):j + 2]; o = (s > 0).sum() - 1; h = (s == g[i, j]).sum() - 1; return h / o if o else 1
    def atlag(): return np.mean([arany(i, j) for i in range(N) for j in range(N) if g[i, j]])
    a0 = atlag()
    for _ in range(korok):
        el = [(i, j) for i in range(N) for j in range(N) if g[i, j] and arany(i, j) < kusz]
        if not el: break
        for i, j in rng.permutation(el):
            if g[i, j] and arany(i, j) < kusz:
                u = np.argwhere(g == 0); x, y = u[rng.integers(len(u))]; g[x, y], g[i, j] = g[i, j], 0
    return a0, atlag(), g
a0, a1, g = schelling(); print(f"hasonló szomszédok aránya: {a0:.0%} → {a1:.0%}"); plt.imshow(g, cmap="Blues"); plt.axis("off"); plt.tight_layout()'''),
 ("md", "**Feladat.** Futtasd a Schelling-modellt öt különböző maggal és 0,25–0,5 közötti küszöbökkel! Hol fordul át a rendszer?\n\n## Ellenőrzés"),
 ("code", '''all([egyezik("közöttiség (4.)", bc[3], 0.571, 2e-3), egyezik("gyűrű L", L0, 2.895, 1e-3), egyezik("+2 él L", L1, 2.347, 1e-3)])'''),
])
NB["N22.ipynb"] = nb("22. gyakorlat – Nash-egyensúly és Blotto-játék", "A notebook a pályázati verseny egyensúlyait és a Blotto-játék kevert egyensúlyát számolja lineáris programozással.", [
 ("code", '''sys.path.insert(0, str(betolt("case03_jatek.py").parent))
A = np.array([[4, 10], [6, 2.]]); q = (A[1, 1] - A[0, 1]) / (A[0, 0] - A[0, 1] - A[1, 0] + A[1, 1]); print("közömbösségi pont q* =", q, "· várható kifizetés:", A[0, 0] * q + A[0, 1] * (1 - q))
from scipy.optimize import linprog
from itertools import product
def eloszt(n): return [c for c in product(range(n + 1), repeat=3) if sum(c) == n]
def blotto(m, n):
    S, T = eloszt(m), eloszt(n)
    M = np.array([[1 if sum(a > b for a, b in zip(s, t)) > sum(a < b for a, b in zip(s, t)) else 0.5 if sum(a > b for a, b in zip(s, t)) == sum(a < b for a, b in zip(s, t)) else 0 for t in T] for s in S])
    k = len(S); r = linprog(np.r_[np.zeros(k), -1], A_ub=np.c_[-M.T, np.ones(len(T))], b_ub=np.zeros(len(T)), A_eq=np.r_[np.ones(k), 0][None], b_eq=[1], bounds=[(0, None)] * k + [(None, None)])
    return -r.fun, {S[i]: round(x, 3) for i, x in enumerate(r.x[:k]) if x > 1e-6}
for m in [6, 7, 8, 9, 10]: print(m, "vs 10 – garantált várható eredmény:", round(blotto(m, 10)[0], 3))'''),
 ("md", "## Ellenőrzés"),
 ("code", '''ref = referencia("case03_jatek_eredmenyek.json")
all([egyezik("q*", q, ref["vegyes_p_nagy"]), egyezik("Blotto 8 vs 10", blotto(8, 10)[0], ref["blotto_10"]["8"]["ertek"]), egyezik("Blotto 9 vs 10", blotto(9, 10)[0], ref["blotto_10"]["9"]["ertek"])])'''),
])
NB["N23.ipynb"] = nb("23. gyakorlat – Közös víztározó: készletmérleg és ösztönzők", "A notebook a CASE06 ipari parki víztározóját szimulálja három szabállyal és egy csalóval, és minden futásban ellenőrzi, hogy a készletmérleg bezárul.", [
 ("code", '''sys.path.insert(0, str(betolt("case06_tartaly.py").parent)); import importlib, case06_tartaly as c6
for sz in ["szabad", "kvota", "merev"]:
    r = c6.futtat(sz); print(f"{sz:7s} haszon {r['haszon']:6.1f} · hiány {r['hiany']:5.1f} ezer m³ · túlfolyás {r['tulfolyas']:4.1f} · mérleghiba {r['merleg_hiba']}")
    plt.plot(r["keszlet"], label=sz)
plt.axvspan(8, 18, color="#FAF0D2"); plt.xlabel("hét"); plt.ylabel("készlet (ezer m³)"); plt.legend(); plt.tight_layout()'''),
 ("code", '''import json; R = json.loads(betolt("case06_tartaly_eredmenyek.json").read_text(encoding="utf-8")); print("egy csaló hatása:", R["osztonzo"])
# közjószág-játék: n = 5, e = 10, r = 2
n, e, r = 5, 10, 2; print("egy befizetett egység visszatérülése:", r / n, "· potyázó kifizetése:", e + r * (n - 1) * e / n)'''),
 ("md", "**Feladat.** Tervezz saját szabályt (például fokozatos díj vagy forgó kvóta), szimuláld, és mutass egy lehetséges kijátszását!\n\n## Ellenőrzés"),
 ("code", '''all([egyezik("kvóta haszna", c6.futtat("kvota")["haszon"], 840), egyezik("szabad haszna", c6.futtat("szabad")["haszon"], 650), egyezik("csaló haszna", R["osztonzo"]["csalo"], 185.2)] + [abs(c6.futtat(s)["merleg_hiba"]) < 1e-9 for s in ["szabad", "kvota", "merev"]])'''),
])
NB["N24.ipynb"] = nb("24. gyakorlat – Diverzitás-azonosság és replikátordinamika", "A notebook gépi pontossággal ellenőrzi a diverzitás-azonosságot, és replikátorpályákat szimulál környezetváltozással és utánpótlással.", [
 ("code", '''teny, b = 520.0, np.array([480, 545, 560.]); a = b.mean()
E, D, K = np.mean((b - teny) ** 2), np.mean((b - a) ** 2), (a - teny) ** 2
print(f"átlagos egyéni hiba {E:.2f} = diverzitás {D:.2f} + csoporthiba {K:.2f}; eltérés: {E - D - K:.1e}")'''),
 ("code", '''def palya(eps=0.0, valt=12, lepes=30):
    p = np.array([0.5, 0.3, 0.2, 0.0]); s = [p]
    for t in range(lepes):
        f = np.array([1.0, 1.3, 1.1, 0.9]) if t < valt else np.array([1.2, 0.9, 1.0, 1.5]); p = p * f / (p @ f)
        if eps: p = (1 - eps) * p + eps / 4
        s.append(p)
    return np.array(s)
fig, ax = plt.subplots(1, 2, figsize=(10, 3.6), sharey=True)
for a_, eps in zip(ax, [0, 0.02]): a_.plot(palya(eps)); a_.axvline(12, ls="--", color=PE["szurke"]); a_.set_title(f"utánpótlás {eps:.0%}"); a_.set_xlabel("negyedév")
ax[1].legend(["A gyors", "B fokozatos", "C pilot", "D új"]); plt.tight_layout()
p, f = np.array([0.5, 0.3, 0.2]), np.array([1.0, 1.3, 1.1]); fb = p @ f; p1 = p * f / fb; print("egy lépés:", p1.round(4), "· Δf̄ =", round(p1 @ f - fb, 5), "· Var/f̄ =", round(p @ (f - fb) ** 2 / fb, 5))'''),
 ("md", "## Ellenőrzés"),
 ("code", '''ref = referencia("case07_tanulas_eredmenyek.json")
all([abs(E - D - K) < 1e-9, egyezik("diverzitás", D, ref["diverzitas"]["diverzitas"]), egyezik("D aránya (2%)", palya(0.02)[-1][3], ref["replikator"]["D_vegen_eps002"]), egyezik("D aránya (0%)", palya(0)[-1][3], 0)])'''),
])
NB["N26.ipynb"] = nb("26. gyakorlat – MI-válasz ellenőrzése tesztelt számítással", "A notebook a CASE02 számításait futtatja, és összeveti egy MI-válasz számszerű állításaival. A külső MI-hívás opcionális és alaphelyzetben kikapcsolt: a mintaválasz előre rögzített.", [
 ("code", '''sys.path.insert(0, str(betolt("case02_mcda.py").parent)); import case02_mcda as c2
ok = c2.szures(c2.X); V = c2.ertek(c2.X[ok]) @ c2.W; AF = [a for a, o in zip(c2.ALT, ok) if o]; tesztelt = dict(zip(AF, V)); print("tesztelt számítás:", {k: round(v, 3) for k, v in tesztelt.items()})'''),
 ("code", '''KULSO_MI = False   # True esetén itt hívható meg egy külső modell; alapból az előre rögzített válasz fut
mi_valasz = {"elso": "E", "pontok": {"D": 73.4, "A": 71.8}, "allitas": "a D első helye biztos"}
naplo = []
if mi_valasz["elso"] not in AF: naplo.append(("elutasított", f"{mi_valasz['elso']} nem teljesíti a kötelező 250 km-es hatótávot"))
for k, v in mi_valasz["pontok"].items(): naplo.append(("igazolt" if abs(v - tesztelt[k]) < 0.06 else "elutasított", f"{k}: MI {v} vs. tesztelt {tesztelt[k]:.3f}"))
ref = referencia("case02_eredmenyek.json"); naplo.append(("elutasított", f"biztos-e D első helye? rangelfogadottság ±30%: {ref['rangelfogadottsag_pm30']['D'][0]:.1%}"))
pd.DataFrame(naplo, columns=["státusz", "indoklás"])'''),
 ("md", "## Ellenőrzés"),
 ("code", '''all([egyezik("D (tesztelt)", tesztelt["D"], 73.375), egyezik("A (tesztelt)", tesztelt["A"], 71.75), "E" not in AF])'''),
])
NB["N27.ipynb"] = nb("27. gyakorlat – A CASE02 teljes elemzése egy futtatással", "A notebook a tankönyv összes CASE02-számítását reprodukálja (előszűrés, additív modell, TOPSIS, PROMETHEE, ELECTRE, profilok, rangelfogadottság, Monte Carlo, forgatókönyvek, Markov), és ellenőrzi a referenciaértékeket. Ez a saját projekt reprodukálható csomagjának mintája.", [
 ("code", '''for f in ["case02_mcda.py", "case02_mc.py", "case02_forgatokonyv.py", "case02_markov.py"]: sys.path.insert(0, str(betolt(f).parent))
import case02_mcda as c2, case02_mc as mc, case02_forgatokonyv as fk, case02_markov as mk
E = c2.fo(); print("additív:", {k: round(v, 3) for k, v in E["additiv"].items()}); print("TOPSIS:", {k: round(v, 4) for k, v in E["topsis"].items()})
print("PROMETHEE nettó:", {k: round(v["netto"], 4) for k, v in E["promethee"].items()}); print("profilok:", {k: v["rangsor"] for k, v in E["profilok"].items()}, "· Borda:", E["borda"])
S, AF = E["electre1"]["S"], E["electre1"]["alt"]
print("ELECTRE I, túlszárnyalás:", ", ".join(f"{a} S {b}" for i, a in enumerate(AF) for j, b in enumerate(AF) if S[i][j]), "· nem túlszárnyalt:", [b for j, b in enumerate(AF) if not any(s[j] for s in S)])
print("rangelfogadottság ±30% (D első):", round(E["rangelfogadottsag_pm30"]["D"][0], 3)); M = mc.osszegez(mc.tco(*mc.mintak(20000))); print("MC: P(D<A) =", round(M["P(D<A)"], 4))'''),
 ("code", '''FK, MK = fk.fo(), mk.fo()
print("forgatókönyvek, legjobb jelölt:", FK["nyertes"]); print("maximin:", FK["maximin"], "· minimax megbánás:", FK["minimax_megbanas"], FK["max_megbanas"])
POL = dict(zip(["halasztott karbantartás", "megelőző karbantartás"], MK.values()))
for nev, p in POL.items(): print(f"Markov, {nev}: rendelkezésre állás {p['rendelkezesre_allas_12']:.1%}, várható idő a cseréig {p['varhato_ido_elnyelesig']:.1f} hónap, 12 havi költség {p['koltseg_12']:.2f} M Ft")'''),
 ("md", "## Ellenőrzés: minden referenciaérték"),
 ("code", '''ref = referencia("case02_eredmenyek.json"); refmc = referencia("case02_mc_eredmenyek.json")
eredm = [egyezik(f"additív {a}", E["additiv"][a], ref["additiv"][a]) for a in E["additiv"]] + [egyezik(f"TOPSIS {a}", E["topsis"][a], ref["topsis"][a]) for a in E["topsis"]]
eredm += [egyezik("költségsúly-küszöb", E["kuszob_koltsegsuly_A_D"], 0.44086), egyezik("P(D<A)", M["P(D<A)"], refmc["fuggo"]["P(D<A)"])]
eredm += [egyezik(f"PROMETHEE nettó {a}", E["promethee"][a]["netto"], ref["promethee"][a]["netto"]) for a in AF] + [egyezik(f"rangelfogadottság ±30%, {a} első", E["rangelfogadottsag_pm30"][a][0], ref["rangelfogadottsag_pm30"][a][0]) for a in AF]
reffk, refmk = referencia("case02_forgatokonyv.json"), referencia("case02_markov.json")
eredm += [egyezik(f"legnagyobb megbánás {a}", FK["max_megbanas"][a], reffk["max_megbanas"][a]) for a in AF]
for (nev, p), r in zip(POL.items(), refmk.values()): eredm += [egyezik(f"Markov, {nev}: rendelkezésre állás", p["rendelkezesre_allas_12"], r["rendelkezesre_allas_12"]), egyezik(f"Markov, {nev}: költség", p["koltseg_12"], r["koltseg_12"])]
azonos = {"ELECTRE I-reláció": S == ref["electre1"]["S"], "profilok rangsora": [p["rangsor"] for p in E["profilok"].values()] == [p["rangsor"] for p in ref["profilok"].values()],
          "maximin": FK["maximin"] == reffk["maximin"], "minimax megbánás": FK["minimax_megbanas"] == reffk["minimax_megbanas"]}
for nev, ok in azonos.items(): eredm.append(ok); print(f"{'megfelel' if ok else 'ELTÉR':10s} {nev}")
print("Minden ellenőrzés megfelel:", all(eredm))'''),
])

# --- A tankönyv Python-demói: a fejezetek pydemo-dobozaiból, változtatás nélkül (egyetlen forrás) ---
sys.path.insert(0, str(HERE.parents[1] / "_shared" / "scripts"))
from demok import fejezet_demok
import re as _re

def _fejezetcim(n):
    f = sorted((HERE.parents[1] / "kezikonyv/fejezetek").glob(f"{n:02d}-*.qmd"))[0]
    return _re.match(r"# (.+?) \{", f.read_text(encoding="utf-8").splitlines()[0]).group(1)

def demo_cellak(n):
    d = fejezet_demok(n)
    if not d: return []
    c = [("md", f"## A tankönyv Python-demói ({n}. fejezet)\n\nAz alábbi cellák a tankönyv {n}. fejezetének Python-demói, "
                "változtatás nélkül. A paraméterek átírásával saját kísérletet futtathatsz; a kód magyarázatát a tankönyv "
                "B. függeléke (rövid Python-útmutató) adja.")]
    for cim, kod in d: c += [("md", f"### {cim}"), ("code", kod)]
    return c

for _nev in list(NB):
    if not _nev[3:4].isalpha(): NB[_nev] = NB[_nev] + demo_cellak(int(_nev[1:3]))
for _n in range(1, 28):
    _nev = f"N{_n:02d}.ipynb"
    if _nev not in NB and fejezet_demok(_n):
        NB[_nev] = nb(f"{_n}. gyakorlat – {_fejezetcim(_n)}", f"A notebook a tankönyv {_n}. fejezetének Python-demóit futtatja; a cellák a könyv kódjával azonosak.", []) + demo_cellak(_n)
NB = dict(sorted(NB.items()))

def keszit(nev, cellak, futtat=True):
    nb_ = nbf.v4.new_notebook()
    nb_.metadata = {"kernelspec": {"name": "python3", "display_name": "Python 3", "language": "python"}, "language_info": {"name": "python"}, "colab": {"provenance": []}}
    nb_.cells = [nbf.v4.new_markdown_cell(fejlec(nev))] + [nbf.v4.new_markdown_cell(s) if t == "md" else nbf.v4.new_code_cell(s) for t, s in cellak]
    if futtat: NotebookClient(nb_, timeout=900, kernel_name="python3", resources={"metadata": {"path": str(HERE)}}).execute()
    nbf.write(nb_, HERE / nev); print("notebook:", nev)

if __name__ == "__main__":
    csak = sys.argv[1:]
    for nev, cellak in NB.items():
        if not csak or any(c in nev for c in csak): keszit(nev, cellak)
