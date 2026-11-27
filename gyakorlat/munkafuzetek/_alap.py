"""Közös segédfüggvények a Döntési műhely Excel-munkafüzeteihez (openpyxl). Egységes munkalaprend:
Útmutató, Bemenet, Feltevések, Számítás, Eredmény, Érzékenység, Forrás, Ellenőrzés."""
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter as CL
from openpyxl.comments import Comment

LAPOK = ["Útmutató", "Bemenet", "Feltevések", "Számítás", "Eredmény", "Érzékenység", "Forrás", "Ellenőrzés"]
F = "Arial"
KEK = "285780"
def ref(lap, cella, abs_=True):
    return f"'{lap}'!{cella}"

class Munkafuzet:
    def __init__(self, kod, cim, fejezet, cel, lepesek):
        self.wb = Workbook(); self.kod = kod
        self.ws = {}
        for i, n in enumerate(LAPOK):
            ws = self.wb.active if i == 0 else self.wb.create_sheet(n); ws.title = n; self.ws[n] = ws
            ws.sheet_properties.tabColor = {"Bemenet": "E07B39", "Ellenőrzés": "3E8E63"}.get(n, KEK)
        u = self.ws["Útmutató"]; u.column_dimensions["A"].width = 110
        sorok = [(f"{kod} – {cim}", Font(name=F, bold=True, size=15, color=KEK)),
                 (f"Modellalapú döntéshozatal – Döntési műhely · {fejezet}. fejezet · © 2026 Abonyi János, Pannon Egyetem · képletek: MIT-licenc", Font(name=F, size=9, color="6B7280")),
                 ("", None), ("Cél", Font(name=F, bold=True, size=11, color=KEK)), (cel, Font(name=F, size=10)), ("", None),
                 ("Használat", Font(name=F, bold=True, size=11, color=KEK))]
        sorok += [(f"{k}. {l}", Font(name=F, size=10)) for k, l in enumerate(lepesek, 1)]
        sorok += [("", None), ("Jelölések", Font(name=F, bold=True, size=11, color=KEK)),
                  ("Kék betű, sárga háttér: módosítható bemenet. Fekete betű: képlet (ne írd felül). Minden szám képletből jön; a munkafüzet makrót nem tartalmaz.", Font(name=F, size=10)),
                  ("Az Ellenőrzés lap a tankönyv referenciaértékeivel veti össze az eredményt az alapbeállítás mellett. Ha módosítod a bemenetet, az eltérés a kísérlet eredménye, nem hiba.", Font(name=F, size=10)),
                  ("Munkalapok: Útmutató · Bemenet · Feltevések · Számítás · Eredmény · Érzékenység · Forrás · Ellenőrzés", Font(name=F, size=10))]
        for i, (t, f) in enumerate(sorok, 1):
            c = u.cell(i, 1, t); c.alignment = Alignment(wrap_text=True, vertical="top")
            if f: c.font = f
        self.forrasok = []; self.feltevesek = []; self.ell = []
    def lap(self, n): return self.ws[n]
    def fej(self, n, r, c, vals, szel=None):
        ws = self.ws[n]
        for k, v in enumerate(vals):
            cell = ws.cell(r, c + k, v); cell.font = Font(name=F, bold=True, color="FFFFFF"); cell.fill = PatternFill("solid", fgColor=KEK)
            cell.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
            if szel: ws.column_dimensions[CL(c + k)].width = szel[k] if isinstance(szel, list) else szel
    def cim(self, n, r, c, t, meret=12):
        cell = self.ws[n].cell(r, c, t); cell.font = Font(name=F, bold=True, size=meret, color=KEK); return cell
    def szoveg(self, n, r, c, t, dolt=False):
        cell = self.ws[n].cell(r, c, t); cell.font = Font(name=F, size=9 if dolt else 10, italic=dolt, color="6B7280" if dolt else "000000"); return cell
    def be(self, n, r, c, v, fmt=None, megj=None):
        cell = self.ws[n].cell(r, c, v); cell.font = Font(name=F, color="0000FF"); cell.fill = PatternFill("solid", fgColor="FFF8C5")
        if fmt: cell.number_format = fmt
        if megj: cell.comment = Comment(megj, "Döntési műhely")
        return cell
    def k(self, n, r, c, v, fmt=None, felkover=False):
        cell = self.ws[n].cell(r, c, v); cell.font = Font(name=F, bold=felkover, color="008000" if isinstance(v, str) and v.startswith("=") and "!" in v else "000000")
        if fmt: cell.number_format = fmt
        return cell
    def feltevés(self, t): self.feltevesek.append(t)
    def forras(self, t): self.forrasok.append(t)
    def ellenoriz(self, nev, keplet, refertek, tol=1e-3, fmt="0.0000"):
        self.ell.append((nev, keplet, refertek, tol, fmt))
    def ment(self, ut):
        fl = self.ws["Feltevések"]; fl.column_dimensions["A"].width = 6; fl.column_dimensions["B"].width = 110
        self.cim("Feltevések", 1, 1, "A modell feltevései és a paraméterek eredete")
        for i, t in enumerate(self.feltevesek, 3):
            self.k("Feltevések", i, 1, i - 2); c = self.szoveg("Feltevések", i, 2, t); c.alignment = Alignment(wrap_text=True, vertical="top")
        fo = self.ws["Forrás"]; fo.column_dimensions["A"].width = 120
        self.cim("Forrás", 1, 1, "Források")
        alap = ["Abonyi J. (2026): Modellalapú döntéshozatal. Pannon Egyetem, Veszprém. https://complexsystemsintelligence.github.io/modellalapu-donteshozas/",
                "A számok forrása: a tároló _shared/esetek mappájának Python-szkriptjei (szintetikus tanulási adatok)."]
        for i, t in enumerate(self.forrasok + alap, 3):
            c = self.szoveg("Forrás", i, 1, t); c.alignment = Alignment(wrap_text=True)
        e = "Ellenőrzés"; ws = self.ws[e]
        self.cim(e, 1, 1, "Ellenőrzés a tankönyv referenciaértékeivel (alapbeállítás)")
        self.fej(e, 3, 1, ["Mennyiség", "Munkafüzet", "Tankönyv", "Tűrés", "Eredmény"], [46, 16, 16, 10, 18])
        for i, (nev, kep, rv, tol, fmt) in enumerate(self.ell, 4):
            self.k(e, i, 1, nev); self.k(e, i, 2, kep, fmt); c = self.k(e, i, 3, rv, fmt if not isinstance(rv, str) else None); self.k(e, i, 4, tol if not isinstance(rv, str) else "–")
            self.k(e, i, 5, f'=IF(B{i}=C{i},"megfelel","nem felel meg")' if isinstance(rv, str) else f'=IF(ABS(B{i}-C{i})<=D{i}*MAX(1,ABS(C{i})),"megfelel","nem felel meg")')
        n = len(self.ell) + 3
        self.k(e, n + 2, 1, "Összesítés", felkover=True)
        self.k(e, n + 2, 2, f'=IF(COUNTIF(E4:E{n},"nem felel meg")=0,"Minden ellenőrzés megfelel","Eltérés van – lásd a táblázatot")', felkover=True)
        for ws in self.wb.worksheets:
            ws.sheet_view.showGridLines = ws.title not in ("Útmutató", "Feltevések", "Forrás")
            for row in ws.iter_rows():
                for c in row:
                    if c.value is not None and (c.font is None or c.font.name != F):
                        c.font = Font(name=F, bold=c.font.bold if c.font else False, color=c.font.color if c.font else None, size=c.font.size if c.font else 10, italic=c.font.italic if c.font else False)
        self.wb.save(ut)
