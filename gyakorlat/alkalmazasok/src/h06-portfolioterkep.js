// H06 – Portfóliótérkép és stratégiai keretek (F06)
const PR = {P1: [3, 5, 8, 4], P2: [4, 4, 10, 5], P3: [2, 3, 6, 2], P4: [5, 6, 14, 8], P5: [1, 2, 3, 1], P6: [3, 3, 7, 6], P7: [4, 5, 11, 7], P8: [2, 2, 5, 3]}; // költség, óra, eredmény, fenntarthatóság
inditas({kulcs: 'h06', cim: 'Portfóliótérkép', leiras: 'SWOT bizonyítékokkal, BCG-besorolás, projektportfólió-térkép, pozicionálás és technológiai várakozások (6. fejezet).',
  nezetek: {
    D02: {cim: 'SWOT bizonyítékokkal', alap: {a: [['erős szervizhálózat', 'E', '9 szervizpont a régióban'], ['magas átlagéletkorú flotta', 'G', ''], ['zöldáram-tarifa csökken', 'L', 'szolgáltatói ajánlat 2026'], ['szigorodó kibocsátási szabályok', 'V', 'uniós rendelet']]},
      fn(t, S, ment) { const tab = el('div'), ki = el('div'); t.append(tab, ki); const N = {E: 'erősség', G: 'gyengeség', L: 'lehetőség', V: 'veszély'};
        function epit() { tab.innerHTML = ''; const tb = el('table'); tb.innerHTML = '<tr><th>Állítás</th><th>Mező</th><th>Bizonyíték</th></tr>';
          S.a.forEach((r, i) => { const tr = el('tr'); [0, 1, 2].forEach(k => { let inp; if (k === 1) { inp = el('select'); Object.entries(N).forEach(([v, c]) => inp.append(el('option', {value: v}, c))); } else inp = el('input', {type: 'text'});
            inp.value = r[k]; inp.oninput = inp.onchange = () => { S.a[i][k] = inp.value; ment(); rajz(); }; tr.append(el('td', {}, inp)); }); tb.append(tr); });
          tab.append(tb); const u = el('button', {}, 'Új állítás'); u.onclick = () => { S.a.push(['', 'E', '']); ment(); epit(); }; tab.append(u); rajz(); }
        function rajz() { const nb = S.a.filter(r => r[0] && !r[2]); const E = S.a.filter(r => r[1] === 'E' && r[2]), L = S.a.filter(r => r[1] === 'L' && r[2]), G = S.a.filter(r => r[1] === 'G'), V = S.a.filter(r => r[1] === 'V' && r[2]);
          ki.innerHTML = '<div class="racs4">' + Object.entries(N).map(([k, c]) => `<div class="mezo4"><h3>${c}</h3>${S.a.filter(r => r[1] === k).map(r => r[0] + (r[2] ? '' : ' <span class="hiba">(bizonyíték nélkül)</span>')).join('<br>')}</div>`).join('') + '</div>' +
            (nb.length ? `<p class="hiba">${nb.length} állításnak nincs bizonyítéka; ezek hipotézisek, nem megállapítások.</p>` : '') +
            (E.length && L.length ? `<p><b>Erősség + lehetőség (SO) alternatíva:</b> „${E[0][0]}” kihasználása a(z) „${L[0][0]}” lehetőséghez.</p>` : '') +
            (G.length && V.length ? `<p><b>Gyengeség + veszély (WT) alternatíva:</b> „${G[0][0]}” kezelése, mert „${V[0][0]}”.</p>` : ''); }
        epit(); }},
    D03: {cim: 'BCG-besorolás', alap: {r: 1.5, g: 12, csere: false},
      fn(t, S, ment) { const vez = el('div'), ki = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, m);
        csuszka(vez, 'Relatív piaci részesedés (saját / legnagyobb versenytárs)', 0.1, 10, 0.1, S.r, v => { S.r = v; ment(); rajz(); }, v => f2(v, 1));
        csuszka(vez, 'Piaci növekedés (%/év)', -5, 30, 1, S.g, v => { S.g = v; ment(); rajz(); });
        jelolo(vez, 'Tengelycsere: a tengelyek helyett „ügyfél-elégedettség” és „belső fejlesztési igény”', S.csere, v => { S.csere = v; ment(); rajz(); });
        function rajz() { const lx = Math.log10(S.r); pontdiagram(ki, {xmin: -1, xmax: 1, ymin: -5, ymax: 30, xcimke: S.csere ? 'ügyfél-elégedettség (önkényes skála)' : 'relatív piaci részesedés, log₁₀', ycimke: S.csere ? 'belső fejlesztési igény' : 'piaci növekedés (%/év)', mag: 340,
            vonalak: [{x1: 0, y1: -5, x2: 0, y2: 30, szaggatott: true}, {x1: -1, y1: 10, x2: 1, y2: 10, szaggatott: true}], pontok: [{x: lx, y: S.g, nev: 'üzletág', szin: '#E07B39', r: 9}]});
          const hi = S.r >= 1, gy = S.g >= 10; const nev = hi && gy ? 'sztár' : !hi && gy ? 'kérdőjel' : hi ? 'fejőstehén' : 'döglött kutya';
          const k = {sztár: 'Mennyi befektetés tartja meg a vezető pozíciót, amíg a piac lassul?', kérdőjel: 'Van-e reális út a vezető pozícióig, vagy kilépés a jobb?', fejőstehén: 'Mire fordítsuk a termelt pénzt, és meddig tart ki a piac?', 'döglött kutya': 'Van-e stratégiai oka a megtartásnak (kapcsolódó termék, ügyfélkör)?'}[nev];
          m.innerHTML = S.csere ? '<p class="hiba">Más tengelyekkel a négy mező neve és az ajánlások értelmüket vesztik: a BCG elnevezései a részesedés és a növekedés közgazdasági feltevéseiből következnek.</p>' : `<p>Besorolás: <b>${nev}</b>. Feltételes kérdés: ${k}</p>`; }
        rajz(); }},
    D04: {cim: 'Projektportfólió-térkép', alap: {kij: ['P2', 'P3', 'P4', 'P5'], kK: 12, kO: 15},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, m);
        csuszka(vez, 'Költségkeret', 4, 25, 1, S.kK, v => { S.kK = v; ment(); rajz(); }); csuszka(vez, 'Munkaórakeret', 4, 30, 1, S.kO, v => { S.kO = v; ment(); rajz(); });
        const jl = el('div'); t.insertBefore(jl, ki); Object.keys(PR).forEach(p => jelolo(jl, p, S.kij.includes(p), v => { S.kij = v ? S.kij.concat(p) : S.kij.filter(x => x !== p); ment(); rajz(); }));
        function rajz() { pontdiagram(ki, {xmin: 0, xmax: 16, ymin: 0, ymax: 9, xcimke: 'eredményérték', ycimke: 'fenntarthatósági hozzájárulás', mag: 340,
            pontok: Object.entries(PR).map(([p, v]) => ({x: v[2], y: v[3], nev: p + ' (' + v[0] + '/' + v[1] + ')', r: 4 + v[0] * 1.5, szin: S.kij.includes(p) ? '#3E8E63' : '#A9C4DE'}))});
          const k = S.kij.reduce((s, p) => s + PR[p][0], 0), o = S.kij.reduce((s, p) => s + PR[p][1], 0), e = S.kij.reduce((s, p) => s + PR[p][2], 0), f = S.kij.reduce((s, p) => s + PR[p][3], 0); const h = [];
          if (k > S.kK) h.push(`a költség (${k}) túllépi a keretet (${S.kK})`); if (o > S.kO) h.push(`a munkaóra (${o}) túllépi a keretet (${S.kO})`);
          if (S.kij.includes('P4') && !S.kij.includes('P2')) h.push('P4 csak P2-vel együtt választható'); if (S.kij.includes('P1') && S.kij.includes('P7')) h.push('P1 és P7 kizárja egymást');
          m.innerHTML = `<p>Kijelölt csomag: <b>${S.kij.slice().sort().join('+') || '–'}</b> · költség ${k} · munkaóra ${o} · eredmény <b>${e}</b> · fenntarthatóság <b>${f}</b></p>` + (h.length ? '<p class="hiba">' + h.join('; ') + '.</p>' : '<p class="ok">A csomag megengedett.</p>') + '<p class="megj">A buborék mérete a költséggel arányos; a címkén költség/munkaóra. A teljes optimalizálás a 13. műhelyben.</p>'; }
        rajz(); }},
    D19: {cim: 'Tengelycsere', alap: {x: 0, y: 1},
      fn(t, S, ment) { const T = ['ár', 'minőség', 'fenntarthatóság', 'innováció', 'kényelem']; const M = {Alfa: [8, 7, 3, 5, 6], Béta: [3, 4, 8, 6, 4], Gamma: [7, 8, 7, 8, 7], Delta: [2, 3, 4, 3, 8], Epszilon: [5, 5, 9, 7, 3], Zéta: [9, 6, 2, 4, 7]};
        const vez = el('div', {class: 'racs'}), ki = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, m);
        valaszto(vez, 'Vízszintes tengely', T.map((x, i) => [i, x]), S.x, v => { S.x = +v; ment(); rajz(); }); valaszto(vez, 'Függőleges tengely', T.map((x, i) => [i, x]), S.y, v => { S.y = +v; ment(); rajz(); });
        function rajz() { pontdiagram(ki, {xmin: 0, xmax: 10, ymin: 0, ymax: 10, xcimke: T[S.x], ycimke: T[S.y], mag: 340, pontok: Object.entries(M).map(([n, v], i) => ({x: v[S.x], y: v[S.y], nev: n, szin: SZINEK[i]}))});
          const par = []; const n = Object.keys(M); for (let i = 0; i < n.length; i++) for (let j = i + 1; j < n.length; j++) { const d = Math.hypot(M[n[i]][S.x] - M[n[j]][S.x], M[n[i]][S.y] - M[n[j]][S.y]); if (d <= 2.3) par.push(n[i] + '–' + n[j]); }
          m.innerHTML = `<p>Ezen a tengelypáron egymáshoz közeli márkák: <b>${par.join(', ') || 'nincs'}</b>. Válts tengelyt, és figyeld, melyik csoport marad meg.</p>`; }
        rajz(); }},
    D46: {cim: 'Piaci rés', alap: {kereslet: [[2, 8, 'igazolt'], [8, 2, 'becsült'], [8, 8, 'becsült']]},
      fn(t, S, ment) { const VT = [[2, 3], [3, 2], [5, 5], [6, 4], [4, 6]]; const ki = el('div', {class: 'diagram'}), tab = el('div'), m = el('div'); t.append(tab, ki, m);
        function epit() { tab.innerHTML = '<p class="megj">Versenytársak (kék) rögzítettek; add meg a keresleti területeket (x, y, igazoltság).</p>'; const tb = el('table'); tb.innerHTML = '<tr><th>x</th><th>y</th><th>Kereslet</th></tr>';
          S.kereslet.forEach((r, i) => { const tr = el('tr'); [0, 1, 2].forEach(k => { let inp; if (k === 2) { inp = el('select'); ['igazolt', 'becsült'].forEach(o => inp.append(el('option', {value: o}, o))); } else inp = el('input', {type: 'number', min: 0, max: 10});
            inp.value = r[k]; inp.oninput = inp.onchange = () => { S.kereslet[i][k] = k === 2 ? inp.value : szam(inp.value); ment(); rajz(); }; tr.append(el('td', {}, inp)); }); tb.append(tr); });
          tab.append(tb); rajz(); }
        function rajz() { pontdiagram(ki, {xmin: 0, xmax: 10, ymin: 0, ymax: 10, xcimke: 'ár (alacsony → magas)', ycimke: 'szolgáltatási szint', mag: 340,
            pontok: VT.map((v, i) => ({x: v[0], y: v[1], nev: 'V' + (i + 1)})).concat(S.kereslet.map(r => ({x: r[0], y: r[1], nev: r[2], r: 10, szin: r[2] === 'igazolt' ? '#3E8E63' : '#D9A520'})))});
          m.innerHTML = tablaHTML(['Terület', 'Legközelebbi versenytárs', 'Besorolás'], S.kereslet.map(r => { const d = Math.min(...VT.map(v => Math.hypot(v[0] - r[0], v[1] - r[1])));
            return [`(${r[0]}; ${r[1]})`, f2(d, 1), d < 2 ? 'nem üres: van versenytárs' : r[2] === 'igazolt' ? '<span class="ok">üres, igazolt kereslettel – vizsgálandó rés</span>' : '<span class="hiba">üres, igazolatlan kereslettel – lehet, hogy oka van az ürességnek</span>']; })); }
        epit(); }},
  }});
