// H11 – Páros fölény: PROMETHEE és ELECTRE I (F11)
inditas({kulcs: 'h11', cim: 'Páros fölény', leiras: 'PROMETHEE-preferenciafüggvények és áramok, ELECTRE I-reláció a CASE02 adataival (11. fejezet).',
  nezetek: {
    K07: {cim: 'PROMETHEE-áramok', alap: {qp: [[0.5, 2], [10, 50], [20, 100], [1, 4], [1, 3], [5, 20]], w: [0.35, 0.15, 0.15, 0.15, 0.10, 0.10]},
      tipp: {kerdes: 'Változik-e D és A sorrendje, ha a költség preferenciaküszöbét 2-ről 1 millió Ft-ra csökkented?', opciok: ['igen, A kerül előre', 'nem, D marad előtte'], valasz: () => { const q = C2.QP.map(x => x.slice()); q[0] = [0.5, 1]; const p = C2.promethee(C2.W, q); return 'Igen: A nettó árama ' + f2(p.net[0], 4) + ', D-é ' + f2(p.net[3], 4) + ' lesz; A egymillió forintos költségelőnye teljes preferenciává válik.'; }},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div'); t.append(vez, ki);
        C2.krit.forEach((c, j) => { const d = el('div'); vez.append(d); d.append(el('b', {}, c + ' ' + C2.nev[j] + ' (' + C2.egyseg[j] + ')'));
          const sz = C2.U[j] - C2.L[j]; csuszka(d, 'q közömbösségi', 0, sz / 2, sz / 200, S.qp[j][0], v => { S.qp[j][0] = Math.min(v, S.qp[j][1] - sz / 200); ment(); rajz(); });
          csuszka(d, 'p preferencia', sz / 200, sz, sz / 200, S.qp[j][1], v => { S.qp[j][1] = Math.max(v, S.qp[j][0] + sz / 200); ment(); rajz(); });
          csuszka(d, 'súly', 0, 0.9, 0.01, S.w[j], v => { S.w[j] = v; ment(); rajz(); }, v => f2(v, 2)); });
        function rajz() { const o = S.w.reduce((a, b) => a + b, 0) || 1, w = S.w.map(x => x / o), idx = C2.szurt(), a = idx.map(i => C2.alt[i]), p = C2.promethee(w, S.qp, idx);
          const P1 = []; a.forEach((x, i) => a.forEach((y, k) => { if (i !== k && p.fp[i] >= p.fp[k] && p.fm[i] <= p.fm[k] && (p.fp[i] > p.fp[k] || p.fm[i] < p.fm[k])) P1.push(x + ' P ' + y); }));
          ki.innerHTML = `<p class="megj">A súlyokat a számítás 1-re normálja (összegük most ${f2(o, 2)}).</p><p><b>Páros preferenciatábla π(a, b)</b></p>` + tablaHTML(['', ...a], p.pi.map((r, i) => [a[i], ...r.map((x, k) => i === k ? '–' : f2(x, 3))]), {szam: [1, 2, 3, 4]}) +
            tablaHTML(['Jelölt', 'Φ⁺', 'Φ⁻', 'Φ (nettó)'], a.map((x, i) => [x, f2(p.fp[i], 4), f2(p.fm[i], 4), `<b>${f2(p.net[i], 4)}</b>`]), {szam: [1, 2, 3]}) +
            `<p><b>PROMETHEE II rangsor:</b> ${C2.rangsor(p.net, idx)} · a nettó áramok összege: ${f2(p.net.reduce((s, x) => s + x, 0), 6)}</p><p><b>PROMETHEE I (részleges):</b> ${P1.join(', ') || 'nincs egyértelmű preferencia'}; a többi pár összehasonlíthatatlan.</p>`; }
        rajz(); }},
    K08: {cim: 'ELECTRE I-reláció', alap: {c: 0.65, d: 0.40},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div'), g = el('div', {class: 'diagram'}); t.append(vez, g, ki);
        csuszka(vez, 'Konkordanciaküszöb ĉ', 0.3, 1, 0.01, S.c, v => { S.c = v; ment(); rajz(); }, v => f2(v, 2)); csuszka(vez, 'Diszkordanciaküszöb d̂', 0, 1, 0.01, S.d, v => { S.d = v; ment(); rajz(); }, v => f2(v, 2));
        function rajz() { const idx = C2.szurt(), a = idx.map(i => C2.alt[i]), e = C2.electre(C2.W, S.c, S.d, idx); const pos = [[.15, .2], [.85, .2], [.85, .85], [.15, .85]]; const elek = []; const rel = [];
          a.forEach((x, i) => a.forEach((y, k) => { if (e.S[i][k]) { elek.push([i, k, '#285780']); rel.push(x + ' S ' + y); } }));
          grafrajz(g, a.map((x, i) => ({x: pos[i][0], y: pos[i][1], nev: x})), elek, {mag: 260});
          const kern = a.filter((x, i) => !a.some((y, k) => k !== i && e.S[k][i]));
          ki.innerHTML = tablaHTML(['c(a,b) / D(a,b)', ...a], a.map((x, i) => [x, ...a.map((y, k) => i === k ? '–' : `${f2(e.C[i][k], 2)} / ${f2(e.D[i][k], 3)}`)])) +
            `<p><b>Reláció:</b> ${rel.join(', ') || 'üres'} · <b>nem túlszárnyalt jelöltek:</b> {${kern.join(', ')}}</p><p class="megj">A gráf irányát a táblázat adja (a sor túlszárnyalja az oszlopot). D akkor szárnyalja túl A-t, ha ĉ ≤ 0,50 és d̂ ≥ 0,375: ehhez el kell fogadni, hogy a súlyok fele A mellett szól.</p>`; }
        rajz(); }},
  }});
