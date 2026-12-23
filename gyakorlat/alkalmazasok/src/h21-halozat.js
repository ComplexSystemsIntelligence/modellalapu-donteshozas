// H21 – Hálózati és ágensműhely (F21): központiság, kicsi világ, hosszú farok, Schelling, Életjáték, elemi sejtautomaták, fraktálok, eredetfa, célábra
function utak(n, E) { const A = Array.from({length: n}, () => []); E.forEach(([a, b]) => { A[a].push(b); A[b].push(a); }); return A; }
function bfs(A, s) { const d = Array(A.length).fill(-1), sig = Array(A.length).fill(0), P = A.map(() => []), sor = [s], rend = []; d[s] = 0; sig[s] = 1;
  while (sor.length) { const v = sor.shift(); rend.push(v); A[v].forEach(w => { if (d[w] < 0) { d[w] = d[v] + 1; sor.push(w); } if (d[w] === d[v] + 1) { sig[w] += sig[v]; P[w].push(v); } }); } return {d, sig, P, rend}; }
function mutatok(n, E) { const A = utak(n, E), bc = Array(n).fill(0); let L = 0, par = 0, osszef = true;
  for (let s = 0; s < n; s++) { const {d, sig, P, rend} = bfs(A, s); const del = Array(n).fill(0); for (let i = rend.length - 1; i >= 0; i--) { const w = rend[i]; P[w].forEach(v => del[v] += sig[v] / sig[w] * (1 + del[w])); if (w !== s) bc[w] += del[w]; }
    d.forEach((x, t) => { if (t > s) { if (x < 0) osszef = false; else { L += x; par++; } } }); }
  const C = A.map(nb => { const k = nb.length; if (k < 2) return 0; let e = 0; nb.forEach((a, i) => nb.slice(i + 1).forEach(b => { if (A[a].includes(b)) e++; })); return 2 * e / (k * (k - 1)); });
  return {fok: A.map(x => x.length), bc: bc.map(x => x / 2 * 2 / ((n - 1) * (n - 2))), L: par ? L / par : NaN, C: C.reduce((a, b) => a + b, 0) / n, osszef}; }
const KIS = {n: 8, E: [[0, 1], [0, 2], [1, 2], [2, 3], [1, 3], [3, 4], [4, 5], [5, 6], [5, 7], [6, 7], [4, 6]], pos: [[.05, .25], [.05, .75], [.2, .5], [.35, .25], [.5, .5], [.7, .5], [.9, .25], [.9, .75]]};
inditas({kulcs: 'h21', cim: 'Hálózati és ágensműhely', leiras: 'Központiság, kicsi világ, hosszú farok, Schelling-modell, Életjáték, elemi sejtautomaták, fraktálok, ajánlási fa és kapcsolati célábra (21. fejezet).',
  nezetek: {
    K19: {cim: 'Központiság, Schelling, sejtautomata', alap: {mod: 'graf', E: null, kusz: 0.34, frissit: 'sorban', szabaly: 90, mag: 7},
      tipp: {kerdes: 'A nyolccsúcsú, két csoportból álló hálózatban melyik csomópontnak a legnagyobb a közöttisége?', opciok: ['1', '3', '4', '5', '6'], valasz: () => 'A 4. és az 5. csomópontnak (0,571): rajtuk halad át a két csoport közötti összes legrövidebb út, pedig a fokszámuk (3) nem nagyobb, mint a legtöbb csomóponté.'},
      fn(t, S, ment) { if (!S.E) S.E = KIS.E.map(e => e.slice()); const vez = el('div', {class: 'racs'}), ki = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, m);
        valaszto(vez, 'Nézet', [['graf', 'központiság'], ['schelling', 'Schelling-modell'], ['ca', 'egydimenziós sejtautomata'], ['elet', 'Életjáték']], S.mod, v => { S.mod = v; ment(); epit(); });
        const p = el('div'); vez.append(p);
        function epit() { p.innerHTML = '';
          if (S.mod === 'graf') { const a = el('select'), b = el('select'); for (let i = 0; i < 8; i++) { a.append(el('option', {value: i}, i + 1)); b.append(el('option', {value: i}, i + 1)); } b.value = 7;
            const ub = el('button', {}, 'Él hozzáadása / törlése'); ub.onclick = () => { const x = +a.value, y = +b.value; if (x === y) return; const i = S.E.findIndex(([u, v]) => (u === x && v === y) || (u === y && v === x)); if (i >= 0) S.E.splice(i, 1); else S.E.push([x, y]); ment(); rajz(); };
            const rb = el('button', {class: 'masodlagos'}, 'Eredeti hálózat'); rb.onclick = () => { S.E = KIS.E.map(e => e.slice()); ment(); rajz(); }; p.append(el('label', {}, 'Csomópontok: '), a, b, ub, rb); }
          if (S.mod === 'schelling') { csuszka(p, 'Elégedettségi küszöb (hasonló szomszédok aránya)', 0, 0.8, 0.01, S.kusz, v => { S.kusz = v; ment(); rajz(); }, v => f2(v, 2));
            valaszto(p, 'Frissítés', [['sorban', 'egymás után'], ['egyszerre', 'egyszerre (szinkron)']], S.frissit, v => { S.frissit = v; ment(); rajz(); }); const nb = el('button', {class: 'masodlagos'}, 'Új kiinduló állapot'); nb.onclick = () => { S.mag++; ment(); rajz(); }; p.append(nb); }
          if (S.mod === 'ca') csuszka(p, 'Wolfram-szabály száma', 0, 255, 1, S.szabaly, v => { S.szabaly = v; ment(); rajz(); });
          if (S.mod === 'elet') { const nb = el('button', {}, 'Új véletlen kezdőállapot'); nb.onclick = () => { S.mag++; ment(); rajz(); }; p.append(nb); }
          rajz(); }
        function rajz() {
          if (S.mod === 'graf') { const r = mutatok(8, S.E), mx = Math.max(...r.bc); grafrajz(ki, KIS.pos.map(([x, y], i) => ({x, y, nev: i + 1, szin: r.bc[i] === mx && mx > 0 ? '#00B0B9' : '#285780', r: 11 + 18 * r.bc[i]})), S.E.map(([a, b]) => [a, b]), {mag: 280});
            m.innerHTML = tablaHTML(['Csomópont', ...KIS.pos.map((_, i) => i + 1)], [['fokszám', ...r.fok], ['közöttiség', ...r.bc.map(x => f2(x, 3))]], {szam: [1, 2, 3, 4, 5, 6, 7, 8]}) + `<p>Átlagos úthossz: <b>${r.osszef ? f2(r.L, 3) : '∞ (a hálózat szétesett)'}</b> · csoportosulás: <b>${f2(r.C, 3)}</b></p>`; }
          if (S.mod === 'schelling') { const N = 20, r = rng(S.mag * 31 + 7); let g = Array.from({length: N * N}, () => { const u = r(); return u < 0.1 ? 0 : u < 0.55 ? 1 : 2; });
            const hason = g2 => { let s = 0, c = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const v = g2[i * N + j]; if (!v) continue; let h = 0, o = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { if (!a && !b) continue; const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= N || y >= N) continue; const w = g2[x * N + y]; if (w) { o++; if (w === v) h++; } } if (o) { s += h / o; c++; } } return s / c; };
            const elég = (g2, k) => { const i = Math.floor(k / N), j = k % N, v = g2[k]; let h = 0, o = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { if (!a && !b) continue; const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= N || y >= N) continue; const w = g2[x * N + y]; if (w) { o++; if (w === v) h++; } } return !o || h / o >= S.kusz; };
            const h0 = hason(g); let kor = 0; for (; kor < 60; kor++) { const el2 = g.map((v, k) => v && !elég(g, k)).map((x, k) => x ? k : -1).filter(k => k >= 0); if (!el2.length) break;
              if (S.frissit === 'egyszerre') { const ures = g.map((v, k) => v ? -1 : k).filter(k => k >= 0); const ng = g.slice(); kevert(el2).forEach(k => { if (!ures.length) return; const u = ures.splice(Math.floor(r() * ures.length), 1)[0]; ng[u] = g[k]; ng[k] = 0; }); g = ng; }
              else el2.forEach(k => { if (!g[k] || elég(g, k)) return; const ures = g.map((v, q) => v ? -1 : q).filter(q => q >= 0); const u = ures[Math.floor(r() * ures.length)]; g[u] = g[k]; g[k] = 0; }); }
            let s = `<svg viewBox="0 0 ${N * 12} ${N * 12}" width="100%" style="max-width:300px">`; g.forEach((v, k) => { s += `<rect x="${(k % N) * 12}" y="${Math.floor(k / N) * 12}" width="11" height="11" fill="${['#F1F2F4', '#285780', '#00B0B9'][v]}"/>`; }); ki.innerHTML = s + '</svg>';
            m.innerHTML = `<p>Hasonló szomszédok átlagos aránya: <b>${szazalek(h0, 0)}</b> → <b>${szazalek(hason(g), 0)}</b> (${kor} kör, ${S.frissit === 'sorban' ? 'egymás utáni' : 'szinkron'} frissítés, zárt rácsszél).</p>`; }
          if (S.mod === 'ca') { const W = 81, H = 40; let sor = Array(W).fill(0); sor[40] = 1; let s = `<svg viewBox="0 0 ${W * 5} ${H * 5}" width="100%" style="max-width:480px">`;
            for (let h = 0; h < H; h++) { sor.forEach((c, i) => { if (c) s += `<rect x="${i * 5}" y="${h * 5}" width="5" height="5" fill="#1B3A57"/>`; }); sor = sor.map((_, i) => (S.szabaly >> ((sor[(i - 1 + W) % W] << 2) | (sor[i] << 1) | sor[(i + 1) % W])) & 1); }
            ki.innerHTML = s + '</svg>'; m.innerHTML = '<p>Minden sejt a saját és két szomszédja állapota alapján frissül. Próbáld ki: 90 (fraktál), 30 (kaotikus), 110 (összetett szerkezetek), 184 (forgalomáramlás).</p>'; }
          if (S.mod === 'elet') { const N = 30, r = rng(S.mag); let g = Array.from({length: N * N}, () => r() < 0.3 ? 1 : 0); const kep = []; for (let k = 0; k < 4; k++) { kep.push(g.slice()); for (let l = 0; l < 10; l++) g = g.map((v, q) => { const i = Math.floor(q / N), j = q % N; let n = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (a || b) n += g[((i + a + N) % N) * N + (j + b + N) % N]; return (v && (n === 2 || n === 3)) || (!v && n === 3) ? 1 : 0; }); }
            ki.innerHTML = kep.map((g2, k) => { let s = `<svg viewBox="0 0 ${N * 4} ${N * 4}" width="23%" style="margin:1%"><rect width="${N * 4}" height="${N * 4}" fill="#F1F2F4"/>`; g2.forEach((v, q) => { if (v) s += `<rect x="${(q % N) * 4}" y="${Math.floor(q / N) * 4}" width="4" height="4" fill="#285780"/>`; }); return s + `<text x="2" y="${N * 4 - 2}" font-size="9">${k * 10}. lépés</text></svg>`; }).join('');
            m.innerHTML = '<p>Conway szabályai: egy élő sejt 2 vagy 3 élő szomszéddal életben marad, egy halott sejt pontosan 3 élő szomszéddal életre kel. Egyszerű helyi szabályokból stabil alakzatok, oszcillátorok és vándorló minták jönnek létre.</p>'; } }
        epit(); }},
    D35: {cim: 'Kicsi világ', alap: {plusz: []},
      fn(t, S, ment) { const n = 20, E0 = []; for (let i = 0; i < n; i++) { E0.push([i, (i + 1) % n]); E0.push([i, (i + 2) % n]); }
        const vez = el('div'), ki = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, m);
        const ub = el('button', {}, 'Véletlen távoli kapcsolat hozzáadása'); ub.onclick = () => { const r = Math.random; let a, b; do { a = Math.floor(r() * n); b = Math.floor(r() * n); } while (Math.min((a - b + n) % n, (b - a + n) % n) < 4); S.plusz.push([a, b]); ment(); rajz(); };
        const kb = el('button', {class: 'masodlagos'}, 'A könyv két kapcsolata'); kb.onclick = () => { S.plusz = [[0, 10], [5, 15]]; ment(); rajz(); };
        const rb = el('button', {class: 'masodlagos'}, 'Szabályos gyűrű'); rb.onclick = () => { S.plusz = []; ment(); rajz(); }; vez.append(ub, kb, rb);
        function rajz() { const E = E0.concat(S.plusz), r = mutatok(n, E); grafrajz(ki, Array.from({length: n}, (_, i) => ({x: 0.5 + 0.45 * Math.cos(2 * Math.PI * i / n), y: 0.5 + 0.45 * Math.sin(2 * Math.PI * i / n), nev: '', r: 6})), E.map((e, k) => [e[0], e[1], k >= E0.length ? '#00B0B9' : '#A9C4DE']), {szel: 360, mag: 360});
          m.innerHTML = `<p>Távoli kapcsolatok: <b>${S.plusz.length}</b> · átlagos úthossz: <b>${f2(r.L, 3)}</b> (gyűrű: 2,895) · csoportosulás: <b>${f2(r.C, 3)}</b> (gyűrű: 0,500)</p>` + (r.L <= 2.895 / 2 ? '<p class="ok">Az átlagos úthossz a felére csökkent.</p>' : ''); }
        rajz(); }},
    D37: {cim: 'Hosszú farok', alap: {a: 0.8, ar: 1, kolt: 0.2},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, m);
        csuszka(vez, 'Koncentráció (kitevő a)', 0.2, 2, 0.05, S.a, v => { S.a = v; ment(); rajz(); }, v => f2(v, 2)); csuszka(vez, 'Tételenkénti kiszolgálási költség (a fej legnagyobb tételéhez mérve, %)', 0, 50, 0.5, S.kolt * 100, v => { S.kolt = v / 100; ment(); rajz(); }, v => f2(v, 1) + '%');
        function rajz() { const q = Array.from({length: 200}, (_, i) => 100 / Math.pow(i + 1, S.a)); const fej = q.slice(0, 20).reduce((a, b) => a + b, 0), far = q.slice(20).reduce((a, b) => a + b, 0), c = S.kolt * 100;
          const nyfej = q.slice(0, 20).reduce((s, x) => s + x - c, 0), nyfar = q.slice(20).reduce((s, x) => s + x - c, 0); const fordul = q.findIndex(x => x < c);
          vonaldiagram(ki, {sorok: [{nev: 'kereslet tételenként', pontok: q.map((x, i) => [i + 1, x])}, {nev: 'kiszolgálási költség', pontok: [[1, c], [200, c]], szaggatott: true, szin: '#B83A3A'}], xcimke: 'tétel rangja', ycimke: 'kereslet', ymin: 0, mag: 260});
          m.innerHTML = tablaHTML(['', 'Fej (20 tétel)', 'Farok (180 tétel)'], [['kereslet', f2(fej, 1), f2(far, 1)], ['arány', szazalek(fej / (fej + far)), szazalek(far / (fej + far))], ['nettó hozzájárulás', f2(nyfej, 1), `<span class="${nyfar < 0 ? 'hiba' : 'ok'}">${f2(nyfar, 1)}</span>`]], {szam: [1, 2]}) +
            `<p>${fordul >= 0 ? `A ${fordul + 1}. tételtől a kereslet a kiszolgálási költség alá esik.` : 'Minden tétel nyereséges.'} (Alapbeállítás: fej 471,0, farok 528,6.)</p>`; }
        rajz(); }},
    D07: {cim: 'Ajánlási eredetfa', alap: {e: [['én', 'Kovács Kft.'], ['Kovács Kft.', 'Szabó Zrt.'], ['Kovács Kft.', 'Tóth Bt.'], ['Szabó Zrt.', 'Nagy Kft.'], ['Szabó Zrt.', 'Varga és Tsa.'], ['én', 'Kiss Bt.']]},
      fn(t, S, ment) { const tab = el('div'), ki = el('div'); t.append(tab, ki);
        function epit() { tab.innerHTML = ''; const tb = el('table'); tb.innerHTML = '<tr><th>Ki ajánlotta?</th><th>Kit (új ügyfél)?</th></tr>';
          S.e.forEach((r, i) => { const tr = el('tr'); [0, 1].forEach(k => { const inp = el('input', {type: 'text'}); inp.value = r[k]; inp.oninput = () => { S.e[i][k] = inp.value; ment(); rajz(); }; tr.append(el('td', {}, inp)); }); tb.append(tr); });
          tab.append(tb); const u = el('button', {}, 'Új ajánlás'); u.onclick = () => { S.e.push(['', '']); ment(); epit(); }; tab.append(u); rajz(); }
        function rajz() { const gy = {}; S.e.forEach(([a, b]) => { if (a && b) (gy[a] = gy[a] || []).push(b); }); const lesz = v => (gy[v] || []).reduce((s, c) => s + 1 + lesz(c), 0);
          const ossz = lesz('én'), kozv = Object.keys(gy).filter(v => v !== 'én').map(v => [v, lesz(v)]).sort((a, b) => b[1] - a[1]);
          const rajzol = (v, d) => (gy[v] || []).map(c => `<div style="margin-left:${d * 18}px">└ ${c}${lesz(c) ? ` <span class="megj">(${lesz(c)} további)</span>` : ''}</div>` + rajzol(c, d + 1)).join('');
          ki.innerHTML = `<div class="kartya"><b>én</b>${rajzol('én', 1)}</div>` + (kozv.length ? `<p>A legnagyobb koncentráció: <b>${kozv[0][0]}</b> – a ${ossz} kapcsolatból ${kozv[0][1]} (${szazalek(kozv[0][1] / ossz, 0)}) rajta keresztül érkezett. Ha ő kiesik, ezek az ajánlási láncok is elvághatók.</p>` : ''); }
        epit(); }},
    D28: {cim: 'Kapcsolati célábra', alap: {k: [['Anna', 'szakmai', 1], ['Béla', 'szakmai', 1], ['Csaba', 'személyes', 1], ['Dóra', 'tanácsadó', 3], ['Ede', 'szakmai', 3], ['Flóra', 'tanácsadó', 4]]},
      fn(t, S, ment) { const tab = el('div'), ki = el('div', {class: 'diagram'}), m = el('div'); t.append(tab, ki, m); const KAT = ['szakmai', 'személyes', 'tanácsadó'], GY = ['hetente', 'havonta', 'negyedévente', 'évente vagy ritkábban'];
        function epit() { tab.innerHTML = ''; const tb = el('table'); tb.innerHTML = '<tr><th>Név</th><th>Kategória</th><th>Kapcsolattartás</th></tr>';
          S.k.forEach((r, i) => { const tr = el('tr'); const n = el('input', {type: 'text'}); n.value = r[0]; n.oninput = () => { S.k[i][0] = n.value; ment(); rajz(); }; tr.append(el('td', {}, n));
            const kk = el('select'); KAT.forEach(x => kk.append(el('option', {value: x}, x))); kk.value = r[1]; kk.onchange = () => { S.k[i][1] = kk.value; ment(); rajz(); }; tr.append(el('td', {}, kk));
            const g = el('select'); GY.forEach((x, j) => g.append(el('option', {value: j + 1}, x))); g.value = r[2]; g.onchange = () => { S.k[i][2] = +g.value; ment(); rajz(); }; tr.append(el('td', {}, g)); tb.append(tr); });
          tab.append(tb); const u = el('button', {}, 'Új kapcsolat'); u.onclick = () => { S.k.push(['', 'szakmai', 2]); ment(); epit(); }; tab.append(u); rajz(); }
        function rajz() { const W = 360, c = W / 2; let s = `<svg viewBox="0 0 ${W} ${W}" width="100%" style="max-width:${W}px">`; [4, 3, 2, 1].forEach(r => { s += `<circle cx="${c}" cy="${c}" r="${r * 42}" fill="${['#E6EEF6', '#DDEFE4', '#FAF0D2', '#F1F2F4'][r - 1]}" stroke="#A9C4DE"/>`; });
          KAT.forEach((k, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 3; s += `<line x1="${c}" y1="${c}" x2="${c + 170 * Math.cos(a)}" y2="${c + 170 * Math.sin(a)}" stroke="#fff" stroke-width="3"/><text x="${c + 172 * Math.cos(a + 1.05)}" y="${c + 172 * Math.sin(a + 1.05)}" font-size="11" text-anchor="middle" fill="#1B3A57">${k}</text>`; });
          S.k.forEach((r, j) => { const i = KAT.indexOf(r[1]), a = -Math.PI / 2 + i * 2 * Math.PI / 3 + 0.35 + (j % 4) * 0.3, rr = r[2] * 42 - 21; s += `<circle cx="${c + rr * Math.cos(a)}" cy="${c + rr * Math.sin(a)}" r="6" fill="${SZINEK[i]}"/><text x="${c + rr * Math.cos(a) + 8}" y="${c + rr * Math.sin(a) + 4}" font-size="10">${r[0]}</text>`; });
          ki.innerHTML = s + '</svg>'; const kulso = S.k.filter(r => r[2] >= 3).length, ritka = KAT.filter(k => !S.k.some(r => r[1] === k && r[2] <= 2));
          m.innerHTML = `<p>Külső körök (negyedévente vagy ritkábban): <b>${kulso}</b> kapcsolat. ${ritka.length ? 'Megritkult kategória (nincs havi kapcsolat): <b>' + ritka.join(', ') + '</b>.' : ''} A gyenge kapcsolatok az új információ forrásai: melyiket erősítenéd?</p>`; }
        epit(); }},
    K38: {cim: 'Életjáték', alap: {minta: 'siklo', suru: 0.3, seb: 120},
      tipp: {kerdes: 'Hány lépés után veszi fel újra a sikló az eredeti alakját?', egyseg: 'lépés',
        valasz: () => '4 lépés után: ugyanaz az öt sejtből álló alakzat, átlósan egy cellával arrébb. A sikló négy lépésenként egy cellát halad, pedig a szabályok csak a szomszédokat számolják.'},
      fn(t, S, ment) {
        const vez = el('div', {class: 'racs'}), gs = el('div', {class: 'gombsor'}), cv = el('div'), m = el('div'), ki = el('div', {class: 'diagram'}); t.append(vez, gs, cv, m, ki);
        const N = 128, M = 88, CL = 5, vas = vaszon(cv, N * CL, M * CL), ctx = vas.getContext('2d');
        valaszto(vez, 'Kezdőalakzat', [['siklo', 'sikló'], ['villogo', 'villogó, blokk és béka'], ['agyu', 'Gosper-féle siklóágyú'], ['rpent', 'R-pentominó'], ['veletlen', 'véletlen']], S.minta, v => { S.minta = v; ment(); kezd(); });
        csuszka(vez, 'Sűrűség (véletlen mintánál)', 0.05, 0.6, 0.05, S.suru, v => { S.suru = v; ment(); if (S.minta === 'veletlen') kezd(); }, v => szazalek(v, 0));
        valaszto(vez, 'Sebesség', [['300', 'lassú'], ['120', 'közepes'], ['40', 'gyors']], String(S.seb), v => { S.seb = Number(v); ment(); if (fut()) animacio(lepes, S.seb); });
        let G = new Uint8Array(N * M), gen = 0, nep = [];
        const MINTAK = {siklo: [[[0, 1], [1, 2], [2, 0], [2, 1], [2, 2]], 10, 10],
          villogo: [[[0, 0], [0, 1], [0, 2], [10, 20], [10, 21], [11, 20], [11, 21], [20, 40], [20, 41], [20, 42], [21, 39], [21, 40], [21, 41]], 30, 40],
          agyu: [[[5, 1], [5, 2], [6, 1], [6, 2], [5, 11], [6, 11], [7, 11], [4, 12], [8, 12], [3, 13], [9, 13], [3, 14], [9, 14], [6, 15], [4, 16], [8, 16], [5, 17], [6, 17], [7, 17], [6, 18],
            [3, 21], [4, 21], [5, 21], [3, 22], [4, 22], [5, 22], [2, 23], [6, 23], [1, 25], [2, 25], [6, 25], [7, 25], [3, 35], [4, 35], [3, 36], [4, 36]], 4, 4],
          rpent: [[[0, 1], [0, 2], [1, 0], [1, 1], [2, 1]], 42, 62]};
        function kezd() { animacioLeallit(); ind.textContent = '▶ Indítás'; G = new Uint8Array(N * M); gen = 0;
          if (S.minta === 'veletlen') { const r = rng(7); for (let i = 0; i < N * M; i++) G[i] = r() < S.suru ? 1 : 0; }
          else { const [p, r0, c0] = MINTAK[S.minta]; p.forEach(([r, c]) => { G[(r0 + r) * N + c0 + c] = 1; }); }
          nep = [osszeg()]; rajz(); }
        const osszeg = () => G.reduce((a, b) => a + b, 0);
        function lepes() { const U = new Uint8Array(N * M);
          for (let i = 0; i < M; i++) for (let j = 0; j < N; j++) { let n = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { if (!a && !b) continue; const ii = i + a, jj = j + b; if (ii >= 0 && ii < M && jj >= 0 && jj < N) n += G[ii * N + jj]; }
            const e = G[i * N + j]; U[i * N + j] = (n === 3 || (e && n === 2)) ? 1 : 0; }
          G = U; gen++; nep.push(osszeg()); if (nep.length > 2000) nep.shift(); rajz(); }
        function rajz() { ctx.fillStyle = '#F7F9FB'; ctx.fillRect(0, 0, N * CL, M * CL); ctx.fillStyle = '#285780';
          for (let i = 0; i < M; i++) for (let j = 0; j < N; j++) if (G[i * N + j]) ctx.fillRect(j * CL, i * CL, CL - 0.5, CL - 0.5);
          m.innerHTML = `<p>${gen}. lépés · élő sejtek: <b>${nep[nep.length - 1]}</b> · legnagyobb népesség eddig: ${Math.max(...nep)}</p>`;
          if (gen % 5 === 0 || !fut()) { const k0 = gen - nep.length + 1; vonaldiagram(ki, {sorok: [{nev: 'élő sejtek', pontok: nep.map((v, i) => [k0 + i, v])}], xcimke: 'lépés', ycimke: 'élő sejtek', ymin: 0, ymax: Math.max(10, ...nep), xmin: k0, xmax: Math.max(k0 + 10, gen), mag: 200}); } }
        vas.addEventListener('click', e => { const b = vas.getBoundingClientRect(), j = Math.floor((e.clientX - b.left) / b.width * N), i = Math.floor((e.clientY - b.top) / b.height * M); if (i >= 0 && i < M && j >= 0 && j < N) { G[i * N + j] ^= 1; nep[nep.length - 1] = osszeg(); rajz(); } });
        const ind = gomb(gs, '▶ Indítás', () => { if (fut()) { animacioLeallit(); ind.textContent = '▶ Indítás'; rajz(); } else { ind.textContent = '❚❚ Megállítás'; animacio(lepes, S.seb); } });
        gomb(gs, 'Egy lépés', () => { animacioLeallit(); ind.textContent = '▶ Indítás'; lepes(); }, 'masodlagos');
        gomb(gs, '+100 lépés', () => { animacioLeallit(); ind.textContent = '▶ Indítás'; for (let k = 0; k < 100; k++) lepes(); }, 'masodlagos');
        gomb(gs, 'Törlés', () => { animacioLeallit(); ind.textContent = '▶ Indítás'; G = new Uint8Array(N * M); gen = 0; nep = [0]; rajz(); }, 'masodlagos');
        t.append(el('p', {class: 'megj'}, 'Kattintással sejteket kapcsolhatsz be és ki. A rács véges, a széleken túl minden sejt halott, ezért a szélbe ütköző siklók elakadnak; a végtelen síkon mért eredmények (például az R-pentominó 1103 lépése) itt eltérhetnek.'));
        kezd(); }},
    K39: {cim: 'Sejtautomaták és fraktálok', alap: {mod: 'ca', szabaly: 30, kezdo: 'egy', suru: 0.5, csucs: 3, arany: 0.5, mx: -0.7, my: 0, ms: 3.2},
      fn(t, S, ment) {
        const vez = el('div', {class: 'racs'}), gs = el('div', {class: 'gombsor'}), cv = el('div'), m = el('div'); t.append(vez, gs, cv, m);
        const W = 640, H = 420, vas = vaszon(cv, W, H), ctx = vas.getContext('2d');
        function epit() { vez.innerHTML = ''; gs.innerHTML = ''; animacioLeallit();
          valaszto(vez, 'Nézet', [['ca', 'elemi sejtautomata'], ['kaosz', 'káoszjáték'], ['mandel', 'Mandelbrot-halmaz']], S.mod, v => { S.mod = v; ment(); epit(); });
          if (S.mod === 'ca') {
            const sz = csuszka(vez, 'Wolfram-szabály száma', 0, 255, 1, S.szabaly, v => { S.szabaly = v; ment(); rajz(); });
            valaszto(vez, 'Kezdőállapot', [['egy', 'egyetlen élő sejt'], ['veletlen', 'véletlen']], S.kezdo, v => { S.kezdo = v; ment(); rajz(); });
            csuszka(vez, 'Sűrűség (véletlen kezdőállapotnál)', 0.05, 0.95, 0.05, S.suru, v => { S.suru = v; ment(); rajz(); }, v => szazalek(v, 0));
            [30, 90, 110, 184, 4, 108].forEach(r => gomb(gs, r + '-es', () => { S.szabaly = r; sz.value = r; sz.previousSibling.querySelector('b').textContent = r; if (r === 110 || r === 184) S.kezdo = 'veletlen'; ment(); epit(); }, 'masodlagos')); }
          if (S.mod === 'kaosz') {
            csuszka(vez, 'A sokszög csúcsainak száma', 3, 6, 1, S.csucs, v => { S.csucs = v; ment(); ujra(); });
            csuszka(vez, 'Lépésarány a kiválasztott csúcs felé', 0.3, 0.75, 0.01, S.arany, v => { S.arany = v; ment(); ujra(); }, v => f2(v, 2));
            const ind = gomb(gs, '▶ Indítás', () => { if (fut()) { animacioLeallit(); ind.textContent = '▶ Indítás'; becsles(); } else { ind.textContent = '❚❚ Megállítás'; animacio(() => { pontok(600); if (P.length >= 60000) { animacioLeallit(); ind.textContent = '▶ Indítás'; becsles(); } }, 40); } });
            gomb(gs, '+20 000 pont', () => { pontok(20000); becsles(); }, 'masodlagos'); gomb(gs, 'Törlés', () => ujra(), 'masodlagos');
            gomb(gs, 'Sierpiński (3; 0,50)', () => { S.csucs = 3; S.arany = 0.5; ment(); epit(); }, 'masodlagos'); gomb(gs, 'ötszög (5; 0,62)', () => { S.csucs = 5; S.arany = 0.618; ment(); epit(); }, 'masodlagos'); gomb(gs, 'négyzet (4; 0,50)', () => { S.csucs = 4; S.arany = 0.5; ment(); epit(); }, 'masodlagos'); }
          if (S.mod === 'mandel') { gomb(gs, 'Teljes halmaz', () => { S.mx = -0.7; S.my = 0; S.ms = 3.2; ment(); rajz(); }, 'masodlagos'); gomb(gs, 'Tengely menti kaszkád', () => { S.mx = -1.36; S.my = 0; S.ms = 0.5; ment(); rajz(); }, 'masodlagos'); }
          rajz(); }
        // --- elemi sejtautomata ---
        function rajzCA() { const cl = 3, NC = Math.floor(W / cl), NR = Math.floor(H / cl), tabla = []; for (let k = 0; k < 8; k++) tabla.push((S.szabaly >> k) & 1);
          let x = new Array(NC).fill(0); if (S.kezdo === 'egy') x[Math.floor(NC / 2)] = 1; else { const r = rng(5); x = x.map(() => r() < S.suru ? 1 : 0); }
          ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#1B3A57';
          for (let i = 0; i < NR; i++) { for (let j = 0; j < NC; j++) if (x[j]) ctx.fillRect(j * cl, i * cl, cl, cl);
            x = x.map((v, j) => tabla[4 * x[(j - 1 + NC) % NC] + 2 * v + x[(j + 1) % NC]]); }
          const OSZ = {30: '3. osztály: kaotikus, véletlenszerűnek látszó mintázat', 90: 'önhasonló mintázat egyetlen sejtből (Sierpiński-háromszög)', 110: '4. osztály: kölcsönható, vándorló szerkezetek (univerzális számításra képes)', 184: 'forgalommodell: 50% fölötti sűrűségnél visszafelé haladó dugók', 4: '2. osztály: stabil, helyben maradó szerkezetek', 108: '2. osztály: stabil és periodikus szerkezetek'};
          let tb = '<table class="matrix"><tr>' + [7, 6, 5, 4, 3, 2, 1, 0].map(k => `<td>${(k >> 2) & 1}${(k >> 1) & 1}${k & 1}</td>`).join('') + '</tr><tr>' + [7, 6, 5, 4, 3, 2, 1, 0].map(k => `<td><b>${tabla[k]}</b></td>`).join('') + '</tr></table>';
          m.innerHTML = `<p><b>${S.szabaly}-es szabály</b> = ${S.szabaly.toString(2).padStart(8, '0')} (kettes számrendszerben). Felső sor: a három cella (bal, közép, jobb), alsó sor: a középső cella új állapota.</p>${tb}<p>${OSZ[S.szabaly] || 'Hasonlítsd össze a viselkedést a négy Wolfram-osztállyal.'}</p><p class="megj">Az idő lefelé halad; a sor két vége összeér.</p>`; }
        // --- káoszjáték ---
        let P = [], cs = [], p = [0.3, 0.3], r = rng(3);
        function ujra() { animacioLeallit(); P = []; r = rng(3); cs = []; for (let k = 0; k < S.csucs; k++) { const a = -Math.PI / 2 + 2 * Math.PI * k / S.csucs; cs.push([0.5 + 0.47 * Math.cos(a), 0.52 + 0.47 * Math.sin(a)]); } p = [0.5, 0.5];
          ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#00B0B9'; cs.forEach(c => ctx.fillRect(110 + c[0] * 420 - 3, c[1] * 420 - 3, 6, 6)); m.innerHTML = '<p class="megj">Indítsd el: minden lépésben véletlenszerűen választunk egy csúcsot, és a jelenlegi pontból a megadott arányban lépünk felé.</p>'; }
        function pontok(n) { ctx.fillStyle = 'rgba(27,58,87,0.55)'; for (let i = 0; i < n; i++) { const c = cs[Math.floor(r() * cs.length)]; p = [p[0] + S.arany * (c[0] - p[0]), p[1] + S.arany * (c[1] - p[1])]; if (P.length < 120000) P.push(p); ctx.fillRect(110 + p[0] * 420, p[1] * 420, 1, 1); } }
        function becsles() { if (P.length < 5000) return; const X = P.slice(50), eps = [1 / 8, 1 / 16, 1 / 32, 1 / 64, 1 / 128], lx = [], ly = [];
          eps.forEach(e => { const h = new Set(X.map(q => Math.floor(q[0] / e) + ',' + Math.floor(q[1] / e))); lx.push(Math.log(1 / e)); ly.push(Math.log(h.size)); });
          const n = lx.length, mx = lx.reduce((a, b) => a + b) / n, my = ly.reduce((a, b) => a + b) / n, D = lx.reduce((a, x, i) => a + (x - mx) * (ly[i] - my), 0) / lx.reduce((a, x) => a + (x - mx) ** 2, 0);
          const elm = S.csucs === 3 && Math.abs(S.arany - 0.5) < 0.005 ? ' (a Sierpiński-háromszög elméleti dimenziója log 3 / log 2 ≈ 1,585)' : S.csucs === 4 && Math.abs(S.arany - 0.5) < 0.005 ? ' (a négyzetet egyenletesen kitölti: a dimenzió 2)' : '';
          m.innerHTML = `<p>${P.length.toLocaleString('hu-HU')} pont · dobozszámlálással becsült dimenzió: <b>${f2(D, 2)}</b>${elm}.</p><p class="megj">A becslés a lefedő négyzetek számának és a négyzetméretnek a log-log meredeksége, 1/8 és 1/128 közötti négyzetmérettel. Kevés pontnál a kis négyzetek száma alulbecsült.</p>`; }
        // --- Mandelbrot ---
        function rajzM() { const w = 480, h = 360, img = ctx.createImageData(w, h), sc = S.ms / w, maxi = 120;
          for (let i = 0; i < h; i++) for (let j = 0; j < w; j++) { const cx = S.mx + (j - w / 2) * sc, cy = S.my + (i - h / 2) * sc; let x = 0, y = 0, k = 0; while (k < maxi && x * x + y * y <= 4) { const xt = x * x - y * y + cx; y = 2 * x * y + cy; x = xt; k++; }
            const o = 4 * (i * w + j), v = k === maxi ? 0 : Math.sqrt(k / maxi); img.data[o] = k === maxi ? 27 : 230 - 190 * v; img.data[o + 1] = k === maxi ? 58 : 238 - 150 * v; img.data[o + 2] = k === maxi ? 87 : 246 - 90 * v; img.data[o + 3] = 255; }
          ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.putImageData(img, 80, 30);
          m.innerHTML = `<p>Középpont: c = ${f2(S.mx, 4)} ${S.my < 0 ? '−' : '+'} ${f2(Math.abs(S.my), 4)} i · szélesség: ${fmt(S.ms)}</p><p class="megj">Kattints a képre a háromszoros nagyításhoz a kattintás helye körül. A sötétkék pontok a halmazhoz tartoznak; a szín azt mutatja, milyen gyorsan szökik el a pálya. A valós tengely mentén ugyanaz a periódus-kettőződési kaszkád látszik, mint a logisztikus leképezés bifurkációs ábráján.</p>`; }
        vas.addEventListener('click', e => { if (S.mod !== 'mandel') return; const b = vas.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * W - 80, y = (e.clientY - b.top) / b.height * H - 30; if (x < 0 || x > 480 || y < 0 || y > 360) return;
          const sc = S.ms / 480; S.mx += (x - 240) * sc; S.my += (y - 180) * sc; S.ms /= 3; ment(); rajz(); });
        function rajz() { if (S.mod === 'ca') rajzCA(); else if (S.mod === 'kaosz') ujra(); else rajzM(); }
        epit(); }},
  }});
