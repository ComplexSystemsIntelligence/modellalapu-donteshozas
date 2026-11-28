// H23 – Stratégiai reakció (F23): pályázati játék, Blotto és szépségverseny-játék
function eloszt(n, f = 3) { const L = []; for (let a = 0; a <= n; a++) for (let b = 0; b <= n - a; b++) L.push([a, b, n - a - b]); return L; }
function nyer(s, t) { const w = s.filter((x, i) => x > t[i]).length, l = s.filter((x, i) => x < t[i]).length; return w > l ? 1 : w < l ? -1 : 0; }
inditas({kulcs: 'h23', cim: 'Stratégiai reakció', leiras: 'Kifizetési táblázat, legjobb válasz, Nash-egyensúly, kevert stratégia, Blotto-játék és szépségverseny-játék (23. fejezet).',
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
    K40: {cim: 'Szépségverseny-játék', alap: {p: 2 / 3, tau: 1.5, N: 50, korok: 8, sajat: 33, mag: 1},
      tipp: {kerdes: 'Mindenki 0 és 100 közötti számot ír fel; az nyer, akinek a száma a legközelebb van az összes szám átlagának kétharmadához. Mennyi lesz szerinted a nyerő szám az első körben?', egyseg: 'szám',
        valasz: () => 'A Nash-egyensúly 0, de az emberek átlagosan másfél lépést gondolnak előre: a kognitív hierarchia modell szerint az átlag kb. 33,5, a nyerő szám kb. 22. Nagel kísérleteiben a tippek 33 és 22 körül sűrűsödtek, ismétléskor pedig a nulla felé csúsztak.'},
      fn(t, S, ment) {
        const vez = el('div', {class: 'racs'}), gs = el('div', {class: 'gombsor'}), ki = el('div', {class: 'diagram'}), ki2 = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, gs, ki, ki2, m);
        csuszka(vez, 'Szorzó, p (a cél az átlag p-szerese)', 0.3, 1.3, 0.01, S.p, v => { S.p = v; ment(); rajz(); }, v => f2(v, 2));
        csuszka(vez, 'Átlagos gondolkodási mélység, τ (lépés)', 0, 4, 0.1, S.tau, v => { S.tau = v; ment(); rajz(); }, v => f2(v, 1));
        csuszka(vez, 'Játékosok száma', 10, 200, 10, S.N, v => { S.N = v; ment(); rajz(); });
        csuszka(vez, 'Körök száma', 2, 15, 1, S.korok, v => { S.korok = v; ment(); rajz(); });
        csuszka(vez, 'A te tipped az első körben', 0, 100, 1, S.sajat, v => { S.sajat = v; ment(); rajz(); });
        gomb(gs, 'Új csoport (új véletlen játékosok)', () => { S.mag = (S.mag || 1) + 1; ment(); rajz(); }, 'masodlagos');
        function ch() { const K = 12, f = []; let fk = Math.exp(-S.tau); for (let k = 0; k < K; k++) { f.push(fk); fk *= S.tau / (k + 1); } const sf = f.reduce((a, b) => a + b, 0); for (let k = 0; k < K; k++) f[k] /= sf;
          const g = [50]; for (let k = 1; k < K; k++) { let s = 0, w = 0; for (let h = 0; h < k; h++) { s += f[h] * g[h]; w += f[h]; } g.push(Math.min(100, S.p * s / w)); } return {f, g, atl: f.reduce((a, x, k) => a + x * g[k], 0)}; }
        function rajz() {
          const {f, g, atl} = ch(), r = rng(500 + S.mag), cum = f.map((x, k) => f.slice(0, k + 1).reduce((a, b) => a + b, 0));
          let tippek = []; for (let i = 0; i < S.N - 1; i++) { const u = r(); let k = cum.findIndex(c => u <= c); if (k < 0) k = f.length - 1; tippek.push(k === 0 ? 100 * r() : Math.min(100, g[k] * Math.exp(0.15 * normalis(r)))); }
          tippek.push(S.sajat);
          const korok = []; for (let kr = 0; kr < S.korok; kr++) { const a = tippek.reduce((x, y) => x + y, 0) / tippek.length; korok.push({a, cel: S.p * a, t: tippek}); tippek = tippek.map(() => Math.min(100, S.p * a * Math.exp(0.25 * normalis(r)))); }
          const k1 = korok[0], tav = k1.t.map(x => Math.abs(x - k1.cel)), nyero = k1.t[tav.indexOf(Math.min(...tav))], hely = 1 + tav.filter(d => d < Math.abs(S.sajat - k1.cel)).length;
          hisztogram(ki, k1.t, {min: 0, max: 100, n: 25, xcimke: '1. kör tippjei', mag: 240, jelolok: [{x: k1.a, szin: '#E07B39', felirat: 'átlag ' + f2(k1.a, 1)}, {x: k1.cel, szin: '#3E8E63', felirat: 'cél ' + f2(k1.cel, 1)}, {x: S.sajat, szin: '#B83A3A', felirat: 'te'}]});
          vonaldiagram(ki2, {sorok: [{nev: 'átlag', pontok: korok.map((k, i) => [i + 1, k.a])}, {nev: 'cél (az átlag p-szerese)', pontok: korok.map((k, i) => [i + 1, k.cel]), szin: '#3E8E63', szaggatott: true}], xcimke: 'kör', ycimke: 'tipp', ymin: 0, ymax: 100, xmin: 1, xmax: S.korok, mag: 240});
          const ne = S.p < 1 ? '0' : S.p > 1 ? '100' : 'bármely közös szám';
          m.innerHTML = tablaHTML(['gondolkodási szint', '0.', '1.', '2.', '3.', '4.', '5.'], [['tipp', ...g.slice(0, 6).map(x => f2(x, 1))], ['arány a csoportban', ...f.slice(0, 6).map(x => szazalek(x, 0))]], {szam: [1, 2, 3, 4, 5, 6]}) +
            `<p>A kognitív hierarchia modell szerint az átlag <b>${f2(atl, 1)}</b>, a cél ${f2(S.p * atl, 1)}. A szimulált első körben az átlag ${f2(k1.a, 1)}, a cél <b>${f2(k1.cel, 1)}</b>, a nyerő tipp ${f2(nyero, 1)}. A te tipped (${S.sajat}) a(z) <b>${hely}.</b> helyen végzett a ${S.N} játékos közül.</p>` +
            `<p>Nash-egyensúly: ${ne}. ${S.p < 1 ? `Az ismételt játékban a cél körről körre csökken: ${S.korok}. körben már csak ${f2(korok[korok.length - 1].cel, 1)} (versenyfutás a mélypont felé).` : S.p > 1 ? 'Ha p > 1, a tippek felfelé csúsznak a 100 felé.' : ''}</p>` +
            '<p class="megj">A 0. szintű játékos véletlenszerűen tippel, a k-adik szintű az alacsonyabb szintek keverékére ad legjobb választ (Camerer, Ho és Chong modellje). A második körtől mindenki az előző kör átlagának p-szeresét tippeli, egyéni eltéréssel.</p>'; }
        rajz(); }},
  }});
