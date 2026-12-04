<p align="left">
  <a href="https://uni-pannon.hu/"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="_shared/logo/pe-cimer-nevjel-fekvo-feher.svg">
    <img src="_shared/logo/pe-cimer-nevjel-fekvo-kek.svg" alt="Pannon Egyetem – University of Pannonia" height="72">
  </picture></a>
</p>

# Modellalapú döntéshozatal

**Gondolkodási eszközök, többkritériumos módszerek és interaktív döntési műhelyek**  
Abonyi János · Pannon Egyetem, Veszprém, 2026

Nyílt hozzáférésű tankönyv arról, hogyan válasszunk és használjunk modelleket egy döntési helyzetben: a probléma megfogalmazásától és a lehetőségek feltárásától a többkritériumos értékelésen és rangsoroláson, az elemi operációkutatási modelleken (erőforrás-elosztás, hozzárendelés, készletezés, várakozási sorok), a bizonytalanság kezelésén és a dinamikus, kaotikus és társas rendszerek modelljein át az ellenőrizhető, felülvizsgálható döntési javaslatig. A *Döntési műhely* kötet minden fejezethez böngészőben futó alkalmazást, és ahol a téma indokolja, Excel-munkafüzetet és Google Colab-notebookot kínál. A könyv a [www.abonyilab.com](https://www.abonyilab.com) kutatócsoport nyílt tankönyvsorozatának része.

| Olvasás és gyakorlás | |
|:--|:--|
| A webhely nyitóoldala | <https://complexsystemsintelligence.github.io/modellalapu-donteshozas/> |
| Tankönyv – webkönyv (kereshető) | <https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/> |
| Tankönyv – PDF (B5) | [modellalapu-donteshozas.pdf](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/modellalapu-donteshozas.pdf) |
| Tankönyv – EPUB | [modellalapu-donteshozas.epub](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/modellalapu-donteshozas.epub) |
| Döntési műhely – webkönyv | <https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/> |
| Döntési műhely – PDF | [modellalapu-donteshozas-gyakorlat.pdf](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/modellalapu-donteshozas-gyakorlat.pdf) |
| Kártyalapozó (124 nyitókártya) | <https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/alkalmazasok/kartyak.html> |
| Böngészős alkalmazások (28, 101 nézet) | [gyakorlat/alkalmazasok/](gyakorlat/alkalmazasok/README.md) – telepítés és internetkapcsolat nélkül |
| Excel-munkafüzetek (21) | [gyakorlat/munkafuzetek/](gyakorlat/munkafuzetek/README.md) – makró nélkül, látható képletekkel |
| Colab-notebookok (21) | [gyakorlat/notebookok/](gyakorlat/notebookok/README.md) – egy kattintással futtathatók |
| Órai anyagok: diasorok (28) és önellenőrző tesztek | <https://complexsystemsintelligence.github.io/modellalapu-donteshozas/oktatas/> – leírás: [oktatas/](oktatas/README.md) |

<p><a href="https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/"><img src="kezikonyv/abrak/gen/borito.png" width="230" alt="A tankönyv borítója"></a>&nbsp;&nbsp;&nbsp;<a href="https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/"><img src="gyakorlat/abrak/gen/borito.png" width="230" alt="A Döntési műhely borítója"></a></p>

## Kinek szól a könyv?

Egyetemi hallgatóknak a modellalapú döntéstámogatás alapozó és haladó kurzusaihoz, valamint gyakorló szakembereknek – vezetőknek, elemzőknek, projektmenedzsereknek. A könyv három olvasási réteget kínál: a **megértés** rétegét (nyitókártyák, magyarázatok, ábrák, interaktív kísérletek), az **alkalmazás** rétegét (kidolgozott számítások, munkafüzetek, döntési feljegyzések) és az **elemzés** rétegét (képletek, levezetések, a fejezetekbe bemásolt Python-demók és notebookok). A képletek kihagyhatók anélkül, hogy a gondolatmenet megszakadna.

## Nyitókártyák és interaktív nézetek

Minden téma egy rövid **nyitókártyával** indul (helyzet, „a lényeg”, kérdés), amelyhez egy interaktív nézet tartozik: előbb tippelsz, aztán kísérletezel, végül megfogalmazod, melyik feltevésen múlik a következtetés. A 124 kártya: 28 fejezetnyitó (F01–F28), Mikael Krogerus és Roman Tschäppeler *The Decision Book* című kötete 52 modelljének 56 kártyája (D01–D52) és 40 kiegészítő módszerkártya (K01–K41). A kártyák jegyzéke a tankönyv [E. függelékében](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fuggelek/e-modelltar.html) található.

## Hét végigvitt eset

| Eset | Leírás |
|:--|:--|
| CASE01 | Laptopválasztás tanuláshoz és munkához – több modellnézőpont ugyanarra a döntésre |
| CASE02 | Szervezeti mobilitási megoldás – a fő numerikus eset a kötelező korláttól a feltételes ajánlásig |
| CASE03 | Projektportfólió és pályázati verseny – bináris optimalizálás, játékelmélet, csoportos döntés |
| CASE04 | Szolgáltatási kapacitás – előrejelzés, oksági kérdés, hátralék, közös becslés |
| CASE05 | Egy dolgozó hallgató hete és fejlődése – prioritások, önismeret, visszajelzés |
| CASE06 | Közös víztartály és információhálózat – hálózatok, közös erőforrás, ösztönzők |
| CASE07 | Új továbbképzési szolgáltatás – alternatívák, az információ értéke, tanulás |

Minden adat szintetikus; a könyv minden számát a [`_shared/esetek`](_shared/esetek) szkriptjei állítják elő, és az alkalmazások, a munkafüzetek és a notebookok ezekkel ellenőrzik magukat.

## Fejezetek és műhelyek

| | Tankönyv | Döntési műhely | Munkafüzet | Notebook |
|:-:|:--|:--|:-:|:-:|
| **I. A döntési helyzet megértése** | | | | |
| 1. | [Miért és hogyan gondolkodunk modellekkel?](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/01-modellek.html) | [Nézőpont- és feltevéskapcsoló](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/01.html) | – | – |
| 2. | [A döntési probléma megfogalmazása](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/02-problema.html) | [Döntési helyzetlap](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/02.html) | E02 | – |
| 3. | [Emberi ítélet, önismeret és döntési torzítások](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/03-itelet.html) | [Keretezés és ítélet](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/03.html) | – | – |
| 4. | [Alternatívák előállítása és kreatív problémamegoldás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/04-alternativak.html) | [Morfológiai kombinátor](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/04.html) | – | – |
| **II. Személyes és stratégiai áttekintés** | | | | |
| 5. | [Személyes célok, figyelem és prioritások](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/05-prioritasok.html) | [Prioritás és heti kapacitás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/05.html) | E05 | – |
| 6. | [Stratégiai helyzetkép és portfóliógondolkodás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/06-strategia.html) | [Portfóliótérkép](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/06.html) | E06 | – |
| **III. Többkritériumos döntéstámogatás** | | | | |
| 7. | [Kritériumok, mérési skálák és kizáró feltételek](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/07-kriteriumok.html) | [Kritériumszerkesztő](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/07.html) | E07 | [N07](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N07.ipynb) |
| 8. | [Értékfüggvények, súlyok és additív értékelés](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/08-ertekfuggvenyek.html) | [Súlyozott értékelő](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/08.html) | E08 | [N08](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N08.ipynb) |
| 9. | [AHP: páronkénti összehasonlítás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/09-ahp.html) | [AHP-ítéletek](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/09.html) | E09 | [N09](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N09.ipynb) |
| 10. | [TOPSIS és az ideális megoldás közelsége](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/10-topsis.html) | [TOPSIS-geometria](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/10.html) | E10 | [N10](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N10.ipynb) |
| 11. | [Outranking: PROMETHEE és ELECTRE](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/11-outranking.html) | [Páros fölény](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/11.html) | E11 | [N11](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N11.ipynb) |
| 12. | [Csoportos döntés, érzékenység és robusztusság](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/12-csoport-robusztussag.html) | [Érintettek és stabilitás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/12.html) | E12 | [N12](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N12.ipynb) |
| 13. | [Erőforrás-elosztás és többcélú optimalizálás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/13-portfolio.html) | [Portfólióválasztó](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/13.html) | E13 | [N13](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N13.ipynb) |
| **IV. Bizonytalanság és információ** | | | | |
| 14. | [Döntési fák, valószínűség és hasznosság](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/14-dontesi-fak.html) | [Döntési fa visszagöngyölítése](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/14.html) | E14 | [N14](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N14.ipynb) |
| 15. | [Bayes-frissítés és az információ értéke](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/15-bayes-informacio.html) | [Az információ értéke](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/15.html) | E15 | [N15](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N15.ipynb) |
| 16. | [Monte Carlo-szimuláció és bizonytalan következmények](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/16-monte-carlo.html) | [Szimulációs eloszlás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/16.html) | E16 | [N16](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N16.ipynb) |
| 17. | [Mély bizonytalanság, ritka esemény és robusztus döntés](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/17-mely-bizonytalansag.html) | [Stresszteszt és megbánás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/17.html) | E17 | [N17](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N17.ipynb) |
| **V. Adatok, idő és összetett rendszerek** | | | | |
| 18. | [Adatok, előrejelzés, okság és modellvalidálás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/18-adatok-oksag.html) | [Előrejelzés-ellenőrző](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/18.html) | – | [N18](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N18.ipynb) |
| 19. | [Időbeli következmények: készletek, növekedés és stabilitás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/19-idobeli-kovetkezmenyek.html) | [Készletek, stabilitás és káosz](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/19.html) | E19 | [N19](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N19.ipynb) |
| 20. | [Állapotváltások és szekvenciális döntések](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/20-allapotvaltasok.html) | [Markov-állapotok és sorok](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/20.html) | E20 | [N20](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N20.ipynb) |
| 21. | [Fordulópontok, diffúzió és útfüggőség](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/21-diffuzio.html) | [Terjedés és megerősítés](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/21.html) | – | [N21](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N21.ipynb) |
| 22. | [Hálózatok, aggregáció és emergens következmények](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/22-halozatok.html) | [Hálózati és ágensműhely](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/22.html) | – | [N22](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N22.ipynb) |
| **VI. Más szereplők, együttműködés és tanulás** | | | | |
| 23. | [Stratégiai kölcsönhatások](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/23-strategiai-kolcsonhatas.html) | [Stratégiai reakció](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/23.html) | E23 | [N23](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N23.ipynb) |
| 24. | [Együttműködés, közös erőforrás és mechanizmustervezés](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/24-egyuttmukodes.html) | [Közös erőforrás és ösztönző](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/24.html) | E24 | [N24](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N24.ipynb) |
| 25. | [Tanulás, közös előrejelzés és többmodellű gondolkodás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/25-tanulas.html) | [Közös előrejelzés és tanulás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/25.html) | E25 | [N25](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N25.ipynb) |
| 26. | [Csapat, motiváció, konfliktus és vezetői döntés](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/26-csapat.html) | [Csapatmunka és reflexió](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/26.html) | E26 | – |
| **VII. MI-támogatás és integrált döntési gyakorlat** | | | | |
| 27. | [MI-támogatás a döntési folyamatban](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/27-mi-tamogatas.html) | [MI-válaszok ellenőrzése](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/27.html) | – | [N27](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N27.ipynb) |
| 28. | [Integrált döntési műhely és saját projekt](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/28-integralt-muhely.html) | [Integrált döntési feljegyzés](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/28.html) | E28 | [N28](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N28.ipynb) |

Függelékek: A. Matematikai alapok · B. Rövid Python-útmutató · C. Digitális eszközök · D. Esetek és adatok · E. Modelltár · F. Fogalomtár.

## A tároló szerkezete

```
kezikonyv/                 a tankönyv (Quarto-könyv): fejezetek, függelékek, TikZ-ábrák (abrak/tikz → abrak/gen)
gyakorlat/                 a Döntési műhely: muhelyek/ (28 oldal), alkalmazasok/ (src → önálló HTML),
                           munkafuzetek/ (21 xlsx + generátor), notebookok/ (21 ipynb + generátor)
_shared/esetek/            az esetek Python-szkriptjei és referenciaértékei (JSON, CSV)
_shared/scripts/           ábrafordítás, kártyagyűjtés, műhelyoldal-generálás, kereszthivatkozás-javítás
_shared/                   közös LaTeX-preambulum, SCSS, Lua-szűrők (dobozok, kártyák, demók), betűk, logók, irodalom
landing/index.html         a webhely nyitóoldala
build.sh                   a teljes webhely fordítása a _site/ mappába
kiadas.sh, kiadas/         a kiadás olvasható változata (PDF, EPUB, munkafüzetek) a Zenodo-archívumhoz
.github/workflows/         automatikus fordítás és közzététel
```

## A könyv fordítása saját gépen

Követelmények: [Quarto](https://quarto.org) 1.11.9, XeLaTeX (TeX Live a `latex-extra`, `pictures` és `science` csomagcsoporttal), `pdftocairo` (poppler-utils), Python ≥ 3.10, valamint a `_shared/fonts/ttf` betűi telepítve (Linuxon `cp _shared/fonts/ttf/*.ttf ~/.fonts/ && fc-cache -f`).

```bash
git clone https://github.com/ComplexSystemsIntelligence/modellalapu-donteshozas.git
cd modellalapu-donteshozas
./build.sh            # mindkét könyv minden formátumban + nyitóoldal a _site/ mappába
./build.sh html       # csak a webes változat (gyors előnézet)
```

A `build.sh` a fordítás előtt összegyűjti a nyitókártyákat és összeállítja az alkalmazásokat; a `prepare.py` újrafordítja a megváltozott TikZ-ábrákat. A notebookok és a munkafüzetek kimenettel együtt szerepelnek a tárolóban; újragenerálásuk: `pip install -r requirements.txt`, majd `python gyakorlat/notebookok/_keszit.py` és `python gyakorlat/munkafuzetek/_futtat.py` (ez utóbbi LibreOffice-szal újraszámolja és ellenőrzi a képleteket).

## Közzététel és archiválás

- A `main` ágra feltöltött minden változás után a [`publish.yml`](.github/workflows/publish.yml) munkafolyamat lefordítja a két könyvet (HTML, PDF, EPUB), és a `gh-pages` ágon közzéteszi a GitHub Pages-en.
- A kiadásokat (GitHub Release) a Zenodo–GitHub integráció archiválja és DOI-val látja el; a metaadatokat a [`.zenodo.json`](.zenodo.json) és a [`CITATION.cff`](CITATION.cff) adja.
- **Új kiadás menete:** (1) a `CITATION.cff` `version` és `date-released` mezőjének és a `_shared/latex/preamble.tex` `\peverzio` sorának frissítése; (2) `./kiadas.sh`; (3) a változások feltöltése; (4) új GitHub Release (például `v1.0.0`).

## Források és köszönetnyilvánítás

A tematika kiindulópontjai: a Pannon Egyetem *Döntéstámogatás és döntési modellek Python és Matlab alapokon* (VEMKFOB146DT) tárgyának Dr. Darányi András Pál által készített diasorai; Scott E. Page *Model Thinking* kurzusa és *The Model Thinker* című könyve; Mikael Krogerus és Roman Tschäppeler *The Decision Book* című kötete. A könyv szövege, ábrái, esetei és számításai új munka; a források a fejezetek hivatkozásaiban és az [irodalomjegyzékben](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/irodalom.html) szerepelnek.

## Hibajelzés, javaslat

A webkönyv minden oldalán „Hiba vagy javaslat bejelentése” hivatkozás található; ez a tároló [Issues](https://github.com/ComplexSystemsIntelligence/modellalapu-donteshozas/issues) felületére visz.

## Licenc

A könyvek szövege és ábrái: [CC BY-NC-SA 4.0](LICENSE). A programkód (alkalmazások, notebookok, munkafüzet-generátorok, szkriptek, szűrők): [MIT](LICENSE-CODE). A betűkészletek: SIL Open Font License 1.1.

## Hivatkozás

```bibtex
@book{abonyi2026modellalapu,
  author    = {Abonyi, János},
  title     = {Modellalapú döntéshozatal: gondolkodási eszközök, többkritériumos módszerek és interaktív döntési műhelyek},
  publisher = {Pannon Egyetem},
  address   = {Veszprém},
  year      = {2026},
  edition   = {1.1.0},
  doi       = {10.5281/zenodo.24646795},
  url       = {https://complexsystemsintelligence.github.io/modellalapu-donteshozas/}
}
```

Az 1.1.0-s kiadás DOI-ja [10.5281/zenodo.24646795](https://doi.org/10.5281/zenodo.24646795); a [10.5281/zenodo.24646794](https://doi.org/10.5281/zenodo.24646794) DOI mindig a legújabb kiadásra mutat.
