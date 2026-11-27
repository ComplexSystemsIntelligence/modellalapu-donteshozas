// CASE02 – szervezeti mobilitási megoldás: közös adatok és módszerek (a _shared/esetek/case02_mcda.py JavaScript-megfelelője)
const C2 = {
  alt: ['A', 'B', 'C', 'D', 'E'],
  altNev: {A: 'hibrid vásárlás', B: 'konnektoros hibrid tartós bérlet', C: 'elektromos tartós bérlet zöldárammal', D: 'elektromos vásárlás nagy akkuval', E: 'városi megosztott + heti bérelt autó'},
  krit: ['C1', 'C2', 'C3', 'C4', 'C5', 'C6'],
  nev: ['költség (TCO)', 'kibocsátás', 'hatótáv', 'kiesési idő', 'szervizpontok', 'komfort'],
  egyseg: ['millió Ft', 'g CO₂e/km', 'km', 'nap/év', 'db', 'pont'],
  irany: ['min', 'min', 'max', 'min', 'max', 'max'],
  L: [8, 0, 200, 0, 0, 0], U: [18, 200, 600, 20, 10, 100],
  W: [0.35, 0.15, 0.15, 0.15, 0.10, 0.10],
  X: [[10, 150, 600, 6, 8, 65], [12, 90, 550, 5, 8, 75], [14, 30, 400, 4, 7, 85], [11, 70, 450, 3, 9, 80], [9, 10, 180, 4, 7, 70]],
  minHatotav: 250,
  QP: [[0.5, 2], [10, 50], [20, 100], [1, 4], [1, 3], [5, 20]],
  profilok: {'pénzügy': [0.50, 0.10, 0.10, 0.15, 0.10, 0.05], 'felhasználó': [0.20, 0.05, 0.25, 0.20, 0.10, 0.20], 'fenntarthatóság': [0.20, 0.40, 0.10, 0.10, 0.10, 0.10]},
};
C2.szurt = (X = C2.X, min = C2.minHatotav) => X.map((r, i) => [i, r]).filter(([i, r]) => r[2] >= min).map(([i]) => i);
C2.ertek = (x, j, L = C2.L, U = C2.U, irany = C2.irany) => irany[j] === 'max' ? 100 * (x - L[j]) / (U[j] - L[j]) : 100 * (U[j] - x) / (U[j] - L[j]);
C2.ertekek = (idx = C2.szurt()) => idx.map(i => C2.X[i].map((x, j) => C2.ertek(x, j)));
C2.additiv = (w = C2.W, idx = C2.szurt()) => C2.ertekek(idx).map(v => v.reduce((s, x, j) => s + w[j] * x, 0));
C2.ujrasulyoz = (w, j, t) => { const m = w.reduce((s, x, k) => k === j ? s : s + x, 0); return w.map((x, k) => k === j ? t : x / m * (1 - t)); };
C2.rangsor = (pont, idx = C2.szurt(), nagyobbJobb = true) => idx.map((i, k) => [C2.alt[i], pont[k]]).sort((a, b) => nagyobbJobb ? b[1] - a[1] : a[1] - b[1]).map(x => x[0]).join('');
C2.topsis = (w = C2.W, idx = C2.szurt(), irany = C2.irany) => {
  const X = idx.map(i => C2.X[i]); const n = X[0].length;
  const nrm = Array.from({length: n}, (_, j) => Math.sqrt(X.reduce((s, r) => s + r[j] * r[j], 0)));
  const R = X.map(r => r.map((x, j) => x / nrm[j])); const Z = R.map(r => r.map((x, j) => x * w[j]));
  const plus = Array.from({length: n}, (_, j) => irany[j] === 'max' ? Math.max(...Z.map(r => r[j])) : Math.min(...Z.map(r => r[j])));
  const minus = Array.from({length: n}, (_, j) => irany[j] === 'max' ? Math.min(...Z.map(r => r[j])) : Math.max(...Z.map(r => r[j])));
  const dp = Z.map(r => Math.sqrt(r.reduce((s, x, j) => s + (x - plus[j]) ** 2, 0))), dm = Z.map(r => Math.sqrt(r.reduce((s, x, j) => s + (x - minus[j]) ** 2, 0)));
  return {R, Z, plus, minus, dp, dm, c: dp.map((d, i) => dm[i] / (d + dm[i]))}; };
C2.promethee = (w = C2.W, qp = C2.QP, idx = C2.szurt()) => {
  const X = idx.map(i => C2.X[i]), n = X.length; const pi = X.map(() => X.map(() => 0));
  for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { if (a === b) continue; let s = 0;
    for (let j = 0; j < 6; j++) { let d = X[a][j] - X[b][j]; if (C2.irany[j] === 'min') d = -d; const [q, p] = qp[j];
      s += w[j] * (d <= q ? 0 : d >= p ? 1 : (d - q) / (p - q)); } pi[a][b] = s; }
  const fp = pi.map(r => r.reduce((s, x) => s + x, 0) / (n - 1)), fm = X.map((_, b) => pi.reduce((s, r) => s + r[b], 0) / (n - 1));
  return {pi, fp, fm, net: fp.map((x, i) => x - fm[i])}; };
C2.electre = (w = C2.W, c0 = 0.65, d0 = 0.40, idx = C2.szurt()) => {
  const V = C2.ertekek(idx).map(r => r.map(x => x / 100)), n = V.length; const C = [], D = [], S = [];
  for (let a = 0; a < n; a++) { C.push([]); D.push([]); S.push([]);
    for (let b = 0; b < n; b++) { if (a === b) { C[a].push(null); D[a].push(null); S[a].push(false); continue; }
      const c = V[a].reduce((s, x, j) => s + (x >= V[b][j] ? w[j] : 0), 0); const d = Math.max(0, ...V[a].map((x, j) => V[b][j] - x));
      C[a].push(c); D[a].push(d); S[a].push(c >= c0 - 1e-12 && d <= d0 + 1e-12); } }
  return {C, D, S}; };
C2.borda = rangsorok => { const p = {}; rangsorok.forEach(r => [...r].forEach((a, k) => p[a] = (p[a] || 0) + r.length - 1 - k)); return p; };
C2.condorcet = rangsorok => { const alt = [...rangsorok[0]]; const gy = alt.filter(a => alt.every(b => a === b || rangsorok.filter(r => r.indexOf(a) < r.indexOf(b)).length * 2 > rangsorok.length)); return gy[0] || null; };
// forgatókönyvek (F17): additív érték A–D-re
C2.forgatokonyvek = {'bázis': [71.75, 69.125, 61.75, 73.375], 'energiaár-ugrás': [67.71, 62.25, 52.05, 63.13], 'infrastruktúra-kiesés': [71.75, 68.38, 54.25, 65.31], 'pénzügyi szigor': [66.5, 67.38, 60.0, 68.12], 'nagy futás': [65.61, 64.39, 58.41, 69.89]};
if (typeof module !== 'undefined') module.exports = C2;
