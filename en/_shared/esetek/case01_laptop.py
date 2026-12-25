#!/usr/bin/env python3
"""CASE01 – choosing a laptop for study and work (F01, F07, F08, F10; H01).
Synthetic data for learning. Three model perspectives on the same list:
(1) lowest purchase price, (2) all-day portable use, (3) expected cost over four years.
Run: python3 case01_laptop.py"""
import json
from pathlib import Path

GEP = {  # price [thousand HUF], weight [kg], battery life [hours], performance score [0–100], years of service cover, display [inches]
    "L1": dict(ar=290, tomeg=1.2, uzemido=14, telj=62, szerviz=3, kijelzo=13.6),
    "L2": dict(ar=220, tomeg=1.8, uzemido=8, telj=70, szerviz=2, kijelzo=15.6),
    "L3": dict(ar=410, tomeg=1.4, uzemido=18, telj=88, szerviz=3, kijelzo=14.0),
    "L4": dict(ar=340, tomeg=2.3, uzemido=6, telj=95, szerviz=2, kijelzo=16.0),
    "L5": dict(ar=260, tomeg=1.5, uzemido=11, telj=74, szerviz=3, kijelzo=14.0),
}
# assumptions of the four-year perspective (illustrative): spare battery and second charger if battery life is short,
# extended warranty for the years not covered by the service, early replacement if performance is weak
AKKU, SZERVIZEV, CSERE, P_CSERE, TELJ_HATAR, UZEM_HATAR = 40, 30, 250, 0.5, 70, 10


def negyeves(g):
    return (g["ar"] + (AKKU if g["uzemido"] < UZEM_HATAR else 0) + SZERVIZEV * max(0, 4 - g["szerviz"])
            + (P_CSERE * CSERE if g["telj"] < TELJ_HATAR else 0))


def hordozhato(g):
    """All-day use: at least 10 hours of battery life and at most 1.5 kg; within these, longer battery life is better."""
    return g["uzemido"] >= UZEM_HATAR and g["tomeg"] <= 1.5


def fo():
    E = {}
    E["legolcsobb"] = min(GEP, key=lambda k: GEP[k]["ar"])
    E["hordozhato_jeloltek"] = [k for k in GEP if hordozhato(GEP[k])]
    E["hordozhato_valasztas"] = max(E["hordozhato_jeloltek"], key=lambda k: GEP[k]["uzemido"])
    E["negyeves"] = {k: negyeves(g) for k, g in GEP.items()}
    E["negyeves_valasztas"] = min(E["negyeves"], key=E["negyeves"].get)
    # display size with a target value (F08): 14 inches is best; the values at 13 and 16 inches fall off linearly but stay above 0
    def kijelzo_ertek(x):
        if x <= 14: return max(0.0, 100 * (x - 12.5) / 1.5)
        return max(0.0, 100 * (17 - x) / 3)
    E["kijelzo_ertek"] = {k: round(kijelzo_ertek(g["kijelzo"]), 2) for k, g in GEP.items()}
    return E


if __name__ == "__main__":
    E = fo()
    print(json.dumps(E, ensure_ascii=False, indent=1))
    Path(__file__).with_name("case01_eredmenyek.json").write_text(json.dumps(E, ensure_ascii=False, indent=1), encoding="utf-8")
