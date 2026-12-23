#!/usr/bin/env python3
"""Nyitókártyák kigyűjtése a kézikönyv fejezeteiből.
Kimenet: gyakorlat/alkalmazasok/src/kartyak.json (kártyalapozó) és kezikonyv/fuggelek/_modelltar.md (E függelék).
Futtatás a tároló gyökeréből: python3 _shared/scripts/kartyak.py"""
import json, re
from pathlib import Path

GY = Path(__file__).resolve().parents[2]
FEJ = sorted((GY / "kezikonyv/fejezetek").glob("[0-9][0-9]-*.qmd"))
WEB = "https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/"
TIPUS = {"F": "fejezetnyitó", "D": "modellkártya", "K": "kiegészítő módszercsalád"}

minta = re.compile(r'^::: \{\.kartya kartya="([^"]+)" title="([^"]+)"(?: demo="([^"]+)")?(?: statusz="[^"]+")?\}\n(.*?)\n:::\s*$', re.S | re.M)
kartyak = []
for f in FEJ:
    s = f.read_text(encoding="utf-8")
    fcim = re.search(r"^# (.+?) \{#(sec-[a-z0-9-]+)\}", s, re.M)
    szakaszok = [(m.start(), m.group(1), m.group(2)) for m in re.finditer(r"^#{2,3} (.+?) \{#(sec-[a-z0-9-]+)\}", s, re.M)]
    for m in minta.finditer(s):
        kid, cim, demo, test = m.groups()
        szak = [x for x in szakaszok if x[0] < m.start()]
        horgony = szak[-1][2] if szak else fcim.group(2)
        test = re.sub(r"\s*\(\[-@(?:fig|tbl|sec|eq)-[\w-]+\]\.\s*(?:ábra|táblázat|szakasz|fejezet)\)", "", test)  # ábra- és szakaszutalások nélkül
        test = re.sub(r"\s*\[(?:-?@[\w:-]+(?:,[^\]]*)?;?\s*)+\]", "", test)  # hivatkozások nélkül
        bek = [b.strip() for b in test.strip().split("\n\n")]
        torzs = [b for b in bek if not b.startswith("**")]
        helyzet = " ".join(torzs) if kid[0] != "F" else torzs[0]
        tortenet = " ".join(torzs) if kid[0] == "F" and len(torzs) > 1 else ""
        lenyeg = next((b.replace("**A lényeg:**", "").strip() for b in bek if b.startswith("**A lényeg:**")), "")
        kerdes = next((b.replace("**Kérdés:**", "").strip() for b in bek if b.startswith("**Kérdés:**")), "")
        kartyak.append(dict(id=kid, tipus=TIPUS[kid[0]], cim=cim, helyzet=helyzet, tortenet=tortenet, lenyeg=lenyeg, kerdes=kerdes,
                            demo=demo or "", fejezet=int(f.name[:2]), fejezetcim=fcim.group(1),
                            url=f"{WEB}{f.stem}.html#{horgony}"))

def kulcs(k):
    m = re.match(r"([FDK])(\d+)([ab]?)", k["id"]); return ("FDK".index(m.group(1)), int(m.group(2)), m.group(3))
kartyak.sort(key=kulcs)
cel = GY / "gyakorlat/alkalmazasok/src/kartyak.json"
cel.parent.mkdir(parents=True, exist_ok=True)
cel.write_text(json.dumps(kartyak, ensure_ascii=False, indent=1), encoding="utf-8")

sor = ["| Azonosító | Kártya címe | Szakasz | Demó |", "|:--|:--|:-:|:--|"]
for k in kartyak:
    if k["id"][0] == "F": continue
    demo = f"`{k['demo']}`" if k["demo"] else "–"
    sor.append(f"| {k['id']} | {k['cim']} | [-@{re.search(r'#(sec-[a-z0-9-]+)', k['url']).group(1)}] | {demo} |")
(GY / "kezikonyv/fuggelek/_modelltar.md").write_text("\n".join(sor) + "\n", encoding="utf-8")
n = {t: sum(k["id"][0] == t for k in kartyak) for t in "FDK"}
print(f"kartyak: {len(kartyak)} kártya (F {n['F']}, D {n['D']}, K {n['K']})")
