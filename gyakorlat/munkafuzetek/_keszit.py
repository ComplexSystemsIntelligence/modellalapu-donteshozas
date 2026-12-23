#!/usr/bin/env python3
"""A Döntés közben 21 Excel-munkafüzetének előállítása. Futtatás: python3 _keszit.py, utána a képletek
újraszámolása LibreOffice-szal (a skill recalc.py szkriptjével) és az Ellenőrzés lap vizsgálata."""
import csv, sys
from pathlib import Path
from openpyxl.utils import get_column_letter as CL
from openpyxl.chart import BarChart, LineChart, Reference
from openpyxl.worksheet.datavalidation import DataValidation
sys.path.insert(0, str(Path(__file__).parent))
from _alap import Munkafuzet
HERE = Path(__file__).parent; ESETEK = HERE.parents[1] / "_shared" / "esetek"
B, FL, SZ, ER, ERZ = "Bemenet", "Feltevések", "Számítás", "Eredmény", "Érzékenység"
def q(lap, c): return f"'{lap}'!{c}"
def grafikon(m, lap, cim, kat, adatok, hova, tipus="bar", ycim=""):
    ch = BarChart() if tipus == "bar" else LineChart()
    ch.title = cim; ch.y_axis.title = ycim; ch.roundedCorners = False; ch.height = 7.5; ch.width = 16
    ch.add_data(adatok, titles_from_data=True); ch.set_categories(kat)
    ch.x_axis.delete = False; ch.y_axis.delete = False
    if ch.legend: ch.legend.overlay = False
    if ch.title: pass
    m.lap(lap).add_chart(ch, hova)

C2X = [[10, 150, 600, 6, 8, 65], [12, 90, 550, 5, 8, 75], [14, 30, 400, 4, 7, 85], [11, 70, 450, 3, 9, 80], [9, 10, 180, 4, 7, 70]]
C2N = ["C1 költség (M Ft)", "C2 kibocsátás (g/km)", "C3 hatótáv (km)", "C4 kiesés (nap/év)", "C5 szervizpont (db)", "C6 komfort (pont)"]
C2IR = ["min", "min", "max", "min", "max", "max"]; C2L = [8, 0, 200, 0, 0, 0]; C2U = [18, 200, 600, 20, 10, 100]; C2W = [0.35, 0.15, 0.15, 0.15, 0.10, 0.10]
ALT = ["A", "B", "C", "D", "E"]

def case02_bemenet(m, sor=3, minhat=True):
    """A CASE02 adatait a Bemenet lapra írja: B..G oszlop kritériumok, sorok A..E; alatta irány, horgonyok, súlyok."""
    m.cim(B, 1, 1, "CASE02 – nyers adatok (szintetikus)")
    m.fej(B, sor, 1, ["Alternatíva"] + C2N, [16] + [15] * 6)
    for i, (a, r) in enumerate(zip(ALT, C2X)):
        m.k(B, sor + 1 + i, 1, a)
        for j, x in enumerate(r): m.be(B, sor + 1 + i, 2 + j, x)
    for k, (nev, vals) in enumerate([("irány", C2IR), ("alsó horgony L", C2L), ("felső horgony U", C2U), ("súly w", C2W)]):
        m.k(B, sor + 7 + k, 1, nev)
        for j, v in enumerate(vals): m.be(B, sor + 7 + k, 2 + j, v, "0.00" if nev == "súly w" else None)
    m.k(B, sor + 11, 1, "súlyok összege"); m.k(B, sor + 11, 2, f"=SUM(B{sor+10}:G{sor+10})", "0.00")
    if minhat:
        m.k(B, sor + 13, 1, "kötelező min. hatótáv (km)"); m.be(B, sor + 13, 2, 250)
    m.szoveg(B, sor + 15, 1, "Kék betű, sárga háttér: módosítható. Az irány „min” (kisebb jobb) vagy „max” (nagyobb jobb).", True)
    return sor

M = {}
# ------------------------------------------------------------------ E02
def e02():
    m = Munkafuzet("E02", "Döntési helyzetlap", 2, "A döntési helyzetlap kitöltése, a hiányzó elemek jelzése és a döntés időzítésének vizsgálata a CASE02 példáján vagy egy saját döntésen.",
                   ["A Bemenet lap B oszlopában töltsd ki a helyzetlap mezőit (a CASE02 vázlata előre beírva).", "A Számítás lap jelzi, mely mezők üresek.", "Az Érzékenység lapon a döntési hét függvényében látod a tudás és a megvalósíthatóság alakulását.", "Az Ellenőrzés lap a CASE02 vázlat hiányainak számát veti össze a tankönyvvel (3)."])
    mez = [("Döntési kérdés", "Melyik mobilitási megoldást válasszuk a következő öt évre?"), ("Döntéshozó", "gazdasági igazgató a flottafelelős javaslatára"), ("Határidő", "a bérlet lejárta előtt 3 hónappal"),
           ("Célok", "alacsony ötéves költség; kis kibocsátás; megbízható szolgáltatás"), ("Kötelező korlátok", "hatótáv legalább 250 km"), ("Alternatívák", "A, B, C, D, E"), ("Érintettek", None),
           ("Fő bizonytalanságok", "energiaár, töltési infrastruktúra"), ("Hiányzó információ", None), ("Rendszerhatár", None)]
    m.cim(B, 1, 1, "Döntési helyzetlap"); m.fej(B, 3, 1, ["Mező", "Tartalom"], [26, 80])
    for i, (n, v) in enumerate(mez, 4): m.k(B, i, 1, n); m.be(B, i, 2, v)
    m.k(B, 16, 1, "Beszerzési átfutás (hét)"); m.be(B, 16, 2, 10); m.k(B, 17, 1, "A bérlet lejárta (hét)"); m.be(B, 17, 2, 24); m.k(B, 18, 1, "Tervezett döntési hét"); m.be(B, 18, 2, 8)
    m.fej(SZ, 1, 1, ["Mező", "Kitöltve (1/0)", "Megjegyzés"], [26, 14, 40])
    for i in range(10):
        r = i + 2; m.k(SZ, r, 1, f"={q(B, f'A{i+4}')}"); m.k(SZ, r, 2, f'=IF(LEN(TRIM({q(B, f"B{i+4}")}))>0,1,0)'); m.k(SZ, r, 3, f'=IF(B{r}=0,"hiányzik – pótolni","")')
    m.k(SZ, 13, 1, "Kitöltött mezők"); m.k(SZ, 13, 2, "=SUM(B2:B11)"); m.k(SZ, 14, 1, "Hiányzó mezők"); m.k(SZ, 14, 2, "=10-B13")
    m.k(SZ, 16, 1, "Legkésőbbi döntési hét"); m.k(SZ, 16, 2, f"={q(B, 'B17')}-{q(B, 'B16')}"); m.k(SZ, 17, 1, "A tervezett hét belefér?"); m.k(SZ, 17, 2, f'=IF({q(B, "B18")}<=B16,"igen","nem – a vásárlás kiesik")')
    m.cim(ER, 1, 1, "Összegzés"); m.k(ER, 3, 1, "Kitöltött / összes"); m.k(ER, 3, 2, f'={q(SZ, "B13")}&" / 10"'); m.k(ER, 4, 1, "Időzítés"); m.k(ER, 4, 2, f"={q(SZ, 'B17')}")
    m.lap(ER).column_dimensions["A"].width = 28; m.lap(ER).column_dimensions["B"].width = 40
    m.fej(ERZ, 1, 1, ["Döntési hét", "Rendelkezésre álló tudás (%)", "Belefér a beszerzés?"], [14, 26, 22])
    for w in range(25):
        r = w + 2; m.k(ERZ, r, 1, w); m.k(ERZ, r, 2, f"=100*(1-EXP(-A{r}/6))", "0"); m.k(ERZ, r, 3, f'=IF(A{r}<={q(SZ, "B16")},"igen","nem")')
    m.feltevés("A tudás szemléltető görbéje 100·(1 − e^(−hét/6)): a bizonytalanság a gyűjtött információval csökken, de egyre lassabban.")
    m.feltevés("A beszerzés átfutása 10 hét, a bérlet a 24. héten jár le (CASE02, szintetikus adatok).")
    m.forras("Keeney, R. L. (1992): Value-Focused Thinking. Harvard University Press.")
    m.ellenoriz("Hiányzó mezők a CASE02 vázlatban", f"={q(SZ, 'B14')}", 3); m.ellenoriz("Legkésőbbi döntési hét", f"={q(SZ, 'B16')}", 14)
    return m
M["E02"] = e02
# ------------------------------------------------------------------ E05
TEV = [['ügyfélprezentáció', 5, 3, 1], ['heti státuszjelentés', 2, 1, 1], ['pályázati anyag fejezete', 6, 12, 1], ['fejlesztési javaslat', 4, 5, 1], ['edzés', 3, 7, 1], ['családi születésnap', 3, 6, 1],
       ['nyelvvizsgára készülés', 3, 40, 1], ['pihenés', 3, 7, 1], ['projektegyeztetés', 1.5, 1, 0], ['e-mailek', 2.5, 2, 0], ['dokumentumok rendezése', 2, 14, 0], ['online kurzus videói', 3, 14, 0]]
def e05():
    m = Munkafuzet("E05", "Prioritás és heti kapacitás", 5, "A heti feladatok Eisenhower-szerű rendezése és összevetése a rendelkezésre álló idővel (CASE05).",
                   ["A Bemenet lapon add meg a feladatokat (óra, határidő napokban, fontos 1/0), a kapacitást és a sürgősségi határt.", "A Számítás lap mezőkbe sorol és összegez.", "Az Eredmény lap jelzi, beférnek-e a fontos feladatok.", "A nap oszlopban (H, K, Sze, Cs, P, Szo, V vagy „jövő hét”) oszd el a feladatokat; a Számítás lap a napi terhelést is mutatja, és jelzi a túlterhelt napokat."])
    m.cim(B, 1, 1, "CASE05 – egy fiatal projektvezető hete"); m.fej(B, 3, 1, ["Tevékenység", "Óra", "Határidő (nap)", "Fontos (1/0)", "Nap"], [30, 8, 14, 12, 10])
    for i, t in enumerate(TEV, 4):
        m.be(B, i, 1, t[0]); m.be(B, i, 2, t[1]); m.be(B, i, 3, t[2]); m.be(B, i, 4, t[3]); m.be(B, i, 5, None)
    m.k(B, 18, 1, "Heti szabad órák"); m.be(B, 18, 2, 23); m.k(B, 19, 1, "Sürgős, ha a határidő legfeljebb (nap)"); m.be(B, 19, 2, 3)
    m.k(B, 20, 1, "Túlterhelt nap: a napi átlag ennyiszerese fölött"); m.be(B, 20, 2, 1.5)
    dv = DataValidation(type="list", formula1='"H,K,Sze,Cs,P,Szo,V,jövő hét"', allow_blank=True); m.lap(B).add_data_validation(dv); dv.add("E4:E15")
    m.fej(SZ, 1, 1, ["Tevékenység", "Sürgős", "Fontos", "Mező", "Óra"], [30, 9, 9, 20, 8])
    for i in range(12):
        r = i + 2; b = i + 4
        m.k(SZ, r, 1, f"={q(B, f'A{b}')}"); m.k(SZ, r, 2, f"=IF({q(B, f'C{b}')}<={q(B, '$B$19')},1,0)"); m.k(SZ, r, 3, f"={q(B, f'D{b}')}")
        m.k(SZ, r, 4, f'=IF(AND(C{r}=1,B{r}=1),"most elvégezni",IF(C{r}=1,"időt foglalni rá",IF(B{r}=1,"rövidíteni, átadni","elhagyni")))'); m.k(SZ, r, 5, f"={q(B, f'B{b}')}")
    for k, mezo in enumerate(["most elvégezni", "időt foglalni rá", "rövidíteni, átadni", "elhagyni"]):
        m.k(SZ, 16 + k, 1, mezo); m.k(SZ, 16 + k, 2, f'=SUMIFS(E2:E13,D2:D13,"{mezo}")', "0.0")
    m.fej(SZ, 22, 1, ["Nap", "Óra", "Jelzés"])
    for k, n in enumerate(["H", "K", "Sze", "Cs", "P", "Szo", "V", "jövő hét"]):
        m.k(SZ, 23 + k, 1, n); m.k(SZ, 23 + k, 2, f'=SUMIFS({q(B, "$B$4:$B$15")},{q(B, "$E$4:$E$15")},"{n}")', "0.0")
        if k < 7: m.k(SZ, 23 + k, 3, f'=IF(B{23 + k}>{q(B, "$B$18")}/7*{q(B, "$B$20")},"túlterhelt","")')
    m.cim(ER, 1, 1, "Összegzés"); m.lap(ER).column_dimensions["A"].width = 34; m.lap(ER).column_dimensions["B"].width = 50
    rows = [("Összes igény (óra)", f"=SUM({q(SZ, 'E2:E13')})"), ("Kapacitás (óra)", f"={q(B, 'B18')}"), ("A két fontos mező (óra)", f"={q(SZ, 'B16')}+{q(SZ, 'B17')}"),
            ("Hiány a fontos feladatoknál (óra)", "=MAX(0,B5-B4)"), ("Értékelés", '=IF(B6>0,"A fontos feladatok sem férnek be: halasztani kell","A fontos feladatok beférnek")'),
            ("Túlterhelt napok száma", f'=COUNTIF({q(SZ, "C23:C29")},"túlterhelt")')]
    for i, (n, f) in enumerate(rows, 3): m.k(ER, i, 1, n); m.k(ER, i, 2, f, "0" if n == "Túlterhelt napok száma" else "0.0")
    grafikon(m, ER, "Óraigény mezőnként", Reference(m.lap(SZ), min_col=1, min_row=16, max_row=19), Reference(m.lap(SZ), min_col=2, min_row=15, max_row=19), "A10")
    m.k(SZ, 15, 2, "óra")
    m.fej(ERZ, 1, 1, ["Kapacitás (óra)", "Hiány a fontos feladatoknál"], [16, 26])
    for k, c in enumerate(range(15, 41, 1)): m.k(ERZ, k + 2, 1, c); m.k(ERZ, k + 2, 2, f"=MAX(0,{q(ER, '$B$5')}-A{k+2})", "0.0")
    m.feltevés("Sürgős az a feladat, amelynek határideje legfeljebb 3 nap (a Bemenet lapon módosítható).")
    m.feltevés("Túlterhelt az a nap, amelyre a heti szabad órák egy napra jutó átlagának másfélszeresénél több jut (az arány a Bemenet lapon módosítható).")
    m.feltevés("A fontosság a projektvezető saját ítélete; a mátrix elrendez, de nem ellenőrzi az időt – ezért kell a kapacitás-összevetés.")
    m.forras("Covey, S. R. (1989): The 7 Habits of Highly Effective People. Free Press.")
    for nev, c, v in [("most elvégezni (óra)", "B16", 7), ("időt foglalni rá (óra)", "B17", 22), ("rövidíteni, átadni (óra)", "B18", 4), ("elhagyni (óra)", "B19", 5)]: m.ellenoriz(nev, f"={q(SZ, c)}", v)
    m.ellenoriz("Hiány a fontos feladatoknál (óra)", f"={q(ER, 'B6')}", 6)
    return m
M["E05"] = e05
# ------------------------------------------------------------------ E06
PRJ = [("P1", 3, 5, 8, 4), ("P2", 4, 4, 10, 5), ("P3", 2, 3, 6, 2), ("P4", 5, 6, 14, 8), ("P5", 1, 2, 3, 1), ("P6", 3, 3, 7, 6), ("P7", 4, 5, 11, 7), ("P8", 2, 2, 5, 3)]
def e06():
    m = Munkafuzet("E06", "Portfóliótérkép és BCG-besorolás", 6, "Projektcsomag összeállítása a CASE03 projektjeiből a keretek és a függőségek ellenőrzésével, valamint üzletágak BCG-besorolása.",
                   ["A Bemenet lapon jelöld ki (1/0) a megvalósítandó projekteket, és add meg a kereteket.", "Az Eredmény lap összesít és jelzi a keret- vagy függőségsértést.", "A BCG-blokkban add meg az üzletágak relatív részesedését és piaci növekedését."])
    m.cim(B, 1, 1, "CASE03 – projektek"); m.fej(B, 3, 1, ["Projekt", "Költség", "Munkaóra", "Eredmény", "Fenntarthatóság", "Kijelölve (1/0)"], [10, 10, 10, 10, 15, 15])
    alap = {"P2", "P3", "P4", "P5"}
    for i, p in enumerate(PRJ, 4):
        m.k(B, i, 1, p[0]); [m.be(B, i, 2 + j, p[1 + j]) for j in range(4)]; m.be(B, i, 6, 1 if p[0] in alap else 0)
    m.k(B, 13, 1, "Költségkeret"); m.be(B, 13, 2, 12); m.k(B, 14, 1, "Munkaórakeret"); m.be(B, 14, 2, 15)
    m.cim(B, 17, 1, "Üzletágak (BCG)"); m.fej(B, 18, 1, ["Üzletág", "Relatív részesedés", "Piaci növekedés (%)"])
    for i, (n, r, g) in enumerate([("flottaszolgáltatás", 1.6, 4), ("töltőpont-üzemeltetés", 0.4, 18), ("szervizcsomag", 2.2, 12), ("bérautó", 0.3, 2)], 19):
        m.be(B, i, 1, n); m.be(B, i, 2, r); m.be(B, i, 3, g)
    m.k(B, 24, 1, "Határ: relatív részesedés"); m.be(B, 24, 2, 1); m.k(B, 25, 1, "Határ: növekedés (%)"); m.be(B, 25, 2, 10)
    sel = q(B, "$F$4:$F$11")
    rows = [("Költség", f"=SUMPRODUCT({sel},{q(B, '$B$4:$B$11')})"), ("Munkaóra", f"=SUMPRODUCT({sel},{q(B, '$C$4:$C$11')})"), ("Eredmény", f"=SUMPRODUCT({sel},{q(B, '$D$4:$D$11')})"),
            ("Fenntarthatóság", f"=SUMPRODUCT({sel},{q(B, '$E$4:$E$11')})"), ("Költségkeret rendben?", f"=IF(B3<={q(B, 'B13')},1,0)"), ("Órakeret rendben?", f"=IF(B4<={q(B, 'B14')},1,0)"),
            ("P4 csak P2-vel?", f"=IF({q(B, 'F7')}<={q(B, 'F5')},1,0)"), ("P1 és P7 nem együtt?", f"=IF({q(B, 'F4')}+{q(B, 'F10')}<=1,1,0)"), ("Megengedett?", "=IF(B7*B8*B9*B10=1,1,0)")]
    m.fej(SZ, 1, 1, ["Mutató", "Érték"], [26, 12])
    for i, (n, f) in enumerate(rows, 3): m.k(SZ, i, 1, n); m.k(SZ, i, 2, f)
    m.fej(SZ, 14, 1, ["Üzletág", "Besorolás"], [26, 20])
    for k in range(4):
        r = 15 + k; b = 19 + k
        m.k(SZ, r, 1, f"={q(B, f'A{b}')}"); m.k(SZ, r, 2, f'=IF(AND({q(B, f"B{b}")}>={q(B, "$B$24")},{q(B, f"C{b}")}>={q(B, "$B$25")}),"sztár",IF({q(B, f"C{b}")}>={q(B, "$B$25")},"kérdőjel",IF({q(B, f"B{b}")}>={q(B, "$B$24")},"fejőstehén","döglött kutya")))')
    m.cim(ER, 1, 1, "Összegzés"); m.lap(ER).column_dimensions["A"].width = 30; m.lap(ER).column_dimensions["B"].width = 44
    m.k(ER, 3, 1, "Csomag"); m.k(ER, 3, 2, "=" + "&".join(f'IF({q(B, f"F{i}")}=1,"{p[0]} ","")' for i, p in zip(range(4, 12), PRJ)))
    m.k(ER, 4, 1, "Eredmény / fenntarthatóság"); m.k(ER, 4, 2, f"={q(SZ, 'B5')}&\" / \"&{q(SZ, 'B6')}")
    m.k(ER, 5, 1, "Állapot"); m.k(ER, 5, 2, f'=IF({q(SZ, "B11")}=1,"megengedett csomag","nem megengedett: keret- vagy függőségsértés")')
    m.fej(ERZ, 1, 1, ["Költségkeret", "A kijelölt csomag belefér?"], [14, 26])
    for k, c in enumerate(range(6, 21)): m.k(ERZ, k + 2, 1, c); m.k(ERZ, k + 2, 2, f'=IF({q(SZ, "$B$3")}<=A{k+2},"igen","nem")')
    m.feltevés("A projektek adatai szintetikusak (tankönyv D. függelék); a teljes optimalizálás az E13 munkafüzetben.")
    m.feltevés("A BCG-határok (relatív részesedés 1, növekedés 10%) a szokásos konvenciót követik; a besorolás feltevésekre épül, nem mérés.")
    m.forras("Henderson, B. D. (1970): The Product Portfolio. Boston Consulting Group.")
    m.ellenoriz("Költség (P2+P3+P4+P5)", f"={q(SZ, 'B3')}", 12); m.ellenoriz("Eredmény", f"={q(SZ, 'B5')}", 33); m.ellenoriz("Fenntarthatóság", f"={q(SZ, 'B6')}", 16)
    m.ellenoriz("Megengedett (1)", f"={q(SZ, 'B11')}", 1); m.ellenoriz("Szervizcsomag besorolása", f"={q(SZ, 'B17')}", "sztár")
    return m
M["E06"] = e06
# ------------------------------------------------------------------ E07
def e07():
    m = Munkafuzet("E07", "Kritériumszerkesztő és előszűrés", 7, "A CASE02 kritériumainak iránya és skálája, a kötelező hatótáv szerinti előszűrés és a dominancia vizsgálata.",
                   ["A Bemenet lapon módosíthatod az adatokat, az irányokat és a minimum-hatótávot.", "A Számítás lap irányítottá alakítja az adatokat (a „min” kritériumot −1-gyel szorozza), és páronként vizsgálja a dominanciát.", "Az Eredmény lap a versenyben maradó jelölteket és a dominált párokat mutatja."])
    case02_bemenet(m)
    m.fej(SZ, 1, 1, ["Alternatíva"] + [f"irányított {c[:2]}" for c in C2N] + ["Megfelel"], [12] + [14] * 6 + [10])
    for i in range(5):
        r = i + 2; b = i + 4; m.k(SZ, r, 1, ALT[i])
        for j in range(6):
            col = CL(2 + j); m.k(SZ, r, 2 + j, f'=IF({q(B, f"{col}$10")}="min",-1,1)*{q(B, f"{col}{b}")}')
        m.k(SZ, r, 8, f"=IF({q(B, f'D{b}')}>={q(B, '$B$16')},1,0)")
    m.cim(SZ, 9, 1, "Dominancia (sor dominálja az oszlopot, csak megfelelő jelöltek között)", 11)
    m.fej(SZ, 10, 1, ["dominálja →"] + ALT)
    for i in range(5):
        r = 11 + i; m.k(SZ, r, 1, ALT[i])
        for k in range(5):
            if i == k: m.k(SZ, r, 2 + k, "–"); continue
            ri, rk = f"$B${2+i}:$G${2+i}", f"$B${2+k}:$G${2+k}"
            m.k(SZ, r, 2 + k, f"=IF(AND($H${2+i}=1,$H${2+k}=1,SUMPRODUCT(--({ri}>={rk}))=6,SUMPRODUCT(--({ri}>{rk}))>=1),1,0)")
    m.cim(ER, 1, 1, "Összegzés"); m.lap(ER).column_dimensions["A"].width = 36; m.lap(ER).column_dimensions["B"].width = 30
    m.k(ER, 3, 1, "Versenyben maradó jelöltek száma"); m.k(ER, 3, 2, f"=SUM({q(SZ, 'H2:H6')})")
    m.k(ER, 4, 1, "Versenyben maradók"); m.k(ER, 4, 2, "=" + "&".join(f'IF({q(SZ, f"H{2+i}")}=1,"{a} ","")' for i, a in enumerate(ALT)))
    m.k(ER, 5, 1, "Dominált párok száma"); m.k(ER, 5, 2, f"=SUM({q(SZ, 'B11:F15')})")
    m.fej(ERZ, 1, 1, ["Minimum-hatótáv (km)", "Versenyben maradók száma"], [20, 24])
    for k, h in enumerate(range(100, 650, 50)): m.k(ERZ, k + 2, 1, h); m.k(ERZ, k + 2, 2, f"=COUNTIF({q(B, '$D$4:$D$8')},\">=\"&A{k+2})")
    m.feltevés("A kötelező korlát (hatótáv ≥ 250 km) a pontozás előtt szűr: a heti 240 km-es út töltés nélkül.")
    m.feltevés("Hiányzó adatot ne írj nullának: a nulla érték a „min” kritériumoknál a legjobb teljesítményt jelentené.")
    m.forras("Keeney, R. L., Gregory, R. S. (2005): Selecting attributes to measure the achievement of objectives. Operations Research 53(1), 1–11.")
    m.ellenoriz("Versenyben maradók (250 km)", f"={q(ER, 'B3')}", 4); m.ellenoriz("Versenyben maradók (300 km)", f"={q(ERZ, 'B6')}", 4); m.ellenoriz("Dominált párok", f"={q(ER, 'B5')}", 0)
    return m
M["E07"] = e07
# ------------------------------------------------------------------ E08
def ertek_szamitas(m, lap, sor0=2):
    """Értékmátrix a Számítás lapon: sor0..sor0+3 az A–D alternatívák (előszűrt), B..G oszlop a részértékek, H az összeg."""
    m.fej(lap, sor0 - 1, 1, ["Alternatíva"] + [f"v {c[:2]}" for c in C2N] + ["V (súlyozott)"], [12] + [12] * 6 + [14])
    for i in range(4):
        r = sor0 + i; b = 4 + i; m.k(lap, r, 1, ALT[i])
        for j in range(6):
            c = CL(2 + j)
            m.k(lap, r, 2 + j, f'=IF({q(B, f"{c}$10")}="max",100*({q(B, f"{c}{b}")}-{q(B, f"{c}$11")})/({q(B, f"{c}$12")}-{q(B, f"{c}$11")}),100*({q(B, f"{c}$12")}-{q(B, f"{c}{b}")})/({q(B, f"{c}$12")}-{q(B, f"{c}$11")}))', "0.00")
        m.k(lap, r, 8, f"=SUMPRODUCT(B{r}:G{r},{q(B, '$B$13:$G$13')})", "0.000")
def e08():
    m = Munkafuzet("E08", "Súlyozott értékelő", 8, "Lineáris értékfüggvények, additív értékmodell, hozzájárulások és a költségsúly küszöbe a CASE02-n.",
                   ["A Bemenet lapon módosíthatod a horgonyokat és a súlyokat (összegük legyen 1).", "A Számítás lap kiszámítja a részértékeket és az összesített értéket.", "Az Eredmény lap rangsorol; az Érzékenység lap a költségsúly függvényében mutatja A és D értékét, és kiszámítja a küszöböt."])
    case02_bemenet(m, minhat=False); ertek_szamitas(m, SZ)
    m.cim(ER, 1, 1, "Rangsor"); m.fej(ER, 3, 1, ["Alternatíva", "Összesített érték", "Hely"], [14, 18, 8])
    for i in range(4):
        r = 4 + i; m.k(ER, r, 1, ALT[i]); m.k(ER, r, 2, f"={q(SZ, f'H{2+i}')}", "0.000"); m.k(ER, r, 3, f"=RANK(B{r},$B$4:$B$7)")
    m.k(ER, 9, 1, "Első hely"); m.k(ER, 9, 2, "=INDEX(A4:A7,MATCH(1,C4:C7,0))")
    grafikon(m, ER, "Összesített érték", Reference(m.lap(ER), min_col=1, min_row=4, max_row=7), Reference(m.lap(ER), min_col=2, min_row=3, max_row=7), "E3")
    # érzékenység: költségsúly t, a többi arányosan
    m.fej(ERZ, 1, 1, ["Költségsúly t", "V(A)", "V(D)", "A − D"], [14, 12, 12, 12])
    sw = "SUM('Bemenet'!$C$13:$G$13)"
    for k in range(19):
        r = k + 2; t = round(k * 0.05, 2); m.k(ERZ, r, 1, t, "0.00")
        for col, alt in [(2, 2), (3, 5)]:
            m.k(ERZ, r, col, f"=A{r}*{q(SZ, f'$B${alt}')}+(1-A{r})/{sw}*SUMPRODUCT({q(SZ, f'$C${alt}:$G${alt}')},{q(B, '$C$13:$G$13')})", "0.00")
        m.k(ERZ, r, 4, f"=B{r}-C{r}", "0.00")
    m.k(ERZ, 23, 1, "Küszöb t* (A = D)", felkover=True)
    d0 = f"(SUMPRODUCT({q(SZ, '$C$2:$G$2')},{q(B, '$C$13:$G$13')})-SUMPRODUCT({q(SZ, '$C$5:$G$5')},{q(B, '$C$13:$G$13')}))/{sw}"
    d1 = f"({q(SZ, '$B$2')}-{q(SZ, '$B$5')})"
    m.k(ERZ, 23, 2, f"={d0}/({d0}-{d1})", "0.00000")
    grafikon(m, ERZ, "A és D értéke a költségsúly függvényében", Reference(m.lap(ERZ), min_col=1, min_row=2, max_row=20), Reference(m.lap(ERZ), min_col=2, max_col=3, min_row=1, max_row=20), "F2", "line")
    m.feltevés("Lineáris részértékfüggvények a rögzített horgonyok között (0 és 100 pont).")
    m.feltevés("Additív aggregálás: a kritériumok kölcsönösen preferenciafüggetlenek.")
    m.feltevés("Érzékenység: a költségsúlyt t-re állítva a többi súly eredeti arányában, összesen 1 − t-re normálódik.")
    m.forras("Belton, V., Stewart, T. J. (2002): Multiple Criteria Decision Analysis: An Integrated Approach. Kluwer."); m.forras("Keeney, R. L., Raiffa, H. (1976): Decisions with Multiple Objectives. Wiley.")
    for i, v in enumerate([71.75, 69.125, 61.75, 73.375]): m.ellenoriz(f"V({ALT[i]})", f"={q(SZ, f'H{2+i}')}", v)
    m.ellenoriz("Költségsúly-küszöb t*", f"={q(ERZ, 'B23')}", 0.44086, 1e-4, "0.00000")
    return m
M["E08"] = e08
# ------------------------------------------------------------------ E09
def e09():
    m = Munkafuzet("E09", "AHP-ítéletek", 9, "Páros összehasonlító mátrix, prioritásvektor, λmax, CI és CR három kritériumra.",
                   ["A Bemenet lapon add meg a három páros ítéletet (a Saaty-skálán, 1/9 és 9 között).", "A Számítás lap felírja a reciprok mátrixot, és kiszámítja a prioritásokat (3×3-as mátrixnál a geometriai átlag pontosan a fő sajátvektort adja), a λmax-ot, a CI-t és a CR-t.", "Az Érzékenység lap a harmadik ítélet függvényében mutatja a CR-t."])
    m.cim(B, 1, 1, "Páros ítéletek"); m.fej(B, 3, 1, ["Ítélet", "Érték"], [40, 12])
    for i, (n, v) in enumerate([("a12: gazdaságosság vs. környezet", 2), ("a13: gazdaságosság vs. használhatóság", 4), ("a23: környezet vs. használhatóság", 2)], 4): m.k(B, i, 1, n); m.be(B, i, 2, v, "0.000")
    m.k(B, 8, 1, "RI (n = 3, Saaty)"); m.be(B, 8, 2, 0.58)
    m.fej(SZ, 1, 1, ["", "gazdaságosság", "környezet", "használhatóság", "geom. átlag", "w", "(Aw)_i", "(Aw)_i / w_i"], [16, 14, 12, 14, 12, 10, 10, 12])
    a12, a13, a23 = q(B, "$B$4"), q(B, "$B$5"), q(B, "$B$6")
    mat = [["1", f"={a12}", f"={a13}"], [f"=1/{a12}", "1", f"={a23}"], [f"=1/{a13}", f"=1/{a23}", "1"]]
    for i, n in enumerate(["gazdaságosság", "környezet", "használhatóság"]):
        r = 2 + i; m.k(SZ, r, 1, n)
        for j in range(3): m.k(SZ, r, 2 + j, float(mat[i][j]) if mat[i][j] == "1" else mat[i][j], "0.000")
        m.k(SZ, r, 5, f"=(B{r}*C{r}*D{r})^(1/3)", "0.0000"); m.k(SZ, r, 6, f"=E{r}/SUM($E$2:$E$4)", "0.0000")
        m.k(SZ, r, 7, f"=B{r}*$F$2+C{r}*$F$3+D{r}*$F$4", "0.0000"); m.k(SZ, r, 8, f"=G{r}/F{r}", "0.0000")
    m.k(SZ, 6, 1, "λmax"); m.k(SZ, 6, 2, "=AVERAGE(H2:H4)", "0.0000"); m.k(SZ, 7, 1, "CI"); m.k(SZ, 7, 2, "=(B6-3)/2", "0.0000"); m.k(SZ, 8, 1, "CR"); m.k(SZ, 8, 2, f"=B7/{q(B, '$B$8')}", "0.0000")
    m.cim(ER, 1, 1, "Prioritások és konzisztencia"); m.lap(ER).column_dimensions["A"].width = 22; m.lap(ER).column_dimensions["B"].width = 30
    for i, n in enumerate(["gazdaságosság", "környezet", "használhatóság"]): m.k(ER, 3 + i, 1, n); m.k(ER, 3 + i, 2, f"={q(SZ, f'F{2+i}')}", "0.0000")
    m.k(ER, 7, 1, "CR"); m.k(ER, 7, 2, f"={q(SZ, 'B8')}", "0.0000"); m.k(ER, 8, 1, "Értékelés"); m.k(ER, 8, 2, '=IF(B7<=0.1,"elfogadhatóan konzisztens","CR > 0,10: az ítéleteket újra kell gondolni")')
    m.fej(ERZ, 1, 1, ["a23", "w1", "w2", "w3", "λmax", "CR"], [10, 10, 10, 10, 10, 10])
    for k, v in enumerate([1/9, 1/7, 1/5, 1/3, 1/2, 1, 2, 3, 5, 7, 9]):
        r = k + 2; m.k(ERZ, r, 1, v, "0.000")
        g1, g2, g3 = f"({a12}*{a13})^(1/3)", f"(A{r}/{a12})^(1/3)", f"(1/({a13}*A{r}))^(1/3)"
        m.k(ERZ, r, 2, f"={g1}/({g1}+{g2}+{g3})", "0.000"); m.k(ERZ, r, 3, f"={g2}/({g1}+{g2}+{g3})", "0.000"); m.k(ERZ, r, 4, f"={g3}/({g1}+{g2}+{g3})", "0.000")
        m.k(ERZ, r, 5, f"=(B{r}+{a12}*C{r}+{a13}*D{r})/B{r}", "0.0000"); m.k(ERZ, r, 6, f"=(E{r}-3)/2/{q(B, '$B$8')}", "0.000")
    m.feltevés("3×3-as reciprok mátrixnál a sorok geometriai átlagából számolt vektor pontosan a fő sajátvektor; nagyobb mátrixnál ez csak közelítés.")
    m.feltevés("RI₃ = 0,58 Saaty táblázata szerint; az elfogadási küszöb CR ≤ 0,10.")
    m.forras("Saaty, T. L. (1980): The Analytic Hierarchy Process. McGraw-Hill.")
    m.ellenoriz("w1 (konzisztens példa)", f"={q(SZ, 'F2')}", 4/7); m.ellenoriz("λmax", f"={q(SZ, 'B6')}", 3); m.ellenoriz("CR", f"={q(SZ, 'B8')}", 0, 1e-6)
    m.ellenoriz("CR, ha a23 = 1/2", f"={q(ERZ, 'F6')}", 0.18738, 2e-3)
    return m
M["E09"] = e09
# ------------------------------------------------------------------ E10
def e10():
    m = Munkafuzet("E10", "TOPSIS-geometria", 10, "A TOPSIS lépései a CASE02 előszűrt adatain: vektornormalizálás, súlyozás, ideálpontok, távolságok és relatív közelség.",
                   ["A Bemenet lapon módosíthatod az adatokat, az irányokat és a súlyokat.", "A Számítás lap lépésenként mutatja a normált és a súlyozott mátrixot, az ideálokat és a távolságokat.", "Az Eredmény lap a közelséget és a rangsort mutatja."])
    case02_bemenet(m, minhat=False)
    m.fej(SZ, 1, 1, ["Normált r"] + [c[:2] for c in C2N], [14] + [12] * 6)
    for j in range(6):
        c = CL(2 + j); m.k(SZ, 6, 2 + j, f"=SQRT(SUMSQ({q(B, f'{c}$4:{c}$7')}))", "0.0000")
    m.k(SZ, 6, 1, "oszlopnorma")
    for i in range(4):
        r = 2 + i; m.k(SZ, r, 1, ALT[i])
        for j in range(6): c = CL(2 + j); m.k(SZ, r, 2 + j, f"={q(B, f'{c}{4+i}')}/{c}$6", "0.0000")
    m.fej(SZ, 8, 1, ["Súlyozott z"] + [c[:2] for c in C2N] + ["d+", "d−", "közelség"], None)
    for i in range(4):
        r = 9 + i; m.k(SZ, r, 1, ALT[i])
        for j in range(6): c = CL(2 + j); m.k(SZ, r, 2 + j, f"={c}{2+i}*{q(B, f'{c}$13')}", "0.0000")
        m.k(SZ, r, 8, f"=SQRT(SUMXMY2(B{r}:G{r},$B$13:$G$13))", "0.0000"); m.k(SZ, r, 9, f"=SQRT(SUMXMY2(B{r}:G{r},$B$14:$G$14))", "0.0000"); m.k(SZ, r, 10, f"=I{r}/(H{r}+I{r})", "0.0000")
    m.k(SZ, 13, 1, "ideális (+)"); m.k(SZ, 14, 1, "anti-ideális (−)")
    for j in range(6):
        c = CL(2 + j); m.k(SZ, 13, 2 + j, f'=IF({q(B, f"{c}$10")}="max",MAX({c}9:{c}12),MIN({c}9:{c}12))', "0.0000"); m.k(SZ, 14, 2 + j, f'=IF({q(B, f"{c}$10")}="max",MIN({c}9:{c}12),MAX({c}9:{c}12))', "0.0000")
    m.cim(ER, 1, 1, "Relatív közelség és rangsor"); m.fej(ER, 3, 1, ["Alternatíva", "Közelség", "Hely"], [14, 14, 8])
    for i in range(4):
        r = 4 + i; m.k(ER, r, 1, ALT[i]); m.k(ER, r, 2, f"={q(SZ, f'J{9+i}')}", "0.0000"); m.k(ER, r, 3, f"=RANK(B{r},$B$4:$B$7)")
    grafikon(m, ER, "TOPSIS-közelség", Reference(m.lap(ER), min_col=1, min_row=4, max_row=7), Reference(m.lap(ER), min_col=2, min_row=3, max_row=7), "E3")
    m.fej(ERZ, 1, 1, ["Kritérium", "Irány most", "Mi történik, ha megfordítod?"], [16, 12, 60])
    for j in range(6):
        m.k(ERZ, 2 + j, 1, C2N[j]); m.k(ERZ, 2 + j, 2, f"={q(B, f'{CL(2+j)}10')}"); m.szoveg(ERZ, 2 + j, 3, "Írd át a Bemenet lap irány-sorában, és figyeld az Eredmény lap rangsorát.", True)
    m.feltevés("Vektornormalizálás oszloponként; a súlyozás egyszer történik; euklideszi távolság.")
    m.feltevés("Az ideálpontok az aktuális jelölthalmazból számolódnak, ezért egy jelölt hozzáadása megváltoztathatja a sorrendet (rangsorfordulás).")
    m.forras("Hwang, C.-L., Yoon, K. (1981): Multiple Attribute Decision Making. Springer.")
    for i, v in enumerate([0.382808770380, 0.489472744014, 0.592437738099, 0.691258028261]): m.ellenoriz(f"Közelség({ALT[i]})", f"={q(SZ, f'J{9+i}')}", v)
    return m
M["E10"] = e10
# ------------------------------------------------------------------ E11
def e11():
    m = Munkafuzet("E11", "PROMETHEE-áramok", 11, "Lineáris preferenciafüggvények közömbösségi és preferenciaküszöbbel, páros preferenciatábla és PROMETHEE II-áramok a CASE02-n.",
                   ["A Bemenet lapon módosíthatod a q és p küszöböket és a súlyokat.", "A Számítás lap minden rendezett párra és kritériumra kiszámítja a preferenciát.", "Az Eredmény lap a pozitív, negatív és nettó áramokat és a rangsort mutatja."])
    case02_bemenet(m, minhat=False)
    m.k(B, 22, 1, "q (közömbösségi)"); m.k(B, 23, 1, "p (preferencia)")
    for j, (qq, pp) in enumerate([(0.5, 2), (10, 50), (20, 100), (1, 4), (1, 3), (5, 20)]): m.be(B, 22, 2 + j, qq); m.be(B, 23, 2 + j, pp)
    m.fej(B, 21, 1, ["Küszöb"] + [c[:2] for c in C2N])
    m.fej(SZ, 1, 1, ["a", "b"] + [f"P {c[:2]}" for c in C2N] + ["π(a,b)"], [6, 6] + [10] * 6 + [10])
    r = 2; idx = {}
    for a in range(4):
        for b in range(4):
            if a == b: continue
            m.k(SZ, r, 1, ALT[a]); m.k(SZ, r, 2, ALT[b]); idx[(a, b)] = r
            for j in range(6):
                c = CL(2 + j); d = f'(IF({q(B, f"{c}$10")}="max",1,-1)*({q(B, f"{c}{4+a}")}-{q(B, f"{c}{4+b}")}))'
                qq, pp = q(B, f"{c}$22"), q(B, f"{c}$23")
                m.k(SZ, r, 3 + j, f"=IF({d}<={qq},0,IF({d}>={pp},1,({d}-{qq})/({pp}-{qq})))", "0.000")
            m.k(SZ, r, 9, f"=SUMPRODUCT(C{r}:H{r},{q(B, '$B$13:$G$13')})", "0.0000"); r += 1
    m.cim(ER, 1, 1, "PROMETHEE II"); m.fej(ER, 3, 1, ["Alternatíva", "Φ+", "Φ−", "Φ (nettó)", "Hely"], [14, 12, 12, 12, 8])
    for a in range(4):
        rr = 4 + a; m.k(ER, rr, 1, ALT[a])
        m.k(ER, rr, 2, "=(" + "+".join(q(SZ, f"I{idx[(a, b)]}") for b in range(4) if b != a) + ")/3", "0.0000")
        m.k(ER, rr, 3, "=(" + "+".join(q(SZ, f"I{idx[(b, a)]}") for b in range(4) if b != a) + ")/3", "0.0000")
        m.k(ER, rr, 4, f"=B{rr}-C{rr}", "0.0000"); m.k(ER, rr, 5, f"=RANK(D{rr},$D$4:$D$7)")
    m.k(ER, 9, 1, "A nettó áramok összege"); m.k(ER, 9, 4, "=SUM(D4:D7)", "0.000000")
    grafikon(m, ER, "Nettó áram", Reference(m.lap(ER), min_col=1, min_row=4, max_row=7), Reference(m.lap(ER), min_col=4, min_row=3, max_row=7), "G3")
    m.fej(ERZ, 1, 1, ["Költség p-küszöbe", "Φ(A)", "Φ(D)"], [18, 10, 10]); m.szoveg(ERZ, 1, 5, "Írd át a Bemenet lap B23 celláját (a költség preferenciaküszöbét) 1-re, és figyeld meg A és D sorrendjét (tankönyv: A 0,2021, D 0,1493).", True)
    m.feltevés("Lineáris preferenciafüggvény közömbösségi (q) és preferenciaküszöbbel (p), a nyers mértékegységben; 0 ≤ q < p.")
    m.forras("Brans, J.-P., Vincke, P., Mareschal, B. (1986): How to select and how to rank projects: the PROMETHEE method. European Journal of Operational Research 24(2), 228–238.")
    for a, v in enumerate([0.124305555556, 0.013194444444, -0.286805555556, 0.149305555556]): m.ellenoriz(f"Φ({ALT[a]})", f"={q(ER, f'D{4+a}')}", v, 1e-4)
    m.ellenoriz("Nettó áramok összege", f"={q(ER, 'D9')}", 0, 1e-9)
    return m
M["E11"] = e11
# ------------------------------------------------------------------ E12
def e12():
    m = Munkafuzet("E12", "Érintetti profilok és szavazás", 12, "A három érintetti súlyprofil rangsora, Borda-pontszám és páronkénti (Condorcet) összevetés a CASE02-n.",
                   ["A Bemenet lapon módosíthatod a profilok súlyait.", "A Számítás lap kiszámítja a részértékeket és a profilonkénti összesített értéket és helyezést.", "Az Eredmény lap a Borda-pontokat és a páronkénti győzelmeket mutatja."])
    case02_bemenet(m, minhat=False)
    m.fej(B, 21, 1, ["Profil"] + [c[:2] for c in C2N])
    prof = [("pénzügy", [0.50, 0.10, 0.10, 0.15, 0.10, 0.05]), ("felhasználó", [0.20, 0.05, 0.25, 0.20, 0.10, 0.20]), ("fenntarthatóság", [0.20, 0.40, 0.10, 0.10, 0.10, 0.10])]
    for i, (n, w) in enumerate(prof): m.k(B, 22 + i, 1, n); [m.be(B, 22 + i, 2 + j, x, "0.00") for j, x in enumerate(w)]
    ertek_szamitas(m, SZ)
    m.fej(SZ, 8, 1, ["Alternatíva", "pénzügy", "felhasználó", "fenntarthatóság", "hely (pü.)", "hely (felh.)", "hely (fennt.)"], None)
    for i in range(4):
        r = 9 + i; m.k(SZ, r, 1, ALT[i])
        for p in range(3): m.k(SZ, r, 2 + p, f"=SUMPRODUCT($B${2+i}:$G${2+i},{q(B, f'$B${22+p}:$G${22+p}')})", "0.00"); m.k(SZ, r, 5 + p, f"=RANK({CL(2+p)}{r},{CL(2+p)}$9:{CL(2+p)}$12)")
    m.cim(ER, 1, 1, "Borda és Condorcet"); m.fej(ER, 3, 1, ["Alternatíva", "Borda-pont", "Páros győzelmek (a 3-ból)"], [14, 12, 22])
    for i in range(4):
        r = 4 + i; m.k(ER, r, 1, ALT[i]); m.k(ER, r, 2, f"=SUMPRODUCT(4-{q(SZ, f'E{9+i}:G{9+i}')})")
        wins = "+".join(f"IF(SUMPRODUCT(--({q(SZ, f'E{9+i}:G{9+i}')}<{q(SZ, f'E{9+k}:G{9+k}')}))>=2,1,0)" for k in range(4) if k != i)
        m.k(ER, r, 3, "=" + wins)
    m.k(ER, 9, 1, "Borda-győztes"); m.k(ER, 9, 2, "=INDEX(A4:A7,MATCH(MAX(B4:B7),B4:B7,0))")
    m.k(ER, 10, 1, "Condorcet-győztes"); m.k(ER, 10, 2, '=IFERROR(INDEX(A4:A7,MATCH(3,C4:C7,0)),"nincs")')
    m.fej(ERZ, 1, 1, ["Pénzügyi költségsúly", "Pénzügyi profil első helye"], [20, 26]); m.szoveg(ERZ, 1, 4, "A profilok súlyait a Bemenet lapon módosítva vizsgáld, mikor változik a Condorcet-győztes. A rangelfogadottság mintavételéhez az N12 notebookot vagy a H12 alkalmazást használd.", True)
    m.feltevés("A profilok súlyai szemléltetők; a rangsorok az additív értékmodellből származnak.")
    m.feltevés("Borda: az első hely 3, a második 2, a harmadik 1, a negyedik 0 pont; Condorcet-győztes, aki minden párban a profilok többségénél előrébb van.")
    m.forras("Arrow, K. J. (1951): Social Choice and Individual Values. Wiley.")
    m.ellenoriz("Borda D", f"={q(ER, 'B7')}", 7); m.ellenoriz("Borda A", f"={q(ER, 'B4')}", 6); m.ellenoriz("Borda-győztes", f"={q(ER, 'B9')}", "D"); m.ellenoriz("Condorcet-győztes", f"={q(ER, 'B10')}", "A")
    return m
M["E12"] = e12
# ------------------------------------------------------------------ E13
def e13():
    m = Munkafuzet("E13", "Portfólióválasztás teljes felsorolással", 13, "A CASE03 mind a 256 csomagjának felsorolása, a megengedett csomagok, a legnagyobb eredmény és a Pareto-front a két cél (eredmény, fenntarthatóság) szerint.",
                   ["A Bemenet lapon módosíthatod a projektek adatait és a kereteket.", "A Számítás lap 256 sora minden csomagot tartalmaz (bináris kód), a költséget, az órát, a két célt, a megengedettséget és a Pareto-jelzőt.", "Az Eredmény lap összesít; szűrővel (Adatok → Szűrő) a Pareto-pontok kilistázhatók."])
    m.cim(B, 1, 1, "CASE03 – projektek"); m.fej(B, 3, 1, ["Projekt", "Költség", "Munkaóra", "Eredmény", "Fenntarthatóság"], [10, 10, 10, 10, 15])
    for i, p in enumerate(PRJ, 4): m.k(B, i, 1, p[0]); [m.be(B, i, 2 + j, p[1 + j]) for j in range(4)]
    m.k(B, 13, 1, "Költségkeret"); m.be(B, 13, 2, 12); m.k(B, 14, 1, "Munkaórakeret"); m.be(B, 14, 2, 15); m.k(B, 15, 1, "P4 csak P2-vel (1 = igen)"); m.be(B, 15, 2, 1); m.k(B, 16, 1, "P1 és P7 kizárja egymást (1 = igen)"); m.be(B, 16, 2, 1)
    m.fej(SZ, 1, 1, ["Csomag"] + [p[0] for p in PRJ] + ["Költség", "Óra", "Eredmény", "Fennt.", "Megengedett", "Pareto"], [8] + [5] * 8 + [8, 7, 9, 8, 11, 8])
    for n in range(256):
        r = n + 2; m.k(SZ, r, 1, n)
        for k in range(8): m.k(SZ, r, 2 + k, f"=MOD(INT($A{r}/2^{k}),2)")
        for col, src in [(10, "B"), (11, "C"), (12, "D"), (13, "E")]:
            m.k(SZ, r, col, f"=B{r}*{q(B, f'${src}$4')}+C{r}*{q(B, f'${src}$5')}+D{r}*{q(B, f'${src}$6')}+E{r}*{q(B, f'${src}$7')}+F{r}*{q(B, f'${src}$8')}+G{r}*{q(B, f'${src}$9')}+H{r}*{q(B, f'${src}$10')}+I{r}*{q(B, f'${src}$11')}")
        m.k(SZ, r, 14, f"=IF(AND(J{r}<={q(B, '$B$13')},K{r}<={q(B, '$B$14')},OR({q(B, '$B$15')}=0,E{r}<=C{r}),OR({q(B, '$B$16')}=0,B{r}+H{r}<=1)),1,0)")
        m.k(SZ, r, 15, f'=IF(N{r}=0,0,IF(COUNTIFS($N$2:$N$257,1,$L$2:$L$257,">="&L{r},$M$2:$M$257,">"&M{r})+COUNTIFS($N$2:$N$257,1,$L$2:$L$257,">"&L{r},$M$2:$M$257,">="&M{r})-COUNTIFS($N$2:$N$257,1,$L$2:$L$257,">"&L{r},$M$2:$M$257,">"&M{r})>0,0,1))')
        m.k(SZ, r, 16, f"=IF(N{r}=1,L{r}*1000+M{r},-1)")
    m.lap(SZ).auto_filter.ref = "A1:O257"; m.k(SZ, 1, 16, "rendező kulcs")
    m.cim(ER, 1, 1, "Összegzés"); m.lap(ER).column_dimensions["A"].width = 40; m.lap(ER).column_dimensions["B"].width = 30
    m.k(ER, 3, 1, "Megengedett csomagok száma"); m.k(ER, 3, 2, f"=SUM({q(SZ, 'N2:N257')})")
    m.k(ER, 4, 1, "Legnagyobb eredmény"); m.k(ER, 4, 2, f"=INT(MAX({q(SZ, 'P2:P257')})/1000)")
    m.k(ER, 5, 1, "Ehhez tartozó legnagyobb fenntarthatóság"); m.k(ER, 5, 2, f"=MOD(MAX({q(SZ, 'P2:P257')}),1000)")
    m.k(ER, 6, 1, "Az optimális csomag kódja"); m.k(ER, 6, 2, f"=INDEX({q(SZ, 'A2:A257')},MATCH(MAX({q(SZ, 'P2:P257')}),{q(SZ, 'P2:P257')},0))")
    m.k(ER, 7, 1, "Az optimális csomag"); m.k(ER, 7, 2, "=" + "&".join(f'IF(MOD(INT(B6/2^{k}),2)=1,"{PRJ[k][0]} ","")' for k in range(8)))
    m.k(ER, 8, 1, "Pareto-hatékony csomagok száma"); m.k(ER, 8, 2, f"=SUM({q(SZ, 'O2:O257')})")
    m.fej(ERZ, 1, 1, ["Költségkeret", "Megengedett csomagok (óra- és szabályfeltétellel)"], [14, 40])
    for k, c in enumerate(range(6, 19)):
        m.k(ERZ, k + 2, 1, c); m.k(ERZ, k + 2, 2, f'=COUNTIFS({q(SZ, "$J$2:$J$257")},"<="&A{k+2},{q(SZ, "$K$2:$K$257")},"<="&{q(B, "$B$14")},{q(SZ, "$Q$2:$Q$257")},1)')
    for n in range(256):
        r = n + 2; m.k(SZ, r, 17, f"=IF(AND(OR({q(B, '$B$15')}=0,E{r}<=C{r}),OR({q(B, '$B$16')}=0,B{r}+H{r}<=1)),1,0)")
    m.k(SZ, 1, 17, "szabályok OK")
    m.feltevés("Minden projekt egyszer választható (0/1). A Pareto-jelző azokat a megengedett csomagokat jelöli, amelyeket egyik célban sem lehet javítani a másik rontása nélkül (azonos célpárú csomagok mind jelölve vannak).")
    m.forras("Kellerer, H., Pferschy, U., Pisinger, D. (2004): Knapsack Problems. Springer."); m.forras("Ehrgott, M. (2005): Multicriteria Optimization. Springer.")
    m.ellenoriz("Megengedett csomagok", f"={q(ER, 'B3')}", 92); m.ellenoriz("Legnagyobb eredmény", f"={q(ER, 'B4')}", 33); m.ellenoriz("Fenntarthatóság az optimumnál", f"={q(ER, 'B5')}", 16)
    m.ellenoriz("Optimális csomag", f"=TRIM({q(ER, 'B7')})", "P2 P3 P4 P5")
    return m
M["E13"] = e13
# ------------------------------------------------------------------ E14
def e14():
    m = Munkafuzet("E14", "Döntési fa és kockázati attitűd", 14, "A szállítási döntés fájának visszagöngyölítése (közúti szállítás késési kockázattal vagy biztos légi szállítás), exponenciális hasznosság, biztos egyenérték és döntési küszöb.",
                   ["A Bemenet lapon módosíthatod a késési valószínűséget, a szállítási díjakat és a kockázattűrést (R).", "A Számítás lap visszagöngyölíti a fát.", "Az Érzékenység lap a késési valószínűség függvényében mutatja a várható költséget és a biztos egyenértéket."])
    m.cim(B, 1, 1, "Szállítási döntés (ezer Ft)"); m.lap(B).column_dimensions["A"].width = 36
    for i, (n, v) in enumerate([("Késési valószínűség p", 0.4), ("Közúti szállítás díja", 200), ("Pótlás többletköltsége késés esetén", 400), ("Légi szállítás díja", 400), ("Kockázattűrés R", 300)], 3): m.k(B, i, 1, n); m.be(B, i, 2, v)
    p, o, u, k, R = (q(B, f"$B${i}") for i in range(3, 8))
    rows = [("Időben odaérés valószínűsége", f"=1-{p}"), ("Valószínűségek összege (= 1?)", f"=B3+{p}"), ("Közúti: költség, ha időben odaér", f"={o}"), ("Közúti: költség, ha késik", f"={o}+{u}"),
            ("Közúti szállítás várható költsége", "=B3*B5+(1-B3)*B6"), ("Biztos egyenérték (u = −exp(c/R))", f"={R}*LN(B3*EXP(B5/{R})+(1-B3)*EXP(B6/{R}))"),
            ("Döntés (várható költség)", f'=IF(B7<{k},"közúti szállítás","légi szállítás")'), ("Döntés (kockázatkerülő)", f'=IF(B8<{k},"közúti szállítás","légi szállítás")'), ("Kockázatsemleges küszöb p*", f"=({k}-{o})/{u}")]
    m.fej(SZ, 1, 1, ["Lépés", "Érték"], [38, 16])
    for i, (n, f) in enumerate(rows, 3): m.k(SZ, i, 1, n); m.k(SZ, i, 2, f, "0.000")
    m.cim(ER, 1, 1, "Eredmény"); m.lap(ER).column_dimensions["A"].width = 38; m.lap(ER).column_dimensions["B"].width = 20
    for i, (n, c) in enumerate([("Várható költség (közúti)", "B7"), ("Biztos egyenérték (közúti)", "B8"), ("Légi szállítás", None), ("Döntés kockázatsemlegesen", "B9"), ("Döntés kockázatkerülőként", "B10"), ("Kockázatsemleges küszöb", "B11")], 3):
        m.k(ER, i, 1, n); m.k(ER, i, 2, f"={q(SZ, c)}" if c else f"={k}", "0.000")
    m.fej(ERZ, 1, 1, ["p", "Várható költség", "Biztos egyenérték", "Légi szállítás"], [8, 16, 18, 14])
    for i in range(21):
        r = i + 2; m.k(ERZ, r, 1, round(i * 0.05, 2), "0.00"); m.k(ERZ, r, 2, f"=(1-A{r})*{o}+A{r}*({o}+{u})", "0.0"); m.k(ERZ, r, 3, f"={R}*LN((1-A{r})*EXP({o}/{R})+A{r}*EXP(({o}+{u})/{R}))", "0.0"); m.k(ERZ, r, 4, f"={k}")
    grafikon(m, ERZ, "Költség a késési valószínűség függvényében", Reference(m.lap(ERZ), min_col=1, min_row=2, max_row=22), Reference(m.lap(ERZ), min_col=2, max_col=4, min_row=1, max_row=22), "F2", "line")
    m.feltevés("Költségre vonatkozó exponenciális hasznosság: u(c) = −exp(c/R); a biztos egyenérték CE = R·ln(E[exp(c/R)]).")
    m.forras("Raiffa, H. (1968): Decision Analysis. Addison-Wesley."); m.forras("Howard, R. A. (1988): Decision analysis: practice and promise. Management Science 34(6), 679–695.")
    m.ellenoriz("Várható költség", f"={q(SZ, 'B7')}", 360); m.ellenoriz("Biztos egyenérték (R = 300)", f"={q(SZ, 'B8')}", 425, 2e-3); m.ellenoriz("Kockázatsemleges küszöb", f"={q(SZ, 'B11')}", 0.5)
    m.ellenoriz("Döntés kockázatkerülőként", f"={q(SZ, 'B10')}", "légi szállítás")
    return m
M["E14"] = e14
# ------------------------------------------------------------------ E14b
def e14b():
    m = Munkafuzet("E14b", "Az információ értéke", 14, "Bayes-frissítés, a tökéletes (EVPI) és a mintainformáció (EVSI) várható értéke a CASE07 bevezetési döntésén.",
                   ["A Bemenet lapon módosíthatod a priort, a kimeneteket, a felmérés jellemzőit és díját.", "A Számítás lap lépésenként és természetes gyakoriságokkal is kiszámítja a poszteriort és az információ értékét.", "Az Érzékenység lap a prior függvényében mutatja az EVPI-t és az EVSI-t."])
    m.cim(B, 1, 1, "CASE07 – bevezetési döntés"); m.lap(B).column_dimensions["A"].width = 38
    for i, (n, v) in enumerate([("Prior P(siker)", 0.4), ("Eredmény sikernél (M Ft)", 60), ("Eredmény kudarcnál (M Ft)", -30), ("P(+ | siker)", 0.8), ("P(+ | kudarc)", 0.2), ("A felmérés díja (M Ft)", 2)], 3): m.k(B, i, 1, n); m.be(B, i, 2, v)
    pr, s, k, a, b, d = (q(B, f"$B${i}") for i in range(3, 9))
    rows = [("P(+)", f"={a}*{pr}+{b}*(1-{pr})"), ("P(siker | +)", f"={a}*{pr}/B3"), ("P(siker | −)", f"=(1-{a})*{pr}/(1-B3)"),
            ("Várható érték információ nélkül (EV)", f"=MAX(0,{pr}*{s}+(1-{pr})*{k})"), ("EVPI", f"={pr}*MAX(0,{s})+(1-{pr})*MAX(0,{k})-B6"),
            ("Várható érték + esetén", f"=MAX(0,B4*{s}+(1-B4)*{k})"), ("Várható érték − esetén", f"=MAX(0,B5*{s}+(1-B5)*{k})"), ("EVSI", "=B3*B8+(1-B3)*B9-B6"), ("Nettó érték (EVSI − díj)", f"=B10-{d}"),
            ("Természetes gyakoriság: siker és + (1000-ből)", f"=1000*{pr}*{a}"), ("Természetes gyakoriság: kudarc és + (1000-ből)", f"=1000*(1-{pr})*{b}")]
    m.fej(SZ, 1, 1, ["Mennyiség", "Érték"], [44, 14])
    for i, (n, f) in enumerate(rows, 3): m.k(SZ, i, 1, n); m.k(SZ, i, 2, f, "0.000")
    m.cim(ER, 1, 1, "Döntés"); m.lap(ER).column_dimensions["A"].width = 34; m.lap(ER).column_dimensions["B"].width = 40
    m.k(ER, 3, 1, "Megéri a felmérés?"); m.k(ER, 3, 2, f'=IF({q(SZ, "B11")}>0,"igen, a nettó érték pozitív","nem éri meg a díját")')
    m.k(ER, 4, 1, "Döntés pozitív eredmény után"); m.k(ER, 4, 2, f'=IF({q(SZ, "B8")}>0,"bevezetés","elállás")'); m.k(ER, 5, 1, "Döntés negatív eredmény után"); m.k(ER, 5, 2, f'=IF({q(SZ, "B9")}>0,"bevezetés","elállás")')
    m.fej(ERZ, 1, 1, ["Prior", "EVPI", "EVSI"], [10, 10, 10])
    for i in range(21):
        r = i + 2; m.k(ERZ, r, 1, round(i * 0.05, 2), "0.00")
        m.k(ERZ, r, 2, f"=A{r}*MAX(0,{s})+(1-A{r})*MAX(0,{k})-MAX(0,A{r}*{s}+(1-A{r})*{k})", "0.00")
        P = f"({a}*A{r}+{b}*(1-A{r}))"; ps = f"({a}*A{r}/{P})"; ns = f"((1-{a})*A{r}/(1-{P}))"
        m.k(ERZ, r, 3, f"=IFERROR({P}*MAX(0,{ps}*{s}+(1-{ps})*{k})+(1-{P})*MAX(0,{ns}*{s}+(1-{ns})*{k})-MAX(0,A{r}*{s}+(1-A{r})*{k}),0)", "0.00")
    grafikon(m, ERZ, "Az információ értéke a prior függvényében", Reference(m.lap(ERZ), min_col=1, min_row=2, max_row=22), Reference(m.lap(ERZ), min_col=2, max_col=3, min_row=1, max_row=22), "E2", "line")
    m.feltevés("Elállás esetén az eredmény 0. A felmérés kimenete feltételesen független a döntéstől; a valószínűségek szintetikusak.")
    m.forras("Raiffa, H., Schlaifer, R. (1961): Applied Statistical Decision Theory. Harvard University Press.")
    for n, c, v in [("P(+)", "B3", 0.44), ("P(siker | +)", "B4", 0.72727), ("EV", "B6", 6), ("EVPI", "B7", 18), ("EVSI", "B10", 9.6), ("Nettó érték", "B11", 7.6)]: m.ellenoriz(n, f"={q(SZ, c)}", v)
    return m
M["E14b"] = e14b
# ------------------------------------------------------------------ E15
def e15():
    m = Munkafuzet("E15", "Monte Carlo a rögzített mintatáblán", 15, "A CASE02 ötéves költségének eloszlása a tankönyv 1000 soros rögzített mintatábláján: átlag, szórás, kvantilisek, túllépési esély, P(D < A).",
                   ["A Bemenet lapon a modell paraméterei (fogyasztás, javítási esély és költség, keret) módosíthatók; a mintatábla rögzített (az N15 notebook és a H15 alkalmazás ugyanezt használja).", "A Számítás lap soronként kiszámítja a négy jelölt ötéves költségét.", "Az Eredmény lap összegez."])
    rows = list(csv.reader(open(ESETEK / "case02_mintatabla.csv", encoding="utf-8")))[1:]
    m.cim(B, 1, 1, "Paraméterek"); m.fej(B, 3, 1, ["Paraméter", "A", "B", "C", "D"], [32, 10, 10, 10, 10])
    par = [("C1 várható érték (M Ft)", [10, 12, 14, 11]), ("üzemanyag (l/km)", [0.05, 0.025, 0, 0]), ("villamos energia (kWh/km)", [0, 0.09, 0.18, 0.19]), ("javítás esélye 5 év alatt", [0.15, 0.10, 0.05, 0.08]), ("javítás költsége (M Ft)", [1.5, 1.2, 0.5, 3.0])]
    for i, (n, v) in enumerate(par, 4): m.k(B, i, 1, n); [m.be(B, i, 2 + j, x) for j, x in enumerate(v)]
    for i, (n, v) in enumerate([("várható ötéves futás (km)", "=5*(20000+25000+32000)/3"), ("várható üzemanyagár (Ft/l)", 600), ("várható áramár (Ft/kWh)", 80), ("költségkeret (M Ft)", 13)], 10):
        m.k(B, i, 1, n); (m.k if isinstance(v, str) else m.be)(B, i, 2, v)
    m.k(B, 15, 1, "fix rész (M Ft)")
    for j in range(4):
        c = CL(2 + j); m.k(B, 15, 2 + j, f"={c}4-$B$10*({c}5*$B$11+{c}6*$B$12)/1000000-{c}7*{c}8", "0.0000")
    m.cim(B, 17, 1, "Rögzített mintatábla (1000 sor)"); m.fej(B, 18, 1, ["minta", "km (5 év)", "üzemanyag (Ft/l)", "villany (Ft/kWh)", "uA", "uB", "uC", "uD"])
    for i, rr in enumerate(rows):
        for j, v in enumerate(rr): m.k(B, 19 + i, 1 + j, float(v) if j else int(v))
    m.fej(SZ, 1, 1, ["minta", "A", "B", "C", "D", "D < A"], [8, 10, 10, 10, 10, 8])
    for i in range(1000):
        r = i + 2; b = 19 + i; m.k(SZ, r, 1, i + 1)
        for j, u in enumerate(["E", "F", "G", "H"]):
            c = CL(2 + j)
            m.k(SZ, r, 2 + j, f"={q(B, f'{c}$15')}+{q(B, f'B{b}')}*({q(B, f'{c}$5')}*{q(B, f'C{b}')}+{q(B, f'{c}$6')}*{q(B, f'D{b}')})/1000000+IF({q(B, f'{u}{b}')}<{q(B, f'{c}$7')},{q(B, f'{c}$8')},0)", "0.000")
        m.k(SZ, r, 6, f"=IF(E{r}<B{r},1,0)")
    m.cim(ER, 1, 1, "Összegzés (1000 minta)"); m.fej(ER, 3, 1, ["Mutató", "A", "B", "C", "D"], [26, 10, 10, 10, 10])
    for i, (n, f, fm) in enumerate([("átlag", "AVERAGE({})", "0.000"), ("szórás", "STDEV({})", "0.000"), ("P5", "PERCENTILE({},0.05)", "0.00"), ("medián", "MEDIAN({})", "0.00"), ("P95", "PERCENTILE({},0.95)", "0.00"), ("P(költség > keret)", 'COUNTIF({},">"&\'Bemenet\'!$B$13)/1000', "0.0%")], 4):
        m.k(ER, i, 1, n)
        for j in range(4): c = CL(2 + j); m.k(ER, i, 2 + j, "=" + f.format(q(SZ, f"{c}2:{c}1001")), fm)
    m.k(ER, 11, 1, "P(D olcsóbb, mint A)"); m.k(ER, 11, 2, f"=AVERAGE({q(SZ, 'F2:F1001')})", "0.0%")
    m.fej(ERZ, 1, 1, ["Keret (M Ft)", "P(A > keret)", "P(B > keret)", "P(D > keret)"], [12, 14, 14, 14])
    for i, kk in enumerate([11, 11.5, 12, 12.5, 13, 13.5, 14, 14.5, 15]):
        r = i + 2; m.k(ERZ, r, 1, kk)
        for j, c in enumerate(["B", "C", "E"]): m.k(ERZ, r, 2 + j, f'=COUNTIF({q(SZ, f"${c}$2:${c}$1001")},">"&A{r})/1000', "0.0%")
    m.feltevés("A mintatábla a case02_mc.py modelljéből származik: háromszög-eloszlású futás, korrelált lognormális energiaárak (ρ = 0,6), Bernoulli-javítási tétel.")
    m.feltevés("A fix rész úgy van megválasztva, hogy a várható költség a determinisztikus C1 értékkel egyezzen; 1000 minta mellett a becslések mintavételi ingadozást tartalmaznak.")
    m.forras("Vose, D. (2008): Risk Analysis: A Quantitative Guide. 3rd ed. Wiley."); m.forras("Saltelli, A. et al. (2008): Global Sensitivity Analysis: The Primer. Wiley.")
    import numpy as np
    X = np.array([[float(v) for v in rr[1:]] for rr in rows]); C1 = [10, 12, 14, 11]; Fg = [[.05, 0], [.025, .09], [0, .18], [0, .19]]; J = [[.15, 1.5], [.1, 1.2], [.05, .5], [.08, 3]]; vkm = 5 * (20000 + 25000 + 32000) / 3
    T = [C1[k] - vkm * (Fg[k][0] * 600 + Fg[k][1] * 80) / 1e6 - J[k][0] * J[k][1] + X[:, 0] * (Fg[k][0] * X[:, 1] + Fg[k][1] * X[:, 2]) / 1e6 + np.where(X[:, 3 + k] < J[k][0], J[k][1], 0) for k in range(4)]
    for k, a in enumerate("ABCD"): m.ellenoriz(f"átlag {a} (mintatábla)", f"={q(ER, f'{CL(2+k)}4')}", float(T[k].mean()), 1e-6)
    m.ellenoriz("P(D > keret)", f"={q(ER, 'E9')}", float((T[3] > 13).mean()), 1e-6); m.ellenoriz("P(D < A)", f"={q(ER, 'B11')}", float((T[3] < T[0]).mean()), 1e-6)
    return m
M["E15"] = e15
# ------------------------------------------------------------------ E16
def e16():
    m = Munkafuzet("E16", "Stresszteszt és megbánás", 16, "A CASE02 öt forgatókönyvének eredménytáblája, a maximin és a minimax megbánás szabálya, és egy hatodik stresszeset hozzáadása.",
                   ["A Bemenet lapon módosíthatod a forgatókönyvek értékeit, és bekapcsolhatod (1) a hatodik, tartós kiesési forgatókönyvet.", "A Számítás lap kiszámítja a megbánási táblát.", "Az Eredmény lap a két robusztus szabály választását mutatja."])
    F = [("bázis", [71.75, 69.125, 61.75, 73.375]), ("energiaár-ugrás", [67.71, 62.25, 52.05, 63.13]), ("infrastruktúra-kiesés", [71.75, 68.38, 54.25, 65.31]), ("pénzügyi szigor", [66.5, 67.38, 60.0, 68.12]), ("nagy futás", [65.61, 64.39, 58.41, 69.89])]
    m.cim(B, 1, 1, "Forgatókönyvek (additív érték)"); m.fej(B, 3, 1, ["Forgatókönyv", "A", "B", "C", "D", "Aktív (1/0)"], [24, 10, 10, 10, 10, 12])
    for i, (n, v) in enumerate(F, 4): m.k(B, i, 1, n); [m.be(B, i, 2 + j, x, "0.00") for j, x in enumerate(v)]; m.be(B, i, 6, 1)
    m.k(B, 9, 1, "tartós kiesés (bázis + hatás)"); [m.k(B, 9, 2 + j, f"=B4+{h}".replace("B4", f"{CL(2+j)}4"), "0.00") for j, h in enumerate([-6, -6, -14, -16])]; m.be(B, 9, 6, 0)
    m.fej(SZ, 1, 1, ["Forgatókönyv", "legjobb", "megbánás A", "B", "C", "D"], [24, 10, 12, 10, 10, 10])
    for i in range(6):
        r = 2 + i; b = 4 + i; m.k(SZ, r, 1, f"={q(B, f'A{b}')}"); m.k(SZ, r, 2, f"=MAX({q(B, f'B{b}:E{b}')})", "0.00")
        for j in range(4): m.k(SZ, r, 3 + j, f'=IF({q(B, f"F{b}")}=1,B{r}-{q(B, f"{CL(2+j)}{b}")},"")', "0.00")
    m.k(SZ, 9, 1, "legnagyobb megbánás"); m.k(SZ, 10, 1, "legrosszabb érték")
    for j in range(4):
        c = CL(3 + j); m.k(SZ, 9, 3 + j, f"=MAX({c}2:{c}7)", "0.00")
        m.k(SZ, 10, 3 + j, "=MIN(" + ",".join(f'IF({q(B, f"F{4+i}")}=1,{q(B, f"{CL(2+j)}{4+i}")},1000)' for i in range(6)) + ")", "0.00")
    m.cim(ER, 1, 1, "Robusztus választás"); m.lap(ER).column_dimensions["A"].width = 30
    m.k(ER, 3, 1, "Maximin"); m.k(ER, 3, 2, f'=INDEX({{"A","B","C","D"}},MATCH(MAX({q(SZ, "C10:F10")}),{q(SZ, "C10:F10")},0))')
    m.k(ER, 4, 1, "Minimax megbánás"); m.k(ER, 4, 2, f'=INDEX({{"A","B","C","D"}},MATCH(MIN({q(SZ, "C9:F9")}),{q(SZ, "C9:F9")},0))')
    m.k(ER, 5, 1, "D legnagyobb megbánása"); m.k(ER, 5, 2, f"={q(SZ, 'F9')}", "0.00")
    m.fej(ERZ, 1, 1, ["Energiaár-ugrás: D értéke", "D legnagyobb megbánása"], [26, 24]); m.szoveg(ERZ, 1, 4, "A Bemenet lap E5 cellájának módosításával vizsgáld, mikor változik a minimax megbánás választása.", True)
    m.feltevés("A forgatókönyvenkénti értékek a tankönyv 16. fejezetének számításából valók; a megbánást forgatókönyvenként az abban legjobb jelölthöz mérjük.")
    m.forras("Savage, L. J. (1951): The theory of statistical decision. JASA 46(253), 55–67."); m.forras("Lempert, R. J., Popper, S. W., Bankes, S. C. (2003): Shaping the Next One Hundred Years. RAND.")
    m.ellenoriz("Maximin", f"={q(ER, 'B3')}", "A"); m.ellenoriz("Minimax megbánás", f"={q(ER, 'B4')}", "A"); m.ellenoriz("A legnagyobb megbánása", f"={q(SZ, 'C9')}", 4.28, 1e-3); m.ellenoriz("D legnagyobb megbánása", f"={q(SZ, 'F9')}", 6.44, 1e-3)
    return m
M["E16"] = e16
# ------------------------------------------------------------------ E18
def e18():
    m = Munkafuzet("E18", "Készlet és visszacsatolás", 18, "A CASE04 hátralékának heti pályája egyszeri és tartós (késleltetett) beavatkozással, valamint a hátralékra reagáló visszacsatolással.",
                   ["A Bemenet lapon add meg a beérkezést, a kapacitást, a kezdő hátralékot és a beavatkozások paramétereit.", "A Számítás lap három pályát számol hétről hétre (ügy = ügy + ügy/hét · 1 hét).", "Az Eredmény lapon a 20. heti állapot és a grafikon látható."])
    m.cim(B, 1, 1, "Paraméterek"); m.lap(B).column_dimensions["A"].width = 40
    par = [("Heti beérkezés (ügy/hét)", 500), ("Heti kapacitás (ügy/hét)", 480), ("Kezdő hátralék (ügy)", 300), ("Egyszeri pluszhét: hét sorszáma", 4), ("Egyszeri többlet (ügy)", 150),
           ("Tartós többlet kezdőhete", 4), ("Tartós többlet (ügy/hét)", 40), ("Késleltetés (hét)", 2), ("Visszacsatolás erőssége", 0.3), ("Célhátralék (ügy)", 200), ("Visszacsatolás késleltetése (hét)", 2)]
    for i, (n, v) in enumerate(par, 3): m.k(B, i, 1, n); m.be(B, i, 2, v)
    P = {k: q(B, f"$B${i}") for i, k in enumerate(["be", "kap", "B0", "eh", "ex", "th", "tx", "kes", "g", "cel", "vk"], 3)}
    m.fej(SZ, 1, 1, ["Hét", "Egyszeri pluszhét", "Tartós, késleltetett", "Visszacsatolás", "Visszacsatolt kapacitás"], [8, 18, 20, 16, 22])
    for h in range(41):
        r = h + 2; m.k(SZ, r, 1, h)
        if h == 0:
            for c in (2, 3, 4): m.k(SZ, r, c, f"={P['B0']}")
            continue
        m.k(SZ, r, 2, f"=MAX(0,B{r-1}+{P['be']}-{P['kap']}-IF(A{r-1}={P['eh']},{P['ex']},0))", "0")
        m.k(SZ, r, 3, f"=MAX(0,C{r-1}+{P['be']}-{P['kap']}-IF(A{r-1}>={P['th']}+{P['kes']},{P['tx']},0))", "0")
        m.k(SZ, r, 5, f"={P['kap']}+IF(A{r-1}>={P['vk']},MAX(0,{P['g']}*(INDEX($D$2:$D$42,MAX(1,A{r-1}+1-{P['vk']}))-{P['cel']})),0)", "0")
        m.k(SZ, r, 4, f"=MAX(0,D{r-1}+{P['be']}-E{r})", "0")
    m.cim(ER, 1, 1, "A 20. heti állapot"); m.lap(ER).column_dimensions["A"].width = 30
    for i, (n, c) in enumerate([("egyszeri pluszhét", "B22"), ("tartós, késleltetett", "C22"), ("visszacsatolás", "D22")], 3): m.k(ER, i, 1, n); m.k(ER, i, 2, f"={q(SZ, c)}", "0")
    m.k(ER, 6, 1, "a tartós változat csúcsa"); m.k(ER, 6, 2, f"=MAX({q(SZ, 'C2:C22')})", "0")
    grafikon(m, ER, "Hátralékpályák", Reference(m.lap(SZ), min_col=1, min_row=2, max_row=42), Reference(m.lap(SZ), min_col=2, max_col=4, min_row=1, max_row=42), "D2", "line", "ügy")
    m.fej(ERZ, 1, 1, ["Tartós többlet (ügy/hét)", "Nettó áram utána (ügy/hét)", "Csökken a hátralék?"], [22, 24, 18])
    for i, t in enumerate(range(0, 61, 10)): r = i + 2; m.k(ERZ, r, 1, t); m.k(ERZ, r, 2, f"={P['be']}-{P['kap']}-A{r}"); m.k(ERZ, r, 3, f'=IF(B{r}<0,"igen","nem")')
    m.feltevés("Heti időlépés; a hátralék nem lehet negatív. A visszacsatolt kapacitás a késleltetett hátralék és a célhátralék különbségével arányos többletet ad.")
    m.forras("Sterman, J. D. (2000): Business Dynamics: Systems Thinking and Modeling for a Complex World. McGraw-Hill.")
    m.ellenoriz("Egyszeri pluszhét, 20. hét", f"={q(SZ, 'B22')}", 550); m.ellenoriz("Tartós, 20. hét", f"={q(SZ, 'C22')}", 140); m.ellenoriz("Tartós csúcs", f"={q(ER, 'B6')}", 420)
    return m
M["E18"] = e18
# ------------------------------------------------------------------ E19
def e19():
    m = Munkafuzet("E19", "Markov-állapotok", 19, "A CASE02 járművének háromállapotú Markov-lánca két politikával: állapoteloszlás, rendelkezésre állás, költség és elnyelésig várható idő.",
                   ["A Bemenet lapon módosíthatod a két átmenetmátrixot és az állapotköltségeket (minden sor összege 1 legyen).", "A Számítás lap 24 hónapra továbbviszi az állapoteloszlást mindkét politikánál.", "Az Eredmény lap a 12 havi mutatókat hasonlítja össze."])
    ST = ["működik", "javítás alatt", "cserére vár"]
    m.cim(B, 1, 1, "Átmenetmátrixok (havi)")
    for blk, (n, P) in enumerate([("halasztás", [[0.85, 0.12, 0.03], [0.60, 0.35, 0.05], [0, 0, 1]]), ("karbantartás", [[0.92, 0.07, 0.01], [0.60, 0.35, 0.05], [0, 0, 1]])]):
        r0 = 3 + blk * 6; m.fej(B, r0, 1, [n] + ST + ["sorösszeg"], [16, 14, 14, 14, 12])
        for i in range(3):
            m.k(B, r0 + 1 + i, 1, ST[i]); [m.be(B, r0 + 1 + i, 2 + j, P[i][j]) for j in range(3)]; m.k(B, r0 + 1 + i, 5, f"=SUM(B{r0+1+i}:D{r0+1+i})")
    m.fej(B, 15, 1, ["Havi költség (M Ft)", "működik", "javítás alatt", "cserére vár"])
    m.k(B, 16, 1, "halasztás"); [m.be(B, 16, 2 + j, v) for j, v in enumerate([0, 0.30, 0.50])]; m.k(B, 17, 1, "karbantartás"); [m.be(B, 17, 2 + j, v) for j, v in enumerate([0.04, 0.30, 0.50])]
    for blk, c0 in enumerate([1, 6]):
        r0 = 4 + blk * 6; m.fej(SZ, 1, c0, ["hó", "működik", "javítás", "csere"] if blk == 0 else ["működik", "javítás", "csere", "költség"], None)
        for h in range(25):
            r = h + 2
            if blk == 0: m.k(SZ, r, 1, h)
            cols = [c0 + 1, c0 + 2, c0 + 3] if blk == 0 else [c0, c0 + 1, c0 + 2]
            for j in range(3):
                if h == 0: m.k(SZ, r, cols[j], 1 if j == 0 else 0)
                else: m.k(SZ, r, cols[j], "=" + "+".join(f"{CL(cols[i])}{r-1}*{q(B, f'${CL(2+j)}${r0+i}')}" for i in range(3)), "0.0000")
            kc = c0 + 4 if blk == 0 else c0 + 3
            krow = 16 + blk
            m.k(SZ, r, kc, "=" + "+".join(f"{CL(cols[i])}{r}*{q(B, f'${CL(2+i)}${krow}')}" for i in range(3)), "0.000")
    m.k(SZ, 1, 5, "költség")
    m.cim(ER, 1, 1, "12 havi összevetés"); m.fej(ER, 3, 1, ["Mutató", "halasztás", "karbantartás"], [36, 14, 14])
    m.k(ER, 4, 1, "működés valószínűsége 2 hónap után"); m.k(ER, 4, 2, f"={q(SZ, 'B4')}", "0.0000"); m.k(ER, 4, 3, f"={q(SZ, 'F4')}", "0.0000")
    m.k(ER, 5, 1, "átlagos rendelkezésre állás (1–12. hó)"); m.k(ER, 5, 2, f"=AVERAGE({q(SZ, 'B3:B14')})", "0.0%"); m.k(ER, 5, 3, f"=AVERAGE({q(SZ, 'F3:F14')})", "0.0%")
    m.k(ER, 6, 1, "12 havi várható költség (M Ft, a hónap eleji állapot szerint)"); m.k(ER, 6, 2, f"=SUM({q(SZ, 'E2:E13')})", "0.00"); m.k(ER, 6, 3, f"=SUM({q(SZ, 'I2:I13')})", "0.00")
    for col, r0 in [(2, 4), (3, 10)]:
        a, b, c, d = (q(B, x) for x in [f"B{r0}", f"C{r0}", f"B{r0+1}", f"C{r0+1}"])
        m.k(ER, 7, col, f"=((1-{d})+{b})/((1-{a})*(1-{d})-{b}*{c})", "0.0")
    m.k(ER, 7, 1, "várható idő a cseréig, működő állapotból (hó)")
    grafikon(m, ER, "Működés valószínűsége", Reference(m.lap(SZ), min_col=1, min_row=2, max_row=26), Reference(m.lap(SZ), min_col=2, min_row=1, max_row=26), "E3", "line")
    m.fej(ERZ, 1, 1, ["P(működik → cserére vár)", "Várható idő a cseréig (hó)"], [24, 24])
    for i, p in enumerate([0.005, 0.01, 0.02, 0.03, 0.05, 0.08]):
        r = i + 2; m.k(ERZ, r, 1, p, "0.000"); a = f"(1-0.12-A{r})"
        m.k(ERZ, r, 2, f"=((1-{q(B, '$C$5')})+0.12)/((1-{a})*(1-{q(B, '$C$5')})-0.12*{q(B, '$B$5')})", "0.0")
    m.szoveg(ERZ, 9, 1, "A táblázat a halasztásos mátrix első sorát változtatja: a javításba kerülés esélye 0,12 marad, a működés esélye 1 − 0,12 − p.", True)
    m.feltevés("Markov-feltevés: a következő havi állapot csak a jelenlegitől függ. A cserére váró állapot elnyelő (csere nélkül).")
    m.feltevés("Az elnyelésig várható idő az N = (I − Q)⁻¹ alapmátrixból: a 2×2-es Q inverzének első sorösszege.")
    m.forras("Kemeny, J. G., Snell, J. L. (1960): Finite Markov Chains. Van Nostrand."); m.forras("Norris, J. R. (1997): Markov Chains. Cambridge University Press.")
    m.ellenoriz("Működés 2 hónap után", f"={q(ER, 'B4')}", 0.7945); m.ellenoriz("Rendelkezésre állás, halasztás", f"={q(ER, 'B5')}", 0.684, 2e-3); m.ellenoriz("Rendelkezésre állás, karbantartás", f"={q(ER, 'C5')}", 0.831, 2e-3)
    m.ellenoriz("Költség, halasztás", f"={q(ER, 'B6')}", 1.39, 5e-3); m.ellenoriz("Költség, karbantartás", f"={q(ER, 'C6')}", 1.11, 5e-3); m.ellenoriz("Elnyelés, halasztás (hó)", f"={q(ER, 'B7')}", 30.2, 2e-3); m.ellenoriz("Elnyelés, karbantartás (hó)", f"={q(ER, 'C7')}", 72.0, 2e-3)
    return m
M["E19"] = e19
# ------------------------------------------------------------------ E22
def e22():
    m = Munkafuzet("E22", "Stratégiai reakció", 22, "A pályázati verseny kifizetési táblázata, legjobb válaszai, tiszta és kevert Nash-egyensúlya, valamint a Blotto-játék elosztásainak összevetése.",
                   ["A Bemenet lapon add meg a két pályázat keretét és az ütközés költségét, valamint a saját Blotto-elosztásodat.", "A Számítás lap a legjobb válaszokat és a közömbösségi pontot számolja, és a 28 lehetséges ellenfél-elosztással szemben kiértékeli az elosztásodat.", "Az Eredmény lap összegez."])
    m.cim(B, 1, 1, "Pályázati verseny"); m.lap(B).column_dimensions["A"].width = 32
    for i, (n, v) in enumerate([("Nagy pályázat kerete (M Ft)", 10), ("Kis pályázat kerete (M Ft)", 6), ("Az ütközés többletköltsége", 1)], 3): m.k(B, i, 1, n); m.be(B, i, 2, v)
    m.cim(B, 8, 1, "Blotto: saját elosztás (összesen 6)"); [m.be(B, 9, 1 + j, 2) for j in range(3)]; m.k(B, 9, 4, "=SUM(A9:C9)"); m.k(B, 9, 5, '=IF(D9=6,"rendben","az összeg legyen 6")')
    N, K, c = q(B, "$B$3"), q(B, "$B$4"), q(B, "$B$5")
    m.fej(SZ, 1, 1, ["saját \\ versenytárs", "nagy (N)", "kis (K)"], [22, 12, 12])
    m.k(SZ, 2, 1, "nagy (N)"); m.k(SZ, 2, 2, f"={N}/2-{c}"); m.k(SZ, 2, 3, f"={N}"); m.k(SZ, 3, 1, "kis (K)"); m.k(SZ, 3, 2, f"={K}"); m.k(SZ, 3, 3, f"={K}/2-{c}")
    m.k(SZ, 5, 1, "legjobb válasz a versenytárs N-jére"); m.k(SZ, 5, 2, '=IF(B2>=B3,"N","K")'); m.k(SZ, 6, 1, "legjobb válasz a versenytárs K-jára"); m.k(SZ, 6, 2, '=IF(C2>=C3,"N","K")')
    m.k(SZ, 7, 1, "közömbösségi pont q*"); m.k(SZ, 7, 2, '=IF(AND(B3>B2,C2>C3),(C3-C2)/(B2-C2-B3+C3),"nincs")', "0.000"); m.k(SZ, 8, 1, "várható kifizetés a kevert egyensúlyban"); m.k(SZ, 8, 2, '=IF(ISNUMBER(B7),B2*B7+C2*(1-B7),"–")', "0.00")
    m.k(SZ, 9, 1, "ütközés esélye"); m.k(SZ, 9, 2, '=IF(ISNUMBER(B7),B7^2+(1-B7)^2,"–")', "0.0%")
    m.fej(SZ, 11, 1, ["ellenfél f1", "f2", "f3", "saját nyert front", "ellenfél nyert front", "eredmény"], None)
    r = 12
    for a in range(7):
        for b in range(7 - a):
            cc = 6 - a - b; m.k(SZ, r, 1, a); m.k(SZ, r, 2, b); m.k(SZ, r, 3, cc)
            m.k(SZ, r, 4, f"=({q(B, '$A$9')}>A{r})+({q(B, '$B$9')}>B{r})+({q(B, '$C$9')}>C{r})"); m.k(SZ, r, 5, f"=({q(B, '$A$9')}<A{r})+({q(B, '$B$9')}<B{r})+({q(B, '$C$9')}<C{r})")
            m.k(SZ, r, 6, f'=IF(D{r}>E{r},"nyer",IF(D{r}<E{r},"veszít","döntetlen"))'); r += 1
    m.cim(ER, 1, 1, "Összegzés"); m.lap(ER).column_dimensions["A"].width = 40; m.lap(ER).column_dimensions["B"].width = 20
    m.k(ER, 3, 1, "Tiszta egyensúlyok"); m.k(ER, 3, 2, f'=IF(AND({q(SZ, "B6")}="N",{q(SZ, "B5")}="K"),"(N; K) és (K; N)",IF(AND({q(SZ, "B2")}>{q(SZ, "B3")},{q(SZ, "C2")}>{q(SZ, "C3")}),"(N; N)","más szerkezet"))')
    m.k(ER, 4, 1, "Közömbösségi pont q*"); m.k(ER, 4, 2, f"={q(SZ, 'B7')}", "0.000"); m.k(ER, 5, 1, "Várható kifizetés"); m.k(ER, 5, 2, f"={q(SZ, 'B8')}", "0.00")
    m.k(ER, 6, 1, "Az elosztásodat legyőző ellenfél-elosztások"); m.k(ER, 6, 2, f'=COUNTIF({q(SZ, "F12:F39")},"veszít")'); m.k(ER, 7, 1, "Az elosztásod által legyőzöttek"); m.k(ER, 7, 2, f'=COUNTIF({q(SZ, "F12:F39")},"nyer")')
    m.fej(ERZ, 1, 1, ["Nagy keret", "q*", "Várható kifizetés", "Egyensúly"], [12, 10, 18, 44])
    for i, n in enumerate(range(6, 21, 2)):
        rr = i + 2; m.k(ERZ, rr, 1, n); A, Bk, C_, D_ = f"(A{rr}/2-{c})", f"A{rr}", f"{K}", f"({K}/2-{c})"
        m.k(ERZ, rr, 2, f'=IF(AND({C_}>{A},{Bk}>{D_}),({D_}-{Bk})/({A}-{Bk}-{C_}+{D_}),"nincs")', "0.000"); m.k(ERZ, rr, 3, f'=IF(ISNUMBER(B{rr}),{A}*B{rr}+{Bk}*(1-B{rr}),"–")', "0.00")
        m.k(ERZ, rr, 4, f'=IF(ISNUMBER(B{rr}),"kevert egyensúly a két tiszta mellett",IF(AND({A}={C_},{Bk}>{D_}),"határeset: a nagy pályázat már nem rosszabb",IF(AND({A}>{C_},{Bk}>{D_}),"(N; N): a nagy pályázat domináns","más szerkezet")))')
    m.feltevés("Ütközés esetén a keretet megosztják, és mindkét félnek többletköltsége keletkezik; a számok szemléltetők (CASE03).")
    m.feltevés("Kevert egyensúly csak akkor van, ha a versenytárs nagy pályázatára a kis pályázat, a kis pályázatára a nagy a jobb válasz; ha a nagy keret elég nagy, a nagy pályázat domináns, és q* nem értelmezett.")
    m.feltevés("Blotto: három front, 6–6 egység; egy frontot a nagyobb erő nyer, a játékot a több front.")
    m.forras("Nash, J. F. (1950): Equilibrium points in n-person games. PNAS 36(1), 48–49."); m.forras("Roberson, B. (2006): The Colonel Blotto game. Economic Theory 29(1), 1–24.")
    m.ellenoriz("q*", f"={q(SZ, 'B7')}", 0.8); m.ellenoriz("Várható kifizetés", f"={q(SZ, 'B8')}", 5.2); m.ellenoriz("Ütközés esélye", f"={q(SZ, 'B9')}", 0.68)
    m.ellenoriz("(2;2;2)-t legyőző elosztások", f"={q(ER, 'B6')}", 3)
    return m
M["E22"] = e22
# ------------------------------------------------------------------ E23
def e23():
    m = Munkafuzet("E23", "Közös víztározó: készletmérleg és ösztönzők", 23, "A CASE06 ipari parki víztározójának heti készletmérlege három használati szabállyal és egy csalóval; a készlet és a használók haszna külön, a mérleg minden változatban ellenőrizve.",
                   ["A Bemenet lapon módosíthatod a tározó, a beáramlás, az igények és az értékek paramétereit.", "A Számítás lap négy változatot számol hétről hétre: szabad hozzáférés, állapotfüggő kvóta, állandó korlát, kvóta egy csalóval.", "Az Eredmény lap összesít, és ellenőrzi a készletmérleget (kezdő + beáramlás − kivétel − túlfolyás − záró = 0)."])
    m.cim(B, 1, 1, "Paraméterek"); m.lap(B).column_dimensions["A"].width = 38
    par = [("Tározó kapacitása (ezer m³)", 120), ("Kezdő készlet (ezer m³)", 80), ("Használók száma", 5), ("Alapigény / fő / hét (ezer m³)", 2), ("Többlethasználat / fő / hét (ezer m³)", 2), ("Az alapigény értéke (pont/ezer m³)", 3),
           ("A többlet értéke (pont/ezer m³)", 1), ("Hiány pótlásának költsége (pont/ezer m³)", 4), ("Kvótaküszöb (ezer m³)", 70)]
    for i, (n, v) in enumerate(par, 3): m.k(B, i, 1, n); m.be(B, i, 2, v)
    P = {k: q(B, f"$B${i}") for i, k in enumerate(["cap", "S0", "n", "alap", "tobb", "va", "vt", "h", "kusz"], 3)}
    m.fej(B, 13, 1, ["Hét", "Beáramlás (ezer m³)"])
    for w in range(26): m.k(B, 14 + w, 1, w + 1); m.be(B, 14 + w, 2, 5 if 8 <= w < 18 else 16)
    blokkok = [("szabad", 2), ("kvóta", 9), ("korlát", 16), ("kvóta + 1 csaló", 23)]
    for nev, c0 in blokkok:
        m.fej(SZ, 1, c0, [f"{nev}: készlet eleje", "igény", "kivétel", "hiány", "túlfolyás", "haszon"], None)
    m.k(SZ, 1, 1, "Hét"); m.k(SZ, 1, 29, "csaló haszna"); m.k(SZ, 1, 30, "követő haszna (csalóval)")
    for w in range(26):
        r = w + 2; be = q(B, f"$B${14+w}"); m.k(SZ, r, 1, w + 1)
        for nev, c0 in blokkok:
            S, IG, KI, HI, TU, HA = (CL(c0 + k) for k in range(6))
            m.k(SZ, r, c0, f"={P['S0']}" if w == 0 else f"=MIN({P['cap']},{S}{r-1}-{KI}{r-1}+{q(B, f'$B${13+w}')})")
            if nev == "szabad": ig = f"={P['n']}*({P['alap']}+{P['tobb']})"
            elif nev == "kvóta": ig = f"={P['n']}*{P['alap']}+IF({S}{r}>={P['kusz']},{P['n']}*{P['tobb']},0)"
            elif nev == "korlát": ig = f"={P['n']}*{P['alap']}"
            else: ig = f"={P['n']}*{P['alap']}+IF({S}{r}>={P['kusz']},{P['n']}*{P['tobb']},{P['tobb']})"
            m.k(SZ, r, c0 + 1, ig); m.k(SZ, r, c0 + 2, f"=MIN({IG}{r},{S}{r})")
            m.k(SZ, r, c0 + 3, f"=MAX(0,{P['n']}*{P['alap']}-{KI}{r})")
            m.k(SZ, r, c0 + 4, f"=MAX(0,{S}{r}-{KI}{r}+{be}-{P['cap']})")
            m.k(SZ, r, c0 + 5, f"={P['va']}*MIN({KI}{r},{P['n']}*{P['alap']})+{P['vt']}*MAX(0,{KI}{r}-{P['n']}*{P['alap']})-{P['h']}*{HI}{r}", "0.0")
        # csaló és követő haszna: hiánynál mindenki egyenlő részt kap
        S, IG, KI = "W", "X", "Y"
        csalo_ig = f"({P['alap']}+{P['tobb']})"; kov_ig = f"({P['alap']}+IF({S}{r}>={P['kusz']},{P['tobb']},0))"
        def haszon(x): return f"({P['va']}*MIN({x},{P['alap']})+{P['vt']}*MAX(0,{x}-{P['alap']})-{P['h']}*MAX(0,{P['alap']}-{x}))"
        xc = f"IF({KI}{r}<{IG}{r},{KI}{r}/{P['n']},{csalo_ig})"; xk = f"IF({KI}{r}<{IG}{r},{KI}{r}/{P['n']},{kov_ig})"
        m.k(SZ, r, 29, "=" + haszon(xc), "0.0"); m.k(SZ, r, 30, "=" + haszon(xk), "0.0")
    zar = 28
    m.k(SZ, zar, 1, "összesen")
    for nev, c0 in blokkok:
        for k in (2, 3, 4, 5): m.k(SZ, zar, c0 + k, f"=SUM({CL(c0+k)}2:{CL(c0+k)}27)", "0.0")
        m.k(SZ, zar + 1, c0, f"=MIN({P['cap']},{CL(c0)}27-{CL(c0+2)}27+{q(B, '$B$39')})", "0.0")
    m.k(SZ, zar + 1, 1, "záró készlet"); m.k(SZ, zar, 29, "=SUM(AC2:AC27)", "0.0"); m.k(SZ, zar, 30, "=SUM(AD2:AD27)", "0.0")
    m.cim(ER, 1, 1, "Összevetés"); m.fej(ER, 3, 1, ["Szabály", "Közös haszon", "Hiány (ezer m³)", "Túlfolyás (ezer m³)", "Záró készlet", "Mérleghiba"], [20, 14, 12, 14, 14, 12])
    for i, (nev, c0) in enumerate(blokkok):
        r = 4 + i; c = lambda k: CL(c0 + k)
        m.k(ER, r, 1, nev); m.k(ER, r, 2, f"={q(SZ, f'{c(5)}{zar}')}", "0.0"); m.k(ER, r, 3, f"={q(SZ, f'{c(3)}{zar}')}", "0.0"); m.k(ER, r, 4, f"={q(SZ, f'{c(4)}{zar}')}", "0.0"); m.k(ER, r, 5, f"={q(SZ, f'{c(0)}{zar+1}')}", "0.0")
        m.k(ER, r, 6, f"={P['S0']}+SUM({q(B, '$B$14:$B$39')})-{q(SZ, f'{c(2)}{zar}')}-D{r}-E{r}", "0.000000")
    m.k(ER, 9, 1, "Csaló haszna (kvóta + 1 csaló)"); m.k(ER, 9, 2, f"={q(SZ, f'AC{zar}')}", "0.0"); m.k(ER, 10, 1, "Egy követő haszna (csalóval)"); m.k(ER, 10, 2, f"={q(SZ, f'AD{zar}')}", "0.0")
    m.k(ER, 11, 1, "Egy használó haszna (kvóta, csaló nélkül)"); m.k(ER, 11, 2, f"={q(ER, 'B5')}/{P['n']}", "0.0")
    grafikon(m, ER, "Készlet a hét elején", Reference(m.lap(SZ), min_col=1, min_row=2, max_row=27), Reference(m.lap(SZ), min_col=2, min_row=1, max_row=27), "H3", "line", "m³")
    m.fej(ERZ, 1, 1, ["Kvótaküszöb", "Megjegyzés"], [14, 70]); m.szoveg(ERZ, 2, 2, "Írd át a Bemenet lap B11 celláját (50, 60, 70, 80), és figyeld az Eredmény lap közös hasznát és hiányát (tankönyv: 70-nél 840 pont, hiány nélkül).", True)
    m.feltevés("A hiányzó alapigényt lajtos kocsival pótolják; hiány esetén a kivehető vizet egyenlően osztják el. Heti időlépés, a túlfolyás a kapacitás feletti rész.")
    m.feltevés("A csaló a kvóta idején is a teljes igényét (alap + többlet) kivenné; a szabály betartása nem mérhető, ezért nincs szankció.")
    m.forras("Ostrom, E. (1990): Governing the Commons. Cambridge University Press."); m.forras("Hardin, G. (1968): The tragedy of the commons. Science 162(3859), 1243–1248.")
    for n, c, v in [("Szabad hozzáférés haszna", "B4", 650), ("Kvóta haszna", "B5", 840), ("Állandó korlát haszna", "B6", 780), ("Kvóta + 1 csaló haszna", "B7", 790), ("Szabad: hiány (ezer m³)", "C4", 40), ("Korlát: túlfolyás (ezer m³)", "D6", 8),
                    ("Csaló haszna", "B9", 185.2), ("Követő haszna csalóval", "B10", 151.2)]: m.ellenoriz(n, f"={q(ER, c)}", v)
    for i in range(4): m.ellenoriz(f"Mérleghiba ({blokkok[i][0]})", f"={q(ER, f'F{4+i}')}", 0, 1e-9)
    return m
M["E23"] = e23
# ------------------------------------------------------------------ E24
def e24():
    m = Munkafuzet("E24", "Diverzitás-azonosság és replikátorlépés", 24, "A diverzitás-azonosság ellenőrzése a CASE04 becslésein, és a replikátordinamika 30 lépése a CASE07 bevezetési stratégiáira.",
                   ["A Bemenet lapon add meg a becsléseket és a tényleges értéket, valamint a replikátormodell paramétereit.", "A Számítás lap kiszámítja az azonosság három tagját és a replikátorpályát.", "Az Eredmény lap ellenőrzi az azonosságot és mutatja a 30. lépés arányait."])
    m.cim(B, 1, 1, "Közös előrejelzés"); m.lap(B).column_dimensions["A"].width = 34
    m.k(B, 3, 1, "Tényleges érték"); m.be(B, 3, 2, 520)
    for i, v in enumerate([480, 545, 560], 4): m.k(B, i, 1, f"{i-3}. becslés"); m.be(B, i, 2, v)
    m.cim(B, 9, 1, "Replikátordinamika"); m.fej(B, 10, 1, ["Stratégia", "Kezdő arány", "Sikeresség a váltás előtt", "Sikeresség a váltás után"], [20, 12, 22, 22])
    for i, (n, p, f1, f2) in enumerate([("A gyors", 0.5, 1.0, 1.2), ("B fokozatos", 0.3, 1.3, 0.9), ("C pilot", 0.2, 1.1, 1.0), ("D új", 0, 0.9, 1.5)], 11): m.k(B, i, 1, n); m.be(B, i, 2, p); m.be(B, i, 3, f1); m.be(B, i, 4, f2)
    m.k(B, 16, 1, "A környezetváltozás lépése"); m.be(B, 16, 2, 12); m.k(B, 17, 1, "Utánpótlás aránya (ε)"); m.be(B, 17, 2, 0.02)
    m.fej(SZ, 1, 1, ["Becslés", "(x − tény)²", "(x − átlag)²"], [12, 16, 16])
    for i in range(3):
        r = 2 + i; m.k(SZ, r, 1, f"={q(B, f'B{4+i}')}"); m.k(SZ, r, 2, f"=(A{r}-{q(B, '$B$3')})^2", "0.00"); m.k(SZ, r, 3, f"=(A{r}-AVERAGE($A$2:$A$4))^2", "0.00")
    rows = [("Csoportátlag", "=AVERAGE(A2:A4)"), ("Átlagos egyéni hiba", "=AVERAGE(B2:B4)"), ("Diverzitás", "=AVERAGE(C2:C4)"), ("A csoportátlag hibája", f"=(B6-{q(B, '$B$3')})^2"), ("Azonosság: egyéni − diverzitás − csoport", "=B7-B8-B9")]
    for i, (n, f) in enumerate(rows, 6): m.k(SZ, i, 1, n); m.k(SZ, i, 2, f, "0.0000")
    m.fej(SZ, 13, 1, ["Lépés", "A", "B", "C", "D", "átlagos sikeresség"], None)
    for t in range(31):
        r = 14 + t; m.k(SZ, r, 1, t)
        if t == 0:
            for j in range(4): m.k(SZ, r, 2 + j, f"={q(B, f'$B${11+j}')}", "0.0000")
        else:
            for j in range(4):
                f = f"IF(A{r-1}<{q(B, '$B$16')},{q(B, f'$C${11+j}')},{q(B, f'$D${11+j}')})"
                m.k(SZ, r, 2 + j, f"=(1-{q(B, '$B$17')})*{CL(2+j)}{r-1}*{f}/F{r-1}+{q(B, '$B$17')}/4", "0.0000")
        m.k(SZ, r, 6, "=" + "+".join(f"{CL(2+j)}{r}*IF(A{r}<{q(B, '$B$16')},{q(B, f'$C${11+j}')},{q(B, f'$D${11+j}')})" for j in range(4)), "0.0000")
    m.cim(ER, 1, 1, "Összegzés"); m.lap(ER).column_dimensions["A"].width = 40
    for i, (n, c) in enumerate([("Átlagos egyéni hiba", "B7"), ("Diverzitás", "B8"), ("A csoportátlag hibája", "B9"), ("Azonosság eltérése", "B10")], 3): m.k(ER, i, 1, n); m.k(ER, i, 2, f"={q(SZ, c)}", "0.0000")
    for j, n in enumerate(["A", "B", "C", "D"]): m.k(ER, 8 + j, 1, f"{n} aránya a 30. lépésben"); m.k(ER, 8 + j, 2, f"={q(SZ, f'{CL(2+j)}44')}", "0.0%")
    grafikon(m, ER, "Stratégiák aránya", Reference(m.lap(SZ), min_col=1, min_row=14, max_row=44), Reference(m.lap(SZ), min_col=2, max_col=5, min_row=13, max_row=44), "D3", "line")
    m.fej(ERZ, 1, 1, ["2. becslés", "Diverzitás", "Csoporthiba"], [12, 12, 12])
    for i, v in enumerate(range(480, 621, 20)):
        r = i + 2; m.k(ERZ, r, 1, v); b1, b3 = q(B, "$B$4"), q(B, "$B$6"); avg = f"(({b1}+A{r}+{b3})/3)"
        m.k(ERZ, r, 2, f"=(({b1}-{avg})^2+(A{r}-{avg})^2+({b3}-{avg})^2)/3", "0.0"); m.k(ERZ, r, 3, f"=({avg}-{q(B, '$B$3')})^2", "0.0")
    m.feltevés("A diverzitás-azonosság minden becsléskészletre pontosan teljesül (algebrai azonosság).")
    m.feltevés("Diszkrét replikátorlépés p′ = p·f/f̄; az utánpótlás után p″ = (1 − ε)p′ + ε/4. A tankönyv ábrája a 2%-os változatot mutatja.")
    m.forras("Page, S. E. (2007): The Difference. Princeton University Press."); m.forras("Hofbauer, J., Sigmund, K. (1998): Evolutionary Games and Population Dynamics. Cambridge University Press.")
    m.ellenoriz("Átlagos egyéni hiba", f"={q(SZ, 'B7')}", 1275); m.ellenoriz("Diverzitás", f"={q(SZ, 'B8')}", 1205.5556); m.ellenoriz("Csoporthiba", f"={q(SZ, 'B9')}", 69.4444)
    m.ellenoriz("Azonosság eltérése", f"={q(SZ, 'B10')}", 0, 1e-9); m.ellenoriz("D aránya a 30. lépésben (ε = 2%)", f"={q(SZ, 'E44')}", 0.8888, 2e-3)
    return m
M["E24"] = e24
# ------------------------------------------------------------------ E25
def e25():
    m = Munkafuzet("E25", "Megállapodáslap és csoportos értékelés", 25, "A CASE03 projektkiválasztó csoport egyéni értékeléseinek összevetése (információs és érdekbeli eltérés), valamint megállapodáslap és a fennmaradó nézeteltérések listája.",
                   ["A Bemenet lapon a tagok súlyait és kockázatbecsléseit add meg; a közös kockázatbecslés a tisztázás eredménye.", "A Számítás lap a tagok egyéni és a közös becsléssel számolt értékeit adja.", "Az Eredmény lapon töltsd ki a megállapodáslapot: minden feladathoz felelős, határidő és visszajelzés kell; a lap jelzi a hiányos sorokat."])
    T = ["pénzügyi vezető", "fenntarthatósági felelős", "kutatási vezető"]
    m.cim(B, 1, 1, "CASE03 – egyéni értékelések"); m.fej(B, 3, 1, ["Tag", "w eredmény", "w fennt.", "w kockázat", "kockázat P2", "kockázat P6", "kockázat P7"], [24, 12, 12, 12, 12, 12, 12])
    for i, (w, k) in enumerate([((0.5, 0.1, 0.4), (3, 2, 8)), ((0.2, 0.6, 0.2), (3, 2, 4)), ((0.4, 0.2, 0.4), (3, 2, 4))]):
        r = 4 + i; m.k(B, r, 1, T[i]); [m.be(B, r, 2 + j, x) for j, x in enumerate(w)]; [m.be(B, r, 5 + j, x) for j, x in enumerate(k)]
    m.k(B, 8, 1, "közös kockázatbecslés"); [m.be(B, 8, 5 + j, x) for j, x in enumerate((3, 2, 4))]
    m.fej(B, 10, 1, ["Projekt", "Eredmény", "Fenntarthatóság"]); [ (m.k(B, 11 + i, 1, p), m.be(B, 11 + i, 2, e), m.be(B, 11 + i, 3, f)) for i, (p, e, f) in enumerate([("P2", 10, 5), ("P6", 7, 6), ("P7", 11, 7)])]
    m.k(B, 15, 1, "Normálás: eredmény / 14, fenntarthatóság / 8, kockázat 1 − k/10")
    m.fej(SZ, 1, 1, ["Tag", "P2 (saját)", "P6 (saját)", "P7 (saját)", "első (saját)", "P2 (közös)", "P6 (közös)", "P7 (közös)", "első (közös)"], [24] + [11] * 8)
    for i in range(3):
        r = 2 + i; b = 4 + i; m.k(SZ, r, 1, T[i])
        for p in range(3):
            e, f = q(B, f"$B${11+p}"), q(B, f"$C${11+p}")
            for off, krow in [(0, b), (4, 8)]:
                k = q(B, f"${CL(5+p)}${krow}")
                m.k(SZ, r, 2 + p + off, f"={q(B, f'$B${b}')}*{e}/14+{q(B, f'$C${b}')}*{f}/8+{q(B, f'$D${b}')}*(1-{k}/10)", "0.000")
        m.k(SZ, r, 5, f'=INDEX({{"P2","P6","P7"}},MATCH(MAX(B{r}:D{r}),B{r}:D{r},0))'); m.k(SZ, r, 9, f'=INDEX({{"P2","P6","P7"}},MATCH(MAX(F{r}:H{r}),F{r}:H{r},0))')
    m.k(SZ, 6, 1, "átlagos súlyok, közös becslés")
    for p in range(3):
        e, f, k = q(B, f"$B${11+p}"), q(B, f"$C${11+p}"), q(B, f"${CL(5+p)}$8")
        m.k(SZ, 6, 6 + p, f"=AVERAGE({q(B, '$B$4:$B$6')})*{e}/14+AVERAGE({q(B, '$C$4:$C$6')})*{f}/8+AVERAGE({q(B, '$D$4:$D$6')})*(1-{k}/10)", "0.000")
    m.k(SZ, 6, 9, '=INDEX({"P2","P6","P7"},MATCH(MAX(F6:H6),F6:H6,0))')
    m.k(SZ, 8, 1, "Egyetértés a közös becsléssel?"); m.k(SZ, 8, 2, '=IF(AND(I2=I3,I3=I4),"igen – a súlyokról nem kell vitatkozni","nem – maradó érdekeltérés")')
    m.cim(ER, 1, 1, "Megállapodáslap"); m.fej(ER, 3, 1, ["Feladat", "Felelős", "Határidő", "Visszajelzés módja", "Teljes?"], [36, 20, 14, 30, 12])
    pl = [("P7 indítási terve", "kutatási vezető", "2026-12-15", "rövid írásos státusz a vezetői ülésen"), ("P7 kockázati nyilvántartása", "pénzügyi vezető", "2026-12-20", ""), ("", "", "", "")]
    for i, row in enumerate(pl + [("", "", "", "")] * 3):
        r = 4 + i; [m.be(ER, r, 1 + j, v if v else None) for j, v in enumerate(row)]
        m.k(ER, r, 5, f'=IF(COUNTA(A{r}:D{r})=0,"",IF(COUNTA(A{r}:D{r})=4,"igen","hiányos"))')
    m.k(ER, 11, 1, "Hiányos sorok száma"); m.k(ER, 11, 2, '=COUNTIF(E4:E9,"hiányos")')
    m.cim(ER, 13, 1, "Fennmaradó nézeteltérések"); m.fej(ER, 14, 1, ["Nézeteltérés", "Kik között", "Mikor térünk vissza rá?"])
    m.be(ER, 15, 1, "a fenntarthatóság súlya a következő portfóliókörben"); m.be(ER, 15, 2, "pénzügyi vezető – fenntarthatósági felelős"); m.be(ER, 15, 3, "a P7 első negyedéves eredménye után")
    m.fej(ERZ, 1, 1, ["A pénzügyi vezető P7-kockázatbecslése", "P7 értéke (saját súlyokkal)", "Első hely nála"], [32, 24, 14])
    for i, k in enumerate(range(2, 11)):
        r = i + 2; m.k(ERZ, r, 1, k)
        m.k(ERZ, r, 2, f"={q(B, '$B$4')}*{q(B, '$B$13')}/14+{q(B, '$C$4')}*{q(B, '$C$13')}/8+{q(B, '$D$4')}*(1-A{r}/10)", "0.000")
        m.k(ERZ, r, 3, f'=IF(B{r}>MAX({q(SZ, "$B$2:$C$2")}),"P7","nem P7")')
    m.feltevés("Additív értékmodell 0–1 skálákon; a kockázat (0–10) kisebb értéke a jobb. Az adatok szintetikusak (CASE03).")
    m.feltevés("Az információs eltérést (eltérő becslés) adattal és közös becsléssel, az érdekbeli eltérést (eltérő súly) tárgyalással vagy robusztusságvizsgálattal kezeljük.")
    m.forras("De Dreu, C. K. W., Weingart, L. R. (2003): Task versus relationship conflict, team performance, and team member satisfaction. Journal of Applied Psychology 88(4), 741–749.")
    m.ellenoriz("Pénzügyi vezető: P2 (saját)", f"={q(SZ, 'B2')}", 0.700); m.ellenoriz("Fenntarthatósági felelős: P7", f"={q(SZ, 'D3')}", 0.802, 2e-3); m.ellenoriz("Pénzügyi vezető: P7 (közös)", f"={q(SZ, 'H2')}", 0.720, 2e-3)
    m.ellenoriz("Átlagos súlyok: P7 (közös)", f"={q(SZ, 'H6')}", 0.751, 2e-3); m.ellenoriz("Első hely a közös becsléssel", f"={q(SZ, 'I6')}", "P7")
    return m
M["E25"] = e25
# ------------------------------------------------------------------ E27
def e27():
    m = Munkafuzet("E27", "A CASE02 integrált elemzése", 27, "A CASE02 teljes elemzése egy munkafüzetben: előszűrés, additív modell, költségsúly-küszöb, forgatókönyvek és megbánás, valamint a feltételes ajánlás szövege.",
                   ["A Bemenet lapon módosíthatod az adatokat, a súlyokat és a minimum-hatótávot.", "A Számítás lap az értékmodellt és a forgatókönyv-elemzést számolja.", "Az Eredmény lap a feltételes ajánlás vázlatát állítja össze a számításokból."])
    case02_bemenet(m)
    ertek_szamitas(m, SZ)
    m.k(SZ, 7, 1, "megfelel (hatótáv)")
    for i in range(4): m.k(SZ, 7, 2 + i, f"=IF({q(B, f'D{4+i}')}>={q(B, '$B$16')},1,0)")
    m.k(SZ, 8, 1, "E megfelel?"); m.k(SZ, 8, 2, f"=IF({q(B, 'D8')}>={q(B, '$B$16')},1,0)")
    sw = "SUM('Bemenet'!$C$13:$G$13)"
    d0 = f"(SUMPRODUCT($C$2:$G$2,{q(B, '$C$13:$G$13')})-SUMPRODUCT($C$5:$G$5,{q(B, '$C$13:$G$13')}))/{sw}"; d1 = "($B$2-$B$5)"
    m.k(SZ, 10, 1, "költségsúly-küszöb (A = D)"); m.k(SZ, 10, 2, f"={d0}/({d0}-{d1})", "0.0000")
    F = [("bázis", "=H2", "=H3", "=H4", "=H5"), ("energiaár-ugrás", 67.71, 62.25, 52.05, 63.13), ("infrastruktúra-kiesés", 71.75, 68.38, 54.25, 65.31), ("pénzügyi szigor", 66.5, 67.38, 60.0, 68.12), ("nagy futás", 65.61, 64.39, 58.41, 69.89)]
    m.fej(SZ, 12, 1, ["Forgatókönyv", "A", "B", "C", "D", "nyertes"], None)
    for i, row in enumerate(F):
        r = 13 + i; m.k(SZ, r, 1, row[0])
        for j in range(4): (m.k if isinstance(row[1 + j], str) else m.be)(SZ, r, 2 + j, row[1 + j], "0.00")
        m.k(SZ, r, 6, f'=INDEX({{"A","B","C","D"}},MATCH(MAX(B{r}:E{r}),B{r}:E{r},0))')
    m.k(SZ, 18, 1, "legnagyobb megbánás")
    for j in range(4): c = CL(2 + j); m.k(SZ, 18, 2 + j, "=MAX(" + ",".join(f"MAX($B${13+i}:$E${13+i})-{c}{13+i}" for i in range(5)) + ")", "0.00")
    m.k(SZ, 19, 1, "minimax megbánás"); m.k(SZ, 19, 2, '=INDEX({"A","B","C","D"},MATCH(MIN(B18:E18),B18:E18,0))')
    m.k(SZ, 20, 1, "D által nyert forgatókönyvek"); m.k(SZ, 20, 2, '=COUNTIF(F13:F17,"D")')
    m.cim(ER, 1, 1, "Feltételes ajánlás – vázlat"); m.lap(ER).column_dimensions["A"].width = 24; m.lap(ER).column_dimensions["B"].width = 100
    m.k(ER, 3, 1, "Első hely (bázis)"); m.k(ER, 3, 2, f'=INDEX({{"A","B","C","D"}},MATCH(MAX({q(SZ, "H2:H5")}),{q(SZ, "H2:H5")},0))')
    m.k(ER, 4, 1, "Ajánlás"); m.k(ER, 4, 2, f'="Ajánlott: "&B3&". A bázissúlyokkal az értéke "&TEXT(MAX({q(SZ, "H2:H5")}),"0.00")&" pont; D az öt forgatókönyvből "&{q(SZ, "B20")}&" esetben nyer."')
    m.k(ER, 5, 1, "Feltétel"); m.k(ER, 5, 2, f'="Az ajánlás akkor érvényes, ha a költség súlya "&TEXT({q(SZ, "B10")},"0.00")&" alatt marad (jelenleg "&TEXT({q(B, "B13")},"0.00")&")."')
    m.k(ER, 6, 1, "Robusztus szabály"); m.k(ER, 6, 2, f'="A minimax megbánás szerint: "&{q(SZ, "B19")}&" – a legrosszabb forgatókönyvekre érzékenyebb döntéshozónak ez a második jelölt."')
    m.k(ER, 7, 1, "Kizárt jelölt"); m.k(ER, 7, 2, f'=IF({q(SZ, "B8")}=0,"E nem teljesíti a kötelező hatótávot (" & {q(B, "D8")} & " km).","E is versenyben van.")')
    m.k(ER, 8, 1, "Újranyitás"); m.k(ER, 8, 2, "Ha a költségsúly a küszöb fölé emelkedik, tartós energiaár-ugrás következik be, vagy a töltőpont kiesése negyedévente meghaladja a 3 napot: az additív modellt és a forgatókönyv-elemzést újra kell futtatni.")
    m.fej(ERZ, 1, 1, ["Költségsúly", "Első hely"], [12, 12])
    for k in range(10):
        r = k + 2; t = round(0.2 + k * 0.05, 2); m.k(ERZ, r, 1, t, "0.00")
        va = f"(A{r}*{q(SZ, '$B$2')}+(1-A{r})/{sw}*SUMPRODUCT({q(SZ, '$C$2:$G$2')},{q(B, '$C$13:$G$13')}))"; vd = f"(A{r}*{q(SZ, '$B$5')}+(1-A{r})/{sw}*SUMPRODUCT({q(SZ, '$C$5:$G$5')},{q(B, '$C$13:$G$13')}))"
        m.k(ERZ, r, 2, f'=IF({va}>{vd},"A","D")')
    m.feltevés("Az additív értékmodell, a küszöbszámítás és a forgatókönyv-értékek a tankönyv 8., 12. és 16. fejezetéből valók; a teljes reprodukció az N27 notebookban.")
    m.forras("Keeney, R. L. (1992): Value-Focused Thinking. Harvard University Press."); m.forras("Belton, V., Stewart, T. J. (2002): Multiple Criteria Decision Analysis. Kluwer.")
    m.ellenoriz("Első hely", f"={q(ER, 'B3')}", "D"); m.ellenoriz("V(D)", f"={q(SZ, 'H5')}", 73.375); m.ellenoriz("Költségsúly-küszöb", f"={q(SZ, 'B10')}", 0.44086, 1e-4)
    m.ellenoriz("Minimax megbánás", f"={q(SZ, 'B19')}", "A"); m.ellenoriz("D által nyert forgatókönyvek", f"={q(SZ, 'B20')}", 3); m.ellenoriz("E kizárva (0)", f"={q(SZ, 'B8')}", 0)
    return m
M["E27"] = e27
