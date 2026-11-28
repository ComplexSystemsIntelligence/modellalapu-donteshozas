// H12 – Érintettek és stabilitás: szavazási szabályok, rangelfogadottság (F12)
inditas({kulcs: 'h12', cim: 'Érintettek és stabilitás', leiras: 'Borda és Condorcet, érintetti profilok, súlytartomány, rangelfogadottság és rangsorok összevetése SRD-vel (12. fejezet).',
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
    K25: {cim: 'Rangsorok összevetése (SRD)', alap: {ref: 'atlag', P: [[9, 8, 9, 4, 6], [8, 9, 7, 5, 4], [8, 7, 8, 3, 7], [7, 7, 6, 6, 5], [6, 7, 7, 5, 8], [6, 5, 6, 7, 7], [5, 5, 4, 6, 6], [4, 5, 5, 8, 5], [4, 3, 3, 7, 7], [2, 3, 2, 9, 4]]},
      tipp: {kerdes: 'Öt bíráló (B1–B5) pontozott tíz pályázatot. Melyik bíráló rangsora áll a legtávolabb a konszenzustól (a pontok átlagától)?', opciok: ['B1', 'B2', 'B3', 'B4', 'B5'],
        valasz: () => 'B4 (SRD = 48, 96%): sorrendje szisztematikusan ellentétes a többiekével. B5 (27, 54%) a véletlentől nem különböztethető meg; B1–B3 szignifikánsan közel áll a konszenzushoz.'},
      fn(t, S, ment) {
        const vez = el('div', {class: 'racs'}), tb = el('div', {class: 'tablazat'}), ki = el('div', {class: 'diagram'}), h = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, tb, m, ki, h);
        valaszto(vez, 'Referencia', [['atlag', 'soronkénti átlag (konszenzus)'], ['median', 'soronkénti medián'], ['kihagyasos', 'kihagyásos átlag (a vizsgált bíráló nélkül)'], ['max', 'soronkénti maximum']], S.ref, v => { S.ref = v; ment(); rajz(); });
        gomb(vez, 'Alapadatok visszaállítása', () => { S.P = JSON.parse(JSON.stringify(cfgAlap)); ment(); tabla(); rajz(); }, 'masodlagos');
        const cfgAlap = [[9, 8, 9, 4, 6], [8, 9, 7, 5, 4], [8, 7, 8, 3, 7], [7, 7, 6, 6, 5], [6, 7, 7, 5, 8], [6, 5, 6, 7, 7], [5, 5, 4, 6, 6], [4, 5, 5, 8, 5], [4, 3, 3, 7, 7], [2, 3, 2, 9, 4]];
        const rang = x => x.map(v => { const nagyobb = x.filter(w => w > v).length, egyenlo = x.filter(w => w === v).length; return nagyobb + (egyenlo + 1) / 2; });
        const median = a => { const b = a.slice().sort((p, q) => p - q), k = b.length; return k % 2 ? b[(k - 1) / 2] : (b[k / 2 - 1] + b[k / 2]) / 2; };
        function tabla() {
          tb.innerHTML = ''; const T = el('table'); const fej = el('tr'); fej.append(el('th', {}, 'Pályázat')); for (let j = 0; j < 5; j++) fej.append(el('th', {}, 'B' + (j + 1))); T.append(fej);
          S.P.forEach((sor, i) => { const tr = el('tr'); tr.append(el('td', {}, 'P' + (i + 1)));
            sor.forEach((v, j) => { const inp = el('input', {type: 'number', min: 0, max: 10, step: 1, style: 'width:4em'}); inp.value = v;
              inp.addEventListener('input', () => { S.P[i][j] = szam(inp.value); ment(); rajz(); }); tr.append(el('td', {}, inp)); }); T.append(tr); });
          tb.append(T); }
        function rajz() {
          const n = S.P.length, mm = 5, smax = n % 2 ? (n * n - 1) / 2 : n * n / 2;
          const oszlop = j => S.P.map(r => r[j]);
          const refFor = j => S.P.map(r => { const v = S.ref === 'kihagyasos' ? r.filter((_, k) => k !== j) : r;
            return S.ref === 'median' ? median(v) : S.ref === 'max' ? Math.max(...v) : v.reduce((a, b) => a + b, 0) / v.length; });
          const r = rng(2026), szamol = j => { const rr = rang(refFor(j)), rc = rang(oszlop(j)); return {srd: rc.reduce((a, x, i) => a + Math.abs(x - rr[i]), 0), rr}; };
          const res = [...Array(mm).keys()].map(j => szamol(j));
          const rr0 = res[0].rr, vel = []; for (let k = 0; k < 4000; k++) { const p = [...Array(n).keys()].map(i => i + 1); for (let i = n - 1; i > 0; i--) { const q = Math.floor(r() * (i + 1)); [p[i], p[q]] = [p[q], p[i]]; }
            vel.push(p.reduce((a, x, i) => a + Math.abs(x - rr0[i]), 0)); }
          vel.sort((a, b) => a - b); const q5 = vel[Math.floor(0.05 * vel.length)], q95 = vel[Math.floor(0.95 * vel.length)];
          const pv = d => vel.filter(v => v <= d).length / vel.length;
          const sorok = res.map((x, j) => { const d = x.srd, p = pv(d), szoveg = d < q5 ? 'szignifikánsan közel' : d > q95 ? 'szisztematikusan ellentétes' : 'a véletlentől nem különböztethető meg';
            return ['B' + (j + 1), f2(d, 1), szazalek(d / smax, 0), f2(p, 3), szoveg]; });
          m.innerHTML = `<p>Tíz objektumnál SRD<sub>max</sub> = ${smax}. A véletlen rangsorok (4000 permutáció) 5%-os kvantilise <b>${q5}</b>, a 95%-os <b>${q95}</b> rangpont.</p>` +
            tablaHTML(['Bíráló', 'SRD', 'normált SRD', 'véletlen legalább ilyen közel', 'értékelés'], sorok, {szam: [1, 2, 3]});
          oszlopdiagram(ki, res.map((x, j) => ({nev: 'B' + (j + 1), ertek: Math.max(0.01, 100 * x.srd / smax), felirat: szazalek(x.srd / smax, 0),
            szin: x.srd < q5 ? '#285780' : x.srd > q95 ? '#B83A3A' : '#E07B39'})), {balmargo: 60});
          hisztogram(h, vel.map(v => 100 * v / smax), {min: 0, max: 100, n: 25, xcimke: 'a véletlen rangsorok normált SRD-je (%)',
            jelolok: res.map((x, j) => ({x: 100 * x.srd / smax, felirat: 'B' + (j + 1), szin: x.srd < q5 ? '#285780' : x.srd > q95 ? '#B83A3A' : '#E07B39'}))});
        }
        tabla(); rajz(); }},
  }});
