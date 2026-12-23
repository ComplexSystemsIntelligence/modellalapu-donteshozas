// H18 – Rendszerdinamika (F18): hátralék, belülről jövő hullám, ragadozó–zsákmány, állapottér, Solow-modell, logisztikus leképezés
function hatralek(S) { const B = [S.B0]; for (let h = 0; h < S.hetek; h++) { let k = S.kap + (S.forma === 'egyszeri' && h === S.het ? S.extra : 0); if (S.forma === 'tartos' && h >= S.het + S.kes) k += S.tartos;
  if (S.forma === 'visszacs' && h >= S.kes) k += Math.max(0, S.gain * (B[Math.max(0, B.length - 1 - S.kes)] - S.cel)); B.push(Math.max(0, B[B.length - 1] + S.be - k)); } return B; }
inditas({kulcs: 'h18', cim: 'Rendszerdinamika: készletek, visszacsatolás, stabilitás és káosz', leiras: 'Hátralék mint készlet, a késleltetett visszacsatolás okozta hullám, ragadozó–zsákmány ciklus, állapottér és stabilitás, Solow-modell, bifurkáció és káosz (18. fejezet).',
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
    F18: {cim: 'Belülről jövő hullám', alap: {D0: 100, D1: 110, het: 10, L: 6, Ti: 4, Ts: 4, beta: 0, fedez: 2, hetek: 120},
      tipp: {kerdes: 'A vevői kereslet a 10. héten egyszer, 10%-kal megnő, utána állandó. A gyár a rendelést a raktárhiány alapján igazítja, de nem veszi számba, ami a hathetes gyártásban már úton van. Hogyan alkalmazkodik a termelés az új, heti 110-es kereslethez?', opciok: ['néhány hét alatt beáll 110-re', 'egyszer túllő, aztán beáll', 'hónapokig lengve hullámzik'],
        valasz: () => 'Hónapokig lengve hullámzik: a termelés 129-ig fut fel, aztán 95-ig, a kiinduló szint alá esik vissza, és több mint száz hét kell, amíg 1%-on belül beáll. Ha az úton lévő mennyiséget is számba veszed (β = 1), kb. 23 hét alatt beáll.'},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div', {class: 'racs szeles'}), m = el('div'); t.append(vez, ki, m);
        csuszka(vez, 'Kereslet a lépés után', 90, 140, 1, S.D1, v => { S.D1 = v; ment(); rajz(); });
        csuszka(vez, 'Gyártási átfutás, L (hét)', 1, 12, 1, S.L, v => { S.L = v; ment(); rajz(); });
        csuszka(vez, 'Raktár-igazítási idő (hét)', 1, 12, 0.5, S.Ti, v => { S.Ti = v; ment(); rajz(); }, v => f2(v, 1));
        csuszka(vez, 'Keresletsimítás ideje (hét)', 1, 12, 0.5, S.Ts, v => { S.Ts = v; ment(); rajz(); }, v => f2(v, 1));
        csuszka(vez, 'Az úton lévő mennyiség figyelembevétele, β', 0, 1, 0.05, S.beta, v => { S.beta = v; ment(); rajz(); }, v => f2(v, 2));
        csuszka(vez, 'Kívánt raktárfedezet (hét)', 1, 6, 0.5, S.fedez, v => { S.fedez = v; ment(); rajz(); }, v => f2(v, 1));
        const d1 = el('div', {class: 'diagram'}), d2 = el('div', {class: 'diagram'}); ki.append(d1, d2);
        function rajz() {
          const L = Math.round(S.L); let Dv = S.D0, I = S.fedez * S.D0; const pipe = Array(L).fill(S.D0);
          const K = [], P = [], R = [];
          for (let h = 0; h <= S.hetek; h++) { const D = h >= S.het ? S.D1 : S.D0;
            const kesz = pipe.shift(); I = I + kesz - D; Dv = Dv + (D - Dv) / S.Ts;
            const SL = pipe.reduce((a, b) => a + b, 0), Icel = S.fedez * Dv, SLcel = L * Dv;
            const O = Math.max(0, Dv + (Icel - I) / S.Ti + S.beta * (SLcel - SL) / S.Ti); pipe.push(O);
            K.push([h, D]); P.push([h, kesz]); R.push([h, I]); }
          vonaldiagram(d1, {sorok: [{nev: 'vevői kereslet', pontok: K, szin: '#9aa3ad', szaggatott: true}, {nev: 'termelés (beérkezés a raktárba)', pontok: P, szin: '#285780'}], xcimke: 'hét', ycimke: 'heti mennyiség', ymin: 0, mag: 280, szel: 440});
          vonaldiagram(d2, {sorok: [{nev: 'raktárkészlet', pontok: R, szin: '#00B0B9'}], xcimke: 'hét', ycimke: 'darab', mag: 280, szel: 440});
          const csucs = Math.max(...P.map(p => p[1])), lent = Math.min(...P.slice(S.het).map(p => p[1]));
          let be = -1; for (let h = P.length - 1; h >= 0; h--) if (Math.abs(P[h][1] - S.D1) > 0.01 * S.D1 + 0.05) { be = h + 1; break; }
          const beall = be > S.hetek ? 'a vizsgált időszakban nem áll be' : `a lépés után kb. ${be - S.het} hét alatt beáll (±1%)`;
          m.innerHTML = `<p>A termelés csúcsa <b>${f2(csucs, 0)}</b> (a kereslet ${f2(S.D1, 0)}), legalacsonyabb értéke a lépés után ${f2(lent, 0)}. A termelés <b>${beall}</b>.</p>` +
            (csucs > S.D1 + 0.25 * Math.abs(S.D1 - S.D0) + 1 ? '<p class="hiba">A hullám belülről jön: a késleltetés és a raktár visszatöltése miatt a termelés túllő, majd visszaesik.</p>' : '<p class="ok">A termelés túllövés nélkül igazodik az új kereslethez.</p>') +
            '<p class="megj">A rendelési szabály: várható kereslet + (kívánt raktár − raktár)/igazítási idő + β·(kívánt úton lévő − úton lévő)/igazítási idő. A β = 0 a sörjáték játékosainak tipikus viselkedése: a már megrendelt, de még meg nem érkezett mennyiséget nem veszik számba.</p>'; }
        rajz(); }},
    LV: {cim: 'Ragadozó és zsákmány', alap: {a: 1, b: 0.1, c: 0.02, d: 0.5, x0: 40, y0: 9, hal: 0, ido: 40},
      tipp: {kerdes: 'A halászat szünetel (a halászati nyomás 0,2-ről 0-ra csökken). Hogyan változik a ragadozók átlagos aránya a fogásban?', opciok: ['csökken', 'nem változik', 'nő'],
        valasz: () => 'Nő: a modell egyensúlyában a ragadozó átlagos száma (a − h)/b, a zsákmányé (d + h)/c. A halászat megszűnésével a ragadozók átlaga nő, a zsákmányé csökken – ahogy D’Ancona adataiban.'},
      fn(t, S, ment) { const vez = el('div', {class: 'racs'}), ki = el('div', {class: 'racs szeles'}), m = el('div'); t.append(vez, ki, m);
        csuszka(vez, 'Zsákmány szaporodása, a', 0.2, 2, 0.05, S.a, v => { S.a = v; ment(); rajz(); }, v => f2(v, 2));
        csuszka(vez, 'Ragadozás erőssége, b', 0.02, 0.3, 0.01, S.b, v => { S.b = v; ment(); rajz(); }, v => f2(v, 2));
        csuszka(vez, 'Ragadozó gyarapodása, c', 0.005, 0.06, 0.001, S.c, v => { S.c = v; ment(); rajz(); }, v => f2(v, 3));
        csuszka(vez, 'Ragadozó pusztulása, d', 0.1, 1.5, 0.05, S.d, v => { S.d = v; ment(); rajz(); }, v => f2(v, 2));
        csuszka(vez, 'Halászati nyomás, h', 0, 0.4, 0.02, S.hal, v => { S.hal = v; ment(); rajz(); }, v => f2(v, 2));
        csuszka(vez, 'Kezdeti zsákmány', 5, 100, 1, S.x0, v => { S.x0 = v; ment(); rajz(); });
        csuszka(vez, 'Kezdeti ragadozó', 1, 30, 1, S.y0, v => { S.y0 = v; ment(); rajz(); });
        const d1 = el('div', {class: 'diagram'}), d2 = el('div', {class: 'diagram'}); ki.append(d1, d2);
        function rajz() { const dt = 0.01, a = S.a - S.hal, d = S.d + S.hal; let x = S.x0, y = S.y0; const X = [[0, x]], Y = [[0, y]], F = [[x, y]];
          const f = (x, y) => [a * x - S.b * x * y, S.c * x * y - d * y];
          for (let k = 1; k <= S.ido / dt; k++) { const k1 = f(x, y), k2 = f(x + dt / 2 * k1[0], y + dt / 2 * k1[1]), k3 = f(x + dt / 2 * k2[0], y + dt / 2 * k2[1]), k4 = f(x + dt * k3[0], y + dt * k3[1]);
            x += dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); y += dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]); x = Math.max(x, 1e-6); y = Math.max(y, 1e-6);
            if (k % 10 === 0) { X.push([k * dt, x]); Y.push([k * dt, y]); F.push([x, y]); } }
          vonaldiagram(d1, {sorok: [{nev: 'zsákmány', pontok: X, szin: '#00B0B9'}, {nev: 'ragadozó', pontok: Y, szin: '#285780'}], xcimke: 'idő (év)', ycimke: 'egyedszám', ymin: 0, mag: 280, szel: 440});
          vonaldiagram(d2, {sorok: [{nev: 'pálya az állapotsíkon', pontok: F}], xcimke: 'zsákmány', ycimke: 'ragadozó', xmin: 0, ymin: 0, mag: 280, szel: 440});
          const xs = d / S.c, ys = a / S.b;
          m.innerHTML = a <= 0 ? '<p class="hiba">A halászat erősebb, mint a zsákmány szaporodása: a zsákmány, és vele a ragadozó is eltűnik.</p>' :
            `<p>Egyensúly: zsákmány <b>${f2(xs, 1)}</b>, ragadozó <b>${f2(ys, 1)}</b> (a ragadozók aránya ${f2(100 * ys / (xs + ys), 0)}%). Az egyensúly körül a pályák zárt görbék: a ragadozó negyed periódussal lemaradva követi a zsákmányt.</p>` +
            '<p class="megj">A modell: zsákmány′ = (a − h)·x − b·x·y, ragadozó′ = c·x·y − (d + h)·y. A halászat (h) mindkét fajt gyéríti; a ragadozók átlaga (a − h)/b, a zsákmányé (d + h)/c.</p>'; }
        rajz(); }},
    K33: {cim: 'Állapottér és stabilitás', alap: {alfa: 0.5, tau: 2, x0: 40, het: 30, folyt: false},
      tipp: {kerdes: 'Orsi a kapacitást hetente igazítja (α = 0,5). Mi történik a 40 ügyes többlethátralékkal, ha τ = 0,8 hét alatt akarja ledolgozni?', opciok: ['gyorsabban visszaáll a célszintre', 'lengve, de visszaáll', 'egyre nagyobb lengésekkel távolodik'],
        valasz: () => 'Egyre nagyobb lengésekkel távolodik: a sajátértékek abszolút értéke 1,06 > 1. A rendszer pontosan akkor stabil, ha τ > 1 hét; τ = 2 hétnél |λ| = 0,87, és a lengés csillapodik.'},
      fn(t, S, ment) {
        const vez = el('div', {class: 'racs'}), ki = el('div', {class: 'racs szeles'}), m = el('div'); t.append(vez, ki, m);
        csuszka(vez, 'Igazítási ütem, α (hetente)', 0.05, 1.95, 0.05, S.alfa, v => { S.alfa = v; ment(); rajz(); }, v => f2(v, 2));
        csuszka(vez, 'Lebontási idő, τ (hét)', 0.3, 6, 0.1, S.tau, v => { S.tau = v; ment(); rajz(); }, v => f2(v, 1));
        csuszka(vez, 'Kezdeti többlethátralék (ügy)', -60, 60, 5, S.x0, v => { S.x0 = v; ment(); rajz(); });
        csuszka(vez, 'Hetek száma', 10, 60, 5, S.het, v => { S.het = v; ment(); rajz(); });
        jelolo(vez, 'Összevetés a folytonos, minden pillanatban igazító változattal', S.folyt, v => { S.folyt = v; ment(); rajz(); });
        const d1 = el('div', {class: 'diagram'}), d2 = el('div', {class: 'diagram'}); ki.append(d1, d2);
        function rajz() {
          const a = S.alfa, tau = S.tau; let x = [S.x0, 0]; const P = [[0, x[0], x[1]]];
          for (let k = 1; k <= S.het; k++) { x = [x[0] - x[1], a / tau * x[0] + (1 - a) * x[1]]; P.push([k, x[0], x[1]]); if (Math.abs(x[0]) > 1e5) break; }
          const tr = 2 - a, det = 1 - a + a / tau, disc = tr * tr - 4 * det;
          let l1 = 0, l2 = 0, mod; if (disc >= 0) { l1 = (tr + Math.sqrt(disc)) / 2; l2 = (tr - Math.sqrt(disc)) / 2; mod = Math.max(Math.abs(l1), Math.abs(l2)); } else mod = Math.sqrt(det);
          const sorok = [{nev: 'heti döntések', pontok: P.map(p => [p[0], p[1]])}]; let C = null;
          if (S.folyt) { C = []; let y = [S.x0, 0]; const dt = 0.01; C.push([0, y[0], y[1]]);
            for (let k = 1; k <= Math.round(S.het / dt); k++) { y = [y[0] - dt * y[1], y[1] + dt * a * (y[0] / tau - y[1])]; if (k % 10 === 0) C.push([k * dt, y[0], y[1]]); }
            sorok.push({nev: 'folytonos igazítás', pontok: C.map(p => [p[0], p[1]]), szin: '#3E8E63', szaggatott: true}); }
          const cl = (v, L) => Math.max(-L, Math.min(L, v));
          const L1 = Math.max(60, Math.min(300, Math.max(...P.map(p => Math.abs(p[1]))))), L2 = Math.max(40, Math.min(250, Math.max(...P.map(p => Math.abs(p[2])))));
          vonaldiagram(d1, {sorok: sorok.map(s => ({...s, pontok: s.pontok.map(p => [p[0], cl(p[1], L1)])})), xcimke: 'hét', ycimke: 'hátralék eltérése, x₁ (ügy)', ymin: -L1, ymax: L1, xmin: 0, xmax: S.het, mag: 300, szel: 440});
          const W = 440, H = 320, mg = 36, X = v => mg + (v + L1) / (2 * L1) * (W - 2 * mg), Y = v => H - mg - (v + L2) / (2 * L2) * (H - 2 * mg);
          let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px"><rect x="${mg}" y="${mg}" width="${W - 2 * mg}" height="${H - 2 * mg}" fill="#fafbfc" stroke="#dde3ea"/>`;
          s += `<line x1="${X(-L1)}" x2="${X(L1)}" y1="${Y(0)}" y2="${Y(0)}" stroke="#9aa3ad"/><line x1="${X(0)}" x2="${X(0)}" y1="${Y(-L2)}" y2="${Y(L2)}" stroke="#9aa3ad"/>`;
          s += `<text x="${W - mg}" y="${Y(0) - 6}" font-size="11" text-anchor="end" fill="#1B3A57">x₁: hátralék</text><text x="${X(0) + 6}" y="${mg + 13}" font-size="11" fill="#1B3A57">x₂: többletkapacitás</text>`;
          const ut = arr => arr.map((p, i) => (i ? 'L' : 'M') + X(cl(p[1], L1)).toFixed(1) + ',' + Y(cl(p[2], L2)).toFixed(1)).join('');
          if (C) s += `<path d="${ut(C)}" fill="none" stroke="#3E8E63" stroke-width="1.6" stroke-dasharray="5 3"/>`;
          s += `<path d="${ut(P)}" fill="none" stroke="#285780" stroke-width="1.5"/>`;
          P.forEach((p, i) => { s += `<circle cx="${X(cl(p[1], L1)).toFixed(1)}" cy="${Y(cl(p[2], L2)).toFixed(1)}" r="${i ? 2.4 : 5}" fill="${i ? '#285780' : '#00B0B9'}"/>`; });
          s += `<text x="${mg}" y="${H - 10}" font-size="10.5" fill="#4b5563">állapotsík · ±${fmt(L1)} ügy × ±${fmt(L2)} ügy/hét · türkiz: kezdőállapot</text>`;
          d2.innerHTML = s + '</svg>';
          const sajat = disc >= 0 ? `λ₁ = ${f2(l1, 3)}, λ₂ = ${f2(l2, 3)} (valós: lengés nélkül)` : `λ = ${f2(tr / 2, 3)} ± ${f2(Math.sqrt(-disc) / 2, 3)} i (komplex: lengés)`;
          m.innerHTML = `<p>Az A mátrix sajátértékei: ${sajat}; a legnagyobb abszolút érték <b>${f2(mod, 3)}</b>.</p>` +
            (Math.abs(mod - 1) < 1e-6 ? '<p class="hiba">Stabilitási határ: a lengés nem csillapodik és nem is erősödik.</p>' : mod < 1 ? '<p class="ok">Stabil: minden sajátérték abszolút értéke 1-nél kisebb, a hátralék visszaáll a célszintre.</p>' : '<p class="hiba">Instabil: van 1-nél nagyobb abszolút értékű sajátérték, a kilengések egyre nőnek.</p>') +
            `<p class="megj">0 &lt; α &lt; 2 mellett a heti döntésekkel működő rendszer pontosan akkor stabil, ha τ &gt; 1 hét (most τ = ${f2(tau, 1)} hét). ` +
            (S.folyt ? 'A folytonos változat mátrixának nyoma −α, determinánsa α/τ, így sajátértékeinek valós része mindig negatív: bármely τ mellett stabil. Az instabilitást a heti döntési ritmus okozza.</p>' : 'Kapcsold be a folytonos összevetést, és nézd meg, mi történik ugyanazzal a szabállyal, ha a vezető folyamatosan igazít.</p>'); }
        rajz(); }},
    K34: {cim: 'Solow-modell', alap: {s: 0.25, delta: 0.05, alfa: 1 / 3, A: 1, k0: 1, evek: 150, innov: 0, innovEv: 80},
      tipp: {kerdes: 'Ha a megtakarítási ráta 25%-ról 50%-ra nő (α = 1/3, δ = 0,05), hányszorosára nő hosszú távon az egy főre jutó kibocsátás?', egyseg: 'szorzó',
        valasz: () => 'Kb. 1,41-szeresére (√2): az egyensúlyi kibocsátás az (s/δ)^(α/(1−α)) kifejezéssel arányos, α = 1/3 mellett a megtakarítási ráta négyzetgyökével. Az egyensúlyi fogyasztás közben 1,68-ról 1,58-ra csökken.'},
      fn(t, S, ment) {
        const vez = el('div', {class: 'racs'}), ki = el('div', {class: 'diagram'}), ki2 = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, ki, ki2, m);
        csuszka(vez, 'Megtakarítási ráta, s', 0.05, 0.8, 0.01, S.s, v => { S.s = v; ment(); rajz(); }, v => szazalek(v, 0));
        csuszka(vez, 'Értékcsökkenés, δ (évente)', 0.01, 0.15, 0.005, S.delta, v => { S.delta = v; ment(); rajz(); }, v => szazalek(v, 1));
        csuszka(vez, 'A tőke kibocsátási rugalmassága, α', 0.1, 0.8, 0.01, S.alfa, v => { S.alfa = v; ment(); rajz(); }, v => f2(v, 2));
        csuszka(vez, 'Termelékenység, A', 0.5, 2, 0.05, S.A, v => { S.A = v; ment(); rajz(); }, v => f2(v, 2));
        csuszka(vez, 'Innovációs lökés: A növekedése', 0, 0.5, 0.05, S.innov, v => { S.innov = v; ment(); rajz(); }, v => '+' + szazalek(v, 0));
        csuszka(vez, 'Az innováció éve', 10, 140, 5, S.innovEv, v => { S.innovEv = v; ment(); rajz(); });
        const egy = (s, A) => { const k = (s * A / S.delta) ** (1 / (1 - S.alfa)), y = A * k ** S.alfa; return {k, y, c: (1 - s) * y}; };
        function rajz() {
          let k = S.k0, A = S.A, yel = A * k ** S.alfa; const yp = [[0, yel]], gp = [];
          for (let ev = 1; ev <= S.evek; ev++) { if (S.innov > 0 && ev === S.innovEv) A = S.A * (1 + S.innov); k = k + S.s * A * k ** S.alfa - S.delta * k; const y = A * k ** S.alfa; yp.push([ev, y]); gp.push([ev, 100 * (y / yel - 1)]); yel = y; }
          const e0 = egy(S.s, S.A), e1 = egy(S.s, S.A * (1 + S.innov)), ea = egy(S.alfa, S.A), sorok = [{nev: 'egy főre jutó kibocsátás, y', pontok: yp, vastag: 2.2}, {nev: 'egyensúlyi y*', pontok: [[0, e0.y], [S.evek, e0.y]], szin: '#6B7280', szaggatott: true}];
          if (S.innov > 0) sorok.push({nev: 'egyensúlyi y* az innováció után', pontok: [[S.innovEv, e1.y], [S.evek, e1.y]], szin: '#00B0B9', szaggatott: true});
          vonaldiagram(ki, {sorok, xcimke: 'év', ycimke: 'kibocsátás egy főre', ymin: 0, xmin: 0, xmax: S.evek, mag: 260});
          vonaldiagram(ki2, {sorok: [{nev: 'éves növekedési ütem (%)', pontok: gp, szin: '#3E8E63'}], xcimke: 'év', ycimke: 'növekedés (%)', ymin: Math.min(0, ...gp.map(p => p[1])), xmin: 0, xmax: S.evek, mag: 220});
          m.innerHTML = tablaHTML(['', 'tőke, k*', 'kibocsátás, y*', 'fogyasztás, (1 − s)y*'], [
            ['egyensúly a jelenlegi beállítással', f2(e0.k, 2), f2(e0.y, 3), f2(e0.c, 3)],
            ...(S.innov > 0 ? [['egyensúly az innováció után', f2(e1.k, 2), f2(e1.y, 3), f2(e1.c, 3)]] : []),
            ['aranyszabály (s = α = ' + f2(S.alfa, 2) + ')', f2(ea.k, 2), f2(ea.y, 3), f2(ea.c, 3)]], {szam: [1, 2, 3]}) +
            `<p>A növekedési ütem az 1. évben ${f2(gp[0][1], 1)}%, a 10. évben ${f2(gp[9][1], 1)}%, az 50. évben ${f2(gp[49][1], 2)}%. ` +
            (S.s > S.alfa + 0.005 ? 'A megtakarítási ráta az aranyszabály fölött van: kevesebb megtakarítással hosszú távon többet lehetne fogyasztani.' : S.s < S.alfa - 0.005 ? 'A megtakarítási ráta az aranyszabály alatt van: több megtakarítás hosszú távon növelné a fogyasztást.' : 'A megtakarítási ráta az aranyszabálynak megfelelő: ez maximalizálja az egyensúlyi fogyasztást.') + '</p>' +
            '<p class="megj">A felhalmozás egyensúlyhoz lassul, mert a tőke határhozadéka csökken. Tartós növekedést csak a termelékenység ismételt javulása hoz: próbálj ki egy innovációs lökést.</p>'; }
        rajz(); }},
    K35: {cim: 'Bifurkáció és káosz', alap: {R: 2.8, x0: 0.2, eps: 0.0001, n: 40},
      tipp: {kerdes: 'A logisztikus leképezésben, x(t+1) = R · x(t) · (1 − x(t)), melyik R értéknél kezd a hosszú távú viselkedés két érték között váltakozni?', egyseg: 'R',
        valasz: () => 'R = 3-nál: itt a derivált az egyensúlyban −1, az egyensúly elveszíti stabilitását, és kétlépéses ciklus jelenik meg (periódus-kettőződés). Négyes ciklus 3,449-nél jelenik meg, a káosz kb. 3,57 fölött kezdődik.'},
      fn(t, S, ment) {
        const vez = el('div', {class: 'racs'}), gs = el('div', {class: 'gombsor'}), ki = el('div', {class: 'racs szeles'}), d3 = el('div', {class: 'diagram'}), m = el('div'); t.append(vez, gs, ki, d3, m);
        const rIn = csuszka(vez, 'Szaporodási paraméter, R', 1, 4, 0.005, S.R, v => { S.R = v; ment(); rajz(); }, v => f2(v, 3));
        csuszka(vez, 'Kezdőérték, x₀', 0.01, 0.99, 0.01, S.x0, v => { S.x0 = v; ment(); rajz(); }, v => f2(v, 2));
        valaszto(vez, 'A második pálya eltérése a kezdőértékben', [['0.01', '0,01'], ['0.001', '0,001'], ['0.0001', '0,0001'], ['0.000001', '0,000001']], String(S.eps), v => { S.eps = Number(v); ment(); rajz(); });
        csuszka(vez, 'Lépések száma', 10, 100, 5, S.n, v => { S.n = v; ment(); rajz(); });
        const pok = el('div', {class: 'diagram'}), ido = el('div', {class: 'diagram'}); ki.append(pok, ido);
        let lep = null;
        const ind = gomb(gs, '▶ Pókháló lépésenként', () => { if (fut()) { animacioLeallit(); ind.textContent = '▶ Pókháló lépésenként'; lep = null; rajz(); }
          else { lep = 0; ind.textContent = '❚❚ Megállítás'; animacio(() => { lep++; rajzPok(); if (lep >= S.n) { animacioLeallit(); ind.textContent = '▶ Pókháló lépésenként'; lep = null; } }, 180); } });
        ['2.8', '3.2', '3.5', '3.83', '3.9', '4'].forEach(r => gomb(gs, 'R = ' + r.replace('.', ','), () => { S.R = Number(r); rIn.value = S.R; rIn.previousSibling.querySelector('b').textContent = f2(S.R, 3); ment(); rajz(); }, 'masodlagos'));
        const BW = 640, BH = 260, bc = vaszon(d3, BW, BH), bctx = bc.getContext('2d'), X0 = 44, XW = BW - 60;
        const hatter = document.createElement('canvas'); hatter.width = BW; hatter.height = BH;
        (() => { const c = hatter.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, BW, BH); c.fillStyle = 'rgba(27,58,87,0.35)';
          for (let i = 0; i <= XW; i++) { const R = 2.5 + 1.5 * i / XW; let x = 0.2; for (let k = 0; k < 400; k++) x = R * x * (1 - x); for (let k = 0; k < 120; k++) { x = R * x * (1 - x); c.fillRect(X0 + i, 10 + (1 - x) * (BH - 40), 1, 1); } }
          c.strokeStyle = '#1B3A57'; c.beginPath(); c.moveTo(X0, BH - 30); c.lineTo(X0 + XW, BH - 30); c.moveTo(X0, 10); c.lineTo(X0, BH - 30); c.stroke();
          c.fillStyle = '#4b5563'; c.font = '11px sans-serif'; [2.5, 3, 3.5, 4].forEach(R => c.fillText(String(R).replace('.', ','), X0 + (R - 2.5) / 1.5 * XW - 8, BH - 14));
          c.fillText('R', X0 + XW - 4, BH - 2); c.fillText('1', X0 - 12, 16); c.fillText('0', X0 - 12, BH - 30); c.fillText('hosszú távú x értékek (bifurkációs ábra)', X0 + 8, 22); })();
        const palya = x0 => { const x = [x0]; for (let k = 0; k < S.n; k++) x.push(S.R * x[k] * (1 - x[k])); return x; };
        function rajzPok() {
          const x = palya(S.x0), W = 380, H = 340, mg = 34, X = v => mg + v * (W - 2 * mg), Y = v => H - mg - v * (H - 2 * mg), N = lep === null ? S.n : Math.min(lep, S.n);
          let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px"><rect x="${mg}" y="${mg}" width="${W - 2 * mg}" height="${H - 2 * mg}" fill="#fafbfc" stroke="#c9d1d9"/>`;
          let pb = ''; for (let i = 0; i <= 100; i++) { const v = i / 100; pb += (i ? 'L' : 'M') + X(v).toFixed(1) + ',' + Y(S.R * v * (1 - v)).toFixed(1); }
          s += `<path d="${pb}" fill="none" stroke="#285780" stroke-width="2"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(1)}" y2="${Y(1)}" stroke="#9aa3ad" stroke-dasharray="4 3"/>`;
          let pw = `M${X(x[0]).toFixed(1)},${Y(0).toFixed(1)}`; for (let k = 0; k < N; k++) pw += `L${X(x[k]).toFixed(1)},${Y(x[k + 1]).toFixed(1)}L${X(x[k + 1]).toFixed(1)},${Y(x[k + 1]).toFixed(1)}`;
          s += `<path d="${pw}" fill="none" stroke="#00B0B9" stroke-width="1.1" opacity="0.9"/>`;
          if (N < S.n) s += `<circle cx="${X(x[N]).toFixed(1)}" cy="${Y(N ? x[N] : 0).toFixed(1)}" r="4" fill="#B83A3A"/>`;
          [0, 0.5, 1].forEach(v => { s += `<text x="${X(v)}" y="${H - mg + 14}" font-size="10" text-anchor="middle" fill="#4b5563">${f2(v, 1)}</text><text x="${mg - 5}" y="${Y(v) + 4}" font-size="10" text-anchor="end" fill="#4b5563">${f2(v, 1)}</text>`; });
          s += `<text x="${W / 2}" y="${H - 6}" font-size="11" text-anchor="middle" fill="#1B3A57">x(t)</text><text x="${mg}" y="${mg - 10}" font-size="11" fill="#1B3A57">x(t+1) · pókhálóábra${N < S.n ? ' · ' + N + '. lépés' : ''}</text>`;
          pok.innerHTML = s + '</svg>'; }
        function rajz() {
          rajzPok();
          const a = palya(S.x0), b = palya(Math.min(0.999999, S.x0 + S.eps));
          vonaldiagram(ido, {sorok: [{nev: 'x₀ = ' + f2(S.x0, 2), pontok: a.map((v, i) => [i, v])}, {nev: 'x₀ + ' + String(S.eps).replace('.', ','), pontok: b.map((v, i) => [i, v]), szin: '#00B0B9', szaggatott: true}],
            xcimke: 'lépés (év)', ycimke: 'x', ymin: 0, ymax: 1, xmin: 0, xmax: S.n, mag: 300, szel: 440});
          bctx.drawImage(hatter, 0, 0);
          if (S.R >= 2.5) { const xx = X0 + (S.R - 2.5) / 1.5 * XW; bctx.strokeStyle = '#00B0B9'; bctx.lineWidth = 2; bctx.beginPath(); bctx.moveTo(xx, 10); bctx.lineTo(xx, BH - 30); bctx.stroke(); bctx.lineWidth = 1; }
          let x = 0.2, ly = 0; for (let k = 0; k < 600; k++) x = S.R * x * (1 - x); for (let k = 0; k < 4000; k++) { x = S.R * x * (1 - x); ly += Math.log(Math.abs(S.R * (1 - 2 * x)) + 1e-12); } ly /= 4000;
          const v = []; for (let k = 0; k < 80; k++) { x = S.R * x * (1 - x); v.push(x); }
          let per = 0; for (const p of [1, 2, 3, 4, 5, 6, 7, 8, 16]) { if (v.slice(0, 60).every((y, i) => Math.abs(y - v[i + p]) < 1e-5)) { per = p; break; } }
          let elter = -1; for (let i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > 0.1) { elter = i; break; }
          const xs = 1 - 1 / S.R;
          m.innerHTML = `<p>R = <b>${f2(S.R, 3)}</b> · a nem nulla egyensúly x* = ${f2(xs, 3)}, f′(x*) = 2 − R = ${f2(2 - S.R, 3)}, ezért ${Math.abs(2 - S.R) < 1 ? 'stabil' : 'instabil'} · Ljapunov-exponens: <b>${f2(ly, 3)}</b></p>` +
            `<p>${per === 1 ? 'Hosszú távon egyensúlyba áll.' : per ? `Hosszú távon ${per} érték ismétlődik (${per}-periódusú ciklus).` : ly > 0 ? '<b>Kaotikus</b>: nincs ismétlődés, a közeli pályák exponenciálisan széttartanak.' : 'Nagyon hosszú periódus vagy a káosz határa.'} ` +
            (elter >= 0 ? `A két pálya a(z) ${elter}. lépésben tér el először 0,1-nél jobban.` : `A két pálya ${S.n} lépésen át 0,1-en belül marad.`) + '</p>' +
            '<p class="megj">A bifurkációs ábrán a türkiz vonal a jelenlegi R értéket jelzi. Próbáld ki a periodikus ablakot R ≈ 3,83-nál: a káosz közepén hirtelen háromperiódusú ciklus jelenik meg.</p>'; }
        rajz(); }},
  }});
