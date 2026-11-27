#!/usr/bin/env python3
"""CASE02 – stresszforgatókönyvek, maximin és minimax megbánás (F17, H17, E17, N17).
Minden forgatókönyv a nyers teljesítményadatokat módosítja; az értékelés a bázissúlyokkal és a
rögzített horgonyokkal történik (F08). A forgatókönyvekhez nem rendelünk valószínűséget.
Futtatás: python3 case02_forgatokonyv.py"""
import json
from pathlib import Path

import numpy as np
import case02_mcda as m

ALT = ["A", "B", "C", "D"]
X0 = m.X[:4].copy()
KM5 = 128333.0


def forgatokonyvek():
    S = {}
    S["bázis"] = X0.copy()
    X = X0.copy()  # energiaár-ugrás: üzemanyag +30%, villamos energia +150%
    dE = {"A": KM5 * 0.05 * 600 * 0.3, "B": KM5 * (0.025 * 600 * 0.3 + 0.09 * 80 * 1.5), "C": KM5 * 0.18 * 80 * 1.5, "D": KM5 * 0.19 * 80 * 1.5}
    for i, a in enumerate(ALT): X[i, 0] += dE[a] / 1e6
    S["energiaár-ugrás"] = X
    X = X0.copy()  # tartós töltőinfrastruktúra-kiesés a régióban
    X[2, 2] *= 0.7; X[3, 2] *= 0.7; X[2, 3] += 4; X[3, 3] += 4; X[1, 3] += 1
    S["infrastruktúra-kiesés"] = X
    X = X0.copy()  # finanszírozási szigor: vásárlásnál +1,5, bérletnél +0,5 millió Ft
    X[0, 0] += 1.5; X[3, 0] += 1.5; X[1, 0] += 0.5; X[2, 0] += 0.5
    S["finanszírozási szigor"] = X
    X = X0.copy()  # nagy futás: +40% km, minden jelöltnél +1 nap kiesés
    dK = {"A": KM5 * 0.05 * 600, "B": KM5 * (0.025 * 600 + 0.09 * 80), "C": KM5 * 0.18 * 80, "D": KM5 * 0.19 * 80}
    for i, a in enumerate(ALT): X[i, 0] += 0.4 * dK[a] / 1e6; X[i, 3] += 1
    S["nagy futás"] = X
    return S


def fo():
    S = forgatokonyvek()
    V = {s: (m.ertek(X) @ m.W) for s, X in S.items()}
    tab = np.array([V[s] for s in S])            # sor: forgatókönyv, oszlop: jelölt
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
    print("forgatókönyv", ALT)
    for s, row, r in zip(E["forgatokonyvek"], E["V"], E["megbanas"]): print(f"{s:24s}", [round(x, 2) for x in row], "megbánás", [round(x, 2) for x in r])
    print("legrosszabb érték:", E["min_ertek"], "maximin:", E["maximin"])
    print("legnagyobb megbánás:", E["max_megbanas"], "minimax megbánás:", E["minimax_megbanas"])
    print("átlag:", E["atlag"], "nyertesek:", E["nyertes"])
    Path(__file__).with_name("case02_forgatokonyv.json").write_text(json.dumps(E, ensure_ascii=False, indent=1), encoding="utf-8")
