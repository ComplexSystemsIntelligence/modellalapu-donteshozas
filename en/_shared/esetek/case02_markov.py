#!/usr/bin/env python3
"""CASE02 – the Markov chain of the vehicle's states (F20, H20, E20, N20). Monthly time step, row-vector convention: p(t+1) = p(t) P.
States: 0 = working, 1 = under repair, 2 = awaiting replacement (absorbing in both the deferral and the maintenance policy).
Run: python3 case02_markov.py"""
import json
from pathlib import Path
import numpy as np

ALLAPOT = ["working", "under repair", "awaiting replacement"]
P_HALASZT = np.array([[0.85, 0.12, 0.03], [0.60, 0.35, 0.05], [0.0, 0.0, 1.0]])
P_KARB = np.array([[0.92, 0.07, 0.01], [0.60, 0.35, 0.05], [0.0, 0.0, 1.0]])
# a new vehicle after replacement: return from 'awaiting replacement' to working within a month (irreducible version)
P_CSEREVEL = np.array([[0.85, 0.12, 0.03], [0.60, 0.35, 0.05], [1.0, 0.0, 0.0]])
KOLTSEG = {"karbantartas_havi": 0.04, "javitas_havi": 0.30, "csere_varakozas_havi": 0.50}  # HUF million


def lepesek(P, p0, n):
    out = [p0]
    for _ in range(n): out.append(out[-1] @ P)
    return np.array(out)


def elnyelesi_ido(P, atmeneti=(0, 1)):
    Q = P[np.ix_(atmeneti, atmeneti)]
    N = np.linalg.inv(np.eye(len(atmeneti)) - Q)
    return N, N.sum(axis=1)


def stacionarius(P):
    n = P.shape[0]; A = np.vstack([P.T - np.eye(n), np.ones(n)]); b = np.zeros(n + 1); b[-1] = 1
    return np.linalg.lstsq(A, b, rcond=None)[0]


def fo():
    p0 = np.array([1.0, 0.0, 0.0])
    E = {}
    for nev, P, havi in [("halasztás", P_HALASZT, 0.0), ("karbantartás", P_KARB, KOLTSEG["karbantartas_havi"])]:
        L = lepesek(P, p0, 12)
        N, t = elnyelesi_ido(P)
        # expected cost over 12 months: maintenance in every working month, plus the cost of repair and of waiting for replacement
        k = sum(L[m, 0] * havi + L[m, 1] * KOLTSEG["javitas_havi"] + L[m, 2] * KOLTSEG["csere_varakozas_havi"] for m in range(12))
        E[nev] = {"p1": L[1].round(4).tolist(), "p2": L[2].round(4).tolist(), "p12": L[12].round(4).tolist(),
                  "rendelkezesre_allas_12": float(L[1:13, 0].mean()), "varhato_ido_elnyelesig": float(t[0]),
                  "N": N.round(3).tolist(), "koltseg_12": float(k)}
    E["stacionarius_cserevel"] = stacionarius(P_CSEREVEL).round(4).tolist()
    E["periodikus_pelda"] = lepesek(np.array([[0, 1.0], [1.0, 0]]), np.array([1.0, 0]), 4).tolist()
    return E


if __name__ == "__main__":
    E = fo(); print(json.dumps(E, ensure_ascii=False, indent=1))
    Path(__file__).with_name("case02_markov.json").write_text(json.dumps(E, ensure_ascii=False, indent=1), encoding="utf-8")
