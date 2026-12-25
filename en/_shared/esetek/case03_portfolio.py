#!/usr/bin/env python3
"""CASE03 – a fundable portfolio from eight development projects (F13, H13, E13, N13).
Full enumeration: all 2^8 = 256 subsets; feasibility, single-objective optimum, Pareto front,
weighted sum and epsilon-constraint. Run: python3 case03_portfolio.py"""
import json
from itertools import product
from pathlib import Path

P = ["P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8"]
KOLTSEG = [3, 4, 2, 5, 1, 3, 4, 2]
ORA = [5, 4, 3, 6, 2, 3, 5, 2]
EREDMENY = [8, 10, 6, 14, 3, 7, 11, 5]
FENNT = [4, 5, 2, 8, 1, 6, 7, 3]
KERET_K, KERET_O = 12, 15


def megengedett(x):
    return (sum(k * v for k, v in zip(KOLTSEG, x)) <= KERET_K and sum(o * v for o, v in zip(ORA, x)) <= KERET_O
            and x[3] <= x[1] and x[0] + x[6] <= 1)


def jell(x):
    return {"csomag": "+".join(p for p, v in zip(P, x) if v) or "–",
            "koltseg": sum(k * v for k, v in zip(KOLTSEG, x)), "ora": sum(o * v for o, v in zip(ORA, x)),
            "eredmeny": sum(e * v for e, v in zip(EREDMENY, x)), "fennt": sum(f * v for f, v in zip(FENNT, x))}


def fo():
    osszes = list(product([0, 1], repeat=8))
    meg = [jell(x) for x in osszes if megengedett(x)]
    E = {"osszes": len(osszes), "megengedett": len(meg)}
    best = max(meg, key=lambda r: (r["eredmeny"], r["fennt"]))
    E["max_eredmeny"] = [r for r in meg if r["eredmeny"] == best["eredmeny"]]
    bestf = max(r["fennt"] for r in meg)
    E["max_fennt"] = [r for r in meg if r["fennt"] == bestf]
    # Pareto front (both objectives maximised), merging repeated pairs of objective values
    par = []
    for r in meg:
        if not any((s["eredmeny"] >= r["eredmeny"] and s["fennt"] >= r["fennt"]) and
                   (s["eredmeny"] > r["eredmeny"] or s["fennt"] > r["fennt"]) for s in meg):
            par.append(r)
    par.sort(key=lambda r: (r["eredmeny"], r["fennt"]))
    E["pareto"] = par
    # weighted sum: which Pareto points can be reached with some weight (supported points)
    tam = set()
    for i in range(0, 1001):
        a = i / 1000
        m = max(meg, key=lambda r: a * r["eredmeny"] + (1 - a) * r["fennt"])
        val = a * m["eredmeny"] + (1 - a) * m["fennt"]
        for r in meg:
            if abs(a * r["eredmeny"] + (1 - a) * r["fennt"] - val) < 1e-9 and r in par:
                tam.add((r["eredmeny"], r["fennt"]))
    E["tamogatott"] = sorted(tam)
    E["nem_tamogatott"] = sorted({(r["eredmeny"], r["fennt"]) for r in par} - tam)
    # epsilon-constraint: maximum result subject to fennt >= eps
    eps = {}
    for e in range(0, bestf + 1, 2):
        c = [r for r in meg if r["fennt"] >= e]
        m = max(c, key=lambda r: (r["eredmeny"], r["fennt"]))
        eps[e] = m
    E["epsilon"] = eps
    # greedy: in order of individual score (result), if it fits
    x = [0] * 8
    for i in sorted(range(8), key=lambda i: -EREDMENY[i]):
        y = x.copy(); y[i] = 1
        if megengedett(y): x = y
    E["moho_eredmeny"] = jell(x)
    # greedy: in order of the result/cost ratio
    x = [0] * 8
    for i in sorted(range(8), key=lambda i: -EREDMENY[i] / KOLTSEG[i]):
        y = x.copy(); y[i] = 1
        if megengedett(y): x = y
    E["moho_arany"] = jell(x)
    # dominated example
    E["dominalt_pelda"] = next(r for r in meg if r not in par and r["koltseg"] >= 10)
    return E


if __name__ == "__main__":
    E = fo()
    print("total:", E["osszes"], "feasible:", E["megengedett"])
    print("max result:", E["max_eredmeny"])
    print("max sustainability:", E["max_fennt"])
    print("Pareto front:")
    for r in E["pareto"]: print("  ", r)
    print("supported:", E["tamogatott"]); print("unsupported:", E["nem_tamogatott"])
    print("epsilon:"); [print("  ", k, v) for k, v in E["epsilon"].items()]
    print("greedy (result):", E["moho_eredmeny"]); print("greedy (ratio):", E["moho_arany"])
    print("dominated:", E["dominalt_pelda"])
    Path(__file__).with_name("case03_eredmenyek.json").write_text(json.dumps(E, ensure_ascii=False, indent=1, default=str), encoding="utf-8")


def koltseg_eredmeny_front():
    """Two-objective version: minimising cost and maximising the result value (the space of the concept figure)."""
    meg = [jell(x) for x in product([0, 1], repeat=8) if megengedett(x)]
    par = [r for r in meg if not any(s["koltseg"] <= r["koltseg"] and s["eredmeny"] >= r["eredmeny"] and
           (s["koltseg"] < r["koltseg"] or s["eredmeny"] > r["eredmeny"]) for s in meg)]
    par = sorted({(r["koltseg"], r["eredmeny"]): r for r in par}.values(), key=lambda r: r["koltseg"])
    # supported points: the upper-left part of the convex hull (weighted sum, max a*e - (1-a)*k)
    tam = set()
    for i in range(1, 1000):
        a = i / 1000
        best = max(a * r["eredmeny"] - (1 - a) * r["koltseg"] for r in meg)
        for r in par:
            if abs(a * r["eredmeny"] - (1 - a) * r["koltseg"] - best) < 1e-9: tam.add((r["koltseg"], r["eredmeny"]))
    return par, sorted(tam)


if __name__ == "__main__":
    par, tam = koltseg_eredmeny_front()
    print("cost–result Pareto front:")
    for r in par: print("  ", r, "supported" if (r["koltseg"], r["eredmeny"]) in tam else "NOT supported")
    E = json.loads(Path(__file__).with_name("case03_eredmenyek.json").read_text(encoding="utf-8"))
    E["koltseg_eredmeny_front"] = par; E["koltseg_eredmeny_tamogatott"] = tam
    Path(__file__).with_name("case03_eredmenyek.json").write_text(json.dumps(E, ensure_ascii=False, indent=1, default=str), encoding="utf-8")
