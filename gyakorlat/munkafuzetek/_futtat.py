#!/usr/bin/env python3
"""A munkafüzetek előállítása, LibreOffice-os újraszámolása és az Ellenőrzés lapok kiértékelése."""
import json, subprocess, sys
from pathlib import Path
from openpyxl import load_workbook
sys.path.insert(0, str(Path(__file__).parent))
import _keszit
RECALC = "/root/.claude/skills/synced/a3abb226-538b-4214-b12f-559de8642b9b_51e60229-ef66-4fac-8d13-d99441e5f72c/xlsx/scripts/recalc.py"
csak = sys.argv[1:]
for kod, f in _keszit.M.items():
    if csak and kod not in csak: continue
    ut = Path(__file__).parent / f"{kod}.xlsx"; f().ment(ut)
    r = json.loads(subprocess.run([sys.executable, RECALC, str(ut), "90"], capture_output=True, text=True).stdout or "{}")
    wb = load_workbook(ut, data_only=True); e = wb["Ellenőrzés"]
    hib = [(e.cell(i, 1).value, e.cell(i, 2).value, e.cell(i, 3).value) for i in range(4, e.max_row + 1) if e.cell(i, 5).value == "nem felel meg"]
    ossz = [e.cell(i, 2).value for i in range(4, e.max_row + 1) if e.cell(i, 1).value == "Összesítés"]
    print(kod, r.get("status"), r.get("total_formulas"), r.get("total_errors"), ossz, hib[:4], r.get("error_summary") if r.get("total_errors") else "")
