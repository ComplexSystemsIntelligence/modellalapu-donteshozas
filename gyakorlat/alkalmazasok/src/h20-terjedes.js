// H20 – Terjedés és megerősítés (F20): perkoláció, SIS, küszöbmodell, álló ováció, Pólya-urna, Bass-görbe, elfogadói csoportok, hype
inditas({kulcs: 'h20', cim: 'Terjedés és megerősítés', leiras: 'Perkoláció, fertőzési modellek, küszöbkaszkád, álló ováció, útfüggőség, diffúzió és technológiai várakozások (21. és 6. fejezet).',
  nezetek: {
    K18: {cim: 'Perkoláció, SIS, küszöb, urna', alap: {mod: 'perk', s: 0.55, beta: 0.3, gamma: 0.1, kusz: 'egyenletes', mag: 1, futas: 0},
      tipp: {kerdes: 'Egy négyzetrácson mekkora sűrűség felett ér át nagy valószínűséggel a terjedés a rács egyik oldalától a másikig?', egyseg: 'sűrűség (0–1)', valasz: () => 'Kb. 0,59 (a négyzetrácsos csúcsperkoláció kritikus küszöbe ≈ 0,593); a küszöb közelében az átérés valószínűsége hirtelen ugrik.'},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, m);
        valaszto(vez, 'Nézet', [['perk', 'perkoláció'], ['sis', 'SIS-fertőzés'], ['kusz', 'küszöbmodell (Granovetter)'], ['urna', 'Pólya-urna']], S.mod, v => { S.mod = v; ment(); epit(); });
        const p = el('div'); vez.append(p);
        function epit() { p.innerHTML = '';
          if (S.mod === 'perk') csuszka(p, 'Sűrűség', 0.3, 0.9, 0.01, S.s, v => { S.s = v; ment(); rajz(); }, v => f2(v, 2));
          if (S.mod === 'sis') { csuszka(p, 'Fertőzési ráta β', 0, 1, 0.01, S.beta, v => { S.beta = v; ment(); rajz(); }, v => f2(v, 2)); csuszka(p, 'Gyógyulási ráta γ', 0.01, 1, 0.01, S.gamma, v => { S.gamma = v; ment(); rajz(); }, v => f2(v, 2)); }
          if (S.mod === 'kusz') valaszto(p, 'Küszöbeloszlás (100 fő)', [['egyenletes', '0, 1, 2, …, 99'], ['hiany', 'ugyanez, de az 1-es küszöbű ember 2-es']], S.kusz, v => { S.kusz = v; ment(); rajz(); });
          if (S.mod === 'urna') { const b = el('button', {}, 'Öt új futás'); b.onclick = () => { S.mag++; ment(); rajz(); }; p.append(b); }
          rajz(); }
        function rajz() { const r = rng(1000 + S.mag);
          if (S.mod === 'perk') { const N = 40; let at = 0; const F = 60; let grid;
            for (let f = 0; f < F; f++) { grid = Array.from({length: N}, () => Array.from({length: N}, () => r() < S.s)); const L = grid.map(row => row.map(() => false)); const q = [];
              for (let j = 0; j < N; j++) if (grid[0][j]) { L[0][j] = true; q.push([0, j]); }
              while (q.length) { const [i, j] = q.pop(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const x = i + a, y = j + b; if (x >= 0 && y >= 0 && x < N && y < N && grid[x][y] && !L[x][y]) { L[x][y] = true; q.push([x, y]); } }); }
              if (L[N - 1].some(Boolean)) at++; if (f === 0) { let s = `<svg viewBox="0 0 ${N * 8} ${N * 8}" width="100%" style="max-width:320px">`; grid.forEach((row, i) => row.forEach((c, j) => { s += `<rect x="${j * 8}" y="${i * 8}" width="7.5" height="7.5" fill="${L[i][j] ? '#00B0B9' : c ? '#A9C4DE' : '#F1F2F4'}"/>`; })); ki.innerHTML = s + '</svg>'; } }
            m.innerHTML = `<p>Az első rács: türkiz = a felső sorból elérhető foglalt cellák. ${F} rácsból <b>${at}</b> esetben ért át a terjedés (${szazalek(at / F, 0)}).</p>`; }
          if (S.mod === 'sis') { let I = 0.01; const pts = [[0, I]]; for (let d = 1; d <= 200; d++) { I = I + S.beta * I * (1 - I) - S.gamma * I; pts.push([d, I]); }
            vonaldiagram(ki, {sorok: [{nev: 'fertőzött arány', pontok: pts}], xcimke: 'nap', ycimke: 'arány', ymin: 0, ymax: 1, mag: 260});
            m.innerHTML = `<p>R₀ = β/γ = <b>${f2(S.beta / S.gamma, 2)}</b>. ${S.beta > S.gamma ? 'Endémiás egyensúly: 1 − γ/β = ' + f2(1 - S.gamma / S.beta, 3) : 'R₀ ≤ 1: a fertőzés kihal.'}</p>`; }
          if (S.mod === 'kusz') { const k = Array.from({length: 100}, (_, i) => i); if (S.kusz === 'hiany') k[1] = 2; let n = 0, prev = -1; const pts = [[0, 0]]; while (n !== prev) { prev = n; n = k.filter(x => x <= n).length; pts.push([pts.length, n]); }
            vonaldiagram(ki, {sorok: [{nev: 'csatlakozók száma', pontok: pts}], xcimke: 'kör', ycimke: 'fő', ymin: 0, ymax: 100, mag: 240});
            m.innerHTML = `<p>Végeredmény: <b>${n}</b> fő csatlakozik a 100-ból. ${n < 100 ? 'Egyetlen küszöb megváltozása megállította a kaszkádot – az egyéni átlagok szinte azonosak, a kimenet mégis teljesen más.' : 'Teljes kaszkád.'}</p>`; }
          if (S.mod === 'urna') { const sor = []; for (let f = 0; f < 5; f++) { let a = 1, b = 1; const p2 = [[0, 0.5]]; for (let i = 1; i <= 300; i++) { if (r() < a / (a + b)) a++; else b++; p2.push([i, a / (a + b)]); } sor.push({nev: (f + 1) + '. futás', pontok: p2}); }
            vonaldiagram(ki, {sorok: sor, xcimke: 'húzás', ycimke: 'piros golyók aránya', ymin: 0, ymax: 1, mag: 260}); m.innerHTML = '<p>Azonos szabály, azonos kezdet, mégis más végállapot: a korai véletlen események tartósan rögzülnek (útfüggőség). A határarány egyenletes eloszlású.</p>'; } }
        epit(); }},
    D40b: {cim: 'Diffúziós görbék', alap: {p: 0.03, q: 0.38, m: 1000},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div', {class: 'diagram'}), k2 = el('div', {class: 'diagram'}), mm = el('div'); t.append(vez, ki, k2, mm);
        csuszka(vez, 'Külső hatás (innováció) p', 0.001, 0.1, 0.001, S.p, v => { S.p = v; ment(); rajz(); }, v => f2(v, 3)); csuszka(vez, 'Utánzás q', 0, 1, 0.01, S.q, v => { S.q = v; ment(); rajz(); }, v => f2(v, 2));
        function rajz() { let N = 0; const uj = [], kum = []; for (let tt = 1; tt <= 30; tt++) { const n = (S.p + S.q * N / S.m) * (S.m - N); N += n; uj.push([tt, n]); kum.push([tt, N]); }
          vonaldiagram(ki, {sorok: [{nev: 'új elfogadók / időszak', pontok: uj}], xcimke: 'időszak', ycimke: 'fő', ymin: 0, mag: 220}); vonaldiagram(k2, {sorok: [{nev: 'kumulált elfogadók', pontok: kum, szin: '#3E8E63'}], xcimke: 'időszak', ycimke: 'fő', ymin: 0, ymax: S.m, mag: 220});
          mm.innerHTML = `<p>A folytonos Bass-modell csúcsa: t* = ln(q/p)/(p+q) = <b>${S.q > S.p ? f2(Math.log(S.q / S.p) / (S.p + S.q), 2) : '0 (nincs belső csúcs)'}</b> időszak.</p>`; }
        rajz(); }},
    D40a: {cim: 'Elfogadói csoportok', alap: {ig: {ujdonsag: 8, ar: 4, referencia: 3, kiszamithato: 4}},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div'); t.append(vez, ki); const N = {ujdonsag: 'újdonság', ar: 'ár', referencia: 'referenciák', kiszamithato: 'kiszámíthatóság'};
        t.prepend(el('p', {}, 'Állítsd be, mennyire teljesíti a termék az egyes igényeket (0–10).'));
        Object.keys(N).forEach(k => csuszka(vez, N[k], 0, 10, 1, S.ig[k], v => { S.ig[k] = v; ment(); rajz(); }));
        const CS = [['innovátorok', 2.5, {ujdonsag: 6}], ['korai elfogadók', 13.5, {ujdonsag: 5, referencia: 2}], ['korai többség', 34, {ar: 6, referencia: 6, kiszamithato: 6}], ['késői többség', 34, {ar: 7, referencia: 7, kiszamithato: 7}], ['lemaradók', 16, {ar: 9, kiszamithato: 9}]];
        function rajz() { let ossz = 0, akad = null; const sor = CS.map(([n, a, f]) => { const ok = Object.entries(f).every(([k, v]) => S.ig[k] >= v); if (ok && !akad) ossz += a; if (!ok && !akad) akad = n; return [n, a + '%', Object.entries(f).map(([k, v]) => `${N[k]} ≥ ${v}`).join(', '), ok ? '<span class="ok">elfogadja</span>' : '<span class="hiba">nem fogadja el</span>']; });
          ki.innerHTML = tablaHTML(['Csoport', 'Arány', 'Feltétel', 'Állapot'], sor) + `<p>Elérhető piac (az első akadályig): <b>${f2(ossz, 1)}%</b>${akad === 'korai többség' ? ' – a terjedés a „szakadéknál” megakad: a korai többségnek referenciák és kiszámíthatóság kellenek.' : ''}</p>`; }
        rajz(); }},
    D26: {cim: 'Várakozás és használat', alap: {nar: 'gyors'},
      fn(t, S, ment) { const vez = el('div'), ki = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, m);
        valaszto(vez, 'Várakozási narratíva', [['gyors', '„két éven belül mindenki ezt használja”'], ['lassu', '„fokozatos, ágazatonkénti terjedés”']], S.nar, v => { S.nar = v; ment(); rajz(); });
        function rajz() { const fig = [], hasz = []; for (let h = 0; h <= 40; h++) { const c = S.nar === 'gyors' ? 8 : 14; fig.push([h, 100 * Math.exp(-((h - c) ** 2) / 30) + 25 / (1 + Math.exp(-(h - 26) / 4))]); hasz.push([h, 60 / (1 + Math.exp(-(h - 24) / 4.5))]); }
          vonaldiagram(ki, {sorok: [{nev: 'figyelem (keresések, hírek)', pontok: fig}, {nev: 'tényleges használat (%)', pontok: hasz, szin: '#3E8E63'}], xcimke: 'negyedév', ycimke: 'index', ymin: 0, mag: 260});
          m.innerHTML = '<p>A figyelem csúcsa korán jön, a tényleges használat később és lassabban nő. Megkülönböztető adatok: aktív felhasználók, ismételt használat, megújított szerződések – nem a hírek száma. A figyelem alapján hozott beruházási döntés a csúcson túlzott, a mélyponton túl óvatos lehet.</p><p class="megj">Szemléltető görbék, nem empirikus adat.</p>'; }
        rajz(); }},
    K37: {cim: 'Álló ováció', alap: {q: 0.55, sd: 0.15, kusz: 0.6, X: 0.5, mely: 4, vip: 0, mag: 1},
      tipp: {kerdes: 'Ugyanaz az előadás, ugyanaz a 240 fős közönség. Hogyan változik a végén állók aránya, ha az első sor közepén nyolc díszvendég azonnal feláll?', opciok: ['alig változik', 'néhány százalékponttal nő', 'nagyjából a duplájára nő'],
        valasz: () => 'Nagyjából a duplájára nő: a tankönyv negyven véletlen közönségének átlagában díszvendégek nélkül a végén 32%, nyolc díszvendéggel 66% áll, pedig ők a közönség alig több mint 3%-át teszik ki (az alkalmazás saját véletlen közönségeivel hasonló arányt kapsz). Akit sokan látnak, annak a döntése aránytalanul sokat számít.'},
      fn(t, S, ment) {
        const vez = el('div', {class: 'racs'}), gs = el('div', {class: 'gombsor'}), cv = el('div'), m = el('div'), m2 = el('div'); t.append(vez, gs, cv, m, m2);
        csuszka(vez, 'Az előadás minősége, q', 0.3, 0.8, 0.01, S.q, v => { S.q = v; ment(); uj(); }, v => f2(v, 2));
        csuszka(vez, 'A benyomások szórása', 0, 0.3, 0.01, S.sd, v => { S.sd = v; ment(); uj(); }, v => f2(v, 2));
        csuszka(vez, 'Felállási küszöb', 0.3, 0.9, 0.01, S.kusz, v => { S.kusz = v; ment(); uj(); }, v => f2(v, 2));
        csuszka(vez, 'Igazodási küszöb (a látottak hány százaléka)', 0.5, 0.9, 0.05, S.X, v => { S.X = v; ment(); uj(); }, v => szazalek(v, 0));
        csuszka(vez, 'Látótávolság (ennyi sorral előrébb lát)', 1, 11, 1, S.mely, v => { S.mely = v; ment(); uj(); });
        csuszka(vez, 'Díszvendégek az első sor közepén', 0, 20, 1, S.vip, v => { S.vip = v; ment(); uj(); });
        const R = 12, C = 20, W = 640, H = 350, vas = vaszon(cv, W, H), ctx = vas.getContext('2d');
        let all = [], kezdo = [], lepesek = 0;
        function kozonseg(mag, vip) { const r = rng(100 + mag), a = []; for (let i = 0; i < R; i++) { const sor = []; for (let j = 0; j < C; j++) sor.push(S.q + S.sd * normalis(r) > S.kusz); a.push(sor); }
          const k = Math.floor((C - vip) / 2); for (let j = k; j < k + vip; j++) a[0][j] = true; return a; }
        function lep(a) { const u = a.map(s => s.slice()); let valt = false;
          for (let r = 1; r < R; r++) for (let c = 0; c < C; c++) { let n = 0, s = 0; for (let rr = Math.max(0, r - S.mely); rr < r; rr++) for (let cc = 0; cc < C; cc++) if (Math.abs(cc - c) <= r - rr) { n++; if (a[rr][cc]) s++; }
            const f = s / n; if (f > S.X && !a[r][c]) { u[r][c] = true; valt = true; } else if (f < 1 - S.X && a[r][c]) { u[r][c] = false; valt = true; } }
          return [u, valt]; }
        const arany = a => a.flat().filter(Boolean).length / (R * C);
        function uj() { animacioLeallit(); ind.textContent = '▶ Taps!'; all = kozonseg(S.mag, S.vip); kezdo = all.map(s => s.slice()); lepesek = 0; rajz(); szoveg(); }
        function rajz() {
          ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#1B3A57'; ctx.fillRect(120, 6, 400, 16); ctx.fillStyle = '#fff'; ctx.font = '12px sans-serif'; ctx.fillText('SZÍNPAD', 295, 18);
          const k = Math.floor((C - S.vip) / 2);
          for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const x = 28 + c * 29.5, y = 44 + r * 23.5, vip = r === 0 && c >= k && c < k + S.vip;
            ctx.fillStyle = vip ? '#00B0B9' : all[r][c] ? (kezdo[r][c] ? '#285780' : '#7FA7CF') : (kezdo[r][c] ? '#F4C7A6' : '#E3E7EC');
            if (all[r][c]) { ctx.fillRect(x - 7, y - 10, 14, 20); } else { ctx.beginPath(); ctx.arc(x, y + 3, 7, 0, 2 * Math.PI); ctx.fill(); } }
          ctx.fillStyle = '#4b5563'; ctx.font = '11px sans-serif'; ctx.fillText('téglalap: áll · kör: ül · sötétkék: saját benyomása alapján állt fel · világoskék: később állt fel', 8, H - 22); ctx.fillText('halvány narancs: később leült · türkiz: díszvendég', 8, H - 7); }
        function szoveg() { m.innerHTML = `<p>Kezdetben a nézők <b>${szazalek(arany(kezdo), 0)}</b>-a áll, most <b>${szazalek(arany(all), 0)}</b>-a (${lepesek} körülnézés után).</p>`; }
        const ind = gomb(gs, '▶ Taps!', () => { if (fut()) { animacioLeallit(); ind.textContent = '▶ Taps!'; return; } ind.textContent = '❚❚ Megállítás';
          animacio(() => { const [u, valt] = lep(all); all = u; lepesek++; rajz(); szoveg(); if (!valt || lepesek > 60) { animacioLeallit(); ind.textContent = '▶ Taps!'; m.insertAdjacentHTML('beforeend', '<p class="megj">A közönség megnyugodott: senki sem vált tovább.</p>'); } }, 450); });
        gomb(gs, 'Új közönség', () => { S.mag = (S.mag || 1) + 1; ment(); uj(); }, 'masodlagos');
        gomb(gs, '40 véletlen közönség: díszvendégekkel és nélkülük', () => {
          const eredm = v => { let k0 = 0, k1 = 0, teljes = 0; for (let mg = 0; mg < 40; mg++) { let a = kozonseg(1000 + mg, v); k0 += arany(a); for (let i = 0; i < 60; i++) { const [u, valt] = lep(a); a = u; if (!valt) break; } const f = arany(a); k1 += f; if (f > 0.9) teljes++; } return [k0 / 40, k1 / 40, teljes]; };
          const v = Math.max(S.vip, 8), a = eredm(0), b = eredm(v);
          m2.innerHTML = tablaHTML(['', 'kezdetben áll', 'a végén áll', 'teljes ováció (90% fölött)'], [['díszvendégek nélkül', szazalek(a[0], 0), szazalek(a[1], 0), a[2] + ' / 40'], [v + ' díszvendéggel', szazalek(b[0], 0), szazalek(b[1], 0), b[2] + ' / 40']], {szam: [1, 2, 3]}) +
            '<p class="megj">Ugyanazok a beállítások, negyven véletlen közönség. A díszvendégek a közönség kis részét teszik ki, de mindenki látja őket.</p>'; }, 'masodlagos');
        uj(); }},
  }});
