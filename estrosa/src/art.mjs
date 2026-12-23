// Illustrazioni SVG usate finché non c'è una foto in src/photos/<id>.jpg
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
// profilo montuoso: spezzata a spostamento del punto medio
const ridge = (W, H, base, amp, seed, rough = .52, n = 7) => {
  const r = rnd(seed); let p = [base - amp * r(), base - amp * r()];
  for (let k = 0, a = amp; k < n; k++, a *= rough) p = p.flatMap((v, i) => i < p.length - 1 ? [v, (v + p[i + 1]) / 2 + (r() - .5) * 2 * a] : [v]);
  return `M0 ${H}` + p.map((v, i) => `L${(i * W / (p.length - 1)).toFixed(0)} ${v.toFixed(0)}`).join('') + `L${W} ${H}Z`;
};
const sky = (id, a, b, c, W = 800, H = 600) => `<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id}s)"/>`;
const path = (d, f, o = '') => `<path d="${d}" fill="${f}" ${o}/>`;
const rect = (x, y, w, h, f, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`;
const wrap = (body, W = 800, H = 600) => `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${body}</svg>`;
const range = n => [...Array(n).keys()];
const firs = (n, y, h, seed, f, W = 800) => { const r = rnd(seed); let d = ''; for (const i of range(n)) { const x = i * W / (n - 1) + r() * 14 - 7, k = h * (.6 + r() * .6), w = k * .23, b = y + r() * 16; d += `M${x.toFixed(0)} ${(b - k).toFixed(0)}l${w.toFixed(1)} ${k.toFixed(0)}h${(-2 * w).toFixed(1)}z`; } return path(d, f) + rect(0, y, W, 600, f); };

// filari di rose in prospettiva
const roses = (W, H, hy, seed, cols, vx = W / 2) => {
  const r = rnd(seed); let g = rect(0, hy, W, H - hy, cols[0]);
  for (const i of range(23)) { const a = (i - 11) * W / 9, b = (i - 11) * W / 90; g += path(`M${vx + b - 3} ${hy}L${vx + a - W / 34} ${H}h${W / 17}L${vx + b + 3} ${hy}z`, cols[1]); }
  const dots = ['', '', ''];
  for (const i of range(23)) for (const j of range(26)) { const t = Math.pow((j + r() * .8) / 26, 1.9), y = hy + 4 + t * (H - hy), x = vx + (i - 11) * (W / 90 + (W / 9 - W / 90) * t) + (r() - .5) * W / 22 * t, s = 1.2 + t * W / 85; if (x < -20 || x > W + 20) continue; const k = (r() * 3) | 0; dots[k] += `M${(x - s).toFixed(1)} ${y.toFixed(1)}a${s.toFixed(1)} ${(s * .85).toFixed(1)} 0 1 0 ${(2 * s).toFixed(1)} 0a${s.toFixed(1)} ${(s * .85).toFixed(1)} 0 1 0 ${(-2 * s).toFixed(1)} 0`; }
  return g + dots.map((d, k) => path(d, cols[2 + k])).join('');
};
// portico a strisce del monastero di Rila
const arcade = (x, y, n, w, h, dark = '#241318') => range(n).map(i => {
  const X = x + i * w, r = w * .36, cx = X + w / 2; let s = '';
  s += path(`M${cx - r} ${y + h}V${y + r + h * .14}a${r} ${r} 0 0 1 ${2 * r} 0V${y + h}z`, dark);
  s += `<path d="M${cx - r - 3} ${y + r + h * .14}a${r + 3} ${r + 3} 0 0 1 ${2 * r + 6} 0" fill="none" stroke="#fff" stroke-width="10"/><path d="M${cx - r - 3} ${y + r + h * .14}a${r + 3} ${r + 3} 0 0 1 ${2 * r + 6} 0" fill="none" stroke="#8e1b2c" stroke-width="10" stroke-dasharray="9 9"/>`;
  return s + range(5).map(k => rect(X - w * .1, y + h * .5 + k * h * .1, w * .2, h * .05, k % 2 ? '#241318' : '#8e1b2c')).join('');
}).join('');
const dome = (x, y, r, f, c = '#d9a441') => path(`M${x - r} ${y}a${r} ${r * 1.05} 0 0 1 ${2 * r} 0z`, f) + rect(x - 1.5, y - r * 1.05 - 20, 3, 20, c) + rect(x - 7, y - r * 1.05 - 15, 14, 3, c);
const house = (x, y, w, h, wall, roof, k = .75) => rect(x, y - h, w, h, wall) + path(`M${x - 5} ${y - h}L${x + w / 2} ${y - h - w * k}L${x + w + 5} ${y - h}z`, roof) + range(Math.floor(h / 34)).map(j => range(Math.max(1, Math.floor(w / 26))).map(i => rect(x + 9 + i * 26, y - h + 10 + j * 34, 10, 17, '#3a2a30')).join('')).join('');
const spire = (x, y, w, h, wall, roof, k = 2.2) => rect(x, y - h, w, h, wall) + path(`M${x - 4} ${y - h}L${x + w / 2} ${y - h - w * k}L${x + w + 4} ${y - h}z`, roof) + rect(x + w / 2 - 4, y - h + 14, 8, 20, '#3a2a30');

export const art = {
  hero: () => { const W = 1600, H = 1000; return wrap(
    `<defs><linearGradient id="hs" x1="0" y1="0" x2=".25" y2="1"><stop stop-color="#0a2b23"/><stop offset=".34" stop-color="#2b3a30"/><stop offset=".56" stop-color="#8e1b2c"/><stop offset=".74" stop-color="#d98a3d"/></linearGradient><radialGradient id="hg" cx=".56" cy=".6" r=".44"><stop stop-color="#ffd98a" stop-opacity=".85"/><stop offset=".3" stop-color="#e79a45" stop-opacity=".45"/><stop offset="1" stop-color="#8e1b2c" stop-opacity="0"/></radialGradient></defs>` +
    rect(0, 0, W, H, 'url(#hs)') + rect(0, 0, W, H, 'url(#hg)') + `<circle cx="905" cy="585" r="46" fill="#ffe3a3"/>` +
    path(ridge(W, H, 610, 150, 71), '#7c2834', 'opacity=".75"') + path(ridge(W, H, 680, 130, 1237), '#4c1f2c') + path(ridge(W, H, 730, 80, 4021), '#1c3a30') + firs(90, 768, 44, 9, '#0f2c24', W) +
    roses(W, H, 775, 77, ['#0d2a21', '#17402f', '#c9566b', '#8e1b2c', '#e9a1a8'], 1080), W, H); },
  classic: () => wrap(sky('a', '#9fc4c0', '#dfe6d6', '#f3dcb8') + path(ridge(800, 600, 250, 170, 77), '#6f9488') + path(ridge(800, 600, 300, 120, 523), '#2f5c4c') + firs(46, 330, 70, 5, '#174436') +
    rect(0, 318, 800, 300, '#f4e8d6') + path('M-10 318L20 288H780L810 318z', '#7c3b2e') + arcade(0, 330, 8, 100, 118) + rect(0, 448, 800, 9, '#5b2a22') + arcade(0, 458, 8, 100, 142) +
    rect(330, 190, 140, 420, '#d9c7ab') + range(9).map(i => rect(330, 200 + i * 44, 140, 9, '#b39a78')).join('') + path('M318 190L400 130L482 190z', '#7c3b2e') + range(3).map(i => rect(352 + i * 38, 216, 20, 36, '#241318', 'rx="10"')).join('') + range(2).map(i => rect(389, 300 + i * 90, 22, 44, '#241318', 'rx="11"')).join('')),
  rose: () => wrap(sky('b', '#f2b8a0', '#f8d9b0', '#fbeccb') + '<circle cx="560" cy="205" r="40" fill="#fff3cf"/>' + path(ridge(800, 600, 250, 100, 88), '#a9707c') + path(ridge(800, 600, 285, 60, 311), '#5d5f63') + path(ridge(800, 600, 310, 24, 91), '#2f5c4c') + roses(800, 600, 318, 7, ['#1c4a37', '#2d6b4d', '#d9577a', '#f0a2b4', '#b52a4c'], 470)),
  rila: () => wrap(sky('c', '#5f9db8', '#b9d8dc', '#eef1e4') + path(ridge(800, 600, 230, 190, 404), '#7f97a0') + path(ridge(800, 600, 270, 150, 1999), '#56766f') + path('M0 330L170 215L300 330L470 235L640 345L800 260V600H0z', '#3c6450') + path('M170 215L215 262L180 270L150 252zM470 235L520 268L480 278L440 262z', '#eef1e4') +
    path('M300 352q90-26 190 0q30 16-40 26q-110 14-160-4q-20-12 10-22z', '#8fc3d3') + path('M0 390Q220 345 420 400T800 380V600H0z', '#2c5440') + path('M90 432q150-38 300 4q40 24-70 40q-160 18-250-8q-34-18 20-36z', '#4f9ab5') + path('M130 440q110-22 210 2' , 'none', 'stroke="#c4e3ea" stroke-width="4"') + path('M0 500Q300 440 520 500T800 480V600H0z', '#1d4131') + path('M470 535q160-44 340-8v50q-200 30-330 0q-60-20-10-42z', '#2f7d9d') + path('M540 545q110-20 200-4', 'none', 'stroke="#c4e3ea" stroke-width="4"') + firs(9, 585, 90, 44, '#0f2c24', 330)),
  sea: () => wrap(sky('d', '#4e9fb5', '#a8d3d0', '#f6e3bd') + '<circle cx="610" cy="250" r="34" fill="#fff6d8"/>' + rect(0, 340, 800, 260, '#1f7389') + range(26).map(i => rect((i * 197) % 780, 352 + i * 9, 40 + (i * 37) % 90, 3, '#7fc0c4', 'opacity=".55"')).join('') +
    path('M0 372Q60 318 220 318H470Q560 322 640 368Q420 392 0 392z', '#7a5a46') + [[30,46,40],[80,52,60],[395,50,56],[450,46,42],[505,40,34]].map(([x, w, h], i) => house(x, 336, w, h, i % 2 ? '#f4e8d6' : '#c99a6b', '#8e3b2c', .5)).join('') +
    rect(165, 212, 200, 122, '#e8d3b4') + range(8).map(i => rect(165, 218 + i * 15, 200, 6, '#b0442f')).join('') + range(4).map(i => rect(180 + i * 48, 252, 26, 60, '#3a2a30', 'rx="13"')).join('') + rect(228, 160, 74, 54, '#e8d3b4') + range(4).map(i => rect(228, 166 + i * 13, 74, 5, '#b0442f')).join('') + dome(265, 162, 42, '#8e3b2c') + path('M155 212L180 192H350L375 212z', '#8e3b2c') +
    path('M560 470h150l-24 34H584z', '#8e1b2c') + path('M628 466V350l70 104z', '#fff') + path('M620 466V376l-46 80z', '#f4e8d6')),
  romania: () => wrap(sky('e', '#c96f4a', '#eeb074', '#f8ddb0') + path(ridge(800, 600, 250, 150, 616), '#7d4b52') + path(ridge(800, 600, 320, 90, 919), '#3b4a42') + firs(50, 360, 60, 71, '#1d3a2f') +
    spire(355, 460, 66, 250, '#d8b98d', '#5b2a22', 1.9) + '<circle cx="388" cy="262" r="17" fill="#fff"/><path d="M388 262v-11M388 262h8" stroke="#241318" stroke-width="3"/>' + [[-20,90,110,'#c9824f'],[74,80,140,'#e0b25a'],[160,96,120,'#7f9a7a'],[262,88,150,'#b75444'],[430,92,132,'#e7cfa5'],[528,84,160,'#c9824f'],[618,96,118,'#6f8f93'],[720,100,146,'#e0b25a']].map(([x, w, h, c]) => house(x, 520, w, h, c, '#5b2a22', .85)).join('') + rect(0, 518, 800, 90, '#4b2f2c') + range(14).map(i => rect(i * 60 + (i % 2) * 6, 540, 44, 8, '#6a4640')).join('')),
  balkans: () => wrap(sky('f', '#e58a5e', '#f3b985', '#fbe3bf') + '<circle cx="230" cy="296" r="42" fill="#fff0cb"/>' + path(ridge(800, 600, 320, 80, 1212), '#94647a') + rect(0, 345, 800, 260, '#3d6f8c') + range(22).map(i => rect(230 - (40 + i * 5) / 2 + ((i * 53) % 40) - 20, 356 + i * 11, 40 + i * 5, 4, '#ffd9a0', 'opacity=".6"')).join('') +
    path('M800 300Q700 300 620 338L470 352Q430 380 420 430L380 480L410 520L360 600H800z', '#5a4a44') + path('M800 300Q700 300 620 338L470 352L500 372L640 366L800 350z', '#476a4a') + rect(520, 262, 130, 94, '#d5a878') + range(6).map(i => rect(520, 270 + i * 15, 130, 4, '#a8523a')).join('') + path('M508 262L585 226L662 262z', '#9c3f2d') + rect(561, 172, 50, 62, '#d5a878') + range(4).map(i => rect(561, 180 + i * 13, 50, 4, '#a8523a')).join('') + path('M552 174L586 138L620 174z', '#9c3f2d') + rect(584.5, 116, 3, 24, '#fff') + rect(579, 122, 14, 3, '#fff') + rect(574, 306, 24, 50, '#3a2023', 'rx="12"') + [[700,330,80],[745,345,100],[680,352,60],[480,362,44]].map(([x, y, h]) => path(`M${x} ${y - h}q14 ${h * .6} 7 ${h}h-14q-7-${h * .4} 7-${h}z`, '#1d4131')).join('')),
  capitals: () => wrap(sky('g', '#21455a', '#6f8f9a', '#f0cf9e') + spire(110, 430, 52, 200, '#e9dcc6', '#2f6a57', 2.8) + spire(560, 430, 60, 250, '#a34836', '#2f6a57', 2.6) + spire(330, 430, 44, 170, '#f1e4cd', '#8e1b2c', 2) + rect(420, 262, 110, 170, '#f1e4cd') + dome(475, 264, 48, '#2f6a57') +
    [[-10,84,120,'#e0b25a'],[76,76,96,'#b75444'],[160,88,132,'#e7cfa5'],[250,80,104,'#7f9a9a'],[336,84,140,'#c9824f'],[424,90,110,'#efe0c4'],[520,78,134,'#8b9c73'],[602,92,106,'#e0b25a'],[698,110,138,'#b75444']].map(([x, w, h, c]) => house(x, 450, w, h, c, '#7c2f2a', 1)).join('') + rect(0, 448, 800, 160, '#28566a') + rect(0, 448, 800, 10, '#3a2a30') + range(24).map(i => rect((i * 131) % 760, 474 + (i * 5), 50 + (i * 29) % 70, 4, '#e8bf86', 'opacity=".45"')).join('')),
};

// Shevitsa: motivo a punto croce, un quarto della matrice poi specchiato
const Q = ['r.....r....g','.r...rr...g.','..r.r.r..g..','...r..r.g..y','..r.r.rr..yy','.r...rrr.yy.','rrrrrrr.yy.r','...rrr.yy.rr','..g...yy.rrr','.g...yy.rr.r','g...yy.rr.r.','...yy.rrrr.y'];
const COL = { r: 'var(--st1,#8e1b2c)', g: 'var(--st2,#0f3b2e)', y: 'var(--st3,#c9972b)' };
export const stitchTile = () => {
  const n = 23, d = { r: '', g: '', y: '' };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const c = Q[y < 12 ? y : 22 - y][x < 12 ? x : 22 - x]; if (c !== '.') d[c] += `M${x} ${y}h.9v.9h-.9z`; }
  return Object.entries(d).map(([k, v]) => `<path fill="${COL[k]}" d="${v}"/>`).join('');
};
export const stitch = (id, cls = '') => `<svg class="stitch ${cls}" aria-hidden="true" focusable="false"><defs><pattern id="${id}" width="22" height="23" patternUnits="userSpaceOnUse" patternTransform="scale(2.6)">${stitchTile()}</pattern></defs><rect width="100%" height="100%" fill="url(#${id})"/></svg>`;
export const mark = () => `<svg class="mark" viewBox="0 0 23 23" aria-hidden="true">${stitchTile()}</svg>`;
