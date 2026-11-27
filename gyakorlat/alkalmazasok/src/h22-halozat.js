// H22 – Hálózati és ágensműhely (F22): központiság, kicsi világ, hosszú farok, Schelling, sejtautomata, eredetfa, célábra
function utak(n, E) { const A = Array.from({length: n}, () => []); E.forEach(([a, b]) => { A[a].push(b); A[b].push(a); }); return A; }
function bfs(A, s) { const d = Array(A.length).fill(-1), sig = Array(A.length).fill(0), P = A.map(() => []), sor = [s], rend = []; d[s] = 0; sig[s] = 1;
  while (sor.length) { const v = sor.shift(); rend.push(v); A[v].forEach(w => { if (d[w] < 0) { d[w] = d[v] + 1; sor.push(w); } if (d[w] === d[v] + 1) { sig[w] += sig[v]; P[w].push(v); } }); } return {d, sig, P, rend}; }
function mutatok(n, E) { const A = utak(n, E), bc = Array(n).fill(0); let L = 0, par = 0, osszef = true;
  for (let s = 0; s < n; s++) { const {d, sig, P, rend} = bfs(A, s); const del = Array(n).fill(0); for (let i = rend.length - 1; i >= 0; i--) { const w = rend[i]; P[w].forEach(v => del[v] += sig[v] / sig[w] * (1 + del[w])); if (w !== s) bc[w] += del[w]; }
    d.forEach((x, t) => { if (t > s) { if (x < 0) osszef = false; else { L += x; par++; } } }); }
  const C = A.map(nb => { const k = nb.length; if (k < 2) return 0; let e = 0; nb.forEach((a, i) => nb.slice(i + 1).forEach(b => { if (A[a].includes(b)) e++; })); return 2 * e / (k * (k - 1)); });
  return {fok: A.map(x => x.length), bc: bc.map(x => x / 2 * 2 / ((n - 1) * (n - 2))), L: par ? L / par : NaN, C: C.reduce((a, b) => a + b, 0) / n, osszef}; }
const KIS = {n: 8, E: [[0, 1], [0, 2], [1, 2], [2, 3], [1, 3], [3, 4], [4, 5], [5, 6], [5, 7], [6, 7], [4, 6]], pos: [[.05, .25], [.05, .75], [.2, .5], [.35, .25], [.5, .5], [.7, .5], [.9, .25], [.9, .75]]};
inditas({kulcs: 'h22', cim: 'Hálózati és ágensműhely', leiras: 'Központiság, kicsi világ, hosszú farok, Schelling-modell, sejtautomaták, ajánlási fa és kapcsolati célábra (22. fejezet).',
  nezetek: {
    K19: {cim: 'Központiság, Schelling, sejtautomata', alap: {mod: 'graf', E: null, kusz: 0.34, frissit: 'sorban', szabaly: 90, mag: 7},
      tipp: {kerdes: 'A nyolccsúcsú, két csoportból álló hálózatban melyik csomópontnak a legnagyobb a közöttisége?', opciok: ['1', '3', '4', '5', '6'], valasz: () => 'A 4. és az 5. csomópontnak (0,571): rajtuk halad át a két csoport közötti összes legrövidebb út, pedig a fokszámuk ugyanannyi (3), mint a többieké.'},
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
          if (S.mod === 'graf') { const r = mutatok(8, S.E), mx = Math.max(...r.bc); grafrajz(ki, KIS.pos.map(([x, y], i) => ({x, y, nev: i + 1, szin: r.bc[i] === mx && mx > 0 ? '#E07B39' : '#285780', r: 11 + 18 * r.bc[i]})), S.E.map(([a, b]) => [a, b]), {mag: 280});
            m.innerHTML = tablaHTML(['Csomópont', ...KIS.pos.map((_, i) => i + 1)], [['fokszám', ...r.fok], ['közöttiség', ...r.bc.map(x => f2(x, 3))]], {szam: [1, 2, 3, 4, 5, 6, 7, 8]}) + `<p>Átlagos úthossz: <b>${r.osszef ? f2(r.L, 3) : '∞ (a hálózat szétesett)'}</b> · csoportosulás: <b>${f2(r.C, 3)}</b></p>`; }
          if (S.mod === 'schelling') { const N = 20, r = rng(S.mag * 31 + 7); let g = Array.from({length: N * N}, () => { const u = r(); return u < 0.1 ? 0 : u < 0.55 ? 1 : 2; });
            const hason = g2 => { let s = 0, c = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const v = g2[i * N + j]; if (!v) continue; let h = 0, o = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { if (!a && !b) continue; const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= N || y >= N) continue; const w = g2[x * N + y]; if (w) { o++; if (w === v) h++; } } if (o) { s += h / o; c++; } } return s / c; };
            const elég = (g2, k) => { const i = Math.floor(k / N), j = k % N, v = g2[k]; let h = 0, o = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { if (!a && !b) continue; const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= N || y >= N) continue; const w = g2[x * N + y]; if (w) { o++; if (w === v) h++; } } return !o || h / o >= S.kusz; };
            const h0 = hason(g); let kor = 0; for (; kor < 60; kor++) { const el2 = g.map((v, k) => v && !elég(g, k)).map((x, k) => x ? k : -1).filter(k => k >= 0); if (!el2.length) break;
              if (S.frissit === 'egyszerre') { const ures = g.map((v, k) => v ? -1 : k).filter(k => k >= 0); const ng = g.slice(); kevert(el2).forEach(k => { if (!ures.length) return; const u = ures.splice(Math.floor(r() * ures.length), 1)[0]; ng[u] = g[k]; ng[k] = 0; }); g = ng; }
              else el2.forEach(k => { if (!g[k] || elég(g, k)) return; const ures = g.map((v, q) => v ? -1 : q).filter(q => q >= 0); const u = ures[Math.floor(r() * ures.length)]; g[u] = g[k]; g[k] = 0; }); }
            let s = `<svg viewBox="0 0 ${N * 12} ${N * 12}" width="100%" style="max-width:300px">`; g.forEach((v, k) => { s += `<rect x="${(k % N) * 12}" y="${Math.floor(k / N) * 12}" width="11" height="11" fill="${['#F1F2F4', '#285780', '#E07B39'][v]}"/>`; }); ki.innerHTML = s + '</svg>';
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
        function rajz() { const E = E0.concat(S.plusz), r = mutatok(n, E); grafrajz(ki, Array.from({length: n}, (_, i) => ({x: 0.5 + 0.45 * Math.cos(2 * Math.PI * i / n), y: 0.5 + 0.45 * Math.sin(2 * Math.PI * i / n), nev: '', r: 6})), E.map((e, k) => [e[0], e[1], k >= E0.length ? '#E07B39' : '#A9C4DE']), {szel: 360, mag: 360});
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
  }});
