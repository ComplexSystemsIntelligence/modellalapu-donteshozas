// H12 – Érintettek és stabilitás: szavazási szabályok, rangelfogadottság (F12)
inditas({kulcs: 'h12', cim: 'Érintettek és stabilitás', leiras: 'Borda és Condorcet, érintetti profilok, súlytartomány és rangelfogadottság (12. fejezet).',
  nezetek: {
    K09: {cim: 'Szavazási szabályok', alap: {r: ['ADBC', 'ADBC', 'DCBA']},
      tipp: {kerdes: 'Ugyanazt a győztest adja-e a Borda-szabály és a Condorcet-összevetés a CASE02 három profiljára?', opciok: ['igen', 'nem'], valasz: () => 'Nem: a Borda-pontszám szerint D nyer (7 pont, A 6), a páros összevetésben viszont A a Condorcet-győztes (két profilban is megelőzi D-t).'},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div'); t.append(vez, ki); const P = ['pénzügy', 'felhasználó', 'fenntarthatóság'];
        S.r.forEach((r, i) => mezo(vez, P[i] + ' rangsora (pl. ADBC)', r, v => { S.r[i] = String(v).toUpperCase().replace(/[^ABCD]/g, ''); ment(); rajz(); }, 'text'));
        const b = el('button', {class: 'masodlagos'}, 'Ciklikus példa: ABC·, BCA·, CAB·'); b.onclick = () => { S.r = ['ABCD', 'BCAD', 'CABD']; ment(); location.reload(); }; vez.append(b);
        function rajz() { const ok = S.r.every(r => r.length === 4 && new Set(r).size === 4); if (!ok) { ki.innerHTML = '<p class="hiba">Minden rangsor az A, B, C, D betűk egy sorrendje legyen.</p>'; return; }
          const b = C2.borda(S.r), c = C2.condorcet(S.r), A = ['A', 'B', 'C', 'D'];
          const par = []; A.forEach((x, i) => A.forEach((y, k) => { if (i < k) { const n = S.r.filter(r => r.indexOf(x) < r.indexOf(y)).length; par.push([x + ' – ' + y, n + ' : ' + (S.r.length - n), n * 2 > S.r.length ? x : y]); } }));
          const ciklus = !c && A.some(x => A.some(y => A.some(z => x !== y && y !== z && x !== z && [x + y, y + z, z + x].every(p => S.r.filter(r => r.indexOf(p[0]) < r.indexOf(p[1])).length * 2 > S.r.length))));
          ki.innerHTML = tablaHTML(['Pár', 'Többség', 'Nyertes'], par) + `<p><b>Borda-pontok:</b> ${A.map(x => x + ' ' + b[x]).join(', ')} → győztes: <b>${A.reduce((m, x) => b[x] > b[m] ? x : m)}</b></p>` +
            `<p><b>Condorcet-győztes:</b> ${c || '<span class="hiba">nincs</span>'}</p>` + (ciklus ? '<p class="hiba">A páronkénti többség körbe fut (Condorcet-paradoxon): a csoport preferenciája nem tranzitív.</p>' : ''); }
        rajz(); }},
    K10: {cim: 'Rangelfogadottság', alap: {d: 0.3, n: 5000, mod: 'pm'},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div'), pr = el('div'); t.append(vez, ki, pr);
        valaszto(vez, 'Mintavétel', [['pm', 'a bázissúlyok ± eltérése'], ['egyenletes', 'egyenletes a súlyszimplexen']], S.mod, v => { S.mod = v; ment(); }); csuszka(vez, 'Megengedett eltérés a bázistól', 0.05, 0.9, 0.05, S.d, v => { S.d = v; ment(); }, v => '±' + f2(100 * v, 0) + '%');
        csuszka(vez, 'Minták száma', 1000, 20000, 1000, S.n, v => { S.n = v; ment(); });
        const b = el('button', {}, 'Mintavétel indítása'); b.onclick = fut; vez.append(b);
        function fut() { const r = rng(20261122), idx = C2.szurt(), V = C2.ertekek(idx), a = idx.map(i => C2.alt[i]), cnt = a.map(() => [0, 0, 0, 0]);
          for (let s = 0; s < S.n; s++) { let w; if (S.mod === 'pm') { w = C2.W.map(x => x * (1 - S.d + 2 * S.d * r())); } else { w = C2.W.map(() => -Math.log(1 - r())); }
            const o = w.reduce((x, y) => x + y, 0); w = w.map(x => x / o); const v = V.map(row => row.reduce((u, x, j) => u + w[j] * x, 0));
            const ord = v.map((x, i) => [x, i]).sort((p, q) => q[0] - p[0]); ord.forEach(([, i], h) => cnt[i][h]++); }
          ki.innerHTML = tablaHTML(['Jelölt', '1. hely', '2. hely', '3. hely', '4. hely'], a.map((x, i) => [x, ...cnt[i].map(c => szazalek(c / S.n))]), {szam: [1, 2, 3, 4]}) +
            '<p class="megj">A könyv referenciája (±30%, 20 000 minta, NumPy): D első 83,2%, A első 16,8%; egyenletes szimplexen D 57,5%, A 22,7%, C 12,7%, B 7,2%. A böngésző más véletlengenerátort használ, ezért kis eltérés várható.</p>'; }
        pr.innerHTML = '<p><b>Érintetti profilok eredménye</b></p>' + tablaHTML(['Profil', 'A', 'B', 'C', 'D', 'Rangsor'], Object.entries(C2.profilok).map(([n, w]) => { const v = C2.additiv(w); return [n, ...v.map(x => f2(x, 2)), C2.rangsor(v)]; }), {szam: [1, 2, 3, 4]});
        fut(); }},
  }});
