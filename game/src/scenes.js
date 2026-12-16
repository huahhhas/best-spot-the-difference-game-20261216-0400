// scenes.js — six hand-drawn postcard scenes. Each draw(ctx, alt) paints one
// panel; alt(id) is true only on the right panel for that difference, so the
// pair differs exactly at the listed spots and nowhere else.
import {
  PANEL_W, PANEL_H, sky, circle, ellipse, rect, roundRect, poly, line,
  cloud, sun, bird, pine, roundTree, flower, house, boat, wave, star,
  lamp, fish, bubble, scatter,
} from './paint.js';

// ---- 1. Harbor at dawn -------------------------------------------------
function drawHarbor(ctx, alt) {
  sky(ctx, [[0, '#7ec8e3'], [0.45, '#cdeffd'], [0.62, '#ffe3b3'], [1, '#ffd9a0']]);
  sun(ctx, 452, 84, 34);
  cloud(ctx, 108, 62, 1.05);
  cloud(ctx, 300, 44, 0.8, 'rgba(255,255,255,.8)');
  if (!alt('cloud')) cloud(ctx, 492, 150, 0.72, 'rgba(255,255,255,.85)');
  bird(ctx, 196, 96, 1); bird(ctx, 238, 76, 0.8);
  if (!alt('bird')) bird(ctx, 150, 128, 0.9);
  // distant headland + lighthouse
  poly(ctx, [[0, 300], [0, 238], [70, 206], [150, 232], [196, 300]], '#5d8a72');
  poly(ctx, [[0, 300], [0, 262], [90, 240], [170, 268], [196, 300]], '#4a7560');
  const lx = 84, ly = 214;
  poly(ctx, [[lx - 13, ly], [lx - 9, ly - 74], [lx + 9, ly - 74], [lx + 13, ly]], '#f4f1e8');
  rect(ctx, lx - 11, ly - 58, 22, 13, alt('lighthouse') ? '#2e7fb8' : '#e4572e');
  rect(ctx, lx - 12, ly - 32, 24, 13, alt('lighthouse') ? '#2e7fb8' : '#e4572e');
  rect(ctx, lx - 10, ly - 86, 20, 13, '#33415c');
  circle(ctx, lx, ly - 79, 5, '#ffe9a3');
  poly(ctx, [[lx - 13, ly - 86], [lx, ly - 100], [lx + 13, ly - 86]], '#33415c');
  // sea
  const sea = ctx.createLinearGradient(0, 292, 0, PANEL_H);
  sea.addColorStop(0, '#2e9bb8'); sea.addColorStop(1, '#1668a0');
  ctx.fillStyle = sea; ctx.fillRect(0, 292, PANEL_W, PANEL_H - 292);
  ellipse(ctx, 452, 330, 72, 7, 'rgba(255,224,140,.55)');
  ellipse(ctx, 452, 366, 52, 6, 'rgba(255,224,140,.45)');
  ellipse(ctx, 452, 402, 34, 5, 'rgba(255,224,140,.4)');
  for (const [x, y, r] of scatter(11, 17, 14, 540, 308, 446)) wave(ctx, x, y, 0.55 + r * 0.5);
  // boats
  boat(ctx, 262, 348, 1.15, '#c4452b', alt('sail') ? '#ffd93b' : '#ff8fab');
  boat(ctx, 420, 398, 0.92, '#24507a', '#ffffff');
  if (!alt('boat')) boat(ctx, 128, 404, 0.78, '#2e7d5b', '#ffe9a3');
  // pier with crates, barrel, gull
  rect(ctx, 330, 430, 230, 12, '#8a5a36');
  for (let i = 0; i < 6; i++) rect(ctx, 342 + i * 40, 442, 9, 18, '#6f4527');
  for (let i = 0; i < 9; i++) line(ctx, 336 + i * 26, 430, 336 + i * 26, 442, 'rgba(0,0,0,.18)', 2);
  roundRect(ctx, 486, 398, 34, 32, 3, '#b07a45');
  line(ctx, 486, 398, 520, 430, '#8a5a36', 3); line(ctx, 520, 398, 486, 430, '#8a5a36', 3);
  roundRect(ctx, 452, 406, 28, 24, 3, '#c98d54');
  if (!alt('barrel')) {
    roundRect(ctx, 356, 400, 24, 30, 7, alt('barrel') ? '#000' : '#7a4b8f');
    rect(ctx, 356, 408, 24, 4, '#5d3870'); rect(ctx, 356, 419, 24, 4, '#5d3870');
  }
  // gull on a post
  rect(ctx, 536, 396, 8, 36, '#6f4527');
  ellipse(ctx, 540, 388, 15, 9, '#ffffff');
  circle(ctx, 552, 380, 7, '#ffffff');
  poly(ctx, [[558, 380], [570, 383], [558, 386]], '#f59e0b');
  circle(ctx, 554, 378, 1.8, '#14213d');
  if (alt('gull')) { // wing patch appears
    ellipse(ctx, 538, 388, 9, 5, '#9fb6c9');
  }
  // buoy
  if (!alt('buoy')) {
    poly(ctx, [[196, 442], [210, 442], [206, 424], [200, 424]], '#e4572e');
    rect(ctx, 198, 432, 10, 5, '#ffffff');
  }
  // flag on the big boat mast
  poly(ctx, [[262, 282], [262, 294], [alt('flag') ? 240 : 284, 288]], '#e4572e');
}

// ---- 2. Alpine village --------------------------------------------------
function drawAlpine(ctx, alt) {
  sky(ctx, [[0, '#8fd0f2'], [0.55, '#d8f3ff'], [1, '#eafaf1']]);
  sun(ctx, 84, 72, 30);
  cloud(ctx, 250, 58, 0.95); cloud(ctx, 470, 88, 0.8, 'rgba(255,255,255,.85)');
  bird(ctx, 356, 70, 0.9);
  if (!alt('bird')) bird(ctx, 396, 96, 0.75);
  // mountains with snow caps
  poly(ctx, [[-20, 300], [110, 120], [240, 300]], '#7d9bbd');
  poly(ctx, [[110, 120], [82, 162], [98, 154], [112, 168], [126, 152], [140, 164]], '#ffffff');
  poly(ctx, [[150, 300], [300, 92], [450, 300]], '#6b8cae');
  poly(ctx, [[300, 92], [266, 142], [286, 132], [302, 150], [318, 130], [336, 144]], '#ffffff');
  poly(ctx, [[370, 300], [478, 150], [580, 300]], '#84a8c4');
  if (!alt('snow')) poly(ctx, [[478, 150], [454, 184], [470, 176], [482, 190], [494, 174], [504, 186]], '#ffffff');
  // meadow
  const g = ctx.createLinearGradient(0, 292, 0, PANEL_H);
  g.addColorStop(0, '#7ec850'); g.addColorStop(1, '#4da33c');
  ctx.fillStyle = g; ctx.fillRect(0, 292, PANEL_W, PANEL_H - 292);
  ellipse(ctx, 120, 330, 190, 34, 'rgba(255,255,255,.14)');
  ellipse(ctx, 470, 420, 200, 40, 'rgba(0,90,40,.12)');
  // winding path
  poly(ctx, [[252, 460], [292, 460], [282, 392], [268, 352], [262, 330], [250, 352], [254, 396]], '#e8d5a8');
  // chalets
  house(ctx, 56, 392, 96, 74, '#f6e3c1', '#a34a2e');
  rect(ctx, 118, 300, 14, 26, '#9c6b4f'); // chimney
  if (!alt('smoke')) { circle(ctx, 128, 288, 8, 'rgba(255,255,255,.85)'); circle(ctx, 136, 272, 11, 'rgba(255,255,255,.7)'); circle(ctx, 148, 254, 14, 'rgba(255,255,255,.5)'); }
  house(ctx, 392, 404, 104, 80, '#fdeeda', alt('roof') ? '#2e7d5b' : '#7a4b8f');
  house(ctx, 232, 352, 72, 56, '#f3d9b0', '#c4452b');
  // church tower
  rect(ctx, 508, 300, 34, 104, '#f6e3c1');
  poly(ctx, [[502, 300], [525, 246], [548, 300]], '#33415c');
  roundRect(ctx, 517, 318, 16, 26, 8, '#ffe9a3');
  if (!alt('clock')) { circle(ctx, 525, 288, 10, '#ffffff'); line(ctx, 525, 288, 525, 281, '#33415c', 2); line(ctx, 525, 288, 530, 291, '#33415c', 2); }
  // pines
  pine(ctx, 30, 430, 1.05); pine(ctx, 196, 420, 0.85); pine(ctx, 352, 436, 1.0);
  if (!alt('pine')) pine(ctx, 470, 452, 0.8);
  roundTree(ctx, 322, 398, 0.9);
  if (alt('apples')) for (const [x, y] of [[306, 348], [330, 338], [344, 358], [316, 366]]) circle(ctx, x, y, 4.5, '#e4572e');
  // fence + flowers + cow
  for (let i = 0; i < 7; i++) rect(ctx, 150 + i * 22, 428, 5, 22, '#a9764f');
  rect(ctx, 146, 434, 140, 5, '#b98a5e'); rect(ctx, 146, 444, 140, 5, '#b98a5e');
  for (const [x, y, r] of scatter(23, 34, 12, 548, 398, 452)) {
    flower(ctx, x, y, 0.62 + r * 0.4, ['#ff8fab', '#ffd93b', '#ffffff', '#c39bd3'][Math.floor(r * 4) % 4]);
  }
  // cow
  const cx = 96, cy = 442;
  ellipse(ctx, cx, cy - 16, 30, 17, '#ffffff');
  if (!alt('cowpatch')) ellipse(ctx, cx - 8, cy - 20, 13, 9, '#5b3a24');
  ellipse(ctx, cx + 14, cy - 12, 9, 7, '#5b3a24');
  circle(ctx, cx + 34, cy - 24, 11, '#ffffff');
  ellipse(ctx, cx + 40, cy - 17, 8, 6, '#f3b8c6');
  circle(ctx, cx + 32, cy - 27, 2, '#14213d');
  for (const dx of [-20, -8, 12, 22]) rect(ctx, cx + dx, cy - 6, 6, 14, '#e8e2d4');
  line(ctx, cx - 30, cy - 24, cx - 36, cy - 2, '#5b3a24', 3);
  // hot-air balloon
  if (!alt('balloon')) {
    ellipse(ctx, 452, 66, 24, 28, '#e4572e');
    ellipse(ctx, 452, 66, 10, 28, '#ffd93b');
    line(ctx, 438, 90, 446, 104, '#5b3a24', 2); line(ctx, 466, 90, 458, 104, '#5b3a24', 2);
    rect(ctx, 444, 104, 16, 11, '#8a5a36');
  }
}

// ---- 3. Desert oasis market ---------------------------------------------
function drawOasis(ctx, alt) {
  sky(ctx, [[0, '#ffd98a'], [0.5, '#ffe9bd'], [1, '#fff3d6']]);
  sun(ctx, 478, 76, 36, '#ffb703', 'rgba(255,150,40,.4)');
  cloud(ctx, 120, 56, 0.8, 'rgba(255,255,255,.75)');
  bird(ctx, 250, 84, 0.9); bird(ctx, 292, 64, 0.7);
  // dunes
  poly(ctx, [[0, 300], [120, 238], [300, 286], [430, 244], [560, 292], [560, 460], [0, 460]], '#f2c879');
  poly(ctx, [[0, 348], [160, 300], [340, 344], [560, 316], [560, 460], [0, 460]], '#eab45e');
  poly(ctx, [[0, 410], [200, 372], [420, 408], [560, 388], [560, 460], [0, 460]], '#dfa64c');
  // oasis pool
  ellipse(ctx, 118, 404, 104, 34, '#2e9bb8');
  ellipse(ctx, 118, 398, 92, 27, '#45b8d4');
  ellipse(ctx, 88, 392, 40, 9, 'rgba(255,255,255,.5)');
  wave(ctx, 60, 410, 0.7); wave(ctx, 140, 420, 0.6);
  // palms
  const palm = (x, y, s, lean) => {
    ctx.strokeStyle = '#8a5a36'; ctx.lineWidth = 8 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + lean * 14 * s, y - 52 * s, x + lean * 30 * s, y - 96 * s); ctx.stroke();
    const tx = x + lean * 30 * s, ty = y - 96 * s;
    ctx.strokeStyle = '#2e9e6b'; ctx.lineWidth = 5 * s;
    for (const a of [-2.7, -2.1, -1.55, -1.0, -0.45]) {
      ctx.beginPath(); ctx.moveTo(tx, ty);
      ctx.quadraticCurveTo(tx + Math.cos(a) * 38 * s, ty + Math.sin(a) * 38 * s - 8 * s,
        tx + Math.cos(a) * 58 * s, ty + Math.sin(a) * 58 * s + 16 * s); ctx.stroke();
    }
    circle(ctx, tx - 6 * s, ty + 6 * s, 5 * s, '#c47b3a');
    circle(ctx, tx + 6 * s, ty + 7 * s, 5 * s, '#c47b3a');
  };
  palm(36, 398, 1.0, 1);
  palm(216, 392, 0.85, -1);
  if (!alt('palm')) palm(520, 386, 0.9, -1);
  // market stalls
  const stall = (x, y, awning, goods) => {
    rect(ctx, x, y - 52, 86, 52, '#f6e3c1');
    rect(ctx, x + 6, y - 34, 74, 10, '#b07a45');
    for (let i = 0; i < 5; i++) circle(ctx, x + 14 + i * 15, y - 38, 7, goods[i % goods.length]);
    for (let i = 0; i < 6; i++) {
      poly(ctx, [[x - 8 + i * 17, y - 52], [x + 9 + i * 17, y - 52], [x + 4 + i * 17, y - 78], [x - 3 + i * 17, y - 78]],
        i % 2 ? '#ffffff' : awning);
    }
    line(ctx, x + 2, y - 52, x + 2, y, '#8a5a36', 4);
    line(ctx, x + 84, y - 52, x + 84, y, '#8a5a36', 4);
  };
  stall(268, 428, alt('awning') ? '#2e7fb8' : '#e4572e', ['#f59e0b', '#e4572e', '#ffd93b']);
  stall(392, 440, '#7a4b8f', ['#2e9e6b', '#57b95e', '#c4452b']);
  // pots + rug
  if (!alt('pots')) {
    for (const [x, c] of [[248, '#c4452b'], [262, '#2e7fb8']]) {
      poly(ctx, [[x - 8, 438], [x + 8, 438], [x + 5, 418], [x - 5, 418]], c);
      rect(ctx, x - 5, 414, 10, 5, c);
    }
  }
  poly(ctx, [[300, 452], [372, 452], [360, 436], [312, 436]], alt('rug') ? '#2e7d5b' : '#a4133c');
  poly(ctx, [[316, 448], [356, 448], [350, 440], [322, 440]], '#ffd93b');
  // camel
  const cx = 150, cy = 330;
  ellipse(ctx, cx, cy, 42, 21, '#d9a05b');
  ellipse(ctx, cx - 12, cy - 20, 15, 13, '#d9a05b');
  ellipse(ctx, cx + 14, cy - 20, 15, 13, '#c98f45');
  if (alt('saddle')) roundRect(ctx, cx - 16, cy - 38, 34, 16, 5, '#a4133c');
  ctx.strokeStyle = '#d9a05b'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx + 36, cy - 10); ctx.quadraticCurveTo(cx + 56, cy - 34, cx + 62, cy - 52); ctx.stroke();
  ellipse(ctx, cx + 70, cy - 54, 13, 8, '#d9a05b');
  circle(ctx, cx + 66, cy - 58, 2.2, '#14213d');
  for (const dx of [-30, -16, 20, 32]) { rect(ctx, cx + dx, cy + 12, 8, 40, '#c98f45'); }
  line(ctx, cx - 42, cy - 6, cx - 50, cy + 26, '#b57f38', 4);
  // pyramid far left + sun disc detail, cactus, lantern string
  poly(ctx, [[18, 292], [86, 212], [154, 292]], '#e8bd76');
  poly(ctx, [[86, 212], [154, 292], [86, 292]], '#d9a95c');
  if (!alt('cactus')) {
    roundRect(ctx, 500, 300, 14, 52, 7, '#2e9e6b');
    roundRect(ctx, 482, 318, 10, 26, 5, '#2e9e6b'); rect(ctx, 482, 336, 24, 9, '#2e9e6b');
    roundRect(ctx, 522, 310, 10, 30, 5, '#2e9e6b'); rect(ctx, 508, 332, 24, 9, '#2e9e6b');
    flower(ctx, 507, 302, 0.8, '#ff8fab');
  }
  ctx.strokeStyle = 'rgba(90,58,36,.7)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(268, 330); ctx.quadraticCurveTo(380, 362, 492, 330); ctx.stroke();
  const lanternColors = ['#e4572e', '#ffd93b', '#2e9bb8', '#ff8fab', '#57b95e'];
  for (let i = 0; i < 5; i++) {
    const t = 0.12 + i * 0.19;
    const x = 268 + (492 - 268) * t;
    const y = 330 + Math.sin(t * Math.PI) * 26;
    if (alt('lantern') && i === 2) continue;
    ellipse(ctx, x, y + 10, 7, 9, lanternColors[i]);
    rect(ctx, x - 3, y - 1, 6, 4, '#5b3a24');
  }
  // footprints
  for (const [x, y] of scatter(37, 10, 30, 540, 420, 452)) ellipse(ctx, x, y, 5, 2.4, 'rgba(160,105,40,.45)');
}

// ---- 4. Rainy city corner ------------------------------------------------
function drawCity(ctx, alt) {
  sky(ctx, [[0, '#5b6b8c'], [0.6, '#8fa3c0'], [1, '#b8c6da']]);
  circle(ctx, 486, 66, 26, '#f4f1e8');
  circle(ctx, 476, 58, 22, '#8fa3c0');
  cloud(ctx, 120, 60, 1.1, 'rgba(70,84,112,.9)');
  cloud(ctx, 330, 44, 0.9, 'rgba(80,96,128,.9)');
  if (!alt('cloud')) cloud(ctx, 478, 128, 0.75, 'rgba(70,84,112,.85)');
  // buildings
  const building = (x, w, h, color, seed, litRatio) => {
    rect(ctx, x, 360 - h, w, h, color);
    rect(ctx, x - 3, 356 - h, w + 6, 8, 'rgba(20,28,48,.55)');
    for (const [wx, wy, r] of scatter(seed, 60, x + 10, x + w - 22, 372 - h, 338)) {
      const col = Math.round((wx - x - 10) / 24), row = Math.round((wy - (372 - h)) / 30);
      const px = x + 10 + col * 24, py = 372 - h + row * 30;
      if (px > x + w - 24 || py > 330) continue;
      roundRect(ctx, px, py, 14, 18, 2, r < litRatio ? '#ffe9a3' : '#33415c');
    }
  };
  building(8, 104, 238, '#7a5c7e', 41, 0.55);
  building(124, 92, 292, '#4a5d8a', 43, 0.5);
  building(228, 110, 214, '#8a5a4a', 47, 0.6);
  building(350, 96, 272, '#546e7a', 53, 0.5);
  building(458, 96, 196, '#6b5b95', 59, 0.55);
  // one window that changes
  roundRect(ctx, 252, 196, 14, 18, 2, alt('window') ? '#33415c' : '#ffe9a3');
  // clock tower sign / billboard
  roundRect(ctx, 356, 116, 84, 40, 6, '#14213d');
  ctx.fillStyle = '#ffd93b'; ctx.font = 'bold 19px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(alt('sign') ? 'HOTEL' : 'CAFÉ', 398, 143);
  // street
  rect(ctx, 0, 360, PANEL_W, 100, '#3c465e');
  rect(ctx, 0, 360, PANEL_W, 26, '#6b7a94');
  for (let i = 0; i < 12; i++) rect(ctx, i * 48 + 6, 404, 30, 5, 'rgba(255,233,163,.75)');
  ellipse(ctx, 140, 438, 90, 12, 'rgba(150,190,230,.35)');
  ellipse(ctx, 420, 446, 110, 11, 'rgba(150,190,230,.3)');
  // café awning + tables
  for (let i = 0; i < 6; i++) {
    poly(ctx, [[232 + i * 18, 330], [250 + i * 18, 330], [246 + i * 18, 306], [236 + i * 18, 306]],
      i % 2 ? '#ffffff' : (alt('awning') ? '#2e9e6b' : '#c4452b'));
  }
  rect(ctx, 238, 330, 96, 30, '#2c2438');
  roundRect(ctx, 248, 336, 34, 24, 3, '#ffe9a3');
  roundRect(ctx, 292, 336, 34, 24, 3, '#ffe9a3');
  // taxi
  const tx = 96, ty = 402;
  roundRect(ctx, tx - 62, ty - 26, 124, 30, 12, alt('taxi') ? '#2e9bb8' : '#ffb703');
  poly(ctx, [[tx - 38, ty - 26], [tx - 22, ty - 48], [tx + 26, ty - 48], [tx + 42, ty - 26]], alt('taxi') ? '#2e9bb8' : '#ffb703');
  roundRect(ctx, tx - 18, ty - 44, 20, 16, 3, '#cdeffd');
  roundRect(ctx, tx + 6, ty - 44, 20, 16, 3, '#cdeffd');
  roundRect(ctx, tx - 12, ty - 58, 24, 11, 3, '#14213d');
  ctx.fillStyle = '#ffd93b'; ctx.font = 'bold 8px sans-serif'; ctx.fillText('TAXI', tx, ty - 50);
  circle(ctx, tx - 38, ty + 4, 13, '#1c2438'); circle(ctx, tx - 38, ty + 4, 6, '#c9d4e4');
  circle(ctx, tx + 40, ty + 4, 13, '#1c2438'); circle(ctx, tx + 40, ty + 4, 6, '#c9d4e4');
  circle(ctx, tx + 58, ty - 14, 5, '#fff7cf');
  // bus stop + umbrella figure
  rect(ctx, 470, 300, 6, 62, '#2c3448');
  roundRect(ctx, 452, 272, 42, 30, 5, '#2e7fb8');
  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 17px sans-serif'; ctx.fillText('BUS', 473, 293);
  const ux = 408, uy = 386;
  poly(ctx, [[ux - 34, uy - 44], [ux, uy - 74], [ux + 34, uy - 44], [ux + 17, uy - 50], [ux, uy - 44], [ux - 17, uy - 50]],
    alt('umbrella') ? '#ffd93b' : '#e4572e');
  line(ctx, ux, uy - 70, ux, uy - 22, '#2c3448', 3);
  circle(ctx, ux, uy - 34, 9, '#f2c094');
  poly(ctx, [[ux - 11, uy - 26], [ux + 11, uy - 26], [ux + 14, uy + 16], [ux - 14, uy + 16]], '#24507a');
  line(ctx, ux - 6, uy + 16, ux - 8, uy + 34, '#2c3448', 5);
  line(ctx, ux + 6, uy + 16, ux + 10, uy + 34, '#2c3448', 5);
  // cat on a bin
  if (!alt('cat')) {
    roundRect(ctx, 176, 384, 30, 34, 4, '#546e7a');
    ellipse(ctx, 191, 378, 15, 9, '#2c2438');
    circle(ctx, 204, 370, 8, '#2c2438');
    poly(ctx, [[198, 364], [200, 356], [204, 363]], '#2c2438');
    poly(ctx, [[206, 363], [210, 356], [211, 364]], '#2c2438');
    circle(ctx, 206, 369, 1.6, '#ffd93b');
    ctx.strokeStyle = '#2c2438'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(178, 380); ctx.quadraticCurveTo(164, 372, 166, 358); ctx.stroke();
  }
  lamp(ctx, 36, 388, 0.95);
  if (!alt('lamp')) lamp(ctx, 532, 388, 0.95);
  // rain
  ctx.strokeStyle = 'rgba(205,235,255,.55)'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
  for (const [x, y, r] of scatter(61, 90, 4, 556, 6, 430)) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 11 + r * 6); ctx.stroke();
  }
}

// ---- 5. Coral reef -------------------------------------------------------
function drawReef(ctx, alt) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, '#37b6d9'); g.addColorStop(0.55, '#1b7fb8'); g.addColorStop(1, '#0d4d80');
  ctx.fillStyle = g; ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  // sun rays
  ctx.fillStyle = 'rgba(255,255,220,.16)';
  for (const x of [70, 190, 330, 460]) poly(ctx, [[x, 0], [x + 44, 0], [x + 110, 330], [x + 30, 330]], 'rgba(255,255,220,.13)');
  ellipse(ctx, 280, 16, 300, 26, 'rgba(255,255,255,.35)');
  // distant rocks + sand
  poly(ctx, [[0, 460], [0, 330], [90, 300], [170, 356], [210, 460]], '#14608f');
  poly(ctx, [[560, 460], [560, 318], [470, 292], [396, 352], [360, 460]], '#14608f');
  poly(ctx, [[0, 460], [0, 414], [150, 392], [330, 410], [470, 394], [560, 416], [560, 460]], '#f2d492');
  for (const [x, y, r] of scatter(71, 40, 16, 544, 416, 452)) ellipse(ctx, x, y, 4 + r * 5, 2, 'rgba(190,150,80,.5)');
  // corals
  const coral = (x, y, s, color) => {
    ctx.strokeStyle = color; ctx.lineWidth = 7 * s; ctx.lineCap = 'round';
    const branch = (bx, by, ang, len, w) => {
      if (len < 9 * s) { circle(ctx, bx, by, 4.4 * s, color); return; }
      const nx = bx + Math.cos(ang) * len, ny = by + Math.sin(ang) * len;
      ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(nx, ny); ctx.stroke();
      branch(nx, ny, ang - 0.42, len * 0.72, w * 0.75);
      branch(nx, ny, ang + 0.38, len * 0.72, w * 0.75);
    };
    branch(x, y, -Math.PI / 2, 34 * s, 8 * s);
  };
  coral(64, 428, 1.05, '#ff7b9c');
  coral(498, 432, 0.95, alt('coral') ? '#57b95e' : '#ff9e57');
  coral(150, 446, 0.7, '#c39bd3');
  // seaweed
  const weed = (x, y, s, color = '#2e9e6b') => {
    ctx.strokeStyle = color; ctx.lineWidth = 6 * s; ctx.lineCap = 'round';
    for (const dx of [-12, 0, 12]) {
      ctx.beginPath(); ctx.moveTo(x + dx * s, y);
      ctx.bezierCurveTo(x + (dx - 14) * s, y - 34 * s, x + (dx + 14) * s, y - 62 * s, x + dx * s, y - 92 * s);
      ctx.stroke();
    }
  };
  weed(112, 448, 0.9); weed(452, 446, 1.0, '#1e8a5a');
  if (!alt('weed')) weed(300, 452, 0.75, '#35b57a');
  // treasure chest
  const tx = 238, ty = 436;
  roundRect(ctx, tx - 36, ty - 26, 72, 30, 5, '#8a5a36');
  poly(ctx, [[tx - 36, ty - 26], [tx - 28, ty - 44], [tx + 28, ty - 44], [tx + 36, ty - 26]], '#a9764f');
  rect(ctx, tx - 5, ty - 44, 10, 48, '#ffd93b');
  roundRect(ctx, tx - 8, ty - 24, 16, 16, 3, '#ffb703');
  circle(ctx, tx, ty - 17, 3.4, '#8a5a36');
  if (alt('gems')) {
    circle(ctx, tx - 46, ty + 2, 6, '#ff5d8f'); circle(ctx, tx + 48, ty + 2, 6, '#4cc9f0');
    star(ctx, tx + 34, ty - 2, 7, '#ffd93b');
  }
  // starfish + shell + crab
  star(ctx, 356, 438, 15, alt('starfish') ? '#4cc9f0' : '#ff9e57');
  circle(ctx, 356, 438, 3.4, 'rgba(255,255,255,.7)');
  if (!alt('shell')) {
    poly(ctx, [[176, 444], [196, 444], [186, 424]], '#ffd6e8');
    line(ctx, 186, 444, 186, 426, '#e58bb1', 2.4);
    line(ctx, 180, 444, 182, 430, '#e58bb1', 2.4);
    line(ctx, 192, 444, 190, 430, '#e58bb1', 2.4);
  }
  const kx = 420, ky = 434;
  ellipse(ctx, kx, ky, 20, 12, '#e4572e');
  circle(ctx, kx - 7, ky - 14, 4, '#e4572e'); circle(ctx, kx + 7, ky - 14, 4, '#e4572e');
  circle(ctx, kx - 7, ky - 15, 1.8, '#14213d'); circle(ctx, kx + 7, ky - 15, 1.8, '#14213d');
  circle(ctx, kx - 28, ky - 6, 10, '#f0714a'); circle(ctx, kx + 28, ky - 6, 10, '#f0714a');
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    line(ctx, kx + s * 16, ky + 6, kx + s * (30 + i * 4), ky + 14 + i * 2, '#c4452b', 3.4);
  }
  // turtle
  const ux = 150, uy = 150;
  ellipse(ctx, ux, uy, 52, 34, '#3f9e4d');
  ellipse(ctx, ux, uy, 40, 25, '#57b95e');
  for (const [dx, dy] of [[-18, -8], [8, -12], [20, 8], [-8, 12], [-26, 8]]) {
    poly(ctx, [[ux + dx - 10, uy + dy], [ux + dx, uy + dy - 9], [ux + dx + 10, uy + dy], [ux + dx, uy + dy + 9]], '#2e7d46');
  }
  circle(ctx, ux + 60, uy - 6, 15, '#7ec850');
  circle(ctx, ux + 65, uy - 10, 2.6, '#14213d');
  ellipse(ctx, ux - 34, uy + 32, 20, 9, '#7ec850');
  ellipse(ctx, ux + 36, uy + 32, 20, 9, '#7ec850');
  if (!alt('turtlehat')) { // tiny party hat
    poly(ctx, [[ux + 50, uy - 18], [ux + 70, uy - 18], [ux + 60, uy - 42]], '#ff5d8f');
    circle(ctx, ux + 60, uy - 44, 5, '#ffd93b');
  }
  // fish school + clownfish + seahorse + jellyfish
  fish(ctx, 392, 120, 1.05, '#ffb703', '#f0714a', -1);
  fish(ctx, 452, 158, 0.85, '#4cc9f0', '#2e7fb8', -1);
  fish(ctx, 338, 176, 0.75, '#ff8fab', '#e4572e', -1);
  if (!alt('fish')) fish(ctx, 492, 96, 0.8, '#c39bd3', '#7a4b8f', -1);
  const fx = 262, fy = 258;
  ellipse(ctx, fx, fy, 24, 14, '#f5821f');
  poly(ctx, [[fx - 22, fy], [fx - 38, fy - 12], [fx - 38, fy + 12]], '#f5821f');
  rect(ctx, fx - 6, fy - 13, 9, 26, '#ffffff');
  rect(ctx, fx + 10, fy - 11, 7, 22, '#ffffff');
  circle(ctx, fx + 15, fy - 3, 3, '#14213d');
  // seahorse
  const hx = 84, hy = 268;
  ctx.strokeStyle = alt('seahorse') ? '#4cc9f0' : '#ffd93b'; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(hx, hy - 34);
  ctx.bezierCurveTo(hx + 22, hy - 18, hx + 20, hy + 12, hx + 2, hy + 24);
  ctx.bezierCurveTo(hx - 14, hy + 34, hx - 2, hy + 50, hx + 12, hy + 46);
  ctx.stroke();
  circle(ctx, hx - 2, hy - 40, 10, alt('seahorse') ? '#4cc9f0' : '#ffd93b');
  poly(ctx, [[hx - 10, hy - 40], [hx - 26, hy - 36], [hx - 10, hy - 32]], alt('seahorse') ? '#4cc9f0' : '#ffd93b');
  circle(ctx, hx - 4, hy - 43, 2.2, '#14213d');
  poly(ctx, [[hx + 14, hy - 16], [hx + 34, hy - 26], [hx + 30, hy - 4]], 'rgba(255,255,255,.65)');
  // jellyfish
  if (!alt('jelly')) {
    const jx = 486, jy = 248;
    ctx.fillStyle = 'rgba(255,150,200,.75)';
    ctx.beginPath(); ctx.arc(jx, jy, 26, Math.PI, 0); ctx.closePath(); ctx.fill();
    ellipse(ctx, jx, jy - 12, 15, 9, 'rgba(255,205,230,.8)');
    ctx.strokeStyle = 'rgba(255,150,200,.8)'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    for (const dx of [-18, -9, 0, 9, 18]) {
      ctx.beginPath(); ctx.moveTo(jx + dx, jy);
      ctx.bezierCurveTo(jx + dx - 6, jy + 18, jx + dx + 6, jy + 32, jx + dx, jy + 50);
      ctx.stroke();
    }
    circle(ctx, jx - 8, jy - 12, 2.4, '#7a2e52'); circle(ctx, jx + 8, jy - 12, 2.4, '#7a2e52');
  }
  for (const [x, y, r] of scatter(83, 26, 20, 540, 40, 380)) bubble(ctx, x, y, 2.4 + r * 4.4);
  if (alt('anchor')) {
    const ax = 330, ay = 330;
    ctx.strokeStyle = '#546e7a'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(ax, ay - 30); ctx.lineTo(ax, ay + 26); ctx.stroke();
    ctx.beginPath(); ctx.arc(ax, ay + 6, 24, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
    circle(ctx, ax, ay - 38, 8, 'rgba(0,0,0,0)');
    ctx.beginPath(); ctx.arc(ax, ay - 38, 8, 0, Math.PI * 2); ctx.stroke();
    line(ctx, ax - 16, ay - 18, ax + 16, ay - 18, '#546e7a', 6);
  }
}

// ---- 6. Autumn farm at dusk ----------------------------------------------
function drawFarm(ctx, alt) {
  sky(ctx, [[0, '#7a5ba6'], [0.45, '#e88ca0'], [0.72, '#ffb56b'], [1, '#ffd9a0']]);
  sun(ctx, 110, 168, 40, '#ffdf6b', 'rgba(255,170,80,.45)');
  cloud(ctx, 300, 70, 1.0, 'rgba(255,214,220,.9)');
  cloud(ctx, 478, 116, 0.8, 'rgba(255,200,205,.85)');
  bird(ctx, 396, 66, 0.9, '#3a2c50'); bird(ctx, 436, 88, 0.75, '#3a2c50');
  if (!alt('bird')) bird(ctx, 348, 100, 0.8, '#3a2c50');
  for (const [x, y, r] of scatter(97, 18, 16, 544, 14, 110)) star(ctx, x, y, 2.6 + r * 2.6, 'rgba(255,247,207,.9)');
  // hills + field
  poly(ctx, [[0, 320], [140, 262], [330, 306], [470, 268], [560, 306], [560, 460], [0, 460]], '#8a6bb8');
  const g = ctx.createLinearGradient(0, 318, 0, PANEL_H);
  g.addColorStop(0, '#e0a458'); g.addColorStop(1, '#b97a34');
  ctx.fillStyle = g; ctx.fillRect(0, 318, PANEL_W, PANEL_H - 318);
  ctx.strokeStyle = 'rgba(140,90,30,.55)'; ctx.lineWidth = 3;
  for (let i = 0; i < 9; i++) {
    ctx.beginPath(); ctx.moveTo(280 + (i - 4) * 26, 322); ctx.lineTo(280 + (i - 4) * 86, 460); ctx.stroke();
  }
  // barn
  const bx = 330, by = 372;
  rect(ctx, bx, by - 96, 130, 96, alt('barn') ? '#2e7d5b' : '#b83a2e');
  poly(ctx, [[bx - 12, by - 96], [bx + 26, by - 138], [bx + 104, by - 138], [bx + 142, by - 96]], '#6e3b2a');
  rect(ctx, bx + 42, by - 128, 46, 30, alt('barn') ? '#2e7d5b' : '#b83a2e');
  roundRect(ctx, bx + 52, by - 122, 26, 22, 3, '#ffe9a3');
  line(ctx, bx + 65, by - 122, bx + 65, by - 100, '#6e3b2a', 2.4);
  rect(ctx, bx + 40, by - 62, 50, 62, '#8a2f24');
  line(ctx, bx + 40, by - 62, bx + 90, by, '#f6e3c1', 4);
  line(ctx, bx + 90, by - 62, bx + 40, by, '#f6e3c1', 4);
  roundRect(ctx, bx + 12, by - 78, 20, 20, 3, '#ffe9a3');
  roundRect(ctx, bx + 100, by - 78, 20, 20, 3, '#ffe9a3');
  // silo
  rect(ctx, 486, 252, 40, 120, '#c9d4e4');
  poly(ctx, [[482, 252], [506, 224], [530, 252]], '#8fa3c0');
  for (let i = 0; i < 4; i++) rect(ctx, 486, 278 + i * 26, 40, 4, 'rgba(90,110,140,.5)');
  if (!alt('siloflag')) {
    line(ctx, 506, 224, 506, 204, '#5b3a24', 3);
    poly(ctx, [[506, 204], [506, 216], [524, 210]], '#ffd93b');
  }
  // windmill
  const wx = 196, wy = 356;
  poly(ctx, [[wx - 16, wy], [wx - 6, wy - 108], [wx + 6, wy - 108], [wx + 16, wy]], '#8a6a4a');
  line(ctx, wx - 13, wy - 40, wx + 13, wy - 40, '#6f5136', 4);
  line(ctx, wx - 10, wy - 76, wx + 10, wy - 76, '#6f5136', 4);
  const hubY = wy - 122;
  const bladeAng = alt('windmill') ? 0.45 : 0;
  for (let i = 0; i < 4; i++) {
    const a = bladeAng + i * Math.PI / 2 + Math.PI / 4;
    const ex = wx + Math.cos(a) * 52, ey = hubY + Math.sin(a) * 52;
    line(ctx, wx, hubY, ex, ey, '#5b3a24', 4);
    poly(ctx, [[ex, ey], [ex + Math.cos(a + 1.2) * 20, ey + Math.sin(a + 1.2) * 20],
      [wx + Math.cos(a) * 30, hubY + Math.sin(a) * 30]], '#f6e3c1');
  }
  circle(ctx, wx, hubY, 7, '#5b3a24');
  // autumn trees
  const autumn = (x, y, s, c1, c2) => {
    rect(ctx, x - 4 * s, y - 40 * s, 8 * s, 42 * s, '#6b4632');
    circle(ctx, x, y - 72 * s, 32 * s, c1);
    circle(ctx, x - 26 * s, y - 52 * s, 22 * s, c2);
    circle(ctx, x + 26 * s, y - 52 * s, 22 * s, c1);
    circle(ctx, x - 8 * s, y - 86 * s, 18 * s, c2);
  };
  autumn(66, 404, 1.05, '#e07b39', '#f2a541');
  autumn(282, 392, 0.8, '#c4452b', '#e07b39');
  if (!alt('tree')) autumn(520, 430, 0.85, '#d9a441', '#e07b39');
  for (const [x, y, r] of scatter(103, 30, 14, 546, 392, 454)) {
    ellipse(ctx, x, y, 5 + r * 4, 2.6, ['#e07b39', '#c4452b', '#f2a541'][Math.floor(r * 3) % 3]);
  }
  // hay bales + pumpkins + scarecrow
  const bale = (x, y, s) => {
    circle(ctx, x, y, 20 * s, '#f2c94c');
    ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, y, 13 * s, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, 6 * s, 0, Math.PI * 2); ctx.stroke();
  };
  bale(140, 432, 1.0); bale(238, 446, 0.8);
  if (!alt('bale')) bale(430, 440, 0.9);
  const pumpkin = (x, y, s) => {
    ellipse(ctx, x, y, 17 * s, 13 * s, '#f5821f');
    ellipse(ctx, x, y, 9 * s, 13 * s, '#e07b39');
    rect(ctx, x - 2.4 * s, y - 17 * s, 5 * s, 7 * s, '#2e7d46');
  };
  pumpkin(316, 442, 1.0); pumpkin(348, 448, 0.75);
  if (alt('pumpkinface')) {
    poly(ctx, [[308, 438], [314, 438], [311, 432]], '#5b3a24');
    poly(ctx, [[320, 438], [326, 438], [323, 432]], '#5b3a24');
    poly(ctx, [[306, 446], [330, 446], [318, 454]], '#5b3a24');
  }
  const sx = 96, sy = 452;
  line(ctx, sx, sy, sx, sy - 78, '#6b4632', 6);
  line(ctx, sx - 34, sy - 58, sx + 34, sy - 66, '#6b4632', 5);
  poly(ctx, [[sx - 16, sy - 40], [sx + 16, sy - 40], [sx + 20, sy - 74], [sx - 20, sy - 74]],
    alt('scarecrow') ? '#2e7fb8' : '#7a4b8f');
  circle(ctx, sx, sy - 86, 14, '#f2c94c');
  ellipse(ctx, sx, sy - 96, 24, 6, '#d9a441');
  rect(ctx, sx - 11, sy - 108, 22, 13, '#d9a441');
  circle(ctx, sx - 5, sy - 88, 2, '#5b3a24'); circle(ctx, sx + 5, sy - 88, 2, '#5b3a24');
  ctx.strokeStyle = '#5b3a24'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(sx, sy - 82, 6, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  // fence + chickens
  for (let i = 0; i < 6; i++) rect(ctx, 356 + i * 24, 398, 5, 24, '#a9764f');
  rect(ctx, 352, 405, 140, 5, '#b98a5e'); rect(ctx, 352, 415, 140, 5, '#b98a5e');
  const chicken = (x, y, s) => {
    ellipse(ctx, x, y, 13 * s, 10 * s, '#ffffff');
    circle(ctx, x + 12 * s, y - 9 * s, 6.4 * s, '#ffffff');
    poly(ctx, [[x + 17 * s, y - 9 * s], [x + 24 * s, y - 6 * s], [x + 17 * s, y - 4 * s]], '#f59e0b');
    circle(ctx, x + 11 * s, y - 16 * s, 3.6 * s, '#e4572e');
    circle(ctx, x + 13 * s, y - 10 * s, 1.6 * s, '#14213d');
    poly(ctx, [[x - 12 * s, y - 4 * s], [x - 20 * s, y - 14 * s], [x - 6 * s, y - 12 * s]], '#e8e2d4');
    line(ctx, x - 3 * s, y + 9 * s, x - 3 * s, y + 16 * s, '#f59e0b', 2.4);
    line(ctx, x + 4 * s, y + 9 * s, x + 4 * s, y + 16 * s, '#f59e0b', 2.4);
  };
  chicken(196, 420, 1.0);
  if (!alt('chicken')) chicken(238, 434, 0.85);
  // crescent moon
  if (alt('moon')) {
    circle(ctx, 508, 54, 20, '#fff7cf');
    circle(ctx, 498, 48, 17, '#7a5ba6');
  }
}

export const LEVELS = [
  {
    id: 'harbor', name: 'Harbor at Dawn', place: 'Postcard 1 · the fishing pier',
    time: 150, hints: 3, draw: drawHarbor,
    diffs: [
      { id: 'cloud', x: 492, y: 150, r: 42, label: 'a cloud drifted away' },
      { id: 'bird', x: 150, y: 128, r: 26, label: 'a gull flew off' },
      { id: 'lighthouse', x: 84, y: 172, r: 34, label: 'the lighthouse changed its stripes' },
      { id: 'sail', x: 282, y: 322, r: 38, label: 'the big sail changed colour' },
      { id: 'boat', x: 128, y: 380, r: 44, label: 'the green boat sailed away' },
      { id: 'barrel', x: 368, y: 415, r: 28, label: 'the purple barrel is gone' },
      { id: 'gull', x: 540, y: 386, r: 28, label: 'the gull grew a grey wing' },
      { id: 'buoy', x: 203, y: 434, r: 24, label: 'the buoy sank' },
      { id: 'flag', x: 262, y: 288, r: 26, label: 'the mast flag flipped' },
    ],
  },
  {
    id: 'alpine', name: 'Alpine Village', place: 'Postcard 2 · above the meadow',
    time: 160, hints: 3, draw: drawAlpine,
    diffs: [
      { id: 'bird', x: 396, y: 96, r: 24, label: 'a bird left the sky' },
      { id: 'snow', x: 478, y: 170, r: 34, label: 'the snow cap melted' },
      { id: 'smoke', x: 138, y: 272, r: 34, label: 'the chimney smoke stopped' },
      { id: 'roof', x: 444, y: 338, r: 44, label: 'a roof changed colour' },
      { id: 'clock', x: 525, y: 288, r: 24, label: 'the tower clock vanished' },
      { id: 'pine', x: 470, y: 416, r: 36, label: 'a pine tree is missing' },
      { id: 'apples', x: 322, y: 350, r: 38, label: 'apples appeared on the tree' },
      { id: 'cowpatch', x: 88, y: 422, r: 30, label: 'the cow lost a patch' },
      { id: 'balloon', x: 452, y: 82, r: 40, label: 'the balloon floated away' },
    ],
  },
  {
    id: 'oasis', name: 'Desert Oasis Market', place: 'Postcard 3 · mint tea and lanterns',
    time: 170, hints: 3, draw: drawOasis,
    diffs: [
      { id: 'palm', x: 512, y: 330, r: 46, label: 'a palm tree vanished' },
      { id: 'awning', x: 311, y: 364, r: 44, label: 'the stall awning changed colour' },
      { id: 'pots', x: 255, y: 426, r: 28, label: 'the clay pots are gone' },
      { id: 'rug', x: 336, y: 444, r: 36, label: 'the rug changed colour' },
      { id: 'saddle', x: 151, y: 300, r: 36, label: 'the camel gained a saddle' },
      { id: 'cactus', x: 507, y: 330, r: 40, label: 'the cactus disappeared' },
      { id: 'lantern', x: 380, y: 366, r: 28, label: 'a lantern went out' },
    ],
  },
  {
    id: 'city', name: 'Rainy City Corner', place: 'Postcard 4 · café weather',
    time: 170, hints: 3, draw: drawCity,
    diffs: [
      { id: 'cloud', x: 478, y: 128, r: 42, label: 'a storm cloud moved on' },
      { id: 'window', x: 259, y: 205, r: 24, label: 'one window went dark' },
      { id: 'sign', x: 398, y: 136, r: 44, label: 'the neon sign changed its mind' },
      { id: 'awning', x: 286, y: 318, r: 46, label: 'the café awning changed colour' },
      { id: 'taxi', x: 96, y: 384, r: 52, label: 'the taxi changed colour' },
      { id: 'umbrella', x: 408, y: 340, r: 42, label: 'the umbrella changed colour' },
      { id: 'cat', x: 192, y: 372, r: 34, label: 'the cat left its bin' },
      { id: 'lamp', x: 532, y: 330, r: 36, label: 'a street lamp vanished' },
    ],
  },
  {
    id: 'reef', name: 'Coral Reef', place: 'Postcard 5 · below the waves',
    time: 180, hints: 3, draw: drawReef,
    diffs: [
      { id: 'coral', x: 498, y: 392, r: 44, label: 'the coral changed colour' },
      { id: 'weed', x: 300, y: 406, r: 38, label: 'a seaweed clump is missing' },
      { id: 'gems', x: 238, y: 436, r: 48, label: 'gems spilled from the chest' },
      { id: 'starfish', x: 356, y: 438, r: 28, label: 'the starfish changed colour' },
      { id: 'shell', x: 186, y: 434, r: 26, label: 'the shell washed away' },
      { id: 'turtlehat', x: 210, y: 122, r: 32, label: 'the turtle lost its party hat' },
      { id: 'fish', x: 492, y: 96, r: 36, label: 'a purple fish swam off' },
      { id: 'seahorse', x: 88, y: 268, r: 40, label: 'the seahorse changed colour' },
      { id: 'jelly', x: 486, y: 262, r: 44, label: 'the jellyfish drifted away' },
      { id: 'anchor', x: 330, y: 330, r: 42, label: 'an anchor appeared' },
    ],
  },
  {
    id: 'farm', name: 'Autumn Farm at Dusk', place: 'Postcard 6 · harvest evening',
    time: 180, hints: 3, draw: drawFarm,
    diffs: [
      { id: 'bird', x: 348, y: 100, r: 24, label: 'a bird left the dusk sky' },
      { id: 'barn', x: 395, y: 320, r: 58, label: 'the barn changed colour' },
      { id: 'siloflag', x: 514, y: 210, r: 26, label: 'the silo flag is gone' },
      { id: 'windmill', x: 196, y: 234, r: 56, label: 'the windmill turned' },
      { id: 'tree', x: 520, y: 384, r: 44, label: 'an autumn tree vanished' },
      { id: 'bale', x: 430, y: 440, r: 30, label: 'a hay bale rolled away' },
      { id: 'pumpkinface', x: 318, y: 442, r: 30, label: 'the pumpkin grew a face' },
      { id: 'scarecrow', x: 96, y: 400, r: 42, label: 'the scarecrow changed its shirt' },
      { id: 'chicken', x: 238, y: 426, r: 30, label: 'a chicken wandered off' },
      { id: 'moon', x: 504, y: 54, r: 32, label: 'the moon came out' },
    ],
  },
];
