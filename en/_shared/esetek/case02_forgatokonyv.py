#!/usr/bin/env python3
"""CASE02 – stress scenarios, maximin and minimax regret (F17, H17, E17, N17).
Every scenario modifies the raw performance data; the evaluation uses the base weights and the
fixed anchors (F08). No probabilities are attached to the scenarios.
Run: python3 case02_forgatokonyv.py"""
import json
from pathlib import Path

import numpy as np
import case02_mcda as m

ALT = ["A", "B", "C", "D"]
X0 = m.X[:4].copy()
KM5 = 128333.0


def forgatokonyvek():
    S = {}
    S["baseline"] = X0.copy()
    X = X0.copy()  # energy price jump: fuel +30%, electricity +150%
    dE = {"A": KM5 * 0.05 * 600 * 0.3, "B": KM5 * (0.025 * 600 * 0.3 + 0.09 * 80 * 1.5), "C": KM5 * 0.18 * 80 * 1.5, "D": KM5 * 0.19 * 80 * 1.5}
    for i, a in enumerate(ALT): X[i, 0] += dE[a] / 1e6
    S["energy price jump"] = X
    X = X0.copy()  # lasting outage of the charging infrastructure in the region
    X[2, 2] *= 0.7; X[3, 2] *= 0.7; X[2, 3] += 4; X[3, 3] += 4; X[1, 3] += 1
    S["infrastructure outage"] = X
    X = X0.copy()  # tight financing: +HUF 1.5 million for purchase, +HUF 0.5 million for leasing
    X[0, 0] += 1.5; X[3, 0] += 1.5; X[1, 0] += 0.5; X[2, 0] += 0.5
    S["tight financing"] = X
    X = X0.copy()  # high mileage: +40% km, +1 day of downtime for every candidate
    dK = {"A": KM5 * 0.05 * 600, "B": KM5 * (0.025 * 600 + 0.09 * 80), "C": KM5 * 0.18 * 80, "D": KM5 * 0.19 * 80}
    for i, a in enumerate(ALT): X[i, 0] += 0.4 * dK[a] / 1e6; X[i, 3] += 1
    S["high mileage"] = X
    return S


def fo():
    S = forgatokonyvek()
    V = {s: (m.ertek(X) @ m.W) for s, X in S.items()}
    tab = np.array([V[s] for s in S])            # row: scenario, column: candidate
    best = tab.max(axis=1, keepdims=True)
    regret = best - tab
    E = {"forgatokonyvek": list(S), "V": tab.round(4).tolist(), "megbanas": regret.round(4).tolist(),
         "maximin": ALT[int(np.argmax(tab.min(axis=0)))], "min_ertek": dict(zip(ALT, tab.min(axis=0).round(3).tolist())),
         "minimax_megbanas": ALT[int(np.argmin(regret.max(axis=0)))], "max_megbanas": dict(zip(ALT, regret.max(axis=0).round(3).tolist())),
         "atlag": dict(zip(ALT, tab.mean(axis=0).round(3).tolist())),
         "nyertes": {s: ALT[int(np.argmax(V[s]))] for s in S},
         "nyers": {s: X.round(3).tolist() for s, X in S.items()}}
    return E


if __name__ == "__main__":
    E = fo()
    print("scenario", ALT)
    for s, row, r in zip(E["forgatokonyvek"], E["V"], E["megbanas"]): print(f"{s:24s}", [round(x, 2) for x in row], "regret", [round(x, 2) for x in r])
    print("worst value:", E["min_ertek"], "maximin:", E["maximin"])
    print("largest regret:", E["max_megbanas"], "minimax regret:", E["minimax_megbanas"])
    print("mean:", E["atlag"], "winners:", E["nyertes"])
    Path(__file__).with_name("case02_forgatokonyv.json").write_text(json.dumps(E, ensure_ascii=False, indent=1), encoding="utf-8")
