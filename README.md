<p align="left">
  <a href="https://uni-pannon.hu/"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="_shared/logo/pe-cimer-nevjel-fekvo-feher.svg">
    <img src="_shared/logo/pe-cimer-nevjel-fekvo-kek.svg" alt="Pannon Egyetem – University of Pannonia" height="72">
  </picture></a>
</p>

# Modellalapú döntéshozatal

**Gondolkodási eszközök, többkritériumos módszerek és interaktív gyakorlatok**  
Abonyi János · Pannon Egyetem, Veszprém, 2026

Nyílt hozzáférésű tankönyv arról, hogyan válasszunk és használjunk modelleket egy döntési helyzetben: a probléma megfogalmazásától és a lehetőségek feltárásától a többkritériumos értékelésen és rangsoroláson, az elemi operációkutatási modelleken (erőforrás-elosztás, hozzárendelés, várakozási sorok), a bizonytalanság kezelésén és a dinamikus, kaotikus és társas rendszerek modelljein át az ellenőrizhető, felülvizsgálható döntési javaslatig. A *Döntés közben* kötet minden fejezethez böngészőben futó alkalmazást, és ahol a téma indokolja, Excel-munkafüzetet és Google Colab-notebookot kínál. A könyv a [www.abonyilab.com](https://www.abonyilab.com) kutatócsoport nyílt tankönyvsorozatának része.

| Olvasás és gyakorlás | |
|:--|:--|
| A webhely nyitóoldala | <https://complexsystemsintelligence.github.io/modellalapu-donteshozas/> |
| Angol kiadás (English edition) | <https://complexsystemsintelligence.github.io/modellalapu-donteshozas/en/> – leírás és munkarend: [en/](en/README.md) |
| Tankönyv – webkönyv (kereshető) | <https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/> |
| Tankönyv – PDF (B5) | [modellalapu-donteshozas.pdf](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/modellalapu-donteshozas.pdf) |
| Tankönyv – EPUB | [modellalapu-donteshozas.epub](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/modellalapu-donteshozas.epub) |
| Döntés közben – webkönyv | <https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/> |
| Döntés közben – PDF | [modellalapu-donteshozas-gyakorlat.pdf](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/modellalapu-donteshozas-gyakorlat.pdf) |
| Kártyalapozó (122 nyitókártya) | <https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/alkalmazasok/kartyak.html> |
| Böngészős alkalmazások (28, 102 nézet) | [gyakorlat/alkalmazasok/](gyakorlat/alkalmazasok/README.md) – telepítés és internetkapcsolat nélkül |
| Excel-munkafüzetek (21) | [gyakorlat/munkafuzetek/](gyakorlat/munkafuzetek/README.md) – makró nélkül, látható képletekkel |
| Colab-notebookok (21) | [gyakorlat/notebookok/](gyakorlat/notebookok/README.md) – egy kattintással futtathatók |
| Órai anyagok: diasorok (27) és önellenőrző tesztek | <https://complexsystemsintelligence.github.io/modellalapu-donteshozas/oktatas/> – leírás: [oktatas/](oktatas/README.md) |

<p><a href="https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/"><img src="kezikonyv/abrak/gen/borito.png" width="230" alt="A tankönyv borítója"></a>&nbsp;&nbsp;&nbsp;<a href="https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/"><img src="gyakorlat/abrak/gen/borito.png" width="230" alt="A Döntés közben borítója"></a></p>

## Kinek szól a könyv?

Vezetőknek, elemzőknek és projektmenedzsereknek, akik tudatosabban szeretnének dönteni; egyetemi hallgatóknak a modellalapú döntéstámogatás alapozó és haladó kurzusaihoz; és mindenkinek, aki a saját erejéből szeretne elmélyülni a döntési modellekben. A könyv három olvasási réteget kínál: a **megértés** rétegét (nyitókártyák, magyarázatok, ábrák, interaktív kísérletek), az **alkalmazás** rétegét (kidolgozott számítások, munkafüzetek, döntési feljegyzések) és az **elemzés** rétegét (képletek, levezetések, a fejezetekbe bemásolt Python-demók és notebookok). A képletek kihagyhatók anélkül, hogy a gondolatmenet megszakadna.

## Nyitókártyák és interaktív nézetek

Minden fejezet egy valós vezetői vagy történelmi történettel indul, és minden módszer egy rövid **nyitókártyával** (helyzet, „a lényeg”, kérdés), amelyhez egy interaktív nézet tartozik: előbb tippelsz, aztán kísérletezel, végül megfogalmazod, melyik feltevésen múlik a következtetés. A 122 kártya: 27 fejezetnyitó történet (F01–F27), 56 modellkártya (D01–D52) és 39 kiegészítő módszerkártya (K00–K41). A kártyák jegyzéke a tankönyv [E. függelékében](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fuggelek/e-modelltar.html) található.

## Hét végigvitt eset

| Eset | Leírás |
|:--|:--|
| CASE01 | Laptopok egy tanácsadó csapatnak – több modellnézőpont ugyanarra a döntésre |
| CASE02 | Szervezeti mobilitási megoldás – a fő numerikus eset a kötelező korláttól a feltételes ajánlásig |
| CASE03 | Projektportfólió és pályázati verseny – bináris optimalizálás, játékelmélet, csoportos döntés |
| CASE04 | Ügyfélszolgálati kapacitás – előrejelzés, oksági kérdés, hátralék, közös becslés |
| CASE05 | Egy fiatal projektvezető hete – prioritások, önismeret, visszajelzés |
| CASE06 | Az ipari park közös víztározója és információhálózata – hálózatok, közös erőforrás, ösztönzők |
| CASE07 | Új továbbképzési szolgáltatás – alternatívák, az információ értéke, tanulás |

Minden adat szintetikus; a könyv minden számát a [`_shared/esetek`](_shared/esetek) szkriptjei állítják elő, és az alkalmazások, a munkafüzetek és a notebookok ezekkel ellenőrzik magukat.

## Fejezetek és gyakorlatok

| | Tankönyv | Döntés közben | Munkafüzet | Notebook |
|:-:|:--|:--|:-:|:-:|
| **I. A döntési helyzet megértése** | | | | |
| 1. | [Miért és hogyan gondolkodunk modellekkel?](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/01-modellek.html) | [Nézőpont- és feltevéskapcsoló](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/01.html) | – | – |
| 2. | [A döntési probléma megfogalmazása](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/02-problema.html) | [Döntési helyzetlap](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/02.html) | [E02](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E02.xlsx) | – |
| 3. | [Emberi ítélet, önismeret és döntési torzítások](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/03-itelet.html) | [Keretezés és ítélet](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/03.html) | – | – |
| 4. | [Lehetőségek előállítása és kreatív problémamegoldás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/04-alternativak.html) | [Morfológiai mátrix](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/04.html) | – | – |
| **II. Személyes és stratégiai áttekintés** | | | | |
| 5. | [Személyes célok, figyelem és prioritások](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/05-prioritasok.html) | [Prioritás és heti kapacitás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/05.html) | [E05](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E05.xlsx) | – |
| 6. | [Stratégiai helyzetkép és portfóliógondolkodás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/06-strategia.html) | [Portfóliótérkép](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/06.html) | [E06](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E06.xlsx) | – |
| **III. Többkritériumos döntéstámogatás** | | | | |
| 7. | [Kritériumok, mérési skálák és kizáró feltételek](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/07-kriteriumok.html) | [Kritériumszerkesztő](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/07.html) | [E07](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E07.xlsx) | [N07](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N07.ipynb) |
| 8. | [Értékfüggvények, súlyok és additív értékelés](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/08-ertekfuggvenyek.html) | [Súlyozott értékelő](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/08.html) | [E08](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E08.xlsx) | [N08](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N08.ipynb) |
| 9. | [AHP: páronkénti összehasonlítás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/09-ahp.html) | [AHP-ítéletek](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/09.html) | [E09](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E09.xlsx) | [N09](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N09.ipynb) |
| 10. | [TOPSIS és az ideális megoldás közelsége](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/10-topsis.html) | [TOPSIS-geometria](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/10.html) | [E10](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E10.xlsx) | [N10](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N10.ipynb) |
| 11. | [Outranking: PROMETHEE és ELECTRE](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/11-outranking.html) | [Páros fölény](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/11.html) | [E11](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E11.xlsx) | [N11](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N11.ipynb) |
| 12. | [Csoportos döntés, érzékenység és robusztusság](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/12-csoport-robusztussag.html) | [Érintettek és stabilitás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/12.html) | [E12](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E12.xlsx) | [N12](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N12.ipynb) |
| 13. | [Erőforrás-elosztás és többcélú optimalizálás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/13-portfolio.html) | [Portfólióválasztó](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/13.html) | [E13](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E13.xlsx) | [N13](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N13.ipynb) |
| **IV. Bizonytalanság és információ** | | | | |
| 14. | [Döntési fák, valószínűség és az információ értéke](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/14-dontesi-fak.html) | [Döntési fa visszagöngyölítése](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/14.html) | [E14](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E14.xlsx) · [E14b](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E14b.xlsx) | [N14](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N14.ipynb) · [N14b](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N14b.ipynb) |
| 15. | [Monte Carlo-szimuláció és bizonytalan következmények](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/15-monte-carlo.html) | [Szimulációs eloszlás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/15.html) | [E15](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E15.xlsx) | [N15](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N15.ipynb) |
| 16. | [Mély bizonytalanság, ritka esemény és robusztus döntés](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/16-mely-bizonytalansag.html) | [Stresszteszt és megbánás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/16.html) | [E16](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E16.xlsx) | [N16](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N16.ipynb) |
| **V. Adatok, idő és összetett rendszerek** | | | | |
| 17. | [Adatok, előrejelzés, okság és modellvalidálás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/17-adatok-oksag.html) | [Előrejelzés-ellenőrző](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/17.html) | – | [N17](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N17.ipynb) |
| 18. | [Rendszerdinamika: készletek, visszacsatolás, stabilitás és káosz](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/18-idobeli-kovetkezmenyek.html) | [Készletek, stabilitás és káosz](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/18.html) | [E18](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E18.xlsx) | [N18](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N18.ipynb) |
| 19. | [Állapotváltások és szekvenciális döntések](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/19-allapotvaltasok.html) | [Markov-állapotok és sorok](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/19.html) | [E19](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E19.xlsx) | [N19](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N19.ipynb) |
| 20. | [Fordulópontok, diffúzió és útfüggőség](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/20-diffuzio.html) | [Terjedés és megerősítés](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/20.html) | – | [N20](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N20.ipynb) |
| 21. | [Hálózatok, aggregáció és emergens következmények](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/21-halozatok.html) | [Hálózatok és ágensek](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/21.html) | – | [N21](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N21.ipynb) |
| **VI. Más szereplők, együttműködés és tanulás** | | | | |
| 22. | [Stratégiai kölcsönhatások](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/22-strategiai-kolcsonhatas.html) | [Stratégiai reakció](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/22.html) | [E22](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E22.xlsx) | [N22](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N22.ipynb) |
| 23. | [Együttműködés, közös erőforrás és mechanizmustervezés](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/23-egyuttmukodes.html) | [Közös erőforrás és ösztönző](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/23.html) | [E23](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E23.xlsx) | [N23](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N23.ipynb) |
| 24. | [Tanulás, közös előrejelzés és többmodellű gondolkodás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/24-tanulas.html) | [Közös előrejelzés és tanulás](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/24.html) | [E24](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E24.xlsx) | [N24](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N24.ipynb) |
| 25. | [Csapat, motiváció, konfliktus és vezetői döntés](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/25-csapat.html) | [Csapatmunka és reflexió](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/25.html) | [E25](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E25.xlsx) | – |
| **VII. MI-támogatás és integrált döntési gyakorlat** | | | | |
| 26. | [MI-támogatás a döntési folyamatban](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/26-mi-tamogatas.html) | [MI-válaszok ellenőrzése](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/26.html) | – | [N26](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N26.ipynb) |
| 27. | [Integrált döntés: a kérdéstől a feltételes ajánlásig](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/fejezetek/27-integralt-muhely.html) | [Integrált döntési feljegyzés](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/muhelyek/27.html) | [E27](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/gyakorlat/munkafuzetek/E27.xlsx) | [N27](https://colab.research.google.com/github/ComplexSystemsIntelligence/modellalapu-donteshozas/blob/main/gyakorlat/notebookok/N27.ipynb) |

Függelékek: A. Matematikai alapok · B. Rövid Python-útmutató · C. Digitális eszközök · D. Esetek és adatok · E. Modelltár · F. Fogalomtár.

## A tároló szerkezete

```
kezikonyv/                 a tankönyv (Quarto-könyv): fejezetek, függelékek, TikZ-ábrák (abrak/tikz → abrak/gen)
gyakorlat/                 a Döntés közben: muhelyek/ (27 gyakorlatoldal), alkalmazasok/ (src → önálló HTML),
                           munkafuzetek/ (21 xlsx + generátor), notebookok/ (21 ipynb + generátor)
_shared/esetek/            az esetek Python-szkriptjei és referenciaértékei (JSON, CSV)
_shared/scripts/           ábrafordítás, kártyagyűjtés, gyakorlatoldal-generálás, kereszthivatkozás-javítás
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
- **Új kiadás menete:** (1) a `CITATION.cff` `version` és `date-released` mezőjének és a `_shared/latex/preamble.tex` `\peverzio` sorának frissítése; (2) `./kiadas.sh`; (3) a változások feltöltése; (4) új GitHub Release (például `v2.0.0`).

## Források és köszönetnyilvánítás

A könyv Scott E. Page *Model Thinking* kurzusából indult, és jóval szélesebb lett annál: bekerült a rendszermérnöki, az operációkutatási és a komplex rendszerek szemlélete is. A stílust Mikael Krogerus és Roman Tschäppeler *The Decision Book* című kötete ihlette; ezért kezdődik minden módszer egy ábrával. A könyv szövege, ábrái, esetei és számításai új munka; a források a fejezetek hivatkozásaiban és az [irodalomjegyzékben](https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/irodalom.html) szerepelnek. A személyes köszönetnyilvánítás a tankönyv előszavában olvasható.

## Hibajelzés, javaslat

A webkönyv minden oldalán „Hiba vagy javaslat bejelentése” hivatkozás található; ez a tároló [Issues](https://github.com/ComplexSystemsIntelligence/modellalapu-donteshozas/issues) felületére visz.

## Licenc

A könyvek szövege és ábrái: [CC BY-NC-SA 4.0](LICENSE). A programkód (alkalmazások, notebookok, munkafüzet-generátorok, szkriptek, szűrők): [MIT](LICENSE-CODE). A betűkészletek: SIL Open Font License 1.1.

## Hivatkozás

```bibtex
@book{abonyi2026modellalapu,
  author    = {Abonyi, János},
  title     = {Modellalapú döntéshozatal: gondolkodási eszközök, többkritériumos módszerek és interaktív gyakorlatok},
  publisher = {Pannon Egyetem},
  address   = {Veszprém},
  year      = {2026},
  edition   = {2.1.0},
  doi       = {10.5281/zenodo.24646794},
  url       = {https://complexsystemsintelligence.github.io/modellalapu-donteshozas/}
}
```

A [10.5281/zenodo.24646794](https://doi.org/10.5281/zenodo.24646794) DOI mindig a legújabb kiadásra mutat; az egyes kiadások saját DOI-ja a Zenodo-rekord változatlistájában található (a 2.0.0-s kiadásé a könyv PDF-jeivel [10.5281/zenodo.25566151](https://doi.org/10.5281/zenodo.25566151), az 1.1.0-sé [10.5281/zenodo.24646795](https://doi.org/10.5281/zenodo.24646795)).
