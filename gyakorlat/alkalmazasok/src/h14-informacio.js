// H14 – Az információ értéke (F14): Bayes-frissítés, EVPI, EVSI
function info(S) { const p = S.prior, a = S.talalat, b = S.teves; const Pp = a * p + b * (1 - p), ps = a * p / Pp, ns = (1 - a) * p / (1 - Pp);
  const ev = q => Math.max(0, q * S.siker + (1 - q) * S.kudarc); const EV0 = ev(p), EVPI = p * Math.max(0, S.siker) + (1 - p) * Math.max(0, S.kudarc) - EV0;
  const EVSI = Pp * ev(ps) + (1 - Pp) * ev(ns) - EV0; return {Pp, ps, ns, EV0, EVPI, EVSI, net: EVSI - S.dij, dpos: ev(ps) > 0, dneg: ev(ns) > 0, d0: EV0 > 0}; }
inditas({kulcs: 'h14b', cim: 'Az információ értéke', leiras: 'Prior és poszterior, a tökéletes és a mintainformáció várható értéke a CASE07 bevezetési döntésén (14. fejezet).',
  nezetek: {
    K13: {cim: 'Bayes, EVPI és EVSI', alap: {prior: 0.4, siker: 60, kudarc: -30, talalat: 0.8, teves: 0.2, dij: 2},
      tipp: {kerdes: 'Mekkora a sikeres piac valószínűsége pozitív felmérési eredmény után (prior 0,4, találat 0,8, téves riasztás 0,2)?', egyseg: 'valószínűség', valasz: () => 'P(siker | +) = 0,8·0,4 / 0,44 ≈ 0,727.'},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div'); t.append(vez, ki);
        csuszka(vez, 'Prior: P(siker)', 0, 1, 0.01, S.prior, v => { S.prior = v; ment(); rajz(); }, v => f2(v, 2));
        csuszka(vez, 'Eredmény sikernél (M Ft)', 0, 150, 5, S.siker, v => { S.siker = v; ment(); rajz(); }); csuszka(vez, 'Eredmény kudarcnál (M Ft)', -100, 0, 5, S.kudarc, v => { S.kudarc = v; ment(); rajz(); });
        csuszka(vez, 'Találati valószínűség P(+ | siker)', 0.5, 1, 0.01, S.talalat, v => { S.talalat = v; ment(); rajz(); }, v => f2(v, 2));
        csuszka(vez, 'Téves riasztás P(+ | kudarc)', 0, 0.5, 0.01, S.teves, v => { S.teves = v; ment(); rajz(); }, v => f2(v, 2));
        csuszka(vez, 'A felmérés díja (M Ft)', 0, 20, 0.5, S.dij, v => { S.dij = v; ment(); rajz(); }, v => f2(v, 1));
        const b = el('button', {class: 'masodlagos'}, 'Tökéletes jelzés (találat 1, téves riasztás 0)'); b.onclick = () => { S.talalat = 1; S.teves = 0; ment(); location.reload(); }; vez.append(b);
        function rajz() { const r = info(S);
          ki.innerHTML = tablaHTML(['Mennyiség', 'Érték'], [['P(+) a felmérés pozitív', f2(r.Pp, 3)], ['P(siker | +)', f2(r.ps, 3)], ['P(siker | −)', f2(r.ns, 3)],
            ['Információ nélkül: döntés és várható érték', (r.d0 ? 'bevezetés' : 'elállás') + ', ' + f2(r.EV0, 2)], ['Felméréssel: + esetén / − esetén', (r.dpos ? 'bevezetés' : 'elállás') + ' / ' + (r.dneg ? 'bevezetés' : 'elállás')],
            ['EVPI', f2(r.EVPI, 2)], ['EVSI', f2(r.EVSI, 2)], ['Nettó érték (EVSI − díj)', `<b>${f2(r.net, 2)}</b>`]], {szam: [1]}) +
            `<p>${r.net > 0 ? '<span class="ok">A felmérés megéri.</span>' : '<span class="hiba">A felmérés nem éri meg a díját.</span>'} Mindig 0 ≤ EVSI ≤ EVPI; tökéletes jelzésnél EVSI = EVPI${Math.abs(r.EVSI - r.EVPI) < 1e-9 ? ' (most teljesül)' : ''}.</p>`; }
        rajz(); }},
  }});
