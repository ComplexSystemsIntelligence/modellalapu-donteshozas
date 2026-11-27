// H03 – Keretezés és ítélet (F03)
inditas({kulcs: 'h03', cim: 'Keretezés és ítélet', leiras: 'Keretezés, elsüllyedt költség, disszonancia, visszajelzés és elvárások (3. fejezet).',
  nezetek: {
    F03: {cim: 'Keretezés és elsüllyedt költség', alap: {ny: '', ve: '', rejt: false, valasz: ''},
      fn(t, S, ment) {
        const a = doboz(t, '1. lap – Hat telephely sorsa'), ki = el('div');
        a.append(el('p', {}, 'Nyereségkeret: az A program 2 telephelyet biztosan megment; a B program 1/3 eséllyel mind a hatot, 2/3 eséllyel egyet sem.'));
        valaszto(a, 'Választásod a nyereségkeretben', [['', '–'], ['A', 'A program'], ['B', 'B program']], S.ny, v => { S.ny = v; ment(); rajz(); });
        a.append(el('p', {}, 'Veszteségkeret: a C program mellett 4 telephely biztosan bezár; a D program mellett 1/3 eséllyel egy sem, 2/3 eséllyel mind a hat.'));
        valaszto(a, 'Választásod a veszteségkeretben', [['', '–'], ['C', 'C program'], ['D', 'D program']], S.ve, v => { S.ve = v; ment(); rajz(); }); a.append(ki);
        function rajz() { if (!S.ny || !S.ve) { ki.innerHTML = ''; return; }
          const kov = (S.ny === 'A') === (S.ve === 'C');
          ki.innerHTML = tablaHTML(['Program', 'Megmaradó telephelyek', 'Várható érték'], [['A = C', '2 biztosan', '2'], ['B = D', '6 (1/3) vagy 0 (2/3)', '1/3·6 + 2/3·0 = 2']]) +
            (kov ? '<p class="ok">A két keretben következetesen választottál.</p>' : '<p class="hiba">A két keretben eltérően választottál, pedig a programok számszerűen azonosak: a különbséget a megfogalmazás okozza.</p>') +
            '<p class="megj">Egyetlen válaszból nem következtetünk személyes hajlamra: a keretezési hatás csoportszintű jelenség.</p>'; }
        rajz();
        const b = doboz(t, '2. lap – Félig elkészült projekt'); const bk = el('div');
        jelolo(b, 'Az eddigi ráfordítás elrejtése', S.rejt, v => { S.rejt = v; ment(); r2(); }); b.append(bk);
        function r2() { bk.innerHTML = `<p>${S.rejt ? '' : 'Az X projektbe eddig 40 millió Ft-ot fektettünk. '}Az X befejezése további 20 millió Ft, várható haszna 15 millió Ft. Az Y projekt 20 millió Ft-ért 25 millió Ft hasznot hoz. Csak az egyikre van keret.</p>`;
          const s = el('select'); [['', '–'], ['X', 'X befejezése'], ['Y', 'Y indítása']].forEach(([v, c]) => s.append(el('option', {value: v}, c))); s.value = S.valasz; s.onchange = () => { S.valasz = s.value; ment(); r2(); }; bk.append(s);
          if (S.valasz) bk.append(el('p', {class: S.valasz === 'Y' ? 'ok' : 'hiba'}, S.valasz === 'Y' ? 'Y: a nettó haszon 5 millió Ft, X-nél −5 millió Ft. A 40 millió Ft elsüllyedt költség, egyik döntés sem hozza vissza.' : 'X: a befejezés nettó haszna −5 millió Ft, Y-é +5 millió Ft. Az eddigi 40 millió Ft elsüllyedt költség, nem számít a döntésben.')); }
        r2(); }},
    D15: {cim: 'Vélekedés és cselekvés', alap: {ut: ''},
      tipp: {kerdes: 'Mi a gyakoribb feloldás, ha valaki egy rossz döntés mellett már elköteleződött?', opciok: ['a vélekedés igazítása a cselekvéshez', 'a cselekvés megváltoztatása'], valasz: () => 'A disszonanciaelmélet szerint gyakran a vélekedés igazodik a már megtett cselekvéshez (önigazolás), ezért érdemes előre rögzíteni a kilépési pontot.'},
      fn(t, S, ment) { t.append(el('p', {}, 'Péter három hónapja egy drága projektmenedzsment-szoftvert választott a csapatnak. A csapat alig használja, és a határidők sem javultak. Péter úgy tartja magáról, hogy jól ítéli meg az eszközöket.'));
        const ki = el('div');
        valaszto(t, 'Hogyan oldja fel a feszültséget?', [['', '–'], ['v', 'vélekedés: „a csapat még nem tanulta meg, adni kell neki időt”'], ['c', 'cselekvés: mérhető kilépési pontot tűz ki, és ha nem javul, vált'], ['i', 'indoklás: „a többi eszköz is ilyen lett volna”']], S.ut, v => { S.ut = v; ment(); rajz(); });
        t.append(ki);
        function rajz() { const k = {v: ['Újabb képzésre és licencre költ', 'A döntés felülvizsgálata halasztódik; a költség nő, a tanulság elmarad.'],
          c: ['Hat hét múlva megnézi a használati arányt (cél: 70%)', 'A döntés ellenőrizhetővé válik; ha nem teljesül, a váltás nem kudarc, hanem előre vállalt lépés.'],
          i: ['Nem változtat semmin', 'A disszonancia csökken, de a probléma marad; a következő eszközválasztásnál ugyanaz ismétlődhet.']}[S.ut];
          ki.innerHTML = k ? `<p><b>Következő döntés:</b> ${k[0]}</p><p>${k[1]}</p>` : ''; }
        rajz(); }},
    D50: {cim: 'Visszajelzések összevetése', alap: {sajat: 7, v: [['vezető', 5, 'a prezentáció túl hosszú volt'], ['kolléga', 8, 'jó adatok'], ['ügyfél', 6, 'nem volt világos az ajánlás']]},
      fn(t, S, ment) { const vez = el('div'), tab = el('div'), ki = el('div'); t.append(vez, tab, ki);
        csuszka(vez, 'Saját megítélés (1–10)', 1, 10, 1, S.sajat, v => { S.sajat = v; ment(); rajz(); });
        function epit() { tab.innerHTML = ''; const tb = el('table'); tb.innerHTML = '<tr><th>Forrás</th><th>Pont (1–10)</th><th>Megjegyzés</th></tr>';
          S.v.forEach((r, i) => { const tr = el('tr'); r.forEach((c, k) => { const inp = el('input', {type: k === 1 ? 'number' : 'text'}); inp.value = c; inp.oninput = () => { S.v[i][k] = k === 1 ? szam(inp.value) : inp.value; ment(); rajz(); }; tr.append(el('td', {}, inp)); }); tb.append(tr); });
          tab.append(tb); const u = el('button', {}, 'Új visszajelzés'); u.onclick = () => { S.v.push(['', 5, '']); ment(); epit(); }; tab.append(u); rajz(); }
        function rajz() { ki.innerHTML = tablaHTML(['Forrás', 'Eltérés a saját megítéléstől', 'Javasolt lépés'], S.v.map(([f, p]) => { const d = p - S.sajat;
          return [f, (d > 0 ? '+' : '') + d, Math.abs(d) <= 1 ? 'elfogadás: egybevág a saját képpel' : Math.abs(d) <= 3 ? 'tisztázó kérdés: „Melyik résznél érezted ezt?”' : 'további forrás bevonása: egy harmadik nézőpont kérése']; })); }
        epit(); }},
    D25: {cim: 'Elvárások és eredmény', alap: {sajat: 8, kulso: 5, ered: 4},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, m);
        csuszka(vez, 'Saját elvárás növekedése (%/év)', 0, 20, 1, S.sajat, v => { S.sajat = v; ment(); rajz(); });
        csuszka(vez, 'Külső elvárás növekedése (%/év)', 0, 20, 1, S.kulso, v => { S.kulso = v; ment(); rajz(); });
        csuszka(vez, 'Tényleges eredmény javulása (%/év)', 0, 20, 1, S.ered, v => { S.ered = v; ment(); rajz(); });
        function rajz() { const p = r => Array.from({length: 6}, (_, i) => [i, 100 * Math.pow(1 + r / 100, i)]);
          vonaldiagram(ki, {sorok: [{nev: 'saját elvárás', pontok: p(S.sajat)}, {nev: 'külső elvárás', pontok: p(S.kulso), szaggatott: true}, {nev: 'tényleges eredmény', pontok: p(S.ered)}], xcimke: 'év', ycimke: 'index (0. év = 100)'});
          const r5 = r => 100 * Math.pow(1 + r / 100, 5), d1 = r5(S.sajat) - r5(S.ered), d2 = r5(S.kulso) - r5(S.ered);
          m.innerHTML = `<p>Az 5. évben a saját elvárás ${f2(d1, 0)}, a külső ${f2(d2, 0)} indexponttal tér el az eredménytől.</p>` + (Math.max(d1, d2) > 10 ? '<p class="hiba">Tartósan nyíló rés: tisztázó kérdés – reális-e a növekedési ütem, és mi támasztja alá?</p>' : '<p class="ok">Az elvárások és az eredmény együtt mozognak.</p>'); }
        rajz(); }},
  }});
