#!/usr/bin/env python3
"""Magyar kereszthivatkozás-forma: a csupasz @sec-x hivatkozást [-@sec-x]. fejezet/függelék/szakasz alakra cseréli.
Futtatás: python3 _shared/scripts/hivjavit.py kezikonyv/fejezetek/*.qmd"""
import re, sys
from pathlib import Path
FEJ = {"modellek","problema","itelet","alternativak","prioritasok","strategia","kriteriumok","ertekfuggvenyek","ahp","topsis",
       "outranking","csoport","portfolio","dontesi-fak","informacio","monte-carlo","mely-bizonytalansag","adatok-oksag",
       "idobeli-kovetkezmenyek","allapotvaltasok","diffuzio","halozatok","strategiai","egyuttmukodes","tanulas","csapat","mi","integralt-muhely"}
FUG = {"matematika","eszkozok","esetek","modelltar","fogalomtar"}
pat = re.compile(r"(?<![\[\-\w])@sec-([\w-]+)")
def csere(m):
    i = m.group(1)
    nev = "fejezet" if i in FEJ else ("függelék" if i in FUG else "szakasz")
    return f"[-@sec-{i}]. {nev}"
for f in sys.argv[1:]:
    p = Path(f); s = p.read_text(encoding="utf-8"); t = pat.sub(csere, s)
    if t != s: p.write_text(t, encoding="utf-8"); print("javítva:", f)
