#!/usr/bin/env python3
"""CASE04 – capacity of a customer or student service (F18, F19, F25; H18, H19, H25; N18, N19, N25).

1. Synthetic daily demand data for two years (weekly seasonality, slight trend, noise) and a time-ordered split:
   the first 18 months are the training data, the last 6 months the test. Models: mean model, seasonal naive,
   linear regression with the days of the week and a trend. Error measures: MAE and RMSE on the test set.
2. Causal trap: managers assign more staff to the days they expect to be busy; the raw association
   between staffing and waiting time is positive, and negative once adjusted for demand.
3. Backlog model (F19): B(t+1) = B(t) + arrivals − completions, with delayed capacity expansion.
4. Combined forecast (F25): the errors of three estimators and the diversity prediction theorem.
Run: python3 case04_szolgaltatas.py"""
import json
from pathlib import Path

import numpy as np

RNG_SEED = 20261122
HETNAP = np.array([1.25, 1.10, 1.05, 1.00, 0.85, 0.35, 0.0])  # Monday ... Sunday (closed on Sunday)


def igenyadat(napok=730, seed=RNG_SEED):
    rng = np.random.default_rng(seed)
    t = np.arange(napok)
    hn = t % 7
    alap = 400 * (1 + 0.10 * t / 365)               # growth of about 10% a year
    mu = alap * HETNAP[hn]
    y = np.where(hn == 6, 0, np.round(mu + rng.normal(0, 25, napok) * (hn != 6))).astype(float)
    return t, hn, y


def elorejelzes():
    t, hn, y = igenyadat()
    nyitva = hn != 6
    vag = 547                                         # after 18 months
    tr, te = (t < vag) & nyitva, (t >= vag) & nyitva
    E = {}
    # 1. mean model: the mean of the training data
    p1 = np.full(te.sum(), y[tr].mean())
    # 2. seasonal naive: the value one week earlier
    p2 = y[np.where(te)[0] - 7]
    # 3. linear regression: days of the week (dummies) + trend, fitted on the training data only
    def tervez(idx):
        X = np.column_stack([np.ones(len(idx)), t[idx] / 365.0] + [(hn[idx] == d).astype(float) for d in range(1, 6)])
        return X
    itr, ite = np.where(tr)[0], np.where(te)[0]
    beta, *_ = np.linalg.lstsq(tervez(itr), y[itr], rcond=None)
    p3 = tervez(ite) @ beta
    for nev, p in [("átlagmodell", p1), ("szezonális naiv", p2), ("regresszió", p3)]:
        e = y[te] - p
        E[nev] = {"MAE": float(np.mean(np.abs(e))), "RMSE": float(np.sqrt(np.mean(e ** 2)))}
    # version with data leakage: regression fitted on all the data (incorrect practice)
    iall = np.where(nyitva)[0]
    beta_l, *_ = np.linalg.lstsq(tervez(iall), y[iall], rcond=None)
    e = y[te] - tervez(ite) @ beta_l
    E["regresszió, szivárgással (hibás)"] = {"MAE": float(np.mean(np.abs(e))), "RMSE": float(np.sqrt(np.mean(e ** 2)))}
    E["beta"] = beta.round(3).tolist()
    E["tanulo_napok"], E["teszt_napok"] = int(tr.sum()), int(te.sum())
    return E, (t, hn, y)


def oksagi(n=300, seed=7):
    rng = np.random.default_rng(seed)
    kereslet = rng.normal(400, 80, n)                     # common cause
    letszam = np.round(6 + (kereslet - 400) / 40 + rng.normal(0, 0.7, n))   # managers respond to the expected demand
    varakozas = 2 + 0.05 * (kereslet - 400) - 1.5 * (letszam - 6) + rng.normal(0, 1.5, n)  # minutes
    nyers = np.polyfit(letszam, varakozas, 1)[0]
    X = np.column_stack([np.ones(n), letszam, kereslet])
    b, *_ = np.linalg.lstsq(X, varakozas, rcond=None)
    return {"nyers_meredekseg": float(nyers), "kiigazitott_letszam": float(b[1]), "valodi_hatas": -1.5,
            "korrelacio": float(np.corrcoef(letszam, varakozas)[0, 1])}


def hatralek(hetek=20, beerkezes=500, kapacitas=480, extra_het=(4,), extra=150, B0=300, tartos=None, kesleltetes=0):
    """Weekly backlog path. extra_het: the weeks with one-off extra capacity; tartos: (starting week, extra capacity),
    which takes effect `kesleltetes` weeks later."""
    B = [B0]
    for h in range(hetek):
        k = kapacitas + (extra if h in extra_het else 0)
        if tartos and h >= tartos[0] + kesleltetes: k += tartos[1]
        B.append(max(0.0, B[-1] + beerkezes - k))
    return B


def kozos_elorejelzes():
    teny = 520.0
    becslesek = np.array([480.0, 545.0, 560.0])
    atlag = becslesek.mean()
    egyeni = ((becslesek - teny) ** 2).mean()
    kozos = (atlag - teny) ** 2
    diverzitas = ((becslesek - atlag) ** 2).mean()
    return {"teny": teny, "becslesek": becslesek.tolist(), "atlag": atlag, "atlagos_egyeni_negyzetes_hiba": egyeni,
            "kozos_negyzetes_hiba": kozos, "diverzitas": diverzitas, "ellenorzes": egyeni - diverzitas - kozos}


if __name__ == "__main__":
    E, (t, hn, y) = elorejelzes()
    print("forecast:", json.dumps({k: v for k, v in E.items()}, ensure_ascii=False))
    O = oksagi(); print("causal:", O)
    H1 = hatralek(); H2 = hatralek(extra_het=(), tartos=(4, 40), kesleltetes=2)
    print("backlog (one-off extra week):", [round(x) for x in H1])
    print("backlog (lasting +40, 2 weeks' delay):", [round(x) for x in H2])
    K = kozos_elorejelzes(); print("combined forecast:", K)
    out = {"elorejelzes": E, "oksagi": O, "hatralek_egyszeri": H1, "hatralek_tartos": H2, "kozos": K}
    Path(__file__).with_name("case04_eredmenyek.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    import csv
    with open(Path(__file__).with_name("case04_napi_igeny.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f); w.writerow(["nap", "het_napja", "igeny"])
        for a, b, c in zip(t, hn, y): w.writerow([int(a), int(b), int(c)])
