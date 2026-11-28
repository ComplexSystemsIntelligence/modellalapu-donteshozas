// H20 – Markov-állapotok (F20)
const ALL = ['működik', 'javítás alatt', 'cserére vár'];
inditas({kulcs: 'h20', cim: 'Markov-állapotok és sorok', leiras: 'A jármű háromállapotú Markov-lánca (állapoteloszlás, rendelkezésre állás, elnyelés, költség) és a várakozási sorok mint születési–halálozási folyamatok: M/M/1, M/M/c, közös és külön sor (20. fejezet).',
  nezetek: {
    K17: {cim: 'Állapotok és politikák', alap: {pol: 'halasztas', P: {halasztas: [[0.85, 0.12, 0.03], [0.60, 0.35, 0.05], [0, 0, 1]], karbantartas: [[0.92, 0.07, 0.01], [0.60, 0.35, 0.05], [0, 0, 1]]}, p0: [1, 0, 0], ho: 12, csere: false},
      tipp: {kerdes: 'Mekkora a működés valószínűsége két hónap múlva halasztott karbantartás mellett, ha most működik?', egyseg: 'valószínűség', valasz: () => '0,85·0,85 + 0,12·0,60 = 0,7945.'},
      fn(t, S, ment) { const vez = el('div'), tab = el('div'), ki = el('div'), dg = el('div', {class: 'diagram'}); t.append(vez, tab, ki, dg);
        valaszto(vez, 'Politika', [['halasztas', 'karbantartás halasztása'], ['karbantartas', 'megelőző karbantartás (havi 0,04 M Ft)']], S.pol, v => { S.pol = v; ment(); epit(); });
        jelolo(vez, 'Csere után újraindul (a „cserére vár” állapotból működő állapotba)', S.csere, v => { S.csere = v; ment(); rajz(); });
        csuszka(vez, 'Hónapok', 1, 60, 1, S.ho, v => { S.ho = v; ment(); rajz(); });
        function P() { const M = S.P[S.pol].map(r => r.slice()); if (S.csere) M[2] = [1, 0, 0]; return M; }
        function epit() { tab.innerHTML = '<p><b>Átmenetmátrix</b> (sor: honnan, oszlop: hová)</p>'; const tb = el('table'); tb.innerHTML = '<tr><th></th>' + ALL.map(a => `<th>${a}</th>`).join('') + '<th>Összeg</th></tr>';
          S.P[S.pol].forEach((r, i) => { const tr = el('tr'); tr.append(el('td', {}, ALL[i])); r.forEach((x, j) => { const inp = el('input', {type: 'number', step: 0.01, min: 0, max: 1}); inp.value = x; inp.oninput = () => { S.P[S.pol][i][j] = szam(inp.value); ment(); rajz(); }; tr.append(el('td', {}, inp)); });
            tr.append(el('td', {class: 'osszeg'}, '')); tb.append(tr); }); tab.append(tb); rajz(); }
        function rajz() { const M = P(); tab.querySelectorAll('td.osszeg').forEach((td, i) => { const s = S.P[S.pol][i].reduce((a, b) => a + b, 0); td.innerHTML = Math.abs(s - 1) > 1e-9 ? `<span class="hiba">${f2(s, 2)} ≠ 1</span>` : '1'; });
          let p = S.p0.slice(); const sor = [p.slice()]; let kolt = 0, rend = 0; const K = [S.pol === 'karbantartas' ? 0.04 : 0, 0.30, 0.50];
          for (let h = 0; h < S.ho; h++) { kolt += p[0] * K[0] + p[1] * K[1] + p[2] * K[2]; p = [0, 1, 2].map(j => p.reduce((s, x, i) => s + x * M[i][j], 0)); sor.push(p.slice()); rend += p[0]; }
          vonaldiagram(dg, {sorok: ALL.map((a, j) => ({nev: a, pontok: sor.map((q, h) => [h, q[j]])})), xcimke: 'hónap', ycimke: 'valószínűség', ymin: 0, ymax: 1, mag: 260});
          let elny = '–'; if (!S.csere && M[2][2] === 1) { const Q = [[M[0][0], M[0][1]], [M[1][0], M[1][1]]], a = 1 - Q[0][0], b = -Q[0][1], c = -Q[1][0], d = 1 - Q[1][1], det = a * d - b * c; elny = f2((d - b) / det, 1) + ' hónap'; }
          ki.innerHTML = tablaHTML(['Mutató', 'Érték'], [['állapoteloszlás ' + S.ho + ' hónap után', sor[S.ho].map(x => f2(x, 4)).join(' ; ')], ['átlagos rendelkezésre állás', szazalek(rend / S.ho)], ['várható költség (M Ft, a hónap eleji állapot szerint)', f2(kolt, 2)], ['várható idő a cseréig (működő állapotból)', elny]]); }
        epit(); }},
    K36: {cim: 'Várakozási sorok', alap: {lam: 16, mu: 10, c: 2, kozos: false, seb: 4},
      tipp: {kerdes: 'Óránként 16 hallgató érkezik, egy ügyintézés átlagosan 6 percig tart, két ablak van. Hány percet tölt átlagosan egy hallgató az irodában, ha a két ablak előtt két külön sor áll?', egyseg: 'perc',
        valasz: () => '30 percet: mindkét ablak M/M/1 sor λ = 8 és μ = 10 mellett, W = 1/(10 − 8) óra. Egy közös sorral (M/M/2) az átlagos idő csak 16,7 perc, három ablakkal 7,2 perc.'},
      fn(t, S, ment) {
        const vez = el('div', {class: 'racs'}), gs = el('div', {class: 'gombsor'}), cv = el('div'), m = el('div'), ki = el('div', {class: 'diagram'}); t.append(vez, gs, cv, m, ki);
        csuszka(vez, 'Érkezési ráta, λ (fő/óra)', 1, 40, 1, S.lam, v => { S.lam = v; ment(); ujra(); });
        csuszka(vez, 'Kiszolgálási ráta ablakonként, μ (fő/óra)', 2, 30, 1, S.mu, v => { S.mu = v; ment(); ujra(); });
        csuszka(vez, 'Ablakok száma, c', 1, 5, 1, S.c, v => { S.c = v; ment(); ujra(); });
        valaszto(vez, 'Sorszervezés', [['kozos', 'egy közös sor'], ['kulon', 'külön sorok (véletlen választás)']], S.kozos ? 'kozos' : 'kulon', v => { S.kozos = v === 'kozos'; ment(); ujra(); });
        valaszto(vez, 'Animáció sebessége', [['1', 'lassú (1 perc / képkocka)'], ['4', 'közepes (4 perc / képkocka)'], ['20', 'gyors (20 perc / képkocka)']], String(S.seb), v => { S.seb = Number(v); ment(); });
        const W = 640, H = 230, vas = vaszon(cv, W, H), ctx = vas.getContext('2d');
        let r = rng(11), ido = 0, kov = 0, ablak = [], sorok = [], kesz = [];
        const exp = rate => -Math.log(1 - r()) / rate;
        function erlang(lam, mu, c) { const a = lam / mu, rho = a / c; if (rho >= 1) return null; let s = 0, f = 1; for (let k = 0; k < c; k++) { if (k) f *= k; s += a ** k / f; }
          const u = a ** c / (f * c) / (1 - rho), p = u / (s + u), wq = p / (c * mu - lam); return {p, wq, w: wq + 1 / mu}; }
        function indit(j) { const q = S.kozos ? sorok[0] : sorok[j]; if (ablak[j] === null && q.length) ablak[j] = {erk: q.shift(), veg: ido + exp(S.mu)}; }
        function elore(tcel) {
          for (let lepes = 0; lepes < 200000; lepes++) { let jmin = -1, tmin = Infinity; ablak.forEach((a, j) => { if (a && a.veg < tmin) { tmin = a.veg; jmin = j; } });
            const tk = Math.min(kov, tmin); if (tk > tcel) break; ido = tk;
            if (kov <= tmin) { sorok[S.kozos ? 0 : Math.floor(r() * S.c)].push(ido); kov = ido + exp(S.lam); }
            else { kesz.push(60 * (ido - ablak[jmin].erk)); ablak[jmin] = null; }
            for (let j = 0; j < S.c; j++) indit(j);
            if (sorok.reduce((a, q) => a + q.length, 0) > 3000) break; }
          ido = Math.max(ido, tcel); }
        function rajzVas() {
          ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); const c = S.c, sav = (H - 40) / c, bh = Math.min(36, sav - 8), bx = W - 120, max = Math.floor((bx - 60) / 18);
          ctx.font = '12px sans-serif';
          const kor = (x, y) => { ctx.beginPath(); ctx.arc(x, y, 7, 0, 2 * Math.PI); ctx.fill(); };
          for (let j = 0; j < c; j++) { const y = 14 + j * sav + (sav - bh) / 2;
            ctx.fillStyle = ablak[j] ? '#E6EEF6' : '#F1F2F4'; ctx.strokeStyle = '#285780'; ctx.fillRect(bx, y, 100, bh); ctx.strokeRect(bx, y, 100, bh);
            ctx.fillStyle = '#1B3A57'; ctx.fillText((j + 1) + '. ablak', bx + 8, y + bh / 2 + 4);
            if (ablak[j]) { ctx.fillStyle = '#E07B39'; kor(bx + 86, y + bh / 2); } }
          const sorRajz = (q, y) => { ctx.fillStyle = '#4F7FAD'; for (let i = 0; i < Math.min(q.length, max); i++) kor(bx - 20 - i * 18, y); if (q.length > max) { ctx.fillStyle = '#B83A3A'; ctx.fillText('+' + (q.length - max), 6, y + 4); } };
          if (S.kozos) sorRajz(sorok[0], 14 + (H - 40) / 2); else sorok.forEach((q, j) => sorRajz(q, 14 + j * sav + sav / 2));
          ctx.fillStyle = '#4b5563'; ctx.fillText(`szimulált idő: ${f2(ido, 2)} óra · kiszolgálva: ${kesz.length} fő · sorban áll: ${sorok.reduce((a, q) => a + q.length, 0)} fő · narancs: ügyintézés alatt`, 8, H - 8); }
        function szamol() {
          const n = kesz.length, atl = n ? kesz.reduce((a, b) => a + b, 0) / n : NaN, ko = erlang(S.lam, S.mu, S.c), ku = erlang(S.lam / S.c, S.mu, 1), elm = S.kozos ? ko : ku;
          const per = (o, k) => o ? f2(60 * o[k], 1) + ' perc' : '∞';
          m.innerHTML = `<p>Kihasználtság: ρ = λ/(cμ) = <b>${szazalek(S.lam / (S.c * S.mu), 0)}</b>. ${S.lam >= S.c * S.mu ? '<span class="hiba">ρ ≥ 100%: a sor korlátlanul nő, nincs egyensúlyi állapot.</span>' : ''}</p>` +
            tablaHTML(['', `egy közös sor (M/M/${S.c})`, `külön sorok (${S.c} × M/M/1)`], [
              ['átlagos idő a rendszerben (elmélet)', per(ko, 'w'), per(ku, 'w')],
              ['ebből várakozás', per(ko, 'wq'), per(ku, 'wq')],
              ['várni kell (esély)', ko ? szazalek(ko.p, 0) : '100%', ku ? szazalek(ku.p, 0) : '100%'],
              ['átlagosan a rendszerben, L = λW', ko ? f2(S.lam * ko.w, 2) + ' fő' : '∞', ku ? f2(S.lam * ku.w, 2) + ' fő' : '∞']], {szam: [1, 2]}) +
            `<p>Szimuláció (${S.kozos ? 'közös sor' : 'külön sorok'}): ${n} kiszolgált hallgató, átlagos idő a rendszerben <b>${n ? f2(atl, 1) + ' perc' : '–'}</b>${elm && n >= 200 ? ` (elmélet: ${f2(60 * elm.w, 1)} perc)` : ''}.</p>` +
            '<p class="megj">Az érkezések és az ügyintézési idők exponenciális eloszlásúak. Rövid futásnál a mért átlag erősen ingadozik; a „+ 40 óra” gomb egy teljes munkahét forgalmát szimulálja.</p>'; }
        function grafikon() {
          const p1 = [], p2 = [], lmax = 0.98 * S.c * S.mu; for (let i = 1; i <= 120; i++) { const l = lmax * i / 120, a = erlang(l, S.mu, S.c), b = erlang(l / S.c, S.mu, 1); if (a) p1.push([l, 60 * a.w]); if (b) p2.push([l, 60 * b.w]); }
          const ymax = Math.min(Math.max(...p2.map(p => p[1])), 12 * 60 / S.mu), cl = arr => arr.filter(p => p[1] <= ymax), lx = Math.min(S.lam, S.c * S.mu);
          vonaldiagram(ki, {sorok: [{nev: 'egy közös sor', pontok: cl(p1)}, {nev: 'külön sorok', pontok: cl(p2), szin: '#B83A3A'}, {nev: 'jelenlegi λ', pontok: [[lx, 0], [lx, ymax]], szin: '#E07B39', szaggatott: true}],
            xcimke: 'érkezési ráta, λ (fő/óra)', ycimke: 'átlagos idő a rendszerben (perc)', ymin: 0, ymax, xmin: 0, xmax: S.c * S.mu, mag: 260}); }
        const ind = gomb(gs, '▶ Indítás', () => { if (fut()) { animacioLeallit(); ind.textContent = '▶ Indítás'; } else { ind.textContent = '❚❚ Megállítás'; animacio(() => { elore(ido + S.seb / 60); rajzVas(); szamol(); }, 100); } });
        gomb(gs, '+ 40 óra (egy munkahét) egyszerre', () => { elore(ido + 40); rajzVas(); szamol(); }, 'masodlagos');
        gomb(gs, 'Új szimuláció', () => ujra(), 'masodlagos');
        function ujra() { animacioLeallit(); ind.textContent = '▶ Indítás'; r = rng(11); ido = 0; kov = exp(S.lam); ablak = Array.from({length: S.c}, () => null); sorok = S.kozos ? [[]] : Array.from({length: S.c}, () => []); kesz = []; rajzVas(); szamol(); grafikon(); }
        ujra(); }},
  }});
