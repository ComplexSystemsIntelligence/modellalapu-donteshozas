"""F26: CASE03 project selection group – separating differences of interest (weights) from differences of information (estimates).
Which project should start first: P2, P6 or P7? Result and sustainability come from the CASE03 data;
the members estimate the implementation risk (0–10, lower is better) themselves. Additive value on 0–1 scales."""
import json
import numpy as np

PROJ = ["P2", "P6", "P7"]
ERED = np.array([10, 7, 11]); FENNT = np.array([5, 6, 7])
TAGOK = {  # weights (result, sustainability, risk) and risk estimates (P2, P6, P7)
    "finance director":         ((0.5, 0.1, 0.4), (3, 2, 8)),
    "sustainability officer":   ((0.2, 0.6, 0.2), (3, 2, 4)),
    "head of research":         ((0.4, 0.2, 0.4), (3, 2, 4)),
}
def norm(v, lo, hi): return (np.asarray(v, float) - lo) / (hi - lo)
def ertek(w, kock):
    e = norm(ERED, 0, 14); f = norm(FENNT, 0, 8); k = 1 - norm(kock, 0, 10)
    return w[0]*e + w[1]*f + w[2]*k
res = {"tagok": {}}
for n, (w, k) in TAGOK.items():
    v = ertek(w, k); res["tagok"][n] = dict(sulyok=w, kockazat=k, ertekek=dict(zip(PROJ, v.round(3).tolist())),
                                            elso=PROJ[int(v.argmax())])
# step 1: resolving the difference of information – together they estimate the risk of P7 at 4 (the finance director had said 8)
v = ertek(TAGOK["finance director"][0], (3, 2, 4))
res["penzugyi_tisztazva"] = dict(ertekek=dict(zip(PROJ, v.round(3).tolist())), elso=PROJ[int(v.argmax())])
# step 2: remaining difference of interest – with the average weights and the common estimate
wa = tuple(np.mean([w for w, _ in TAGOK.values()], axis=0).round(4))
v = ertek(wa, (3, 2, 4)); res["kozos"] = dict(sulyok=wa, ertekek=dict(zip(PROJ, v.round(3).tolist())), elso=PROJ[int(v.argmax())])
json.dump(res, open(__file__.replace(".py", "_eredmenyek.json"), "w"), ensure_ascii=False, indent=1)
print(json.dumps(res, ensure_ascii=False, indent=1))
