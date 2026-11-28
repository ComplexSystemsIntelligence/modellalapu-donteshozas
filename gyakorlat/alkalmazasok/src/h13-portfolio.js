// H13 – Portfólióválasztó (F13): teljes felsorolás, Pareto-front, súlyozott összeg és epszilon-korlát
const PP = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8'], PK = [3, 4, 2, 5, 1, 3, 4, 2], PO = [5, 4, 3, 6, 2, 3, 5, 2], PE = [8, 10, 6, 14, 3, 7, 11, 5], PF = [4, 5, 2, 8, 1, 6, 7, 3];
function csomagok(S) { const L = []; for (let m = 0; m < 256; m++) { const x = PP.map((_, i) => (m >> i) & 1);
  const k = x.reduce((s, v, i) => s + v * PK[i], 0), o = x.reduce((s, v, i) => s + v * PO[i], 0); const ok = k <= S.kK && o <= S.kO && (!S.fugg || x[3] <= x[1]) && (!S.kiz || x[0] + x[6] <= 1);
  L.push({x, nev: PP.filter((_, i) => x[i]).join('+') || '–', k, o, e: x.reduce((s, v, i) => s + v * PE[i], 0), f: x.reduce((s, v, i) => s + v * PF[i], 0), ok}); } return L; }
function front(L) { return L.filter(a => !L.some(b => b.e >= a.e && b.f >= a.f && (b.e > a.e || b.f > a.f))); }
inditas({kulcs: 'h13', cim: 'Portfólióválasztó', leiras: 'Portfólióválasztás a CASE03 nyolc projektjével (Pareto-front, súlyozott összeg, epszilon-korlát), lineáris programozás grafikusan és a magyar módszer lépésenként (13. fejezet).',
  nezetek: {
    K11: {cim: 'Csomagok és Pareto-front', alap: {kK: 12, kO: 15, fugg: true, kiz: true, w: 0.5, eps: 18},
      tipp: {kerdes: 'A 256 lehetséges csomagból hány megengedett a két keret és a két szabály mellett?', egyseg: 'darab', valasz: () => csomagok({kK: 12, kO: 15, fugg: true, kiz: true}).filter(c => c.ok).length + ' csomag; a legnagyobb eredményű P2+P3+P4+P5 (33; 16).'},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div'), dg = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, dg, m);
        csuszka(vez, 'Költségkeret', 4, 24, 1, S.kK, v => { S.kK = v; ment(); rajz(); }); csuszka(vez, 'Munkaórakeret', 4, 30, 1, S.kO, v => { S.kO = v; ment(); rajz(); });
        jelolo(vez, 'P4 csak P2-vel', S.fugg, v => { S.fugg = v; ment(); rajz(); }); jelolo(vez, 'P1 és P7 kizárja egymást', S.kiz, v => { S.kiz = v; ment(); rajz(); });
        csuszka(vez, 'Súlyozott összeg: az eredmény súlya', 0, 1, 0.05, S.w, v => { S.w = v; ment(); rajz(); }, v => f2(v, 2)); csuszka(vez, 'Epszilon-korlát: fenntarthatóság legalább', 0, 25, 1, S.eps, v => { S.eps = v; ment(); rajz(); });
        function rajz() { const L = csomagok(S), M = L.filter(c => c.ok), F = front(M).sort((a, b) => a.e - b.e);
          const ws = M.reduce((b, c) => (S.w * c.e / 33 + (1 - S.w) * c.f / 19 > S.w * b.e / 33 + (1 - S.w) * b.f / 19 ? c : b), M[0] || {});
          const ep = M.filter(c => c.f >= S.eps).reduce((b, c) => (!b || c.e > b.e || (c.e === b.e && c.f > b.f)) ? c : b, null);
          ki.innerHTML = `<p><b>${M.length}</b> megengedett csomag a 256-ból · Pareto-front: <b>${F.length}</b> pont: ${F.map(c => `(${c.e}; ${c.f})`).join(' ')}</p>`;
          pontdiagram(dg, {xmin: 0, xmax: 40, ymin: 0, ymax: 26, xcimke: 'eredményérték', ycimke: 'fenntarthatósági hozzájárulás', mag: 340,
            pontok: M.map(c => ({x: c.e, y: c.f, r: 3.5, szin: '#A9C4DE'})).concat(F.map(c => ({x: c.e, y: c.f, r: 6, szin: '#3E8E63'}))).concat(ws ? [{x: ws.e, y: ws.f, r: 8, szin: '#285780', nev: 'súlyozott'}] : []).concat(ep ? [{x: ep.e, y: ep.f, r: 8, szin: '#E07B39', nev: 'ε-korlát'}] : []),
            vonalak: [{x1: 0, y1: S.eps, x2: 40, y2: S.eps, szaggatott: true, szin: '#E07B39'}]});
          m.innerHTML = tablaHTML(['Módszer', 'Csomag', 'Költség', 'Óra', 'Eredmény', 'Fenntarthatóság'], [['súlyozott összeg', ws.nev, ws.k, ws.o, ws.e, ws.f], ['ε-korlát', ep ? ep.nev : 'nincs megoldás', ep ? ep.k : '–', ep ? ep.o : '–', ep ? ep.e : '–', ep ? ep.f : '–']]) +
            '<p class="megj">A súlyozott összeg csak a front konvex burkán fekvő (támogatott) pontokat találja meg; az epszilon-korlát a nem támogatott pontokat is.</p>'; }
        rajz(); }},
    K27: {cim: 'Lineáris programozás grafikusan', alap: {c1: 3, c2: 2, b1: 100, b2: 80, b3: 40},
      tipp: {kerdes: 'Nóra pékségében egy kenyértétel 3, egy csigatétel 2 ezer Ft fedezetet hoz; a sütő 100 egységet bír (kenyér 2, csiga 1), a munkaidő 80 óra (tételenként 1), kovász 40 kenyértételre jut. Hány kenyér- és csigatételt érdemes sütni?', egyseg: 'kenyér; csiga',
        valasz: () => '20 kenyér- és 60 csigatétel, napi 180 ezer Ft fedezettel. A sütő és a munkaidő szűk (árnyékáruk 1-1 ezer Ft), a kovász nem (20 tétel tartalék, árnyékára 0).'},
      fn(t, S, ment) {
        const vez = el('div', {class: 'racs'}), ki = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, m);
        csuszka(vez, 'Kenyér fedezete (ezer Ft/tétel)', 0.5, 6, 0.1, S.c1, v => { S.c1 = v; ment(); rajz(); }, v => f2(v, 1));
        csuszka(vez, 'Csiga fedezete (ezer Ft/tétel)', 0.5, 6, 0.1, S.c2, v => { S.c2 = v; ment(); rajz(); }, v => f2(v, 1));
        csuszka(vez, 'Sütőkapacitás (egység/nap)', 40, 160, 1, S.b1, v => { S.b1 = v; ment(); rajz(); });
        csuszka(vez, 'Munkaidő (óra/nap)', 30, 120, 1, S.b2, v => { S.b2 = v; ment(); rajz(); });
        csuszka(vez, 'Kovászkeret (kenyértétel/nap)', 5, 80, 1, S.b3, v => { S.b3 = v; ment(); rajz(); });
        const A = [[2, 1], [1, 1], [1, 0]], NEV = ['sütő', 'munkaidő', 'kovász'];
        function csucsok(b) {
          const L = [[2, 1, b[0]], [1, 1, b[1]], [1, 0, b[2]], [1, 0, 0], [0, 1, 0]], P = [];
          for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
            const [a1, b1, c1] = L[i], [a2, b2, c2] = L[j], d = a1 * b2 - a2 * b1; if (Math.abs(d) < 1e-12) continue;
            const x = (c1 * b2 - c2 * b1) / d, y = (a1 * c2 - a2 * c1) / d;
            if (x > -1e-9 && y > -1e-9 && A.every((r, k) => r[0] * x + r[1] * y <= b[k] + 1e-9) && !P.some(p => Math.hypot(p[0] - x, p[1] - y) < 1e-9)) P.push([Math.max(0, x), Math.max(0, y)]); }
          const cx = P.reduce((a, p) => a + p[0], 0) / P.length, cy = P.reduce((a, p) => a + p[1], 0) / P.length;
          return P.sort((p, q) => Math.atan2(p[1] - cy, p[0] - cx) - Math.atan2(q[1] - cy, q[0] - cx)); }
        const opt = (b, c) => { let best = null; for (const p of csucsok(b)) { const z = c[0] * p[0] + c[1] * p[1]; if (!best || z > best.z + 1e-9) best = {x: p, z}; } return best; };
        function rajz() {
          const b = [S.b1, S.b2, S.b3], c = [S.c1, S.c2], P = csucsok(b), o = opt(b, c);
          const W = 620, H = 420, mg = {b: 52, j: 16, f: 16, a: 44}, xmax = Math.max(60, S.b3 * 1.15, S.b1 / 2 * 1.1), ymax = Math.max(100, S.b1 * 1.05, S.b2 * 1.05);
          const X = x => mg.b + x / xmax * (W - mg.b - mg.j), Y = y => H - mg.a - y / ymax * (H - mg.a - mg.f);
          let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px">`;
          for (const tv of tengelyLepes(0, ymax, 5)) s += `<line x1="${mg.b}" x2="${W - mg.j}" y1="${Y(tv)}" y2="${Y(tv)}" stroke="#eef1f4"/><text x="${mg.b - 6}" y="${Y(tv) + 4}" font-size="11" text-anchor="end" fill="#4b5563">${fmt(tv)}</text>`;
          for (const tv of tengelyLepes(0, xmax, 6)) s += `<text x="${X(tv)}" y="${H - mg.a + 15}" font-size="11" text-anchor="middle" fill="#4b5563">${fmt(tv)}</text>`;
          s += `<polygon points="${P.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" fill="#E6EEF6" stroke="#285780" stroke-width="2"/>`;
          const vonal = (a1, a2, bb, szin, nev) => { const pts = []; if (a2) { pts.push([0, bb / a2]); pts.push([xmax, (bb - a1 * xmax) / a2]); } else pts.push([bb / a1, 0], [bb / a1, ymax]);
            s += `<line x1="${X(pts[0][0])}" y1="${Y(pts[0][1])}" x2="${X(pts[1][0])}" y2="${Y(pts[1][1])}" stroke="${szin}" stroke-width="1.3"/>`;
            const lx = a2 ? Math.min(xmax * 0.8, bb / a1 * 0.85) : bb / a1, ly = a2 ? (bb - a1 * lx) / a2 : ymax * 0.92; s += `<text x="${X(lx) + 4}" y="${Y(Math.max(ly, 0)) - 4}" font-size="11" fill="${szin}">${nev}</text>`; };
          vonal(2, 1, b[0], '#4F7FAD', 'sütő'); vonal(1, 1, b[1], '#7A5C99', 'munkaidő'); vonal(1, 0, b[2], '#3E8E63', 'kovász');
          if (o) { const z = o.z, x0 = 0, y0 = z / c[1], x1 = Math.min(xmax, z / c[0]), y1 = (z - c[0] * x1) / c[1];
            s += `<line x1="${X(x0)}" y1="${Y(y0)}" x2="${X(x1)}" y2="${Y(y1)}" stroke="#E07B39" stroke-width="2.2"/>`;
            P.forEach(p => { s += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4" fill="#285780"/>`; });
            s += `<circle cx="${X(o.x[0])}" cy="${Y(o.x[1])}" r="7" fill="#E07B39" stroke="#fff" stroke-width="2"/><text x="${X(o.x[0]) + 10}" y="${Y(o.x[1]) - 8}" font-size="12" font-weight="600" fill="#E07B39">optimum (${f2(o.x[0], 1)}; ${f2(o.x[1], 1)})</text>`; }
          s += `<line x1="${mg.b}" x2="${W - mg.j}" y1="${H - mg.a}" y2="${H - mg.a}" stroke="#1B3A57"/><line x1="${mg.b}" x2="${mg.b}" y1="${mg.f}" y2="${H - mg.a}" stroke="#1B3A57"/>`;
          s += `<text x="${(W + mg.b) / 2}" y="${H - 8}" font-size="12" text-anchor="middle" fill="#1B3A57">x₁: kenyér (tétel/nap)</text><text transform="translate(14,${(H - mg.a) / 2}) rotate(-90)" font-size="12" text-anchor="middle" fill="#1B3A57">x₂: csiga (tétel/nap)</text>`;
          ki.innerHTML = s + '</svg>';
          const arnyek = b.map((_, k) => { const bb = b.slice(); bb[k] += 1; return opt(bb, c).z - o.z; });
          const tart = A.map((r, k) => b[k] - (r[0] * o.x[0] + r[1] * o.x[1]));
          m.innerHTML = `<p>Optimum: <b>${f2(o.x[0], 1)}</b> kenyér- és <b>${f2(o.x[1], 1)}</b> csigatétel, fedezet <b>${f2(o.z, 1)}</b> ezer Ft/nap.</p>` +
            tablaHTML(['Erőforrás', 'Felhasználás', 'Kapacitás', 'Tartalék', 'Árnyékár (ezer Ft / egység)'], A.map((r, k) => [NEV[k], f2(r[0] * o.x[0] + r[1] * o.x[1], 1), b[k], f2(tart[k], 1), f2(arnyek[k], 2)]), {szam: [1, 2, 3, 4]}) +
            `<p class="megj">A csúcspontok: ${P.map(p => '(' + f2(p[0], 1) + '; ' + f2(p[1], 1) + ') → ' + f2(c[0] * p[0] + c[1] * p[1], 1)).join(' · ')}</p>` +
            (tart.some(v => v > 1e-6) ? `<p class="ok">A tartalékos erőforrás árnyékára 0: további egysége nem növelné a fedezetet.</p>` : '');
        }
        rajz(); }},
    K26: {cim: 'A magyar módszer lépésenként', alap: {C: [[3, 8, 7, 4], [5, 7, 5, 3], [2, 6, 6, 8], [3, 2, 7, 7]], lepes: 0},
      tipp: {kerdes: 'Négy kollégához (Anna, Bence, Csilla, Dani) négy feladatot kell rendelni; a munkaidők a táblázatban. Mennyi a legkisebb összes munkaidő?', egyseg: 'óra',
        valasz: () => '13 óra: Anna – hívások (4), Bence – adatok (5), Csilla – honlap (2), Dani – hírlevél (2). A mohó kiosztás 19 órát adna.'},
      fn(t, S, ment) {
        const SZ = ['Anna', 'Bence', 'Csilla', 'Dani'], FE = ['honlap', 'hírlevél', 'adatok', 'hívások'], n = 4;
        const be = el('div', {class: 'tablazat'}), gs = el('div', {class: 'gombsor'}), lt = el('div'), m = el('div'); t.append(be, gs, lt, m);
        function bemenet() { be.innerHTML = ''; const T = el('table'); const h = el('tr'); h.append(el('th', {}, 'munkaidő (óra)')); FE.forEach(f => h.append(el('th', {}, f))); T.append(h);
          S.C.forEach((sor, i) => { const tr = el('tr'); tr.append(el('td', {}, SZ[i])); sor.forEach((v, j) => { const inp = el('input', {type: 'number', min: 0, step: 1, style: 'width:4em'}); inp.value = v;
            inp.addEventListener('input', () => { S.C[i][j] = Math.max(0, szam(inp.value)); S.lepes = 0; ment(); rajz(); }); tr.append(el('td', {}, inp)); }); T.append(tr); }); be.append(T); }
        gomb(gs, '⟨ Előző lépés', () => { S.lepes = Math.max(0, S.lepes - 1); ment(); rajz(); }, 'masodlagos');
        gomb(gs, 'Következő lépés ⟩', () => { S.lepes++; ment(); rajz(); });
        gomb(gs, 'Elejére', () => { S.lepes = 0; ment(); rajz(); }, 'masodlagos');
        gomb(gs, 'Alapadatok', () => { S.C = [[3, 8, 7, 4], [5, 7, 5, 3], [2, 6, 6, 8], [3, 2, 7, 7]]; S.lepes = 0; ment(); bemenet(); rajz(); }, 'masodlagos');
        function parositas(Z) { const mr = Array(n).fill(-1), mc = Array(n).fill(-1);
          const prob = (r, lat) => { for (let c = 0; c < n; c++) if (Z[r][c] && !lat[c]) { lat[c] = true; if (mc[c] < 0 || prob(mc[c], lat)) { mr[r] = c; mc[c] = r; return true; } } return false; };
          for (let r = 0; r < n; r++) prob(r, Array(n).fill(false)); return {mr, mc}; }
        function lefedes(Z) { const {mr, mc} = parositas(Z), vr = new Set(), vc = new Set(), st = [];
          for (let r = 0; r < n; r++) if (mr[r] < 0) { vr.add(r); st.push(r); }
          while (st.length) { const r = st.pop(); for (let c = 0; c < n; c++) if (Z[r][c] && !vc.has(c)) { vc.add(c); const r2 = mc[c]; if (r2 >= 0 && !vr.has(r2)) { vr.add(r2); st.push(r2); } } }
          return {sorok: [...Array(n).keys()].filter(r => !vr.has(r)), oszlopok: [...vc], mr}; }
        function lepesek() {
          let M = S.C.map(r => r.slice()); const L = [{cim: 'Kiinduló munkaidő-mátrix', M: M.map(r => r.slice()), sz: '', fs: [], fo: [], val: []}];
          const rmin = M.map(r => Math.min(...r)); M = M.map((r, i) => r.map(v => v - rmin[i]));
          L.push({cim: '1. Sorredukció', M: M.map(r => r.slice()), sz: 'Minden sorból kivontuk a sor legkisebb elemét (' + rmin.join(', ') + '). Minden kiosztás ugyanannyival olcsóbb lett, az optimum helye nem változik.', fs: [], fo: [], val: []});
          const cmin = [...Array(n).keys()].map(j => Math.min(...M.map(r => r[j]))); M = M.map(r => r.map((v, j) => v - cmin[j]));
          L.push({cim: '2. Oszlopredukció', M: M.map(r => r.slice()), sz: 'Minden oszlopból kivontuk az oszlop legkisebb elemét (' + cmin.join(', ') + ').', fs: [], fo: [], val: []});
          for (let k = 0; k < 10; k++) { const lf = lefedes(M.map(r => r.map(v => v === 0))), db = lf.sorok.length + lf.oszlopok.length;
            if (db >= n) { const val = lf.mr.map((c, r) => [r, c]);
              L.push({cim: 'Optimális hozzárendelés', M: M.map(r => r.slice()), sz: n + ' független nulla van: ezek adják az optimális kiosztást.', fs: [], fo: [], val}); break; }
            L.push({cim: 'Lefedés ' + db + ' vonallal', M: M.map(r => r.slice()), sz: 'A nullák ' + db + ' vonallal lefedhetők, ez kevesebb, mint ' + n + ': még nincs ' + n + ' független nulla, kiigazítás kell.', fs: lf.sorok, fo: lf.oszlopok, val: []});
            let mn = Infinity; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (!lf.sorok.includes(r) && !lf.oszlopok.includes(c)) mn = Math.min(mn, M[r][c]);
            M = M.map((sor, r) => sor.map((v, c) => { const fr = lf.sorok.includes(r), fc = lf.oszlopok.includes(c); return !fr && !fc ? v - mn : (fr && fc ? v + mn : v); }));
            L.push({cim: 'Kiigazítás (fedetlen minimum: ' + mn + ')', M: M.map(r => r.slice()), sz: 'A fedetlen elemekből kivontuk, a kétszer fedett elemekhez hozzáadtuk a fedetlen minimumot.', fs: [], fo: [], val: []}); }
          return L; }
        function rajz() {
          const L = lepesek(); S.lepes = Math.min(S.lepes, L.length - 1); const l = L[S.lepes];
          let h = `<h3>${S.lepes + 1}/${L.length}. ${l.cim}</h3><table class="matrix"><tr><th></th>${FE.map(f => '<th>' + f + '</th>').join('')}</tr>`;
          l.M.forEach((sor, r) => { h += `<tr><th>${SZ[r]}</th>` + sor.map((v, c) => { const val = l.val.some(p => p[0] === r && p[1] === c), fed = l.fs.includes(r) || l.fo.includes(c);
            return `<td class="${val ? 'valasztott' : v === 0 && S.lepes > 0 ? 'nulla' : ''} ${fed && !val ? 'fedett' : ''}">${v}</td>`; }).join('') + '</tr>'; });
          lt.innerHTML = h + '</table>' + `<p>${l.sz}</p>`;
          const perm = a => a.length <= 1 ? [a] : a.flatMap((x, i) => perm(a.slice(0, i).concat(a.slice(i + 1))).map(p => [x, ...p]));
          let best = null; for (const p of perm([0, 1, 2, 3])) { const k = p.reduce((s, j, i) => s + S.C[i][j], 0); if (!best || k < best.k) best = {k, p}; }
          const sz = new Set([0, 1, 2, 3]); let moho = 0; const mp = []; for (let i = 0; i < n; i++) { const j = [...sz].reduce((a, b) => S.C[i][b] < S.C[i][a] ? b : a); sz.delete(j); moho += S.C[i][j]; mp.push(j); }
          m.innerHTML = `<p><b>Optimum (teljes felsorolással is ellenőrizve):</b> ${best.p.map((j, i) => SZ[i] + ' – ' + FE[j] + ' (' + S.C[i][j] + ')').join(', ')}; összesen <b>${best.k}</b> óra.</p>` +
            `<p><b>Mohó kiosztás</b> (sorban mindenki a legrövidebb szabad feladatot kapja): ${mp.map((j, i) => SZ[i] + ' – ' + FE[j]).join(', ')}; összesen <b>${moho}</b> óra` + (moho > best.k ? ` – ${moho - best.k} órával rosszabb.</p>` : '.</p>');
        }
        bemenet(); rajz(); }},
  }});
