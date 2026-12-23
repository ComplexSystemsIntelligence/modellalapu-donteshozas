// H07 – Kritériumszerkesztő (F07)
inditas({kulcs: 'h07', cim: 'Kritériumszerkesztő', leiras: 'Kritériumok iránya és skálája, kötelező korlát, előszűrés, dominancia és Pareto-front; szubjektív tengelyek (7. fejezet).',
  nezetek: {
    K02: {cim: 'Előszűrés és dominancia', alap: {min: 250, irany: ['min', 'min', 'max', 'min', 'max', 'max'], hiany: false},
      tipp: {kerdes: 'Hány jelölt marad 300 km-es minimum-hatótáv mellett?', egyseg: 'darab', valasz: () => '4: A (600), B (550), C (400) és D (450) is legalább 300 km; csak E (180) esik ki.'},
      fn(t, S, ment) { const vez = el('div'), ki = el('div'), dom = el('div'); t.append(vez, ki, dom);
        csuszka(vez, 'Kötelező minimum-hatótáv (km)', 100, 600, 10, S.min, v => { S.min = v; ment(); rajz(); });
        const g = el('div', {class: 'racs'}); vez.append(g);
        C2.krit.forEach((c, j) => valaszto(g, c + ' ' + C2.nev[j] + ' iránya', [['min', 'kisebb jobb'], ['max', 'nagyobb jobb']], S.irany[j], v => { S.irany[j] = v; ment(); rajz(); }));
        jelolo(vez, 'Hiányzó adat: B kiesési ideje ismeretlen', S.hiany, v => { S.hiany = v; ment(); rajz(); });
        function rajz() { const idx = C2.szurt(C2.X, S.min);
          ki.innerHTML = tablaHTML(['Jelölt'].concat(C2.krit.map((c, j) => c + ' ' + C2.egyseg[j])).concat(['Szűrés']), C2.X.map((r, i) => [C2.alt[i]].concat(r.map((x, j) => (S.hiany && i === 1 && j === 3) ? '<span class="hiba">hiányzik</span>' : x)).concat([idx.includes(i) ? '<span class="ok">megfelel</span>' : '<span class="hiba">kizárva</span>'])), {kiemel: r => !idx.includes(r)}) +
            `<p>Versenyben marad: <b>${idx.map(i => C2.alt[i]).join(', ') || 'egyik sem'}</b> (${idx.length} jelölt).</p>` + (S.hiany ? '<p class="hiba">Adatminőség: B kiesési ideje hiányzik. A hiányzó érték nem nulla: pótolni kell, vagy tartománnyal kell számolni.</p>' : '');
          const V = idx.map(i => C2.X[i].map((x, j) => S.irany[j] === 'max' ? x : -x)); const d = [];
          idx.forEach((a, ia) => idx.forEach((b, ib) => { if (ia !== ib && V[ia].every((x, j) => x >= V[ib][j]) && V[ia].some((x, j) => x > V[ib][j])) d.push(C2.alt[a] + ' dominálja ' + C2.alt[b]); }));
          dom.innerHTML = '<p><b>Dominancia:</b> ' + (d.join('; ') || 'nincs dominált jelölt – mindegyik jobb valamiben a többinél.') + '</p>'; }
        rajz(); }},
    D16: {cim: 'Szubjektív tengelyek', alap: {def: 'ismeret', d: {'Termék 1': [8, 6], 'Termék 2': [3, 8], 'Termék 3': [9, 3], 'Termék 4': [2, 2], 'Termék 5': [6, 9], 'Termék 6': [5, 5]}},
      fn(t, S, ment) { const ALT = {'ismeret': 'ismert: hány vevő említi magától', 'nepszeru': 'ismert: mennyit szerepel a kampányainkban'}; const NEP = {'Termék 1': 9, 'Termék 2': 2, 'Termék 3': 8, 'Termék 4': 5, 'Termék 5': 3, 'Termék 6': 6};
        const vez = el('div'), k = el('div', {class: 'ket'}), m = el('div'); t.append(vez, k, m); const bal = el('div'), jobb = el('div', {class: 'diagram'}); k.append(bal, jobb);
        valaszto(vez, 'Az „ismert” tengely definíciója', Object.entries(ALT), S.def, v => { S.def = v; ment(); rajz(); });
        Object.keys(S.d).forEach(n => { bal.append(el('b', {}, n)); csuszka(bal, 'hány vevő említi magától', 0, 10, 1, S.d[n][0], v => { S.d[n][0] = v; ment(); rajz(); }); csuszka(bal, 'mennyire elégedettek vele', 0, 10, 1, S.d[n][1], v => { S.d[n][1] = v; ment(); rajz(); }); });
        function rajz() { const x = n => S.def === 'ismeret' ? S.d[n][0] : NEP[n];
          pontdiagram(jobb, {xmin: 0, xmax: 10, ymin: 0, ymax: 10, xcimke: ALT[S.def], ycimke: 'mennyire elégedettek vele', mag: 340, vonalak: [{x1: 5, y1: 0, x2: 5, y2: 10, szaggatott: true}, {x1: 0, y1: 5, x2: 10, y2: 5, szaggatott: true}], pontok: Object.keys(S.d).map((n, i) => ({x: x(n), y: S.d[n][1], nev: n, szin: SZINEK[i]}))});
          const valt = Object.keys(S.d).filter(n => (S.d[n][0] >= 5) !== (NEP[n] >= 5)); m.innerHTML = `<p>A két definíció között ${valt.length} termék vált térfelet: ${valt.join(', ') || '–'}. Az eltérés a tengely definíciójáról szól, nem a termékekről.</p>`; }
        rajz(); }},
    D22: {cim: 'Preferenciatér', alap: {a: [3, 7], b: [6, 4], ert: 'szigorú'},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, m);
        csuszka(vez, '1. vevőcsoport: árérzékenység', 0, 10, 0.5, S.a[0], v => { S.a[0] = v; ment(); rajz(); }); csuszka(vez, '1. vevőcsoport: kényelemigény', 0, 10, 0.5, S.a[1], v => { S.a[1] = v; ment(); rajz(); });
        csuszka(vez, '2. vevőcsoport: árérzékenység', 0, 10, 0.5, S.b[0], v => { S.b[0] = v; ment(); rajz(); }); csuszka(vez, '2. vevőcsoport: kényelemigény', 0, 10, 0.5, S.b[1], v => { S.b[1] = v; ment(); rajz(); });
        valaszto(vez, 'A „rugalmasság” kérdés értelmezése', [['szigorú', 'rugalmas szállítási időpont (kényelem)'], ['gazdasagi', 'részletfizetés (ár)']], S.ert, v => { S.ert = v; ment(); rajz(); });
        function rajz() { const eltol = S.ert === 'gazdasagi' ? [1.5, -1.5] : [0, 0]; const A = [S.a[0] + eltol[0], S.a[1] + eltol[1]], B = [S.b[0], S.b[1]];
          pontdiagram(ki, {xmin: 0, xmax: 12, ymin: 0, ymax: 12, xcimke: 'árérzékenység', ycimke: 'kényelemigény', mag: 320, vonalak: [{x1: A[0], y1: A[1], x2: B[0], y2: B[1], szaggatott: true}], pontok: [{x: A[0], y: A[1], nev: '1. vevőcsoport'}, {x: B[0], y: B[1], nev: '2. vevőcsoport', szin: '#00B0B9'}]});
          const dx = A[0] - B[0], dy = A[1] - B[1]; m.innerHTML = `<p>Euklideszi távolság: <b>${f2(Math.hypot(dx, dy), 2)}</b> (árérzékenységbeli eltérés ${f2(Math.abs(dx), 1)}, kényelemigénybeli ${f2(Math.abs(dy), 1)}). A nagyobb eltérést a ${Math.abs(dx) > Math.abs(dy) ? 'árérzékenység' : 'kényelemigény'} dimenziója adja.</p>` + (S.ert === 'gazdasagi' ? '<p class="hiba">A kérdés átértelmezése az 1. vevőcsoport helyét is eltolta: a távolság egy része a kérdés értelmezéséből ered.</p>' : ''); }
        rajz(); }},
    K24: {cim: 'Pareto-front és eltolása', alap: {tengely: 'ar-min', innov: false, sajat: false, N: [500, 72, 26]},
      tipp: {kerdes: 'Nóra tizenegy weboldal-ajánlatot kapott (ár, minőség, határidő). Hány ajánlat marad a háromdimenziós Pareto-fronton?', egyseg: 'ajánlat',
        valasz: () => '7: A, B, C, E, H, J és K. D-t A és H, F-et C, G-t B, I-t H dominálja; a fronton belül már csak cserearányok vannak.'},
      fn(t, S, ment) {
        const ALAP = [['A', 450, 70, 30], ['B', 600, 85, 25], ['C', 380, 55, 40], ['D', 520, 68, 35], ['E', 700, 92, 20], ['F', 400, 52, 45],
          ['G', 650, 80, 30], ['H', 480, 78, 28], ['I', 550, 75, 40], ['J', 820, 95, 15], ['K', 590, 74, 18]];
        const UJ = [['L', 420, 80, 20], ['M', 520, 90, 15]], IR = [-1, 1, -1], KR = ['ár (ezer Ft)', 'minőség (pont)', 'határidő (munkanap)'];
        const vez = el('div', {class: 'racs'}), ki = el('div', {class: 'diagram'}), tb = el('div'), m = el('div'); t.append(vez, ki, m, tb);
        valaszto(vez, 'Tengelyek', [['ar-min', 'ár – minőség'], ['ar-hat', 'ár – határidő'], ['min-hat', 'minőség – határidő']], S.tengely, v => { S.tengely = v; ment(); rajz(); });
        jelolo(vez, 'Innováció: az L és az M ajánlat megjelenik', S.innov, v => { S.innov = v; ment(); rajz(); });
        jelolo(vez, 'Saját ajánlat (N) hozzáadása', S.sajat, v => { S.sajat = v; ment(); rajz(); });
        csuszka(vez, 'N ára (ezer Ft)', 350, 850, 10, S.N[0], v => { S.N[0] = v; ment(); rajz(); });
        csuszka(vez, 'N minősége (pont)', 40, 100, 1, S.N[1], v => { S.N[1] = v; ment(); rajz(); });
        csuszka(vez, 'N határideje (munkanap)', 10, 50, 1, S.N[2], v => { S.N[2] = v; ment(); rajz(); });
        const dom = (a, b, idx) => idx.every(k => a[k + 1] * IR[k] >= b[k + 1] * IR[k]) && idx.some(k => a[k + 1] * IR[k] > b[k + 1] * IR[k]);
        function rajz() {
          const L = ALAP.concat(S.innov ? UJ : [], S.sajat ? [['N', ...S.N]] : []);
          const tg = {'ar-min': [0, 1], 'ar-hat': [0, 2], 'min-hat': [1, 2]}[S.tengely];
          const dom3 = L.map(b => L.filter(a => a !== b && dom(a, b, [0, 1, 2])).map(a => a[0]));
          const dom2 = L.map(b => L.some(a => a !== b && dom(a, b, tg)));
          const regi = ALAP.filter(b => !ALAP.some(a => a !== b && dom(a, b, [0, 1, 2]))).map(b => b[0]);
          const front3 = L.filter((b, i) => !dom3[i].length).map(b => b[0]);
          const pts = L.map((b, i) => ({x: b[tg[0] + 1], y: b[tg[1] + 1], nev: b[0], r: dom2[i] ? 5 : 7,
            szin: (b[0] === 'L' || b[0] === 'M' || b[0] === 'N') ? '#00B0B9' : (dom2[i] ? '#B8BFC9' : '#285780')}));
          const fr = L.filter((b, i) => !dom2[i]).sort((a, b) => (a[tg[0] + 1] - b[tg[0] + 1]) * (IR[tg[0]] < 0 ? 1 : -1));
          const vonalak = []; for (let i = 0; i + 1 < fr.length; i++) { const a = fr[i], b = fr[i + 1];
            vonalak.push({x1: a[tg[0] + 1], y1: a[tg[1] + 1], x2: b[tg[0] + 1], y2: a[tg[1] + 1], szin: '#285780', v: 2});
            vonalak.push({x1: b[tg[0] + 1], y1: a[tg[1] + 1], x2: b[tg[0] + 1], y2: b[tg[1] + 1], szin: '#285780', v: 2}); }
          const rng = k => [Math.min(...L.map(b => b[k + 1])), Math.max(...L.map(b => b[k + 1]))];
          const [x0, x1] = rng(tg[0]), [y0, y1] = rng(tg[1]), px = (x1 - x0) * 0.08 || 1, py = (y1 - y0) * 0.1 || 1;
          pontdiagram(ki, {xmin: x0 - px, xmax: x1 + px, ymin: y0 - py, ymax: y1 + py, xcimke: KR[tg[0]] + (IR[tg[0]] < 0 ? ' – kisebb a jobb' : ' – nagyobb a jobb'),
            ycimke: KR[tg[1]] + (IR[tg[1]] < 0 ? ' (kisebb a jobb)' : ' (nagyobb a jobb)'), pontok: pts, vonalak, mag: 400, szel: 640});
          const kiesett = regi.filter(n => !front3.includes(n));
          m.innerHTML = `<p>Háromdimenziós Pareto-front: <b>${front3.join(', ')}</b> (${front3.length} ajánlat a ${L.length}-ből). A vetületben (${KR[tg[0]]} – ${KR[tg[1]]}) a kék lépcső a kétdimenziós front; a halvány pontok ebben a síkban dominált ajánlatok.</p>` +
            (L.some((b, i) => dom2[i] && !dom3[i].length) ? `<p class="hiba">Figyelem: ${L.filter((b, i) => dom2[i] && !dom3[i].length).map(b => b[0]).join(', ')} ebben a síkban dominált, a három szempont együttes vizsgálatakor mégis a fronton van – a harmadik szempont elhagyása hamis kizáráshoz vezetne.</p>` : '') +
            (kiesett.length ? `<p class="ok">Az új ajánlat(ok) kitolták a frontot: ${kiesett.join(', ')} korábban hatékony volt, most dominált.</p>` : '');
          tb.innerHTML = tablaHTML(['Ajánlat', 'Ár', 'Minőség', 'Határidő', 'Állapot (3 szempont)'],
            L.map((b, i) => [b[0], b[1], b[2], b[3], dom3[i].length ? 'dominált – domináló: ' + dom3[i].join(', ') : '<b>Pareto-hatékony</b>']));
        }
        rajz(); }},
  }});
