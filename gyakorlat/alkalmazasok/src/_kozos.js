// Közös segédfüggvények a PE tankönyvsorozat böngészős alkalmazásaihoz (MIT licenc)
// Modellalapú döntéshozatal – Döntés közben
const $ = id => document.getElementById(id);
function el(tag, attrs = {}, ...ch) { const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) { if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v); }
  for (const c of ch.flat()) e.append(c instanceof Node ? c : document.createTextNode(c)); return e; }
const SUP = {'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
function fmt(x, sig = 3) {
  if (x === null || x === undefined || isNaN(x)) return '–';
  if (!isFinite(x)) return '∞';
  if (x === 0) return '0';
  const a = Math.abs(x);
  if (a >= 0.01 && a < 1e5) { let d = Math.max(0, sig - 1 - Math.floor(Math.log10(a))); d = Math.min(d, 6);
    return x.toFixed(d).replace('.', ','); }
  const e = Math.floor(Math.log10(a)); const m = x / Math.pow(10, e);
  return m.toFixed(sig - 1).replace('.', ',') + '·10' + String(e).split('').map(c => SUP[c]).join('');
}
function szam(s) { if (typeof s === 'number') return s; if (s === undefined || s === null) return NaN;
  const t = String(s).trim().replace(/\s/g, '').replace(',', '.'); return t === '' ? NaN : Number(t); }
function ment(kulcs, obj) { try { localStorage.setItem('pe-mad-' + kulcs, JSON.stringify(obj)); } catch (e) {} }
function betolt(kulcs) { try { const s = localStorage.getItem('pe-mad-' + kulcs); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
function letolt(nev, szoveg, mime = 'text/plain;charset=utf-8') { const b = new Blob([szoveg], {type: mime});
  const a = el('a', {href: URL.createObjectURL(b), download: nev}); document.body.append(a); a.click(); a.remove(); }
const SZINEK = ['#285780', '#00B0B9', '#3E8E63', '#B83A3A', '#7A5C99', '#D9A520', '#4F7FAD', '#6B7280'];
function tengelyLepes(min, max, n = 5) { const r = max - min; if (r <= 0) return [min];
  const nyers = r / n, p = Math.pow(10, Math.floor(Math.log10(nyers))), f = nyers / p;
  const l = (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p; const t = []; for (let v = Math.ceil(min / l) * l; v <= max + 1e-12 * r; v += l) t.push(+v.toPrecision(12)); return t; }
// Vonaldiagram SVG-ben. series: [{nev, szin, pontok:[[x,y],...], szaggatott}]
function vonaldiagram(tarolo, o) {
  const W = o.szel || 640, H = o.mag || 300, m = {b: 64, j: 14, f: 14, a: 44};
  const pts = o.sorok.flatMap(s => s.pontok).filter(p => isFinite(p[0]) && isFinite(p[1]) && (!o.logy || p[1] > 0));
  if (!pts.length) { tarolo.innerHTML = '<p class="megj">Nincs megjeleníthető adat.</p>'; return; }
  let xmin = o.xmin ?? Math.min(...pts.map(p => p[0])), xmax = o.xmax ?? Math.max(...pts.map(p => p[0]));
  let ymin = o.ymin ?? Math.min(...pts.map(p => p[1])), ymax = o.ymax ?? Math.max(...pts.map(p => p[1]));
  if (o.logy) { ymin = Math.log10(ymin); ymax = Math.log10(ymax); ymin = Math.floor(ymin); ymax = Math.ceil(ymax); if (ymax === ymin) ymax++; }
  else { if (ymax === ymin) { ymax += 1; } if (o.ymin === undefined && ymin > 0 && ymin < 0.3 * ymax) ymin = 0; }
  const X = x => m.b + (x - xmin) / (xmax - xmin) * (W - m.b - m.j);
  const Y = y => { const v = o.logy ? Math.log10(y) : y; return H - m.a - (v - ymin) / (ymax - ymin) * (H - m.a - m.f); };
  let s = `<svg viewBox="0 0 ${W} __MAGASSAG__" width="100%" style="max-width:${W}px" role="img">`;
  const xt = tengelyLepes(xmin, xmax, 6);
  const yt = o.logy ? Array.from({length: ymax - ymin + 1}, (_, i) => ymin + i) : tengelyLepes(ymin, ymax, 5);
  for (const t of yt) { const yy = o.logy ? H - m.a - (t - ymin) / (ymax - ymin) * (H - m.a - m.f) : Y(t);
    s += `<line x1="${m.b}" x2="${W - m.j}" y1="${yy}" y2="${yy}" stroke="#e6e9ee"/><text x="${m.b - 6}" y="${yy + 4}" font-size="11" text-anchor="end" fill="#4b5563">${o.logy ? '10' + String(t).split('').map(c => SUP[c]).join('') : fmt(t, 3)}</text>`; }
  for (const t of xt) { const xx = X(t); s += `<line x1="${xx}" x2="${xx}" y1="${m.f}" y2="${H - m.a}" stroke="#f0f2f5"/><text x="${xx}" y="${H - m.a + 15}" font-size="11" text-anchor="middle" fill="#4b5563">${fmt(t, 3)}</text>`; }
  s += `<line x1="${m.b}" x2="${W - m.j}" y1="${H - m.a}" y2="${H - m.a}" stroke="#1B3A57"/><line x1="${m.b}" x2="${m.b}" y1="${m.f}" y2="${H - m.a}" stroke="#1B3A57"/>`;
  s += `<text x="${(W + m.b) / 2}" y="${H - 8}" font-size="12" text-anchor="middle" fill="#1B3A57">${o.xcimke || ''}</text>`;
  s += `<text transform="translate(14,${(H - m.a) / 2}) rotate(-90)" font-size="12" text-anchor="middle" fill="#1B3A57">${o.ycimke || ''}</text>`;
  o.sorok.forEach((sr, i) => { const szin = sr.szin || SZINEK[i % SZINEK.length];
    const d = sr.pontok.filter(p => isFinite(p[1]) && (!o.logy || p[1] > 0)).map((p, k) => (k ? 'L' : 'M') + X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join('');
    s += `<path d="${d}" fill="none" stroke="${szin}" stroke-width="${sr.vastag || 2}" ${sr.szaggatott ? 'stroke-dasharray="6 4"' : ''}/>`; });
  // jelmagyarázat a diagram alatt, hogy ne takarja a görbéket
  let lx = m.b, ly = H + 4, sorok = 0; o.sorok.forEach((sr, i) => { if (!sr.nev) return; const szin = sr.szin || SZINEK[i % SZINEK.length];
    const w = 34 + 6.4 * sr.nev.length; if (lx > m.b && lx + w > W - m.j) { lx = m.b; ly += 18; } if (!sorok) sorok = 1; else if (lx === m.b) sorok++;
    s += `<line x1="${lx}" x2="${lx + 20}" y1="${ly + 6}" y2="${ly + 6}" stroke="${szin}" stroke-width="2.5" ${sr.szaggatott ? 'stroke-dasharray="6 4"' : ''}/><text x="${lx + 25}" y="${ly + 10}" font-size="11" fill="#1F2933">${sr.nev}</text>`; lx += w + 10; });
  s = s.replace('__MAGASSAG__', String(H + (sorok ? (ly - H) + 18 : 0)));
  tarolo.innerHTML = s + '</svg>';
}
// Vízszintes oszlopdiagram. adatok: [{nev, ertek, szin}], log: logaritmikus tengely
function oszlopdiagram(tarolo, adatok, o = {}) {
  const W = o.szel || 640, sor = 26, m = {b: o.balmargo || 190, j: 70, f: 8}; const H = m.f * 2 + sor * adatok.length + 22;
  const ert = adatok.map(a => a.ertek).filter(v => v > 0); if (!ert.length) { tarolo.innerHTML = ''; return; }
  let lo = o.log ? Math.floor(Math.log10(Math.min(...ert))) : 0, hi = o.log ? Math.ceil(Math.log10(Math.max(...ert))) : Math.max(...ert) * 1.05;
  if (o.log && hi === lo) hi++;
  const X = v => m.b + ((o.log ? Math.log10(v) : v) - lo) / (hi - lo) * (W - m.b - m.j);
  let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px">`;
  adatok.forEach((a, i) => { const y = m.f + i * sor; const x1 = X(Math.max(a.ertek, o.log ? Math.pow(10, lo) : 0));
    s += `<text x="${m.b - 6}" y="${y + 16}" font-size="11.5" text-anchor="end" fill="#1F2933">${a.nev}</text>`;
    s += `<rect x="${m.b}" y="${y + 4}" width="${Math.max(0, x1 - m.b)}" height="${sor - 8}" fill="${a.szin || '#285780'}" rx="2"/>`;
    s += `<text x="${x1 + 5}" y="${y + 16}" font-size="11" fill="#1F2933">${a.felirat ?? fmt(a.ertek)}</text>`; });
  if (o.vonal !== undefined) { const xv = X(o.vonal); s += `<line x1="${xv}" x2="${xv}" y1="${m.f}" y2="${H - 20}" stroke="#B83A3A" stroke-width="1.5" stroke-dasharray="5 3"/><text x="${xv}" y="${H - 6}" font-size="11" text-anchor="middle" fill="#B83A3A">${o.vonalcimke || ''}</text>`; }
  tarolo.innerHTML = s + '</svg>';
}
function osszegzes(ertekek) { return ertekek.reduce((a, b) => a + b, 0); }

// ---- Döntés közben keretrendszer: nézetek, előrejelzés, reflexió ----
const KARTYAK = /*KARTYAK_JSON*/;
const PE_LOGO = `<!--PE_LOGO_HTML-->`;
const KONYV = 'https://complexsystemsintelligence.github.io/modellalapu-donteshozas/kezikonyv/';
function f2(x, d = 2) { return (x === null || x === undefined || !isFinite(x)) ? '–' : Number(x).toFixed(d).replace('.', ','); }
function szazalek(x, d = 1) { return f2(100 * x, d) + '%'; }
function kevert(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
function rng(mag) { let s = mag >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
function normalis(r) { let u = 0, v = 0; while (u === 0) u = r(); v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
function csuszka(p, cimke, min, max, lepes, ertek, fv, kijelzes) {
  const sor = el('div', {class: 'csuszkasor'}); const l = el('label', {}, cimke + ': ');
  const k = el('b', {}, kijelzes ? kijelzes(ertek) : fmt(ertek)); l.append(k);
  const i = el('input', {type: 'range', min, max, step: lepes}); i.value = ertek;
  i.addEventListener('input', () => { const v = Number(i.value); k.textContent = kijelzes ? kijelzes(v) : fmt(v); fv(v); });
  sor.append(l, i); p.append(sor); return i; }
function mezo(p, cimke, ertek, fv, tipus = 'number', attrs = {}) {
  const l = el('label', {}, cimke); const i = el('input', Object.assign({type: tipus}, attrs)); i.value = ertek;
  i.addEventListener('input', () => fv(tipus === 'number' ? szam(i.value) : i.value)); p.append(el('div', {class: 'mezosor'}, l, i)); return i; }
function valaszto(p, cimke, opciok, ertek, fv) {
  const l = el('label', {}, cimke); const s = el('select');
  opciok.forEach(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; const op = el('option', {value: v}, t); if (String(v) === String(ertek)) op.selected = true; s.append(op); });
  s.addEventListener('change', () => fv(s.value)); p.append(el('div', {class: 'mezosor'}, l, s)); return s; }
function jelolo(p, cimke, ertek, fv) { const l = el('label', {class: 'jelolo'}); const i = el('input', {type: 'checkbox'}); i.checked = !!ertek;
  i.addEventListener('change', () => fv(i.checked)); l.append(i, ' ' + cimke); p.append(l); return i; }
function tablaHTML(fej, sorok, o = {}) {
  let h = '<table><thead><tr>' + fej.map((f, i) => `<th class="${o.szam && o.szam.includes(i) ? 'szam' : ''}">${f}</th>`).join('') + '</tr></thead><tbody>';
  sorok.forEach((s, r) => { h += `<tr${o.kiemel && o.kiemel(r) ? ' class="kiemelt"' : ''}>` + s.map((c, i) => `<td class="${o.szam && o.szam.includes(i) ? 'szam' : ''}">${c}</td>`).join('') + '</tr>'; });
  return h + '</tbody></table>'; }
function doboz(p, cim, osztaly = '') { const d = el('div', {class: 'kartya ' + osztaly}); if (cim) d.append(el('h2', {}, cim)); p.append(d); return d; }
// Pontdiagram: pontok [{x,y,nev,szin,r}], opciók: xmin,xmax,ymin,ymax,xcimke,ycimke,vonalak[{x1,y1,x2,y2,szin,szaggatott}], zonak[{x1,y1,x2,y2,szin,felirat}]
function pontdiagram(tarolo, o) {
  const W = o.szel || 560, H = o.mag || 380, m = {b: 56, j: 16, f: 16, a: 44};
  const X = x => m.b + (x - o.xmin) / (o.xmax - o.xmin) * (W - m.b - m.j), Y = y => H - m.a - (y - o.ymin) / (o.ymax - o.ymin) * (H - m.a - m.f);
  let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px">`;
  (o.zonak || []).forEach(z => { s += `<rect x="${X(Math.min(z.x1, z.x2))}" y="${Y(Math.max(z.y1, z.y2))}" width="${Math.abs(X(z.x2) - X(z.x1))}" height="${Math.abs(Y(z.y1) - Y(z.y2))}" fill="${z.szin}" opacity="${z.atl ?? 0.5}"/>`;
    if (z.felirat) s += `<text x="${X((z.x1 + z.x2) / 2)}" y="${Y(Math.max(z.y1, z.y2)) + 14}" font-size="11" text-anchor="middle" fill="#1B3A57">${z.felirat}</text>`; });
  for (const t of tengelyLepes(o.ymin, o.ymax, 5)) s += `<line x1="${m.b}" x2="${W - m.j}" y1="${Y(t)}" y2="${Y(t)}" stroke="#eef1f4"/><text x="${m.b - 6}" y="${Y(t) + 4}" font-size="11" text-anchor="end" fill="#4b5563">${fmt(t, 3)}</text>`;
  for (const t of tengelyLepes(o.xmin, o.xmax, 6)) s += `<text x="${X(t)}" y="${H - m.a + 15}" font-size="11" text-anchor="middle" fill="#4b5563">${fmt(t, 3)}</text>`;
  s += `<line x1="${m.b}" x2="${W - m.j}" y1="${H - m.a}" y2="${H - m.a}" stroke="#1B3A57"/><line x1="${m.b}" x2="${m.b}" y1="${m.f}" y2="${H - m.a}" stroke="#1B3A57"/>`;
  s += `<text x="${(W + m.b) / 2}" y="${H - 8}" font-size="12" text-anchor="middle" fill="#1B3A57">${o.xcimke || ''}</text><text transform="translate(14,${(H - m.a) / 2}) rotate(-90)" font-size="12" text-anchor="middle" fill="#1B3A57">${o.ycimke || ''}</text>`;
  (o.vonalak || []).forEach(v => { s += `<line x1="${X(v.x1)}" y1="${Y(v.y1)}" x2="${X(v.x2)}" y2="${Y(v.y2)}" stroke="${v.szin || '#6B7280'}" stroke-width="${v.v || 1.5}" ${v.szaggatott ? 'stroke-dasharray="5 4"' : ''}/>`; });
  (o.pontok || []).forEach(p => { s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="${p.r || 6}" fill="${p.szin || '#285780'}" stroke="#fff" stroke-width="1.5"/>`;
    if (p.nev) s += `<text x="${X(p.x) + (p.r || 6) + 3}" y="${Y(p.y) + 4}" font-size="11.5" fill="#1F2933">${p.nev}</text>`; });
  tarolo.innerHTML = s + '</svg>'; }
// Gráf rajzolása: csucsok [{x,y,nev,szin,r}] 0..1 koordinátákkal, elek [[i,j,szin]]
function grafrajz(tarolo, csucsok, elek, o = {}) {
  const W = o.szel || 520, H = o.mag || 360, X = x => 24 + x * (W - 48), Y = y => 20 + y * (H - 40);
  let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px">`;
  elek.forEach(([i, j, sz]) => { s += `<line x1="${X(csucsok[i].x)}" y1="${Y(csucsok[i].y)}" x2="${X(csucsok[j].x)}" y2="${Y(csucsok[j].y)}" stroke="${sz || '#A9C4DE'}" stroke-width="2"/>`; });
  csucsok.forEach(c => { s += `<circle cx="${X(c.x)}" cy="${Y(c.y)}" r="${c.r || 13}" fill="${c.szin || '#285780'}" stroke="#fff" stroke-width="2"/><text x="${X(c.x)}" y="${Y(c.y) + 4}" font-size="11" text-anchor="middle" fill="#fff" font-weight="600">${c.nev ?? ''}</text>`; });
  tarolo.innerHTML = s + '</svg>'; }
// Az alkalmazás indítása. cfg: {kulcs, cim, leiras, fejezet, nezetek: {ID: {cim, tipp?: {kerdes, opciok?|egyseg?, valasz: () => szöveg}, fn: (tarolo, S, frissit) => void, alap: {}}}}
// --- Animáció és vászon (nézetváltáskor az animáció automatikusan leáll) ---
let __anim = null;
function animacioLeallit() { if (__anim) { clearInterval(__anim); __anim = null; } }
function animacio(lepes, ms = 120) { animacioLeallit(); __anim = setInterval(() => { try { lepes(); } catch (e) { animacioLeallit(); throw e; } }, ms); return animacioLeallit; }
function fut() { return __anim !== null; }
function vaszon(p, w, h, osztaly = 'vaszon') { const c = el('canvas', {width: w, height: h, class: osztaly}); p.append(c); return c; }
function gomb(p, felirat, fv, osztaly = 'gomb') { const b = el('button', {class: osztaly, type: 'button'}, felirat); b.addEventListener('click', fv); p.append(b); return b; }
// Hisztogram: ertekek tömb, o = {min, max, n, szin, gorbe: x => sűrűség, xcimke, mag, jelolok: [{x, szin, felirat}]}
function hisztogram(tarolo, ertekek, o = {}) {
  const W = o.szel || 640, H = o.mag || 260, m = {b: 48, j: 14, f: 14, a: 40};
  const lo = o.min ?? Math.min(...ertekek), hi = o.max ?? Math.max(...ertekek), n = o.n || 30, d = (hi - lo) / n || 1;
  const db = new Array(n).fill(0); ertekek.forEach(v => { const k = Math.floor((v - lo) / d); if (k >= 0 && k < n) db[k]++; else if (v === hi) db[n - 1]++; });
  const sur = db.map(c => c / (ertekek.length * d));
  let ymax = Math.max(...sur, 1e-9); if (o.gorbe) for (let i = 0; i <= 100; i++) ymax = Math.max(ymax, o.gorbe(lo + (hi - lo) * i / 100));
  ymax *= 1.08;
  const X = x => m.b + (x - lo) / (hi - lo) * (W - m.b - m.j), Y = y => H - m.a - y / ymax * (H - m.a - m.f);
  let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px" role="img">`;
  for (const t of tengelyLepes(lo, hi, 6)) s += `<text x="${X(t)}" y="${H - m.a + 15}" font-size="11" text-anchor="middle" fill="#4b5563">${fmt(t, 3)}</text>`;
  sur.forEach((v, k) => { s += `<rect x="${X(lo + k * d) + 0.5}" y="${Y(v)}" width="${Math.max(0, X(lo + (k + 1) * d) - X(lo + k * d) - 1)}" height="${H - m.a - Y(v)}" fill="${o.szin || '#A9C4DE'}"/>`; });
  if (o.gorbe) { let p = ''; for (let i = 0; i <= 160; i++) { const x = lo + (hi - lo) * i / 160; p += (i ? 'L' : 'M') + X(x).toFixed(1) + ',' + Y(o.gorbe(x)).toFixed(1); } s += `<path d="${p}" fill="none" stroke="#00B0B9" stroke-width="2"/>`; }
  (o.jelolok || []).forEach(j => { s += `<line x1="${X(j.x)}" x2="${X(j.x)}" y1="${m.f}" y2="${H - m.a}" stroke="${j.szin || '#B83A3A'}" stroke-width="2" stroke-dasharray="5 3"/><text x="${X(j.x) + 4}" y="${m.f + 12}" font-size="11" fill="${j.szin || '#B83A3A'}">${j.felirat || ''}</text>`; });
  s += `<line x1="${m.b}" x2="${W - m.j}" y1="${H - m.a}" y2="${H - m.a}" stroke="#1B3A57"/><text x="${(W + m.b) / 2}" y="${H - 8}" font-size="12" text-anchor="middle" fill="#1B3A57">${o.xcimke || ''}</text>`;
  tarolo.innerHTML = s + '</svg>'; }
function inditas(cfg) {
  document.title = cfg.cim + ' – Döntés közben';
  const fej = el('header', {class: 'app'}); const sz = el('div', {class: 'szoveg'}, el('h1', {}, cfg.cim), el('p', {}, cfg.leiras));
  if (PE_LOGO.startsWith('<a')) fej.innerHTML = PE_LOGO; fej.append(sz); document.body.prepend(fej);
  const main = el('main'); fej.after(main);
  const nav = el('nav', {class: 'nezetek'}); main.append(nav);
  const ter = el('div'); main.append(ter);
  main.after(el('footer', {class: 'app'}, 'Modellalapú döntéshozatal – Döntés közben · Pannon Egyetem · kód: MIT licenc · A bevitt adatok csak ebben a böngészőben tárolódnak (ha a böngésző engedi).'));
  const ids = Object.keys(cfg.nezetek);
  ids.forEach(id => { const b = el('button', {class: 'nezetgomb', 'data-id': id}, id + ' · ' + cfg.nezetek[id].cim); b.addEventListener('click', () => { location.hash = id; }); nav.append(b); });
  function mutat() {
    animacioLeallit();
    let id = decodeURIComponent(location.hash.slice(1)); if (!cfg.nezetek[id]) id = ids[0];
    nav.querySelectorAll('button').forEach(b => b.classList.toggle('aktiv', b.dataset.id === id));
    const N = cfg.nezetek[id], k = KARTYAK[id], kulcs = cfg.kulcs + '-' + id;
    const S = Object.assign({}, JSON.parse(JSON.stringify(N.alap || {})), betolt(kulcs) || {});
    ter.innerHTML = '';
    if (k) { const kd = doboz(ter, '', 'nyitokartya'); kd.append(el('div', {class: 'kartyaid'}, id), el('h2', {}, k.cim), el('p', {}, k.helyzet),
        el('p', {class: 'kerdes'}, el('b', {}, 'Kérdés: '), k.kerdes));
      const len = el('p', {class: 'lenyeg rejtett'}, el('b', {}, 'A lényeg: '), k.lenyeg); kd.append(len);
      kd.append(el('p', {class: 'megj'}, 'Háttér a tankönyvben: ', el('a', {href: k.url, target: '_blank', rel: 'noopener'}, k.fejezet + '. fejezet – ' + k.fejezetcim)));
      S.__len = len; }
    if (N.tipp) { const td = doboz(ter, '1. Előrejelzés', 'figyelem'); td.append(el('p', {}, N.tipp.kerdes));
      let inp; if (N.tipp.opciok) { inp = el('select'); inp.append(el('option', {value: ''}, '– válassz –')); N.tipp.opciok.forEach(o => inp.append(el('option', {value: o}, o))); }
      else inp = el('input', {type: 'text', placeholder: N.tipp.egyseg || 'a tipped'});
      if (S.__tipp) inp.value = S.__tipp;
      const ki = el('div', {class: 'tippki'});
      const b = el('button', {}, 'Rögzítem a tippemet'); b.addEventListener('click', () => { if (!inp.value) return; S.__tipp = inp.value; mentS(); kiertekel(); });
      td.append(inp, b, ki);
      function kiertekel() { if (!S.__tipp) return; ki.innerHTML = ''; ki.append(el('p', {}, el('b', {}, 'A tipped: '), S.__tipp), el('p', {}, el('b', {}, 'A modell szerint (alapbeállítás): '), N.tipp.valasz()));
        if (S.__len) S.__len.classList.remove('rejtett'); }
      kiertekel(); }
    else if (S.__len) S.__len.classList.remove('rejtett');
    const kd = doboz(ter, N.tipp ? '2. Kísérlet' : 'Kísérlet'); const tarolo = el('div'); kd.append(tarolo);
    function mentS() { const t = {}; for (const [a, v] of Object.entries(S)) if (a !== '__len') t[a] = v; ment(kulcs, t); }
    function frissit() { mentS(); }
    N.fn(tarolo, S, frissit);
    const rd = doboz(ter, N.tipp ? '3. Reflexió' : 'Reflexió', 'eredmeny');
    rd.append(el('p', {class: 'megj'}, N.reflexio || 'Melyik feltevésen múlik leginkább a következtetés? Mi változott az első gondolatodhoz képest?'));
    const ta = el('textarea', {rows: 3, class: 'reflexio'}); ta.value = S.__refl || ''; ta.addEventListener('input', () => { S.__refl = ta.value; mentS(); }); rd.append(ta);
    const rb = el('button', {class: 'masodlagos'}, 'Visszaállítás'); rb.addEventListener('click', () => { try { localStorage.removeItem('pe-mad-' + kulcs); } catch (e) {} mutat(); }); rd.append(el('div', {}, rb));
  }
  window.addEventListener('hashchange', mutat); mutat();
}
