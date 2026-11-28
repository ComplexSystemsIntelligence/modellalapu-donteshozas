#!/usr/bin/env python3
"""A tankönyv Python-demóinak kigyűjtése és ellenőrző futtatása.

A demók a fejezetekben `::: {.pydemo title="..."}` dobozban, ```python kódblokkban állnak.
Ez a szkript egyetlen forrásból dolgozik: a notebookgenerátor (gyakorlat/notebookok/_keszit.py)
ugyanezekkel a függvényekkel veszi át a kódot, így a könyv és a notebook nem térhet el.

Futtatás a tároló gyökeréből:  python3 _shared/scripts/demok.py [fejezetszám ...]
Minden demó külön folyamatban, nem interaktív matplotlib-háttérrel fut; hiba esetén a kilépési kód 1.
"""
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

GY = Path(__file__).resolve().parents[2]
DOBOZ = re.compile(r'^::: \{\.pydemo title="([^"]+)"\}\n(.*?)^:::\s*$', re.S | re.M)
KOD = re.compile(r"^```python\n(.*?)^```", re.S | re.M)


def demok(fajl: Path):
    """(cím, kód) párok egy .qmd fájlból, a megjelenés sorrendjében."""
    s = fajl.read_text(encoding="utf-8")
    ki = []
    for m in DOBOZ.finditer(s):
        kod = KOD.search(m.group(2))
        if kod:
            ki.append((m.group(1), kod.group(1)))
    return ki


def fejezet_demok(n: int):
    f = sorted((GY / "kezikonyv/fejezetek").glob(f"{n:02d}-*.qmd"))
    return demok(f[0]) if f else []


def osszes():
    for f in sorted((GY / "kezikonyv/fejezetek").glob("[0-9][0-9]-*.qmd")) + sorted((GY / "kezikonyv/fuggelek").glob("*.qmd")):
        for cim, kod in demok(f):
            yield f.name, cim, kod


def futtat(kod: str, idokorlat=180):
    env = dict(os.environ, MPLBACKEND="Agg", PYTHONHASHSEED="0")
    with tempfile.TemporaryDirectory() as tmp:
        p = Path(tmp) / "demo.py"
        p.write_text(kod, encoding="utf-8")
        r = subprocess.run([sys.executable, str(p)], cwd=tmp, env=env, capture_output=True, text=True, timeout=idokorlat)
    return r.returncode, r.stdout, r.stderr


if __name__ == "__main__":
    szuro = {int(a) for a in sys.argv[1:] if a.isdigit()}
    hibak = 0
    db = 0
    for fajl, cim, kod in osszes():
        if szuro and not (fajl[:2].isdigit() and int(fajl[:2]) in szuro):
            continue
        db += 1
        hosszu = [i + 1 for i, sor in enumerate(kod.splitlines()) if len(sor) > 66]
        rc, out, err = futtat(kod)
        allapot = "ok  " if rc == 0 else "HIBA"
        print(f"== {allapot} {fajl} – {cim}" + (f"  [hosszú sorok: {hosszu}]" if hosszu else ""))
        if out.strip():
            print("   " + out.strip().replace("\n", "\n   "))
        if rc != 0:
            hibak += 1
            print("   " + err.strip()[-1500:].replace("\n", "\n   "))
    print(f"demók: {db} futtatva, {hibak} hiba")
    sys.exit(1 if hibak else 0)
