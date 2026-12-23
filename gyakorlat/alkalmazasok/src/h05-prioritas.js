// H05 – Prioritás és heti kapacitás, személyes keretek (F05)
const TEV = [['ügyfélprezentáció', 5, 3, 1], ['heti státuszjelentés', 2, 1, 1], ['pályázati anyag fejezete', 6, 12, 1], ['fejlesztési javaslat', 4, 5, 1], ['edzés', 3, 7, 1], ['családi születésnap', 3, 6, 1],
  ['nyelvvizsgára készülés', 3, 40, 1], ['pihenés', 3, 7, 1], ['projektegyeztetés', 1.5, 1, 0], ['e-mailek', 2.5, 2, 0], ['dokumentumok rendezése', 2, 14, 0], ['online kurzus videói', 3, 14, 0]];
function mezoje(tv) { const sur = tv[2] <= 3, fon = tv[3] === 1; return fon && sur ? 'most elvégezni' : fon ? 'időt foglalni rá' : sur ? 'rövidíteni, átadni' : 'elhagyni'; }
inditas({kulcs: 'h05', cim: 'Prioritások és személyes keretek', leiras: 'Időbeosztás, célok, dilemmák, figyelem és a hozzájárulás koncentrációja (5. fejezet).',
  nezetek: {
    D01: {cim: 'Eisenhower és kapacitás', alap: {tev: TEV, kap: 23, nap: {}},
      tipp: {kerdes: 'Hány óra hiányzik a CASE05 hetéből, ha az alsó sort (nem fontos feladatok) teljesen elhagyjuk?', egyseg: 'óra', valasz: () => '6 óra: a két fontos mező együtt 7 + 22 = 29 órát kér, a kapacitás 23 óra.'},
      fn(t, S, ment) { const tab = el('div'), ki = el('div'); t.append(tab, ki);
        const vz = el('div', {class: 'racs'}); t.prepend(vz); csuszka(vz, 'Heti szabad órák', 10, 40, 1, S.kap, v => { S.kap = v; ment(); rajz(); });
        const ub = el('button', {}, 'Sürgős feladat érkezik (4 óra, holnapra)'); ub.onclick = () => { S.tev.push(['váratlan sürgős feladat', 4, 1, 1]); ment(); epit(); }; vz.append(ub);
        function epit() { tab.innerHTML = ''; const tb = el('table'); tb.innerHTML = '<tr><th>Tevékenység</th><th class="szam">Óra</th><th class="szam">Határidő [nap]</th><th>Fontos?</th><th>Mező</th><th>Nap</th></tr>';
          S.tev.forEach((r, i) => { const tr = el('tr'); tr.append(el('td', {}, r[0]));
            [1, 2].forEach(k => { const inp = el('input', {type: 'number', step: 0.5}); inp.value = r[k]; inp.oninput = () => { S.tev[i][k] = szam(inp.value); ment(); rajz(); }; tr.append(el('td', {}, inp)); });
            const c = el('input', {type: 'checkbox'}); c.checked = r[3] === 1; c.onchange = () => { S.tev[i][3] = c.checked ? 1 : 0; ment(); rajz(); }; tr.append(el('td', {}, c));
            tr.append(el('td', {class: 'mezo'}, '')); const s = el('select'); ['–', 'H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V', 'jövő hét'].forEach(n => s.append(el('option', {value: n}, n))); s.value = S.nap[i] || '–';
            s.onchange = () => { S.nap[i] = s.value; ment(); rajz(); }; tr.append(el('td', {}, s)); tb.append(tr); });
          tab.append(tb); rajz(); }
        function rajz() { tab.querySelectorAll('td.mezo').forEach((td, i) => td.textContent = mezoje(S.tev[i]));
          const ossz = m => S.tev.filter(r => mezoje(r) === m).reduce((s, r) => s + r[1], 0); const M = ['most elvégezni', 'időt foglalni rá', 'rövidíteni, átadni', 'elhagyni'];
          const fon = ossz(M[0]) + ossz(M[1]), igeny = S.tev.reduce((s, r) => s + r[1], 0);
          const napok = {}; S.tev.forEach((r, i) => { const n = S.nap[i]; if (n && n !== '–' && n !== 'jövő hét') napok[n] = (napok[n] || 0) + r[1]; });
          const napkap = S.kap / 7, tul = Object.entries(napok).filter(([n, h]) => h > napkap * 1.5);
          ki.innerHTML = tablaHTML(['Mező', 'Óra'], M.map(m => [m, f2(ossz(m), 1)]), {szam: [1]}) +
            `<p>Igény: <b>${f2(igeny, 1)}</b> óra · kapacitás: <b>${S.kap}</b> óra · a két fontos mező: <b>${f2(fon, 1)}</b> óra</p>` +
            (fon > S.kap ? `<p class="hiba">A fontos feladatok sem férnek be: ${f2(fon - S.kap, 1)} óra hiányzik. Valamit halasztani kell (például „jövő hét”).</p>` : '<p class="ok">A fontos feladatok beférnek.</p>') +
            (tul.length ? '<p class="hiba">Túlterhelt nap: ' + tul.map(([n, h]) => `${n} (${f2(h, 1)} óra)`).join(', ') + '</p>' : ''); }
        epit(); }},
    D05: {cim: 'Cél pontosítása', alap: {cel: 'jobban akarok beszélni angolul', v: ['', '', '', '']},
      fn(t, S, ment) { const K = ['Hol tartasz most? (mérhető kiinduló állapot)', 'Mi pontosan az elérendő állapot, és mikorra?', 'Mi a következő konkrét lépés?', 'Miből látszik majd, hogy elérted?'];
        mezo(t, 'A homályos cél', S.cel, v => { S.cel = v; ment(); rajz(); }, 'text'); const g = el('div', {class: 'racs'}); t.append(g);
        K.forEach((k, i) => mezo(g, k, S.v[i], v => { S.v[i] = v; ment(); rajz(); }, 'text')); const ki = el('div'); t.append(ki);
        function rajz() { const h = []; if (!S.v[0]) h.push('a kiinduló állapot'); if (!/\d/.test(S.v[1])) h.push('a mérhető cél és határidő (szám vagy dátum)'); if (!S.v[2]) h.push('a következő lépés'); if (!S.v[3]) h.push('az ellenőrizhetőség');
          ki.innerHTML = h.length ? `<p class="hiba">Még hiányzik: ${h.join('; ')}.</p>` : `<p class="ok">A cél pontosított: „${S.v[1]}”, első lépés: „${S.v[2]}”.</p>`; }
        rajz(); }},
    D06: {cim: 'Gumikötél', alap: {t: [['maradás', 'jó csapat', 'meglévő', 3], ['maradás', 'közelség a családhoz', 'meglévő', 3], ['váltás', 'magasabb fizetés', 'várt', 2], ['váltás', 'szakmai fejlődés', 'várt', 3], ['váltás', 'az új vezető stílusa', 'nem tudom', 2]]},
      fn(t, S, ment) { const tab = el('div'), ki = el('div'); t.append(tab, ki);
        function epit() { tab.innerHTML = ''; const tb = el('table'); tb.innerHTML = '<tr><th>Oldal</th><th>Tényező</th><th>Jellege</th><th class="szam">Súly (1–3)</th></tr>';
          S.t.forEach((r, i) => { const tr = el('tr'); r.forEach((c, k) => { let inp; if (k === 0 || k === 2) { inp = el('select'); (k === 0 ? ['maradás', 'váltás'] : ['meglévő', 'várt', 'nem tudom']).forEach(o => inp.append(el('option', {value: o}, o))); } else inp = el('input', {type: k === 3 ? 'number' : 'text'});
            inp.value = c; inp.oninput = inp.onchange = () => { S.t[i][k] = k === 3 ? szam(inp.value) : inp.value; ment(); rajz(); }; tr.append(el('td', {}, inp)); }); tb.append(tr); });
          tab.append(tb); const u = el('button', {}, 'Új tényező'); u.onclick = () => { S.t.push(['váltás', '', 'várt', 1]); ment(); epit(); }; tab.append(u); rajz(); }
        function rajz() { const s = o => S.t.filter(r => r[0] === o).reduce((a, r) => a + r[3], 0); const nt = S.t.filter(r => r[2] === 'nem tudom'); const vart = S.t.filter(r => r[2] === 'várt');
          ki.innerHTML = `<p>Maradás: <b>${s('maradás')}</b> · váltás: <b>${s('váltás')}</b></p><p>A váltás melletti tényezők ${vart.filter(r => r[0] === 'váltás').length} esetben csak várt előnyök, a maradás melletti meglévők.</p>` +
            (nt.length ? `<p><b>A dilemma valódi kérdése:</b> ${nt.map(r => r[1]).join(', ')} – erről kell információt szerezni, mielőtt döntesz.</p>` : '<p>Nincs információhiányos tényező; a döntés a súlyokon múlik.</p>'); }
        epit(); }},
    D12: {cim: 'Útelágazás', alap: {ert: 'biztonság, tanulás, önállóság', p: [['mesterképzés', '2, 3, 1'], ['biztos munkahely', '3, 2, 1']]},
      fn(t, S, ment) { mezo(t, 'Három fontos értéked (vesszővel elválasztva)', S.ert, v => { S.ert = v; ment(); rajz(); }, 'text');
        t.append(el('p', {class: 'megj'}, 'Pályánként add meg, mennyire szolgálja az egyes értékeket (1–3, ugyanabban a sorrendben).')); const g = el('div', {class: 'racs'}); t.append(g);
        S.p.forEach((p, i) => { const d = el('div'); g.append(d); mezo(d, (i + 1) + '. pálya neve', p[0], v => { S.p[i][0] = v; ment(); rajz(); }, 'text'); mezo(d, 'Pontok', p[1], v => { S.p[i][1] = v; ment(); rajz(); }, 'text'); });
        const ki = el('div'); t.append(ki);
        function rajz() { const e = S.ert.split(',').map(x => x.trim()).filter(Boolean); const pt = S.p.map(p => p[1].split(',').map(x => szam(x)));
          ki.innerHTML = tablaHTML(['Érték'].concat(S.p.map(p => p[0])), e.map((x, k) => [x].concat(pt.map(v => isNaN(v[k]) ? '–' : v[k])))) +
            '<p>' + e.map((x, k) => { const m = pt.map(v => v[k] || 0), mx = Math.max(...m); return `${x}: ${m.filter(v => v === mx).length > 1 ? 'mindkét pálya szolgálja' : S.p[m.indexOf(mx)][0]}`; }).join(' · ') + '</p>'; }
        rajz(); }},
    D13: {cim: 'Kihívás és készség', alap: {f: [['adatelemzés', 7, 8], ['jelentésírás', 3, 8], ['új szoftver', 9, 3]]},
      fn(t, S, ment) { const k = el('div', {class: 'ket'}); t.append(k); const bal = el('div'), jobb = el('div', {class: 'diagram'}); k.append(bal, jobb); const ki = el('div'); t.append(ki);
        S.f.forEach((f, i) => { bal.append(el('b', {}, f[0])); csuszka(bal, 'kihívás', 0, 10, 1, f[1], v => { S.f[i][1] = v; ment(); rajz(); }); csuszka(bal, 'készség', 0, 10, 1, f[2], v => { S.f[i][2] = v; ment(); rajz(); }); });
        const zona = (c, s) => c - s > 2 ? ['szorongás', 'bontsd kisebb lépésekre, kérj segítséget'] : s - c > 2 ? ['unalom', 'emeld a kihívást: új cél, határidő vagy minőségi mérce'] : c >= 5 ? ['flow-zóna', 'tartsd meg, és védd a zavartalan időt'] : ['apátia', 'keress értelmet vagy kapcsold más feladathoz'];
        function rajz() { pontdiagram(jobb, {xmin: 0, xmax: 10, ymin: 0, ymax: 10, xcimke: 'észlelt készség', ycimke: 'kihívás', mag: 360, vonalak: [{x1: 0, y1: 2, x2: 8, y2: 10, szaggatott: true}, {x1: 2, y1: 0, x2: 10, y2: 8, szaggatott: true}],
            pontok: S.f.map((f, i) => ({x: f[2], y: f[1], nev: f[0], szin: SZINEK[i]}))});
          ki.innerHTML = tablaHTML(['Feladat', 'Zóna (szemléltető)', 'Lehetséges módosítás'], S.f.map(f => [f[0]].concat(zona(f[1], f[2])))) + '<p class="megj">A zónahatárok szemléltetők; a modell gondolkodási keret, nem mérés.</p>'; }
        rajz(); }},
    D20: {cim: 'Figyelemprofil', alap: {p: [20, 50, 30], e: [70, 30]},
      fn(t, S, ment) { const g = el('div', {class: 'racs'}); t.append(g); const ki = el('div'); t.append(ki);
        ['múlt', 'jelen', 'jövő'].forEach((n, i) => mezo(g, n + ' (pont)', S.p[i], v => { S.p[i] = v; ment(); rajz(); }));
        ['építő', 'rágódó'].forEach((n, i) => mezo(g, n + ' (pont)', S.e[i], v => { S.e[i] = v; ment(); rajz(); }));
        function rajz() { const a = S.p.reduce((x, y) => x + y, 0), b = S.e.reduce((x, y) => x + y, 0);
          ki.innerHTML = (a !== 100 || b !== 100 ? `<p class="hiba">Az összegeknek 100-nak kell lenniük (most ${a}, illetve ${b}).</p>` : '') +
            `<p><b>Értelmezés:</b> a figyelmed ${S.p[0] >= 40 ? 'jelentős része a múlton van' : S.p[2] >= 50 ? 'főként a jövőn van' : 'kiegyensúlyozott időben'}; ${S.e[1] >= 50 ? 'a rágódó gondolatok túlsúlyban vannak – érdemes egy döntési napló vagy egy határidős „rágódási idő” kipróbálása.' : 'az építő gondolatok dominálnak.'}</p><p class="megj">A profil önreflexiós eszköz, nem mérés.</p>`; }
        rajz(); }},
    D23: {cim: 'Akarom–tudom–kell', alap: {f: [['adatelemzés', 1, 1, 1], ['adminisztráció', 0, 1, 1], ['új módszer tanulása', 1, 0, 0], ['ügyfélprezentáció', 0, 0, 1], ['csapatmegbeszélés', 1, 1, 0]]},
      fn(t, S, ment) { const tab = el('div'), ki = el('div'); t.append(tab, ki);
        function epit() { tab.innerHTML = ''; const tb = el('table'); tb.innerHTML = '<tr><th>Feladat (három hét)</th><th>akarom</th><th>tudom</th><th>kell</th></tr>';
          S.f.forEach((r, i) => { const tr = el('tr'); const inp = el('input', {type: 'text'}); inp.value = r[0]; inp.oninput = () => { S.f[i][0] = inp.value; ment(); rajz(); }; tr.append(el('td', {}, inp));
            [1, 2, 3].forEach(k => { const c = el('input', {type: 'checkbox'}); c.checked = !!r[k]; c.onchange = () => { S.f[i][k] = c.checked ? 1 : 0; ment(); rajz(); }; tr.append(el('td', {}, c)); }); tb.append(tr); });
          tab.append(tb); const u = el('button', {}, 'Új feladat'); u.onclick = () => { S.f.push(['', 0, 0, 1]); ment(); epit(); }; tab.append(u); rajz(); }
        function rajz() { const fej = S.f.filter(r => r[1] && !r[2]).map(r => r[0]), atsz = S.f.filter(r => !r[1] && r[3]).map(r => r[0]), ideal = S.f.filter(r => r[1] && r[2] && r[3]).map(r => r[0]);
          ki.innerHTML = `<p><b>Mindhárom teljesül:</b> ${ideal.join(', ') || '–'}</p><p><b>Fejlődési jelölt (akarom, de még nem tudom):</b> ${fej.join(', ') || '–'}</p><p><b>Átszervezési jelölt (kell, de nem akarom):</b> ${atsz.join(', ') || '–'} – átadható, rövidíthető vagy összevonható?</p>`; }
        epit(); }},
    D36: {cim: 'Kumulált hozzájárulás', alap: {h: [30, 18, 12, 9, 7, 6, 5, 4, 3, 2, 2, 2]},
      fn(t, S, ment) { mezo(t, 'Feladatok becsült hozzájárulása a célhoz (vesszővel elválasztva)', S.h.join(', '), v => { S.h = String(v).split(',').map(x => szam(x)).filter(x => !isNaN(x) && x >= 0); ment(); rajz(); }, 'text');
        const ki = el('div', {class: 'diagram'}), m = el('div'); t.append(ki, m);
        function rajz() { const h = S.h.slice().sort((a, b) => b - a), o = h.reduce((a, b) => a + b, 0) || 1; let c = 0; const p = [[0, 0]]; h.forEach((x, i) => { c += x; p.push([100 * (i + 1) / h.length, 100 * c / o]); });
          vonaldiagram(ki, {sorok: [{nev: 'kumulált hozzájárulás', pontok: p}, {nev: 'egyenletes eloszlás', pontok: [[0, 0], [100, 100]], szaggatott: true}], xcimke: 'a feladatok aránya (%)', ycimke: 'az eredmény aránya (%)', ymin: 0, ymax: 100, xmin: 0, xmax: 100});
          const kell = q => { let s = 0; for (let i = 0; i < h.length; i++) { s += h[i]; if (s >= q * o - 1e-9) return 100 * (i + 1) / h.length; } return 100; };
          m.innerHTML = `<p>Az eredmény 50%-át a feladatok <b>${f2(kell(0.5), 0)}%</b>-a, 80%-át <b>${f2(kell(0.8), 0)}%</b>-a adja.</p><p class="megj">A „20/80” nem törvény: a koncentráció mértéke a saját adataidon mérhető.</p>`; }
        rajz(); }},
  }});
