// H04 – Morfológiai kombinátor (F04)
const TUL = {celcsoport: ['pályakezdők', 'középvezetők', 'vállalati csapatok', 'nyugdíj előtt állók'], csatorna: ['önálló online', 'élő online', 'jelenléti', 'vegyes'], idozites: ['hétvégi intenzív', 'esti heti', 'munkaidős blokk'], tamogatas: ['mentor', 'közösségi fórum', 'vállalati projekt', 'nincs külön támogatás']};
const SZAB = [['önálló online + vállalati projekt kizárva', k => k.csatorna === 'önálló online' && k.tamogatas === 'vállalati projekt'],
  ['vállalati csapatoknak csak munkaidős blokk', k => k.celcsoport === 'vállalati csapatok' && k.idozites !== 'munkaidős blokk'],
  ['jelenléti képzés nem lehet esti heti', k => k.csatorna === 'jelenléti' && k.idozites === 'esti heti'],
  ['nyugdíj előtt állóknak nincs vállalati projekt', k => k.celcsoport === 'nyugdíj előtt állók' && k.tamogatas === 'vállalati projekt']];
function kombinaciok(tul, akt) { const n = Object.keys(tul); let L = [{}]; n.forEach(k => { L = L.flatMap(c => tul[k].map(v => Object.assign({}, c, {[k]: v}))); }); return {osszes: L.length, ok: L.filter(c => !SZAB.some((s, i) => akt[i] && s[1](c)))}; }
inditas({kulcs: 'h04', cim: 'Morfológiai kombinátor', leiras: 'Lehetőségek szisztematikus keresése: morfológiai tábla, SCAMPER, rejtett korlátok, nézőpontváltás (4. fejezet).',
  nezetek: {
    D08a: {cim: 'Morfológiai tábla', alap: {akt: [true, true, true, true], uj: {}, rovid: []},
      tipp: {kerdes: 'Hány kombináció marad a 192-ből a négy kompatibilitási szabály után?', egyseg: 'darab', valasz: () => kombinaciok(TUL, [1, 1, 1, 1]).ok.length + ' kombináció.'},
      fn(t, S, ment) { const vez = el('div'), ki = el('div'); t.append(vez, ki);
        function tul() { const T = JSON.parse(JSON.stringify(TUL)); for (const [k, v] of Object.entries(S.uj)) v.forEach(x => T[k].push(x)); return T; }
        SZAB.forEach((s, i) => jelolo(vez, s[0], S.akt[i], v => { S.akt[i] = v; ment(); rajz(); }));
        const sor = el('div', {class: 'racs'}); vez.append(sor); const vk = valaszto(sor, 'Tulajdonság', Object.keys(TUL), 'tamogatas', () => {}); const vi = mezo(sor, 'Új változat', '', () => {}, 'text');
        const ub = el('button', {}, 'Hozzáadás'); ub.onclick = () => { if (!vi.value.trim()) return; (S.uj[vk.value] = S.uj[vk.value] || []).push(vi.value.trim()); vi.value = ''; ment(); rajz(); }; vez.append(ub);
        function rajz() { const T = tul(), r = kombinaciok(T, S.akt);
          ki.innerHTML = tablaHTML(['Tulajdonság', 'Változatok'], Object.entries(T).map(([k, v]) => [k, v.join(' · ')])) + `<p class="nagyszam">${r.ok.length} / ${r.osszes}</p><p>megengedett kombináció</p>`;
          const rv = el('div'); ki.append(el('p', {}, el('b', {}, 'Rövidlista (válassz hármat a listából):')), rv);
          const s = el('select'); s.append(el('option', {value: ''}, '– válassz egy kombinációt –')); r.ok.slice(0, 400).forEach((c, i) => s.append(el('option', {value: JSON.stringify(c)}, Object.values(c).join(' | '))));
          s.onchange = () => { if (s.value && S.rovid.length < 3) { S.rovid.push(JSON.parse(s.value)); ment(); rajz(); } }; rv.append(s);
          if (S.rovid.length) { rv.insertAdjacentHTML('beforeend', tablaHTML(Object.keys(TUL), S.rovid.map(c => Object.values(c))));
            const elter = Object.keys(TUL).filter(k => new Set(S.rovid.map(c => c[k])).size === S.rovid.length).length;
            rv.append(el('p', {class: elter >= 3 ? 'ok' : 'hiba'}, `A jelöltek ${elter} tulajdonságban térnek el mind egymástól. ` + (elter >= 3 ? 'Jól lefedik a lehetőségek terét.' : 'Túl hasonlók: válassz a tér más részéről.')));
            const tb = el('button', {class: 'masodlagos'}, 'Rövidlista törlése'); tb.onclick = () => { S.rovid = []; ment(); rajz(); }; rv.append(tb); } }
        rajz(); }},
    D08b: {cim: 'SCAMPER', alap: {k: 'S', uj: {celcsoport: 'pályakezdők', csatorna: 'jelenléti', idozites: 'esti heti', tamogatas: 'nincs külön támogatás'}},
      fn(t, S, ment) { const K = {S: 'Helyettesítés: mit cserélhetnénk le?', C: 'Kombinálás: mit vonhatnánk össze?', A: 'Adaptálás: mit vehetnénk át máshonnan?', M: 'Módosítás: mit nagyítanánk, kicsinyítenénk?', P: 'Más célra használás: kinek lehetne még hasznos?', E: 'Elhagyás: mit hagyhatnánk el?', R: 'Átrendezés: mit fordíthatnánk meg?'};
        const KI = {celcsoport: 'pályakezdők', csatorna: 'jelenléti', idozites: 'esti heti', tamogatas: 'nincs külön támogatás'};
        const vez = el('div'), ki = el('div'); t.append(vez, ki);
        valaszto(vez, 'SCAMPER-kérdés', Object.entries(K), S.k, v => { S.k = v; ment(); rajz(); });
        vez.append(el('p', {class: 'megj'}, 'Kiinduló megoldás: jelenléti esti tanfolyam pályakezdőknek, külön támogatás nélkül. (A jelenléti + esti heti párost a 3. szabály egyébként kizárja – ez is ok a változtatásra.)'));
        const g = el('div', {class: 'racs'}); vez.append(g); Object.keys(TUL).forEach(k => valaszto(g, k, TUL[k], S.uj[k], v => { S.uj[k] = v; ment(); rajz(); }));
        function rajz() { const el2 = Object.keys(KI).filter(k => KI[k] !== S.uj[k]);
          ki.innerHTML = `<p><b>${K[S.k]}</b></p>` + tablaHTML(['Tulajdonság', 'Kiinduló', 'Új változat'], Object.keys(KI).map(k => [k, KI[k], KI[k] !== S.uj[k] ? '<b>' + S.uj[k] + '</b>' : S.uj[k]])) +
            `<p>${el2.length ? 'Eltérés ' + el2.length + ' tulajdonságban: ' + el2.join(', ') + '.' : 'Az új változat még azonos a kiindulóval.'}</p>` + (SZAB.some(s => s[1](S.uj)) ? '<p class="hiba">Az új változat sért egy kompatibilitási szabályt.</p>' : ''); }
        rajz(); }},
    D32: {cim: 'Rejtett korlátok', alap: {jel: [true, true, true, true, true]},
      tipp: {kerdes: 'A kilenc pont feladatban (4 egyenessel, felemelés nélkül) melyik a rejtett korlát?', opciok: ['a vonalak nem léphetnek ki a négyzetből', 'csak vízszintes és függőleges vonal lehet', 'nincs rejtett korlát'], valasz: () => 'Az, hogy a vonalak nem léphetnek ki a pontok négyzetéből: ezt senki sem mondta ki, mégis a legtöbben így értelmezik.'},
      fn(t, S, ment) { const K = [['a képzés csak tanévben indulhat', false, 'esti és nyári intenzív indítás'], ['a hallgatóknak személyesen kell vizsgázniuk', true, null], ['minden csoport legalább 15 fős', false, 'kiscsoportos, mentoráló változat'], ['az oktatók csak egyetemi alkalmazottak lehetnek', false, 'ipari gyakorló szakemberek bevonása'], ['a képzés díja nem haladhatja meg a piaci átlagot', false, 'prémium, vállalati változat']];
        t.append(el('p', {class: 'megj'}, 'Pipáld ki, amelyiket valódi (forrással alátámasztott) korlátnak tartod; a ki nem pipáltakat feloldod.')); const ki = el('div');
        K.forEach((k, i) => jelolo(t, k[0] + (k[1] ? ' (forrás: akkreditációs szabály)' : ' (forrás nélkül)'), S.jel[i], v => { S.jel[i] = v; ment(); rajz(); })); t.append(ki);
        function rajz() { const fel = K.filter((k, i) => !S.jel[i]); ki.innerHTML = (fel.some(k => k[1]) ? '<p class="hiba">Egy forrással alátámasztott korlátot is feloldottál: azt csak a szabály megváltozásával lehet.</p>' : '') +
          '<p><b>Új megoldási utak:</b> ' + (fel.filter(k => !k[1]).map(k => k[2]).join('; ') || 'még nincs feloldott korlát') + '</p>'; }
        rajz(); }},
    D48b: {cim: 'Nézőpontváltás', alap: {k: 'fehér', l: {}},
      fn(t, S, ment) { const H = {'fehér': 'Milyen adataink vannak, és mi hiányzik?', 'piros': 'Mit érzünk az ötlettel kapcsolatban?', 'fekete': 'Mi lehet a kockázat, mi mehet rosszul?', 'sárga': 'Mi az előnye, kinek jó?', 'zöld': 'Milyen új változatok jutnak eszünkbe?', 'kék': 'Hol tartunk a gondolkodásban, mi a következő lépés?'};
        t.append(el('p', {}, 'Ötlet: munkaidős, projektalapú továbbképzés vállalati csapatoknak.')); const vez = el('div'), ki = el('div'); t.append(vez, ki);
        valaszto(vez, 'Gondolkodási szemszög (de Bono)', Object.keys(H).map(k => [k, k + ' – ' + H[k]]), S.k, v => { S.k = v; ment(); rajz(); });
        const i = mezo(vez, 'Új kérdés vagy érv ebből a szemszögből', '', () => {}, 'text'); const b = el('button', {}, 'Hozzáadás'); b.onclick = () => { if (!i.value.trim()) return; (S.l[S.k] = S.l[S.k] || []).push(i.value.trim()); i.value = ''; ment(); rajz(); }; vez.append(b);
        function rajz() { const n = Object.values(S.l).flat().length; ki.innerHTML = tablaHTML(['Szemszög', 'Kérdések és érvek'], Object.keys(H).map(k => [k, (S.l[k] || []).join('<br>') || '<span class="megj">–</span>'])) +
          `<p>Összesen ${n} tétel, ${Object.keys(S.l).filter(k => (S.l[k] || []).length).length} szemszögből.</p>`; }
        rajz(); }},
  }});
