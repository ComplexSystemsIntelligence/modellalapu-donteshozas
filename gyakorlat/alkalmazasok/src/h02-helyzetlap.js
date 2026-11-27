// H02 – Döntési helyzetlap (F02)
const MEZOK = [['kerdes', 'Döntési kérdés'], ['donteshozo', 'Döntéshozó (ki dönt?)'], ['hatarido', 'Határidő'], ['celok', 'Célok (mit akarunk elérni?)'], ['korlatok', 'Kötelező korlátok'],
  ['alternativak', 'Alternatívák'], ['erintettek', 'Érintettek'], ['bizonytalan', 'Fő bizonytalanságok'], ['informacio', 'Hiányzó információ'], ['rendszerhatar', 'Rendszerhatár (mi nem tartozik ide?)']];
const CASE02 = {kerdes: 'Melyik mobilitási megoldást válasszuk a következő öt évre?', donteshozo: 'gazdasági igazgató a flottafelelős javaslatára', hatarido: 'a bérlet lejárta előtt 3 hónappal',
  celok: 'alacsony ötéves költség; kis kibocsátás; megbízható szolgáltatás', korlatok: 'hatótáv legalább 250 km', alternativak: 'A, B, C, D, E', erintettek: '', bizonytalan: 'energiaár, töltési infrastruktúra', informacio: '', rendszerhatar: ''};
inditas({kulcs: 'h02', cim: 'Döntési helyzetlap', leiras: 'A döntési feladat megfogalmazása, a döntés időzítése és a korábbi tapasztalat (2. fejezet).',
  nezetek: {
    K01: {cim: 'Helyzetlap, célfa, érintettek', alap: {lap: {}, erint: [['pénzügyi vezetés', 'nagy', 'nagy'], ['szervizmunkatársak', 'kicsi', 'nagy'], ['fenntarthatósági felelős', 'közepes', 'közepes'], ['ügyfelek', 'kicsi', 'kicsi']]},
      tipp: {kerdes: 'A CASE02 első vázlatában hány információhiány marad a tíz mezőből?', egyseg: 'darab', valasz: () => '3: az érintettek, a hiányzó információ és a rendszerhatár mezője üres (a CASE02 minta betöltésével ellenőrizheted).'},
      fn(t, S, ment) {
        const vez = el('div'), ki = el('div'); t.append(vez, ki);
        const b = el('button', {class: 'masodlagos'}, 'CASE02 vázlat betöltése'); b.onclick = () => { S.lap = Object.assign({}, CASE02); ment(); epit(); }; vez.append(b);
        const lap = el('div', {class: 'racs'}); vez.append(lap);
        function epit() { lap.innerHTML = ''; MEZOK.forEach(([k, c]) => { const d = el('div'); lap.append(d); mezo(d, c, S.lap[k] || '', v => { S.lap[k] = v; ment(); rajz(); }, 'text'); }); rajz(); }
        const er = doboz(t, 'Érintetti térkép: befolyás és érintettség'); const ert = el('div'); er.append(ert);
        function rajz() { const hiany = MEZOK.filter(([k]) => !(S.lap[k] || '').trim());
          ki.innerHTML = `<p><b>Kitöltött mezők:</b> ${MEZOK.length - hiany.length} / ${MEZOK.length}</p>` + (hiany.length ? '<p class="hiba">Hiányzik: ' + hiany.map(x => x[1]).join('; ') + '</p>' : '<p class="ok">A helyzetlap teljes.</p>');
          const celok = (S.lap.celok || '').split(/[;,]/).map(x => x.trim()).filter(Boolean);
          if (celok.length) ki.innerHTML += '<p><b>Célfa → kritériumjelöltek:</b> ' + celok.map(c => `„${c}” → mérhető kritérium kell (mértékegység, irány)`).join('; ') + '</p>';
          const lv = {kicsi: 0, közepes: 1, nagy: 2}, mod = (b, e) => b + e >= 3 ? 'partnerként bevonni' : b >= 1 ? 'konzultálni' : e >= 1 ? 'tájékoztatni, véleményt kérni' : 'tájékoztatni';
          ert.innerHTML = tablaHTML(['Érintett', 'Befolyás', 'Érintettség', 'Javasolt bevonás'], S.erint.map(([n, b, e]) => [n, b, e, mod(lv[b], lv[e])])); }
        epit(); }},
    D10: {cim: 'Döntési időpont', alap: {d: 8},
      fn(t, S, ment) { const vez = el('div'), ki = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, m);
        csuszka(vez, 'A döntés hete (a bérlet a 24. héten jár le; a beszerzés 10 hét)', 0, 24, 1, S.d, v => { S.d = v; ment(); rajz(); });
        function rajz() { const tud = [], nyit = []; for (let w = 0; w <= 24; w++) { tud.push([w, 100 * (1 - Math.exp(-w / 6))]); nyit.push([w, w <= 14 ? 100 - 2 * w : Math.max(0, 72 - 7 * (w - 14))]); }
          vonaldiagram(ki, {sorok: [{nev: 'rendelkezésre álló tudás', pontok: tud}, {nev: 'nyitott lehetőségek', pontok: nyit}, {nev: 'döntési pont', pontok: [[S.d, 0], [S.d, 100]], szaggatott: true, szin: '#B83A3A'}], xcimke: 'hét', ycimke: '%', ymin: 0, ymax: 100});
          const t2 = 100 * (1 - Math.exp(-S.d / 6)), n2 = S.d <= 14 ? 100 - 2 * S.d : Math.max(0, 72 - 7 * (S.d - 14));
          m.innerHTML = `<p>Tudás: <b>${f2(t2, 0)}%</b> · nyitott lehetőségek: <b>${f2(n2, 0)}%</b></p>` + (S.d > 14 ? '<p class="hiba">A döntés a 14. hét után van: a 10 hetes beszerzés már nem fér bele a bérlet lejártáig, a vásárlásos alternatívák kiesnek.</p>' : '<p class="ok">A döntés belefér a beszerzési átfutásba.</p>'); }
        rajz(); }},
    D24: {cim: 'Idővonal és tanulságok', alap: {e: [['0', 'cél', 'olcsóbb flotta'], ['3', 'esemény', 'üzemanyagár-emelkedés'], ['8', 'tanulság', 'a futásteljesítményt alulbecsültük'], ['12', 'tanulság', 'a szerviz elérhetősége fontosabb volt, mint gondoltuk']]},
      fn(t, S, ment) { const tab = el('div'), ki = el('div'); t.append(tab, ki);
        function epit() { tab.innerHTML = ''; const tb = el('table'); tb.innerHTML = '<tr><th>Hónap</th><th>Típus</th><th>Leírás</th><th></th></tr>';
          S.e.forEach((r, i) => { const tr = el('tr'); [0, 1, 2].forEach(k => { const td = el('td'); const inp = k === 1 ? el('select') : el('input', {type: 'text'});
              if (k === 1) ['cél', 'esemény', 'tanulság'].forEach(o => inp.append(el('option', {value: o}, o))); inp.value = r[k]; inp.oninput = inp.onchange = () => { S.e[i][k] = inp.value; ment(); rajz(); }; td.append(inp); tr.append(td); });
            const x = el('button', {class: 'masodlagos'}, 'törlés'); x.onclick = () => { S.e.splice(i, 1); ment(); epit(); }; tr.append(el('td', {}, x)); tb.append(tr); });
          tab.append(tb); const u = el('button', {}, 'Új sor'); u.onclick = () => { S.e.push(['', 'tanulság', '']); ment(); epit(); }; tab.append(u); rajz(); }
        function rajz() { const tan = S.e.filter(r => r[1] === 'tanulság' && r[2]);
          ki.innerHTML = '<p><b>Feltevések a mostani helyzetlapra:</b></p><ul>' + (tan.map(r => `<li>Ellenőrizzük: ${r[2]} (a ${r[0]}. hónapban derült ki).</li>`).join('') || '<li>Még nincs rögzített tanulság.</li>') + '</ul>'; }
        epit(); }},
  }});
