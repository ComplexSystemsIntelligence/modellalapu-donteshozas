"""A 27 gyakorlat közös adatai: fejezetfájl, alkalmazás, munkafüzet, notebook, cím. Több szkript importálja."""
MUHELYEK = [
 (1, "01-modellek", "h01-nezopontok", False, False, "Nézőpont- és feltevéskapcsoló"),
 (2, "02-problema", "h02-helyzetlap", True, False, "Döntési helyzetlap"),
 (3, "03-itelet", "h03-keretezes", False, False, "Keretezés és ítélet"),
 (4, "04-alternativak", "h04-morfologia", False, False, "Morfológiai mátrix"),
 (5, "05-prioritasok", "h05-prioritas", True, False, "Prioritás és heti kapacitás"),
 (6, "06-strategia", "h06-portfolioterkep", True, False, "Portfóliótérkép"),
 (7, "07-kriteriumok", "h07-kriteriumok", True, True, "Kritériumszerkesztő"),
 (8, "08-ertekfuggvenyek", "h08-ertekelo", True, True, "Súlyozott értékelő"),
 (9, "09-ahp", "h09-ahp", True, True, "AHP-ítéletek"),
 (10, "10-topsis", "h10-topsis", True, True, "TOPSIS-geometria"),
 (11, "11-outranking", "h11-outranking", True, True, "Páros fölény"),
 (12, "12-csoport-robusztussag", "h12-stabilitas", True, True, "Érintettek és stabilitás"),
 (13, "13-portfolio", "h13-portfolio", True, True, "Portfólióválasztó"),
 (14, "14-dontesi-fak", "h14-dontesi-fa", True, True, "Döntési fa visszagöngyölítése"),
 (14, "14-dontesi-fak", "h14-informacio", True, True, "Az információ értéke"),
 (15, "15-monte-carlo", "h15-szimulacio", True, True, "Szimulációs eloszlás"),
 (16, "16-mely-bizonytalansag", "h16-stresszteszt", True, True, "Stresszteszt és megbánás"),
 (17, "17-adatok-oksag", "h17-elorejelzes", False, True, "Előrejelzés-ellenőrző"),
 (18, "18-idobeli-kovetkezmenyek", "h18-keszlet", True, True, "Készletek, stabilitás és káosz"),
 (19, "19-allapotvaltasok", "h19-markov", True, True, "Markov-állapotok és sorok"),
 (20, "20-diffuzio", "h20-terjedes", False, True, "Terjedés és megerősítés"),
 (21, "21-halozatok", "h21-halozat", False, True, "Hálózati és ágensműhely"),
 (22, "22-strategiai-kolcsonhatas", "h22-strategia", True, True, "Stratégiai reakció"),
 (23, "23-egyuttmukodes", "h23-kozos-eroforras", True, True, "Közös erőforrás és ösztönző"),
 (24, "24-tanulas", "h24-tanulas", True, True, "Közös előrejelzés és tanulás"),
 (25, "25-csapat", "h25-csapat", True, False, "Csapatmunka és reflexió"),
 (26, "26-mi-tamogatas", "h26-mi-ellenorzes", False, True, "MI-válaszok ellenőrzése"),
 (27, "27-integralt-muhely", "h27-feljegyzes", True, True, "Integrált döntési feljegyzés"),
]
REPO = "ComplexSystemsIntelligence/modellalapu-donteshozas"
WEB = "https://complexsystemsintelligence.github.io/modellalapu-donteshozas"
def munkafuzet(n): return f"E{n:02d}.xlsx"
def notebook(n): return f"N{n:02d}.ipynb"
def colab(n): return f"https://colab.research.google.com/github/{REPO}/blob/main/gyakorlat/notebookok/{notebook(n)}"
