// H25 – Közös előrejelzés és tanulás (F25)
inditas({kulcs: 'h25', cim: 'Közös előrejelzés és tanulás', leiras: 'Diverzitás-azonosság, replikátordinamika, kéthurkú tanulás és időzített felidézés (25. fejezet).',
  nezetek: {
    K22: {cim: 'Diverzitás és replikátor', alap: {teny: 520, b: [480, 545, 560], f1: [1.0, 1.3, 1.1, 0.9], f2: [1.2, 0.9, 1.0, 1.5], valt: 12, eps: 0},
      tipp: {kerdes: 'Becsüld meg te is a másnapi ügyfélszámot (a három előrejelző 480, 545 és 560-at mond)!', egyseg: 'ügyfél', valasz: () => 'A tényleges érték 520. A csoportátlag 528,3; hibája (69,4) sokkal kisebb, mint az egyéni hibák átlaga (1275,0), mert a becslések ellentétes irányba tévednek.'},
      fn(t, S, ment) { const d1 = doboz(t, 'Diverzitás-azonosság'), d2 = doboz(t, 'Replikátordinamika (CASE07)');
        const v1 = el('div', {class: 'racs'}), k1 = el('div'); d1.append(v1, k1);
        csuszka(v1, 'Tényleges érték', 400, 650, 1, S.teny, v => { S.teny = v; ment(); r1(); }); S.b.forEach((x, i) => csuszka(v1, (i + 1) + '. becslés', 400, 650, 1, x, v => { S.b[i] = v; ment(); r1(); }));
        function r1() { const n = S.b.length, a = S.b.reduce((x, y) => x + y, 0) / n, E = S.b.reduce((s, x) => s + (x - S.teny) ** 2, 0) / n, D = S.b.reduce((s, x) => s + (x - a) ** 2, 0) / n, K = (a - S.teny) ** 2;
          k1.innerHTML = `<p>Csoportátlag: <b>${f2(a, 2)}</b></p>` + tablaHTML(['Átlagos egyéni hiba', '=', 'Diverzitás', '+', 'A csoport hibája', 'Eltérés'], [[f2(E, 2), '=', f2(D, 2), '+', f2(K, 2), (E - D - K).toExponential(1)]], {szam: [0, 2, 4, 5]}) +
            `<p class="megj">Az azonosság minden beállításnál pontosan teljesül (az eltérés gépi pontosságú). A csoport soha nem rosszabb az átlagos tagjánál.</p>`; }
        r1();
        const v2 = el('div', {class: 'racs'}), k2 = el('div', {class: 'diagram'}), m2 = el('div'); d2.append(v2, k2, m2); const N = ['A gyors', 'B fokozatos', 'C pilot', 'D új'];
        csuszka(v2, 'A környezetváltozás negyedéve', 0, 30, 1, S.valt, v => { S.valt = v; ment(); r2(); }); csuszka(v2, 'Utánpótlás (mutáció) aránya', 0, 0.1, 0.005, S.eps, v => { S.eps = v; ment(); r2(); }, v => szazalek(v, 1));
        N.forEach((n, i) => csuszka(v2, n + ' sikeressége a változás után', 0.5, 2, 0.05, S.f2[i], v => { S.f2[i] = v; ment(); r2(); }, v => f2(v, 2)));
        function r2() { let p = [0.5, 0.3, 0.2, 0]; const sor = [p.slice()]; for (let k = 0; k < 30; k++) { const f = k < S.valt ? S.f1 : S.f2, fb = p.reduce((s, x, i) => s + x * f[i], 0); p = p.map((x, i) => x * f[i] / fb); if (S.eps > 0) p = p.map(x => (1 - S.eps) * x + S.eps / 4); sor.push(p.slice()); }
          vonaldiagram(k2, {sorok: N.map((n, i) => ({nev: n, pontok: sor.map((q, k) => [k, q[i]])})), xcimke: 'negyedév', ycimke: 'arány', ymin: 0, ymax: 1, mag: 260});
          m2.innerHTML = `<p>A 30. negyedévben: ${N.map((n, i) => n + ' ' + szazalek(sor[30][i], 1)).join(' · ')}</p><p>Első lépés (ellenőrzés): p′ = (0,4505; 0,3514; 0,1982), az átlagos sikeresség 1,11 → 1,1252, a növekmény = Var/átlag = 0,01523.</p>` + (S.eps === 0 ? '<p class="hiba">Utánpótlás nélkül a D stratégia sosem jelenik meg, bármilyen sikeres.</p>' : ''); }
        r2(); }},
    D51: {cim: 'Egy- és kéthurkú tanulás', alap: {valasz: 'cselekves'},
      fn(t, S, ment) { const vez = el('div'), ki = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, m);
        t.prepend(el('p', {}, 'Ismétlődő hiba: a projekt minden szakasza 20%-kal csúszik. A tervezett munkaigény alulbecsült: a valódi munkaigény 1,3-szorosa a tervezettnek.'));
        valaszto(vez, 'A válaszod', [['cselekves', 'egyhurkú: szorosabb ütemterv, túlóra'], ['feltevés', 'kéthurkú: a munkaigény-becslés felülvizsgálata']], S.valasz, v => { S.valasz = v; ment(); rajz(); });
        function rajz() { const cs = [], kim = []; let becs = 1.0, terh = 1.0; for (let k = 0; k <= 8; k++) { const csus = S.valasz === 'cselekves' ? Math.max(0, 1.3 / (becs * Math.min(terh, 1.15)) - 1) : Math.max(0, 1.3 / becs - 1);
            cs.push([k, 100 * csus]); kim.push([k, 100 * (S.valasz === 'cselekves' ? Math.min(1, (terh - 1) * 2.5 + k * 0.04) : 0.05)]); if (S.valasz === 'cselekves') terh = Math.min(1.25, terh + 0.05); else becs = becs + 0.5 * (1.3 - becs); }
          vonaldiagram(ki, {sorok: [{nev: 'csúszás (%)', pontok: cs}, {nev: 'kimerültség (%)', pontok: kim, szaggatott: true}], xcimke: 'projektszakasz', ycimke: '%', ymin: 0, mag: 260});
          m.innerHTML = S.valasz === 'cselekves' ? '<p>A szorosabb ütemterv átmenetileg csökkenti a csúszást, de a csapat terhelése nő, és a csúszás nem tűnik el: a hibás feltevés megmarad.</p>' : '<p>A becslés felülvizsgálata után néhány szakasz alatt a terv igazodik a valódi munkaigényhez, és a csúszás megszűnik, a terhelés növelése nélkül.</p><p class="megj">Szemléltető modell.</p>'; }
        rajz(); }},
    D21: {cim: 'Időzített felidézés', alap: {ism: [2, 6, 14], vizsga: 30},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, m);
        S.ism.forEach((x, i) => csuszka(vez, (i + 1) + '. ismétlés napja', 0, 40, 1, x, v => { S.ism[i] = v; ment(); rajz(); })); csuszka(vez, 'A vizsga napja', 5, 40, 1, S.vizsga, v => { S.vizsga = v; ment(); rajz(); });
        function R(t2) { const I = S.ism.slice().filter(x => x > 0).sort((a, b) => a - b); let s = 2, ut = 0; for (const x of I) { if (x > t2) break; s *= 2; ut = x; } return Math.exp(-(t2 - ut) / s); }
        function rajz() { const pts = []; for (let d = 0; d <= 40; d += 0.25) pts.push([d, R(d)]); const nelk = pts.map(([d]) => [d, Math.exp(-d / 2)]);
          vonaldiagram(ki, {sorok: [{nev: 'ismétlésekkel', pontok: pts}, {nev: 'ismétlés nélkül', pontok: nelk, szaggatott: true}, {nev: 'vizsga', pontok: [[S.vizsga, 0], [S.vizsga, 1]], szaggatott: true, szin: '#B83A3A'}], xcimke: 'nap', ycimke: 'felidézési valószínűség', ymin: 0, ymax: 1, mag: 260});
          m.innerHTML = `<p>Felidézési valószínűség a vizsganapon: <b>${szazalek(R(S.vizsga), 0)}</b> (ismétlés nélkül ${szazalek(Math.exp(-S.vizsga / 2), 1)})</p><p class="megj">A modell feltevése (a stabilitás minden ismétléssel megduplázódik) szemléltetés, nem általános optimális ütemterv.</p>`; }
        rajz(); }},
  }});
