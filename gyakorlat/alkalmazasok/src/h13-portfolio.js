// H13 – Portfólióválasztó (F13): teljes felsorolás, Pareto-front, súlyozott összeg és epszilon-korlát
const PP = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8'], PK = [3, 4, 2, 5, 1, 3, 4, 2], PO = [5, 4, 3, 6, 2, 3, 5, 2], PE = [8, 10, 6, 14, 3, 7, 11, 5], PF = [4, 5, 2, 8, 1, 6, 7, 3];
function csomagok(S) { const L = []; for (let m = 0; m < 256; m++) { const x = PP.map((_, i) => (m >> i) & 1);
  const k = x.reduce((s, v, i) => s + v * PK[i], 0), o = x.reduce((s, v, i) => s + v * PO[i], 0); const ok = k <= S.kK && o <= S.kO && (!S.fugg || x[3] <= x[1]) && (!S.kiz || x[0] + x[6] <= 1);
  L.push({x, nev: PP.filter((_, i) => x[i]).join('+') || '–', k, o, e: x.reduce((s, v, i) => s + v * PE[i], 0), f: x.reduce((s, v, i) => s + v * PF[i], 0), ok}); } return L; }
function front(L) { return L.filter(a => !L.some(b => b.e >= a.e && b.f >= a.f && (b.e > a.e || b.f > a.f))); }
inditas({kulcs: 'h13', cim: 'Portfólióválasztó', leiras: 'Bináris portfólióválasztás a CASE03 nyolc projektjével: megengedett csomagok, Pareto-front, súlyozott összeg, epszilon-korlát (13. fejezet).',
  nezetek: {
    K11: {cim: 'Csomagok és Pareto-front', alap: {kK: 12, kO: 15, fugg: true, kiz: true, w: 0.5, eps: 18},
      tipp: {kerdes: 'A 256 lehetséges csomagból hány megengedett a két keret és a két szabály mellett?', egyseg: 'darab', valasz: () => csomagok({kK: 12, kO: 15, fugg: true, kiz: true}).filter(c => c.ok).length + ' csomag; a legnagyobb eredményű P2+P3+P4+P5 (33; 16).'},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div'), dg = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, dg, m);
        csuszka(vez, 'Költségkeret', 4, 24, 1, S.kK, v => { S.kK = v; ment(); rajz(); }); csuszka(vez, 'Munkaórakeret', 4, 30, 1, S.kO, v => { S.kO = v; ment(); rajz(); });
        jelolo(vez, 'P4 csak P2-vel', S.fugg, v => { S.fugg = v; ment(); rajz(); }); jelolo(vez, 'P1 és P7 kizárja egymást', S.kiz, v => { S.kiz = v; ment(); rajz(); });
        csuszka(vez, 'Súlyozott összeg: az eredmény súlya', 0, 1, 0.05, S.w, v => { S.w = v; ment(); rajz(); }, v => f2(v, 2)); csuszka(vez, 'Epszilon-korlát: fenntarthatóság legalább', 0, 25, 1, S.eps, v => { S.eps = v; ment(); rajz(); });
        function rajz() { const L = csomagok(S), M = L.filter(c => c.ok), F = front(M).sort((a, b) => a.e - b.e);
          const ws = M.reduce((b, c) => (S.w * c.e / 33 + (1 - S.w) * c.f / 19 > S.w * b.e / 33 + (1 - S.w) * b.f / 19 ? c : b), M[0] || {});
          const ep = M.filter(c => c.f >= S.eps).reduce((b, c) => (!b || c.e > b.e || (c.e === b.e && c.f > b.f)) ? c : b, null);
          ki.innerHTML = `<p><b>${M.length}</b> megengedett csomag a 256-ból · Pareto-front: <b>${F.length}</b> pont: ${F.map(c => `(${c.e}; ${c.f})`).join(' ')}</p>`;
          pontdiagram(dg, {xmin: 0, xmax: 40, ymin: 0, ymax: 26, xcimke: 'eredményérték', ycimke: 'fenntarthatósági hozzájárulás', mag: 340,
            pontok: M.map(c => ({x: c.e, y: c.f, r: 3.5, szin: '#A9C4DE'})).concat(F.map(c => ({x: c.e, y: c.f, r: 6, szin: '#3E8E63'}))).concat(ws ? [{x: ws.e, y: ws.f, r: 8, szin: '#285780', nev: 'súlyozott'}] : []).concat(ep ? [{x: ep.e, y: ep.f, r: 8, szin: '#E07B39', nev: 'ε-korlát'}] : []),
            vonalak: [{x1: 0, y1: S.eps, x2: 40, y2: S.eps, szaggatott: true, szin: '#E07B39'}]});
          m.innerHTML = tablaHTML(['Módszer', 'Csomag', 'Költség', 'Óra', 'Eredmény', 'Fenntarthatóság'], [['súlyozott összeg', ws.nev, ws.k, ws.o, ws.e, ws.f], ['ε-korlát', ep ? ep.nev : 'nincs megoldás', ep ? ep.k : '–', ep ? ep.o : '–', ep ? ep.e : '–', ep ? ep.f : '–']]) +
            '<p class="megj">A súlyozott összeg csak a front konvex burkán fekvő (támogatott) pontokat találja meg; az epszilon-korlát a nem támogatott pontokat is.</p>'; }
        rajz(); }},
  }});
