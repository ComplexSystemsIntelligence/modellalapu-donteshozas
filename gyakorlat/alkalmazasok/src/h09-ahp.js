// H09 – AHP-ítéletek (F09)
function ahp3(a12, a13, a23) { const A = [[1, a12, a13], [1 / a12, 1, a23], [1 / a13, 1 / a23, 1]]; let w = [1 / 3, 1 / 3, 1 / 3];
  for (let k = 0; k < 200; k++) { const v = A.map(r => r.reduce((s, x, j) => s + x * w[j], 0)); const o = v.reduce((a, b) => a + b, 0); w = v.map(x => x / o); }
  const Aw = A.map(r => r.reduce((s, x, j) => s + x * w[j], 0)); const lam = Aw.reduce((s, x, i) => s + x / w[i], 0) / 3; const CI = (lam - 3) / 2, CR = CI / 0.58;
  const g = A.map(r => Math.cbrt(r[0] * r[1] * r[2])); const go = g.reduce((a, b) => a + b, 0); return {A, w, lam, CI, CR, geo: g.map(x => x / go)}; }
const SKALA = [1 / 9, 1 / 8, 1 / 7, 1 / 6, 1 / 5, 1 / 4, 1 / 3, 1 / 2, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const skf = v => v >= 1 ? String(Math.round(v)) : '1/' + Math.round(1 / v);
inditas({kulcs: 'h09', cim: 'AHP-ítéletek', leiras: 'Páros összehasonlítás, sajátvektor, geometriai átlag és konzisztencia (9. fejezet).',
  nezetek: {
    K05: {cim: 'Páros ítéletek és konzisztencia', alap: {i: [9, 11, 9]},
      tipp: {kerdes: 'A konzisztens ítéleteknél (2, 4, 2) mekkora lesz a CR, ha a harmadik ítéletet (2) megfordítod (1/2)?', egyseg: 'CR', valasz: () => { const r = ahp3(2, 4, 0.5); return 'CR ≈ ' + f2(r.CR, 3) + ' (λmax = ' + f2(r.lam, 3) + '), ami meghaladja a 0,10-es elfogadási küszöböt.'; }},
      fn(t, S, ment) { const N = ['gazdaságosság', 'környezet', 'használhatóság']; const vez = el('div'), ki = el('div'); t.append(vez, ki);
        [[0, 1], [0, 2], [1, 2]].forEach(([a, b], k) => csuszka(vez, `${N[a]} vs. ${N[b]}`, 0, 16, 1, S.i[k], v => { S.i[k] = v; ment(); rajz(); }, v => skf(SKALA[v])));
        vez.append(el('p', {class: 'megj'}, 'Saaty-skála: 1 = egyformán fontos, 3 = kissé, 5 = erősen, 7 = nagyon erősen, 9 = rendkívül fontosabb; a reciprok a fordított irányt jelenti.'));
        const b = el('button', {class: 'masodlagos'}, 'Konzisztens példa (2, 4, 2)'); b.onclick = () => { S.i = [9, 11, 9]; ment(); fris(); }; vez.append(b);
        function fris() { vez.querySelectorAll('input[type=range]').forEach((r, k) => { r.value = S.i[k]; r.dispatchEvent(new Event('input')); }); }
        function rajz() { const [a12, a13, a23] = S.i.map(v => SKALA[v]); const r = ahp3(a12, a13, a23);
          const elt = [['a₁₂', a12, a13 / a23], ['a₁₃', a13, a12 * a23], ['a₂₃', a23, a13 / a12]].map(([n, v, k]) => [n, Math.abs(Math.log(v / k))]); const max = elt.reduce((m, x) => x[1] > m[1] ? x : m);
          ki.innerHTML = tablaHTML(['', ...N], r.A.map((row, i) => [N[i], ...row.map(x => f2(x, 3))]), {szam: [1, 2, 3]}) +
            tablaHTML(['Kritérium', 'Sajátvektor', 'Geometriai átlag'], N.map((n, i) => [n, f2(r.w[i], 4), f2(r.geo[i], 4)]), {szam: [1, 2]}) +
            `<p>λ<sub>max</sub> = <b>${f2(r.lam, 4)}</b> · CI = <b>${f2(r.CI, 4)}</b> · CR = <b class="${r.CR > 0.1 ? 'hiba' : 'ok'}">${f2(r.CR, 4)}</b> (RI₃ = 0,58)</p>` +
            (r.CR > 0.1 ? `<p class="hiba">A CR meghaladja a 0,10-et. Leginkább a(z) ${max[0]} ítélet tér el a másik kettőből következő értéktől: érdemes újragondolni.</p>` : '<p class="ok">Az ítéletek elfogadhatóan konzisztensek.</p>'); }
        rajz(); }},
  }});
