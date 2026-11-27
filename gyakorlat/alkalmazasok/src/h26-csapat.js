// H26 – Csapatmunka és reflexió (F26): tizennégy csapat- és érintetti modell
function lista(t, S, kulcs, fej, tipusok, frissit) { const tab = el('div'); t.append(tab);
  function epit() { tab.innerHTML = ''; const tb = el('table'); tb.innerHTML = '<tr>' + fej.map(f => `<th>${f}</th>`).join('') + '</tr>';
    S[kulcs].forEach((r, i) => { const tr = el('tr'); r.forEach((c, k) => { let inp; const tp = tipusok[k]; if (Array.isArray(tp)) { inp = el('select'); tp.forEach(o => inp.append(el('option', {value: o}, o))); } else inp = el('input', {type: tp});
      inp.value = c; inp.oninput = inp.onchange = () => { S[kulcs][i][k] = tp === 'number' ? szam(inp.value) : inp.value; frissit(); }; tr.append(el('td', {}, inp)); }); tb.append(tr); });
    tab.append(tb); const u = el('button', {}, 'Új sor'); u.onclick = () => { S[kulcs].push(tipusok.map(tp => Array.isArray(tp) ? tp[0] : tp === 'number' ? 0 : '')); frissit(); epit(); }; tab.append(u); }
  epit(); }
inditas({kulcs: 'h26', cim: 'Csapatmunka és reflexió', leiras: 'Szükségletek, társadalmi helyzet, konfliktus, csapatszerepek, kompetenciák, vezetés, visszajelzés és csapatfejlődés (26. fejezet).',
  nezetek: {
    F26: {cim: 'A CASE03 csoport döntése', alap: {w: [[0.5, 0.1, 0.4], [0.2, 0.6, 0.2], [0.4, 0.2, 0.4]], k: [[3, 2, 8], [3, 2, 4], [3, 2, 4]]},
      fn(t, S, ment) { const T = ['pénzügyi vezető', 'fenntarthatósági felelős', 'kutatási vezető'], P = ['P2', 'P6', 'P7'], ER = [10, 7, 11], FE = [5, 6, 7];
        t.append(el('p', {}, 'Melyik projekt induljon elsőként? Mindenki külön adja meg a súlyait (eredmény, fenntarthatóság, kockázat) és a kockázatbecslését (0–10, kisebb a jobb).'));
        const tab = el('div'), ki = el('div'); t.append(tab, ki); const tb = el('table'); tb.innerHTML = '<tr><th>Tag</th><th>w eredmény</th><th>w fennt.</th><th>w kockázat</th><th>kockázat P2</th><th>P6</th><th>P7</th></tr>';
        T.forEach((n, i) => { const tr = el('tr'); tr.append(el('td', {}, n)); [0, 1, 2].forEach(j => { const inp = el('input', {type: 'number', step: 0.05}); inp.value = S.w[i][j]; inp.oninput = () => { S.w[i][j] = szam(inp.value); ment(); rajz(); }; tr.append(el('td', {}, inp)); });
          [0, 1, 2].forEach(j => { const inp = el('input', {type: 'number', step: 1}); inp.value = S.k[i][j]; inp.oninput = () => { S.k[i][j] = szam(inp.value); ment(); rajz(); }; tr.append(el('td', {}, inp)); }); tb.append(tr); }); tab.append(tb);
        const ert = (w, k) => P.map((_, p) => w[0] * ER[p] / 14 + w[1] * FE[p] / 8 + w[2] * (1 - k[p] / 10));
        function rajz() { const V = T.map((_, i) => ert(S.w[i], S.k[i])), elso = V.map(v => P[v.indexOf(Math.max(...v))]);
          const keltér = [0, 1, 2].filter(p => new Set(S.k.map(r => r[p])).size > 1).map(p => P[p]); const kozk = [0, 1, 2].map(p => { const s = S.k.map(r => r[p]).sort((a, b) => a - b); return s[1]; });
          const wa = [0, 1, 2].map(j => S.w.reduce((s, r) => s + r[j], 0) / 3), Vk = ert(wa, kozk), egyezes = T.map((_, i) => { const v = ert(S.w[i], kozk); return P[v.indexOf(Math.max(...v))]; });
          ki.innerHTML = tablaHTML(['Tag', ...P, 'Első'], T.map((n, i) => [n, ...V[i].map(x => f2(x, 3)), elso[i]]), {szam: [1, 2, 3]}) +
            `<p><b>Információs eltérés</b> (eltérő kockázatbecslés): ${keltér.join(', ') || 'nincs'} → közös becslés (medián): ${kozk.join(', ')}</p>` +
            `<p><b>A közös becsléssel</b> az egyes tagok első helye: ${T.map((n, i) => n + ': ' + egyezes[i]).join(' · ')}; átlagos súlyokkal: <b>${P[Vk.indexOf(Math.max(...Vk))]}</b> (${Vk.map((x, p) => P[p] + ' ' + f2(x, 3)).join('; ')}).</p>` +
            (new Set(egyezes).size === 1 ? '<p class="ok">A súlyok eltérése a közös becslés után nem változtat a sorrenden: nem kell róluk vitatkozni.</p>' : '<p class="hiba">Maradó érdek- és értékeltérés: a súlyokról tárgyalni kell, vagy a robusztusságot kell vizsgálni.</p>'); }
        rajz(); }},
    D44: {cim: 'Csapatfázisok', alap: {v: [1, 1, 0, 0, 0, 0, 0], akt: 4},
      fn(t, S, ment) { const F = [['tájékozódás', 'Miért vagyok itt?'], ['bizalomépítés', 'Kik vagytok?'], ['a cél tisztázása', 'Mit csinálunk?'], ['elköteleződés', 'Hogyan csináljuk?'], ['megvalósítás', 'Ki mit, mikor, hol?'], ['kiemelkedő teljesítmény', 'Hű, ez megy!'], ['megújulás', 'Miért folytatjuk?']];
        const vez = el('div'), ki = el('div'); t.append(vez, ki); valaszto(vez, 'A csapat jelenlegi fázisa', F.map((f, i) => [i, (i + 1) + '. ' + f[0]]), S.akt, v => { S.akt = +v; ment(); rajz(); });
        F.forEach((f, i) => jelolo(vez, `${i + 1}. ${f[0]}: „${f[1]}” – megválaszolva`, S.v[i], v => { S.v[i] = v ? 1 : 0; ment(); rajz(); }));
        function rajz() { const hiany = F.filter((f, i) => i < S.akt && !S.v[i]);
          ki.innerHTML = hiany.length ? `<p class="hiba">Megválaszolatlan korábbi kérdés: ${hiany.map(f => `„${f[1]}” (${f[0]})`).join('; ')}. A csapat valószínűleg ide tér vissza – ez a következő lépés.</p>` : `<p class="ok">Minden korábbi fázis kérdése megválaszolt; a ${F[S.akt][0]} fázis kérdésére lehet koncentrálni: „${F[S.akt][1]}”</p>`; }
        rajz(); }},
    D11: {cim: 'Konfliktuskezelési utak', alap: {ut: 'problemamegoldas', fontos: 'nagy', ido: 'kicsi'},
      fn(t, S, ment) { const U = {versenges: ['gyors döntés', 'a kapcsolat romlik, a vesztes fél kevésbé elkötelezett'], alkalmazkodas: ['a kapcsolat megmarad', 'a saját szempont elvész; ismétlődve elégedetlenség'], elkerules: ['nyugalom', 'a probléma visszatér, gyakran nagyobb'], kompromisszum: ['gyors, mindkét fél enged', 'egyik fél sem kapja meg, ami fontos; középszerű megoldás'], problemamegoldas: ['időigényes', 'tartós, mindkét félnek jobb megoldás lehet'], delegalas: ['gyors, világos felelősség', 'a felek elfogadása a döntéshozó legitimitásán múlik']};
        const vez = el('div', {class: 'racs'}), ki = el('div'); t.append(vez, ki); t.prepend(el('p', {}, 'Két kolléga vitatkozik arról, melyik projekt induljon elsőként.'));
        valaszto(vez, 'A választott út', [['versenges', 'versengés'], ['alkalmazkodas', 'alkalmazkodás'], ['elkerules', 'elkerülés'], ['kompromisszum', 'kompromisszum'], ['problemamegoldas', 'problémamegoldás'], ['delegalas', 'delegálás']], S.ut, v => { S.ut = v; ment(); rajz(); });
        valaszto(vez, 'A kapcsolat fontossága', ['kicsi', 'nagy'], S.fontos, v => { S.fontos = v; ment(); rajz(); }); valaszto(vez, 'Rendelkezésre álló idő', ['kicsi', 'nagy'], S.ido, v => { S.ido = v; ment(); rajz(); });
        function rajz() { const [r, h] = U[S.ut]; const jav = S.ido === 'kicsi' ? (S.fontos === 'nagy' ? 'kompromisszum vagy delegálás most, problémamegoldás később' : 'versengés vagy delegálás') : (S.fontos === 'nagy' ? 'problémamegoldás' : 'kompromisszum');
          ki.innerHTML = tablaHTML(['', 'Következmény'], [['rövid távon', r], ['hosszabb távon', h]]) + `<p>Ebben a helyzetben (kapcsolat: ${S.fontos}, idő: ${S.ido}) jellemzően jól működik: <b>${jav}</b>.</p><p class="megj">Válaszd el a tartalmi vitát (adat, cél, módszer) a személyes feszültségtől.</p>`; }
        rajz(); }},
    D48a: {cim: 'Csapatszerepek', alap: {t: [['Anna', 'ötletgazda'], ['Béla', 'megvalósító'], ['Csilla', 'koordinátor'], ['Dénes', 'ötletgazda']]},
      fn(t, S, ment) { const R = ['ötletgazda', 'erőforrás-feltáró', 'koordinátor', 'serkentő', 'helyzetértékelő', 'csapatjátékos', 'megvalósító', 'befejező', 'szakértő'];
        const ki = el('div'); lista(t, S, 't', ['Tag', 'Elsődleges szerep'], ['text', R], () => { ment(); rajz(); }); t.append(ki);
        function rajz() { const fed = R.map(r => [r, S.t.filter(x => x[1] === r).map(x => x[0])]);
          ki.innerHTML = tablaHTML(['Szerep (Belbin)', 'Ki tölti be?'], fed.map(([r, n]) => [r, n.join(', ') || '<span class="hiba">senki</span>'])) + `<p>Lefedett szerepek: ${fed.filter(x => x[1].length).length} / 9. Hiányzik: ${fed.filter(x => !x[1].length).map(x => x[0]).join(', ')}.</p><p class="megj">A szerepek beszélgetésindítók, nem személyiségdiagnózisok; a Belbin-kérdőív érvényessége vitatott.</p>`; }
        rajz(); }},
    D45: {cim: 'Kompetenciatérkép', alap: {kusz: 3, k: [[4, 1, 2, 1, 0, 3], [1, 3, 3, 2, 1, 2], [2, 2, 1, 4, 1, 1], [0, 1, 4, 1, 3, 2]]},
      fn(t, S, ment) { const T = ['Anna', 'Béla', 'Csilla', 'Dénes'], K = ['adatelemzés', 'pályázatírás', 'partnerkapcsolat', 'pénzügy', 'moderálás', 'szakmai mélység'];
        const vez = el('div'), tab = el('div'), ki = el('div'); t.append(vez, tab, ki); csuszka(vez, 'Elvárt szint (küszöb)', 1, 4, 1, S.kusz, v => { S.kusz = v; ment(); rajz(); });
        const tb = el('table'); tb.innerHTML = '<tr><th></th>' + K.map(k => `<th>${k}</th>`).join('') + '</tr>'; T.forEach((n, i) => { const tr = el('tr'); tr.append(el('td', {}, n)); K.forEach((_, j) => { const inp = el('input', {type: 'number', min: 0, max: 4}); inp.value = S.k[i][j]; inp.oninput = () => { S.k[i][j] = szam(inp.value); ment(); rajz(); }; tr.append(el('td', {}, inp)); }); tb.append(tr); }); tab.append(tb);
        function rajz() { const fed = K.map((_, j) => T.filter((_, i) => S.k[i][j] >= S.kusz).length);
          ki.innerHTML = tablaHTML(['Készség', 'Legjobb szint', `Tagok ≥ ${S.kusz}`, 'Állapot'], K.map((k, j) => [k, Math.max(...S.k.map(r => r[j])), fed[j], fed[j] === 0 ? '<span class="hiba">lefedetlen</span>' : fed[j] === 1 ? '<span class="hiba">egy emberen múlik</span>' : '<span class="ok">van tartalék</span>']), {szam: [1, 2]}); }
        rajz(); }},
    D47: {cim: 'Helyzetfüggő vezetés', alap: {kesz: 2, elk: 3},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div'); t.append(vez, ki); t.prepend(el('p', {}, 'Egy tapasztalt kolléga új feladatot kap. Értékeld a feladatspecifikus felkészültségét.'));
        csuszka(vez, 'Készség ebben a feladatban (1–5)', 1, 5, 1, S.kesz, v => { S.kesz = v; ment(); rajz(); }); csuszka(vez, 'Elkötelezettség, magabiztosság (1–5)', 1, 5, 1, S.elk, v => { S.elk = v; ment(); rajz(); });
        function rajz() { const R = S.kesz <= 2 ? (S.elk >= 3 ? 1 : 2) : (S.elk >= 4 ? 4 : 3); const st = {1: ['S1 irányítás', 'Pontosan mi a feladat, milyen lépésekben, mikorra?'], 2: ['S2 meggyőzés', 'Mi a nehéz benne? Mit magyarázzak el, és miért fontos?'], 3: ['S3 részvétel', 'Te hogyan csinálnád? Miben segítsek?'], 4: ['S4 delegálás', 'Mikor és miről számolsz be?']}[R];
          ki.innerHTML = `<p>Felkészültségi szint: <b>R${R}</b> → a modell javaslata: <b>${st[0]}</b></p><p>Kiinduló kérdés: „${st[1]}”</p><p class="megj">A modell előírásait az empirikus vizsgálatok csak részben támasztják alá (Thompson és Vecchio, 2009): kiinduló kérdéssorként használd, ne mechanikus szabályként.</p>`; }
        rajz(); }},
    D14: {cim: 'Johari-ablak', alap: {s: [1, 1, 0, 1, 0, 1], m: [1, 0, 1, 1, 0, 0]},
      fn(t, S, ment) { const T = ['segítőkész', 'félbeszakít másokat', 'pontos', 'jó előadó', 'kerüli a konfliktust', 'türelmetlen']; const tab = el('div'), ki = el('div'); t.append(tab, ki);
        const tb = el('table'); tb.innerHTML = '<tr><th>Tulajdonság</th><th>Én látom</th><th>Mások látják</th></tr>'; T.forEach((x, i) => { const tr = el('tr'); tr.append(el('td', {}, x)); ['s', 'm'].forEach(k => { const c = el('input', {type: 'checkbox'}); c.checked = !!S[k][i]; c.onchange = () => { S[k][i] = c.checked ? 1 : 0; ment(); rajz(); }; tr.append(el('td', {}, c)); }); tb.append(tr); }); tab.append(tb);
        function rajz() { const M = {nyílt: [], vak: [], rejtett: [], ismeretlen: []}; T.forEach((x, i) => M[S.s[i] && S.m[i] ? 'nyílt' : !S.s[i] && S.m[i] ? 'vak' : S.s[i] ? 'rejtett' : 'ismeretlen'].push(x));
          ki.innerHTML = '<div class="racs4">' + Object.entries(M).map(([k, v]) => `<div class="mezo4"><h3>${k} terület</h3>${v.join('<br>') || '–'}</div>`).join('') + '</div>' + (M.vak.length ? `<p><b>Tisztázandó eltérés:</b> ${M.vak.join(', ')} – kérj konkrét példát egy kollégától.</p>` : ''); }
        rajz(); }},
    D18: {cim: 'Saját és kívánt profil', alap: {most: [7, 3, 6, 4], kivant: [6, 6, 6, 7]},
      fn(t, S, ment) { const P = [['elméleti', 'gyakorlati'], ['egyéni', 'közösségi'], ['tervező', 'rögtönző'], ['óvatos', 'kockázatvállaló']]; const vez = el('div', {class: 'racs'}), ki = el('div'); t.append(vez, ki);
        P.forEach((p, i) => { const d = el('div'); vez.append(d); csuszka(d, `${p[0]} ↔ ${p[1]}: most`, 0, 10, 1, S.most[i], v => { S.most[i] = v; ment(); rajz(); }); csuszka(d, 'kívánt', 0, 10, 1, S.kivant[i], v => { S.kivant[i] = v; ment(); rajz(); }); });
        function rajz() { const d = P.map((p, i) => [p[0] + ' ↔ ' + p[1], S.most[i], S.kivant[i], S.kivant[i] - S.most[i]]); const max = d.reduce((m, x) => Math.abs(x[3]) > Math.abs(m[3]) ? x : m);
          ki.innerHTML = tablaHTML(['Tengely', 'Most', 'Kívánt', 'Eltérés'], d, {szam: [1, 2, 3]}) + `<p>A legnagyobb eltérés: <b>${max[0]}</b> (${max[3] > 0 ? '+' : ''}${max[3]}). Ez lehet a következő fejlődési cél tárgya. <span class="megj">Nem összesített személyiségpont, hanem tengelyenkénti összevetés.</span></p>`; }
        rajz(); }},
    D27: {cim: 'Beszélgetési mintázat', alap: {b: [[40, 30, 5, 3, 2], [30, 25, 10, 5, 0]]},
      fn(t, S, ment) { const T = ['vezető', 'Béla', 'Csilla', 'Dénes', 'Eszter']; const vez = el('div', {class: 'racs'}), ki = el('div'); t.append(vez, ki);
        T.forEach((n, i) => csuszka(vez, n + ': megszólalások (perc / óra)', 0, 40, 1, S.b[0][i], v => { S.b[0][i] = v; ment(); rajz(); }));
        function rajz() { const o = S.b[0].reduce((a, b) => a + b, 0) || 1, ar = S.b[0].map(x => x / o), H = 1 - ar.reduce((s, x) => s + x * x, 0);
          oszlopdiagram(ki, T.map((n, i) => ({nev: n, ertek: 100 * ar[i], felirat: szazalek(ar[i], 0), szin: ar[i] < 0.08 ? '#B83A3A' : '#285780'})), {balmargo: 90});
          ki.insertAdjacentHTML('beforeend', `<p>Részvételi kiegyensúlyozottság (1 − Herfindahl): <b>${f2(H, 2)}</b> (5 egyenlő résztvevőnél 0,80). ${ar.some(x => x < 0.08) ? 'Néhány tag alig szólal meg: elveszhet a diverzitás előnye. Pszichológiai biztonság: van-e következménye egy eltérő véleménynek?' : ''}</p>`); }
        rajz(); }},
    D34: {cim: 'Erősségekre építő kérdezés', alap: {mod: 'ai'},
      fn(t, S, ment) { const vez = el('div'), ki = el('div'); t.append(vez, ki); t.prepend(el('p', {}, 'Ötlet: a heti csapatmegbeszélés helyett kétheti, de előre megosztott írásos összefoglaló.'));
        valaszto(vez, 'A válasz módja', [['kritika', 'azonnali kritika'], ['ai', 'erősségekre építő kérdezés (Appreciative Inquiry)']], S.mod, v => { S.mod = v; ment(); rajz(); });
        function rajz() { ki.innerHTML = S.mod === 'kritika' ? '<ul><li>„Ez nem fog működni, senki nem olvassa el.”</li><li>„A múltkor is próbáltuk.”</li></ul><p>Eredmény: védekezés, az ötlet lekerül a napirendről; egy új lehetőség sem jelent meg.</p>' :
          '<ul><li>Mi tetszik benne? – „Kevesebb idő megy el a megbeszélésekre.”</li><li>Mi tette máskor sikeressé az írásos egyeztetést? – „Ha rövid volt és kérdésekkel zárult.”</li><li>Hogyan lehetne továbbfejleszteni? – „Egyoldalas sablon, és csak a döntést igénylő pontokról beszélünk.”</li></ul><p>Eredmény: három új változat (sablon, döntési pontok, rövid szóbeli rész). A kockázatokat utána is meg kell vizsgálni.</p>'; }
        rajz(); }},
    D31: {cim: 'Szükségletek és prioritások', alap: {a: ['biztonság', 'valahová tartozás', 'megbecsülés', 'önmegvalósítás', 'fiziológiai'], b: ['megbecsülés', 'önmegvalósítás', 'valahová tartozás', 'biztonság', 'fiziológiai']},
      fn(t, S, ment) { const SZ = ['fiziológiai', 'biztonság', 'valahová tartozás', 'megbecsülés', 'önmegvalósítás']; const vez = el('div', {class: 'racs'}), ki = el('div'); t.append(vez, ki);
        [['a', '1. élethelyzet: pályakezdő, albérletben'], ['b', '2. élethelyzet: stabil munkahely, családdal']].forEach(([k, c]) => { const d = el('div'); vez.append(d); d.append(el('b', {}, c)); S[k].forEach((x, i) => valaszto(d, (i + 1) + '. legfontosabb', SZ, x, v => { S[k][i] = v; ment(); rajz(); })); });
        function rajz() { const elt = SZ.filter(s => S.a.indexOf(s) !== S.b.indexOf(s)); const szig = k => S[k].every((x, i) => i === 0 || SZ.indexOf(x) <= SZ.indexOf(S[k][i - 1]));
          ki.innerHTML = `<p>A két élethelyzet ${elt.length} szükséglet helyében tér el.</p><p>${szig('a') && szig('b') ? 'Mindkét sorrend követi a piramist.' : 'Legalább az egyik sorrend eltér a piramis szigorú hierarchiájától – ez gyakori: a kutatások kevés bizonyítékot találtak a rögzített sorrendre (Wahba és Bridwell, 1976).'}</p><p class="megj">A modell kérdéslista: mi áll most egy érintett döntése mögött?</p>`; }
        rajz(); }},
    D33a: {cim: 'Társadalmi miliők', alap: {szemp: 'ertek', x: 5, y: 5},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, m);
        valaszto(vez, 'Szegmentálási szempont', [['ertek', 'értékorientáció és társadalmi helyzet'], ['jovedelem', 'csak jövedelem és életkor']], S.szemp, v => { S.szemp = v; ment(); rajz(); });
        csuszka(vez, 'Szintetikus ügyfél: értékorientáció (hagyományos → újraorientálódó)', 0, 10, 0.5, S.x, v => { S.x = v; ment(); rajz(); }); csuszka(vez, 'társadalmi helyzet', 0, 10, 0.5, S.y, v => { S.y = v; ment(); rajz(); });
        function rajz() { const Z = S.szemp === 'ertek' ? [{x1: 0, y1: 0, x2: 4, y2: 5, szin: '#F1F2F4', felirat: 'hagyományos'}, {x1: 3, y1: 3, x2: 7, y2: 8, szin: '#E6EEF6', felirat: 'polgári közép', atl: .6}, {x1: 6, y1: 5, x2: 10, y2: 10, szin: '#DDEFE4', felirat: 'posztmateriális', atl: .6}, {x1: 6, y1: 0, x2: 10, y2: 5, szin: '#FBE7D9', felirat: 'hedonista'}]
            : [{x1: 0, y1: 0, x2: 10, y2: 3.3, szin: '#F1F2F4', felirat: 'alacsony jövedelem'}, {x1: 0, y1: 3.3, x2: 10, y2: 6.6, szin: '#E6EEF6', felirat: 'közepes'}, {x1: 0, y1: 6.6, x2: 10, y2: 10, szin: '#DDEFE4', felirat: 'magas'}];
          pontdiagram(ki, {xmin: 0, xmax: 10, ymin: 0, ymax: 10, xcimke: S.szemp === 'ertek' ? 'értékorientáció' : '(nem használt dimenzió)', ycimke: 'társadalmi helyzet', mag: 320, zonak: Z, pontok: [{x: S.x, y: S.y, nev: 'ügyfél', szin: '#B83A3A', r: 8}]});
          const be = Z.filter(z => S.x >= Math.min(z.x1, z.x2) && S.x <= Math.max(z.x1, z.x2) && S.y >= Math.min(z.y1, z.y2) && S.y <= Math.max(z.y1, z.y2)).map(z => z.felirat);
          m.innerHTML = `<p>Az ügyfél csoportja: <b>${be.join(' és ') || '–'}</b>${be.length > 1 ? ' (átfedő határ: több csoporthoz is kötődik)' : ''}.</p><p class="megj">Szintetikus, a Sinus-miliőmodell logikáját szemléltető térkép; a valódi modell módszertana csak részben nyilvános.</p>`; }
        rajz(); }},
    D33b: {cim: 'Tőkefajták', alap: {sz: [[2, 8, 7], [9, 3, 4], [5, 5, 8]]},
      fn(t, S, ment) { const N = ['fiatal kutató', 'vállalkozó', 'civil vezető'], K = ['gazdasági', 'kulturális', 'társadalmi']; const vez = el('div', {class: 'racs'}), ki = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, m);
        N.forEach((n, i) => { const d = el('div'); vez.append(d); d.append(el('b', {}, n)); K.forEach((k, j) => csuszka(d, k + ' tőke', 0, 10, 1, S.sz[i][j], v => { S.sz[i][j] = v; ment(); rajz(); })); });
        function rajz() { pontdiagram(ki, {xmin: 0, xmax: 10, ymin: 0, ymax: 10, xcimke: 'gazdasági tőke', ycimke: 'kulturális tőke', mag: 320, pontok: N.map((n, i) => ({x: S.sz[i][0], y: S.sz[i][1], r: 4 + S.sz[i][2], nev: n, szin: SZINEK[i]}))});
          m.innerHTML = `<p>A buborék mérete a társadalmi tőke. A két dimenzióban eltérő pozíciók: ${N.map((n, i) => `${n}: ${K[S.sz[i].indexOf(Math.max(...S.sz[i]))]} tőke a legerősebb`).join('; ')}. Egy közös projektben ki mivel járul hozzá?</p>`; }
        rajz(); }},
    D09: {cim: 'Ajándékozási normák', alap: {kap: 'partnerszervezet vezetője', hossz: 3, szab: 'közszféra'},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div'); t.append(vez, ki);
        valaszto(vez, 'Kapcsolat', ['közeli kolléga', 'partnerszervezet vezetője', 'ügyfél', 'beszállító'], S.kap, v => { S.kap = v; ment(); rajz(); }); csuszka(vez, 'A kapcsolat hossza (év)', 0, 20, 1, S.hossz, v => { S.hossz = v; ment(); rajz(); });
        valaszto(vez, 'Szervezeti környezet', ['közszféra', 'versenyszféra, etikai kódex', 'magánkapcsolat'], S.szab, v => { S.szab = v; ment(); rajz(); });
        function rajz() { const tilt = S.szab === 'közszféra' && (S.kap === 'ügyfél' || S.kap === 'beszállító'); const keret = S.szab === 'közszféra' ? 'jelképes érték (szervezeti szabályzat szerint)' : S.szab === 'magánkapcsolat' ? 'a kapcsolat és a helyi szokás szerint' : 'az etikai kódex értékhatára alatt';
          ki.innerHTML = (tilt ? '<p class="hiba">Közszférában ügyfél vagy beszállító felé az ajándék összeférhetetlenségi kérdést vet fel: ellenőrizd a szabályzatot, és inkább ne adj ajándékot.</p>' : '') + `<p>Javasolt keret: <b>${keret}</b>. Indoklás: az ajándék a kapcsolat jelzése, kölcsönösségi kötelezettséget teremt (Mauss); ${S.hossz >= 5 ? 'hosszú kapcsolatban a személyes figyelem többet ér az értéknél.' : 'rövid kapcsolatban a túl értékes ajándék kínos lehet.'}</p><p class="megj">A The Decision Book ajándékozási szabálya játékos vitaindító, nem megalapozott szabály; a szervezeti szabályzat minden heurisztikánál erősebb.</p>`; }
        rajz(); }},
    D42: {cim: 'Státuszjelzés és tény', alap: {jel: 'drága óra', feltev: 'tapasztalt döntéshozó', teny: ''},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div'); t.append(vez, ki);
        mezo(vez, 'Megfigyelt státuszjelzés', S.jel, v => { S.jel = v; ment(); rajz(); }, 'text'); mezo(vez, 'Feltételezett besorolás (hipotézis)', S.feltev, v => { S.feltev = v; ment(); rajz(); }, 'text');
        valaszto(vez, 'Új információ', [['', '– még nincs –'], ['uj', 'most kezdett az új munkakörében'], ['nem', 'a döntést más hozza'], ['igen', 'ő a beszerzési döntéshozó']], S.teny, v => { S.teny = v; ment(); rajz(); });
        function rajz() { const t2 = {uj: ['most kezdett az új munkakörében', 'gyengül'], nem: ['a döntést más hozza', 'megdől'], igen: ['ő a beszerzési döntéshozó', 'megerősítést nyer']}[S.teny];
          ki.innerHTML = tablaHTML(['Jelzés', 'Hipotézis', 'Megfigyelt tény', 'A hipotézis'], [[S.jel, S.feltev, t2 ? t2[0] : '–', t2 ? `<b>${t2[1]}</b>` : 'ellenőrizendő']]) + '<p class="megj">A státuszjelzésből levont következtetés csak hipotézis; a tényekkel külön kell összevetni (vö. alapráta-hiba).</p>'; }
        rajz(); }},
  }});
