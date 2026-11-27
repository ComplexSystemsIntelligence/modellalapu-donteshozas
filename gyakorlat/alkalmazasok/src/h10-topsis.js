// H10 – TOPSIS-geometria (F10)
inditas({kulcs: 'h10', cim: 'TOPSIS-geometria', leiras: 'Vektornormalizálás, ideális és anti-ideális pont, relatív közelség a CASE02 adataival (10. fejezet).',
  nezetek: {
    K06: {cim: 'Ideálpont és közelség', alap: {w: [0.35, 0.15, 0.15, 0.15, 0.10, 0.10], irany: ['min', 'min', 'max', 'min', 'max', 'max'], px: 0, py: 1},
      tipp: {kerdes: 'Melyik jelölt lesz az utolsó a TOPSIS szerint a bázissúlyokkal?', opciok: ['A', 'B', 'C', 'D'], valasz: () => 'A (közelség 0,383); a sorrend D > C > B > A, eltérően az additív modell D > A > B > C sorrendjétől.'},
      fn(t, S, ment) { const vez = el('div'), ki = el('div'), dg = el('div', {class: 'diagram'}); t.append(vez, ki, dg);
        const g = el('div', {class: 'racs'}); vez.append(g);
        C2.krit.forEach((c, j) => { const d = el('div'); g.append(d); csuszka(d, c + ' ' + C2.nev[j] + ' súlya', 0, 0.9, 0.01, S.w[j], v => { S.w = C2.ujrasulyoz(S.w, j, v); ment(); ujra(); }, v => f2(v, 2));
          valaszto(d, 'irány', [['min', 'kisebb jobb'], ['max', 'nagyobb jobb']], S.irany[j], v => { S.irany[j] = v; ment(); rajz(); }); });
        const h = el('div', {class: 'racs'}); vez.append(h);
        valaszto(h, 'Kétdimenziós kép: vízszintes', C2.krit.map((c, j) => [j, c]), S.px, v => { S.px = +v; ment(); rajz(); }); valaszto(h, 'függőleges', C2.krit.map((c, j) => [j, c]), S.py, v => { S.py = +v; ment(); rajz(); });
        function ujra() { g.querySelectorAll('input[type=range]').forEach((r, j) => { r.value = S.w[j]; r.previousSibling.querySelector('b').textContent = f2(S.w[j], 2); }); rajz(); }
        function rajz() { const idx = C2.szurt(), r = C2.topsis(S.w, idx, S.irany), a = idx.map(i => C2.alt[i]);
          ki.innerHTML = '<p><b>Súlyozott normált értékek</b></p>' + tablaHTML(['Jelölt', ...C2.krit, 'd⁺', 'd⁻', 'Közelség'], r.Z.map((z, k) => [a[k], ...z.map(x => f2(x, 4)), f2(r.dp[k], 4), f2(r.dm[k], 4), `<b>${f2(r.c[k], 4)}</b>`]), {szam: [1, 2, 3, 4, 5, 6, 7, 8, 9]}) +
            tablaHTML(['', ...C2.krit], [['ideális (+)', ...r.plus.map(x => f2(x, 4))], ['anti-ideális (−)', ...r.minus.map(x => f2(x, 4))]], {szam: [1, 2, 3, 4, 5, 6]}) +
            `<p><b>Rangsor:</b> ${C2.rangsor(r.c, idx)} · additív modell ugyanezekkel a súlyokkal: ${C2.rangsor(C2.additiv(S.w, idx), idx)}</p>`;
          const x = S.px, y = S.py, xs = r.Z.map(z => z[x]).concat([r.plus[x], r.minus[x]]), ys = r.Z.map(z => z[y]).concat([r.plus[y], r.minus[y]]);
          const pad = (m, M) => [m - (M - m) * 0.15 - 1e-6, M + (M - m) * 0.15 + 1e-6]; const [x0, x1] = pad(Math.min(...xs), Math.max(...xs)), [y0, y1] = pad(Math.min(...ys), Math.max(...ys));
          pontdiagram(dg, {xmin: x0, xmax: x1, ymin: y0, ymax: y1, xcimke: C2.krit[x] + ' (súlyozott normált)', ycimke: C2.krit[y] + ' (súlyozott normált)', mag: 320,
            pontok: r.Z.map((z, k) => ({x: z[x], y: z[y], nev: a[k], szin: SZINEK[k]})).concat([{x: r.plus[x], y: r.plus[y], nev: '+ ideális', szin: '#3E8E63', r: 7}, {x: r.minus[x], y: r.minus[y], nev: '− anti-ideális', szin: '#B83A3A', r: 7}])}); }
        rajz(); }},
  }});
