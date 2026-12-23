"""A Döntés közben gyakorlókötet oldalainak döntési helyzetei és gyakorlatai.

Minden oldal egy nyitóhelyzettel indul (G[n]["nyito"]: cím, szöveg), majd 3–6 gyakorlat következik
(G[n]["gyak"]): mindegyikben a döntési helyzet, a teendő az alkalmazásban, a munkafüzetben vagy a
notebookban, és az eredmény értelmezése. A tanulási célokat, a mintapromptokat, az ellenőrző szempontokat
és az önellenőrző kérdéseket a muhely_tartalom.py adja. A muhelyek.py ebből állítja elő az oldalakat."""

G = {}


def gy(cim, helyzet, teendo, ertelmezes):
    return dict(cim=cim, helyzet=helyzet, teendo=teendo, ertelmezes=ertelmezes)


# ---------------------------------------------------------------- 1. fejezet
G[1] = dict(
    nyito=("Három jelentés ugyanarról a kérdésről",
           "Kedd reggel három anyag fekszik előtted ugyanarról a beszerzésről. A pénzügy a legolcsóbb gépet javasolja, "
           "a csapatvezető a legkönnyebbet, az informatika a négy év alatt legkevesebbe kerülőt. Mindhárom anyag gondosan "
           "számol, mégis mást ajánl. Ebben a gyakorlatban azt tanulod meg, hogyan kérdezz rá arra, melyik modell melyik "
           "kérdésre felel, mit hagy el, és melyik feltevésén múlik a javaslata."),
    gyak=[
        gy("Egy válság, három magyarázat",
           "Egy vezetői továbbképzésen a kubai rakétaválságot elemzitek. A csoport fele szerint a zárlat a hidegfejű "
           "mérlegelés eredménye volt, a másik fele szerint a szervezetek rutinjai és a vezetők alkuja alakították a kimenetet.",
           "Az **F01** nézetben válaszd ki mindhárom kérdésnél azt a modellt, amely szerinted a legjobban magyarázza a "
           "történteket, majd olvasd el, mit lát meg és mit hagy el a másik kettő.",
           "Mindhárom modell más kérdésre felel. Az egységes, racionális szereplő modellje jól megmagyarázza, miért a zárlat "
           "nyert a légicsapással szemben, de nehezen azt, miért nem álcázták a szovjetek a bázisokat. Ezt a szervezeti "
           "rutinok modellje érti meg: a végrehajtók a bevett eljárásaikat követték. A megegyezés tartalmát pedig a "
           "vezetők közötti alku formálta. A vezetői tanulság: egy magyarázat elfogadása előtt kérdezd meg, melyik kérdésre felel."),
        gy("Laptopok négy évre",
           "A tanácsadó csapat vezetőjeként öt laptop közül kell választanod. A pénzügyi, a használati és a négyéves "
           "nézőpont más-más gépet ajánl, és a vitában mindenki a saját táblázatát védi.",
           "A **K00** nézetben előbb rögzítsd a saját választásodat, aztán válts a három nézőpont között. Végül a négyéves "
           "nézőpontban állítsd az idő előtti csere esélyét 50%-ról 20%-ra.",
           "A három nézőpont három különböző gépet ad: a legolcsóbb az L2, a hordozható jelöltek közül az L3 a legjobb, a "
           "négyéves költség szerint pedig az L5 (290 ezer Ft). A csereesély 20%-ra csökkentésekor a sorrend eleje L5 (290), "
           "L2 (320), L1 (370) lesz: az L1 előrelép, mert csak az ő teljesítménye van 70 pont alatt. A döntés tehát egy "
           "durva becslésen múlik; ha a csapat vitatkozik, erről a feltevésről érdemes adatot szerezni, nem a táblázatokról."),
        gy("Meddig érvényes a tavalyi előrejelzés?",
           "Az értékesítési igazgató a jövő évi keretet a tavalyi forgalom 1,05-szörösére tervezi. A pénzügyi vezető azt kérdezi "
           "tőled, mi történik, ha a vásárlói kör megváltozik.",
           "A **D17** nézetben kapcsold ki egyenként a feltevéseket, és figyeld, melyiknél válik érvénytelenné az előrejelzés. "
           "Írj minden feltevés mellé egy jelzőszámot, amely időben jelezné, hogy már nem áll.",
           "Ha a vásárlói kör vagy a versenytársak kínálata megváltozik, a szorzóra épülő előrejelzés elveszíti az alapját, "
           "és újra kell vizsgálni. A feltevéslista igazi haszna az, hogy megmondja, *mikor* kell hozzányúlni a modellhez. "
           "Jó jelzőszám például az új vásárlók aránya a havi forgalomban, a fő versenytárs árlistájának változása vagy a "
           "decemberi forgalom aránya. A jelzőszám nélküli feltevés csak remény."),
        gy("Ugyanaz az adat, három kép",
           "A minőségügyi vezető a reklamációkat táblázatban, oksági hálóban és idősoron is bemutatja. Az igazgatóság "
           "egyetlen ábrát kér a döntéshez.",
           "A **D52** nézetben hasonlítsd össze a három nézetet: mit mutat meg és mit hagy el a táblázat, a hálózat és az idősor?",
           "A táblázat az okok gyakoriságát és súlyát veti össze, de elrejti, hogyan függnek egymástól. A háló az okok "
           "kapcsolatait mutatja, a súlyukat kevésbé. Az idősor a romló trendet és a kéthetes hullámzást láttatja, a "
           "mechanizmust viszont nem. Egyetlen ábra csak akkor elég, ha a kérdés egyértelmű: „mi a leggyakoribb ok?” – "
           "táblázat; „hol avatkozzunk be?” – háló; „romlik-e a helyzet?” – idősor."),
        gy("Hol érdemes kezdeni a tanulást?",
           "Új vezetői szerepben vagy, és a tankönyv módszerei közül néhányat már a következő hetekben használnál. "
           "Nem fér bele minden.",
           "A **D29** nézetben helyezd el a módszereket aszerint, mennyi erőfeszítést kívánnak és mennyi hasznot hoznak a "
           "saját munkádban, majd fogalmazz meg egy kéthetes tanulási lépést a gyors haszon mezőből.",
           "A térkép nem a módszerek általános rangsora, hanem a te munkád képe. A gyors haszon mezőjébe azok kerülnek, "
           "amelyeket kis befektetéssel már a következő döntésednél kipróbálhatsz (például a helyzetlapot vagy a "
           "feltevéslistát). A nagy befektetést kívánó, nagy hasznú módszerekre tudatosan tervezz időt; a kis hasznúakat "
           "nyugodtan halaszd el."),
    ])

# ---------------------------------------------------------------- 2. fejezet
G[2] = dict(
    nyito=("A bérlet lejár, a vita még el sem kezdődött",
           "A cég flottabérlete hat hónap múlva lejár. Az ügyvezető egy mondatban kérdezi, mi legyen a következő öt évben, "
           "a flottafelelős már árajánlatokat gyűjt, a dolgozók pedig a töltőpontokról vitatkoznak. Mielőtt bárki "
           "pontozni kezdene, a feladatot kell rendesen megfogalmazni: ki dönt, mikorra, mi a cél, mi a kötelező korlát, "
           "és mi nem tartozik ide. Ebben a gyakorlatban helyzetlapot készítesz, megkeresed a legkésőbbi még biztonságos "
           "döntési pontot, és a korábbi tapasztalatot is beviszed a mostani döntésbe."),
    gyak=[
        gy("Az első vázlat hiányai",
           "A flottafelelős elküldi a helyzetlap első vázlatát. A döntési kérdés, a határidő és a célok szerepelnek benne, "
           "de valami még hiányzik, mielőtt az ügyvezető elé kerülhet.",
           "Becsüld meg, hány mező üres a tízből, majd a **K01** nézetben töltsd be a CASE02 mintáját, és egészítsd ki a hiányzó mezőket.",
           "Három mező üres: az érintettek, a hiányzó információ és a rendszerhatár. Ez nem véletlen: ezeket a mezőket "
           "hagyjuk ki a legkönnyebben, mert a kérdés megfogalmazásakor még senki sem vitatkozik róluk. Később viszont "
           "éppen ezek okozzák a legtöbb meglepetést: egy kihagyott érintett a végrehajtásnál szól közbe, egy kimondatlan "
           "rendszerhatár miatt pedig a vita közben észrevétlenül tágul a feladat."),
        gy("Célokból mérhető szempontok",
           "Az ügyvezető három célt fogalmazott meg: alacsony ötéves költség, kis kibocsátás, megbízható szolgáltatás. "
           "A beszerzésnek viszont számok kellenek.",
           "Bontsd a három célt mérhető kritériumjelöltekre mértékegységgel és iránnyal, és nézd meg a **K01** nézet célfáját.",
           "A „megbízható szolgáltatás” legalább két szempontra bomlik: a kiesett napokra (nap/év, kisebb a jobb) és a "
           "szervizpontok elérhetőségére (darab, több a jobb). Ha egy szempontnak nincs mértékegysége, a vitában mindenki "
           "mást fog érteni rajta. Ha két jelölt ugyanazt méri, például a vételár és az ötéves költség egy része, az egyiket "
           "el kell hagyni, különben a modell kétszer számolja ugyanazt."),
        gy("Kit, mikor, hogyan vonjunk be?",
           "A dolgozói képviselő szerint a sofőröket meg sem kérdezték, a pénzügyi igazgató viszont attól tart, hogy a "
           "széles egyeztetés hónapokra elhúzza a döntést.",
           "Az érintetti térképen helyezd el az érintetteket befolyás és érintettség szerint, és indokold mindegyiknél a "
           "bevonás módját.",
           "A nagy befolyású és erősen érintett csoportokat (gazdasági igazgató, flottafelelős) a döntés részeseivé kell "
           "tenni; a kevésbé befolyásos, de erősen érintett sofőröktől véleményt kell kérni, mert ők ismerik a "
           "napi használatot. A térkép nem a hízelgés eszköze: azt mutatja meg, kinek a hiányzó tudása vagy ellenállása "
           "veszélyezteti a döntést, és ehhez igazítja a ráfordítást."),
        gy("A legkésőbbi biztonságos döntési pont",
           "A bérlet a 24. héten jár le, az új flotta beszerzése 10 hétig tart. Az ügyvezető azt kérdezi, ráér-e még a döntés.",
           "A **D10** nézetben mozgasd a döntés hetét, és keresd meg a legkésőbbi pontot, amely még belefér a beszerzési átfutásba.",
           "A 14. hét a legkésőbbi biztonságos pont: utána a vásárlás vagy az új bérlet már nem valósítható meg a lejáratig, "
           "és csak a drágább átmeneti megoldások maradnak. A várakozás tehát nem semleges: ingyen több információt ad, "
           "de lehetőségeket zár ki. A jó kérdés nem az, hogy „ráérünk-e”, hanem az, hogy mit veszítünk minden további héttel."),
        gy("Mit tanultunk a legutóbbi beszerzésből?",
           "Öt éve is volt flottadöntés. Akkor alulbecsülték a futásteljesítményt, és kiderült, hogy a szerviz elérhetősége "
           "fontosabb, mint gondolták.",
           "A **D24** nézetben rögzítsd a korábbi döntés idővonalát és két tanulságát, majd döntsd el, mely feltevéseket "
           "viszed át a mostani helyzetlapra.",
           "A korábbi tapasztalat akkor ér valamit, ha feltevésként vagy szempontként bekerül az új helyzetlapba: a "
           "futásteljesítményt most mérésből kell becsülni, és a szervizpontok száma önálló kritérium lesz. A tanulság, "
           "amely csak egy beszámolóban szerepel, a következő döntésnél nem segít."),
        gy("A saját döntésed helyzetlapja",
           "Te is hozol most egy döntést, amely pár héten belül esedékes: egy beszerzést, egy új munkatárs felvételét "
           "vagy egy szolgáltatás bevezetését.",
           "Az **E02** munkafüzetben töltsd ki a helyzetlapot a saját döntéseddel; a *Számítás* lap jelzi a hiányzó elemeket.",
           "Ha a munkafüzet hiányt jelez, ne töltsd ki találgatással: írj a mezőbe tisztázó kérdést, és nevezd meg, kitől "
           "kapod meg a választ. Egy őszintén jelölt hiány többet ér egy szépen kitöltött, de kitalált mezőnél, mert "
           "megmutatja, hol kell még információt szerezni a döntés előtt."),
    ])

# ---------------------------------------------------------------- 3. fejezet
G[3] = dict(
    nyito=("Ugyanaz a szám, másképp elmondva",
           "Két tanácsadó ugyanazt az átszervezési tervet mutatja be. Az egyik azt mondja, „két telephelyet biztosan "
           "megmentünk”, a másik azt, hogy „négy telephely biztosan bezár”. A vezetői csapat az első előadás után a biztos "
           "megoldást, a második után a kockázatosat választaná. Ebben a gyakorlatban saját magadon próbálod ki a "
           "keretezés és az elsüllyedt költség hatását, és megtanulod, hogyan védd meg a döntést az önigazolástól."),
    gyak=[
        gy("Hat telephely sorsa",
           "Egy vállalatcsoport hat telephelyét fenyegeti bezárás. Két mentőprogram közül kell választanod; ugyanazt a "
           "helyzetet egyszer nyereségként, egyszer veszteségként írják le.",
           "Az **F03** nézet első lapján válassz mindkét keretben, majd számold ki a programok várható értékét.",
           "A várható érték mindkét keretben azonos: az A és a B program is átlagosan két telephelyet ment meg (2, illetve "
           "6/3), és a C és a D program is (6 − 4, illetve 6/3). Ha a nyereségkeretben a biztosat, a veszteségkeretben a "
           "kockázatosat választottad, a megfogalmazás döntött helyetted. Vezetőként ezért mindkét keretben érdemes "
           "elmondatni ugyanazt a javaslatot, mielőtt dönteni kezdesz."),
        gy("Befejezzük a félig kész projektet?",
           "Az X projektbe eddig 40 millió forintot fektettetek. A befejezés még pénzbe kerül, és közben felmerült egy "
           "másik, Y projekt is. A projektvezető szerint „kár lenne veszni hagyni, amit eddig beletettünk”.",
           "Az **F03** nézet második lapján döntsd el, befejezed-e X-et, majd rejtsd el az eddigi ráfordítást, és dönts újra.",
           "Y a jobb választás: a nettó haszna +5 millió Ft, X befejezéséé −5 millió Ft. A 40 millió forint elsüllyedt "
           "költség: egyik döntés sem hozza vissza, ezért a választás szempontjából közömbös. Ha a rejtett ráfordítással "
           "másképp döntöttél, az eddigi befektetés húzott vissza. A jó kérdés mindig az, mi éri meg *innen* nézve."),
        gy("Amikor a csapat nem használja az új eszközt",
           "Fél éve vezettetek be egy projektmenedzsment-eszközt, de a csapat alig használja. A vezető újabb képzést és "
           "licencet rendelne, mert „a csapat még nem tanulta meg”.",
           "A **D15** nézetben vizsgáld meg mindhárom feloldási utat, és fogalmazz meg egy előre vállalt, mérhető kilépési "
           "pontot egy saját, folyamatban lévő döntésedhez.",
           "Ha a vélekedés igazodik a cselekvéshez („adni kell neki időt”), a feszültség csökken, de a költség nő, a tanulság "
           "pedig elmarad. Ha a mentegetőzés győz („a többi eszköz is ilyen lett volna”), a következő választásnál ugyanez "
           "ismétlődik. A mérhető kilépési pont (hat hét múlva legalább 70%-os használati arány) a felülvizsgálatot előre "
           "vállalt lépéssé teszi, így a váltás nem kudarc, hanem a terv része."),
        gy("Visszajelzések a prezentációdról",
           "Bemutattad a javaslatodat az igazgatóságnak. Három visszajelzést kaptál, és ezek részben ellentmondanak a "
           "saját megítélésednek.",
           "A **D50** nézetben rögzíts legalább három visszajelzést egy saját munkádról, és olvasd el a javasolt következő lépéseket.",
           "Ahol a visszajelzés legfeljebb egy ponttal tér el a saját megítélésedtől, a képed valószínűleg pontos. A nagy "
           "eltérés nem ítélet, hanem kérdés: tisztázó kérdéssel („melyik résznél érezted ezt?”) vagy egy harmadik nézőpont "
           "bevonásával derül ki, hogy a munkáddal vagy a megítéléseddel van-e gond. A visszajelzésből így következő lépés "
           "lesz, nem sértődés."),
        gy("Elvárások, amelyek gyorsabban nőnek az eredményeknél",
           "Egy jól teljesítő csapatban mégis romlik a hangulat. A vezető szerint az eredmények javulnak, a csapat szerint "
           "„soha semmi sem elég”.",
           "A **D25** nézetben keresd meg azt a beállítást, ahol a saját vagy a külső elvárás és az eredmény közötti rés "
           "tartósan nyílik, és fogalmazz meg hozzá egy tisztázó kérdést.",
           "Ha az elvárás évente gyorsabban nő, mint az eredmény, a rés akkor is nyílik, ha az eredmény javul. Az "
           "elégedetlenség ilyenkor nem a teljesítményből, hanem az elvárások üteméből fakad. A tisztázó kérdés ezért nem "
           "az, hogy „miért nem jobb az eredmény?”, hanem az, hogy „mihez mérjük, és ki emeli a mércét?”."),
    ])

# ---------------------------------------------------------------- 4. fejezet
G[4] = dict(
    nyito=("Három ötlet helyett százharminc",
           "Egy képzési és tanácsadó cég új továbbképzést tervez. Az első megbeszélésen három ötlet hangzik el, és a "
           "csapat azonnal vitatkozni kezd, melyik a legjobb. Pedig a lehetőségek tere sokkal nagyobb: négy tulajdonság "
           "négy, négy, három és négy változata 192 kombinációt ad. Ebben a gyakorlatban morfológiai táblával feltárod a "
           "teret, összeférhetőségi szabályokkal szűkíted, és érdemben eltérő rövidlistát állítasz össze, mielőtt bárki "
           "pontozni kezdene."),
    gyak=[
        gy("Mennyi marad a 192-ből?",
           "A négy tulajdonság (célcsoport, csatorna, időzítés, támogatás) minden változata szóba jöhet, de négy szabály "
           "kizár néhány értelmetlen párosítást, például a jelenléti esti képzést.",
           "Becsüld meg, hány kombináció marad a négy szabály után, majd ellenőrizd a **D08a** nézetben. Kapcsold ki "
           "egyenként a szabályokat: melyik zár ki a legtöbbet?",
           "A 192 kombinációból 130 marad. A legtöbbet a „vállalati csapatoknak csak munkaidős blokk” szabály zárja ki: "
           "önmagában 32 kombinációt, és ebből 26-ot csak ő. Érdemes rákérdezni, valóban kötelező-e ez a szabály: ha csak "
           "megszokás, a feloldása 26 új lehetőséget nyit meg. A szabályok tehát nemcsak szűkítenek, hanem megmutatják, "
           "melyik korlát a legdrágább."),
        gy("Érdemben eltérő rövidlista",
           "Az igazgató három jelöltet kér a következő megbeszélésre. A csapat három nagyon hasonló, vállalati csapatoknak "
           "szóló változatot hozna.",
           "Adj hozzá a **D08a** nézetben egy saját tulajdonságváltozatot, és válassz ki három jelöltet, amelyek legalább "
           "három tulajdonságban eltérnek egymástól.",
           "Ha a három jelölt alig tér el, a pontozás csak a részletekről dönt, a valódi választás elmarad. Az érdemben eltérő "
           "rövidlista a tér különböző részeit képviseli: így derül ki, hogy a célcsoport, a csatorna vagy a támogatás "
           "módja számít-e igazán. Ha a pontozás után egy jelölt kiemelkedik, a környezetében érdemes további változatokat keresni."),
        gy("Új változat a régi tanfolyamból",
           "A cég régi, jelenléti tanfolyama évek óta stagnál. A marketingvezető szerint „valami újat kellene kitalálni”, "
           "de senki sem tudja, hol kezdje.",
           "A **D08b** nézetben a SCAMPER legalább három kérdésével fogalmazz meg új változatot a kiinduló tanfolyamhoz, "
           "majd nézd meg, sért-e valamelyik összeférhetőségi szabályt.",
           "A SCAMPER kérdései (helyettesítés, kombinálás, adaptálás, módosítás, más célra használás, elhagyás, átrendezés) "
           "rendszerezett kérdezés, nem ihlet. Ha az új változat szabályt sért, két út van: elveted, vagy megvizsgálod, "
           "valódi-e a szabály. Egy jó ötlet gyakran éppen azért új, mert egy kimondatlan korlátot hagy figyelmen kívül."),
        gy("Valódi vagy csak megszokott korlát?",
           "A képzési igazgató hat korlátot sorol fel, köztük azt, hogy „minden csoport legalább 15 fős”, és hogy „az "
           "oktatók csak egyetemi alkalmazottak lehetnek”.",
           "A **D32** nézetben különítsd el a forrással alátámasztott és a forrás nélküli korlátokat, és írd le, milyen új "
           "megoldási út nyílik a feloldásukkal.",
           "A forrással alátámasztott korlát (például egy akkreditációs szabály) kötelező; a forrás nélküli többnyire "
           "megszokás. A 15 fős minimum feloldása kiscsoportos, mentoráló változatot, az oktatói kör bővítése ipari "
           "gyakorló szakemberek bevonását teszi lehetővé. A kilenc pont feladat tanulsága itt is érvényes: a legerősebb "
           "korlát az, amelyet senki sem mondott ki."),
        gy("Hat szemszög egy ötletről",
           "A projektalapú, munkaidős továbbképzés ötlete megosztja a csapatot: az egyik fele lelkes, a másik csak a "
           "kockázatokat látja, és a megbeszélés körben forog.",
           "A **D48b** nézetben gyűjts legalább két kérdést vagy érvet mind a hat gondolkodási szemszögből.",
           "A szemszögek váltogatása szétválasztja a tényeket, az érzéseket, a kockázatokat, az előnyöket, az új változatokat "
           "és a folyamat irányítását. A vita így nem arról szól, ki a pesszimista, hanem arról, hogy mindenki végigmegy "
           "ugyanazokon a kérdéseken. Ha egy szemszögből nem jut eszedbe semmi, ott van a legnagyobb vakfoltod."),
    ])

# ---------------------------------------------------------------- 5. fejezet
G[5] = dict(
    nyito=("Huszonkilenc óra munka, huszonhárom óra idő",
           "Egy fiatal projektvezető hétfő reggel összeírja a heti teendőit. A lista hosszú, a naptár már félig tele "
           "van megbeszélésekkel, és pénteken egy határidő is lejár. Ebben a gyakorlatban a feladatokat fontosság és "
           "sürgősség szerint rendezed, összeveted a valódi kapacitással, pontosítod a homályos célokat, és saját adatokon "
           "méred meg, a feladatok mekkora része hozza az eredmény nagyobbik részét."),
    gyak=[
        gy("Belefér-e a hét?",
           "A CASE05 projektvezetője minden feladatot elhelyezett a fontosság–sürgősség táblában. Úgy gondolja, ha a nem "
           "fontos feladatokat elhagyja, minden belefér.",
           "Tippeld meg, hány óra hiányzik a hétből az alsó sor elhagyása után, majd ellenőrizd a **D01** nézetben. Oszd el "
           "a feladatokat a napokra, és döntsd el, mi tolódik a jövő hétre.",
           "Hat óra hiányzik: a két fontos mező együtt 7 + 22 = 29 órát kér, a kapacitás 23 óra. A tábla tehát rendez, de "
           "nem ellenőrzi, hogy a rendezett feladatok beférnek-e az időbe. A halasztásról a határidők és a tartalék alapján "
           "kell dönteni, és ezt a döntést ki kell mondani, különben a hét végén magától történik meg."),
        gy("Váratlan sürgős feladat",
           "Szerda délben az ügyfél egy négyórás feladatot kér holnapra. A projektvezető már amúgy is túlterhelt.",
           "A **D01** nézetben add hozzá a sürgős feladatot, és rendezd át a hetet.",
           "Az új feladat a hiányt tíz órára növeli, ezért valami biztosan kiesik. A kérdés nem az, hogy belefér-e, hanem az, "
           "hogy mit cserélsz el érte: egy halasztható fontos feladatot, egy megbeszélést vagy a tartalékot. Ha nincs "
           "tartalék, minden váratlan kérés egy fontos, de nem sürgős feladatot szorít ki, és éppen ezek a feladatok "
           "viszik előre a hosszabb távú célokat."),
        gy("Homályos célból mérhető cél",
           "Az éves értékelésen a munkatársad azt írja célként: „jobban akarok beszélni angolul”. Te vagy a vezetője.",
           "A **D05** nézetben pontosítsd a célt a négy kérdéssel, a **D06** nézetben pedig rendezz egy saját dilemmát a "
           "két lehetőség és a mögöttük álló erők szerint.",
           "A pontosított cél kiinduló állapotot, elérendő állapotot határidővel, következő lépést és ellenőrző jelet "
           "tartalmaz (például egy szabványos nyelvi szint elérését egy megnevezett vizsgán). A dilemmában a „gumikötél” azt "
           "a tényezőt mutatja meg, amelyről hiányzik az információ: erről kell adatot szerezni, mielőtt döntesz."),
        gy("Mi viszi a lendületet, és mi fékez?",
           "Egy hónap után úgy érzed, a munkád egy része unalmas, egy része pedig túl nehéz. Szeretnél változtatni, de nem "
           "tudod, hol kezdd.",
           "A **D13**, a **D20** és a **D23** nézetben készíts önreflexiós profilt, és fogalmazz meg egy kipróbálható változtatást.",
           "Ahol a kihívás nagyobb a készségnél, bontsd kisebb lépésekre a feladatot vagy kérj segítséget; ahol kisebb, emeld "
           "a mércét. Az *akarom–tudom–kell* táblában az „akarom, de még nem tudom” sorok a fejlődési jelöltek, a „kell, de "
           "nem akarom” sorok az átszervezési jelöltek. A profil nem diagnózis, hanem egy kipróbálható változtatás kiindulópontja."),
        gy("Tényleg a feladatok 20%-a hozza az eredmény 80%-át?",
           "A vezetői coach szerint a feladataid 20%-a adja az eredmény 80%-át, ezért a többit el kell hagyni. Ellenőrizni szeretnéd.",
           "A **D36** nézetben add meg tíz-tizenkét feladatod becsült hozzájárulását egy célhoz, és olvasd le, a feladatok "
           "hány százaléka adja az eredmény 80%-át.",
           "Ha mondjuk a feladatok 40%-a kell a 80%-hoz, a hozzájárulás kevésbé koncentrált, mint a 20/80 szabály sugallja, "
           "és a „többi” elhagyása komoly veszteséggel járna. A szabály tapasztalati megfigyelés, nem törvény: a saját adat "
           "mondja meg, mennyire koncentrált a munkád, és hol érdemes valóban egyszerűsíteni."),
        gy("A saját heti terved",
           "A jövő hetedet tervezed. Tudod, hogy a naptárad nagy részét mások töltik ki, és szeretnéd, ha legalább a fontos "
           "feladataid helyet kapnának.",
           "Az **E05** munkafüzetben készítsd el a saját heti tervedet; a *Számítás* lap jelzi a túlterhelt napokat.",
           "Ha a munkafüzet túlterhelt napot jelez, ne a tervet szépítsd: csökkentsd a vállalást, vagy tégy át egy feladatot "
           "egy másik napra. A jó heti terv tartalékot is tartalmaz, mert a hét közben érkező kérések nem kérdezik meg, van-e "
           "rájuk időd."),
    ])

# ---------------------------------------------------------------- 6. fejezet
G[6] = dict(
    nyito=("Stratégiai nap a hegyekben",
           "A vezetői csapat két napra elvonul stratégiát alkotni. Az első délelőtt negyven cetli kerül a SWOT-táblára, "
           "délután valaki felrajzolja a termékek portfóliómátrixát, és a vita arról szól, melyik termék „fejőstehén”. "
           "Estére sok ábra készül, de egyetlen döntés sem. Ebben a gyakorlatban a stratégiai ábrákat döntési eszközzé "
           "teszed: az állításokat bizonyítékhoz kötöd, a mátrixok tengelyeinek feltevéseit megvizsgálod, és a "
           "portfóliótérképből megengedett csomagot állítasz össze."),
    gyak=[
        gy("Cetlik helyett bizonyítékok",
           "A SWOT-táblán az áll, hogy „erős szervizhálózat” és „szigorodó szabályozás”. A pénzügyi igazgató megkérdezi: "
           "honnan tudjuk?",
           "A **D02** nézetben rögzíts legalább hat állítást bizonyítékkal, és vezess le egy erősségre és lehetőségre (SO), "
           "valamint egy gyengeségre és veszélyre (WT) épülő alternatívát.",
           "A bizonyíték nélküli állítás véleménynek számít, és nem lehet rá stratégiát építeni. A „9 szervizpont a régióban” "
           "ellenőrizhető erősség, az „erős szervizhálózat” nem. A SWOT igazi haszna a párosításban van: egy SO-alternatíva "
           "az erősséget a lehetőségre fordítja, egy WT-alternatíva a gyengeséget védi a veszélytől. Ha egy cetliből nem "
           "következik alternatíva, a táblán marad, de a döntésben nincs szerepe."),
        gy("Fejőstehén vagy kutya?",
           "A termékmenedzser szerint a régi szolgáltatásotok „kutya”, ezért ki kell vezetni. Az értékesítési vezető "
           "szerint „fejőstehén”, mert stabil bevételt hoz.",
           "A **D03** nézetben helyezd el a termékeket a relatív piaci részesedés és a piaci növekedés szerint, keresd meg "
           "a mezőhatárokat, majd próbáld ki a tengelycserét.",
           "A mezők elnevezése és ajánlása a két eredeti tengely közgazdasági feltevéseiből következik: a nagy részesedés "
           "költségelőnyt, a gyors növekedés befektetési igényt jelent. Ha a tengelyeket elégedettségre és fejlesztési "
           "igényre cseréled, a „fejőstehén” szónak nincs többé értelme. A vita tehát gyakran nem a termékről, hanem arról "
           "szól, ki milyen tengelyen gondolkodik. A mezőhöz tartozó kérdés (például: mire fordítsuk a termelt pénzt?) többet "
           "ér az elnevezésnél."),
        gy("Nyolc projekt, két keret",
           "A fejlesztési igazgató nyolc projektjavaslatot kapott. A költségkeret 12 egység, a munkaóra-keret 15 egység, és "
           "a projektek nem függetlenek: a P4 csak a P2-vel együtt indulhat, a P1 és a P7 kizárja egymást.",
           "A **D04** nézetben állíts össze egy megengedett csomagot a CASE03 projektjeiből, és vesd össze a 13. gyakorlat optimumával.",
           "A térképen a legnagyobb buborékok csábítóak, de a csomag megengedettsége az *együttes* erőforrásigénytől és a "
           "függőségektől múlik. A csak eredményértéket maximalizáló optimum a P2 + P3 + P4 + P5 csomag (eredmény 33, "
           "fenntarthatóság 16), amely mindkét keretet pontosan kimeríti. Ha a te csomagod ettől elmarad, nézd meg, "
           "melyik projektet választottad egyedi vonzereje miatt, holott a társaival együtt nem fér bele."),
        gy("Hol áll a márkánk?",
           "A marketingcsapat két pozicionálási térképet mutat: az egyiken a márkátok a „prémium” csoportban van, a másikon "
           "a „hétköznapi” csoportban.",
           "A **D19** nézetben keress két tengelypárt, amelyeken a márkák csoportosítása eltér.",
           "A pozicionálási térkép két tengelyt választ ki a sok lehetséges közül, és ezzel előre eldönti, mi számít "
           "hasonlóságnak. Ha a csoportosítás a tengelypárral együtt változik, akkor a térkép nem a piacot, hanem a "
           "kiválasztott szempontokat mutatja. A döntéshez azt a tengelypárt kell választani, amely a vásárlók tényleges "
           "választását magyarázza, és ezt adatból kell igazolni."),
        gy("Üres terület: rés vagy szakadék?",
           "A térképen van egy üres terület: alacsony ár, magas szolgáltatási szint. A vezérigazgató szerint ez a piaci rés, "
           "ahová azonnal be kell lépni.",
           "A **D46** nézetben különítsd el az igazolt és az igazolatlan keresletű üres területeket. A figyelem és a "
           "tényleges használat különbségét a 20. gyakorlat **D26** nézetében vizsgálhatod meg.",
           "Az üres terület lehet rés, de az is lehet, hogy oka van az ürességnek: ott nincs kereslet, vagy a kombináció "
           "nem fenntartható. Igazolt kereslet nélkül az üres mező hipotézis, nem döntési alap. A következő lépés ezért "
           "egy olcsó próba (előrendelés, kísérleti ajánlat), nem egy nagy befektetés."),
    ])

# ---------------------------------------------------------------- 7. fejezet
G[7] = dict(
    nyito=("Öt ajánlat, egy kötelező feltétel",
           "A flottabeszerzésre öt ajánlat érkezett. Az egyik kiemelkedően olcsó és tiszta, de a hatótávja 180 km, a "
           "sofőrök heti útja pedig 240 km. A beszerzési bizottság egyik tagja szerint „pontozzuk le mindet, majd "
           "kiderül”. Ebben a gyakorlatban megtanulod, hogy a kötelező feltételt előszűrésként kell kezelni, a dominált "
           "jelölteket súlyok nélkül ki lehet zárni, és a Pareto-front megmutatja, mely ajánlatok között van valódi választás."),
    gyak=[
        gy("Aki nem bírja a heti utat",
           "A CASE02 öt jelöltje közül az E a legolcsóbb és a legtisztább, de a hatótávja 180 km. A bizottság egyik tagja "
           "pontozással „büntetné” a rövid hatótávot.",
           "Tippeld meg, hány jelölt marad 300 km-es minimum mellett, majd ellenőrizd a **K02** nézetben. Ezután állítsd a "
           "hiányzó adat jelzőt, és fordítsd meg egy kritérium irányát.",
           "Négy jelölt marad (A, B, C, D); az E kiesik. Ha pontoznánk, kiváló költség- és kibocsátási értékei miatt a "
           "rangsor élére kerülhetne, pedig nem tudja elvégezni a feladatot. A hiányzó adat nem nulla: a nulla a "
           "legrosszabb értéket jelentené, a hiány viszont ismeretlen értéket, amelyet be kell szerezni vagy jelölni kell. "
           "Egy kritérium irányának megfordítása pedig megváltoztatja, ki kit dominál – ezért az irányt minden kritériumnál "
           "kifejezetten rögzíteni kell."),
        gy("Mit jelent az, hogy „ismert”?",
           "Egy rádióadó zenei szerkesztői a dalokat két tengelyen helyezik el: mennyire ismertek és mennyire újszerűek. "
           "A megbeszélés hamar vitába fordul.",
           "A **D16** nézetben helyezd el a dalokat, majd cseréld le az „ismert” tengely definícióját. Hány dal vált térfelet?",
           "Ha a definíció cseréjekor több dal térfelet vált, akkor a vita nem a dalokról, hanem a tengely jelentéséről "
           "szólt. A szubjektív tengelyt ezért mérési szabállyal kell rögzíteni (például: hányszor szólt az elmúlt évben "
           "országos rádiókban), mielőtt bárki elhelyez rajta valamit. Ugyanez igaz a vállalati szempontokra is: a "
           "„rugalmasság” vagy a „megbízhatóság” definíció nélkül mindenkinek mást jelent."),
        gy("Tizenegy ajánlat, hét valódi jelölt",
           "Nóra egy rendezvényhez kért ajánlatokat. Tizenegy ajánlat érkezett ár, minőségi pontszám és szállítási idő szerint.",
           "A **K24** nézetben tippeld meg, hány ajánlat nem dominált, majd kapcsold be az L és az M innovatív ajánlatot. "
           "Melyik korábbi frontajánlatok esnek ki?",
           "Az innováció előtt hét ajánlat nem dominált: A, B, C, E, H, J és K. A többi négy kieshet a súlyok ismerete "
           "nélkül is, mert van nála minden szempontból legalább olyan jó és legalább egyben jobb ajánlat. Az L és az M "
           "bekapcsolása eltolja a frontot: az A, a B, a H és a K dominálttá válik. Az innováció tehát nem egyszerűen új "
           "jelölt, hanem a korábbi átváltások egy részét érvényteleníti."),
        gy("Egy késve érkező ajánlat",
           "Egy nappal a határidő után még egy ajánlat érkezik: 500 ezer forint, 72 pont, 26 munkanap. Nóra azt kérdezi, "
           "érdemes-e egyáltalán foglalkozni vele.",
           "Add meg a **K24** nézetben saját ajánlatként ezt a kombinációt. Rákerül-e a frontra az innováció előtti "
           "tizenegy ajánlat mellett, és melyik ajánlatot dominálja?",
           "Rákerül, mert egyik ajánlat sem dominálja: a H olcsóbb és jobb, de lassabb (28 nap); a gyorsabb ajánlatok (B, E, "
           "J, K) mind drágábbak. Az új ajánlat a D-t (520 ezer Ft, 68 pont, 35 nap) dominálja, amely azonban korábban is "
           "dominált volt, így frontpontot nem szorít ki. A tanulság: egy új ajánlat akkor is bővítheti a választékot, ha "
           "egyetlen korábbi jelöltet sem tesz feleslegessé."),
        gy("A saját kritériumszótárad",
           "A flottabeszerzés előterjesztése előtt a bizottság egységes kritériumszótárt kér: minden szempontnál irány, "
           "mértékegység, mérési szabály és forrás.",
           "Az **E07** munkafüzetben építsd fel a CASE02 kritériumszótárát; az *Ellenőrzés* lap jelzi az előszűrés eredményét.",
           "A szótár akkor jó, ha bárki ugyanazt az értéket kapná ugyanabból az ajánlatból. Ha a munkafüzet szerint az "
           "előszűrés után négy jelölt marad, és a szótárban minden kritériumnak van iránya és mértékegysége, a következő "
           "lépés, az értékfüggvények és a súlyok felvétele már vitatható számokra épül, nem benyomásokra."),
    ])

# ---------------------------------------------------------------- 8. fejezet
G[8] = dict(
    nyito=("Mennyit ér 50 km-rel több hatótáv?",
           "A beszerzési bizottság négy jelöltet hagyott versenyben. Az egyik tag szerint a költség „a legfontosabb”, a "
           "másik szerint a hatótáv, a harmadik szerint mindkettő. Senki sem mondja meg, mennyivel fontosabb. Ebben a "
           "gyakorlatban értékfüggvényt veszel fel horgonyokkal, swing-kérdésekkel súlyokat határozol meg, és megkeresed "
           "azokat a küszöböket, amelyeknél a győztes megváltozik."),
    gyak=[
        gy("A 450 km értéke",
           "A hatótáv legrosszabb elfogadható szintje 200 km, a legjobb 600 km. A D jelölt 450 km-t tud.",
           "Tippeld meg a 450 km lineáris értékét 0–100-as skálán, majd ellenőrizd a **K03** nézetben. Ezután mozgasd a "
           "felezési pontot: melyik jelölt pontszáma változik a legtöbbet?",
           "Lineáris értékfüggvénnyel (450 − 200)/(600 − 200) = 0,625, vagyis 62,5 pont. Ha a felezési pontot lejjebb "
           "viszed (például 350 km-re), azt mondod, hogy az első 150 km többet ér, mint a következő 250: a közepes "
           "hatótávú jelöltek pontszáma nő a legjobban. Az értékfüggvény alakja tehát preferencia, nem technikai részlet, "
           "és ki kell mondani, mielőtt a súlyokról vitatkozni kezdtek."),
        gy("Mennyit ér a legrosszabbtól a legjobbig?",
           "A bizottság tagjai „fontosság” szerint súlyoznának. Te azt javaslod, kérdezzétek meg inkább: melyik javulás ér "
           "többet a legrosszabb szintről a legjobbra?",
           "A **K03** nézet swing-blokkjában add meg a saját swing-pontjaidat, és nézd meg, mennyire térnek el a súlyaid a bázistól.",
           "A swing-súly nem a kritérium általános fontosságát méri, hanem a horgonyok közötti javulás értékét. Ha a "
           "hatótáv horgonyait szélesebbre veszed, ugyanaz a kérdés nagyobb javulásról szól, ezért a súlynak is nőnie kell. "
           "A swing-kérdés a „mi a fontosabb?” vitát egy megválaszolható kérdésre cseréli."),
        gy("Mikor nyer a legolcsóbb?",
           "A bázissúlyokkal a D jelölt áll az első helyen (73,375 pont), az A a második (71,75). A pénzügyi igazgató "
           "szerint a költségnek nagyobb súlyt kell kapnia.",
           "A **K04** nézetben emeld a költség súlyát 0,50-re, és nézd meg, ki nyer. Ezután keresd meg azt a küszöböt, ahol "
           "az A és a D helyet cserél.",
           "0,50-es költségsúlynál az A nyer. A küszöb 0,4409: ennél nagyobb költségsúlynál (a többi súly arányos "
           "újranormálásával) az A megelőzi a D-t. A vezetői kérdés ezért nem az, hogy „melyik a jobb?”, hanem az, hogy "
           "„a költség súlya 0,44 alatt vagy felett van-e?”. Ha a bizottság erről meg tud állapodni, a győztes kérdése "
           "eldőlt; ha nem, a vitát erről a számról kell folytatni."),
        gy("Melyik szempont fordíthatja meg a döntést?",
           "Az igazgatóság azt kérdezi, mennyire biztos az ajánlás. Te megmutatnád, melyik súly változása fordíthatná meg az eredményt.",
           "A **K04** nézetben keresd meg a többi kritérium küszöbét is, és jelöld, melyik esik a vitatható tartományba.",
           "Azok a kritériumok számítanak, amelyeknél a küszöb közel esik a bázissúlyhoz: ott egy kis véleménykülönbség is "
           "megfordíthatja a sorrendet. Ahol a küszöb messze van, vagy nem létezik, a döntés arra a súlyra nem érzékeny. "
           "Az ajánlásban így megnevezhető az a feltétel, amelyen a javaslat múlik."),
        gy("Kézzel is kijön?",
           "Az előterjesztéshez a pénzügy független ellenőrzést kér: a számokat egy második eszközzel is meg kell kapni.",
           "Az **E08** munkafüzetben és az **N08** notebookban számold újra a CASE02 additív értékeit.",
           "A helyes eredmény: A 71,75; B 69,125; C 61,75; D 73,375. Ha valamelyik érték eltér, a hiba szinte mindig a "
           "horgonyokban, egy kritérium irányában vagy a súlyok összegében van. A két eszköz egyezése nem bizonyítja a "
           "preferenciák helyességét, de kizárja a számolási hibát."),
    ])

# ---------------------------------------------------------------- 9. fejezet
G[9] = dict(
    nyito=("Egy kicsit fontosabb, nagyon fontosabb",
           "A beszerzési bizottság nem szeret súlyokat megadni, de páronként szívesen összehasonlítja a szempontokat: "
           "„a gazdaságosság kicsit fontosabb a használhatóságnál”, „a környezet egyformán fontos a gazdaságossággal”. "
           "A gond az, hogy a páros ítéletek ellentmondhatnak egymásnak. Ebben a gyakorlatban páros összehasonlításból "
           "prioritást számolsz, megméred a következetességet, és megkeresed azt az ítéletet, amelyről érdemes újra beszélni."),
    gyak=[
        gy("Egy ítélet megfordul",
           "A bizottság első ítéletsora következetes: a gazdaságosság kétszer olyan fontos, mint a környezet, és négyszer "
           "olyan fontos, mint a használhatóság; a környezet kétszer olyan fontos, mint a használhatóság. A következő "
           "ülésen valaki az utolsó ítéletet megfordítja.",
           "Tippeld meg a CR értékét, ha a harmadik ítéletet (2) megfordítod (1/2), majd ellenőrizd a **K05** nézetben.",
           "A következetes ítéletsor prioritásai 0,571; 0,286; 0,143, a CR pedig 0. A megfordított ítélettel "
           "λmax ≈ 3,217 és CR ≈ 0,187, ami a 0,10-es gyakorlati határ fölött van. Az alkalmazás meg is mutatja, melyik "
           "ítélet tér el leginkább a másik kettőből következő értéktől. Ez nem hibaüzenet, hanem meghívás egy "
           "beszélgetésre: mit gondol valójában a bizottság a környezet és a használhatóság viszonyáról?"),
        gy("Két számítási mód, egy eredmény?",
           "Az elemző sajátvektorral számol, a táblázatkezelőben dolgozó kolléga geometriai átlaggal. A két eredmény "
           "majdnem azonos, és a bizottság nem érti, miért nem pontosan.",
           "A **K05** nézetben hasonlítsd össze a sajátvektoros és a geometriai átlagos prioritásokat következetes és "
           "ellentmondó ítéletek mellett.",
           "Következetes mátrixnál a két módszer pontosan ugyanazt adja. Ellentmondó ítéleteknél kissé eltérhetnek, mert "
           "másképp „simítják ki” az ellentmondást. Ha az eltérés számít a döntésben, az nem a módszer hibája, hanem jel, "
           "hogy az ítéleteket kell tisztázni."),
        gy("A legkisebb javítás",
           "A CR 0,187, és a bizottság elnöke azt kéri, „hozzátok rendbe”. Te nem szeretnéd a számokat addig igazítani, "
           "amíg a mutató szépen nem néz ki.",
           "Keresd meg azt a legkisebb változtatást, amellyel az ellentmondó ítéletsor CR-je 0,10 alá kerül, és fogalmazd "
           "meg, kinek kell erről döntenie.",
           "A környezet–használhatóság ítéletet 1/2-ről 1-re állítva (egy lépés a skálán) a CR 0,046-ra csökken. Ez "
           "azonban csak akkor elfogadható, ha a bizottság valóban így gondolja. Az ítéletek a döntéshozók preferenciáit "
           "fejezik ki; a javításnak a tisztázott preferencián kell alapulnia, nem a mutató kozmetikázásán. A jegyzőkönyvbe "
           "ezért az kerül, hogy ki és miért változtatta meg az ítéletet."),
        gy("A célcsoport súlyai",
           "A CASE02 egyik érintetti csoportja is elvégezte a páros összehasonlítást. A pénzügy azt kérdezi, egyeznek-e a "
           "súlyok a tankönyv referenciaértékeivel.",
           "Az **E09** munkafüzetben és az **N09** notebookban számold ki a célcsoport-mátrix súlyait.",
           "A helyes súlyok 0,429; 0,143; 0,429. Az első és a harmadik kritérium azonos súlya azt jelzi, hogy a csoport "
           "ezeket egyformán fontosnak tartja, a másodikat pedig harmadannyira. Ha a súlyok egyeznek, de a csoport "
           "meglepődik rajtuk, érdemes visszakérdezni: valóban ezt akarták mondani a páros ítéletekkel?"),
    ])

# ---------------------------------------------------------------- 10. fejezet
G[10] = dict(
    nyito=("Közel a legjobbhoz, távol a legrosszabbtól",
           "A tanácsadó cég a flottaválasztást TOPSIS-szal is kiszámolta, és más rangsort kapott, mint a bizottság "
           "súlyozott összege. Az igazgató azt kérdezi, melyiknek higgyen. Ebben a gyakorlatban végigviszed a TOPSIS "
           "lépéseit, megkeresed, mitől tér el az additív rangsortól, és kipróbálod, mi történik, ha egy esélytelen jelölt "
           "is bekerül a versenybe."),
    gyak=[
        gy("Ki lesz az utolsó?",
           "A négy előszűrt jelölt közül a bizottság szerint a C az esélytelen, mert drága. A tanácsadó szerint nem ő az utolsó.",
           "Tippeld meg az utolsó helyet a TOPSIS szerint, majd ellenőrizd a **K06** nézetben.",
           "A TOPSIS sorrendje D > C > B > A: az additív modellben második A itt utolsó, a C pedig második. A TOPSIS ugyanis "
           "vektorral normalizál, és a pozitív, illetve a negatív ideáltól mért távolság arányát nézi; a C a kibocsátásban "
           "és a komfortban közel van az ideálhoz, és ez a geometriában többet nyom, mint a súlyozott összegben. A "
           "módszerválasztás tehát nem semleges: a két módszer másképp méri a jóságot."),
        gy("Mikor egyezik a két rangsor?",
           "Az igazgató azt szeretné, ha a két módszer ugyanazt mondaná, mert akkor „biztos lehetne a dolgában”.",
           "A **K06** nézetben állítsd a súlyokat úgy, hogy a TOPSIS és az additív rangsor megegyezzen. Mit tanulsz ebből "
           "a két módszer feltevéseiről?",
           "Az egyezés elérhető, de csak bizonyos súlyokkal; ez azt mutatja, hogy az eltérés a normalizálás és az "
           "aggregálás különbségéből fakad, nem számolási hibából. Az egyező rangsor nem bizonyíték, hanem egy olyan "
           "pont a súlytérben, ahol a két modell feltevései ugyanarra vezetnek. Ha a döntés csak itt stabil, azt ki kell mondani."),
        gy("Miért előzi meg a C az A-t?",
           "A bizottság egyik tagja nem érti, hogyan kerülhet egy drágább jelölt egy olcsóbb elé, ha a költség a legfontosabb szempont.",
           "A **K06** nézetben válassz kritériumpárt a kétdimenziós képhez, és magyarázd meg, miért kerül a C a TOPSIS-ban az A elé.",
           "A kétdimenziós képen látszik, hogy az A a költségben az ideális ponton van, de a kibocsátásban messze esik "
           "tőle, míg a C több szempontból is közepesen közel van. A TOPSIS euklideszi távolsága a nagy eltérést erősen "
           "bünteti, így az egyetlen nagyon rossz értéket többre számolja, mint a súlyozott összeg. Ez a módszer "
           "tulajdonsága, és akkor jó, ha a döntéshozó valóban így gondolkodik a kiugróan rossz értékekről."),
        gy("Egy esélytelen jelölt felborítja a sorrendet",
           "Az utolsó pillanatban beérkezik egy hatodik ajánlat, az F. Mindenki látja, hogy esélytelen: a B "
           "egyetlen szempontból sem rosszabb nála, és a költség kivételével mindenben jobb.",
           "Az **E10** munkafüzetben és az **N10** notebookban számold újra a közelségeket, és add hozzá az F jelöltet "
           "(12 millió Ft, 200 g/km, 250 km, 8 nap, 7 szervizpont, 60 komfortpont). Mi történik a sorrenddel?",
           "Az eredeti négy jelölt sorrendje D > C > B > A-ról D > B > C > A-ra változik: a B és a C helyet cserél, pedig "
           "az F egyikükkel sem versenyképes. Ez a rangsorfordulás. A TOPSIS normalizálása és ideálpontjai a "
           "jelölthalmazból számolódnak, ezért egy dominált jelölt is elmozdíthatja őket. Rögzített horgonyú additív "
           "modellben ilyen nem fordulhat elő – a két módszer közti választásnál ez is szempont."),
    ])

# ---------------------------------------------------------------- 11. fejezet
G[11] = dict(
    nyito=("Ha egymillió forint még nem különbség",
           "A beszerzési bizottság egyik tagja szerint a súlyozott összeg túl könnyen „kiegyenlít”: egy jelölt egyetlen "
           "nagyon rossz értékét is ellensúlyozhatja a többi. Egy másik tag szerint pedig egymillió forintnyi árkülönbség "
           "ötéves távon még nem számít. Ebben a gyakorlatban a páros fölény módszereivel dolgozol: küszöbökkel mondod "
           "meg, mekkora különbség számít, és megnézed, mikor nem lehet két jelöltet egyáltalán sorba állítani."),
    gyak=[
        gy("Mekkora különbség számít?",
           "A PROMETHEE-modellben a költség preferenciaküszöbe 2 millió Ft: az ennél nagyobb különbség jelent teljes "
           "preferenciát. A pénzügyi igazgató szerint már 1 millió is komoly különbség.",
           "Tippeld meg, változik-e a D és az A sorrendje, ha a küszöböt 2-ről 1 millió Ft-ra csökkented, majd ellenőrizd a **K07** nézetben.",
           "Igen: az A nettó árama 0,1243-ról 0,2021-re nő, és megelőzi a D-t (0,1493). Az A egymillió forintos költségelőnye "
           "a kisebb küszöb mellett teljes preferenciává válik. A küszöb tehát nem technikai beállítás, hanem a döntéshozó "
           "kijelentése arról, mekkora különbség számít – és itt éppen ezen múlik a győztes."),
        gy("Akiket nem lehet sorba állítani",
           "Az igazgatóság egyértelmű rangsort kér, de a PROMETHEE I részleges rangsora néhány párnál nem mond ítéletet.",
           "A **K07** nézetben kövesd a PROMETHEE I részleges rangsorát: mely párok összehasonlíthatatlanok, és miért?",
           "Az A és a D, valamint az A és a B összehasonlíthatatlan: az A erősebben fölényben van a többieken (nagyobb "
           "pozitív áram), de jobban is alulmarad velük szemben (nagyobb negatív áram). Az összehasonlíthatatlanság nem "
           "hiba, hanem információ: azt jelzi, hogy a két jelölt különböző erősségekkel bír, és a választáshoz a "
           "döntéshozónak kell eldöntenie, melyik erősség a fontosabb. A nettó áram ezt elfedi."),
        gy("Mit kell elfogadni ahhoz, hogy a D nyerjen?",
           "A flottafelelős a D jelöltet szeretné, és azt kérdezi, milyen feltételek mellett mondható, hogy a D "
           "„túlszárnyalja” az A-t.",
           "A **K08** nézetben keresd meg azt a konkordancia- és diszkordanciaküszöb-párt, amelynél a D túlszárnyalja az A-t. "
           "Mit kell ehhez elfogadni?",
           "A túlszárnyaláshoz a súlyok elég nagy részének a D mellett kell szólnia (konkordancia), és az A egyetlen "
           "kritériumon sem lehet olyan nagy fölényben, hogy az vétót jelentsen (diszkordancia). Ha ehhez a diszkordancia "
           "küszöbét meg kell emelni, azt kell elfogadni, hogy az A költségelőnye nem elég nagy a vétóhoz. Ezt ki kell "
           "mondani a bizottság előtt, mert ez a döntés valódi feltétele."),
        gy("Független ellenőrzés",
           "A belső ellenőr a PROMETHEE-számítást egy második eszközzel is ellenőrizni akarja.",
           "Az **E11** munkafüzetben és az **N11** notebookban számold újra a nettó áramokat, és ellenőrizd, hogy összegük nulla.",
           "A helyes nettó áramok: A 0,1243; B 0,0132; C −0,2868; D 0,1493; összegük 0. A nulla összeg nem véletlen: minden "
           "páros összehasonlításban az egyik jelölt nyeresége a másik vesztesége. Ha az összeg nem nulla, valamelyik "
           "preferenciafüggvény vagy súly hibás."),
    ])

# ---------------------------------------------------------------- 12. fejezet
G[12] = dict(
    nyito=("Három csoport, három rangsor",
           "A flottadöntésben három érintetti csoport véleménye számít: a pénzügy, a sofőrök és a fenntarthatósági "
           "munkacsoport. Mindhárom más rangsort ad. Az ügyvezető azt kérdezi, kit választott „a csoport”, és mennyire "
           "biztos ez a választás. Ebben a gyakorlatban szavazási szabályokkal összesítesz, megmutatod, hogy a szabály "
           "választása maga is döntés, és megméred, mennyire stabil az első hely a súlyok bizonytalansága mellett."),
    gyak=[
        gy("Ki nyert: a pontozás vagy a párharc szerint?",
           "A három profil rangsora az asztalon van. A pénzügyi igazgató pontozással összesítene, a flottafelelős páronként "
           "nézné, melyik jelöltet tartja jobbnak a többség.",
           "Tippeld meg, ugyanazt a győztest adja-e a Borda-szabály és a Condorcet-összevetés, majd ellenőrizd a **K09** nézetben.",
           "Nem: a Borda-pontszám szerint a D nyer (7 pont, az A 6), a páros összevetésben viszont az A a Condorcet-győztes, "
           "mert két profilban is megelőzi a D-t. A Borda a teljes rangsort pontozza, a Condorcet csak a páronkénti többséget "
           "nézi. A szabályt ezért a szavazás *előtt* kell rögzíteni; ha utólag választják, a választás maga dönti el a győztest."),
        gy("Amikor a többség körbe fut",
           "Egy háromtagú vezetői csapat három telephelyjelöltről vitatkozik. Mindegyik páros szavazásnak van győztese, "
           "a csapat mégsem tud dönteni.",
           "A **K09** nézetben keress olyan rangsor-elrendezést, amelyben a páronkénti többség körbe fut.",
           "Ha az A legyőzi a B-t, a B a C-t, a C pedig az A-t, nincs Condorcet-győztes: a csoport preferenciája nem "
           "tranzitív, pedig minden egyes tag preferenciája az. Ilyenkor a napirend sorrendje dönt (melyik párt szavaztatják "
           "először), ami manipulálható. A vezetői tanulság: ha a vita körbe forog, nem a tagok következetlenek, hanem az "
           "összesítés logikája ad ki ellentmondást."),
        gy("Mennyire biztos a D első helye?",
           "A súlyokról a bizottságban nincs teljes egyetértés; mindenki elfogadja, hogy a bázissúlyok ±30%-kal tévedhetnek.",
           "A **K10** nézetben futtasd a mintavételt ±30%-os és egyenletes súlyokkal. Mennyire robusztus a D első helye?",
           "±30%-os súlybizonytalanság mellett a D a minták 83,2%-ában első. Ez erős, de nem teljes biztonság: minden hatodik "
           "elfogadható súlyrendszerben más nyer. A rangelfogadottság így egy egyszerű mondatot ad az igazgatóságnak: "
           "„a D az esetek mintegy öt hatodában első, és ha nem, általában az A előzi meg”. Egyenletes, teljesen ismeretlen "
           "súlyokkal az első hely bizonytalanabb, mert a súlyokról szóló tudás is érték."),
        gy("Melyik bírálóra figyeljünk?",
           "Öt bíráló pontozott tíz pályázatot. A kuratórium elnöke gyanítja, hogy valamelyik bíráló véletlenszerűen pontoz, "
           "egy másik pedig mintha fordítva értené a skálát.",
           "A **K25** nézetben tippeld meg, melyik bíráló áll legközelebb a konszenzushoz, majd nézd meg az SRD-értékeket "
           "és a véletlen rangsorokkal való összevetést. Ezután válts referenciát.",
           "A B1–B3 szignifikánsan közel áll a konszenzushoz, a B3 a legközelebb. A B5 rangsora (SRD = 27, 54%) nem "
           "különböztethető meg a véletlentől, a B4 (SRD = 48, 96%) szinte fordítva rangsorol. Ez nem ítélet a bírálókról, "
           "hanem kérdés: a B4 talán más szempontot tartott fontosnak, a B5 talán nem ismerte a területet. Ha a referencia "
           "cseréjével (átlag, medián, kihagyásos átlag) a bírálók sorrendje nem változik, a következtetés stabil."),
        gy("A profilok újraszámolása",
           "A kuratórium dokumentációt kér: a profilok rangsorát és a rangelfogadottságot két eszközzel is ki kell számolni.",
           "Az **E12** munkafüzetben és az **N12** notebookban számold újra a profilok rangsorát és a rangelfogadottságot.",
           "A notebook véletlen mintavétele rögzített kezdőértékkel fut, ezért ugyanazt adja: ±30%-nál a D 83,2%-ban első. "
           "A munkafüzet a profilokat és a szavazási szabályokat mutatja képletekkel. Ha a két eszköz ugyanazt mondja, a "
           "jelentésben a számításra hivatkozhatsz, és a vita a súlyokról és a szabályról folyhat, nem a számolásról."),
    ])

# ---------------------------------------------------------------- 13. fejezet
G[13] = dict(
    nyito=("Nyolc jó projekt, pénz legfeljebb ötre",
           "A fejlesztési bizottság elé nyolc projektjavaslat kerül. Mind jó, de a költségkeret és a munkaóra-keret együtt "
           "legfeljebb ötre elég, és néhány projekt egymástól is függ. A bizottság szokása az, hogy a legjobb pontszámú "
           "javaslatokat sorban finanszírozza, amíg a pénz tart. Ebben a gyakorlatban megmutatod, miért nem ez a legjobb "
           "csomag, és két további erőforrás-elosztási feladatot is megoldasz: egy termelési programot és egy feladatkiosztást."),
    gyak=[
        gy("Hány csomag fér bele?",
           "A nyolc projektből 256 csomag állítható össze. A két keret és a két szabály (P4 csak P2-vel, P1 és P7 kizárja "
           "egymást) sokat kizár.",
           "Tippeld meg a megengedett csomagok számát, majd ellenőrizd a **K11** nézetben. Ezután kapcsold ki a függőségi és "
           "a kizárási szabályt: hány csomaggal több lesz megengedett, és változik-e az optimum?",
           "A 256 csomagból 92 megengedett. Az eredményértéket maximalizáló optimum a P2 + P3 + P4 + P5 csomag (eredmény 33, "
           "fenntarthatóság 16), amely mindkét keretet pontosan kimeríti. A szabályok kikapcsolásával több csomag lesz "
           "megengedett; ha az optimum is változik, a szabály ára kiszámítható: ennyi eredményt áldozunk fel a függőség "
           "vagy a kizárás miatt. Ez jó kérdés a bizottság számára: valóban kötelező-e a szabály?"),
        gy("A mohó sorrend csapdája",
           "A bizottság a projekteket eredmény/költség arány szerint sorba rendezi, és felülről finanszíroz, amíg a keret tart.",
           "A **K11** nézetben hasonlítsd össze a mohó választást az optimummal.",
           "A mohó sorrend elmarad az optimumtól, mert nem veszi figyelembe a keretek kitöltését és a függőségeket. A "
           "legnagyobb eredményű P4 csak P2-vel együtt valósítható meg, a mohó sorrend pedig a P7-et választja, amely "
           "kizárja a P1-et. Az egyesével legjobb projektek nem adják a legjobb csomagot: a csomag értéke az együttes "
           "kitöltésen múlik."),
        gy("A hatékony, de rejtett csomag",
           "A bizottság súlyozott pontszámmal (eredmény és fenntarthatóság) választana. Te gyanítod, hogy van olyan jó "
           "kompromisszum, amelyet semmilyen súlyozás nem hoz ki.",
           "Az alapkereteknél a front mindössze két pontból áll, és mindkettő elérhető súlyozással. A **K11** nézetben emeld ezért a "
           "költségkeretet 16-ra, a munkaórakeretet 20-ra, és keress olyan Pareto-pontot, amelyet a súlyozott összeg semmilyen súlynál nem talál meg, az "
           "epszilon-korlát viszont igen.",
           "A súlyozott összeg optimuma mindig a front konvex burkán van; a burkon belül fekvő hatékony csomagokat egyetlen "
           "súly sem hozza ki. Az epszilon-korlát (egy előre megadott fenntarthatósági szint mellett a legnagyobb eredmény) "
           "megtalálja őket. A bővített keretnél a front három pontból áll: (42; 26), (43; 24) és (44; 23). A középsőt, a "
           "P2 + P4 + P5 + P7 + P8 csomagot egyetlen súly sem hozza ki, a legalább 24-es fenntarthatósági korlát viszont igen. Ha a bizottság egy minimális fenntarthatósági szintet akar, az epszilon-korlát a természetes "
           "megfogalmazás, és jobb kompromisszumot adhat, mint bármelyik súlypár."),
        gy("Kenyér vagy csiga?",
           "Nóra pékségében egy kenyértétel 3, egy csigatétel 2 ezer Ft fedezetet hoz. A sütő naponta 100 egységet bír "
           "(kenyér 2, csiga 1), a munkaidő 80 óra (tételenként 1), a kovász 40 kenyértételre elég.",
           "A **K27** nézetben keresd meg az optimális termelési programot, és olvasd le az árnyékárakat. Mennyivel nő a "
           "fedezet, ha a munkaidő 80-ról 81 órára nő?",
           "Az optimum 20 kenyér- és 60 csigatétel, napi 180 ezer Ft fedezettel. A sütő és a munkaidő szűk (árnyékáruk "
           "egyaránt 1 ezer Ft), a kovász nem (20 tétel tartalék, árnyékára 0). Egy további munkaóra tehát legfeljebb 1 "
           "ezer Ft-tal növeli a fedezetet; ha egy túlóra ennél többe kerül, nem éri meg. Több kovászra pedig semmit sem "
           "érdemes költeni, amíg a sütő és a munkaidő a szűk keresztmetszet."),
        gy("Négy kolléga, négy feladat",
           "Gergő csapatában négy kollégát (Anna, Bence, Csilla, Dani) kell négy feladathoz rendelni. Mindenki más-más idő "
           "alatt végez az egyes feladatokkal, és a csapat a teljes időt minimalizálná.",
           "A **K26** nézetben futtasd lépésenként a magyar módszert. Mennyivel jobb az optimum a mohó hozzárendelésnél?",
           "Az optimum 13 óra: Anna – hívások (4), Bence – adatok (5), Csilla – honlap (2), Dani – hírlevél (2). A mohó "
           "kiosztás, amelyben sorban mindenki a neki leggyorsabb, még szabad feladatot kapja, 19 órát adna. A különbség 6 óra, "
           "az optimum csaknem fele: a mohó lépés jobb párosításokat zár ki. A magyar módszer a teljes költséget nézi, és ezért nyer."),
        gy("Mind a 256 csomag",
           "A bizottság a döntés előtt a teljes listát kéri, hogy lássa, nincs-e a választott csomagnál jobb.",
           "Az **E13** munkafüzetben és az **N13** notebookban sorold fel a 256 csomagot, és ellenőrizd az optimumot.",
           "A felsorolás 92 megengedett csomagot és a P2 + P3 + P4 + P5 optimumot (33; 16) adja. Kis feladatnál a teljes "
           "felsorolás a legbiztosabb módszer, mert semmit sem kell elhinni: minden csomag látható. Nagyobb feladatnál "
           "ugyanezt optimalizáló szoftver végzi, de a modell felírása – a keretek és a szabályok – ugyanaz marad."),
    ])

# ---------------------------------------------------------------- 14. fejezet
G[14] = dict(
    nyito=("Odaér-e a gép a megnyitóra?",
           "Egy gépgyártó cég az új bemutatógépét egy nemzetközi szakvásárra viszi. A közúti szállítás olcsó, de a "
           "határátkelők miatt késhet; a légi szállítás drága, de biztos. Közben egy új továbbképzési szolgáltatás "
           "bevezetéséről is dönteni kell, és felmerült, hogy előtte piackutatást rendeljenek. Ebben a gyakorlatban döntési "
           "fát göngyölítesz vissza, a kockázati attitűdöt is beépíted, döntési küszöböt számolsz, és kiszámolod, mennyit "
           "ér egy információ, mielőtt megveszed."),
    gyak=[
        gy("Közúton vagy légi úton?",
           "A közúti szállítás 200 ezer forint, de 0,4 az esélye, hogy a gép nem ér oda a megnyitóra; ekkor a pótlás további "
           "400 ezer forintba kerül. A légi szállítás biztosan odaér, 400 ezer forintért.",
           "Tippeld meg, melyik szállítási módot választanád a várható költség alapján, majd ellenőrizd a **K12** nézetben. "
           "Ezután állítsd a valószínűségek összegét 1-től eltérőre: mit jelez az alkalmazás?",
           "A közúti szállítás várható költsége 0,6 · 200 + 0,4 · 600 = 360 ezer Ft, kevesebb a légi 400-nál, ezért a "
           "kockázatsemleges döntéshozó a közúti szállítást választja. Ha a valószínűségek összege nem 1, a fa hibás: "
           "kimaradt egy kimenet, vagy kétszer szerepel ugyanaz. Az alkalmazás ezt jelzi, mert egy ilyen fa várható értéke "
           "értelmetlen."),
        gy("A pénzügyi és az értékesítési vezető",
           "Az értékesítési vezető számára a késés nemcsak 400 ezer forint, hanem elveszett üzleti lehetőség is. Ő akkor is "
           "a biztos megoldást választaná, ha a várható költsége nagyobb.",
           "A **K12** nézetben kapcsold be a kockázati attitűdöt (R = 300 ezer Ft), olvasd le a közúti szállítás biztos "
           "egyenértékét, majd keresd meg azt a kockázattűrést, amelynél a két mód egyenértékű.",
           "R = 300 mellett a közúti szállítás biztos egyenértéke 425 ezer Ft, több a légi 400-nál, ezért a kockázatkerülő "
           "döntéshozó a légi szállítást választja. A kockázati prémium 425 − 360 = 65 ezer Ft: ennyit hajlandó fizetni a "
           "bizonytalanság elkerüléséért. A két mód R ≈ 493 ezer Ft-nál egyenértékű; ennél nagyobb kockázattűrésnél már a "
           "közúti szállítás nyer. A vita tehát nem a számokról, hanem a kockázattűrésről szól, és ezt ki lehet mondani."),
        gy("A döntési szabály",
           "A cég minden évben több vásárra szállít, és az útvonalak késési esélye változó. Az ügyvezető egyszerű szabályt kér.",
           "A **K12** nézetben számold ki a kockázatsemleges és a kockázatkerülő döntési küszöböt.",
           "A kockázatsemleges küszöb p* = (400 − 200)/400 = 0,5: ha a késés esélye ennél kisebb, a közúti szállítás a jobb. "
           "R = 300-as kockázattűréssel a küszöb 0,339-re csökken. A szabály így hangzik: „közúton szállítunk, ha a késés "
           "esélye 34% alatt van, különben légi úton”. A feltételes szabály többet ér egyetlen ajánlásnál, mert a következő "
           "vásárra is érvényes."),
        gy("Sikerül-e a piac? – a felmérés után",
           "A képzési cég új szolgáltatása 0,4 eséllyel talál piacra. Egy piackutató cég felmérést ajánl: sikeres piac "
           "esetén 0,8 eséllyel jelez pozitívan, sikertelen piac esetén 0,2 eséllyel ad téves riasztást.",
           "Tippeld meg a sikeres piac valószínűségét pozitív felmérés után, majd ellenőrizd a **K13** nézetben.",
           "A pozitív jelzés valószínűsége 0,8 · 0,4 + 0,2 · 0,6 = 0,44, a poszterior 0,32/0,44 ≈ 0,727. A felmérés tehát "
           "jelentősen javítja a becslést, de a pozitív eredmény után is minden negyedik esetben sikertelen a piac. Ezt "
           "érdemes természetes gyakoriságokkal elmondani: 100 hasonló szolgáltatásból 44-nél jön pozitív jelzés, és közülük "
           "32 sikeres."),
        gy("Mennyit ér a felmérés?",
           "A piackutató cég ajánlata 12 millió forint. Az igazgató azt kérdezi, megéri-e.",
           "A **K13** nézetben olvasd le a tökéletes és a mintainformáció várható értékét, és keresd meg azt a felmérési díjat, "
           "amelynél a felmérés már nem éri meg. Állítsd a jelzést tökéletesre: teljesül-e, hogy EVSI = EVPI?",
           "A bevezetés várható értéke 6, a tökéletes információé (EVPI) 18, a felmérésé (EVSI) 9,6 millió Ft. Az EVSI a "
           "legnagyobb ár, amelyet a felmérésért érdemes fizetni: 12 millió forintért tehát nem éri meg. Tökéletes jelzésnél "
           "az EVSI eléri az EVPI-t, de nem lépheti túl, mert egy tökéletlen jelzés legfeljebb annyit érhet, mint a teljes "
           "bizonyosság. Az információ akkor ér a legtöbbet, amikor a döntés a prior mellett bizonytalan."),
        gy("A saját döntési fád",
           "A bevezetési döntés fáját a vezetői értekezletre kell elkészíteni, a számításokkal együtt.",
           "Az **E14** munkafüzetben és az **N14** notebookban oldd meg a szállítási döntést, az **E14b** munkafüzetben és az "
           "**N14b** notebookban pedig számold újra a bevezetési döntés információértékét.",
           "A munkafüzetek a tankönyv referenciaértékeit ellenőrzik (360; 425; 0,5; 0,339, illetve 6; 18; 9,6). Ha a saját "
           "fádban a valószínűségek gyakoriságból származnak, jelöld a forrásukat; ha szubjektívek, jelöld, ki becsülte őket. "
           "A fa ereje az, hogy a vita a valószínűségekről és a következményekről szólhat, nem arról, ki a bátrabb."),
    ])

# ---------------------------------------------------------------- 15. fejezet
G[15] = dict(
    nyito=("Belefér-e a 13 millió?",
           "A pénzügyi igazgató egyetlen kérdést tesz fel a flottajavaslatról: mekkora az esélye, hogy az ötéves költség "
           "túllépi a 13 millió forintos keretet? Az átlagos költség erre nem felel, mert az energiaár és a javítások "
           "bizonytalanok, és együtt mozognak. Ebben a gyakorlatban Monte Carlo-szimulációval felelsz a kérdésre, megnézed, "
           "miért simul a sok kis hatás összege harang alakúvá (és mikor nem), folyamatképességet számolsz, és szétválasztod "
           "a szerencsét a képességtől."),
    gyak=[
        gy("Kinél a legnagyobb a túllépés esélye?",
           "A D jelölt átlagos ötéves költsége kisebb, mint a B-é. A flottafelelős ezért azt mondja, a D a biztonságosabb választás.",
           "Tippeld meg, az A, a B és a D közül melyik jelöltnél a legnagyobb a 13 millió Ft-os keret túllépésének esélye, majd ellenőrizd a **D38** "
           "nézetben. Növeld a javítási esélyt: melyik jelölt kockázata nő a legjobban?",
           "A D-nél a legnagyobb (kb. 7,7%), de a B is közel van (kb. 7,6%); az A-nál csak 0,3%. (A C átlaga eleve 14 millió Ft, "
           "így szinte mindig, 99,7%-os eséllyel túllépi a keretet.) A D átlaga kisebb, mint a B-é, de a ritka, "
           "nagy javítási tétel miatt vastagabb a jobb oldali farka. A javítási esély növelése ezért a D kockázatát emeli a "
           "legjobban. A tanulság: az átlag és a kockázat két külön kérdés, és a keret túllépéséről a farok mond valamit, nem "
           "a közép."),
        gy("Közös ok, együtt mozgó költségek",
           "Az elemző az energiaárat és a javítási költséget egymástól függetlenül szimulálta. A pénzügy szerint az "
           "energiaár mindkét jelölt költségét egyszerre mozgatja.",
           "A **D38** nézetben állítsd a korrelációt 0-ra, és nézd meg, hogyan változik annak esélye, hogy a D olcsóbb az A-nál. "
           "Kapcsold be a rögzített mintatáblát is, és figyeld a konvergenciagörbét.",
           "A korreláció kikapcsolásával a P(D olcsóbb, mint A) 16,4%-ról 18,6%-ra nő. Korrelált bemeneteknél a közös "
           "tényező mindkét költséget együtt mozgatja, ezért a különbség szórása kisebb. A függőség elhagyása tehát nem "
           "egyszerűsítés, hanem más kérdésre adott válasz. A konvergenciagörbe azt mutatja, hány minta kell ahhoz, hogy a "
           "becslés ne ingadozzon: a szimulációs hiba a mintaszám négyzetgyökével csökken."),
        gy("Mikor lesz harang a hisztogram?",
           "A minőségügyi vezető szerint „a sok kis hatás összege mindig normális eloszlású”, ezért elég az átlag és a szórás.",
           "A **K28** nézetben futtasd az animációt kockával, exponenciális és Cauchy-eloszlással. Melyiknél nem simul a "
           "hisztogram normálissá, és miért?",
           "A kocka és az exponenciális eloszlás összegei néhány tucat tag után harang alakúak lesznek. A Cauchy-eloszlásé "
           "nem: ennek nincs véges várható értéke és szórása, ezért a centrális határeloszlás-tétel feltétele nem teljesül. "
           "A gyakorlatban ez a nagyon vastag farkú jelenségekre figyelmeztet (például a ritka, de óriási károkra): ott az "
           "átlag nem stabilizálódik, és a normális közelítés veszélyes."),
        gy("Hány selejt jut egymillió szeletre?",
           "Évi csomagológépe átlagosan 50,3 g-os szeleteket vág 0,6 g-os szórással; a tűrés 48–52 g. A vevő ppm-ben kéri a selejtarányt.",
           "A **K29** nézetben számold ki a gép Cp- és Cpk-értékét, majd hasonlítsd össze a középre állítás és a szóráscsökkentés hatását.",
           "Cp = 1,11 és Cpk = 0,94; kb. 2370 ppm selejt, szinte mind a felső határ fölött. Középre állítva kb. 860 ppm, "
           "0,4 g-os szórással kb. 0,6 ppm. A középre állítás olcsó és gyors, a szóráscsökkentés drágább, de nagyságrendekkel "
           "többet ér. A döntéshez a kettő árát kell összevetni a selejt árával."),
        gy("Szerencse vagy képesség?",
           "Egy befektetési alapkezelő öt egymást követő évben verte a piacot. A vállalat pénzügyi bizottsága rá bízná a "
           "nyugdíjalap kezelését.",
           "A **K30** nézetben becsüld meg, ezer kezelőből hánynak lesz öt győztes éve pusztán szerencséből, és vizsgáld meg, "
           "mennyi idő kell, hogy a képességes kis csoport elváljon a szerencsésektől.",
           "Átlagosan 1000/2⁵ ≈ 31 kezelőnek, akkor is, ha senkinek sincs különleges képessége. A tankönyv szimulációjában 28 "
           "kezelő nyerte meg az első öt évet, és 106-nak volt valahol legalább ötéves sorozata. Öt jó év tehát sok kezelő "
           "között nem bizonyíték. A képesség csak hosszú idősoron, sok kísérlet után válik el a szerencsétől; a bizottságnak "
           "ezért a módszert és a kockázatkezelést is meg kell vizsgálnia, nem csak az eredményt."),
        gy("Ugyanaz a szám három eszközben",
           "A pénzügy a munkafüzetben, az elemző a notebookban, a bizottság az alkalmazásban nézi a szimulációt, és mindenki "
           "kicsit más számot lát.",
           "Az **E15** munkafüzetben a rögzített mintatáblán, az **N15** notebookban 20 000 mintán számold újra az eredményeket.",
           "A rögzített mintatáblán a munkafüzet, a notebook és az alkalmazás ugyanazt a számot adja; a 20 000 mintás futás "
           "kissé eltérhet, de a szimulációs hibán belül. Ha a jelentésben szimulációs eredmény szerepel, mindig írd mellé a "
           "mintaszámot és a kezdőértéket, különben az eltérésekről fog szólni a vita."),
    ])

# ---------------------------------------------------------------- 16. fejezet
G[16] = dict(
    nyito=("Amikor senki sem tudja megmondani az esélyeket",
           "A flottadöntés öt évre szól, és a következő öt év energiaárairól, töltőhálózatáról és szabályozásáról senki sem "
           "tud megbízható valószínűséget mondani. A stratégiai csapat öt forgatókönyvet írt. A D jelölt háromban nyer, "
           "ezért a flottafelelős szerint egyértelmű a helyzet. Ebben a gyakorlatban robusztus szabályokkal döntesz, "
           "megkeresed a hiányzó stresszesetet, és megmutatod, miért veszélyes a védelmi rétegek függetlenségét feltételezni."),
    gyak=[
        gy("Három győzelem, két nagy vereség",
           "A D jelölt öt forgatókönyvből háromban az első. A pénzügyi igazgató azt kérdezi, mennyit veszítünk a másik kettőben.",
           "Tippeld meg, melyik jelöltet választja a minimax megbánás szabálya, majd ellenőrizd a **K14** nézetben. Ezután "
           "kapcsolj ki egyenként egy-egy forgatókönyvet: melyiken múlik a választás?",
           "A minimax megbánás az A-t választja: a legnagyobb megbánása 4,28 pont, a D-é 6,44. A szabály nem a nyert "
           "forgatókönyvek számát nézi, hanem azt, mekkora a lemaradás a legrosszabb esetben. A D megbánása az "
           "infrastruktúra-kiesésből, az A-é a nagy futásból ered; egyetlen forgatókönyv kikapcsolása sem fordítja meg a "
           "választást. Az ajánlás tehát ebben az értelemben robusztus."),
        gy("A forgatókönyv, amelyre senki sem gondolt",
           "Egy beszállítói értekezleten felmerül, hogy az akkumulátorhiány és a töltőpontok kiesése akár hónapokig is "
           "tarthat egyszerre. Ez egyik forgatókönyvben sem szerepel.",
           "A **D39** nézetben add hozzá ezt a stresszesetet, és mérd meg, hogyan változik a D megbánása.",
           "A D legnagyobb megbánása 6,44-ről kb. 8,38-ra nő, a minimax választás továbbra is az A. A hiányzó stresszeset "
           "tehát nem fordítja meg a döntést, de megnöveli a D választásának árát a legrosszabb esetben. A forgatókönyvek "
           "listája sosem teljes; az ajánlásnak ezért azt is meg kell mondania, milyen új eset fordítaná meg."),
        gy("Négy réteg, egy túlterhelt műszak",
           "Egy üzem biztonsági jelentése szerint négy független védelmi réteg mellett egy súlyos esemény esélye 1:10 000. "
           "A műszakvezető megjegyzi, hogy a karbantartást és a kezelői ellenőrzést ugyanaz a túlterhelt műszak végzi.",
           "A **D30** nézetben kapcsold össze közös okkal a második és a harmadik réteget. Hányszorosára nő a kockázat?",
           "Független rétegekkel az esély 0,1 · 0,05 · 0,2 · 0,1 = 1 : 10 000. Ha a karbantartás hibája esetén a kezelői "
           "ellenőrzés 0,5 eséllyel szintén hibázik, az esély 1 : 4000, vagyis 2,5-szeres. A közös ok a rétegek "
           "függetlenségét rontja, és a valódi kockázat sokszorosa lehet a papíron számoltnak. A jelentésnek ezért "
           "a közös okokat is fel kell sorolnia."),
        gy("A jelzőszám, amely szól, ha váltani kell",
           "Az igazgatóság az A jelöltet fogadja el, de kéri, hogy a döntést két év múlva felül lehessen vizsgálni, ha a "
           "körülmények megváltoznak.",
           "Az **E16** munkafüzetben és az **N16** notebookban számold újra a megbánási táblát, és fogalmazz meg egy adaptív jelzőszámot.",
           "Az adaptív terv nem jóslatra, hanem jelzőszámra épül: ha például a töltőpontok negyedéves kiesése tartósan meghaladja "
           "a megadott szintet, vagy az energiaár egy évig a forgatókönyv sávja fölött marad, a döntést újra kell nyitni. "
           "A jó jelzőszám előre rögzített, mérhető, és időben szól – mielőtt a legrosszabb forgatókönyv bekövetkezne."),
    ])

# ---------------------------------------------------------------- 17. fejezet
G[17] = dict(
    nyito=("A modell, amely túl jól ismeri a múltat",
           "Az ügyfélszolgálati központ vezetője létszámtervet készít a következő negyedévre. Három előrejelző modell közül "
           "kell választania, és az egyik elemző büszkén mutatja, hogy az ő modellje szinte hibátlanul illeszkedik az "
           "adatokra. Ebben a gyakorlatban időrendi tanuló–teszt felosztással értékeled a modelleket, felismered az "
           "adatszivárgást, és megkülönbözteted az előrejelzést az oksági kérdéstől: mi történik, ha beavatkozunk?"),
    gyak=[
        gy("Melyik modell jósol a legjobban?",
           "A központ napi hívásszámára három modell készült: az átlagmodell, a szezonális naiv modell (a múlt heti azonos nap) "
           "és egy regresszió a hét napjával és trenddel.",
           "Tippeld meg, melyik modell lesz a legjobb a teszten (átlagos abszolút hiba), majd ellenőrizd a **K15** nézetben. "
           "Mozgasd a tanuló–teszt határt: mennyire stabil a sorrend?",
           "A regresszió a legjobb (MAE 23,5), a szezonális naiv 27,3, az átlagmodell 124,0. A szezonális naiv modell "
           "egyszerűsége ellenére közel van a regresszióhoz: a heti minta adja a magyarázat nagy részét. Ha a sorrend a "
           "határ mozgatásakor sem változik, a választás stabil; ha változik, a kis különbség nem elég ok a bonyolultabb "
           "modellre."),
        gy("A hamisan jó modell",
           "Az elemző a regressziót a teljes adatsoron illesztette, a tesztidőszakot is beleértve, és így 22,0-s hibát mutat.",
           "A **K15** nézetben kapcsold be a szivárgásos illesztést: mennyivel tűnik jobbnak a modell, és miért félrevezető ez?",
           "A szivárgásos illesztés 22,0-t mutatna a valódi 23,5 helyett. A különbség kicsi, de elvi: a modell olyan adatot "
           "látott, amelyet a valódi előrejelzéskor nem fog. Idősornál ezért a felosztás csak időrendi lehet; a véletlen "
           "felosztás jövőbeli információt visz a tanulóadatba. Egy túl szép teszteredmény láttán mindig az első kérdés: "
           "látta-e a modell a tesztadatot?"),
        gy("Két fekete doboz, egy létszámdöntés",
           "Két külső szolgáltató ad előrejelzést. Múltbeli hibájuk azonos, de a vezető azt szeretné tudni, mi történik a "
           "várakozási idővel, ha két új munkatársat vesz fel.",
           "A **D41** nézetben fedd fel a két modell feltevéseit, és alkalmazd a beavatkozást. Melyik modellre építenél létszámdöntést?",
           "Az egyik modell együttjárást tanult meg: ahol több a munkatárs, ott hosszabb a várakozás, mert a nagy keresletű "
           "napokra több embert osztottak be. A másik a keresletre kiigazított oksági hatást tanulta meg: több munkatárs "
           "rövidebb várakozást jelent. Beavatkozáskor csak az oksági összefüggés marad érvényben, ezért a létszámdöntést "
           "a második modellre kell építeni. A jó előrejelzés még nem válasz a „mi lesz, ha…” kérdésre."),
        gy("Biztosan nem látta a tesztadatot?",
           "A belső ellenőr a notebook kódjában szeretné látni, hogy a tesztadat semmilyen formában nem vesz részt az illesztésben.",
           "Az **N17** notebookban ellenőrizd, hogy a tesztadat nem vesz részt az illesztésben, és keress olyan lépést "
           "(például normalizálást), amelyen keresztül mégis bekerülhetne.",
           "A szivárgás gyakran nem az illesztésnél, hanem az előkészítésnél történik: ha az átlagot vagy a szórást a teljes "
           "adatsoron számolod, a teszt információja átszivárog. A notebook ezért minden előkészítő lépést csak a "
           "tanulóadaton számol. Ha egy modell teszthibája a valóságban rosszabb lesz, mint a jelentésben, a hiba szinte "
           "mindig egy ilyen lépésben van."),
    ])

# ---------------------------------------------------------------- 18. fejezet
G[18] = dict(
    nyito=("A hátralék, amely nem akar elfogyni",
           "Az ügyfélszolgálati központ hátraléka hónapok óta nő. A vezetés egy hétvégi rohammunkát rendel el, és hétfőn "
           "valóban kevesebb az ügy, de két hét múlva ugyanott tart minden. Egy gyárban pedig egyetlen, 10%-os keresletnövekedés "
           "után hónapokig hullámzik a termelés. Ebben a gyakorlatban készleteket és áramokat különítesz el, megmutatod, "
           "miért nem old meg semmit egy egyszeri beavatkozás, és megkeresed, mitől leng, mikor veszíti el stabilitását, és "
           "mikor válik kaotikussá egy rendszer."),
    gyak=[
        gy("Egy hétvégi roham ára",
           "Hetente 500 ügy érkezik, a kapacitás 480, a kezdő hátralék 300. A 4. héten egy rohammunkával egyszer 150-nel több "
           "ügyet zárnak le.",
           "Tippeld meg, hol lesz a hátralék a 20. héten, majd ellenőrizd a **K16** nézetben. Ezután válts tartós "
           "többletkapacitásra 2 hetes késleltetéssel: mikor és mekkora a csúcs?",
           "A hátralék a 20. héten 550 lesz. A roham a hátralékot 250-re viszi le, de utána hetente 20-szal nő tovább, mert a "
           "kapacitás tartósan kisebb a beérkezésnél. Az egyszeri beavatkozás a készletet változtatja meg, az áramot nem. A "
           "tartós többletkapacitás 2 hetes késleltetéssel a 6. héten, 420-as csúcs után fordítja meg a trendet: a megoldás "
           "az áram megváltoztatása, és a késleltetés miatt a hatása csak később látszik."),
        gy("Belülről jövő hullám",
           "Egy gyár vevői kereslete a 10. héten egyszer, 10%-kal megnő, utána állandó. A gyár a rendelést a raktárhiány "
           "alapján igazítja, de nem veszi számba, ami a hathetes gyártásban már úton van.",
           "Az **F18** nézetben figyeld meg, mennyit lő túl a termelés, és hány hét alatt áll be. Ezután növeld az úton lévő "
           "mennyiség figyelembevételét (β) 0-ról 1-re, és rövidítsd a raktár-igazítási időt 4-ről 2 hétre.",
           "A termelés 129-ig fut fel, aztán 95-ig a kiinduló szint alá esik, és több mint száz hét kell, amíg 1%-on belül "
           "beáll. Ha az úton lévő mennyiséget is számba veszed (β = 1), egyetlen túllövés (125) után kb. 23 hét alatt "
           "beáll, és nem esik a kiinduló szint alá. A gyorsabb igazítás β = 0 mellett sokkal erősebb lengést okoz (a csúcs "
           "350 fölé megy, a termelés időnként leáll), mert a vezetés még gyorsabban rendeli meg újra ugyanazt a hiányt. "
           "A hullám tehát nem a piacból, hanem a döntési szabályból jön."),
        gy("A halászat szünetel",
           "Az első világháború alatt az Adrián szünetelt a halászat, és a fiumei halpiacon megnőtt a ragadozó halak aránya. "
           "D'Ancona ezt nem tudta megmagyarázni, és Volterrához fordult.",
           "Az **LV** nézetben állítsd a halászati nyomást 0,2-re, majd 0-ra. Hogyan változik a ragadozók átlagos aránya?",
           "A ragadozók átlaga nő, a zsákmányé csökken: a modell egyensúlyában a ragadozó átlaga (a − h)/b, a zsákmányé "
           "(d + h)/c, ahol h a halászati nyomás. A halászat mindkét fajt gyérítette, de a ragadozókat jobban sújtotta. A "
           "vezetői tanulság: egy kölcsönhatásban álló rendszerben az általános beavatkozás (mindkettőt csökkentjük) "
           "váratlan irányba tolhatja el az arányokat."),
        gy("Túl gyors korrekció",
           "Orsi egy energiaszolgáltató ügyfélszolgálatán hetente igazítja a kapacitást a hátralékhoz. Egy 40 ügyes "
           "többlethátralékot gyorsan, egy hétnél rövidebb idő alatt akar ledolgozni.",
           "A **K33** nézetben keresd meg azt a lebontási időt, amelynél a heti döntésekkel működő rendszer elveszíti "
           "stabilitását. Kapcsold be a folytonos összevetést: miért stabil az minden τ mellett?",
           "τ = 0,8 hétnél a sajátértékek abszolút értéke 1,06 > 1: a hátralék egyre nagyobb lengésekkel távolodik. A rendszer "
           "pontosan akkor stabil, ha τ > 1 hét; τ = 2 hétnél |λ| = 0,87, és a lengés csillapodik. A folytonos változat minden "
           "τ mellett stabil, az instabilitást a heti döntési ritmus okozza: a vezető túlkorrigál, mielőtt a korábbi döntés "
           "hatása látszana. A gyorsabb reakció nem mindig jobb."),
        gy("Takarékoskodjunk többet?",
           "Egy gazdaságpolitikai vitában valaki azt javasolja, hogy a megtakarítási ráta 25%-ról 50%-ra nőjön, mert így "
           "hosszú távon sokkal nagyobb lesz a kibocsátás.",
           "A **K34** nézetben emeld a megtakarítási rátát 25%-ról 50%-ra, majd állítsd az aranyszabály szerinti s = α "
           "értékre. Mi történik az egyensúlyi fogyasztással? Adj egy 20%-os innovációs lökést a 80. évben.",
           "Az egy főre jutó kibocsátás kb. 1,41-szeresére (√2) nő, az egyensúlyi fogyasztás viszont 1,68-ról 1,58-ra "
           "csökken: 50%-os megtakarítással túl sokat fektetünk be, és kevesebb jut fogyasztásra. Az aranyszabály (s = α) a "
           "fogyasztást maximalizálja. Az innovációs lökés tartósan emeli a pályát, mert a modellben a tartós növekedést a "
           "technológia, nem a felhalmozás hajtja."),
        gy("Rend, ciklus, káosz",
           "A logisztikus leképezés egy szezonálisan szaporodó populáció egyszerű modellje. A növekedési paraméter kis "
           "változása látványosan átalakítja a viselkedést.",
           "A **K35** nézetben lépkedj végig az R = 2,8; 3,2; 3,5; 3,83 és 3,9 értékeken. Hány érték ismétlődik hosszú távon, "
           "mekkora a Ljapunov-exponens, és hány lépés után válik el a két közeli pálya?",
           "R = 2,8-nál egyetlen egyensúlyi érték marad; 3,2-nél két érték váltakozik (a periódus-kettőződés R = 3-nál "
           "kezdődik); 3,5-nél négy; 3,83-nál egy háromelemű ciklus jelenik meg a káosz belsejében; 3,9-nél a viselkedés "
           "kaotikus, a Ljapunov-exponens pozitív, és a két közeli pálya néhány tucat lépés után elválik. Determinisztikus "
           "szabályból is születhet előrejelezhetetlen viselkedés; ilyenkor a döntésnek a tartományra, nem a pontos értékre "
           "kell épülnie."),
        gy("Mértékegységek és időlépés",
           "Egy kolléga modelljében a hátralék „ügy/hét”, a kapacitás „ügy”, és a szimuláció napi lépésekkel fut heti adatokon.",
           "Az **E18** munkafüzetben és az **N18** notebookban ellenőrizd a mértékegységek és az időlépés következetességét.",
           "A készlet egy időpontban mért mennyiség (ügy), az áram időegységre jutó változás (ügy/hét). Ha a kettő keveredik, "
           "a modell számol, de értelmetlen eredményt ad. Az időlépésnek pedig a döntési ritmushoz és a késleltetésekhez kell "
           "illeszkednie; túl durva lépésnél a modell olyan lengést mutathat, amely a valóságban nincs."),
    ])

# ---------------------------------------------------------------- 19. fejezet
G[19] = dict(
    nyito=("Karbantartani most, vagy javítani később?",
           "A flottafelelős azt javasolja, hogy a karbantartást halasszák el, mert a havi díja magas. A szervizvezető szerint "
           "ez később sokkal többe kerül. Közben az ügyfélszolgálati irodában két külön sor áll a két ablak előtt, és a "
           "várakozók panaszkodnak. Ebben a gyakorlatban Markov-lánccal politikákat hasonlítasz össze, és várakozási "
           "sorokon megmutatod, mit ér egy közös sor és egy harmadik ablak."),
    gyak=[
        gy("Működik-e két hónap múlva?",
           "A jármű most működik. Halasztott karbantartás mellett egy hónap múlva 0,85 eséllyel működik, 0,12 eséllyel "
           "javításra szorul; javításból 0,60 eséllyel tér vissza működő állapotba.",
           "Tippeld meg, mekkora a működés valószínűsége két hónap múlva, majd ellenőrizd a **K17** nézetben. Ezután rontsd "
           "el egy sor összegét: mit jelez az alkalmazás?",
           "0,85 · 0,85 + 0,12 · 0,60 = 0,7945. A számítás csak a jelenlegi állapotot használja, az előzményeket nem: ez a "
           "Markov-feltevés. Ha egy sor összege nem 1, a modell hibás, mert valamelyik állapotból „eltűnik” vagy „keletkezik” "
           "valószínűség; az alkalmazás ezt jelzi."),
        gy("Halasztás vagy karbantartás – egy évre",
           "Az igazgatóság a két politika éves költségét és rendelkezésre állását kéri egy táblában.",
           "A **K17** nézetben hasonlítsd össze a két politika 12 havi rendelkezésre állását és költségét, majd kapcsold be "
           "a csere utáni újraindulást.",
           "A halasztással a rendelkezésre állás 68,4%, a költség 1,39 millió Ft; karbantartással 83,1% és 1,11 millió Ft. "
           "A drágább havi díjú karbantartás összességében olcsóbb, mert ritkábban kerül sor javításra és cserére. Csere "
           "utáni újraindulással a lánc stacionárius eloszlást kap: hosszú távon ennyi időt tölt a jármű az egyes állapotokban."),
        gy("Meddig bírja csere nélkül?",
           "A pénzügy azt kérdezi, a két politika mellett átlagosan mennyi idő telik el, amíg a járművet cserélni kell.",
           "Az **E19** munkafüzetben és az **N19** notebookban számold ki az elnyelésig várható időt.",
           "Halasztással átlagosan 30,2, karbantartással 72 hónap telik el a cseréig. A cserére váró állapot elnyelő: csere "
           "nélkül nincs belőle kilépés. A karbantartás tehát több mint kétszeresére nyújtja a jármű élettartamát, és ez "
           "erősebb érv a díja mellett, mint az egyéves összevetés."),
        gy("Két ablak, két sor",
           "Óránként átlagosan 16 ügyfél érkezik, egy ügyintézés átlagosan 6 percig tart, és két ablak van. Mindkét ablak "
           "előtt külön sor áll, és az ügyfelek véletlenszerűen választanak.",
           "A **K36** nézetben tippeld meg, hány percet tölt átlagosan egy ügyfél az irodában, majd szimulálj egy munkahetet "
           "külön és közös sorral. Hogyan változik a különbség 18 ügyfél/óra mellett?",
           "Külön sorokkal 30 percet: mindkét ablak egy-egy sor óránként 8 érkezéssel és 10 kiszolgálással, így az átlagos idő "
           "1/(10 − 8) óra. Közös sorral csak 16,7 percet, mert egyik ablak sem áll üresen, amíg a másik előtt várnak. 18 "
           "ügyfél/óra mellett a különbség még nagyobb: a terheltség növekedésével a várakozás meredeken nő, és a közös sor "
           "előnye egyre fontosabb. A közös sor ingyen van, csak a terem berendezését kell megváltoztatni."),
        gy("Harmadik ablak?",
           "A hivatalvezető egy harmadik ablak megnyitásán gondolkodik, de ez egy új munkatárs felvételével jár.",
           "A **K36** nézetben állíts be egy harmadik ablakot, és ellenőrizd a Little-törvényt az alkalmazás táblázatában (L = λW).",
           "Három ablakkal (közös sorral) az átlagos idő 7,2 percre csökken. A Little-törvény szerint a rendszerben lévők "
           "átlagos száma az érkezési ráta és az átlagos idő szorzata: ha óránként 16 ügyfél érkezik, és mindegyik átlagosan "
           "7,2 percet tölt bent, átlagosan kb. két ember van az irodában. A törvény részletes modell nélkül is működik, ezért "
           "jó gyors ellenőrzés bármely sorbanállási becslésre."),
    ])

# ---------------------------------------------------------------- 20. fejezet
G[20] = dict(
    nyito=("Miért terjed el az egyik újítás, és miért reked meg a másik?",
           "Egy vállalatcsoportban két belső újítást vezettek be ugyanabban a negyedévben: egy közös dokumentumtárat és egy "
           "új ötletbeküldő felületet. Az első fél év alatt mindenhol elterjedt, a második néhány lelkes csapaton túl sehová "
           "sem jutott. A kommunikációs vezető szerint több hírlevél kellene. Ebben a gyakorlatban küszöbjelenségeket, "
           "kaszkádokat és útfüggőséget vizsgálsz, és megnézed, kiknek a döntése indítja el vagy állítja meg a terjedést."),
    gyak=[
        gy("Átér-e a hálózaton?",
           "Egy újítás csak akkor jut el a cég egyik végéből a másikba, ha elég sok egymás melletti csapat átveszi. A "
           "bevezetési vezető azt kérdezi, hány százalékos átvétel kell ehhez.",
           "Tippeld meg, mekkora sűrűség felett ér át nagy valószínűséggel a terjedés egy négyzetrács egyik oldalától a "
           "másikig, majd keresd meg a **K18** nézet perkolációs lapján.",
           "Kb. 0,59 (a négyzetrácsos csúcsperkoláció kritikus küszöbe ≈ 0,593). A küszöb közelében az átérés valószínűsége "
           "hirtelen ugrik: 55%-nál szinte sosem, 65%-nál szinte mindig ér át. A terjedés tehát nem arányos a ráfordítással: "
           "a küszöb alatt a többletmunka alig látszik, a küszöb fölött pedig szinte magától megy. A bevezetésnél ezért "
           "érdemes megbecsülni, hol a küszöb."),
        gy("Kihal vagy elterjed?",
           "Egy hibás munkamódszer „fertőz”: aki látja, átveszi, de egy idő után elhagyja. A minőségügyi vezető tudni "
           "szeretné, magától megszűnik-e.",
           "A **K18** nézet SIS-lapján keresd meg, mikor hal ki a terjedés.",
           "Ha egy „fertőzött” átlagosan egynél kevesebb új átvevőt szerez, mielőtt elhagyja a módszert (R₀ ≤ 1), az esetek "
           "száma generációról generációra csökken, és a jelenség kihal. Egynél több esetén tartósan megmarad. A beavatkozás "
           "célja ezért nem a nulla eset, hanem R₀ egy alá vitele: ritkább átadás vagy gyorsabb elhagyás."),
        gy("Egyetlen hiányzó láncszem",
           "Egy száz fős részlegen mindenkinek más a küszöbe: van, aki azonnal átáll, van, aki csak akkor, ha már tízen "
           "használják. Az egyik szimulációban mindenki átáll, a másikban alig néhányan, pedig a küszöbök szinte azonosak.",
           "A **K18** nézet küszöblapján vesd össze a két küszöbeloszlást: miért áll meg a kaszkád?",
           "A kaszkád minden lépése az előzőn múlik: ha a 2-es küszöbű ember helyett két 3-as van, az első lépés után nincs, "
           "aki továbbvinné. Egyetlen küszöb 1-ről 2-re változása is megállíthatja az egészet. A tanulság: az átlagos "
           "hajlandóság keveset mond, a küszöbök eloszlása számít, és a bevezetés elején a legkisebb küszöbűeket kell megnyerni."),
        gy("Korai szerencse, tartós különbség",
           "Két, egyformán jó szoftver versenyez a cégcsoport leányvállalatainál. Az egyiket néhány cég véletlenül korábban "
           "kezdte használni, és végül szinte mindenhol az terjedt el.",
           "A **K18** nézet urnalapján indíts több futást azonos beállítással, és figyeld a végállapotokat.",
           "Az azonos beállítású futások nagyon különböző végállapotba jutnak: önerősítő folyamatban a korai véletlen "
           "események tartósan meghatározzák a kimenetet. Ez az útfüggőség. Az ilyen versenyben a korai időszak "
           "aránytalanul fontos, és a végeredményből nem lehet visszakövetkeztetni arra, hogy a győztes volt a jobb."),
        gy("Kik indítják el a hullámot?",
           "A bevezetési terv szerint az újítást előbb az innovátorok, aztán a korai átvevők, végül a többség veszi át. A "
           "bevezetés azonban a korai átvevőknél megrekedt.",
           "A **D40b** nézetben keresd meg a leghamarabbi csúcsot adó beállítást, a **D40a** nézetben pedig azt a feltételt, "
           "amellyel a terjedés átlép a korai többséghez. A **D26** nézetben vizsgáld meg a figyelem és a tényleges használat különbségét.",
           "A korai csúcsot a külső hatás (hirdetés, képzés) és a belső utánzás együttese adja; ha csak az egyik működik, a "
           "görbe lassú. A korai többség gyakorlatias: bizonyítékot és referenciát kér, nem lelkesedést. A figyelem és a "
           "használat különbsége pedig arra figyelmeztet, hogy a sok említés még nem jelent tényleges átvételt."),
        gy("Nyolc díszvendég az első sorban",
           "Egy 240 fős céges rendezvényen azt tervezik, hogy az előadás végén álló ováció legyen. A szervező nyolc "
           "díszvendéget ültetne az első sor közepére.",
           "A **K37** nézetben tippeld meg, mennyit számítanak a díszvendégek. Futtass negyven véletlen közönséget "
           "díszvendégekkel és nélkülük, majd csökkentsd a látótávolságot egy sorra.",
           "A végén állók aránya nagyjából a duplájára nő: díszvendégek nélkül átlagosan 32%, nyolc díszvendéggel 66%, pedig "
           "ők a közönség alig több mint 3%-át teszik ki. Az első sorban ülők senkit sem látnak, ezért a saját benyomásuk alapján "
           "döntenek, őket viszont szinte mindenki látja. Egy szervezetben is azok döntése számít aránytalanul sokat, akik "
           "láthatók, és akiket mások figyelnek – nem feltétlenül a legmagasabb rangúaké."),
        gy("Ugyanaz a beállítás, más kimenet",
           "A jelentésben egyetlen szimulációs futás szerepel, és valaki megkérdezi, mi lett volna egy másik futással.",
           "Az **N20** notebookban futtass többször azonos beállítással, és hasonlítsd össze a kimeneteket.",
           "Az útfüggő és küszöbjelenségeket mutató modelleknél egyetlen futás nem eredmény, hanem egy lehetséges történet. "
           "A jelentésbe a kimenetek eloszlása kerül (például: a futások hány százalékában terjedt el az újítás), a "
           "kezdőértékekkel együtt, hogy bárki megismételhesse."),
    ])

# ---------------------------------------------------------------- 21. fejezet
G[21] = dict(
    nyito=("Ki köti össze a két telephelyet?",
           "Egy cég két telephelye között alig van információáramlás. A szervezeti ábra szerint mindenki a saját vezetőjének "
           "jelent, de a valódi kapcsolatokat egy belső felmérés tárja fel: két munkatárs szinte minden telephelyek közötti "
           "ügyben közvetít. Ebben a gyakorlatban hálózati mutatókat számolsz, megmutatod, mit ér néhány távoli kapcsolat, és "
           "ágensalapú modellekkel vizsgálod, hogyan születnek egyszerű helyi szabályokból rendszerszintű minták."),
    gyak=[
        gy("A két híd",
           "A nyolc fős projektcsapat két csoportból áll. Hat tagnak három, kettőnek két kollégával van közvetlen kapcsolata, a "
           "vezető mégis úgy érzi, két ember nélkül megállna a munka.",
           "Tippeld meg, melyik csomópontnak a legnagyobb a közöttisége, majd ellenőrizd a **K19** nézetben. Ezután építs egy "
           "második hidat a két csoport közé.",
           "A 4. és az 5. csomópontnak (0,571): rajtuk halad át a két csoport közötti összes legrövidebb út, pedig a "
           "fokszámuk (3) nem nagyobb, mint a legtöbb kollégáé. A második híd csökkenti a közöttiségüket és az átlagos úthosszt is: a "
           "csapat kevésbé sérülékeny, ha valamelyikük szabadságra megy. A fokszám a népszerűséget, a közöttiség a "
           "közvetítő szerepet méri – a kockázat az utóbbiban rejlik."),
        gy("Enyhe preferencia, erős elkülönülés",
           "Egy irodaházban a csapatok szabadon választhatnak asztalt. Senki sem akar elkülönülni, mindenki csak azt "
           "szeretné, ha a szomszédai legalább egy része a saját csapatából lenne. Egy hónap múlva mégis teljesen külön ülnek.",
           "A **K19** nézet Schelling-lapján keresd meg azt a küszöböt, ahol a rendszer erős elkülönülésbe fordul, és vesd "
           "össze a két frissítési sorrendet.",
           "Már viszonylag enyhe egyéni elvárás (a szomszédok harmada-fele legyen hasonló) erős elkülönüléshez vezet. A kimenet "
           "nem következik közvetlenül a szándékokból: senki sem akarta, mégis kialakult. A frissítési sorrend (ki lép "
           "előbb) a részleteket megváltoztatja, a jelenséget nem. Vezetőként ezért nem elég a szándékokat kérdezni; a szabályok "
           "rendszerszintű következményeit is meg kell nézni."),
        gy("Néhány távoli kapcsolat",
           "A cég öt telephelye között a hírek lassan terjednek, mert mindenki csak a saját egységével beszél. A HR "
           "vezető néhány telephelyek közötti mentorpárt hozna létre.",
           "A **D35** nézetben nézd meg, hány távoli kapcsolat kell az átlagos úthossz felezéséhez.",
           "Meglepően kevés: néhány véletlen távoli kapcsolat drasztikusan lerövidíti az utakat, mert egy távoli kapcsolat "
           "egyszerre sok csomópontpár útját rövidíti le. A kicsi világ hatása miatt a mentorprogramot nem kell "
           "mindenkire kiterjeszteni; néhány jól elhelyezett kapcsolat is elég ahhoz, hogy a hírek gyorsan körbeérjenek."),
        gy("Hol koncentrálódik a kereslet és a bizalom?",
           "A webáruház forgalmának nagy része néhány termékből jön, a vásárlók nagy része néhány ajánlón keresztül érkezik, "
           "és a te szakmai kapcsolataid is néhány emberen keresztül futnak.",
           "A **D37**, a **D07** és a **D28** nézetben vizsgáld meg a koncentrációt a keresletben, az ajánlásokban és a saját kapcsolati hálódban.",
           "A hosszú farokban sok kis tétel együtt jelentős lehet, de a fej kis része viszi a forgalom nagyobbik részét. Az "
           "ajánlási eredetfa megmutatja, kinek az ajánlása indít hosszú láncokat. A saját célábrádon pedig az a kérdés, "
           "hogy a fontos kapcsolataid közül melyiket tartod életben, és melyik hiányzik. A koncentráció nem jó vagy rossz: "
           "azt mutatja meg, hol sérülékeny a rendszer."),
        gy("Négy szabály, végtelen viselkedés",
           "Az Életjáték négy egyszerű szabálya alapján egy négyzetrács sejtjei élnek vagy elhalnak. Egy fejlesztői "
           "csapatépítőn azt kérdezik: lehet-e előre tudni, mi lesz egy alakzatból?",
           "A **K38** nézetben tippeld meg, hány lépés után ismétlődik a sikló, majd indítsd el a siklóágyút és az R-pentominót.",
           "A sikló 4 lépés után veszi fel újra az alakját, átlósan egy cellával arrébb. A siklóágyú újra és újra siklókat "
           "bocsát ki, ezért korlátlanul nő; az R-pentominó öt sejtből indulva több mint ezer lépésig fejlődik, mielőtt "
           "beáll. Az Életjáték univerzális számítógép: viselkedése általában nem jelezhető előre rövidítéssel, csak "
           "szimulációval. Ez a tanulság a szervezeti szabályokra is igaz."),
        gy("Rend, minta, káosz egy sorban",
           "Az egydimenziós sejtautomatákban minden sejt csak a két szomszédja alapján változik. Mégis egyes szabályok "
           "szabályos mintát, mások kaotikusat adnak.",
           "A **K39** nézetben hasonlítsd össze a 30-as, a 90-es, a 110-es és a 184-es szabályt egyetlen sejtből és véletlen "
           "kezdőállapotból. A káoszjátékban becsüld meg a Sierpiński-háromszög dimenzióját dobozszámlálással.",
           "A 90-es szabály egyetlen sejtből a Sierpiński-háromszöget rajzolja, a 30-as kaotikus mintát ad, a 110-es "
           "összetett, egymással kölcsönható struktúrákat, a 184-es pedig a forgalom egyszerű modellje. A Sierpiński-háromszög "
           "dimenziója log 3/log 2 ≈ 1,585: több, mint egy vonalé, kevesebb, mint egy síklapé. Négyzettel és 0,5-ös aránnyal "
           "a káoszjáték egyenletesen kitölti a négyzetet, mert a négy kicsinyített másolat hézag nélkül fedi le."),
        gy("A hálózat dokumentálása",
           "A szervezetfejlesztési tanácsadó hálózati elemzését a megrendelő meg akarja ismételni a következő évi adatokon.",
           "Az **N21** notebookban építsd fel a hálózatot szomszédsági táblából, és dokumentáld a frissítési sorrendet és a peremfeltételt.",
           "A hálózati és ágensalapú eredmény csak akkor ismételhető meg, ha a hálózat forrása (ki kivel áll kapcsolatban, "
           "milyen kérdés alapján), a frissítési sorrend és a peremfeltétel is dokumentált. Ezek nélkül egy év múlva nem "
           "lehet eldönteni, hogy a változás a szervezetben vagy a módszerben történt."),
    ])

# ---------------------------------------------------------------- 22. fejezet
G[22] = dict(
    nyito=("Mit tesz a versenytárs, ha tudja, mit teszünk?",
           "Két tanácsadó cég ugyanarra a két pályázatra készül: egy nagyra és egy kisebbre. Ha mindketten a nagyot célozzák, "
           "az esélyük megfeleződik; ha szétválnak, mindkettő nyerhet. A cégvezető kiszámítható stratégiát akar, a "
           "stratégiai vezető szerint éppen ez a gond. Ebben a gyakorlatban legjobb válaszokat és egyensúlyokat keresel, "
           "megmutatod, miért van ára a kiszámíthatóságnak, és kipróbálod, hány lépést gondolnak előre az emberek."),
    gyak=[
        gy("Három front, hat egység",
           "Két cég három piaci szegmensben verseng, és mindkettő hat egységnyi értékesítői kapacitást oszt szét. Egy "
           "szegmenst az nyer, aki többet tesz bele.",
           "Tippeld meg a legerősebb tiszta elosztást, majd játssz a **K20** nézetben a gép ellen legalább öt kört. Mutasd "
           "meg, hogy az egyenletes (2; 2; 2) elosztást mi győzi le, és azt mi győzi le.",
           "Nincs legerősebb tiszta elosztás: minden kiszámítható elosztásnak van ellenszere, mert a nyerés nem tranzitív. "
           "A (2; 2; 2) ellen például a (3; 3; 0) két szegmenst nyer, de a (3; 3; 0) ellen a (4; 0; 2) vagy a (0; 4; 2) "
           "nyer. Az egyensúly ezért kevert stratégia. A vezetői tanulság: ha a versenytárs ismeri az elosztásodat, "
           "le fogja győzni – a kiszámíthatóságnak ára van."),
        gy("Nagy vagy kis pályázat?",
           "A versenytárs eddig mindig a nagy pályázatot célozta. A cégvezető azt kérdezi, mit tegyetek, ha ez most is így lesz.",
           "A **K20** nézet pályázati lapján keresd meg a közömbösségi pontot és azt a keretarányt, amelynél megszűnik a "
           "kevert egyensúly.",
           "Ha a versenytárs 0,8 valószínűséggel célozza a nagy pályázatot, nektek a két pályázat egyenértékű; a kevert "
           "egyensúlyban mindketten így választanak. Ha a versenytárs ennél gyakrabban megy a nagyra, nektek a kicsi a jobb, "
           "és fordítva. Ha a két pályázat értéke nagyon különbözik, a kevert egyensúly megszűnik, és mindenki a nagyot "
           "célozza. A döntés tehát a másik fél várható viselkedésén múlik, és ezt ki kell mondani."),
        gy("Kétharmados szépségverseny",
           "Egy vezetői képzésen mindenki 0 és 100 közötti számot ír fel; az nyer, akinek a száma a legközelebb van az "
           "összes szám átlagának kétharmadához.",
           "A **K40** nézetben tippeld meg az első kör nyerő számát, majd add meg a saját tippedet. Hogyan változik a nyerő "
           "szám, ha a gondolkodási mélység 0,5, illetve 3?",
           "A Nash-egyensúly 0, de az emberek átlagosan másfél lépést gondolnak előre: a kognitív hierarchia modell szerint "
           "az átlag kb. 33,5, a nyerő szám kb. 22. Aki 0-t ír, a játékelméletileg „helyes” választ adja, és szinte "
           "biztosan veszít. Stratégiai helyzetben nem az a kérdés, mit tenne egy tökéletesen racionális versenytárs, hanem az, "
           "hány lépést gondol előre a valódi."),
        gy("Tíz kör után",
           "A képzés résztvevői tíz kört játszanak egymás után, és minden kör után látják a nyerő számot.",
           "Játssz le a **K40** nézetben tíz kört p = 2/3 és p = 1,2 mellett. Merre csúsznak a tippek, és mi a Nash-egyensúly a két esetben?",
           "p = 2/3 mellett a tippek a nulla felé csúsznak, mert mindenki a korábbi nyerő szám kétharmadát célozza; p = 1,2 "
           "mellett felfelé, a 100 felé, mert ott a felső határ az egyensúly. A tanulás tehát az egyensúly felé viszi a "
           "csoportot, de ehhez ismétlés és visszajelzés kell. Egyszeri helyzetben a valódi gondolkodási mélység számít."),
        gy("A számítás ellenőrzése",
           "A stratégiai vezető a kevert egyensúlyt egy második eszközzel is ki akarja számolni, mielőtt az igazgatóság elé viszi.",
           "Az **E22** munkafüzetben számold ki a közömbösségi pontot, az **N22** notebookban lineáris programozással a Blotto kevert egyensúlyát.",
           "A közömbösségi pont q* = 0,8 a munkafüzetben is kijön. A Blotto kevert egyensúlya azt mutatja meg, milyen arányban "
           "érdemes az egyes elosztásokat választani, hogy a versenytárs ne tudjon kihasználni. A gyakorlatban ez nem kockadobás, "
           "hanem annak elfogadása, hogy a terv egy része szándékosan kiszámíthatatlan marad."),
    ])

# ---------------------------------------------------------------- 23. fejezet
G[23] = dict(
    nyito=("A közös tározó és a közös iroda",
           "Az ipari park cégei egy közös víztározóból vételeznek. Mindenki tudja, hogy a túlvételezés mindenkinek árt, mégis "
           "minden aszályos nyáron ugyanaz történik. Egy irodaházban pedig a hibrid munka bevezetése után vagy mindenki "
           "bejön, és nincs hely, vagy senki sem, és üres az iroda. Ebben a gyakorlatban megvizsgálod, mikor tartható fenn "
           "az együttműködés, a készletmérleggel összeveted a szabályokat, és megmutatod, miért nem elég egy jó szabályt kihirdetni."),
    gyak=[
        gy("Mikor éri meg együttműködni?",
           "Két beszállító minden negyedévben eldönti, betartja-e a közös minőségi megállapodást. Az egyéni csábítás az, "
           "hogy a másik rovására spóroljon.",
           "A **D43** nézetben állíts be kifizetéseket, ellenőrizd a fogolydilemma feltételeit, és keresd meg, milyen "
           "folytatási valószínűség mellett tartható az együttműködés.",
           "Az együttműködés akkor tartható fenn, ha a folytatás valószínűsége legalább (T − R)/(T − P), ahol T a csábítás, "
           "R a közös együttműködés, P a közös csalás kifizetése. Minél nagyobb a csábítás, annál hosszabb közös jövő kell. "
           "Vezetőként ezért nem az egyszeri megállapodást, hanem a hosszú távú kapcsolatot kell építeni: a jövő árnyéka "
           "tartja fenn az együttműködést."),
        gy("Három szabály a tározóra",
           "Az ipari park cégei háromféle vételezési szabályról vitatkoznak. Mindegyik másképp osztja el a vizet aszályos héten.",
           "A **K21** nézetben hasonlítsd össze a három szabályt, és ellenőrizd, hogy a készletmérleg minden esetben bezárul. "
           "Ezután adj hozzá egy csalót.",
           "A három szabály 650, 840 és 780 pontos közösségi hasznot ad. A készletmérleg minden esetben bezárul: a kezdő "
           "készlet, a beáramlás és a vételezés pontosan kiadja a záró készletet – ha nem, a modell hibás. A csaló sokat nyer, "
           "de a közösség többet veszít, mert a tározó hamarabb ürül ki. Egy szabály tehát csak akkor működik, ha a "
           "vételezést mérik, és a túlvételezésnek következménye van."),
        gy("Megéri-e befizetni a közös alapba?",
           "A park cégei közös alapot hoznak létre a tározó karbantartására. Minden befizetett forintot egy szorzóval növelnek, "
           "és egyenlően osztanak szét.",
           "A **K21** nézet közjószág-lapján keresd meg azt a szorzót, amelynél a befizetés egyénileg is megéri.",
           "A befizetés egyénileg csak akkor éri meg, ha a szorzó nagyobb a résztvevők számánál; addig mindenki jobban jár, ha "
           "a többiek fizetnek. A hatékonysági feltétel (a közösség egészének megéri) és a részvételi feltétel (mindenkinek "
           "külön is megéri) között rés van. Ezt a rést kell intézményi megoldással áthidalni: tagsági feltétellel, "
           "átláthatósággal, következménnyel."),
        gy("Hányan jönnek be az irodába?",
           "Száz kolléga maga dönti el, mikor jön be. Egy irodai nap értéke 10 + 0,4n − 0,006n² pont, ha n kolléga van bent; "
           "az otthoni napé 12 pont.",
           "Tippeld meg a **K41** nézetben, hányan lesznek bent hosszú távon. Mekkora a csapat többlete az egyéni egyensúlyban "
           "és a közösségi optimumban?",
           "Kb. 61-en: ott az irodai nap éppen annyit ér, mint az otthoni, ezért a bejárók többlete nulla. A csapatnak 42 fő "
           "lenne a legjobb, 177 pont többlettel. A zsúfoltság az egyéni egyensúlyban az iroda minden előnyét felemészti, "
           "mert a következő belépő nem számol azzal, hogy a többieknek is rontja a napját. Ez az externália."),
        gy("Díj vagy kvóta?",
           "A vezetőség kétféle beavatkozásról vitatkozik: napi díjat vezetne be az irodai helyekért, vagy 42 asztalos "
           "foglalási rendszert.",
           "A **K41** nézetben állítsd be a Pigou-díjat (4,24 pont), majd a kezdő létszámot 20 főre. Mi történik, és miért? "
           "Hasonlítsd össze a díjat a 42 asztalos kvótával.",
           "A díj 61 főnél jól működik: a létszámot 42-re csökkenti. 20 fős kezdő létszámnál viszont az iroda kiürül, mert a "
           "kevés bejáró számára az irodai nap a díjjal együtt kevesebbet ér az otthoninál. A kvóta nem csökkenti az irodai nap "
           "értékét, így ezt a csapdát elkerüli. A szabályozó eszköz kiválasztásakor tehát nemcsak az egyensúlyt, hanem az "
           "odavezető utat is meg kell nézni."),
        gy("A saját szabályod és a kijátszása",
           "Az ipari park cégei a te javaslatodat várják egy új vételezési szabályra. Előtte szeretnéd tudni, hogyan lehetne kijátszani.",
           "Az **E23** munkafüzetben és az **N23** notebookban számold újra a tározó heti mérlegét, és tervezz egy saját "
           "szabályt egy lehetséges kijátszással.",
           "A jó szabályt úgy kell megtervezni, mintha a résztvevők keresnék a kiskapukat – mert keresik. Ha a kijátszás "
           "nyeresége nagyobb a lebukás várható költségénél, a szabály nem fog működni. A notebook minden futásban ellenőrzi, "
           "hogy a készletmérleg bezárul; ha a kijátszás után sem, azt is meg kell nézni, hol tűnt el a víz."),
    ])

# ---------------------------------------------------------------- 24. fejezet
G[24] = dict(
    nyito=("Három szakértő, egy előrejelzés",
           "Az ügyfélszolgálati központ vezetője minden este becslést kér a másnapi ügyfélszámra. Három tapasztalt "
           "csoportvezetőtől kérdez, akik rendszerint nem értenek egyet. Eddig mindig a legtapasztaltabbat követte. Ebben a "
           "gyakorlatban megmutatod, miért ér többet a három becslés átlaga a legjobb egyéni becslésnél, miért tűnhet el egy "
           "jó stratégia az utánzással, és hogyan tanul egy szervezet a saját szabályairól is, nem csak a hibáiból."),
    gyak=[
        gy("Kinek higgyünk?",
           "A három csoportvezető 480, 545 és 560 ügyfelet mond. Másnap 520 ügyfél jön.",
           "Add meg a saját becslésedet, majd a **K22** nézetben mozgasd a becsléseket: mikor kicsi a diverzitás, és mi "
           "történik ilyenkor a csoportátlag hibájával?",
           "A csoportátlag 528,3, a négyzetes hibája 69,4, sokkal kisebb az egyéni hibák átlagánál (1275,0), mert a becslések "
           "ellentétes irányba tévednek. A különbség a diverzitás (1205,6): a csoport hibája mindig az átlagos egyéni hiba "
           "mínusz a diverzitás. Ha mindenki ugyanazt mondja, a diverzitás nulla, és a csoport semmivel sem okosabb a "
           "tagjainál. Ezért kell a becsléseket a megbeszélés *előtt* összegyűjteni: a vita közelíti őket egymáshoz."),
        gy("Az új stratégia, amely nem tud megjelenni",
           "Egy értékesítési csapatban a munkatársak azt a módszert veszik át, amelyik a legjobban működik a kollégáiknál. "
           "Egy új, jobb módszert senki sem próbált még ki.",
           "A **K22** nézet replikátorlapján kapcsold ki az utánpótlást, és figyeld, megjelenik-e a D stratégia.",
           "Nem jelenik meg: a replikátorlépés az arányt szorozza, és a nulla arány nulla marad. Az utánzás csak a már meglévő "
           "stratégiák között választ; újat nem hoz létre. Ha a szervezet csak a bevált gyakorlatot másolja, egy jobb "
           "módszer sosem kap esélyt. A kísérletezés (az „utánpótlás”) ezért nem pazarlás, hanem a tanulás feltétele."),
        gy("Hibát javítunk, vagy a szabályt?",
           "A projektek rendszeresen késnek. A csapat minden alkalommal szorosabb ellenőrzést vezet be, de a késések maradnak.",
           "A **D51** nézetben hasonlítsd össze az egyhurkú és a kéthurkú tanulási választ több körön át.",
           "Az egyhurkú tanulás a cselekvést igazítja a meglévő szabályhoz (több ellenőrzés), a kéthurkú magát a szabályt "
           "kérdőjelezi meg (talán a határidők tervezése rossz). Ha az egyhurkú válasz körről körre ugyanazt a hibát hozza, "
           "a szabályban van a gond. A kéthurkú tanulás kényelmetlenebb, mert a saját feltevéseinket kell felülvizsgálni, de "
           "csak ez szünteti meg a visszatérő hibát."),
        gy("Hogyan ne felejtsd el?",
           "Egy új vezetőnek 30 nap múlva vizsgát kell tennie egy szabályozási anyagból. Most egyszer elolvasta.",
           "A **D21** nézetben tervezz ismétlési időpontokat a vizsgáig.",
           "Az egyre hosszabb időközönként ismételt felidézés tartósabb tudást ad, mint az egyszeri, hosszú tanulás: minden "
           "felidézés lassítja a felejtést. A jó terv az első napokban sűrű, később ritkább ismétléseket tartalmaz, és az "
           "ismétlés aktív felidézés (önellenőrző kérdés), nem újraolvasás."),
        gy("Az azonosság ellenőrzése",
           "A központ vezetője a csoportátlag módszerét be akarja vezetni, és a minőségügy kéri a matematikai hátterének ellenőrzését.",
           "Az **E24** munkafüzetben és az **N24** notebookban ellenőrizd a diverzitás-azonosságot és egy replikátorlépést.",
           "Az azonosság gépi pontossággal teljesül: 1275,0 = 1205,6 + 69,4. Ez nem tapasztalati szabály, hanem algebrai "
           "azonosság, ezért minden becslési helyzetben érvényes. Ami tapasztalati, az a diverzitás nagysága: ezt a "
           "becslők függetlensége és eltérő nézőpontja adja."),
    ])

# ---------------------------------------------------------------- 25. fejezet
G[25] = dict(
    nyito=("A megbeszélés, amelyen mindenki egyetért, és semmi sem történik",
           "A projektportfólió-bizottság három órán át vitatkozott arról, melyik projekt induljon elsőként. A végén a "
           "legmagasabb rangú tag javaslata nyert, és két hét múlva kiderült, hogy a csapat fele nem érti, miért. Ebben a "
           "gyakorlatban szétválasztod az információs és az érdekbeli eltérést, csapatszerep- és kompetenciatérképet "
           "készítesz, és olyan megbeszélést tervezel, amelyből megállapodás és felelős is születik."),
    gyak=[
        gy("Miről szól valójában a vita?",
           "A CASE03 bizottságának három tagja nem ugyanazt a projektet indítaná elsőként. Mindenki külön megadta a súlyait és a "
           "kockázatbecslését.",
           "Az **F25** nézetben vizsgáld meg az egyéni értékeléseket: a becslések vagy a súlyok eltérése okozza a vitát?",
           "Ha a közös (medián) kockázatbecslés után a súlyok eltérése nem változtat a sorrenden, a vita információs volt: "
           "a becslések tisztázása elég, a súlyokról nem kell vitatkozni. Ha a sorrend a súlyokon múlik, maradó érdek- és "
           "értékeltérés van: erről tárgyalni kell, vagy a robusztusságot kell vizsgálni. A független egyéni értékelés a "
           "vita előtt éppen ezt a kettőt választja szét."),
        gy("Hol tart a csapat?",
           "Az új projektcsapat két hónapja dolgozik együtt. Az első lelkesedés után most gyakoriak a súrlódások.",
           "A **D44** nézetben rendeld a csapat jelenlegi fázisához a megválaszolatlan kérdéseket.",
           "A súrlódás a csapatfejlődés természetes szakasza: ilyenkor a szerepek, a döntési jogok és a munkamódszerek még "
           "nincsenek tisztázva. A vezető dolga nem a konfliktus elfojtása, hanem ezeknek a kérdéseknek a kimondása és "
           "lezárása. A fázismodell keret a beszélgetéshez, nem menetrend: a csapat vissza is léphet egy korábbi szakaszba, "
           "ha új tag érkezik vagy változik a feladat."),
        gy("Ki mit hoz, és mi hiányzik?",
           "A csapat egy új, összetett feladatot kap. A vezető tudni szeretné, megvannak-e a szükséges készségek, és ki "
           "hogyan kezeli a konfliktust.",
           "A **D11**, a **D48a**, a **D45** és a **D47** nézetben készíts konfliktuskezelési, szerep- és kompetenciatérképet "
           "a saját csapatodról, és nézd meg, milyen vezetési stílust kíván a csapat jelenlegi érettsége.",
           "A kompetenciatérkép két kérdésre felel: le van-e fedve minden szükséges készség, és van-e tartalék (legalább két "
           "megfelelő szintű tag). Ha valamelyik készséghez csak egy ember ért, a csapat sérülékeny. A helyzetfüggő vezetés "
           "hasznos kérdéseket tesz fel (mennyire felkészült és elkötelezett a csapat?), de előírásait az empirikus "
           "vizsgálatok csak részben támasztják alá, ezért vizsgálandó keretként kezeld."),
        gy("Visszajelzést kérni, nem várni",
           "Az éves értékelés előtt szeretnél két kollégától visszajelzést kérni, de nem tudod, hogyan kérdezz úgy, hogy "
           "őszinte választ kapj.",
           "A **D14**, a **D18**, a **D27** és a **D34** nézetben tervezz egy visszajelzést kérő, erősségekre építő beszélgetést.",
           "A Johari-ablak vak mezője az, amit mások látnak rólad, te nem: ide csak visszajelzéssel lehet belátni. Az "
           "erősségekre építő kérdés („mikor láttál a legjobb formámban?”) könnyebben ad őszinte választ, mint a „mit "
           "csinálok rosszul?”. A beszélgetési mintázat pedig megmutatja, ki mennyit beszél: ha egy-két ember uralja a "
           "megbeszélést, a többiek tudása elvész."),
        gy("Kinek mi számít?",
           "Egy új szolgáltatás bevezetésénél egy fontos partnercég vezetőjét kell megnyerni. Nem ismered jól a helyzetét és "
           "az értékeit.",
           "A **D31**, a **D33a**, a **D33b**, a **D09** és a **D42** nézetben gondold végig egy érintett szükségleteit és "
           "társadalmi helyzetét.",
           "A szükségletek és a tőkefajták (gazdasági, kulturális, kapcsolati) segítenek megérteni, mit nyerhet vagy veszíthet "
           "a partner a döntéssel. Az ajándékozási normák figyelmeztetnek: egy gesztus kapcsolatot épít, de közszférában "
           "vagy beszerzési helyzetben összeférhetetlen lehet. A státuszjelzés és a tény különbsége pedig arra emlékeztet, "
           "hogy egy cím vagy rang még nem bizonyíték a tudásra."),
        gy("Megállapodáslap",
           "A bizottsági ülés végén mindenki bólint, de senki sem tudja pontosan, ki mit vállalt.",
           "Az **E25** munkafüzetben készíts megállapodáslapot (feladat – felelős – határidő – visszajelzés), és sorold fel "
           "a fennmaradó nézeteltéréseket.",
           "A jó megállapodáslapon minden feladatnak egy felelőse van, és a határidő mellett az is szerepel, honnan tudjuk, "
           "hogy elkészült. A fennmaradó nézeteltérések listája nem kudarc, hanem becsületes rögzítése annak, miről kell még "
           "beszélni. Ha a lista üres, de a folyosón folytatódik a vita, a megbeszélés nem ért véget, csak abbamaradt."),
    ])

# ---------------------------------------------------------------- 26. fejezet
G[26] = dict(
    nyito=("Az MI-válasz, amely meggyőzően hangzik",
           "A flottadöntés előkészítéséhez egy munkatárs nagy nyelvi modellt kérdezett meg. A válasz összefoglalja a "
           "jelölteket, számokat ad, hivatkozik egy tanulmányra, és határozottan a D-t javasolja. Az igazgató másnap reggel "
           "be akarja tenni az előterjesztésbe. Ebben a gyakorlatban végigviszed az ellenőrzést: minden állítást forráshoz "
           "vagy tesztelt számításhoz kötsz, elkülöníted a generált és az igazolt állítást, és hibajavítási naplót vezetsz."),
    gyak=[
        gy("Mi kerülhet az előterjesztésbe?",
           "Az MI-válasz öt állítást tartalmaz a jelöltekről. Mindegyik hihetőnek tűnik.",
           "Tippeld meg, hány állítás lesz ellenőrzés után igazolt, majd a **K23** nézetben jelöld, mit fogadnál el "
           "ellenőrzés nélkül. Futtasd az ellenőrzéseket egyenként, és figyeld a státuszok változását.",
           "Csak egy: a D és az A pontszámáról szóló. Kettő elutasított, egy forrásra vár, egy jelölt marad. Az elutasított "
           "állításról kiderült, hogy hibás vagy korlátot sért; a „forrásra vár” állítás lehet igaz, de nincs "
           "alátámasztva. Ha az ellenőrzés előtt többet elfogadtál volna, az automatizálási torzítás működött: a "
           "magabiztos megfogalmazás nem bizonyíték."),
        gy("Három MI-javaslat egy új alternatívára",
           "Az MI három új alternatívát is javasolt: osztott használatú flottát, részleges bérletet és egy kerékpáros "
           "programot. Az igazgató lelkes.",
           "A **K23** nézetben értékeld a három javaslatot a kötelező korlátok és a célfa alapján.",
           "Az alternatívagenerálás az MI egyik legjobb felhasználása, mert a lehetőségek terét bővíti, és a végső "
           "értékelés nálad marad. A javaslatokat azonban ugyanúgy kell szűrni, mint a sajátjaidat: a kötelező korlátot "
           "(például a heti 240 km) sértő javaslat kiesik, akármilyen ötletes. A célfa megmutatja, melyik cél felé visz "
           "egy-egy javaslat, és melyikről hallgat."),
        gy("A „D első” javaslat kritikája",
           "Az MI határozottan a D-t ajánlja. Te az igazgatónak nem egy ellenvéleményt, hanem a javaslat feltevéseit akarod megmutatni.",
           "A **K23** nézetben írj feltevéskritikát a „D első” javaslathoz.",
           "A D első helye a bázissúlyokon múlik: ha a költség súlya 0,44 fölé nő, az A megelőzi; a minimax megbánás szerint "
           "pedig az A a robusztusabb választás. Az MI-válasz ezt nem említi, mert nem kérdezték. A jó feltevéskritika "
           "nem vitatja az eredményt, hanem kimondja, milyen feltételek mellett érvényes, és mi fordítaná meg."),
        gy("Az MI számai a tesztelt számítás mellett",
           "Az MI-válasz számokat is ad. A belső ellenőr azt kéri, hogy minden számot egy tesztelt számítás igazoljon.",
           "Az **N26** notebookban futtasd a CASE02 számításait, és vesd össze egy (opcionális, alaphelyzetben kikapcsolt) "
           "MI-válasz számaival. Vezess hibajavítási naplót.",
           "A számszerű eredményt mindig a tesztelt számítás adja, a nyelvi modell legfeljebb a számítás eredményéből ír "
           "szöveget. A nyelvi modell a számolásban is tévedhet, és a hibát nem mindig jelzi. A hibajavítási napló "
           "(állítás – ellenőrzés – eredmény – javítás) teszi átláthatóvá, mi került a dokumentumba és miért; egy későbbi "
           "felülvizsgálatnál ez a legfontosabb dokumentum."),
    ])

# ---------------------------------------------------------------- 27. fejezet
G[27] = dict(
    nyito=("Kétoldalas feljegyzés hétfőre",
           "A flottadöntés elemzése elkészült: értékfüggvények, súlyok, TOPSIS, PROMETHEE, szimuláció, forgatókönyvek. Az "
           "ügyvezető hétfőre kétoldalas feljegyzést kér, amelyből kiderül, mit javasolsz, miért, milyen feltételek mellett, "
           "és mikor kell újra elővenni a kérdést. Ebben a gyakorlatban feltételes ajánlást írsz, újranyitási feltételeket "
           "rögzítesz, és a saját döntési projekted is végigviszed a helyzetlaptól a feljegyzésig."),
    gyak=[
        gy("Mit írjunk az első mondatba?",
           "A bázissúlyokkal a D nyer, a minimax megbánás szerint az A. A költségsúly-küszöb 0,44. Az ügyvezető egy mondatot "
           "kér az első bekezdésbe.",
           "Az **F27** nézetben változtasd a költségsúlyt és a forgatókönyvet, és figyeld, hogyan változik a feljegyzés. Adj "
           "meg legalább három újranyitási feltételt.",
           "A jó első mondat feltételes: „a D-t javasoljuk, ha a költség súlya 0,44 alatt marad; ha a legrosszabb "
           "forgatókönyvekre érzékenyebbek vagyunk, az A a robusztusabb választás”. Az újranyitási feltételek mérhetők és "
           "előre rögzítettek: például ha a költségsúly 0,44 fölé emelkedik, ha a töltőpont-kiesés negyedévente meghaladja "
           "a 3 napot, vagy ha tartós energiaár-ugrás következik be. Mindegyikhez az is tartozik, melyik számítást kell "
           "újrafuttatni."),
        gy("Egy hosszú kör vagy három rövid?",
           "A saját projekted elemzésére hat hét áll rendelkezésre. Elvégezhetnéd egyben az egészet, vagy három kétheti "
           "körben, mindegyik végén egy átadható eredménnyel.",
           "A **D49** nézetben hasonlítsd össze az egy hosszú és a három lezárt munkaciklust.",
           "Három lezárt ciklusnál minden kör végén van átadható eredmény, és egy alapvető hiba (rossz kérdés, hiányzó "
           "kritérium, rossz adat) korán kiderül, amikor még olcsó javítani. Egy hosszú körnél a hiba csak a végén "
           "derül ki, amikor már nincs idő újrakezdeni. A rövid ciklus nem gyorsabb munka, hanem korábbi visszajelzés."),
        gy("A teljes elemzés egy futtatással",
           "A belső ellenőr azt kéri, hogy a feljegyzés minden száma egyetlen futtatással reprodukálható legyen.",
           "Az **E27** munkafüzetben és az **N27** notebookban reprodukáld a CASE02 teljes elemzését, és ellenőrizd a referenciaértékeket.",
           "A notebook az előszűréstől a Markov-modellig minden számítást elvégez, és minden referenciaértéket ellenőriz: "
           "első hely D (73,375), költségsúly-küszöb 0,4409, minimax megbánás A, a D a forgatókönyvek közül háromban nyer, "
           "az E kiesik. Ha egy szám eltér, a hiba helye is látszik. A reprodukálható csomag a feljegyzés hitelességének "
           "alapja: aki kételkedik, maga is lefuttathatja."),
        gy("A saját döntési projekted",
           "Választottál egy valódi döntést a saját munkádból. Most a helyzetlaptól a feljegyzésig végigviszed.",
           "Kövesd a lenti folyamatábrát és a lépésenkénti mintapromptokat, majd értékeld a projektet a tankönyv 27. "
           "fejezetének szempontjai szerint.",
           "A jó projekt nem a legtöbb módszert használja, hanem azokat, amelyek a döntési kérdésre felelnek, és minden "
           "eredményét a feltevéseire vezeti vissza. Ha két módszer eltérő eredményt ad, nem a „jobbat” kell kiválasztani, "
           "hanem meg kell keresni, melyik feltevés okozza az eltérést, és melyik illik jobban a helyzethez. A feljegyzés "
           "végén a fennmaradó nézeteltérések és a nyitott kérdések is szerepelnek."),
    ])
