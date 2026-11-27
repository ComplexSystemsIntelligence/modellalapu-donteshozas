// H28 – Integrált döntési feljegyzés (F28) és munkaciklusok (D49)
inditas({kulcs: 'h28', cim: 'Integrált döntési feljegyzés', leiras: 'A CASE02 feltételes ajánlása, újranyitási feltételek és követési terv; három teljes munkaciklus (28. fejezet).',
  nezetek: {
    F28: {cim: 'Feltételes ajánlás', alap: {ks: 0.35, fk: 'bázis', felt: [['költségsúly 0,44 fölé emelkedik', 'additív modell, rangelfogadottság'], ['tartós energiaár-ugrás', 'forgatókönyv-elemzés'], ['töltőpont-kiesés > 3 nap / negyedév', 'kiesési idő kritérium, Markov-modell']]},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div'), tab = el('div'); t.append(vez, ki, tab);
        csuszka(vez, 'A költség súlya', 0.1, 0.7, 0.01, S.ks, v => { S.ks = v; ment(); rajz(); }, v => f2(v, 2)); valaszto(vez, 'Forgatókönyv', Object.keys(C2.forgatokonyvek), S.fk, v => { S.fk = v; ment(); rajz(); });
        function rajz() { const w = C2.ujrasulyoz(C2.W, 0, S.ks), V = C2.additiv(w), r = C2.rangsor(V), fv = C2.forgatokonyvek[S.fk], fr = ['A', 'B', 'C', 'D'][fv.indexOf(Math.max(...fv))];
          const aj = S.fk === 'bázis' ? r[0] : fr, masod = S.fk === 'bázis' ? r[1] : ['A', 'B', 'C', 'D'].filter(x => x !== fr).sort((a, b) => fv['ABCD'.indexOf(b)] - fv['ABCD'.indexOf(a)])[0];
          ki.innerHTML = `<div class="kartya"><h2>Vezetői feljegyzés – vázlat</h2><p><b>Ajánlás:</b> ${aj} – ${C2.altNev[aj]}${aj === 'D' ? ', megelőző karbantartási szerződéssel' : ''}.</p>` +
            `<p><b>Indoklás:</b> költségsúly ${f2(S.ks, 2)} mellett a rangsor ${r} (${C2.szurt().map((i, k) => C2.alt[i] + ' ' + f2(V[k], 2)).join('; ')}); a „${S.fk}” forgatókönyvben ${fr} a legjobb. Második jelölt: ${masod}.</p>` +
            `<p><b>Feltétel:</b> ${S.ks < 0.4409 ? 'az ajánlás akkor érvényes, ha a költség súlya 0,44 alatt marad' : 'a költségsúly 0,44 fölött van: ezen a ponton A megelőzi D-t'}.</p><p><b>Fennmaradó nézeteltérés:</b> rögzítsd az alábbi táblázatban.</p></div>`; }
        function epit() { tab.innerHTML = '<p><b>Újranyitási feltételek</b></p>'; const tb = el('table'); tb.innerHTML = '<tr><th>Ha teljesül…</th><th>…ezt kell újrafuttatni</th></tr>';
          S.felt.forEach((r, i) => { const tr = el('tr'); [0, 1].forEach(k => { const inp = el('input', {type: 'text'}); inp.value = r[k]; inp.oninput = () => { S.felt[i][k] = inp.value; ment(); }; tr.append(el('td', {}, inp)); }); tb.append(tr); });
          tab.append(tb); const u = el('button', {}, 'Új feltétel'); u.onclick = () => { S.felt.push(['', '']); ment(); epit(); }; tab.append(u);
          const d = el('button', {class: 'masodlagos'}, 'Feljegyzés letöltése (szöveg)'); d.onclick = () => letolt('dontesi-feljegyzes.txt', ki.innerText + '\n\nÚjranyitási feltételek:\n' + S.felt.map(r => '- ' + r[0] + ' → ' + r[1]).join('\n')); tab.append(d); }
        rajz(); epit(); }},
    D49: {cim: 'Három munkaciklus', alap: {mod: 'harom', p: 0.5, het: 6},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div'); t.append(vez, ki);
        valaszto(vez, 'Munkaszervezés', [['egy', 'egyetlen hosszú kör'], ['harom', 'három lezárt munkaciklus']], S.mod, v => { S.mod = v; ment(); rajz(); });
        csuszka(vez, 'Egy alapvető hiba kiderülésének esélye', 0, 1, 0.05, S.p, v => { S.p = v; ment(); rajz(); }, v => szazalek(v, 0)); csuszka(vez, 'Rendelkezésre álló idő (hét)', 3, 12, 1, S.het, v => { S.het = v; ment(); rajz(); });
        function rajz() { const munka = 4; let ujra, tart, felfedez; if (S.mod === 'egy') { felfedez = munka; ujra = S.p * munka * 0.6; } else { felfedez = munka / 3; ujra = S.p * (munka / 3) * 0.6 + (munka * 0.15); }
          tart = S.het - munka - ujra;
          ki.innerHTML = tablaHTML(['Mutató', 'Érték'], [['az első teljes változat elkészülte', f2(felfedez, 1) + '. hét'], ['várható újramunka', f2(ujra, 2) + ' hét'], ['tartalék a határidőig', `<span class="${tart < 0 ? 'hiba' : 'ok'}">${f2(tart, 2)} hét</span>`]]) +
            `<p>${S.mod === 'egy' ? 'A hiba csak a végén derül ki, amikor a javítás a teljes munka nagy részét érinti.' : 'Minden kör végén van átadható eredmény; a hiba már az első körben kiderül, kisebb újramunkával (a körök lezárásának kis többletköltsége mellett).'}</p><p class="megj">Szemléltető modell: 4 hét nettó munka, a hiba a már elkészült rész 60%-át érinti; a három kör lezárása 15% többletmunka.</p>`; }
        rajz(); }},
  }});
