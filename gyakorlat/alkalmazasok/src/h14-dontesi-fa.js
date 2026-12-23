// H14 – Döntési fa visszagöngyölítése (F14)
inditas({kulcs: 'h14', cim: 'Döntési fa', leiras: 'Várható költség, kockázati attitűd, biztos egyenérték és döntési küszöb a szállítási példán (14. fejezet).',
  nezetek: {
    K12: {cim: 'Visszagöngyölítés', alap: {p: 0.4, olcso: 200, uj: 400, kesoi: 400, R: 300, kockazat: true, p2: 0.6},
      tipp: {kerdes: 'Melyik szállítási módot választanád 0,4-es késési esély mellett, ha a várható költséget nézed (ezer Ft)?', opciok: ['közúti szállítás', 'légi szállítás'], valasz: () => 'A közúti szállítást: várható költsége 0,6·200 + 0,4·600 = 360 < 400. Kockázatkerülőként (R = 300) viszont a biztos egyenértéke 425, így a légi szállítás a jobb.'},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div'); t.append(vez, ki);
        csuszka(vez, 'A késés valószínűsége', 0, 1, 0.01, S.p, v => { S.p = v; S.p2 = 1 - v; ment(); rajz(); }, v => f2(v, 2));
        csuszka(vez, 'Az elérés valószínűsége (ellenőrzés: összeg = 1)', 0, 1, 0.01, S.p2, v => { S.p2 = v; ment(); rajz(); }, v => f2(v, 2));
        csuszka(vez, 'Közúti szállítás díja (ezer Ft)', 50, 400, 10, S.olcso, v => { S.olcso = v; ment(); rajz(); }); csuszka(vez, 'Pótlás többletköltsége késés esetén (ezer Ft)', 100, 800, 10, S.uj, v => { S.uj = v; ment(); rajz(); });
        csuszka(vez, 'Légi szállítás díja (ezer Ft)', 100, 800, 10, S.kesoi, v => { S.kesoi = v; ment(); rajz(); });
        jelolo(vez, 'Kockázatkerülő döntéshozó (exponenciális hasznosság)', S.kockazat, v => { S.kockazat = v; ment(); rajz(); }); csuszka(vez, 'Kockázattűrés R', 50, 2000, 10, S.R, v => { S.R = v; ment(); rajz(); });
        function rajz() { const osz = S.p + S.p2; const EV = (1 - S.p) * S.olcso + S.p * (S.olcso + S.uj);
          const CE = S.R * Math.log((1 - S.p) * Math.exp(S.olcso / S.R) + S.p * Math.exp((S.olcso + S.uj) / S.R));
          const pkusz = (S.kesoi - S.olcso) / S.uj; let pce = null; for (let q = 0; q <= 1; q += 0.0005) { const c = S.R * Math.log((1 - q) * Math.exp(S.olcso / S.R) + q * Math.exp((S.olcso + S.uj) / S.R)); if (c >= S.kesoi) { pce = q; break; } }
          const krit = S.kockazat ? CE : EV;
          ki.innerHTML = (Math.abs(osz - 1) > 1e-9 ? `<p class="hiba">A véletlen csomópont valószínűségeinek összege ${f2(osz, 2)}, nem 1: a fa nem értelmezhető.</p>` : '') +
            tablaHTML(['Ág', 'Kimenet', 'Valószínűség', 'Költség'], [['közúti szállítás', 'időben odaér', f2(1 - S.p, 2), S.olcso], ['', 'késik, pótlás', f2(S.p, 2), S.olcso + S.uj], ['légi szállítás', 'biztos', '1', S.kesoi]], {szam: [2, 3]}) +
            `<p>Közúti szállítás várható költsége: <b>${f2(EV, 1)}</b>${S.kockazat ? ` · biztos egyenértéke (R = ${S.R}): <b>${f2(CE, 1)}</b>` : ''} · légi szállítás: <b>${S.kesoi}</b></p>` +
            `<p><b>Döntés:</b> ${krit < S.kesoi ? 'közúti szállítás' : 'légi szállítás'}</p><p>Kockázatsemleges küszöb: p* = (${S.kesoi} − ${S.olcso}) / ${S.uj} = <b>${f2(pkusz, 3)}</b>` + (S.kockazat ? ` · kockázatkerülő küszöb (R = ${S.R}): <b>${pce === null ? '–' : f2(pce, 3)}</b>` : '') + '</p>'; }
        rajz(); }},
  }});
