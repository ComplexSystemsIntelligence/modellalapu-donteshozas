// H19 – Készletek, stabilitás és káosz (F19): hátralék, készletezés, állapottér, Solow-modell, logisztikus leképezés
// Normális eloszlás: sűrűség, eloszlásfüggvény (Abramowitz–Stegun 26.2.17) és kvantilis (Acklam-közelítés)
const phi = z => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
function Phi(z) { const t = 1 / (1 + 0.2316419 * Math.abs(z)), p = phi(z) * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z >= 0 ? 1 - p : p; }
function normInv(p) { if (p <= 0) return -Infinity; if (p >= 1) return Infinity;
  const a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00],
    b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01],
    c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00],
    d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00], pl = 0.02425;
  const farok = q => (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  if (p < pl) return farok(Math.sqrt(-2 * Math.log(p))); if (p > 1 - pl) return -farok(Math.sqrt(-2 * Math.log(1 - p)));
  const q = p - 0.5, r = q * q; return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1); }
function hatralek(S) { const B = [S.B0]; for (let h = 0; h < S.hetek; h++) { let k = S.kap + (S.forma === 'egyszeri' && h === S.het ? S.extra : 0); if (S.forma === 'tartos' && h >= S.het + S.kes) k += S.tartos;
  if (S.forma === 'visszacs' && h >= S.kes) k += Math.max(0, S.gain * (B[Math.max(0, B.length - 1 - S.kes)] - S.cel)); B.push(Math.max(0, B[B.length - 1] + S.be - k)); } return B; }
inditas({kulcs: 'h19', cim: 'Készletek, stabilitás és káosz', leiras: 'Hátralék mint készlet, készletezési modellek (gazdaságos tételnagyság, biztonsági készlet, újságárus-modell), állapottér és stabilitás, Solow-modell, bifurkáció és káosz (19. fejezet).',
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
    K31: {cim: 'Rendelési politika és biztonsági készlet', alap: {D: 1000, S: 20000, h: 4000, Q: 100, R: 28.2, L: 1, sd: 5, mag: 1},
      tipp: {kerdes: 'Lili évente 1000 kg kávét használ el, egy rendelés 20 000 Ft-ba kerül, egy kilogramm egyévi tartása 4000 Ft. Hány kilogrammot rendeljen egyszerre?', egyseg: 'kg',
        valasz: () => '100 kg: Q* = √(2 · 1000 · 20 000 / 4000) = 100, évi 10 rendelés, 400 ezer Ft/év. Havi rendelésnél (kb. 83 kg) a költség csak 1,7%-kal nagyobb, heti rendelésnél 2,7-szeres.'},
      fn(t, S, ment) {
        const vez = el('div', {class: 'racs'}), gs = el('div', {class: 'gombsor'}), ki = el('div', {class: 'diagram'}), m = el('div'), ki2 = el('div', {class: 'diagram'}); t.append(vez, gs, ki, m, ki2);
        const ft = x => Math.round(x).toLocaleString('hu-HU'), inp = {};
        inp.D = csuszka(vez, 'Éves igény, D (kg/év)', 200, 3000, 50, S.D, v => { S.D = v; ment(); rajz(); }, v => ft(v));
        inp.S = csuszka(vez, 'Rendelési költség, S (Ft/rendelés)', 2000, 60000, 1000, S.S, v => { S.S = v; ment(); rajz(); }, v => ft(v));
        inp.h = csuszka(vez, 'Tartási költség, h (Ft/kg/év)', 500, 10000, 250, S.h, v => { S.h = v; ment(); rajz(); }, v => ft(v));
        inp.Q = csuszka(vez, 'Tételnagyság, Q (kg)', 10, 400, 1, S.Q, v => { S.Q = v; ment(); rajz(); }, v => ft(v));
        inp.R = csuszka(vez, 'Újrarendelési pont, R (kg)', 0, 150, 0.5, S.R, v => { S.R = v; ment(); rajz(); }, v => f2(v, 1));
        inp.L = csuszka(vez, 'Átfutási idő, L (hét)', 0, 4, 1, S.L, v => { S.L = v; ment(); rajz(); });
        inp.sd = csuszka(vez, 'A heti igény szórása (kg)', 0, 15, 0.5, S.sd, v => { S.sd = v; ment(); rajz(); }, v => f2(v, 1));
        const allit = (k, v, txt) => { S[k] = v; inp[k].value = v; inp[k].previousSibling.querySelector('b').textContent = txt; };
        gomb(gs, 'Képlet szerinti Q* és 95%-os újrarendelési pont', () => { const q = Math.round(Math.sqrt(2 * S.D * S.S / S.h)), r = Math.round(2 * (S.D / 50 * S.L + 1.645 * S.sd * Math.sqrt(S.L))) / 2;
          allit('Q', q, ft(q)); allit('R', r, f2(r, 1)); ment(); rajz(); });
        gomb(gs, 'Új véletlen év', () => { S.mag = (S.mag || 1) + 1; ment(); rajz(); }, 'masodlagos');
        function szimulal() {
          const r = rng(1000 + S.mag), d = S.D / 350, sdn = S.sd / Math.sqrt(7), Ln = Math.round(7 * S.L);
          let keszlet = S.R + S.Q, uton = [], db = 0, hiany = 0, ossz = 0, kiszolg = 0, osszK = 0, ciklusHiany = 0, ebben = false; const pont = [[0, keszlet]];
          for (let n = 1; n <= 350; n++) {
            uton = uton.filter(o => { if (o.erk === n) { keszlet += o.q; ebben = false; return false; } return true; });
            const ig = Math.max(0, d + sdn * normalis(r)), kiad = Math.min(ig, keszlet); ossz += ig; kiszolg += kiad; keszlet -= kiad;
            if (ig > kiad + 1e-9) { hiany += ig - kiad; if (!ebben) { ciklusHiany++; ebben = true; } }
            if (keszlet + uton.reduce((a, o) => a + o.q, 0) <= S.R) { db++; if (Ln === 0) { keszlet += S.Q; ebben = false; } else uton.push({q: S.Q, erk: n + Ln}); }
            osszK += keszlet; pont.push([n / 7, keszlet]); }
          return {pont, db, hiany, ossz, kiszolg, atlag: osszK / 350, ciklusHiany}; }
        function rajz() {
          const q = Math.sqrt(2 * S.D * S.S / S.h), K = Q => S.D / Q * S.S + Q / 2 * S.h, d = S.D / 50, sim = szimulal();
          const bk = S.R - d * S.L, sig = S.sd * Math.sqrt(S.L), csl = sig > 0 ? Phi(bk / sig) : (bk >= 0 ? 1 : 0), simK = sim.db * S.S + sim.atlag * S.h;
          vonaldiagram(ki, {sorok: [{nev: 'készlet', pontok: sim.pont, vastag: 1.6}, {nev: 'újrarendelési pont', pontok: [[0, S.R], [50, S.R]], szin: '#E07B39', szaggatott: true}], xcimke: 'hét', ycimke: 'készlet (kg)', ymin: 0, xmin: 0, xmax: 50, mag: 280});
          m.innerHTML = tablaHTML(['', 'képlet (átlagos igény)', 'szimuláció (egy év)'], [
            ['tételnagyság', ft(q) + ' kg (Q*)', ft(S.Q) + ' kg'],
            ['rendelések száma évente', f2(S.D / q, 1), String(sim.db)],
            ['rendelési + tartási költség', ft(K(q)) + ' Ft', ft(simK) + ' Ft'],
            ['a választott Q költsége a képlet szerint', ft(K(S.Q)) + ' Ft (+' + szazalek(K(S.Q) / K(q) - 1) + ')', '–'],
            ['biztonsági készlet, R − dL', f2(bk, 1) + ' kg', '–'],
            ['ciklus-kiszolgálási szint', szazalek(csl), sim.db ? szazalek(1 - sim.ciklusHiany / sim.db) : '–'],
            ['kielégített igény aránya', '–', szazalek(sim.kiszolg / Math.max(1e-9, sim.ossz))]], {szam: [1, 2]}) +
            (sim.ciklusHiany ? `<p class="hiba">Ebben a szimulált évben ${sim.ciklusHiany} rendelési ciklusban fogyott ki a készlet (összesen ${f2(sim.hiany, 1)} kg kielégítetlen igény).</p>` : '<p class="ok">Ebben a szimulált évben egyszer sem fogyott ki a készlet.</p>') +
            '<p class="megj">A szimuláció napi bontásban, véletlen igénnyel számol, egy év 50 hét; a szimulált költség a biztonsági készlet tartását is tartalmazza. A rendelést akkor adjuk le, amikor a raktárkészlet és a már megrendelt mennyiség együtt az újrarendelési pont alá esik. A képlet oszlop a determinisztikus EOQ-modellt és a normális közelítést mutatja.</p>';
          const ym = 3 * K(q) / 1000, sor = f => { const p = []; for (let Q = 10; Q <= 400; Q += 5) { const y = f(Q) / 1000; if (y <= ym) p.push([Q, y]); } return p; };
          vonaldiagram(ki2, {sorok: [{nev: 'összes', pontok: sor(K), vastag: 2.4}, {nev: 'rendelési', pontok: sor(Q => S.D / Q * S.S), szin: '#7A5C99'}, {nev: 'tartási', pontok: sor(Q => Q / 2 * S.h), szin: '#3E8E63'},
            {nev: 'választott Q', pontok: [[S.Q, 0], [S.Q, Math.min(ym, K(S.Q) / 1000)]], szin: '#E07B39', szaggatott: true}], xcimke: 'tételnagyság, Q (kg)', ycimke: 'éves költség (ezer Ft)', ymin: 0, ymax: ym, xmin: 0, xmax: 400, mag: 260}); }
        rajz(); }},
    K32: {cim: 'Újságárus-modell', alap: {p: 10000, c: 4000, v: 1000, mu: 120, sd: 30, Q: 120},
      tipp: {kerdes: 'Kinga 4000 Ft-ért veszi és 10 000 Ft-ért adja a csokrokat, a maradék hétfőn 1000 Ft-ot ér, a várható igény 120 csokor. Kevesebbet, pontosan 120-at vagy többet rendeljen?', opciok: ['kevesebbet', 'pontosan 120-at', 'többet'],
        valasz: () => 'Többet: a kritikus hányados (10 000 − 4000)/(10 000 − 1000) = 0,667 > 0,5, ezért az optimum a várható igény fölött van: Q* ≈ 120 + 0,43 · 30 ≈ 133 csokor, kb. 622 ezer Ft várható nyereséggel (120 csokornál 612 ezer).'},
      fn(t, S, ment) {
        const vez = el('div', {class: 'racs'}), ki = el('div', {class: 'diagram'}), m = el('div'), ki2 = el('div', {class: 'diagram'}); t.append(vez, ki, m, ki2);
        const ft = x => Math.round(x).toLocaleString('hu-HU');
        csuszka(vez, 'Eladási ár, p (Ft)', 2000, 20000, 250, S.p, v => { S.p = v; ment(); rajz(); }, v => ft(v));
        csuszka(vez, 'Beszerzési ár, c (Ft)', 500, 15000, 250, S.c, v => { S.c = v; ment(); rajz(); }, v => ft(v));
        csuszka(vez, 'Maradványérték, v (Ft)', 0, 8000, 250, S.v, v => { S.v = v; ment(); rajz(); }, v => ft(v));
        csuszka(vez, 'Várható igény, μ (csokor)', 20, 300, 5, S.mu, v => { S.mu = v; ment(); rajz(); });
        csuszka(vez, 'Az igény szórása, σ (csokor)', 0, 80, 1, S.sd, v => { S.sd = v; ment(); rajz(); });
        csuszka(vez, 'Rendelt mennyiség, Q (csokor)', 0, 400, 1, S.Q, v => { S.Q = v; ment(); rajz(); });
        const eladas = Q => { if (S.sd <= 0) return Math.min(S.mu, Q); const z = (Q - S.mu) / S.sd; return S.mu - S.sd * (phi(z) - z * (1 - Phi(z))); };
        const nyer = Q => (S.p - S.v) * eladas(Q) - (S.c - S.v) * Q;
        const elfogy = Q => S.sd > 0 ? 1 - Phi((Q - S.mu) / S.sd) : (Q <= S.mu ? 1 : 0);
        function rajz() {
          if (S.c >= S.p) { ki.innerHTML = ki2.innerHTML = ''; m.innerHTML = '<p class="hiba">A beszerzési ár nem kisebb az eladási árnál: nem érdemes rendelni.</p>'; return; }
          if (S.v >= S.c) { ki.innerHTML = ki2.innerHTML = ''; m.innerHTML = '<p class="hiba">A maradványérték eléri a beszerzési árat: a maradék nem okoz veszteséget, így a modell szerint korlátlanul érdemes rendelni. Csökkentsd a maradványértéket.</p>'; return; }
          const cr = (S.p - S.c) / (S.p - S.v), z = normInv(cr), qs = S.sd > 0 ? Math.max(0, S.mu + S.sd * z) : S.mu;
          const xmax = Math.max(S.mu + 4 * S.sd, S.Q, qs) * 1.1, pts = []; for (let i = 0; i <= 200; i++) { const Q = xmax * i / 200; pts.push([Q, nyer(Q) / 1000]); }
          const ymin = Math.min(0, ...pts.map(p => p[1])), ymax = 1.05 * Math.max(...pts.map(p => p[1]));
          vonaldiagram(ki, {sorok: [{nev: 'várható nyereség', pontok: pts, vastag: 2.4}, {nev: 'optimum, Q*', pontok: [[qs, ymin], [qs, nyer(qs) / 1000]], szin: '#3E8E63', szaggatott: true},
            {nev: 'választott Q', pontok: [[S.Q, ymin], [S.Q, nyer(S.Q) / 1000]], szin: '#E07B39', szaggatott: true}, {nev: 'várható igény', pontok: [[S.mu, ymin], [S.mu, ymax]], szin: '#6B7280', szaggatott: true}],
            xcimke: 'rendelt mennyiség (csokor)', ycimke: 'várható nyereség (ezer Ft)', ymin, ymax, xmin: 0, xmax, mag: 280});
          const sorok = [S.Q, qs, S.mu].map(Q => [Q, eladas(Q)]);
          m.innerHTML = tablaHTML(['', 'választott Q', 'optimum, Q*', 'Q = μ'], [
            ['rendelés (csokor)', ...sorok.map(([Q]) => ft(Q))],
            ['várható nyereség', ...sorok.map(([Q]) => ft(nyer(Q)) + ' Ft')],
            ['várható eladás', ...sorok.map(([, e]) => f2(e, 1))],
            ['várható maradék', ...sorok.map(([Q, e]) => f2(Q - e, 1))],
            ['várható elmaradt eladás', ...sorok.map(([, e]) => f2(S.mu - e, 1))],
            ['minden csokor elfogy (esély)', ...sorok.map(([Q]) => szazalek(elfogy(Q), 0))]], {szam: [1, 2, 3]}) +
            `<p>Kritikus hányados: (p − c)/(p − v) = ${ft(S.p - S.c)} / ${ft(S.p - S.v)} = <b>${f2(cr, 3)}</b>, z = ${f2(z, 2)}. ` +
            (cr > 0.5 ? 'Mivel 0,5-nél nagyobb, a várható igénynél <b>többet</b> érdemes rendelni: a hiány drágább, mint a maradék.' : cr < 0.5 ? 'Mivel 0,5-nél kisebb, a várható igénynél <b>kevesebbet</b> érdemes rendelni: a maradék drágább, mint a hiány.' : 'Pontosan 0,5: a várható igényt érdemes rendelni.') + '</p>';
          if (S.sd > 0) { const dens = [], dm = 100 * phi(0) / S.sd; for (let i = 0; i <= 200; i++) { const x = xmax * i / 200; dens.push([x, 100 * phi((x - S.mu) / S.sd) / S.sd]); }
            vonaldiagram(ki2, {sorok: [{nev: 'az igény sűrűségfüggvénye', pontok: dens, szin: '#4F7FAD'}, {nev: 'optimum, Q*', pontok: [[qs, 0], [qs, dm]], szin: '#3E8E63', szaggatott: true}, {nev: 'választott Q', pontok: [[S.Q, 0], [S.Q, dm]], szin: '#E07B39', szaggatott: true}],
              xcimke: 'igény (csokor)', ycimke: 'esély csokronként (%)', ymin: 0, xmin: 0, xmax, mag: 200}); }
          else ki2.innerHTML = '<p class="megj">Szórás nélkül az igény biztos, és az optimum maga a várható igény.</p>'; }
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
          P.forEach((p, i) => { s += `<circle cx="${X(cl(p[1], L1)).toFixed(1)}" cy="${Y(cl(p[2], L2)).toFixed(1)}" r="${i ? 2.4 : 5}" fill="${i ? '#285780' : '#E07B39'}"/>`; });
          s += `<text x="${mg}" y="${H - 10}" font-size="10.5" fill="#4b5563">állapotsík · ±${fmt(L1)} ügy × ±${fmt(L2)} ügy/hét · narancs: kezdőállapot</text>`;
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
          if (S.innov > 0) sorok.push({nev: 'egyensúlyi y* az innováció után', pontok: [[S.innovEv, e1.y], [S.evek, e1.y]], szin: '#E07B39', szaggatott: true});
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
          s += `<path d="${pw}" fill="none" stroke="#E07B39" stroke-width="1.1" opacity="0.9"/>`;
          if (N < S.n) s += `<circle cx="${X(x[N]).toFixed(1)}" cy="${Y(N ? x[N] : 0).toFixed(1)}" r="4" fill="#B83A3A"/>`;
          [0, 0.5, 1].forEach(v => { s += `<text x="${X(v)}" y="${H - mg + 14}" font-size="10" text-anchor="middle" fill="#4b5563">${f2(v, 1)}</text><text x="${mg - 5}" y="${Y(v) + 4}" font-size="10" text-anchor="end" fill="#4b5563">${f2(v, 1)}</text>`; });
          s += `<text x="${W / 2}" y="${H - 6}" font-size="11" text-anchor="middle" fill="#1B3A57">x(t)</text><text x="${mg}" y="${mg - 10}" font-size="11" fill="#1B3A57">x(t+1) · pókhálóábra${N < S.n ? ' · ' + N + '. lépés' : ''}</text>`;
          pok.innerHTML = s + '</svg>'; }
        function rajz() {
          rajzPok();
          const a = palya(S.x0), b = palya(Math.min(0.999999, S.x0 + S.eps));
          vonaldiagram(ido, {sorok: [{nev: 'x₀ = ' + f2(S.x0, 2), pontok: a.map((v, i) => [i, v])}, {nev: 'x₀ + ' + String(S.eps).replace('.', ','), pontok: b.map((v, i) => [i, v]), szin: '#E07B39', szaggatott: true}],
            xcimke: 'lépés (év)', ycimke: 'x', ymin: 0, ymax: 1, xmin: 0, xmax: S.n, mag: 300, szel: 440});
          bctx.drawImage(hatter, 0, 0);
          if (S.R >= 2.5) { const xx = X0 + (S.R - 2.5) / 1.5 * XW; bctx.strokeStyle = '#E07B39'; bctx.lineWidth = 2; bctx.beginPath(); bctx.moveTo(xx, 10); bctx.lineTo(xx, BH - 30); bctx.stroke(); bctx.lineWidth = 1; }
          let x = 0.2, ly = 0; for (let k = 0; k < 600; k++) x = S.R * x * (1 - x); for (let k = 0; k < 4000; k++) { x = S.R * x * (1 - x); ly += Math.log(Math.abs(S.R * (1 - 2 * x)) + 1e-12); } ly /= 4000;
          const v = []; for (let k = 0; k < 80; k++) { x = S.R * x * (1 - x); v.push(x); }
          let per = 0; for (const p of [1, 2, 3, 4, 5, 6, 7, 8, 16]) { if (v.slice(0, 60).every((y, i) => Math.abs(y - v[i + p]) < 1e-5)) { per = p; break; } }
          let elter = -1; for (let i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > 0.1) { elter = i; break; }
          const xs = 1 - 1 / S.R;
          m.innerHTML = `<p>R = <b>${f2(S.R, 3)}</b> · a nem nulla egyensúly x* = ${f2(xs, 3)}, f′(x*) = 2 − R = ${f2(2 - S.R, 3)}, ezért ${Math.abs(2 - S.R) < 1 ? 'stabil' : 'instabil'} · Ljapunov-exponens: <b>${f2(ly, 3)}</b></p>` +
            `<p>${per === 1 ? 'Hosszú távon egyensúlyba áll.' : per ? `Hosszú távon ${per} érték ismétlődik (${per}-periódusú ciklus).` : ly > 0 ? '<b>Kaotikus</b>: nincs ismétlődés, a közeli pályák exponenciálisan széttartanak.' : 'Nagyon hosszú periódus vagy a káosz határa.'} ` +
            (elter >= 0 ? `A két pálya a(z) ${elter}. lépésben tér el először 0,1-nél jobban.` : `A két pálya ${S.n} lépésen át 0,1-en belül marad.`) + '</p>' +
            '<p class="megj">A bifurkációs ábrán a narancs vonal a jelenlegi R értéket jelzi. Próbáld ki a periodikus ablakot R ≈ 3,83-nál: a káosz közepén hirtelen háromperiódusú ciklus jelenik meg.</p>'; }
        rajz(); }},
  }});
