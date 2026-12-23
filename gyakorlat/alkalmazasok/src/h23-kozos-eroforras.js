// H23 – Közös erőforrás és ösztönző (F23): externália, fogolydilemma, ismétlődés, víztározó, közjószág
const BEF = Array(26).fill(16).map((x, i) => (i >= 8 && i < 18) ? 5 : 16);
function tartaly(S) { let K = 80; const sor = [K]; let haszon = 0, hiany = 0, tul = 0, kiv = 0; const h = Array(5).fill(0); const be = BEF.map(x => x * S.besz);
  for (let w = 0; w < 26; w++) { const ig = Array(5).fill(0).map((_, i) => 2 + (S.szab === 'szabad' || (S.szab === 'kvota' && (K >= S.kusz || i < S.csalo)) ? 2 : 0));
    const ossz = ig.reduce((a, b) => a + b, 0), k = Math.min(ossz, K); const kap = k < ossz ? ig.map(() => k / 5) : ig;
    kap.forEach((x, i) => { const a = Math.min(x, 2), tb = x - a; h[i] += 3 * a + tb - 4 * (2 - a); hiany += 2 - a; }); kiv += k; K = K - k + be[w]; if (K > 120) { tul += K - 120; K = 120; } sor.push(K); }
  return {sor, h, ossz: h.reduce((a, b) => a + b, 0), hiany, tul, kiv, zaro: K, merleg: 80 + be.reduce((a, b) => a + b, 0) - kiv - tul - K}; }
inditas({kulcs: 'h23', cim: 'Közös erőforrás és ösztönző', leiras: 'Externália az irodában, fogolydilemma, ismétlődés, hálózati viszonosság, közös víztározó és közjószág (23. fejezet).',
  nezetek: {
    D43: {cim: 'Fogolydilemma és ismétlődés', alap: {T: 3, R: 2, P: 0, Sk: -1, delta: 0.6, ell: 'tft', k: 4, bc: 3},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div'); t.append(vez, ki);
        [['T', 'kísértés T'], ['R', 'jutalom R'], ['P', 'büntetés P'], ['Sk', 'balek S']].forEach(([k, c]) => mezo(vez, c, S[k], v => { S[k] = v; ment(); rajz(); }));
        csuszka(vez, 'Folytatási valószínűség δ', 0, 0.99, 0.01, S.delta, v => { S.delta = v; ment(); rajz(); }, v => f2(v, 2));
        valaszto(vez, 'Az ellenfél stratégiája', [['tft', 'szemet szemért'], ['alld', 'mindig elhajlik']], S.ell, v => { S.ell = v; ment(); rajz(); });
        csuszka(vez, 'Hálózat: szomszédok száma k', 2, 10, 1, S.k, v => { S.k = v; ment(); rajz(); }); csuszka(vez, 'Haszon / költség arány b/c', 1, 10, 0.5, S.bc, v => { S.bc = v; ment(); rajz(); }, v => f2(v, 1));
        function rajz() { const fd = S.T > S.R && S.R > S.P && S.P > S.Sk, f2c = 2 * S.R > S.T + S.Sk, kusz = (S.T - S.R) / (S.T - S.P), n = 1 / (1 - S.delta);
          const vC = S.ell === 'tft' ? S.R * n : S.Sk + S.P * (n - 1), vD = S.ell === 'tft' ? S.T + S.P * (n - 1) : S.P * n;
          ki.innerHTML = `<p>T > R > P > S: ${fd ? '<span class="ok">teljesül</span>' : '<span class="hiba">nem teljesül</span>'} · 2R > T + S: ${f2c ? '<span class="ok">teljesül</span>' : '<span class="hiba">nem teljesül</span>'} → ${fd && f2c ? 'fogolydilemma' : 'nem fogolydilemma'}</p>` +
            `<p>Ismétlődés: várhatóan ${f2(n, 1)} kör. Az együttműködés küszöbe δ ≥ (T − R)/(T − P) = <b>${f2(kusz, 3)}</b> → ${S.delta >= kusz ? '<span class="ok">fenntartható</span>' : '<span class="hiba">nem tartható fenn</span>'}</p>` +
            tablaHTML(['Saját stratégia', 'Várható összes kifizetés'], [['mindig együttműködik', f2(vC, 2)], ['mindig elhajlik', f2(vD, 2)]], {szam: [1]}) +
            `<p>Hálózati viszonosság (gyenge szelekció, halál–születés frissítés): b/c > k? ${f2(S.bc, 1)} > ${S.k} → ${S.bc > S.k ? '<span class="ok">az együttműködés terjed</span>' : '<span class="hiba">nem terjed</span>'}</p><p class="megj">A b/c > k küszöb csak a megadott frissítési szabály mellett érvényes.</p>`; }
        rajz(); }},
    K21: {cim: 'Közös víztározó és közjószág', alap: {szab: 'kvota', kusz: 70, besz: 1, csalo: 0, r: 2, buntet: false},
      fn(t, S, ment) { const d1 = doboz(t, 'Víztározó (CASE06)'), d2 = doboz(t, 'Közjószág-játék (5 fő, 10 egység keret)');
        const v1 = el('div', {class: 'racs'}), k1 = el('div', {class: 'diagram'}), m1 = el('div'); d1.append(v1, k1, m1);
        valaszto(v1, 'Használati szabály', [['szabad', 'szabad hozzáférés'], ['kvota', 'állapotfüggő kvóta'], ['merev', 'állandó korlát (csak alapigény)']], S.szab, v => { S.szab = v; ment(); r1(); });
        csuszka(v1, 'Kvótaküszöb (ezer m³)', 0, 120, 5, S.kusz, v => { S.kusz = v; ment(); r1(); }); csuszka(v1, 'A beáramlás szorzója', 0.5, 1.5, 0.05, S.besz, v => { S.besz = v; ment(); r1(); }, v => f2(v, 2) + '×');
        csuszka(v1, 'Csalók száma (a kvóta idején is 4 ezer m³-t vesznek ki)', 0, 5, 1, S.csalo, v => { S.csalo = v; ment(); r1(); });
        function r1() { const r = tartaly(S); vonaldiagram(k1, {sorok: [{nev: 'készlet', pontok: r.sor.map((k, w) => [w, k])}, {nev: 'kvótaküszöb', pontok: [[0, S.kusz], [26, S.kusz]], szaggatott: true, szin: '#6B7280'}], xcimke: 'hét', ycimke: 'ezer m³', ymin: 0, ymax: 125, mag: 250});
          m1.innerHTML = `<p>Közös haszon: <b>${f2(r.ossz, 1)}</b> pont · hiány: ${f2(r.hiany, 1)} ezer m³ · túlfolyás: ${f2(r.tul, 1)} ezer m³ · záró készlet: ${f2(r.zaro, 1)} ezer m³</p>` +
            `<p>Készletmérleg: 80 + beáramlás − kivétel − túlfolyás − záró készlet = <b>${f2(r.merleg, 6)}</b> ${Math.abs(r.merleg) < 1e-9 ? '<span class="ok">(bezárul)</span>' : '<span class="hiba">(nem zárul!)</span>'}</p>` +
            tablaHTML(['Használó', ...[1, 2, 3, 4, 5]], [['haszon', ...r.h.map((x, i) => (S.szab === 'kvota' && i < S.csalo ? '<b>' : '') + f2(x, 1) + (S.szab === 'kvota' && i < S.csalo ? ' (csaló)</b>' : ''))]], {szam: [1, 2, 3, 4, 5]}) +
            '<p class="megj">Alapbeállítás: szabad 650, kvóta 840, állandó korlát 780 pont; egy csalóval a csaló 185,2, a többiek 151,2.</p>'; }
        r1();
        const v2 = el('div', {class: 'racs'}), k2 = el('div'); d2.append(v2, k2);
        csuszka(v2, 'Szorzó r', 1, 5, 0.1, S.r, v => { S.r = v; ment(); r2(); }, v => f2(v, 1)); jelolo(v2, 'Büntetés lehetősége (Fehr–Gächter)', S.buntet, v => { S.buntet = v; ment(); r2(); });
        function r2() { const n = 5, e = 10, m = S.r / n; const tab = [['mindenki befizet', f2(S.r * e, 1)], ['senki sem fizet be', f2(e, 1)], ['egy potyázó (ő kapja)', f2(e + S.r * (n - 1) * e / n, 1)], ['egy befizető a potyázók között', f2(S.r * e / n, 1)]];
          k2.innerHTML = tablaHTML(['Helyzet', 'Kifizetés / fő'], tab, {szam: [1]}) + `<p>Egy befizetett egység ${f2(m, 2)} egységet hoz vissza a befizetőnek: ${m < 1 ? '<span class="hiba">a potyázás egyénileg kifizetődő</span>' : '<span class="ok">a befizetés egyénileg is megéri</span>'}.</p>` + (S.buntet ? '<p>Büntetési lehetőséggel a kísérletekben a befizetések magasan maradnak, mert a potyázás költségessé válik (a büntetés maga is költség a büntetőnek).</p>' : '<p>Büntetés nélkül a kísérletekben a befizetések az ismétlések során csökkennek.</p>'); }
        r2(); }},
    K41: {cim: 'Externália az irodában', alap: {u0: 12, b: 0.4, c: 0.006, dij: 0, kvota: 100, n0: 30, arany: 0.2, mag: 1},
      tipp: {kerdes: 'Ha a száz kolléga mindegyike a saját szempontjai szerint dönt, hányan lesznek bent hosszú távon? (Egy irodai nap értéke 10 + 0,4n − 0,006n² pont, ha n kolléga van bent; az otthoni napé 12 pont.)', egyseg: 'fő',
        valasz: () => 'Kb. 61-en: ott az irodai nap éppen annyit ér, mint az otthoni, ezért a bejárók többlete nulla. A csapatnak 42 fő lenne a legjobb (177 pont többlet); ezt egy napi 4,24 pontos díj vagy egy 42 asztalos foglalási rendszer érheti el.'},
      fn(t, S, ment) {
        const N = 100, vez = el('div', {class: 'racs'}), gs = el('div', {class: 'gombsor'}), ki = el('div', {class: 'racs szeles'}), m = el('div'); t.append(vez, gs, ki, m);
        const inp = {};
        inp.u0 = csuszka(vez, 'Az otthoni nap értéke (pont)', 8, 16, 0.5, S.u0, v => { S.u0 = v; ment(); uj(); }, v => f2(v, 1));
        inp.b = csuszka(vez, 'A közös munka haszna, b', 0.2, 0.6, 0.02, S.b, v => { S.b = v; ment(); uj(); }, v => f2(v, 2));
        inp.c = csuszka(vez, 'A zsúfoltság kára, c', 0.002, 0.012, 0.0005, S.c, v => { S.c = v; ment(); uj(); }, v => f2(v, 4));
        inp.dij = csuszka(vez, 'Napi díj a bejárásért (pont)', 0, 10, 0.01, S.dij, v => { S.dij = v; ment(); uj(); }, v => f2(v, 2));
        inp.kvota = csuszka(vez, 'Foglalható asztalok (kvóta)', 10, 100, 1, S.kvota, v => { S.kvota = v; ment(); uj(); });
        inp.n0 = csuszka(vez, 'Kezdő létszám az irodában', 0, 100, 1, S.n0, v => { S.n0 = v; ment(); uj(); });
        csuszka(vez, 'Naponta ennyien gondolják újra a döntésüket', 0.05, 1, 0.05, S.arany, v => { S.arany = v; ment(); }, v => szazalek(v, 0));
        const d1 = el('div', {class: 'diagram'}), d2 = el('div', {class: 'diagram'}); ki.append(d1, d2);
        const u = n => 10 + S.b * n - S.c * n * n, csucs = () => S.b / (2 * S.c);
        function gyokok(szint) { const D = S.b * S.b - 4 * S.c * (szint - 10); if (D < 0) return []; return [(S.b - Math.sqrt(D)) / (2 * S.c), (S.b + Math.sqrt(D)) / (2 * S.c)]; }
        function opt() { let best = 0, bn = 0; for (let n = 0; n <= N; n += 0.01) { const v = n * (u(n) - S.u0); if (v > best) { best = v; bn = n; } } return [bn, best]; }
        let bent, napok, r;
        function uj() { animacioLeallit(); ind.textContent = '▶ Napok indítása'; r = rng(40 + S.mag); bent = new Array(N).fill(false); for (let i = 0; i < Math.min(N, S.n0, S.kvota); i++) bent[i] = true; napok = [bent.filter(Boolean).length]; rajz(); }
        function nap() { const n = napok[napok.length - 1], akar = bent.slice();
          for (let i = 0; i < N; i++) if (r() < S.arany) akar[i] = u(n) - S.dij + 0.5 * normalis(r) > S.u0;
          let idx = akar.map((a, i) => a ? i : -1).filter(i => i >= 0);
          if (idx.length > S.kvota) { const marad = new Set(idx.filter(i => bent[i]).slice(0, S.kvota)); for (const i of idx) { if (marad.size >= S.kvota) break; marad.add(i); } idx = [...marad]; }
          bent = new Array(N).fill(false); idx.forEach(i => bent[i] = true); napok.push(idx.length); if (napok.length > 400) napok.shift(); }
        function rajz() {
          const n = napok[napok.length - 1], [no, tobbOpt] = opt(), gy = gyokok(S.u0 + S.dij), g0 = gyokok(S.u0);
          const pts = []; for (let k = 0; k <= N; k += 0.5) if (u(k) >= 5) pts.push([k, u(k)]);
          const sorok = [{nev: 'irodai nap értéke, u(n)', pontok: pts, vastag: 2.2}, {nev: 'otthoni nap', pontok: [[0, S.u0], [N, S.u0]], szin: '#6B7280'}];
          if (S.dij > 0) sorok.push({nev: 'otthoni nap + díj', pontok: [[0, S.u0 + S.dij], [N, S.u0 + S.dij]], szin: '#00B0B9', szaggatott: true});
          if (S.kvota < N) sorok.push({nev: 'kvóta', pontok: [[S.kvota, 5], [S.kvota, 22]], szin: '#7A5C99', szaggatott: true});
          sorok.push({nev: 'mai létszám', pontok: [[n, 5], [n, u(n)]], szin: '#3E8E63', szaggatott: true});
          vonaldiagram(d1, {sorok, xcimke: 'bent lévő kollégák, n', ycimke: 'egy nap értéke (pont)', ymin: 5, ymax: 22, xmin: 0, xmax: N, mag: 280, szel: 440});
          vonaldiagram(d2, {sorok: [{nev: 'bent lévők száma', pontok: napok.map((v, i) => [i, v])}, {nev: 'közösségi optimum', pontok: [[0, no], [Math.max(1, napok.length - 1), no]], szin: '#3E8E63', szaggatott: true}], xcimke: 'nap', ycimke: 'fő', ymin: 0, ymax: N, xmin: 0, xmax: Math.max(10, napok.length - 1), mag: 280, szel: 440});
          const utolso = napok.slice(-20), atl = utolso.reduce((a, b) => a + b, 0) / utolso.length;
          const egy = gy.length ? gy[1] : 0, bill = gy.length ? gy[0] : null;
          m.innerHTML = tablaHTML(['', 'létszám', 'többlet az otthoni naphoz képest'], [
            ['egyéni döntések egyensúlya (a jelenlegi díjjal)', gy.length && egy > 0 ? f2(Math.min(egy, S.kvota), 1) + ' fő' : '0 fő (az iroda kiürül)', gy.length && egy > 0 ? f2(Math.min(egy, S.kvota) * (u(Math.min(egy, S.kvota)) - S.u0), 0) + ' pont' : '0 pont'],
            ['billenési pont', bill !== null && bill > 0 ? f2(bill, 1) + ' fő' : '–', ''],
            ['közösségi optimum', f2(no, 1) + ' fő', f2(tobbOpt, 0) + ' pont'],
            ['szimuláció, az utolsó 20 nap átlaga', f2(atl, 1) + ' fő', f2(atl * (u(atl) - S.u0), 0) + ' pont']], {szam: [1, 2]}) +
            `<p>Pigou-díj (az optimumban az utolsó belépő által a többieknek okozott kár): <b>${f2(-no * (S.b - 2 * S.c * no), 2)}</b> pont naponta. ${bill !== null && n < bill && n > 0 ? '<span class="hiba">A létszám a billenési pont alatt van: az iroda kiürülhet.</span>' : ''}</p>` +
            '<p class="megj">A többletben a díjat nem számoljuk veszteségnek: az a cégen belül marad. A szimulációban minden nap a kollégák egy része a tegnapi létszám alapján dönt, kis egyéni eltéréssel; ha mindenki egyszerre igazodik, a létszám az El Farol-problémához hasonlóan ingadozik.</p>'; }
        const ind = gomb(gs, '▶ Napok indítása', () => { if (fut()) { animacioLeallit(); ind.textContent = '▶ Napok indítása'; } else { ind.textContent = '❚❚ Megállítás'; animacio(() => { nap(); rajz(); }, 220); } });
        gomb(gs, '+30 nap', () => { for (let k = 0; k < 30; k++) nap(); rajz(); }, 'masodlagos');
        const allit = (k, v, txt) => { S[k] = v; inp[k].value = v; inp[k].previousSibling.querySelector('b').textContent = txt; };
        gomb(gs, 'Pigou-díj beállítása', () => { const [no] = opt(), d = Math.round(-no * (S.b - 2 * S.c * no) * 100) / 100; allit('dij', d, f2(d, 2)); ment(); uj(); }, 'masodlagos');
        gomb(gs, 'Kvóta az optimumra', () => { const [no] = opt(), q = Math.round(no); allit('kvota', q, String(q)); allit('dij', 0, f2(0, 2)); ment(); uj(); }, 'masodlagos');
        gomb(gs, 'Díj és kvóta nélkül', () => { allit('dij', 0, f2(0, 2)); allit('kvota', 100, '100'); ment(); uj(); }, 'masodlagos');
        uj(); }},
  }});
