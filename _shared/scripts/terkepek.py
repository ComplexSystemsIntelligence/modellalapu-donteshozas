#!/usr/bin/env python3
"""A fejezetnyitó döntésifolyamat-térképek (terkep-NN.tex) előállítása.

A könyv visszatérő döntési folyamatának tíz lépése két sorban; az adott fejezet által
tárgyalt lépések narancs kiemelést kapnak. Futtatás: python3 _shared/scripts/terkepek.py
"""
from pathlib import Path

LEPESEK = ["Helyzet", "Döntési kérdés", "Célok és érintettek", "Alternatívák", "Következmény-\\\\modell",
           "Preferenciák", "Összehasonlítás", "Bizonytalanság,\\\\érzékenység", "Döntési\\\\javaslat", "Követés és\\\\tanulás"]
KIEMEL = {1: [1, 2, 5], 2: [1, 2, 3], 3: [2, 6, 9], 4: [4], 5: [3, 6, 9], 6: [1, 4], 7: [3, 6], 8: [6, 7],
          9: [6], 10: [7], 11: [7], 12: [7, 8], 13: [4, 7, 9], 14: [5, 8, 9], 15: [5, 8], 16: [5, 8],
          17: [8, 10], 18: [5], 19: [5], 20: [5, 10], 21: [5, 9], 22: [5], 23: [5, 9], 24: [4, 10],
          25: [10], 26: [3, 9], 27: [4, 5, 7], 28: list(range(1, 11))}
CEL = Path(__file__).resolve().parents[2] / "kezikonyv" / "abrak" / "tikz"


def tex(n):
    k = KIEMEL[n]
    sorok = []
    for i, nev in enumerate(LEPESEK, start=1):
        sor, osz = (0, i - 1) if i <= 5 else (1, 10 - i)
        x, y = osz * 31, -sor * 15
        stilus = "tkiemelt" if i in k else "talap"
        sorok.append(f"  \\node[{stilus}] (l{i}) at ({x}mm,{y}mm) {{\\textbf{{{i}.}} {nev}}};")
    nyilak = ["  \\draw[tnyil] (l1) -- (l2); \\draw[tnyil] (l2) -- (l3); \\draw[tnyil] (l3) -- (l4); \\draw[tnyil] (l4) -- (l5);",
              "  \\draw[tnyil] (l5.east) -- ++(3mm,0) |- (l6.east);",
              "  \\draw[tnyil] (l6) -- (l7); \\draw[tnyil] (l7) -- (l8); \\draw[tnyil] (l8) -- (l9); \\draw[tnyil] (l9) -- (l10);",
              "  \\draw[tnyil, dash pattern=on 2pt off 1.5pt] (l10.west) -- ++(-3mm,0) |- (l1.west);"]
    return f"""\\documentclass[tikz,border=3pt]{{standalone}}
\\usepackage{{peabra}}
\\begin{{document}}
\\begin{{tikzpicture}}[
  talap/.style={{draw=peVilagos, fill=peHalvany, text=peSotet, rounded corners=2pt, line width=0.5pt,
    align=center, font=\\scriptsize, text width=25mm, minimum height=10mm, inner sep=2pt}},
  tkiemelt/.style={{draw=peKiemelS, fill=peKiemelS, text=white, rounded corners=2pt, line width=0.8pt,
    align=center, font=\\scriptsize\\bfseries, text width=25mm, minimum height=10mm, inner sep=2pt}},
  tnyil/.style={{-{{Stealth[length=1.8mm,width=1.4mm]}}, line width=0.6pt, draw=peSzurke}}]
{chr(10).join(sorok)}
{chr(10).join(nyilak)}
  \\node[anchor=south west, font=\\cimbetu\\footnotesize, text=peKek, inner sep=0] at ([yshift=2mm]l1.north west) {{A döntési folyamat -- {n}. fejezet}};
\\end{{tikzpicture}}
\\end{{document}}
"""


if __name__ == "__main__":
    CEL.mkdir(parents=True, exist_ok=True)
    for n in KIEMEL:
        f = CEL / f"terkep-{n:02d}.tex"
        t = tex(n)
        if not f.exists() or f.read_text(encoding="utf-8") != t:
            f.write_text(t, encoding="utf-8")
    print("térképek:", len(KIEMEL))
