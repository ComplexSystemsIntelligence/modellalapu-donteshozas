// H24 – Közös erőforrás és ösztönző (F24): fogolydilemma, ismétlődés, víztartály, közjószág
const BEF = Array(26).fill(16).map((x, i) => (i >= 8 && i < 18) ? 5 : 16);
function tartaly(S) { let K = 80; const sor = [K]; let haszon = 0, hiany = 0, tul = 0, kiv = 0; const h = Array(5).fill(0); const be = BEF.map(x => x * S.besz);
  for (let w = 0; w < 26; w++) { const ig = Array(5).fill(0).map((_, i) => 2 + (S.szab === 'szabad' || (S.szab === 'kvota' && (K >= S.kusz || i < S.csalo)) ? 2 : 0));
    const ossz = ig.reduce((a, b) => a + b, 0), k = Math.min(ossz, K); const kap = k < ossz ? ig.map(() => k / 5) : ig;
    kap.forEach((x, i) => { const a = Math.min(x, 2), tb = x - a; h[i] += 3 * a + tb - 4 * (2 - a); hiany += 2 - a; }); kiv += k; K = K - k + be[w]; if (K > 120) { tul += K - 120; K = 120; } sor.push(K); }
  return {sor, h, ossz: h.reduce((a, b) => a + b, 0), hiany, tul, kiv, zaro: K, merleg: 80 + be.reduce((a, b) => a + b, 0) - kiv - tul - K}; }
inditas({kulcs: 'h24', cim: 'Közös erőforrás és ösztönző', leiras: 'Fogolydilemma, ismétlődés, hálózati viszonosság, közös víztartály és közjószág (24. fejezet).',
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
    K21: {cim: 'Közös víztartály és közjószág', alap: {szab: 'kvota', kusz: 70, besz: 1, csalo: 0, r: 2, buntet: false},
      fn(t, S, ment) { const d1 = doboz(t, 'Víztartály (CASE06)'), d2 = doboz(t, 'Közjószág-játék (5 fő, 10 egység keret)');
        const v1 = el('div', {class: 'racs'}), k1 = el('div', {class: 'diagram'}), m1 = el('div'); d1.append(v1, k1, m1);
        valaszto(v1, 'Használati szabály', [['szabad', 'szabad hozzáférés'], ['kvota', 'állapotfüggő kvóta'], ['merev', 'állandó korlát (csak alapigény)']], S.szab, v => { S.szab = v; ment(); r1(); });
        csuszka(v1, 'Kvótaküszöb (m³)', 0, 120, 5, S.kusz, v => { S.kusz = v; ment(); r1(); }); csuszka(v1, 'A beáramlás szorzója', 0.5, 1.5, 0.05, S.besz, v => { S.besz = v; ment(); r1(); }, v => f2(v, 2) + '×');
        csuszka(v1, 'Csalók száma (a kvóta idején is 4 m³-t vesznek ki)', 0, 5, 1, S.csalo, v => { S.csalo = v; ment(); r1(); });
        function r1() { const r = tartaly(S); vonaldiagram(k1, {sorok: [{nev: 'készlet', pontok: r.sor.map((k, w) => [w, k])}, {nev: 'kvótaküszöb', pontok: [[0, S.kusz], [26, S.kusz]], szaggatott: true, szin: '#6B7280'}], xcimke: 'hét', ycimke: 'm³', ymin: 0, ymax: 125, mag: 250});
          m1.innerHTML = `<p>Közös haszon: <b>${f2(r.ossz, 1)}</b> pont · hiány: ${f2(r.hiany, 1)} m³ · túlfolyás: ${f2(r.tul, 1)} m³ · záró készlet: ${f2(r.zaro, 1)} m³</p>` +
            `<p>Készletmérleg: 80 + beáramlás − kivétel − túlfolyás − záró készlet = <b>${f2(r.merleg, 6)}</b> ${Math.abs(r.merleg) < 1e-9 ? '<span class="ok">(bezárul)</span>' : '<span class="hiba">(nem zárul!)</span>'}</p>` +
            tablaHTML(['Használó', ...[1, 2, 3, 4, 5]], [['haszon', ...r.h.map((x, i) => (S.szab === 'kvota' && i < S.csalo ? '<b>' : '') + f2(x, 1) + (S.szab === 'kvota' && i < S.csalo ? ' (csaló)</b>' : ''))]], {szam: [1, 2, 3, 4, 5]}) +
            '<p class="megj">Alapbeállítás: szabad 650, kvóta 840, állandó korlát 780 pont; egy csalóval a csaló 185,2, a többiek 151,2.</p>'; }
        r1();
        const v2 = el('div', {class: 'racs'}), k2 = el('div'); d2.append(v2, k2);
        csuszka(v2, 'Szorzó r', 1, 5, 0.1, S.r, v => { S.r = v; ment(); r2(); }, v => f2(v, 1)); jelolo(v2, 'Büntetés lehetősége (Fehr–Gächter)', S.buntet, v => { S.buntet = v; ment(); r2(); });
        function r2() { const n = 5, e = 10, m = S.r / n; const tab = [['mindenki befizet', f2(S.r * e, 1)], ['senki sem fizet be', f2(e, 1)], ['egy potyázó (ő kapja)', f2(e + S.r * (n - 1) * e / n, 1)], ['egy befizető a potyázók között', f2(S.r * e / n, 1)]];
          k2.innerHTML = tablaHTML(['Helyzet', 'Kifizetés / fő'], tab, {szam: [1]}) + `<p>Egy befizetett egység ${f2(m, 2)} egységet hoz vissza a befizetőnek: ${m < 1 ? '<span class="hiba">a potyázás egyénileg kifizetődő</span>' : '<span class="ok">a befizetés egyénileg is megéri</span>'}.</p>` + (S.buntet ? '<p>Büntetési lehetőséggel a kísérletekben a befizetések magasan maradnak, mert a potyázás költségessé válik (a büntetés maga is költség a büntetőnek).</p>' : '<p>Büntetés nélkül a kísérletekben a befizetések az ismétlések során csökkennek.</p>'); }
        r2(); }},
  }});
