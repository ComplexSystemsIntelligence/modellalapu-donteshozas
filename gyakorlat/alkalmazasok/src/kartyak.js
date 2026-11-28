// Kártyalapozó: a tankönyv összes nyitókártyája egy helyen, szűréssel és felidéző móddal
(function () {
  document.title = 'Kártyalapozó – Döntési műhely';
  const fej = el('header', {class: 'app'}); if (PE_LOGO.startsWith('<a')) fej.innerHTML = PE_LOGO;
  fej.append(el('div', {class: 'szoveg'}, el('h1', {}, 'Kártyalapozó'), el('p', {}, 'A Modellalapú döntéshozatal tankönyv ' + Object.keys(KARTYAK).length + ' nyitókártyája: helyzet, kérdés, a lényeg és a hozzá tartozó kísérlet.'))); document.body.prepend(fej);
  const main = el('main'); fej.after(main); main.after(el('footer', {class: 'app'}, 'Modellalapú döntéshozatal – Döntési műhely · Pannon Egyetem · kód: MIT licenc'));
  const K = Object.values(KARTYAK).sort((a, b) => { const p = x => [('FDK').indexOf(x.id[0]), parseInt(x.id.slice(1)), x.id.slice(3)]; const [a1, a2, a3] = p(a), [b1, b2, b3] = p(b); return a1 - b1 || a2 - b2 || (a3 > b3 ? 1 : a3 < b3 ? -1 : 0); });
  const S = Object.assign({tipus: 'mind', fej: 'mind', kereses: '', felidez: false, i: 0}, betolt('kartyak') || {});
  const vez = el('div', {class: 'kartya racs'}); main.append(vez);
  valaszto(vez, 'Kártyatípus', [['mind', 'mind (' + Object.keys(KARTYAK).length + ')'], ['F', 'fejezetnyitók (F)'], ['D', 'The Decision Book-modellek (D)'], ['K', 'kiegészítő módszerkártyák (K)']], S.tipus, v => { S.tipus = v; S.i = 0; frissit(); });
  valaszto(vez, 'Fejezet', [['mind', 'mind']].concat(Array.from({length: 28}, (_, i) => [String(i + 1), (i + 1) + '. fejezet'])), S.fej, v => { S.fej = v; S.i = 0; frissit(); });
  mezo(vez, 'Keresés a címben és a szövegben', S.kereses, v => { S.kereses = v; S.i = 0; frissit(); }, 'text');
  const fd = el('div'); vez.append(fd); jelolo(fd, 'Felidéző mód: a lényeg rejtve, kattintásra nyílik', S.felidez, v => { S.felidez = v; frissit(); });
  const nav = el('div'), ter = el('div'), lista = el('div'); main.append(nav, ter, lista);
  function szurt() { const q = S.kereses.toLowerCase(); return K.filter(k => (S.tipus === 'mind' || k.id[0] === S.tipus) && (S.fej === 'mind' || String(k.fejezet) === S.fej) && (!q || (k.cim + ' ' + k.helyzet + ' ' + k.lenyeg + ' ' + k.kerdes).toLowerCase().includes(q))); }
  function frissit() { ment('kartyak', S); const L = szurt(); if (S.i >= L.length) S.i = 0; nav.innerHTML = ''; ter.innerHTML = ''; lista.innerHTML = '';
    if (!L.length) { ter.append(el('p', {class: 'hiba'}, 'Nincs a szűrésnek megfelelő kártya.')); return; }
    const e = el('button', {class: 'masodlagos'}, '← előző'), k = el('button', {class: 'masodlagos'}, 'következő →'), v = el('button', {class: 'masodlagos'}, 'véletlen kártya');
    e.onclick = () => { S.i = (S.i - 1 + L.length) % L.length; frissit(); }; k.onclick = () => { S.i = (S.i + 1) % L.length; frissit(); }; v.onclick = () => { S.i = Math.floor(Math.random() * L.length); frissit(); };
    nav.append(e, k, v, el('span', {class: 'megj'}, `  ${S.i + 1} / ${L.length}`));
    const c = L[S.i], d = el('div', {class: 'kartya nyitokartya'}); d.append(el('div', {class: 'kartyaid'}, c.id + ' · ' + c.tipus), el('h2', {}, c.cim), el('p', {}, c.helyzet), el('p', {class: 'kerdes'}, el('b', {}, 'Kérdés: '), c.kerdes));
    const len = el('p', {class: 'lenyeg' + (S.felidez ? ' rejtett' : '')}, el('b', {}, 'A lényeg: '), c.lenyeg); d.append(len);
    if (S.felidez) { const nb = el('button', {}, 'A lényeg megmutatása'); nb.onclick = () => { len.classList.remove('rejtett'); nb.remove(); }; d.append(nb); }
    const l = el('p', {class: 'megj'}, el('a', {href: c.url, target: '_blank', rel: 'noopener'}, c.fejezet + '. fejezet – ' + c.fejezetcim)); if (c.demo) { const [app, nz] = c.demo.split('#'); l.append(' · ', el('a', {href: app + '.html#' + nz}, 'Próbáld ki: ' + c.demo)); } d.append(l); ter.append(d);
    lista.innerHTML = '<details><summary>A szűrt kártyák listája</summary>' + tablaHTML(['Azonosító', 'Cím', 'Fejezet'], L.map(x => [x.id, x.cim, x.fejezet])) + '</details>'; }
  frissit();
})();
