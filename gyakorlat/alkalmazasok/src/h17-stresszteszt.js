// H17 – Stresszteszt és megbánás; védelmi rétegek (F17)
const FK = {'bázis': [71.75, 69.125, 61.75, 73.375], 'energiaár-ugrás': [67.71, 62.25, 52.05, 63.13], 'infrastruktúra-kiesés': [71.75, 68.38, 54.25, 65.31], 'pénzügyi szigor': [66.5, 67.38, 60.0, 68.12], 'nagy futás': [65.61, 64.39, 58.41, 69.89]};
const ALTF = ['A', 'B', 'C', 'D'];
function elemez(tab) { const n = Object.keys(tab); const min = ALTF.map((_, a) => Math.min(...n.map(f => tab[f][a]))); const maxj = n.map(f => Math.max(...tab[f]));
  const meg = ALTF.map((_, a) => Math.max(...n.map((f, i) => maxj[i] - tab[f][a]))); const gy = n.map(f => ALTF[tab[f].indexOf(Math.max(...tab[f]))]);
  return {min, meg, gy, maximin: ALTF[min.indexOf(Math.max(...min))], minimax: ALTF[meg.indexOf(Math.min(...meg))]}; }
inditas({kulcs: 'h17', cim: 'Stresszteszt és megbánás', leiras: 'Forgatókönyvek, maximin és minimax megbánás, hiányzó stresszeset és védelmi rétegek (17. fejezet).',
  nezetek: {
    K14: {cim: 'Forgatókönyvek és megbánás', alap: {akt: {'bázis': true, 'energiaár-ugrás': true, 'infrastruktúra-kiesés': true, 'pénzügyi szigor': true, 'nagy futás': true}, eltol: 0},
      tipp: {kerdes: 'Melyik jelöltet választaná a minimax megbánás szabálya az öt forgatókönyv alapján?', opciok: ['A', 'B', 'C', 'D'], valasz: () => 'A-t (legnagyobb megbánása 4,28 pont, D-é 6,44), pedig D három forgatókönyvben is nyer.'},
      fn(t, S, ment) { const vez = el('div'), ki = el('div'); t.append(vez, ki);
        Object.keys(FK).forEach(f => jelolo(vez, f, S.akt[f], v => { S.akt[f] = v; ment(); rajz(); }));
        csuszka(vez, 'Az energiaár-ugrás erőssége (D és C érték-változása)', -10, 10, 0.5, S.eltol, v => { S.eltol = v; ment(); rajz(); }, v => (v > 0 ? '+' : '') + f2(v, 1) + ' pont');
        function rajz() { const tab = {}; Object.keys(FK).filter(f => S.akt[f]).forEach(f => { tab[f] = FK[f].slice(); if (f === 'energiaár-ugrás') { tab[f][2] += S.eltol; tab[f][3] += S.eltol; } });
          if (!Object.keys(tab).length) { ki.innerHTML = '<p class="hiba">Legalább egy forgatókönyv kell.</p>'; return; } const r = elemez(tab), n = Object.keys(tab);
          ki.innerHTML = tablaHTML(['Forgatókönyv', ...ALTF, 'Nyertes'], n.map((f, i) => [f, ...tab[f].map(x => f2(x, 2)), r.gy[i]]), {szam: [1, 2, 3, 4]}) +
            tablaHTML(['', ...ALTF], [['legrosszabb érték', ...r.min.map(x => f2(x, 2))], ['legnagyobb megbánás', ...r.meg.map(x => f2(x, 2))], ['nyert forgatókönyv', ...ALTF.map(a => r.gy.filter(g => g === a).length)]], {szam: [1, 2, 3, 4]}) +
            `<p><b>Maximin:</b> ${r.maximin} · <b>Minimax megbánás:</b> ${r.minimax}</p><p class="megj">A megbánást forgatókönyvenként az abban legjobb jelölthöz mérjük.</p>`; }
        rajz(); }},
    D39: {cim: 'Hiányzó stresszeset', alap: {be: false, h: [-6, -6, -14, -16]},
      fn(t, S, ment) { const vez = el('div'), ki = el('div'); t.append(vez, ki); t.prepend(el('p', {}, 'Új stresszeset: tartós (hónapokig tartó) akkumulátorhiány és töltőpont-kiesés egyszerre. A bázishoz képesti hatást add meg jelöltenként.'));
        jelolo(vez, 'A stresszeset hozzáadása', S.be, v => { S.be = v; ment(); rajz(); }); const g = el('div', {class: 'racs'}); vez.append(g);
        ALTF.forEach((a, k) => csuszka(g, a + ' változása', -25, 5, 0.5, S.h[k], v => { S.h[k] = v; ment(); rajz(); }, v => f2(v, 1)));
        function rajz() { const tab = JSON.parse(JSON.stringify(FK)); if (S.be) tab['tartós kiesés'] = FK['bázis'].map((x, k) => x + S.h[k]); const r0 = elemez(FK), r = elemez(tab);
          ki.innerHTML = tablaHTML(['', 'Maximin', 'Minimax megbánás', 'D legnagyobb megbánása'], [['öt forgatókönyv', r0.maximin, r0.minimax, f2(r0.meg[3], 2)], [S.be ? 'hat forgatókönyv' : '(add hozzá)', r.maximin, r.minimax, f2(r.meg[3], 2)]]) +
            (S.be && r.meg[3] > r0.meg[3] ? `<p class="hiba">A korábbi többségi nyertes (D) megbánása ${f2(r0.meg[3], 2)}-ről ${f2(r.meg[3], 2)}-re nő.</p>` : ''); }
        rajz(); }},
    D30: {cim: 'Védelmi rétegek', alap: {p: [0.1, 0.05, 0.2, 0.1], kozos: false, kp: 0.5},
      fn(t, S, ment) { const N = ['tervezés', 'karbantartás', 'kezelői ellenőrzés', 'riasztás']; const vez = el('div', {class: 'racs'}), ki = el('div'); t.append(vez, ki);
        N.forEach((n, i) => csuszka(vez, n + ' hibavalószínűsége', 0, 0.5, 0.01, S.p[i], v => { S.p[i] = v; ment(); rajz(); }, v => f2(v, 2)));
        jelolo(vez, 'Közös ok a 2. és 3. réteg között (például ugyanaz a túlterhelt műszak)', S.kozos, v => { S.kozos = v; ment(); rajz(); });
        csuszka(vez, 'Feltételes valószínűség: P(3. hibázik | 2. hibázik)', 0, 1, 0.05, S.kp, v => { S.kp = v; ment(); rajz(); }, v => f2(v, 2));
        function rajz() { const fugg = S.p.reduce((a, b) => a * b, 1); const kozos = S.p[0] * S.p[1] * S.kp * S.p[3];
          ki.innerHTML = `<p>Független rétegekkel minden réteg egyszerre hibázik: <b>${fmt(fugg)}</b> (1 : ${f2(1 / fugg, 0)})</p>` + (S.kozos ? `<p>Közös okkal: <b>${fmt(kozos)}</b> (1 : ${f2(1 / kozos, 0)}) – <span class="hiba">${f2(kozos / fugg, 1)}-szeres kockázat</span></p>` : '') +
            '<p class="megj">A svájcisajt-modell szerint a baleset akkor következik be, ha minden réteg „lyuka” egyszerre egy vonalba kerül; a közös ok a rétegek függetlenségét rontja.</p>'; }
        rajz(); }},
  }});
