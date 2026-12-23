// H01 – Nézőpont- és feltevéskapcsoló (F01 rakétaválság, K00 laptopbeszerzés, D17, D29, D52)
const GEP = {L1: {ar: 290, tomeg: 1.2, uzem: 14, telj: 62, szerviz: 3}, L2: {ar: 220, tomeg: 1.8, uzem: 8, telj: 70, szerviz: 2},
  L3: {ar: 410, tomeg: 1.4, uzem: 18, telj: 88, szerviz: 3}, L4: {ar: 340, tomeg: 2.3, uzem: 6, telj: 95, szerviz: 2}, L5: {ar: 260, tomeg: 1.5, uzem: 11, telj: 74, szerviz: 3}};
inditas({kulcs: 'h01', cim: 'Nézőpontok és feltevések', leiras: 'Ugyanaz a helyzet több modell szemével: a kubai rakétaválság három modellje, egy beszerzési döntés három nézőpontja, feltevések, tudástérkép és nézetváltás (1. fejezet).',
  nezetek: {
    F01: {cim: 'Egy válság, három modell', alap: {q: 'zarlat', m: 'racio'},
      tipp: {kerdes: 'Melyik modell magyarázza a legjobban, miért nem álcázták a szovjetek a kubai rakétabázisokat?', opciok: ['racionális szereplő', 'szervezeti rutinok', 'belső alku'], valasz: () => 'A szervezeti rutinok modellje: az építőalakulatok a hazai szabványos eljárásaik szerint dolgoztak, és otthon soha nem kellett álcázniuk. A racionális modell ezt nem tudja megmagyarázni, hiszen a titkosság érdekében álcázni kellett volna.'},
      fn(t, S, ment) {
        const K = {
          zarlat: ['Miért a tengeri zárlatot választotta az amerikai vezetés a légicsapás helyett?', {
            racio: ['A zárlat erős, látható jelzés volt, de időt és kiutat hagyott Hruscsovnak. A légicsapás szovjet áldozatokkal járt volna, ellencsapást provokálhatott (például Berlinben), és nem lehetett biztos, hogy minden rakétát elpusztít.', 'hogy a „biztos siker” hiányáról szóló becslés egy szervezet meglévő terveiből jött, és hogy a vita során a résztvevők nem egyformán látták a helyzetet.'],
            rutin: ['A légierő a meglévő haditervei alapján csak nagyobb, sok célpontos csapást tudott ajánlani, és nem garantálta, hogy minden rakéta megsemmisül; a haditengerészetnek viszont kész eljárásai voltak egy zárlatra. A választékot a szervezetek repertoárja szabta meg.', 'hogy a vezetők felülírhatják a rutinokat, és hogy a végső választásban erkölcsi és politikai szempontok is döntöttek.'],
            alku: ['A tanácsadók a saját helyükről érveltek: a katonai vezetők a csapás, többen a zárlat mellett. Robert Kennedy erkölcsi érve egy meglepetésszerű támadás ellen és az elnök politikai helyzete együtt formálta a kompromisszumot: erős, de visszafogott lépés.', 'hogy a kompromisszum a helyzet szempontjából is jó választás lehetett, nem csak az erőviszonyok terméke.']}],
          alcazas: ['Miért nem álcázták a szovjetek a rakétabázisokat, amíg az amerikaiak fel nem fedezték őket?', {
            racio: ['Ezt a modell nehezen magyarázza: ha a titkosság volt a cél, álcázni kellett volna. A racionális szereplő modellje itt eléri a határát.', 'a végrehajtó szervezetek bevett eljárásait, amelyek a felső szándéktól függetlenül alakítják a részleteket.'],
            rutin: ['Az építőalakulatok a hazai szabványos eljárásaik szerint dolgoztak, és otthon soha nem kellett álcázniuk. A légvédelmi rakéták jellegzetes elrendezése is árulkodó volt, ezért ismerhették fel a bázisokat a felderítő képeken.', 'hogy a moszkvai vezetés miért nem írta elő külön az álcázást.'],
            alku: ['A döntés felső szintjén senki sem foglalkozott a kivitelezés részleteivel; a felelősség szétaprózódott a szervezetek között.', 'magukat a bevett eljárásokat, amelyek a részleteket ténylegesen meghatározták.']}],
          meghatralas: ['Miért hátrált meg végül Hruscsov?', {
            racio: ['A zárlat és a megszállás fenyegetése mellett a meghátrálás volt a kisebb rossz. Cserébe nyilvános ígéretet kapott Kuba meg nem támadására, és titokban a törökországi amerikai rakéták kivonására.', 'hogy a helyzet a vezetők szándékától függetlenül is elszabadulhatott: a katonai egységek saját eljárásai szerint cselekedtek.'],
            rutin: ['A katonai rutinok mindkét oldalon az irányítás elvesztésével fenyegettek: október 27-én a légvédelem lelőtt egy amerikai felderítőgépet. Ez sürgette a gyors megoldást, mielőtt a szervezetek eszkalálják a helyzetet.', 'hogy a megegyezés tartalmát a vezetők közötti alku formálta.'],
            alku: ['Hruscsovnak úgy kellett kilépnie, hogy otthon ne tűnjön vereségnek: ezt szolgálta a Kuba meg nem támadására tett ígéret. A törökországi rakéták kivonása pedig azért maradt titokban, mert az amerikai belpolitikában gyengeségnek tűnt volna.', 'hogy a megegyezés mindkét vezető számára a háború elkerülésének legjobb módja is volt.']}]};
        const N = {racio: 'Egységes, racionális szereplő', rutin: 'Szervezeti rutinok', alku: 'Belső alku és erőviszonyok'};
        const vez = el('div'), ki = el('div'); t.append(vez, ki);
        valaszto(vez, 'Kérdés', Object.keys(K).map(k => [k, K[k][0]]), S.q, v => { S.q = v; ment(); rajz(); });
        valaszto(vez, 'Modell', Object.keys(N).map(k => [k, N[k]]), S.m, v => { S.m = v; ment(); rajz(); });
        function rajz() { const [kerdes, V] = K[S.q]; const [magy, elhagy] = V[S.m];
          ki.innerHTML = `<p><b>${kerdes}</b></p><p><b>${N[S.m]}:</b> ${magy}</p><p class="megj"><b>Amit ez a modell figyelmen kívül hagy:</b> ${elhagy}</p>` +
            tablaHTML(['Modell', 'Mire kérdez rá?'], [['Egységes, racionális szereplő', 'Mi a legjobb lépés a célok és a lehetőségek ismeretében?'], ['Szervezeti rutinok', 'Mit tudnak és mit szoktak csinálni a szervezetek?'], ['Belső alku', 'Ki mit akar, és hogyan alakul a végeredmény a vitában?']], {kiemel: r => ['racio', 'rutin', 'alku'][r] === S.m}) +
            '<p class="megj">Forrás: Allison és Zelikow (1999), Essence of Decision; a modellek összefoglalása a tankönyv 1. fejezetében.</p>'; }
        rajz(); }},
    K00: {cim: 'Három nézőpont', alap: {nez: 'negy', pcs: 0.5, gar: 30},
      tipp: {kerdes: 'Melyik laptopot javasolnád a csapatnak a következő négy évre?', opciok: ['L1', 'L2', 'L3', 'L4', 'L5'], valasz: () => 'A legolcsóbb vételár szerint L2 (220), az egész napos hordozhatóság szerint L3 (18 óra, 1,4 kg), a négyéves költség szerint L5 (290 ezer Ft). A választás a kérdéstől függ.'},
      fn(t, S, ment) {
        const vez = el('div'), ki = el('div'); t.append(vez, ki);
        valaszto(vez, 'Nézőpont', [['ar', '1. legkisebb vételár'], ['hord', '2. egész napos hordozható használat'], ['negy', '3. négyéves várható költség']], S.nez, v => { S.nez = v; ment(); rajz(); });
        csuszka(vez, 'Idő előtti csere esélye 70 pont alatti teljesítménynél', 0, 1, 0.05, S.pcs, v => { S.pcs = v; ment(); rajz(); }, v => szazalek(v, 0));
        csuszka(vez, 'Kiterjesztett garancia évi díja (ezer Ft)', 0, 80, 5, S.gar, v => { S.gar = v; ment(); rajz(); });
        function negy(g) { return g.ar + (g.uzem < 10 ? 40 : 0) + S.gar * Math.max(0, 4 - g.szerviz) + (g.telj < 70 ? S.pcs * 250 : 0); }
        function rajz() { const n = Object.keys(GEP); let sor, ert, elhagy;
          if (S.nez === 'ar') { ert = n.map(k => GEP[k].ar); sor = n.slice().sort((a, b) => GEP[a].ar - GEP[b].ar); elhagy = 'az üzemidőt, a tömeget, a garanciát és a jövőbeli költségeket'; }
          else if (S.nez === 'hord') { const ok = n.filter(k => GEP[k].uzem >= 10 && GEP[k].tomeg <= 1.5); sor = ok.sort((a, b) => GEP[b].uzem - GEP[a].uzem).concat(n.filter(k => !ok.includes(k))); ert = n.map(k => GEP[k].uzem >= 10 && GEP[k].tomeg <= 1.5 ? 'megfelel' : 'nem felel meg'); elhagy = 'az árat és a négyéves költséget'; }
          else { ert = n.map(k => negy(GEP[k])); sor = n.slice().sort((a, b) => negy(GEP[a]) - negy(GEP[b])); elhagy = 'a hordozhatóság kényelmét és a teljesítmény élményét (csak költségként számol)'; }
          ki.innerHTML = tablaHTML(['Gép', 'Ár', 'Tömeg [kg]', 'Üzemidő [óra]', 'Teljesítmény', 'Szerviz [év]', S.nez === 'negy' ? 'Négyéves költség' : S.nez === 'hord' ? 'Egész napos?' : 'Vételár'],
            n.map((k, i) => [k, GEP[k].ar, f2(GEP[k].tomeg, 1), GEP[k].uzem, GEP[k].telj, GEP[k].szerviz, typeof ert[i] === 'number' ? fmt(ert[i]) : ert[i]]), {szam: [1, 2, 3, 4, 5, 6], kiemel: r => n[r] === sor[0]}) +
            `<p><b>Javaslat ebben a nézőpontban:</b> ${sor[0]} · sorrend: ${sor.join(' > ')}</p><p class="megj">Ez a modell elhagyja ${elhagy}.</p>`; }
        rajz(); }},
    D17: {cim: 'Feltevések próbája', alap: {f: [true, true, true]},
      tipp: {kerdes: 'Ha a „vásárlói kör nem változik” feltevés elesik, érvényes marad-e a tavalyi előrejelzés?', opciok: ['igen', 'részben', 'nem'], valasz: () => 'Nem: a táblázat a tavalyi vásárlókörre kalibrált arányokkal számol, ezért a szerkezet megváltozásakor az előrejelzés torzít, akkor is, ha a többi feltevés áll.'},
      fn(t, S, ment) {
        const F = ['A vásárlói kör összetétele nem változik', 'Az árak évi 5%-kal nőnek', 'A versenytársak kínálata nem változik'];
        const K = [['Az előrejelzés a tavalyi bázis 1,05-szöröse', [0, 1, 2]], ['A szezonális minta (decemberi csúcs) megmarad', [0]], ['Az árbevétel nő a mennyiség csökkenése nélkül', [1, 2]], ['A költségvetés kerete elegendő', [0, 1, 2]]];
        const vez = el('div'), ki = el('div'); t.append(vez, ki);
        F.forEach((f, i) => jelolo(vez, f, S.f[i], v => { S.f[i] = v; ment(); rajz(); }));
        function rajz() { ki.innerHTML = tablaHTML(['Következtetés', 'Feltevések', 'Állapot'], K.map(([k, fs]) => { const ok = fs.every(i => S.f[i]);
          return [k, fs.map(i => i + 1).join(', '), ok ? '<span class="ok">érvényes</span>' : '<span class="hiba">elesik – újra kell vizsgálni</span>']; }));
          ki.append(el('p', {class: 'megj'}, 'Minden feltevéshez érdemes jelzőszámot rendelni (például a vásárlói kör összetételének negyedéves mérése), amely időben jelzi, ha a feltevés már nem érvényes.')); }
        rajz(); }},
    D29: {cim: 'Saját tudástérkép', alap: {p: {'várható érték': [80, 20], 'súlyozott összeg': [85, 25], 'érzékenységvizsgálat': [75, 60], 'Bayes-frissítés': [65, 70], 'Monte Carlo-szimuláció': [55, 75], 'AHP': [40, 50], 'Markov-lánc': [35, 80], 'játékelmélet': [30, 70]}},
      fn(t, S, ment) {
        const k = el('div', {class: 'ket'}); t.append(k); const bal = el('div'), jobb = el('div', {class: 'diagram'}); k.append(bal, jobb); const jav = el('div'); t.append(jav);
        Object.keys(S.p).forEach(m => { bal.append(el('b', {}, m)); csuszka(bal, 'hasznosság', 0, 100, 5, S.p[m][0], v => { S.p[m][0] = v; ment(); rajz(); }); csuszka(bal, 'nehézség', 0, 100, 5, S.p[m][1], v => { S.p[m][1] = v; ment(); rajz(); }); });
        function mezo(h, n) { return h >= 50 ? (n < 50 ? 'gyors haszon' : 'tudatos befektetés') : (n < 50 ? 'elég felismerni' : 'csak ha a feladat megkívánja'); }
        function rajz() { pontdiagram(jobb, {xmin: 0, xmax: 100, ymin: 0, ymax: 100, xcimke: 'elsajátítás nehézsége', ycimke: 'hasznosság a munkámban', szel: 520, mag: 420,
            zonak: [{x1: 0, y1: 50, x2: 50, y2: 100, szin: '#DDEFE4', felirat: 'gyors haszon'}, {x1: 50, y1: 50, x2: 100, y2: 100, szin: '#E6EEF6', felirat: 'tudatos befektetés'}, {x1: 0, y1: 0, x2: 50, y2: 50, szin: '#F1F2F4', felirat: 'elég felismerni'}, {x1: 50, y1: 0, x2: 100, y2: 50, szin: '#D9F3F5', felirat: 'ha a feladat megkívánja'}],
            pontok: Object.entries(S.p).map(([m, [h, n]], i) => ({x: n, y: h, nev: m, szin: SZINEK[i % 8]}))});
          const gy = Object.entries(S.p).filter(([m, [h, n]]) => mezo(h, n) === 'gyors haszon').map(x => x[0]);
          jav.innerHTML = `<p><b>Javasolt következő lépés:</b> ${gy.length ? 'kezdd a gyors haszon mezővel: ' + gy.join(', ') + '.' : 'nincs gyors haszon mezőbe sorolt módszer; válassz egyet a tudatos befektetések közül, és tervezz rá időt.'}</p>`; }
        rajz(); }},
    D52: {cim: 'Nézetváltás', alap: {n: 'tabla'},
      fn(t, S, ment) {
        const vez = el('div'), ki = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, m);
        valaszto(vez, 'Nézet', [['tabla', 'táblázat: okok és súlyuk'], ['halo', 'hálózat: ki kitől függ'], ['ido', 'idősor: késések hétről hétre']], S.n, v => { S.n = v; ment(); rajz(); });
        function rajz() {
          if (S.n === 'tabla') { ki.innerHTML = tablaHTML(['Késési ok', 'Esetek száma (12 hét)', 'Átlagos késés [nap]'], [['beszállítói alkatrész', 14, '2,1'], ['jóváhagyás', 9, '3,4'], ['kapacitáshiány', 6, '1,2'], ['adathiba', 4, '0,8']], {szam: [1, 2]});
            m.innerHTML = '<p><b>Mit mutat:</b> az okok összevethető gyakoriságát és súlyát. <b>Mit hagy el:</b> az okok közötti függést és az időbeli alakulást.</p>'; }
          else if (S.n === 'halo') { grafrajz(ki, [{x: .1, y: .5, nev: 'Besz'}, {x: .4, y: .2, nev: 'Raktár'}, {x: .4, y: .8, nev: 'Jóv.'}, {x: .7, y: .5, nev: 'Gyárt'}, {x: .95, y: .5, nev: 'Ügyf', szin: '#00B0B9'}],
              [[0, 1], [1, 3], [2, 3], [3, 4], [2, 1]]);
            m.innerHTML = '<p><b>Mit mutat:</b> hogy a jóváhagyás két ponton is akadályozhat (raktár és gyártás), ezért szűk keresztmetszet. <b>Mit hagy el:</b> a késések nagyságát és időbeli trendjét.</p>'; }
          else { const p = [3, 4, 3, 5, 4, 6, 5, 7, 6, 8, 7, 9].map((v, i) => [i + 1, v]); vonaldiagram(ki, {sorok: [{nev: 'késő megrendelések', pontok: p}], xcimke: 'hét', ycimke: 'késések száma', ymin: 0});
            m.innerHTML = '<p><b>Mit mutat:</b> a romló trendet és a kéthetes hullámzást. <b>Mit hagy el:</b> a mögöttes okokat és mechanizmust.</p>'; } }
        rajz(); }},
  }});
