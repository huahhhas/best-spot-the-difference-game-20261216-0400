// paint.js — small canvas drawing helpers shared by every postcard scene.
// All scenes are drawn in a 560x460 panel space with these primitives.

export const PANEL_W = 560;
export const PANEL_H = 460;

export function sky(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
}

export function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath(); ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 3) {
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}

export function cloud(ctx, x, y, s, color = 'rgba(255,255,255,.92)') {
  ellipse(ctx, x, y, 34 * s, 15 * s, color);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 11 * s, color);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 12 * s, color);
  ellipse(ctx, x + 2 * s, y - 9 * s, 22 * s, 13 * s, color);
}

export function sun(ctx, x, y, r, core = '#ffd93b', glow = 'rgba(255,190,60,.35)') {
  circle(ctx, x, y, r * 1.9, glow);
  circle(ctx, x, y, r * 1.35, glow);
  circle(ctx, x, y, r, core);
  circle(ctx, x - r * 0.3, y - r * 0.3, r * 0.55, 'rgba(255,255,230,.55)');
}

export function bird(ctx, x, y, s, color = '#26324d') {
  ctx.strokeStyle = color; ctx.lineWidth = 2.6 * s; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 7 * s, y, 7 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 7 * s, y, 7 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function pine(ctx, x, y, s, dark = '#1e6b4f', light = '#2e9e6b') {
  rect(ctx, x - 3 * s, y - 12 * s, 6 * s, 14 * s, '#6b4632');
  poly(ctx, [[x, y - 74 * s], [x - 24 * s, y - 30 * s], [x + 24 * s, y - 30 * s]], dark);
  poly(ctx, [[x, y - 92 * s], [x - 19 * s, y - 50 * s], [x + 19 * s, y - 50 * s]], light);
  poly(ctx, [[x, y - 108 * s], [x - 13 * s, y - 70 * s], [x + 13 * s, y - 70 * s]], dark);
}

export function roundTree(ctx, x, y, s, leaf = '#3f9e4d', leaf2 = '#57b95e') {
  rect(ctx, x - 4 * s, y - 34 * s, 8 * s, 36 * s, '#7a4b2a');
  circle(ctx, x, y - 62 * s, 30 * s, leaf);
  circle(ctx, x - 24 * s, y - 44 * s, 21 * s, leaf2);
  circle(ctx, x + 24 * s, y - 44 * s, 21 * s, leaf);
  circle(ctx, x - 9 * s, y - 74 * s, 17 * s, leaf2);
}

export function flower(ctx, x, y, s, petal) {
  line(ctx, x, y, x, y - 12 * s, '#2e7d46', 2.4 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * 5.5 * s, y - 15 * s + Math.sin(a) * 5.5 * s, 4.6 * s, petal);
  }
  circle(ctx, x, y - 15 * s, 3.6 * s, '#ffd93b');
}

export function house(ctx, x, y, w, h, wall, roof, door = '#7a4b2a', lit = '#ffe9a3') {
  rect(ctx, x, y - h, w, h, wall);
  poly(ctx, [[x - 8, y - h], [x + w / 2, y - h - h * 0.52], [x + w + 8, y - h]], roof);
  roundRect(ctx, x + w / 2 - 10, y - 34, 20, 34, 8, door);
  circle(ctx, x + w / 2 + 5, y - 17, 2.4, '#ffd93b');
  for (const wx of [x + 12, x + w - 30]) {
    roundRect(ctx, wx, y - h + 16, 18, 20, 3, lit);
    line(ctx, wx + 9, y - h + 16, wx + 9, y - h + 36, '#8a6a45', 2);
    line(ctx, wx, y - h + 26, wx + 18, y - h + 26, '#8a6a45', 2);
  }
}

export function boat(ctx, x, y, s, hull, sail) {
  line(ctx, x, y - 58 * s, x, y - 6 * s, '#5b3a24', 3.4 * s);
  poly(ctx, [[x + 3 * s, y - 56 * s], [x + 3 * s, y - 10 * s], [x + 34 * s, y - 10 * s]], sail);
  poly(ctx, [[x - 3 * s, y - 50 * s], [x - 3 * s, y - 10 * s], [x - 26 * s, y - 10 * s]], '#ffffff');
  poly(ctx, [[x - 38 * s, y], [x + 40 * s, y], [x + 28 * s, y + 15 * s], [x - 26 * s, y + 15 * s]], hull);
  rect(ctx, x - 38 * s, y - 4 * s, 78 * s, 5 * s, 'rgba(255,255,255,.5)');
}

export function wave(ctx, x, y, s, color = 'rgba(255,255,255,.55)') {
  ctx.strokeStyle = color; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x, y, 10 * s, Math.PI * 1.05, Math.PI * 1.95);
  ctx.arc(x + 20 * s, y, 10 * s, Math.PI * 1.05, Math.PI * 1.95);
  ctx.stroke();
}

export function star(ctx, x, y, r, color = '#fff7cf') {
  poly(ctx, [
    [x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28],
    [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28],
  ], color);
}

export function lamp(ctx, x, y, s, glowColor = 'rgba(255,214,110,.4)') {
  line(ctx, x, y, x, y - 62 * s, '#2c3448', 4 * s);
  circle(ctx, x, y - 70 * s, 17 * s, glowColor);
  circle(ctx, x, y - 70 * s, 8 * s, '#ffe9a3');
  poly(ctx, [[x - 11 * s, y - 76 * s], [x, y - 88 * s], [x + 11 * s, y - 76 * s]], '#2c3448');
}

export function fish(ctx, x, y, s, body, fin, flip = 1) {
  ellipse(ctx, x, y, 20 * s, 11 * s, body);
  poly(ctx, [
    [x - 18 * s * flip, y], [x - 32 * s * flip, y - 11 * s], [x - 32 * s * flip, y + 11 * s],
  ], fin);
  poly(ctx, [[x - 2 * s, y - 9 * s], [x + 8 * s, y - 18 * s], [x + 10 * s, y - 8 * s]], fin);
  circle(ctx, x + 11 * s * flip, y - 2 * s, 2.8 * s, '#14213d');
  circle(ctx, x + 12 * s * flip, y - 3 * s, 1.1 * s, '#ffffff');
}

export function bubble(ctx, x, y, r) {
  ctx.strokeStyle = 'rgba(220,245,255,.85)'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  circle(ctx, x - r * 0.35, y - r * 0.35, r * 0.28, 'rgba(255,255,255,.8)');
}

// Deterministic scatter so both panels share identical decoration.
export function scatter(seed, n, x0, x1, y0, y1) {
  let s = seed >>> 0;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  return Array.from({ length: n }, () => [x0 + rnd() * (x1 - x0), y0 + rnd() * (y1 - y0), rnd()]);
}
