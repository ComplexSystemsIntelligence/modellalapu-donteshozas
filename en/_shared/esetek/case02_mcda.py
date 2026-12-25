#!/usr/bin/env python3
"""CASE02 – choosing a mobility solution for an organisation: the multi-criteria reference calculation.

This is the common basis for checking Chapters F07–F12 of the book, apps H07–H12, workbooks E07–E12 and
notebooks N08–N12. Every number in the text comes from here.
Run:  python3 case02_mcda.py   (prints the results and writes the file case02_eredmenyek.json)
"""
import json
from itertools import permutations
from pathlib import Path

import numpy as np

ALT = ["A", "B", "C", "D", "E"]
KRIT = ["C1", "C2", "C3", "C4", "C5", "C6"]
NEV = ["five-year total cost of ownership", "life-cycle emissions", "range",
       "annual downtime", "accessible service points", "comfort score"]
EGYSEG = ["HUF million", "g CO2e/km", "km", "days/year", "count", "points"]
IRANY = ["min", "min", "max", "min", "max", "max"]
L = np.array([8, 0, 200, 0, 0, 0], dtype=float)
U = np.array([18, 200, 600, 20, 10, 100], dtype=float)
W = np.array([0.35, 0.15, 0.15, 0.15, 0.10, 0.10])
X = np.array([
    [10, 150, 600, 6, 8, 65],
    [12, 90, 550, 5, 8, 75],
    [14, 30, 400, 4, 7, 85],
    [11, 70, 450, 3, 9, 80],
    [9, 10, 180, 4, 7, 70],
], dtype=float)
MIN_HATOTAV = 250.0
PROM_QP = [(0.5, 2), (10, 50), (20, 100), (1, 4), (1, 3), (5, 20)]
PROFILOK = {  # stakeholder weight profiles (F12)
    "finance":          [0.50, 0.10, 0.10, 0.15, 0.10, 0.05],
    "users":            [0.20, 0.05, 0.25, 0.20, 0.10, 0.20],
    "sustainability":   [0.20, 0.40, 0.10, 0.10, 0.10, 0.10],
}


def szures(X):
    return X[:, 2] >= MIN_HATOTAV


def ertek(X):
    V = np.empty_like(X)
    for j in range(X.shape[1]):
        if IRANY[j] == "max":
            V[:, j] = 100 * (X[:, j] - L[j]) / (U[j] - L[j])
        else:
            V[:, j] = 100 * (U[j] - X[:, j]) / (U[j] - L[j])
    return V


def ujrasulyoz(w, j, t):
    """Sets the j-th weight to t and normalises the others, in their original proportions, so that the sum is 1."""
    w = np.asarray(w, float)
    m = np.ones(len(w), bool); m[j] = False
    u = w.copy(); u[j] = t; u[m] = w[m] / w[m].sum() * (1 - t)
    return u


def topsis(X, w):
    R = X / np.sqrt((X ** 2).sum(axis=0))
    Z = R * w
    plus = np.array([Z[:, j].max() if IRANY[j] == "max" else Z[:, j].min() for j in range(Z.shape[1])])
    minus = np.array([Z[:, j].min() if IRANY[j] == "max" else Z[:, j].max() for j in range(Z.shape[1])])
    dp = np.sqrt(((Z - plus) ** 2).sum(axis=1)); dm = np.sqrt(((Z - minus) ** 2).sum(axis=1))
    return dm / (dp + dm), dp, dm, plus, minus


def promethee(X, w, qp):
    n = X.shape[0]
    pi = np.zeros((n, n))
    for a in range(n):
        for b in range(n):
            if a == b: continue
            s = 0
            for j in range(X.shape[1]):
                d = X[a, j] - X[b, j]
                if IRANY[j] == "min": d = -d
                q, p = qp[j]
                P = 0 if d <= q else (1 if d >= p else (d - q) / (p - q))
                s += w[j] * P
            pi[a, b] = s
    fp = pi.sum(axis=1) / (n - 1); fm = pi.sum(axis=0) / (n - 1)
    return fp, fm, fp - fm, pi


def electre1(X, w, c_kuszob=0.65, d_kuszob=0.40):
    """ELECTRE I (Roy's method, with performance normalised to a 0–1 scale for the discordance)."""
    V = ertek(X) / 100.0
    n = X.shape[0]
    C = np.zeros((n, n)); D = np.zeros((n, n)); S = np.zeros((n, n), bool)
    for a in range(n):
        for b in range(n):
            if a == b: continue
            C[a, b] = sum(w[j] for j in range(X.shape[1]) if V[a, j] >= V[b, j])
            D[a, b] = max(0.0, max(V[b, j] - V[a, j] for j in range(X.shape[1])))
            S[a, b] = C[a, b] >= c_kuszob and D[a, b] <= d_kuszob
    return C, D, S


def ahp(A):
    vals, vecs = np.linalg.eig(A)
    k = np.argmax(vals.real)
    v = np.abs(vecs[:, k].real); v = v / v.sum()
    n = A.shape[0]
    lam = vals[k].real
    RI = {1: 0, 2: 0, 3: 0.58, 4: 0.90, 5: 1.12, 6: 1.24, 7: 1.32, 8: 1.41, 9: 1.45}
    CI = (lam - n) / (n - 1) if n > 2 else 0.0
    CR = CI / RI[n] if n > 2 else None
    return v, lam, CI, CR


def geomatlag(A):
    g = np.prod(A, axis=1) ** (1 / A.shape[0]); return g / g.sum()


def fo():
    ok = szures(X)
    Xf, af = X[ok], [a for a, o in zip(ALT, ok) if o]
    V = ertek(Xf)
    Vt = V @ W
    E = {"szures": dict(zip(ALT, [bool(o) for o in ok])), "ertekek": {a: list(map(float, v)) for a, v in zip(af, V)},
         "additiv": dict(zip(af, map(float, Vt)))}
    # threshold: equality of A and D as a function of the cost weight (linear in t)
    def diff(t):
        w = ujrasulyoz(W, 0, t); v = V @ w; return v[af.index("A")] - v[af.index("D")]
    lo, hi = 0.0, 0.99
    for _ in range(200):
        m = (lo + hi) / 2
        if diff(lo) * diff(m) <= 0: hi = m
        else: lo = m
    E["kuszob_koltsegsuly_A_D"] = (lo + hi) / 2
    # ranking as a function of the cost weight
    sav = []
    for t in np.round(np.arange(0, 0.951, 0.01), 2):
        v = V @ ujrasulyoz(W, 0, t); sav.append((float(t), "".join(np.array(af)[np.argsort(-v)])))
    E["rangsor_koltsegsuly"] = sav
    # other criterion weight thresholds: the first change of ranking for every criterion
    kuszob = {}
    for j in range(6):
        alap = "".join(np.array(af)[np.argsort(-(V @ W))])
        valt = []
        for t in np.arange(0, 0.9501, 0.0005):
            r = "".join(np.array(af)[np.argsort(-(V @ ujrasulyoz(W, j, t)))])
            valt.append((round(float(t), 4), r))
        # a rácson talált váltást intervallumfelezéssel pontosítjuk
        kuszob[KRIT[j]] = []
        for (t1, r), (t0, r0) in zip(valt[1:], valt[:-1]):
            if r != r0:
                for _ in range(40):
                    tk = (t0 + t1) / 2
                    if "".join(np.array(af)[np.argsort(-(V @ ujrasulyoz(W, j, tk)))]) == r0: t0 = tk
                    else: t1 = tk
                kuszob[KRIT[j]].append((round(float(t1), 4), r))
    E["rangvaltasok"] = kuszob
    # dominance within the prescreened set
    dom = []
    for i, a in enumerate(af):
        for k, b in enumerate(af):
            if i != k and np.all(V[i] >= V[k]) and np.any(V[i] > V[k]): dom.append(f"{a}>{b}")
    E["dominancia"] = dom
    c, dp, dm, plus, minus = topsis(Xf, W)
    E["topsis"] = dict(zip(af, map(float, c))); E["topsis_dplus"] = dict(zip(af, map(float, dp))); E["topsis_dminus"] = dict(zip(af, map(float, dm)))
    fp, fm, net, pi = promethee(Xf, W, PROM_QP)
    E["promethee"] = {a: {"plusz": float(p), "minusz": float(m), "netto": float(n)} for a, p, m, n in zip(af, fp, fm, net)}
    E["promethee_pi"] = pi.round(6).tolist()
    C, D, S = electre1(Xf, W)
    E["electre1"] = {"C": C.round(4).tolist(), "D": D.round(4).tolist(), "S": S.tolist(), "alt": af}
    # stakeholder profiles
    E["profilok"] = {}
    for nev, w in PROFILOK.items():
        w = np.array(w); v = V @ w
        E["profilok"][nev] = {"V": dict(zip(af, map(float, v))), "rangsor": "".join(np.array(af)[np.argsort(-v)])}
    # Borda and Condorcet from the rankings of the three profiles
    rang = [E["profilok"][p]["rangsor"] for p in PROFILOK]
    borda = {a: sum(len(af) - 1 - r.index(a) for r in rang) for a in af}
    E["borda"] = borda
    cond = {}
    for a in af:
        for b in af:
            if a < b:
                na = sum(r.index(a) < r.index(b) for r in rang); cond[f"{a}-{b}"] = f"{na}:{len(rang)-na}"
    E["condorcet_parok"] = cond
    # Monte Carlo rank acceptability: uniform weights on the simplex (Dirichlet(1,...,1)), fixed seed
    rng = np.random.default_rng(20261122)
    Wm = rng.dirichlet(np.ones(6), size=20000)
    R = np.argsort(-(Wm @ V.T), axis=1)
    elfog = {a: [float(np.mean(R[:, r] == i)) for r in range(len(af))] for i, a in enumerate(af)}
    E["rangelfogadottsag_egyenletes"] = elfog
    # ±30% perturbation of the weights around the base values
    Wp = W * rng.uniform(0.7, 1.3, size=(20000, 6)); Wp /= Wp.sum(axis=1, keepdims=True)
    R2 = np.argsort(-(Wp @ V.T), axis=1)
    E["rangelfogadottsag_pm30"] = {a: [float(np.mean(R2[:, r] == i)) for r in range(len(af))] for i, a in enumerate(af)}
    # AHP reference
    A = np.array([[1, 2, 4], [1 / 2, 1, 2], [1 / 4, 1 / 2, 1]])
    v, lam, CI, CR = ahp(A)
    E["ahp_konzisztens"] = {"w": v.tolist(), "lambda": lam, "CI": CI, "CR": CR}
    # AHP: weights of the three objective groups in CASE02 (economy, environment, usability)
    A2 = np.array([[1, 3, 1], [1 / 3, 1, 1 / 3], [1, 3, 1]], float)
    v2, lam2, CI2, CR2 = ahp(A2)
    E["ahp_celcsoport"] = {"w": v2.tolist(), "lambda": lam2, "CI": CI2, "CR": CR2}
    A3 = np.array([[1, 3, 1 / 2], [1 / 3, 1, 3], [2, 1 / 3, 1]], float)  # deliberately contradictory
    v3, lam3, CI3, CR3 = ahp(A3)
    E["ahp_ellentmondo"] = {"w": v3.tolist(), "lambda": lam3, "CI": CI3, "CR": CR3, "geom": geomatlag(A3).tolist()}
    return E


if __name__ == "__main__":
    E = fo()
    np.set_printoptions(suppress=True)
    print("screening:", E["szures"])
    for a, v in E["ertekek"].items(): print(a, v, "V =", E["additiv"][a])
    print("threshold (cost weight at A=D):", repr(E["kuszob_koltsegsuly_A_D"]))
    prev = None
    for t, r in E["rangsor_koltsegsuly"]:
        if r != prev: print(f"  t={t:.2f}: {r}"); prev = r
    print("rank changes:", {k: v[:3] for k, v in E["rangvaltasok"].items()})
    print("dominance:", E["dominancia"])
    print("TOPSIS:", E["topsis"]); print("d+", E["topsis_dplus"]); print("d-", E["topsis_dminus"])
    print("PROMETHEE:", E["promethee"])
    print("ELECTRE I S:", E["electre1"]["S"]); print("C:", E["electre1"]["C"]); print("D:", E["electre1"]["D"])
    print("profiles:", E["profilok"]); print("Borda:", E["borda"]); print("Condorcet:", E["condorcet_parok"])
    print("rank acceptability (uniform):", {a: [round(x, 3) for x in v] for a, v in E["rangelfogadottsag_egyenletes"].items()})
    print("rank acceptability (±30%):", {a: [round(x, 3) for x in v] for a, v in E["rangelfogadottsag_pm30"].items()})
    print("AHP:", E["ahp_konzisztens"]); print("AHP objective groups:", E["ahp_celcsoport"]); print("AHP contradictory:", E["ahp_ellentmondo"])
    Path(__file__).with_name("case02_eredmenyek.json").write_text(json.dumps(E, ensure_ascii=False, indent=1), encoding="utf-8")
