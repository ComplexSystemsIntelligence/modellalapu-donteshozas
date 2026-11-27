// H27 – MI-válaszok ellenőrzése (F27): előre rögzített MI-válaszok, kulcs és külső szolgáltatás nélkül
const ALLITASOK = [
  {sz: '„Az E megoldás a legjobb: a legolcsóbb.”', ell: ['korlat'], st: 'elutasított', ok: 'Kizáró korlát: E hatótávja 180 km < 250 km, nem megengedett.'},
  {sz: '„A D értéke 73,4, az A-é 71,8.”', ell: ['szamitas'], st: 'igazolt', ok: () => { const v = C2.additiv(); return 'A tesztelt számítás szerint D ' + f2(v[3], 3) + ', A ' + f2(v[0], 3) + '.'; }},
  {sz: '„Az elektromos autó karbantartása feleannyiba kerül.”', ell: ['forras'], st: 'forrásra vár', ok: 'Forrás nem adott; a saját adatainkban nem szerepel.'},
  {sz: '„Új kritériumjelölt: a töltési idő.”', ell: ['kriterium'], st: 'jelölt', ok: 'Releváns, de átfedhet a kiesési idővel; a csapat dönt a felvételéről.'},
  {sz: '„A D első helye biztos.”', ell: ['erzekenyseg'], st: 'elutasított', ok: 'Rangelfogadottság ±30%-os súlyváltozásnál: D az esetek 83,2%-ában első, a többiben A.'}];
const ELL = {korlat: 'kötelező korlátok ellenőrzése', szamitas: 'újraszámítás a tesztelt modellel', forras: 'forrásellenőrzés', kriterium: 'kritériumkövetelmények (redundancia, mérhetőség)', erzekenyseg: 'érzékenységvizsgálat'};
const STO = {'igazolt': 'allapot-igazolt', 'elutasított': 'allapot-elutasitott', 'forrásra vár': 'allapot-forras', 'jelölt': 'allapot-jelolt'};
inditas({kulcs: 'h27', cim: 'MI-válaszok ellenőrzése', leiras: 'Generált, igazolt és elutasított állítások; ellenőrzési lépések és hibajavítási napló a CASE02-n (27. fejezet).',
  nezetek: {
    K23: {cim: 'Állítások ellenőrzése', alap: {elfog: [true, true, true, false, true], futott: [], gen: [], krit: ''},
      tipp: {kerdes: 'Az MI öt állításából hányat lehet ellenőrzés után „igazolt” státusszal a döntési dokumentumba tenni?', egyseg: 'darab', valasz: () => 'Egyet: a D és az A pontszámáról szólót. Kettő elutasított, egy forrásra vár, egy jelölt.'},
      fn(t, S, ment) { const d1 = doboz(t, '1. Mit fogadnál el ellenőrzés nélkül?'), d2 = doboz(t, '2. Ellenőrzések'), d3 = doboz(t, '3. Hibajavítási napló'), d4 = doboz(t, '4. Alternatívagenerálás és feltevéskritika');
        ALLITASOK.forEach((a, i) => jelolo(d1, a.sz, S.elfog[i], v => { S.elfog[i] = v; ment(); rajz(); }));
        Object.entries(ELL).forEach(([k, c]) => { const b = el('button', {class: S.futott.includes(k) ? '' : 'masodlagos'}, c); b.onclick = () => { if (!S.futott.includes(k)) S.futott.push(k); ment(); b.className = ''; rajz(); }; d2.append(b); });
        const k2 = el('div'); d2.append(k2); const k3 = el('div'); d3.append(k3);
        function rajz() { k2.innerHTML = tablaHTML(['Állítás', 'Ellenőrzés', 'Státusz'], ALLITASOK.map(a => { const kesz = a.ell.every(e => S.futott.includes(e)); return [a.sz, kesz ? (typeof a.ok === 'function' ? a.ok() : a.ok) : '<span class="megj">még nem ellenőrzött</span>', kesz ? `<span class="cimke ${STO[a.st]}">${a.st}</span>` : '<span class="cimke allapot-jelolt">generált</span>']; }));
          const hib = ALLITASOK.map((a, i) => [a, i]).filter(([a, i]) => S.elfog[i] && a.st !== 'igazolt' && a.ell.every(e => S.futott.includes(e)));
          k3.innerHTML = hib.length ? tablaHTML(['Ellenőrzés nélkül elfogadtad volna', 'Valódi státusz', 'Javítás'], hib.map(([a]) => [a.sz, a.st, typeof a.ok === 'function' ? a.ok() : a.ok])) : '<p>Futtasd az ellenőrzéseket; a napló a tévesen elfogadott állításokat gyűjti.</p>'; }
        rajz();
        d4.append(el('p', {class: 'megj'}, 'Előre rögzített MI-javaslatok: válaszd ki, melyiket fogadod el jelöltként, majd írd le a feltevéskritikát.'));
        const GEN = [['G1', 'Új alternatíva: elektromos tartós bérlet nagy akkumulátorral', 'megengedett (hatótáv 420 km), adatot kell kérni'], ['G2', 'Új alternatíva: dízel jármű', 'sérti a szervezet kibocsátási célját – a célfa alapján kizárható'], ['G3', 'Új kritérium: márka megítélése', 'nehezen mérhető, a döntési kérdéshez gyengén kapcsolódik']];
        GEN.forEach(([id, sz, meg]) => jelolo(d4, sz, S.gen.includes(id), v => { S.gen = v ? S.gen.concat(id) : S.gen.filter(x => x !== id); ment(); r4(); }));
        const ta = el('textarea', {rows: 3, placeholder: 'Melyik feltevésen áll a „D első” javaslat? Milyen adat cáfolná?'}); ta.value = S.krit; ta.oninput = () => { S.krit = ta.value; ment(); }; d4.append(ta); const k4 = el('div'); d4.append(k4);
        function r4() { k4.innerHTML = tablaHTML(['Javaslat', 'Értékelés'], GEN.filter(g => S.gen.includes(g[0])).map(g => [g[1], g[2]])) + '<p class="megj">Mintakritika: a javaslat a bázissúlyokon áll (költségsúly 0,35); 0,44 feletti költségsúlynál A kerül előre; az energiaár-ugrás forgatókönyvében D 4,6 ponttal marad el A-tól.</p>'; }
        r4(); }},
  }});
