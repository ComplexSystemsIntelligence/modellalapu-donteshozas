#!/usr/bin/env python3
"""A Döntés közben kötet gyakorlatoldalainak előállítása (gyakorlat/muhelyek/NN.qmd) az eszkozlista.py és a muhely_tartalom.py alapján.
Futtatás a tároló gyökeréből: python3 _shared/scripts/muhelyek.py"""
import json, re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from eszkozlista import MUHELYEK, WEB, munkafuzet, notebook, colab
from muhely_tartalom import T
from gyakorlo_tartalom import G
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
    t = osszevont(n); L = []; g = G.get(n)
    L.append(f"# {cim} {{#sec-muhely-{n:02d}}}\n")
    if g:
        L.append(f"::: {{.helyzet title=\"Döntés közben: {g['nyito'][0]}\"}}\n{g['nyito'][1]}\n:::\n")
    L.append("::: {.cel}\nA gyakorlat végére képes leszel\n\n" + "\n".join(f"- {c};" for c in t["cel"][:-1]) + f"\n- {t['cel'][-1]}.\n:::\n")
    L.append(f"**Háttér:** [{n}. fejezet – {fcim}]({WEB}/kezikonyv/fejezetek/{fajl}.html). A gyakorlatok a fejezet módszereit "
             "új helyzetekben próbálják ki; a fejezet szövegét nem ismétlik.\n")
    L.append("## Az alkalmazás {.unnumbered}\n")
    L.append("::: {.content-visible when-format=\"html\"}\n```{=html}\n"
             f'<iframe class="alkalmazas" src="../alkalmazasok/{app}.html" title="{cim}" loading="lazy" style="width:100%;height:{MAG.get(n, 1150)}px;border:1px solid #d8dee6;border-radius:4px"></iframe>\n'
             "```\n:::\n")
    appok = [s[2] for s in sorok]
    hivatk = []
    for a_ in appok:
        s_ = (GY / f"gyakorlat/alkalmazasok/src/{a_}.js").read_text(encoding="utf-8")
        hivatk += [(a_, i, c) for i, c in re.findall(r"^\s{4}'?([FDK]\d{2}[ab]?)'?: \{cim: '([^']+)'", s_, re.M)]
    if len(appok) > 1:
        L.append("A fejezethez két alkalmazás tartozik: " + " és ".join(f"[`{a_}`]({WEB}/gyakorlat/alkalmazasok/{a_}.html)" for a_ in appok) + ". A nézetek közvetlenül is elérhetők:\n")
    else:
        L.append(f"[Az alkalmazás megnyitása külön lapon]({WEB}/gyakorlat/alkalmazasok/{app}.html). A nézetek közvetlenül is elérhetők:\n")
    L.append("::: {.content-visible when-format=\"html\"}\n```{=html}\n<ul class=\"nezetsor\">"
             + "".join(f'<li><a href="../alkalmazasok/{a_}.html#{i}" target="_blank"><b>{i}</b>{c}</a></li>' for a_, i, c in hivatk)
             + "</ul>\n```\n:::\n")
    L.append("::: {.content-hidden when-format=\"html\"}\n" + "\n".join(f"- [{i} – {c}]({WEB}/gyakorlat/alkalmazasok/{a_}.html#{i})" for a_, i, c in hivatk) + "\n:::\n")
    L.append("Minden nézet ugyanazt az ívet követi: előbb rögzíted a tippedet, aztán kísérletezel, végül egy mondatban leírod, melyik feltevésen múlik a következtetés. A bevitt adatok csak a saját böngésződben maradnak.\n")
    if g:
        L.append("## Gyakorlatok {.unnumbered}\n")
        L.append("Minden gyakorlat egy döntési helyzettel indul. Előbb oldd meg a feladatot, és csak utána nyisd le az eredmény értelmezését.\n")
        for k, x in enumerate(g["gyak"], 1):
            L.append(f"::: {{.eset eset=\"{[5, 3, 4, 6, 2][(k - 1) % 5]}\" title=\"{k}. gyakorlat – {x['cim']}\"}}\n"
                     f"**A helyzet.** {x['helyzet']}\n\n**A feladat.** {x['teendo']}\n\n::: {{.ertelmezes}}\n{x['ertelmezes']}\n:::\n:::\n")
    else:
        L.append("## Feladatok {.unnumbered}\n")
        L.append("\n".join(f"{k}. {f}" for k, f in enumerate(t["feladat"], 1)) + "\n")
    if any(s[3] or s[4] for s in sorok):
        L.append("## Munkafüzet és notebook {.unnumbered}\n")
        for j, s in enumerate(sorok):
            suf = "b" if j else ""
            mf, nbk = f"E{n:02d}{suf}.xlsx", f"N{n:02d}{suf}.ipynb"
            if s[3]: L.append(f"- **{mf}** ({s[5]}) – [letöltés]({WEB}/gyakorlat/munkafuzetek/{mf}). Makró nélküli Excel-munkafüzet látható képletekkel; az *Ellenőrzés* lap a tankönyv referenciaértékeivel veti össze az eredményt.")
            if s[4]: L.append(f"- **{nbk}** ({s[5]}) – [megnyitás Google Colabban](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/{nbk}). A notebook a tankönyv számait reprodukálja és ellenőrzi; a végén a fejezet Python-demói következnek.")
        L.append("")
    L.append("## Mintapromptok {.unnumbered}\n")
    L.append("A mintapromptok általános nyelvi modellekkel használhatók. A válasz számait mindig vesd össze az alkalmazás, a munkafüzet vagy a notebook eredményével, és a ténybeli állításokat kösd forráshoz (lásd a tankönyv 26. fejezetét).\n")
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
