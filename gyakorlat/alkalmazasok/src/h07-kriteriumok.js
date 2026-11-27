// H07 – Kritériumszerkesztő (F07)
inditas({kulcs: 'h07', cim: 'Kritériumszerkesztő', leiras: 'Kritériumok iránya és skálája, kötelező korlát, előszűrés és dominancia; szubjektív tengelyek (7. fejezet).',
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
    D16: {cim: 'Szubjektív tengelyek', alap: {def: 'ismeret', d: {'Dal 1': [8, 6], 'Dal 2': [3, 8], 'Dal 3': [9, 3], 'Dal 4': [2, 2], 'Dal 5': [6, 9], 'Dal 6': [5, 5]}},
      fn(t, S, ment) { const ALT = {'ismeret': 'ismert: hányszor hallottam', 'nepszeru': 'ismert: mennyire népszerű a rádióban'}; const NEP = {'Dal 1': 9, 'Dal 2': 2, 'Dal 3': 8, 'Dal 4': 5, 'Dal 5': 3, 'Dal 6': 6};
        const vez = el('div'), k = el('div', {class: 'ket'}), m = el('div'); t.append(vez, k, m); const bal = el('div'), jobb = el('div', {class: 'diagram'}); k.append(bal, jobb);
        valaszto(vez, 'Az „ismert” tengely definíciója', Object.entries(ALT), S.def, v => { S.def = v; ment(); rajz(); });
        Object.keys(S.d).forEach(n => { bal.append(el('b', {}, n)); csuszka(bal, 'hányszor hallottam', 0, 10, 1, S.d[n][0], v => { S.d[n][0] = v; ment(); rajz(); }); csuszka(bal, 'mennyire tetszik', 0, 10, 1, S.d[n][1], v => { S.d[n][1] = v; ment(); rajz(); }); });
        function rajz() { const x = n => S.def === 'ismeret' ? S.d[n][0] : NEP[n];
          pontdiagram(jobb, {xmin: 0, xmax: 10, ymin: 0, ymax: 10, xcimke: ALT[S.def], ycimke: 'mennyire tetszik', mag: 340, vonalak: [{x1: 5, y1: 0, x2: 5, y2: 10, szaggatott: true}, {x1: 0, y1: 5, x2: 10, y2: 5, szaggatott: true}], pontok: Object.keys(S.d).map((n, i) => ({x: x(n), y: S.d[n][1], nev: n, szin: SZINEK[i]}))});
          const valt = Object.keys(S.d).filter(n => (S.d[n][0] >= 5) !== (NEP[n] >= 5)); m.innerHTML = `<p>A két definíció között ${valt.length} dal vált térfelet: ${valt.join(', ') || '–'}. Az eltérés a tengely definíciójáról szól, nem a dalokról.</p>`; }
        rajz(); }},
    D22: {cim: 'Preferenciatér', alap: {a: [3, 7], b: [6, 4], ert: 'szigorú'},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, m);
        csuszka(vez, '1. válaszadó: gazdasági dimenzió', 0, 10, 0.5, S.a[0], v => { S.a[0] = v; ment(); rajz(); }); csuszka(vez, '1. válaszadó: társadalmi dimenzió', 0, 10, 0.5, S.a[1], v => { S.a[1] = v; ment(); rajz(); });
        csuszka(vez, '2. válaszadó: gazdasági dimenzió', 0, 10, 0.5, S.b[0], v => { S.b[0] = v; ment(); rajz(); }); csuszka(vez, '2. válaszadó: társadalmi dimenzió', 0, 10, 0.5, S.b[1], v => { S.b[1] = v; ment(); rajz(); });
        valaszto(vez, 'A „közösségi szabályozás” kérdés értelmezése', [['szigorú', 'szigorúbb szabályozás (társadalmi dimenzió)'], ['gazdasagi', 'adóterhelés (gazdasági dimenzió)']], S.ert, v => { S.ert = v; ment(); rajz(); });
        function rajz() { const eltol = S.ert === 'gazdasagi' ? [1.5, -1.5] : [0, 0]; const A = [S.a[0] + eltol[0], S.a[1] + eltol[1]], B = [S.b[0], S.b[1]];
          pontdiagram(ki, {xmin: 0, xmax: 12, ymin: 0, ymax: 12, xcimke: 'gazdasági dimenzió', ycimke: 'társadalmi dimenzió', mag: 320, vonalak: [{x1: A[0], y1: A[1], x2: B[0], y2: B[1], szaggatott: true}], pontok: [{x: A[0], y: A[1], nev: '1. válaszadó'}, {x: B[0], y: B[1], nev: '2. válaszadó', szin: '#E07B39'}]});
          const dx = A[0] - B[0], dy = A[1] - B[1]; m.innerHTML = `<p>Euklideszi távolság: <b>${f2(Math.hypot(dx, dy), 2)}</b> (gazdasági eltérés ${f2(Math.abs(dx), 1)}, társadalmi ${f2(Math.abs(dy), 1)}). A nagyobb eltérést a ${Math.abs(dx) > Math.abs(dy) ? 'gazdasági' : 'társadalmi'} dimenzió adja.</p>` + (S.ert === 'gazdasagi' ? '<p class="hiba">A kérdés átértelmezése az 1. válaszadó helyét is eltolta: a távolság egy része a kérdés értelmezéséből ered.</p>' : ''); }
        rajz(); }},
  }});
