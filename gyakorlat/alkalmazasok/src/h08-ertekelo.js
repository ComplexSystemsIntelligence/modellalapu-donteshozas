// H08 – Súlyozott értékelő (F08): értékfüggvények, swing-súlyok, súlyozott összeg és küszöbök
function expErtek(z, m) { // z ∈ [0,1], m a felezési pont normált helye; v(m) = 0,5
  if (Math.abs(m - 0.5) < 1e-6) return z;
  let lo = -60, hi = 60; const f = a => (1 - Math.exp(-a * m)) / (1 - Math.exp(-a)) - 0.5;
  for (let i = 0; i < 80; i++) { const c = (lo + hi) / 2; if (f(lo) * f(c) <= 0) hi = c; else lo = c; }
  const a = (lo + hi) / 2; return (1 - Math.exp(-a * z)) / (1 - Math.exp(-a)); }
inditas({kulcs: 'h08', cim: 'Súlyozott értékelő', leiras: 'Értékfüggvények, swing-súlyozás és additív értékmodell a CASE02 adataival (8. fejezet).',
  nezetek: {
    K03: {cim: 'Értékfüggvény és horgonyok', alap: {j: 2, L: 200, U: 600, felezo: 400, swing: [100, 40, 45, 45, 30, 30]},
      tipp: {kerdes: 'Hány pontot ér a 450 km-es hatótáv lineáris értékfüggvénnyel (horgonyok: 200 és 600 km)?', egyseg: 'pont (0–100)', valasz: () => '100 · (450 − 200) / (600 − 200) = 62,5 pont.'},
      fn(t, S, ment) {
        const k = el('div', {class: 'ket'}); t.append(k); const bal = el('div'), jobb = el('div'); k.append(bal, jobb);
        valaszto(bal, 'Kritérium', C2.krit.map((c, j) => [j, c + ' – ' + C2.nev[j]]), S.j, v => { S.j = +v; S.L = C2.L[S.j]; S.U = C2.U[S.j]; S.felezo = (S.L + S.U) / 2; ment(); ujra(); });
        const vez = el('div'); bal.append(vez); const ki = el('div', {class: 'diagram'}), tab = el('div'); jobb.append(ki, tab);
        const sw = doboz(t, 'Swing-súlyozás: mennyit ér a legrosszabbról a legjobb szintre javítani?'); const swt = el('div'); sw.append(swt);
        function ujra() {
          vez.innerHTML = ''; const j = S.j, sz = (C2.U[j] - C2.L[j]);
          csuszka(vez, 'Alsó horgony (' + C2.egyseg[j] + ')', C2.L[j] - sz * 0.5, C2.U[j], sz / 100, S.L, v => { S.L = Math.min(v, S.U - sz / 100); ment(); rajz(); });
          csuszka(vez, 'Felső horgony (' + C2.egyseg[j] + ')', C2.L[j], C2.U[j] + sz * 0.5, sz / 100, S.U, v => { S.U = Math.max(v, S.L + sz / 100); ment(); rajz(); });
          csuszka(vez, 'Felezési pont: ennél a szintnél 50 pont', C2.L[j] + sz * 0.05, C2.U[j] - sz * 0.05, sz / 100, S.felezo, v => { S.felezo = v; ment(); rajz(); });
          vez.append(el('p', {class: 'megj'}, 'A felezési pont a horgonyok közepén lineáris függvényt ad; ettől eltérve exponenciális (csökkenő vagy növekvő határértékű) függvény adódik.'));
          rajz(); swRajz(); }
        function v(x) { const j = S.j; let z = (x - S.L) / (S.U - S.L); if (C2.irany[j] === 'min') z = 1 - z; z = Math.max(0, Math.min(1, z));
          let m = (S.felezo - S.L) / (S.U - S.L); if (C2.irany[j] === 'min') m = 1 - m; return 100 * expErtek(z, Math.max(0.02, Math.min(0.98, m))); }
        function rajz() { const j = S.j, pts = []; for (let i = 0; i <= 100; i++) { const x = S.L + (S.U - S.L) * i / 100; pts.push([x, v(x)]); }
          vonaldiagram(ki, {sorok: [{nev: 'értékfüggvény', pontok: pts}], xcimke: C2.nev[j] + ' [' + C2.egyseg[j] + ']', ycimke: 'érték (0–100)', ymin: 0, ymax: 100, szel: 560, mag: 280});
          tab.innerHTML = tablaHTML(['Jelölt', C2.nev[j], 'Érték'], C2.szurt().map(i => [C2.alt[i], fmt(C2.X[i][j]), f2(v(C2.X[i][j]), 1)]), {szam: [1, 2]}); }
        function swRajz() { swt.innerHTML = ''; swt.append(el('p', {class: 'megj'}, 'A legfontosabb javítás 100 pontot kap; a többit ehhez mérten pontozd. A súly a pontok aránya.'));
          const g = el('div', {class: 'racs'}); swt.append(g); const kiw = el('div');
          C2.krit.forEach((c, j) => { const d = el('div'); g.append(d); csuszka(d, c + ' ' + C2.nev[j], 0, 100, 5, S.swing[j], x => { S.swing[j] = x; ment(); wki(); }); });
          swt.append(kiw);
          function wki() { const o = S.swing.reduce((a, b) => a + b, 0) || 1; const w = S.swing.map(x => x / o); const V = C2.additiv(w);
            kiw.innerHTML = '<p><b>Súlyok:</b> ' + w.map((x, j) => C2.krit[j] + ' ' + f2(x, 3)).join(', ') + '</p><p><b>Rangsor ezekkel a súlyokkal:</b> ' + C2.rangsor(V) + ' (' + C2.szurt().map((i, k) => C2.alt[i] + ' ' + f2(V[k], 2)).join('; ') + ')</p>'; }
          wki(); }
        ujra(); }},
    K04: {cim: 'Súlyozott összeg és küszöbök', alap: {w: [0.35, 0.15, 0.15, 0.15, 0.10, 0.10], j: 0},
      tipp: {kerdes: 'Melyik jelölt nyerne, ha a költség súlyát 0,50-re emelnéd (a többi súly arányosan csökken)?', opciok: ['A', 'B', 'C', 'D'],
        valasz: () => { const V = C2.additiv(C2.ujrasulyoz(C2.W, 0, 0.5)); return 'A (' + C2.szurt().map((i, k) => C2.alt[i] + ' ' + f2(V[k], 2)).join('; ') + '); a küszöb 0,4409 felett A megelőzi D-t.'; }},
      fn(t, S, ment) {
        const vez = el('div'), ki = el('div'), sav = el('div', {class: 'diagram'}), kusz = el('div'); t.append(vez, ki, sav, kusz);
        function ujra() { vez.innerHTML = ''; const g = el('div', {class: 'racs'}); vez.append(g);
          C2.krit.forEach((c, j) => { const d = el('div'); g.append(d); csuszka(d, c + ' ' + C2.nev[j], 0, 0.9, 0.005, S.w[j], x => { S.w = C2.ujrasulyoz(S.w, j, x); S.j = j; ment(); ujra(); }, x => f2(x, 3)); });
          const b = el('button', {class: 'masodlagos'}, 'Bázissúlyok'); b.onclick = () => { S.w = C2.W.slice(); ment(); ujra(); }; vez.append(b); rajz(); }
        function rajz() { const V = C2.additiv(S.w), idx = C2.szurt(), Vk = C2.ertekek(idx);
          ki.innerHTML = '<p class="megj">E nem szerepel: a hatótávja (180 km) a kötelező 250 km alatt van.</p>' + tablaHTML(['Jelölt'].concat(C2.krit).concat(['Összesen', 'Hely']),
            idx.map((i, k) => [C2.alt[i]].concat(Vk[k].map((x, j) => f2(S.w[j] * x, 2))).concat([`<b>${f2(V[k], 2)}</b>`, C2.rangsor(V).indexOf(C2.alt[i]) + 1 + '.'])), {szam: [1, 2, 3, 4, 5, 6, 7, 8]});
          oszlopdiagram(sav, idx.map((i, k) => ({nev: C2.alt[i] + ' – ' + C2.altNev[C2.alt[i]], ertek: V[k], szin: SZINEK[k]})), {balmargo: 260});
          // küszöb: a módosított súly változtatásával mikor cserél helyet az első két jelölt
          const j = S.j, r = C2.rangsor(V), a = C2.alt.indexOf(r[0]), b = C2.alt.indexOf(r[1]);
          const d = tt => { const w = C2.ujrasulyoz(S.w, j, tt), VV = C2.additiv(w); return VV[idx.indexOf(a)] - VV[idx.indexOf(b)]; };
          let kus = null; for (let x = 0; x <= 0.95; x += 0.0005) if (d(x) * d(x + 0.0005) <= 0 && Math.abs(d(x)) + Math.abs(d(x + 0.0005)) > 0) { kus = x; break; }
          kusz.innerHTML = `<p><b>Küszöb:</b> a ${C2.krit[j]} (${C2.nev[j]}) súlyát változtatva ${r[0]} és ${r[1]} sorrendje ` + (kus === null ? 'a 0–0,95 tartományban nem cserélődik.' : `kb. <b>${f2(kus, 3)}</b> súlynál cserélődik (a jelenlegi súly ${f2(S.w[j], 3)}).`) + '</p>'; }
        ujra(); }},
  }});
