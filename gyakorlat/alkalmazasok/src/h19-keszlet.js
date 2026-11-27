// H19 – Készlet és visszacsatolás (F19): heti hátralékpálya
function hatralek(S) { const B = [S.B0]; for (let h = 0; h < S.hetek; h++) { let k = S.kap + (S.forma === 'egyszeri' && h === S.het ? S.extra : 0); if (S.forma === 'tartos' && h >= S.het + S.kes) k += S.tartos;
  if (S.forma === 'visszacs' && h >= S.kes) k += Math.max(0, S.gain * (B[Math.max(0, B.length - 1 - S.kes)] - S.cel)); B.push(Math.max(0, B[B.length - 1] + S.be - k)); } return B; }
inditas({kulcs: 'h19', cim: 'Készlet és visszacsatolás', leiras: 'Hátralék mint készlet: beáramlás, kiáramlás, egyszeri és tartós beavatkozás, késleltetett visszacsatolás (19. fejezet).',
  nezetek: {
    K16: {cim: 'Hátralékpálya', alap: {B0: 300, be: 500, kap: 480, forma: 'egyszeri', het: 4, extra: 150, tartos: 40, kes: 2, gain: 0.3, cel: 200, hetek: 20},
      tipp: {kerdes: 'Hol lesz a hátralék a 20. héten, ha a 4. héten egyszer 150-nel több ügyet zárnak le (beérkezés 500, kapacitás 480, kezdő hátralék 300)?', egyseg: 'ügy', valasz: () => '550: az egyszeri pluszhét a hátralékot 250-re viszi le, de utána hetente +20-szal nő tovább, mert a kapacitás tartósan kisebb a beérkezésnél.'},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, m);
        csuszka(vez, 'Heti beérkezés', 400, 600, 5, S.be, v => { S.be = v; ment(); rajz(); }); csuszka(vez, 'Heti kapacitás', 400, 600, 5, S.kap, v => { S.kap = v; ment(); rajz(); });
        valaszto(vez, 'Beavatkozás', [['nincs', 'nincs'], ['egyszeri', 'egyszeri pluszhét'], ['tartos', 'tartós többletkapacitás'], ['visszacs', 'visszacsatolás: a hátralék függvényében']], S.forma, v => { S.forma = v; ment(); rajz(); });
        csuszka(vez, 'A beavatkozás hete', 0, 15, 1, S.het, v => { S.het = v; ment(); rajz(); }); csuszka(vez, 'Egyszeri többlet', 0, 400, 10, S.extra, v => { S.extra = v; ment(); rajz(); });
        csuszka(vez, 'Tartós többlet / hét', 0, 100, 5, S.tartos, v => { S.tartos = v; ment(); rajz(); }); csuszka(vez, 'Késleltetés (hét)', 0, 6, 1, S.kes, v => { S.kes = v; ment(); rajz(); });
        csuszka(vez, 'Visszacsatolás erőssége', 0, 1.5, 0.05, S.gain, v => { S.gain = v; ment(); rajz(); }, v => f2(v, 2)); csuszka(vez, 'Célhátralék', 0, 400, 10, S.cel, v => { S.cel = v; ment(); rajz(); });
        function rajz() { const B = hatralek(S); vonaldiagram(ki, {sorok: [{nev: 'hátralék', pontok: B.map((b, h) => [h, b])}], xcimke: 'hét', ycimke: 'nyitott ügyek', ymin: 0, mag: 280});
          const v = B.slice(-5), d = v.map((x, i) => i ? x - v[i - 1] : 0).slice(1), stab = d.every(x => Math.abs(x) < 1), osc = d.some((x, i) => i && Math.sign(x) !== Math.sign(d[i - 1]) && Math.abs(x) > 5);
          m.innerHTML = `<p>A 20. héten: <b>${f2(B[20], 0)}</b> ügy · nettó áram a végén: ${f2(d[d.length - 1], 0)} / hét</p>` + (stab ? '<p class="ok">A rendszer stabil állapotba ért.</p>' : osc ? '<p class="hiba">A pálya leng: a késleltetett, erős visszacsatolás túllövést okoz.</p>' : '<p class="hiba">A rendszer nem érte el a stabil állapotot: a hátralék tartósan változik.</p>'); }
        rajz(); }},
  }});
