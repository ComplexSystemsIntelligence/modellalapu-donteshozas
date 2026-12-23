#!/usr/bin/env python3
"""A Döntés közben kötet gyakorlatoldalainak előállítása (gyakorlat/muhelyek/NN.qmd) az eszkozlista.py és a muhely_tartalom.py alapján.
Futtatás a tároló gyökeréből: python3 _shared/scripts/muhelyek.py"""
import json, re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from eszkozlista import MUHELYEK, WEB, munkafuzet, notebook, colab
from muhely_tartalom import T
GY = Path(__file__).resolve().parents[2]
kartyak = json.loads((GY / "gyakorlat/alkalmazasok/src/kartyak.json").read_text(encoding="utf-8"))
MAG = {1: 1150, 25: 1250, 21: 1200, 23: 1300, 22: 1250, 24: 1250, 15: 1350}
CSOP = {}
for sor in MUHELYEK: CSOP.setdefault(sor[0], []).append(sor)
def osszevont(n):
    t = {k: list(v) for k, v in T[n].items()}
    if f"{n}b" in T:
        for k, v in T[f"{n}b"].items(): t[k] = t[k] + list(v)
    return t
for n, sorok in CSOP.items():
    _, fajl, app, e, nb, cim = sorok[0]
    fej = (GY / f"kezikonyv/fejezetek/{fajl}.qmd").read_text(encoding="utf-8").splitlines()[0]
    fcim = re.match(r"# (.+?) \{", fej).group(1)
    src = (GY / f"gyakorlat/alkalmazasok/src/{app}.js").read_text(encoding="utf-8")
    nezetek = re.findall(r"^\s{4}'?([FDK]\d{2}[ab]?)'?: \{cim: '([^']+)'", src, re.M)
    for _, _, app2, _, _, _ in sorok[1:]:
        src2 = (GY / f"gyakorlat/alkalmazasok/src/{app2}.js").read_text(encoding="utf-8")
        nezetek += re.findall(r"^\s{4}'?([FDK]\d{2}[ab]?)'?: \{cim: '([^']+)'", src2, re.M)
    t = osszevont(n); L = []
    L.append(f"# {cim} {{#sec-muhely-{n:02d}}}\n")
    L.append("::: {.cel}\nA műhely végére képes leszel\n\n" + "\n".join(f"- {c};" for c in t["cel"][:-1]) + f"\n- {t['cel'][-1]}.\n:::\n")
    L.append(f"**Háttér:** [{n}. fejezet – {fcim}]({WEB}/kezikonyv/fejezetek/{fajl}.html). A műhely a fejezet kártyáihoz tartozó interaktív nézeteket, "
             + ("a munkafüzetet, " if e else "") + ("a notebookot " if nb else "") + "és a feladatokat fogja össze.\n")
    L.append("## Az alkalmazás {.unnumbered}\n")
    L.append("::: {.content-visible when-format=\"html\"}\n```{=html}\n"
             f'<iframe class="alkalmazas" src="../alkalmazasok/{app}.html" title="{cim}" loading="lazy" style="width:100%;height:{MAG.get(n, 1150)}px;border:1px solid #d8dee6;border-radius:4px"></iframe>\n'
             "```\n:::\n")
    L.append(f"[Az alkalmazás megnyitása külön lapon]({WEB}/gyakorlat/alkalmazasok/{app}.html). A nézetek közvetlenül is elérhetők:\n")
    L.append("\n".join(f"- [{i} – {c}]({WEB}/gyakorlat/alkalmazasok/{app}.html#{i})" for i, c in nezetek) + "\n")
    L.append("Minden nézet ugyanazt az ívet követi: előbb rögzíted a tippedet, aztán kísérletezel, végül egy mondatban leírod, melyik feltevésen múlik a következtetés. A bevitt adatok csak a saját böngésződben maradnak.\n")
    L.append("## Feladatok {.unnumbered}\n")
    L.append("\n".join(f"{k}. {f}" for k, f in enumerate(t["feladat"], 1)) + "\n")
    if e or nb:
        L.append("## Munkafüzet és notebook {.unnumbered}\n")
        if e: L.append(f"- **{munkafuzet(n)}** – [letöltés]({WEB}/gyakorlat/munkafuzetek/{munkafuzet(n)}). Makró nélküli Excel-munkafüzet látható képletekkel; az *Ellenőrzés* lap a kézikönyv referenciaértékeivel veti össze az eredményt.")
        if nb: L.append(f"- **{notebook(n)}** – [megnyitás Google Colabban]({colab(n)}). A notebook a kézikönyv számait reprodukálja és ellenőrzi; a végén a fejezet Python-demói következnek, változtatás nélkül.")
        L.append("")
    L.append("## Mintapromptok {.unnumbered}\n")
    L.append("A mintapromptok általános nyelvi modellekkel használhatók. A válasz számait mindig vesd össze az alkalmazás, a munkafüzet vagy a notebook eredményével, és a ténybeli állításokat kösd forráshoz (lásd a kézikönyv 26. fejezetét).\n")
    for k, pr in enumerate(t["prompt"], 1):
        L.append(f"::: {{.prompt title=\"{k}. mintaprompt\"}}\n{pr}\n:::\n")
    if n == 27:
        L.append("## A saját döntési projekt menete {.unnumbered}\n")
        L.append("![A saját döntési projekt lépései és átadandó dokumentumai. A visszafelé mutató nyilak a feltevések újragondolását jelölik.](../abrak/gen/projekt.svg){#fig-projekt width=100%}\n")
        L.append("A projekt minden lépéséhez egy-egy mintaprompt tartozik; a lépések sorrendje kötött, az időzítés a kurzus rendjéhez igazodik.\n")
        lepesek = [("Helyzetlap", "Segíts megfogalmazni egy mondatban a döntési kérdést: [helyzet]. Kérdezz rá a döntéshozóra, a határidőre és a kötelező korlátokra; ne találd ki őket."),
                   ("Alternatívák", "Javasolj a következő döntéshez legalább négy, érdemben eltérő alternatívát [kérdés és korlátok], és jelöld, melyik sérthet kötelező korlátot."),
                   ("Kritériumok és adatok", "Bontsd a céljaimat [célok] mérhető kritériumokra (irány, mértékegység, mérési szabály), és sorold fel, honnan szerezhetők be az adatok. Adatot ne találj ki."),
                   ("Preferenciák", "Fogalmazz meg swing-kérdéseket a kritériumaimhoz [kritériumok és horgonyok], amelyeket az érintetteknek feltehetek."),
                   ("Modellek és számítás", "Ellenőrizd a számítási mellékletem lépéseit [leírás], és jelöld, hol lehet hiba; ne számolj újra helyettem, csak a módszert vizsgáld."),
                   ("Érzékenység", "Az eredményem [táblázat]. Sorold fel azokat a feltevéseket, amelyek változása megfordíthatja az első helyet, és javasolj mindegyikhez egy vizsgálható tartományt."),
                   ("Feljegyzés és követés", "Készíts a megadott eredményekből legfeljebb kétoldalas vezetői feljegyzésvázlatot (ajánlás, indoklás, feltételek, újranyitási feltételek, fennmaradó nézeteltérések), csak a megadott számokkal.")]
        for k, (c, p) in enumerate(lepesek, 1):
            L.append(f"::: {{.prompt title=\"{k}. lépés – {c}\"}}\n{p}\n:::\n")
    L.append("## Ellenőrző szempontok {.unnumbered}\n")
    L.append("\n".join(f"- {s}" for s in t["szemp"]) + "\n")
    L.append("::: {.onell}\n" + "\n".join(f"{k}. {q}" for k, (q, a) in enumerate(t["onell"], 1)) + "\n\n::: {.megoldas}\n" + "\n".join(f"{k}. {a}" for k, (q, a) in enumerate(t["onell"], 1)) + "\n:::\n:::\n")
    (GY / f"gyakorlat/muhelyek/{n:02d}.qmd").write_text("\n".join(L), encoding="utf-8")
print("gyakorlatoldalak:", len(CSOP))
