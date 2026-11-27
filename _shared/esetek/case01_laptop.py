#!/usr/bin/env python3
"""CASE01 – laptop kiválasztása tanuláshoz és munkához (F01, F07, F08, F10; H01).
Szintetikus tanulási adatok. Három modellnézőpont ugyanarra a listára:
(1) legkisebb vételár, (2) egész napos hordozható használat, (3) négyéves várható költség.
Futtatás: python3 case01_laptop.py"""
import json
from pathlib import Path

GEP = {  # ár [ezer Ft], tömeg [kg], üzemidő [óra], teljesítménypont [0–100], szervizév, kijelző [col]
    "L1": dict(ar=290, tomeg=1.2, uzemido=14, telj=62, szerviz=3, kijelzo=13.6),
    "L2": dict(ar=220, tomeg=1.8, uzemido=8, telj=70, szerviz=2, kijelzo=15.6),
    "L3": dict(ar=410, tomeg=1.4, uzemido=18, telj=88, szerviz=3, kijelzo=14.0),
    "L4": dict(ar=340, tomeg=2.3, uzemido=6, telj=95, szerviz=2, kijelzo=16.0),
    "L5": dict(ar=260, tomeg=1.5, uzemido=11, telj=74, szerviz=3, kijelzo=14.0),
}
# a négyéves nézőpont feltevései (szemléltető): rövid üzemidőnél pótakku és második töltő,
# a négy évből hiányzó szervizévek kiterjesztett garanciája, gyenge teljesítménynél idő előtti csere
AKKU, SZERVIZEV, CSERE, P_CSERE, TELJ_HATAR, UZEM_HATAR = 40, 30, 250, 0.5, 70, 10


def negyeves(g):
    return (g["ar"] + (AKKU if g["uzemido"] < UZEM_HATAR else 0) + SZERVIZEV * max(0, 4 - g["szerviz"])
            + (P_CSERE * CSERE if g["telj"] < TELJ_HATAR else 0))


def hordozhato(g):
    """Egész napos használat: legalább 10 óra üzemidő és legfeljebb 1,5 kg; ezen belül a hosszabb üzemidő a jobb."""
    return g["uzemido"] >= UZEM_HATAR and g["tomeg"] <= 1.5


def fo():
    E = {}
    E["legolcsobb"] = min(GEP, key=lambda k: GEP[k]["ar"])
    E["hordozhato_jeloltek"] = [k for k in GEP if hordozhato(GEP[k])]
    E["hordozhato_valasztas"] = max(E["hordozhato_jeloltek"], key=lambda k: GEP[k]["uzemido"])
    E["negyeves"] = {k: negyeves(g) for k, g in GEP.items()}
    E["negyeves_valasztas"] = min(E["negyeves"], key=E["negyeves"].get)
    # célértékes kijelzőméret (F08): 14 col a legjobb, 13 és 16 col értéke 0 felett lineárisan csökken
    def kijelzo_ertek(x):
        if x <= 14: return max(0.0, 100 * (x - 12.5) / 1.5)
        return max(0.0, 100 * (17 - x) / 3)
    E["kijelzo_ertek"] = {k: round(kijelzo_ertek(g["kijelzo"]), 2) for k, g in GEP.items()}
    return E


if __name__ == "__main__":
    E = fo()
    print(json.dumps(E, ensure_ascii=False, indent=1))
    Path(__file__).with_name("case01_eredmenyek.json").write_text(json.dumps(E, ensure_ascii=False, indent=1), encoding="utf-8")
