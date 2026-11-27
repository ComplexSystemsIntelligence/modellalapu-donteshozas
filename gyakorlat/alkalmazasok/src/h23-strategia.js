// H23 – Stratégiai reakció (F23): pályázati játék és Blotto
function eloszt(n, f = 3) { const L = []; for (let a = 0; a <= n; a++) for (let b = 0; b <= n - a; b++) L.push([a, b, n - a - b]); return L; }
function nyer(s, t) { const w = s.filter((x, i) => x > t[i]).length, l = s.filter((x, i) => x < t[i]).length; return w > l ? 1 : w < l ? -1 : 0; }
inditas({kulcs: 'h23', cim: 'Stratégiai reakció', leiras: 'Kifizetési táblázat, legjobb válasz, Nash-egyensúly, kevert stratégia és Blotto-játék (23. fejezet).',
  nezetek: {
    K20: {cim: 'Pályázati verseny és Blotto', alap: {N: 10, K: 6, c: 1, sajat: [2, 2, 2], gep: 6, mult: []},
      tipp: {kerdes: 'Három fronton, 6–6 egységgel melyik a legerősebb tiszta elosztás?', opciok: ['(2; 2; 2)', '(3; 3; 0)', '(4; 2; 0)', 'nincs legerősebb'], valasz: () => 'Nincs: minden tiszta elosztásnak van ellenszere (a nyerés nem tranzitív), ezért az egyensúly kevert stratégia.'},
      fn(t, S, ment) { const d1 = doboz(t, 'Pályázati verseny'), d2 = doboz(t, 'Blotto: játék a gép ellen');
        const v1 = el('div', {class: 'racs'}), k1 = el('div'); d1.append(v1, k1);
        csuszka(v1, 'Nagy pályázat kerete (M Ft)', 4, 20, 1, S.N, v => { S.N = v; ment(); r1(); }); csuszka(v1, 'Kis pályázat kerete (M Ft)', 1, 15, 1, S.K, v => { S.K = v; ment(); r1(); }); csuszka(v1, 'Az ütközés többletköltsége', 0, 5, 0.5, S.c, v => { S.c = v; ment(); r1(); }, v => f2(v, 1));
        function r1() { const A = [[S.N / 2 - S.c, S.N], [S.K, S.K / 2 - S.c]], ny = ['N', 'K']; const tiszta = []; [0, 1].forEach(i => [0, 1].forEach(j => { if (A[i][j] >= A[1 - i][j] && A[j][i] >= A[1 - j][i]) tiszta.push(`(${ny[i]}; ${ny[j]})`); }));
          const den = A[0][0] - A[0][1] - A[1][0] + A[1][1], q = den ? (A[1][1] - A[0][1]) / den : NaN, ev = A[0][0] * q + A[0][1] * (1 - q);
          k1.innerHTML = tablaHTML(['saját \\ versenytárs', 'nagy (N)', 'kis (K)'], [['nagy (N)', `${f2(A[0][0], 1)} ; ${f2(A[0][0], 1)}`, `${f2(A[0][1], 1)} ; ${f2(A[1][0], 1)}`], ['kis (K)', `${f2(A[1][0], 1)} ; ${f2(A[0][1], 1)}`, `${f2(A[1][1], 1)} ; ${f2(A[1][1], 1)}`]]) +
            `<p>Tiszta Nash-egyensúly: <b>${tiszta.join(', ') || 'nincs'}</b></p>` + (q > 0 && q < 1 ? `<p>Kevert egyensúly: q* = <b>${f2(q, 3)}</b> valószínűséggel nagy pályázat, várható kifizetés ${f2(ev, 2)}; ütközés esélye ${szazalek(q * q + (1 - q) * (1 - q))}.</p>` : '<p>Nincs belső kevert egyensúly (domináns stratégia van).</p>'); }
        r1();
        const v2 = el('div'), k2 = el('div'); d2.append(v2, k2); const g = el('div', {class: 'racs'}); v2.append(g);
        [0, 1, 2].forEach(i => mezo(g, (i + 1) + '. front', S.sajat[i], v => { S.sajat[i] = Math.max(0, Math.round(v || 0)); ment(); r2(); }));
        csuszka(v2, 'A gép erőforrása (a tiéd 6)', 3, 9, 1, S.gep, v => { S.gep = v; ment(); r2(); });
        const jb = el('button', {}, 'Játék: a gép kevert stratégiával válaszol'); jb.onclick = () => { if (S.sajat.reduce((a, b) => a + b, 0) !== 6) return; const G = eloszt(S.gep); const gs = S.gep === 6 ? kevert([[4, 2, 0], [0, 4, 2], [2, 0, 4]])[0] : G[Math.floor(Math.random() * G.length)];
          S.mult.unshift([S.sajat.slice(), gs, nyer(S.sajat, gs)]); S.mult = S.mult.slice(0, 8); ment(); r2(); }; v2.append(jb);
        function r2() { const o = S.sajat.reduce((a, b) => a + b, 0); if (o !== 6) { k2.innerHTML = `<p class="hiba">Az elosztásod összege ${o}, nem 6: a keretnél több vagy kevesebb erőforrást nem használhatsz.</p>`; return; }
          const G = eloszt(S.gep), le = G.filter(gs => nyer(S.sajat, gs) === -1);
          k2.innerHTML = `<p>A (${S.sajat.join('; ')}) elosztást a gép ${S.gep} egységgel <b>${le.length}</b> módon győzheti le, például: ${le.slice(0, 4).map(x => '(' + x.join('; ') + ')').join(', ') || '–'}.</p>` +
            (S.mult.length ? tablaHTML(['Te', 'Gép', 'Eredmény'], S.mult.map(([a, b, r]) => ['(' + a.join('; ') + ')', '(' + b.join('; ') + ')', r > 0 ? '<span class="ok">nyertél</span>' : r < 0 ? '<span class="hiba">vesztettél</span>' : 'döntetlen'])) : '') +
            '<p class="megj">6–6 egységnél egy egyensúlyi kevert stratégia: (4; 2; 0), (0; 4; 2) és (2; 0; 4) egyenként 1/3 valószínűséggel. A gép ezt játssza.</p>'; }
        r2(); }},
  }});
