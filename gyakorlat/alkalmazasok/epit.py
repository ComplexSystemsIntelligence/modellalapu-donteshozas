#!/usr/bin/env python3
"""A böngészős alkalmazások összeállítása: a src/ mappa sablonjaiba beilleszti a közös CSS-t és JS-t,
az alkalmazás nézeteihez tartozó nyitókártyákat (kartyak.json) és a fejlécbe a Pannon Egyetem logóját,
így minden alkalmazás egyetlen, önálló HTML-fájl lesz (internetkapcsolat nélkül is fut).
Futtatás előtt: python3 _shared/scripts/kartyak.py"""
import base64, json, re
from pathlib import Path
src = Path(__file__).parent / "src"
css = (src / "_kozos.css").read_text(encoding="utf-8")
js = (src / "_kozos.js").read_text(encoding="utf-8")
kartyak = {k["id"]: k for k in json.loads((src / "kartyak.json").read_text(encoding="utf-8"))}
logo_svg = src.parents[2] / "_shared" / "logo" / "pe-cimer-nevjel-fekvo-feher.svg"
logo = ""
if logo_svg.exists():
    b64 = base64.b64encode(logo_svg.read_bytes()).decode("ascii")
    logo = (f'<a class="pe-logo" href="https://uni-pannon.hu/" target="_blank" rel="noopener" title="Pannon Egyetem">'
            f'<img src="data:image/svg+xml;base64,{b64}" alt="Pannon Egyetem"></a><div class="szoveg">')
case02 = (src / "_case02.js").read_text(encoding="utf-8")
VAZ = """<!DOCTYPE html>
<html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Döntési műhely</title><style>/*KOZOS_CSS*/</style><script data-goatcounter="https://complexsystemsintelligence.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</head>
<body><script>/*KOZOS_JS*/</script>
<script>/*CASE02_JS*/</script>
<script>
/*APP_JS*/
</script></body></html>
"""
forrasok = sorted(src.glob("h*.js")) + sorted(src.glob("kartyak*.js"))
for f in forrasok:
    t = VAZ.replace("/*APP_JS*/", f.read_text(encoding="utf-8"))
    ids = set(re.findall(r"\b([FDK]\d{2}[ab]?)\b", t))
    sajat = {i: {k: kartyak[i][k] for k in ("cim", "helyzet", "lenyeg", "kerdes", "url", "fejezet", "fejezetcim")} for i in sorted(ids) if i in kartyak}
    if f.stem == "kartyak":
        sajat = kartyak
    jsk = js.replace("/*KARTYAK_JSON*/", json.dumps(sajat, ensure_ascii=False))
    t = t.replace("/*KOZOS_CSS*/", css).replace("/*KOZOS_JS*/", jsk).replace("/*CASE02_JS*/", case02 if "C2." in t else "")
    t = t.replace("<!--PE_LOGO_HTML-->", logo.replace('<div class="szoveg">', ''))
    (src.parent / (f.stem + ".html")).write_text(t, encoding="utf-8")
    print("alkalmazás:", f.stem + ".html", len(sajat), "kártya")
