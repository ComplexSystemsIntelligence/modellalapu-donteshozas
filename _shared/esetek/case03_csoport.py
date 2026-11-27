"""F26: CASE03 projektkiválasztó csoport – az érdek- (súly-) és az információs (becslési) eltérés szétválasztása.
Melyik projekt induljon elsőként: P2, P6 vagy P7? Eredmény és fenntarthatóság a CASE03 adataiból,
a megvalósítási kockázatot (0–10, kisebb a jobb) a tagok maguk becsülik. Additív érték, 0–1 skálákon."""
import json
import numpy as np

PROJ = ["P2", "P6", "P7"]
ERED = np.array([10, 7, 11]); FENNT = np.array([5, 6, 7])
TAGOK = {  # súlyok (eredmény, fenntarthatóság, kockázat) és kockázatbecslés (P2, P6, P7)
    "pénzügyi vezető":          ((0.5, 0.1, 0.4), (3, 2, 8)),
    "fenntarthatósági felelős": ((0.2, 0.6, 0.2), (3, 2, 4)),
    "kutatási vezető":          ((0.4, 0.2, 0.4), (3, 2, 4)),
}
def norm(v, lo, hi): return (np.asarray(v, float) - lo) / (hi - lo)
def ertek(w, kock):
    e = norm(ERED, 0, 14); f = norm(FENNT, 0, 8); k = 1 - norm(kock, 0, 10)
    return w[0]*e + w[1]*f + w[2]*k
res = {"tagok": {}}
for n, (w, k) in TAGOK.items():
    v = ertek(w, k); res["tagok"][n] = dict(sulyok=w, kockazat=k, ertekek=dict(zip(PROJ, v.round(3).tolist())),
                                            elso=PROJ[int(v.argmax())])
# 1. lépés: információs eltérés tisztázása – a P7 kockázatát közösen 4-re becsülik (a pénzügyi vezető 8-at adott)
v = ertek(TAGOK["pénzügyi vezető"][0], (3, 2, 4))
res["penzugyi_tisztazva"] = dict(ertekek=dict(zip(PROJ, v.round(3).tolist())), elso=PROJ[int(v.argmax())])
# 2. lépés: maradó érdekeltérés – az átlagos súlyokkal és közös becsléssel
wa = tuple(np.mean([w for w, _ in TAGOK.values()], axis=0).round(4))
v = ertek(wa, (3, 2, 4)); res["kozos"] = dict(sulyok=wa, ertekek=dict(zip(PROJ, v.round(3).tolist())), elso=PROJ[int(v.argmax())])
json.dump(res, open(__file__.replace(".py", "_eredmenyek.json"), "w"), ensure_ascii=False, indent=1)
print(json.dumps(res, ensure_ascii=False, indent=1))
