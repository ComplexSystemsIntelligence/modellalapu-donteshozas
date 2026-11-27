// H20 – Markov-állapotok (F20)
const ALL = ['működik', 'javítás alatt', 'cserére vár'];
inditas({kulcs: 'h20', cim: 'Markov-állapotok', leiras: 'A jármű háromállapotú Markov-lánca: állapoteloszlás, rendelkezésre állás, elnyelés és költség (20. fejezet).',
  nezetek: {
    K17: {cim: 'Állapotok és politikák', alap: {pol: 'halasztas', P: {halasztas: [[0.85, 0.12, 0.03], [0.60, 0.35, 0.05], [0, 0, 1]], karbantartas: [[0.92, 0.07, 0.01], [0.60, 0.35, 0.05], [0, 0, 1]]}, p0: [1, 0, 0], ho: 12, csere: false},
      tipp: {kerdes: 'Mekkora a működés valószínűsége két hónap múlva halasztott karbantartás mellett, ha most működik?', egyseg: 'valószínűség', valasz: () => '0,85·0,85 + 0,12·0,60 = 0,7945.'},
      fn(t, S, ment) { const vez = el('div'), tab = el('div'), ki = el('div'), dg = el('div', {class: 'diagram'}); t.append(vez, tab, ki, dg);
        valaszto(vez, 'Politika', [['halasztas', 'karbantartás halasztása'], ['karbantartas', 'megelőző karbantartás (havi 0,04 M Ft)']], S.pol, v => { S.pol = v; ment(); epit(); });
        jelolo(vez, 'Csere után újraindul (a „cserére vár” állapotból működő állapotba)', S.csere, v => { S.csere = v; ment(); rajz(); });
        csuszka(vez, 'Hónapok', 1, 60, 1, S.ho, v => { S.ho = v; ment(); rajz(); });
        function P() { const M = S.P[S.pol].map(r => r.slice()); if (S.csere) M[2] = [1, 0, 0]; return M; }
        function epit() { tab.innerHTML = '<p><b>Átmenetmátrix</b> (sor: honnan, oszlop: hová)</p>'; const tb = el('table'); tb.innerHTML = '<tr><th></th>' + ALL.map(a => `<th>${a}</th>`).join('') + '<th>Összeg</th></tr>';
          S.P[S.pol].forEach((r, i) => { const tr = el('tr'); tr.append(el('td', {}, ALL[i])); r.forEach((x, j) => { const inp = el('input', {type: 'number', step: 0.01, min: 0, max: 1}); inp.value = x; inp.oninput = () => { S.P[S.pol][i][j] = szam(inp.value); ment(); rajz(); }; tr.append(el('td', {}, inp)); });
            tr.append(el('td', {class: 'osszeg'}, '')); tb.append(tr); }); tab.append(tb); rajz(); }
        function rajz() { const M = P(); tab.querySelectorAll('td.osszeg').forEach((td, i) => { const s = S.P[S.pol][i].reduce((a, b) => a + b, 0); td.innerHTML = Math.abs(s - 1) > 1e-9 ? `<span class="hiba">${f2(s, 2)} ≠ 1</span>` : '1'; });
          let p = S.p0.slice(); const sor = [p.slice()]; let kolt = 0, rend = 0; const K = [S.pol === 'karbantartas' ? 0.04 : 0, 0.30, 0.50];
          for (let h = 0; h < S.ho; h++) { kolt += p[0] * K[0] + p[1] * K[1] + p[2] * K[2]; p = [0, 1, 2].map(j => p.reduce((s, x, i) => s + x * M[i][j], 0)); sor.push(p.slice()); rend += p[0]; }
          vonaldiagram(dg, {sorok: ALL.map((a, j) => ({nev: a, pontok: sor.map((q, h) => [h, q[j]])})), xcimke: 'hónap', ycimke: 'valószínűség', ymin: 0, ymax: 1, mag: 260});
          let elny = '–'; if (!S.csere && M[2][2] === 1) { const Q = [[M[0][0], M[0][1]], [M[1][0], M[1][1]]], a = 1 - Q[0][0], b = -Q[0][1], c = -Q[1][0], d = 1 - Q[1][1], det = a * d - b * c; elny = f2((d - b) / det, 1) + ' hónap'; }
          ki.innerHTML = tablaHTML(['Mutató', 'Érték'], [['állapoteloszlás ' + S.ho + ' hónap után', sor[S.ho].map(x => f2(x, 4)).join(' ; ')], ['átlagos rendelkezésre állás', szazalek(rend / S.ho)], ['várható költség (M Ft, a hónap eleji állapot szerint)', f2(kolt, 2)], ['várható idő a cseréig (működő állapotból)', elny]]); }
        epit(); }},
  }});
