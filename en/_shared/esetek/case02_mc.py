#!/usr/bin/env python3
"""CASE02 – Monte Carlo model of the five-year total cost of ownership (F16, H16, E16, N16).

Uncertain inputs: the annual mileage (triangular distribution), the fuel and electricity prices
(lognormal, correlated through a common energy price factor) and a rare, large repair item (Bernoulli).
The fixed part (purchase, maintenance, insurance, minus residual value) is chosen so that the
expected cost equals the deterministic C1 reference value (HUF 10, 12, 14, 11 million); this is an
initial assumption of the model, not a later adjustment towards a desired ranking. For testing across
formats, a fixed sample table of 1,000 rows is also produced (case02_mintatabla.csv).
Run: python3 case02_mc.py"""
import csv
import json
from pathlib import Path

import numpy as np

ALT = ["A", "B", "C", "D"]
C1 = {"A": 10.0, "B": 12.0, "C": 14.0, "D": 11.0}
FOGY = {  # litres / km and kWh / km
    "A": (0.050, 0.00), "B": (0.025, 0.09), "C": (0.0, 0.18), "D": (0.0, 0.19)}
JAVITAS = {"A": (0.15, 1.5), "B": (0.10, 1.2), "C": (0.05, 0.5), "D": (0.08, 3.0)}  # (chance over 5 years, cost in HUF million)
KM_TRI = (20000, 25000, 32000)
UZ_AR, UZ_SZ = 600.0, 0.15    # HUF/l, relative standard deviation (lognormal)
VI_AR, VI_SZ = 80.0, 0.25     # HUF/kWh
RHO = 0.6                     # weight of the common energy price factor
EVEK = 5
KERET = 13.0                  # HUF million, tolerance limit of the five-year cost (illustrative)


def ln_param(atlag, rel_sz):
    s = np.sqrt(np.log(1 + rel_sz ** 2)); return np.log(atlag) - s ** 2 / 2, s


def varhato_km():
    a, m, b = KM_TRI; return EVEK * (a + m + b) / 3


def fix_resz(k):
    l, e = FOGY[k]; q, c = JAVITAS[k]
    return C1[k] - varhato_km() * (l * UZ_AR + e * VI_AR) / 1e6 - q * c


def mintak(n, seed=20261122, rho=RHO):
    rng = np.random.default_rng(seed)
    km = EVEK * rng.triangular(*KM_TRI, size=n)
    z = rng.standard_normal(n)
    mu_u, s_u = ln_param(UZ_AR, UZ_SZ); mu_v, s_v = ln_param(VI_AR, VI_SZ)
    pu = np.exp(mu_u + s_u * (rho * z + np.sqrt(1 - rho ** 2) * rng.standard_normal(n)))
    pv = np.exp(mu_v + s_v * (rho * z + np.sqrt(1 - rho ** 2) * rng.standard_normal(n)))
    u = {k: rng.random(n) for k in ALT}
    return km, pu, pv, u


def tco(km, pu, pv, u):
    out = {}
    for k in ALT:
        l, e = FOGY[k]; q, c = JAVITAS[k]
        out[k] = fix_resz(k) + km * (l * pu + e * pv) / 1e6 + np.where(u[k] < q, c, 0.0)
    return out


def osszegez(T):
    n = len(next(iter(T.values())))
    E = {}
    for k, v in T.items():
        E[k] = {"atlag": float(v.mean()), "szoras": float(v.std(ddof=1)), "se": float(v.std(ddof=1) / np.sqrt(n)),
                "p05": float(np.quantile(v, 0.05)), "p50": float(np.quantile(v, 0.5)), "p95": float(np.quantile(v, 0.95)),
                "p_keret_folott": float(np.mean(v > KERET))}
    E["P(D<A)"] = float(np.mean(T["D"] < T["A"]))
    E["P(D legolcsobb)"] = float(np.mean(np.argmin(np.vstack([T[k] for k in ALT]), axis=0) == 3))
    return E


def fo():
    R = {"fix": {k: fix_resz(k) for k in ALT}, "varhato_km": varhato_km()}
    T = tco(*mintak(20000)); R["fuggo"] = osszegez(T)
    T0 = tco(*mintak(20000, rho=0.0)); R["fuggetlen"] = osszegez(T0)
    # convergence: mean and standard error of the A–D difference as a function of the sample size
    conv = []
    for n in [100, 300, 1000, 3000, 10000, 20000]:
        T = tco(*mintak(n)); d = T["D"] - T["A"]
        conv.append((n, float(d.mean()), float(d.std(ddof=1) / np.sqrt(n))))
    R["konvergencia"] = conv
    return R


def mintatabla(fajl, n=1000, seed=7):
    km, pu, pv, u = mintak(n, seed=seed)
    with open(fajl, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f); w.writerow(["minta", "km5ev", "uzemanyag_ft_l", "villany_ft_kwh", "uA", "uB", "uC", "uD"])
        for i in range(n):
            w.writerow([i + 1, round(km[i], 1), round(pu[i], 3), round(pv[i], 3)] + [round(u[k][i], 6) for k in ALT])


def tabla_tco(fajl):
    """TCO calculated on the fixed sample table (the basis of the reference test across formats)."""
    import pandas as pd
    d = pd.read_csv(fajl)
    T = {k: fix_resz(k) + d.km5ev * (FOGY[k][0] * d.uzemanyag_ft_l + FOGY[k][1] * d.villany_ft_kwh) / 1e6
         + np.where(d["u" + k] < JAVITAS[k][0], JAVITAS[k][1], 0.0) for k in ALT}
    return {k: np.asarray(v) for k, v in T.items()}


if __name__ == "__main__":
    R = fo()
    print("fixed parts:", {k: round(v, 4) for k, v in R["fix"].items()}, "expected km:", round(R["varhato_km"]))
    for nev in ["fuggo", "fuggetlen"]:
        print(nev)
        for k in ALT:
            e = R[nev][k]; print(f"  {k}: mean {e['atlag']:.3f} ± {e['se']:.3f}, SD {e['szoras']:.3f}, P5 {e['p05']:.2f}, P50 {e['p50']:.2f}, P95 {e['p95']:.2f}, P(>{KERET}) {e['p_keret_folott']:.3f}")
        print("  P(D<A)", round(R[nev]["P(D<A)"], 3), "P(D cheapest)", round(R[nev]["P(D legolcsobb)"], 3))
    print("convergence:", R["konvergencia"])
    p = Path(__file__).with_name("case02_mintatabla.csv"); mintatabla(p)
    T = tabla_tco(p); R["mintatabla"] = osszegez(T)
    print("sample table:", {k: round(R['mintatabla'][k]['atlag'], 6) for k in ALT}, "P(D<A)", R["mintatabla"]["P(D<A)"])
    Path(__file__).with_name("case02_mc_eredmenyek.json").write_text(json.dumps(R, ensure_ascii=False, indent=1), encoding="utf-8")
