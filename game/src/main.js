// main.js — Double Take, a spot-the-difference postcard hunt.
// Two near-identical postcards side by side; click every difference before
// the clock runs out. Six scenes, hints, a magnifier, streaks and stars.
import { LEVELS } from './scenes.js';
import { PANEL_W, PANEL_H } from './paint.js';
import {
  soundFound, soundMiss, soundHint, soundClick, soundWin, soundLose,
  soundTick, setMuted, isMuted,
} from './audio.js';

const W = 1280, H = 720;
const LEFT = { x: 36, y: 122 }, RIGHT = { x: 684, y: 122 };
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const params = new URLSearchParams(location.search);
const SHOT = params.get('shot');

const INK = '#241a3d', PAPER = '#fff8ec', GOLD = '#ffd166', CORAL = '#ff6b6b';
const TEAL = '#2ec4b6', PLUM = '#3b2a5d';

let state = 'menu';            // menu | play | done | over | win
let paused = false;
let levelIndex = 0;
let found = new Set();
let foundAt = new Map();
let mistakes = 0, hintsLeft = 3, hintsUsed = 0;
let score = 0, totalScore = 0, streak = 0, bestStreak = 0;
let timeLeft = 0, timeTotal = 1, lastTickSec = -1;
let message = '', messageUntil = 0;
let hintDiff = null, hintUntil = 0;
let zoom = false;
let mouse = { x: -99, y: -99, inside: false };
let cursor = { side: 0, x: PANEL_W / 2, y: PANEL_H / 2, shown: false };
let particles = [], floaters = [], misses = [];
let shakeUntil = 0, levelStartedAt = 0, finalStars = 0, timeBonus = 0;
let buttons = [];
let panelCache = [null, null];
let unlocked = 1, starsByLevel = {};
try {
  const saved = JSON.parse(localStorage.getItem('double-take') || '{}');
  unlocked = Math.min(LEVELS.length, Math.max(1, saved.unlocked || 1));
  starsByLevel = saved.stars || {};
} catch { /* private mode: play without saving */ }

function save() {
  try { localStorage.setItem('double-take', JSON.stringify({ unlocked, stars: starsByLevel })); } catch { /* ignore */ }
}

function level() { return LEVELS[levelIndex]; }
function announce(text) { statusEl.textContent = text; }
function say(text, ms = 2600) { message = text; messageUntil = performance.now() + ms; announce(text); }

function renderPanels() {
  panelCache = [0, 1].map((side) => {
    const c = document.createElement('canvas');
    c.width = PANEL_W; c.height = PANEL_H;
    const g = c.getContext('2d');
    level().draw(g, (id) => side === 1);
    return c;
  });
}

function startLevel(index, keepTotal = true) {
  levelIndex = index;
  found = new Set(); foundAt = new Map();
  mistakes = 0; hintsLeft = level().hints; hintsUsed = 0;
  streak = 0; score = 0; timeBonus = 0; finalStars = 0;
  if (!keepTotal) totalScore = 0;
  timeLeft = level().time; timeTotal = level().time; lastTickSec = -1;
  hintDiff = null; particles = []; floaters = []; misses = [];
  paused = false; zoom = false; state = 'play';
  levelStartedAt = performance.now();
  renderPanels();
  say(`${level().name}: find ${level().diffs.length} differences. Click either postcard!`, 3400);
}

function remaining() { return level().diffs.length - found.size; }

function burst(x, y, colors) {
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 190;
    particles.push({
      x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 70,
      life: 0.75 + Math.random() * 0.4, age: 0,
      r: 2.5 + Math.random() * 4, color: colors[i % colors.length],
    });
  }
}

function guess(side, px, py) {
  if (state !== 'play' || paused) return;
  const origin = side === 0 ? LEFT : RIGHT;
  const hit = level().diffs.find((d) => !found.has(d.id)
    && Math.hypot(px - d.x, py - d.y) <= Math.max(d.r, 30));
  if (hit) {
    found.add(hit.id);
    foundAt.set(hit.id, performance.now());
    streak += 1; bestStreak = Math.max(bestStreak, streak);
    const gained = 100 + (streak - 1) * 25;
    score += gained;
    soundFound(streak);
    burst(origin.x + hit.x, origin.y + hit.y, [GOLD, TEAL, '#ff8fab', '#ffffff']);
    floaters.push({ x: origin.x + hit.x, y: origin.y + hit.y - 34, text: `+${gained}`, age: 0 });
    if (hintDiff && hintDiff.id === hit.id) hintDiff = null;
    if (remaining() === 0) finishLevel();
    else say(`Found it — ${hit.label}. ${remaining()} to go!`);
  } else {
    mistakes += 1; streak = 0;
    score = Math.max(0, score - 30);
    timeLeft = Math.max(0, timeLeft - 5);
    shakeUntil = performance.now() + 320;
    misses.push({ side, x: px, y: py, age: 0 });
    soundMiss();
    say('Not there — minus 5 seconds. Keep hunting!', 1800);
    if (timeLeft <= 0) timeUp();
  }
}

function useHint() {
  if (state !== 'play' || paused) return;
  const open = level().diffs.filter((d) => !found.has(d.id));
  if (!open.length) return;
  if (hintsLeft <= 0) { say('No hints left on this postcard.'); return; }
  hintsLeft -= 1; hintsUsed += 1; streak = 0;
  score = Math.max(0, score - 50);
  hintDiff = open[Math.floor(Math.random() * open.length)];
  hintUntil = performance.now() + 4200;
  soundHint();
  say('The golden ring is circling one difference…', 3000);
}

function finishLevel() {
  timeBonus = Math.round(timeLeft) * 5;
  score += timeBonus;
  totalScore += score;
  finalStars = 1 + (mistakes <= 3 ? 1 : 0) + (mistakes === 0 && hintsUsed === 0 ? 1 : 0);
  starsByLevel[level().id] = Math.max(starsByLevel[level().id] || 0, finalStars);
  unlocked = Math.max(unlocked, Math.min(LEVELS.length, levelIndex + 2));
  save();
  state = levelIndex === LEVELS.length - 1 ? 'win' : 'done';
  message = ''; messageUntil = 0;
  soundWin();
  for (const origin of [LEFT, RIGHT]) {
    burst(origin.x + PANEL_W / 2, origin.y + 150, [GOLD, CORAL, TEAL, '#c39bd3', '#ffffff']);
  }
  announce(`Postcard complete. ${finalStars} stars. Score ${score}.`);
}

function timeUp() {
  state = 'over';
  message = ''; messageUntil = 0;
  soundLose();
  announce(`Time up. ${remaining()} differences were still hiding.`);
}

// ---- drawing -------------------------------------------------------------
function rr(x, y, w, h, r, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
}

function text(str, x, y, size, color = PAPER, align = 'center', weight = 'bold') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function button(id, x, y, w, h, label, opts = {}) {
  const hover = mouse.inside && mouse.x >= x && mouse.x <= x + w && mouse.y >= y && mouse.y <= y + h;
  const fill = opts.disabled ? 'rgba(255,248,236,.18)'
    : opts.primary ? (hover ? '#ffcf5c' : GOLD)
    : opts.dark ? (hover ? 'rgba(59,42,93,.28)' : 'rgba(59,42,93,.14)')
    : hover ? 'rgba(255,248,236,.34)' : 'rgba(255,248,236,.2)';
  rr(x, y, w, h, h / 2, fill);
  if (opts.active) {
    ctx.strokeStyle = TEAL; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(x + 1.5, y + 1.5, w - 3, h - 3, h / 2); ctx.stroke();
  }
  text(label, x + w / 2, y + h / 2 + 1, opts.size || 19,
    opts.disabled ? 'rgba(255,248,236,.45)' : (opts.primary || opts.dark) ? INK : PAPER);
  if (!opts.disabled) buttons.push({ id, x, y, w, h });
}

function backdrop(now) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2b2148'); g.addColorStop(0.6, '#241a3d'); g.addColorStop(1, '#180f2c');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,248,236,.16)';
  for (let i = 0; i < 46; i++) {
    const x = (i * 173 + 41) % W, y = (i * 97 + 23) % H;
    const tw = 0.6 + 0.4 * Math.sin(now / 700 + i * 1.7);
    ctx.globalAlpha = 0.25 * tw;
    ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawHeader(now) {
  text('DOUBLE TAKE', 40, 34, 30, GOLD, 'left');
  text('postcard detective', 42, 62, 16, 'rgba(255,248,236,.75)', 'left', 'normal');
  // level pips
  for (let i = 0; i < LEVELS.length; i++) {
    const x = 330 + i * 34;
    ctx.beginPath(); ctx.arc(x, 46, 12, 0, Math.PI * 2);
    ctx.fillStyle = i === levelIndex ? GOLD : i < unlocked ? TEAL : 'rgba(255,248,236,.25)';
    ctx.fill();
    text(String(i + 1), x, 47, 14, INK);
  }
  // remaining counter — the number the whole game is about
  const left = remaining();
  rr(560, 12, 160, 68, 16, left === 0 ? TEAL : CORAL);
  text(String(left), 612, 47, 46, '#ffffff');
  text(left === 1 ? 'LEFT' : 'LEFT', 668, 47, 20, '#ffffff');
  text(`${found.size} of ${level().diffs.length} found`, 640, 90, 14, 'rgba(255,248,236,.8)', 'center', 'normal');
  // score + streak
  text(`SCORE ${score + (state === 'play' ? totalScore : 0)}`, 980, 34, 24, PAPER, 'right');
  if (streak >= 2) text(`streak ×${streak}  +${25 * streak} bonus`, 980, 62, 16, GOLD, 'right');
  else text(level().place, 980, 62, 15, 'rgba(255,248,236,.7)', 'right', 'normal');
  button('sound', 1186, 18, 58, 44, isMuted() ? '♪̶' : '♪', { size: 22 });
  // timer bar
  const frac = Math.max(0, timeLeft / timeTotal);
  rr(36, 100, W - 72, 12, 6, 'rgba(255,248,236,.16)');
  const urgent = timeLeft <= 20 && state === 'play';
  const pulse = urgent ? 0.72 + 0.28 * Math.sin(now / 130) : 1;
  ctx.globalAlpha = pulse;
  rr(36, 100, Math.max(12, (W - 72) * frac), 12, 6, urgent ? CORAL : frac < 0.35 ? '#ffb703' : TEAL);
  ctx.globalAlpha = 1;
  const secs = Math.ceil(timeLeft);
  text(`${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`, 1016, 47, 30, urgent ? CORAL : PAPER, 'left');
}

function drawPanel(side, now) {
  const origin = side === 0 ? LEFT : RIGHT;
  const shake = now < shakeUntil ? Math.sin(now / 24) * 5 : 0;
  ctx.save();
  ctx.translate(shake, 0);
  // postcard frame with stamp corner
  rr(origin.x - 10, origin.y - 10, PANEL_W + 20, PANEL_H + 20, 14, PAPER);
  ctx.save();
  ctx.beginPath(); ctx.roundRect(origin.x, origin.y, PANEL_W, PANEL_H, 8); ctx.clip();
  if (panelCache[side]) ctx.drawImage(panelCache[side], origin.x, origin.y);
  // hint ring on both panels
  if (hintDiff && now < hintUntil && state === 'play') {
    const pulse = 1 + 0.16 * Math.sin(now / 160);
    ctx.strokeStyle = GOLD; ctx.lineWidth = 5;
    ctx.setLineDash([12, 9]); ctx.lineDashOffset = -now / 28;
    ctx.beginPath();
    ctx.arc(origin.x + hintDiff.x, origin.y + hintDiff.y, Math.max(hintDiff.r, 34) * pulse, 0, Math.PI * 2);
    ctx.stroke(); ctx.setLineDash([]);
  }
  // found markers
  for (const d of level().diffs) {
    if (!found.has(d.id)) continue;
    const age = (now - (foundAt.get(d.id) || now)) / 1000;
    const pop = age < 0.35 ? 1 + Math.sin((age / 0.35) * Math.PI) * 0.35 : 1;
    const r = Math.max(d.r, 30) * pop;
    ctx.strokeStyle = 'rgba(20,24,40,.55)'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(origin.x + d.x, origin.y + d.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = TEAL; ctx.lineWidth = 5.5;
    ctx.beginPath(); ctx.arc(origin.x + d.x, origin.y + d.y, r, 0, Math.PI * 2); ctx.stroke();
    const bx = origin.x + d.x + r * 0.72, by = origin.y + d.y - r * 0.72;
    ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2);
    ctx.fillStyle = TEAL; ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(bx - 6, by); ctx.lineTo(bx - 1.5, by + 5); ctx.lineTo(bx + 7, by - 5);
    ctx.stroke();
  }
  // miss crosses
  for (const m of misses) {
    if (m.side !== side) continue;
    const a = Math.max(0, 1 - m.age / 0.8);
    ctx.strokeStyle = `rgba(255,80,80,${a})`; ctx.lineWidth = 6; ctx.lineCap = 'round';
    const x = origin.x + m.x, y = origin.y + m.y;
    ctx.beginPath();
    ctx.moveTo(x - 13, y - 13); ctx.lineTo(x + 13, y + 13);
    ctx.moveTo(x + 13, y - 13); ctx.lineTo(x - 13, y + 13);
    ctx.stroke();
  }
  // keyboard cursor
  if (cursor.shown && cursor.side === side && state === 'play') {
    const x = origin.x + cursor.x, y = origin.y + cursor.y;
    ctx.strokeStyle = GOLD; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(x, y, 20, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 30, y); ctx.lineTo(x - 10, y); ctx.moveTo(x + 10, y); ctx.lineTo(x + 30, y);
    ctx.moveTo(x, y - 30); ctx.lineTo(x, y - 10); ctx.moveTo(x, y + 10); ctx.lineTo(x, y + 30);
    ctx.stroke();
  }
  ctx.restore();
  text(side === 0 ? 'ORIGINAL' : 'SPOT THE CHANGES', origin.x + PANEL_W / 2, origin.y + PANEL_H + 30,
    15, 'rgba(255,248,236,.75)');
  ctx.restore();
}

function drawMagnifier() {
  if (!zoom || state !== 'play' || !mouse.inside) return;
  for (const [side, origin] of [[0, LEFT], [1, RIGHT]]) {
    const px = mouse.x - origin.x, py = mouse.y - origin.y;
    if (px < 0 || py < 0 || px > PANEL_W || py > PANEL_H) continue;
    const R = 96, Z = 1.9;
    ctx.save();
    ctx.beginPath(); ctx.arc(mouse.x, mouse.y, R, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = PAPER; ctx.fillRect(mouse.x - R, mouse.y - R, R * 2, R * 2);
    if (panelCache[side]) {
      ctx.drawImage(panelCache[side],
        px - R / Z, py - R / Z, (R * 2) / Z, (R * 2) / Z,
        mouse.x - R, mouse.y - R, R * 2, R * 2);
    }
    ctx.restore();
    ctx.strokeStyle = GOLD; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(mouse.x, mouse.y, R, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(mouse.x, mouse.y, R + 4, 0, Math.PI * 2); ctx.stroke();
    line2(mouse.x + R * 0.72, mouse.y + R * 0.72, mouse.x + R * 1.22, mouse.y + R * 1.22, GOLD, 15);
    return;
  }
}
function line2(x1, y1, x2, y2, color, width) {
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}

function drawFooter(now) {
  const y = 648;
  button('hint', 36, y, 196, 52, `HINT  (${hintsLeft} left)`, { disabled: hintsLeft <= 0 || state !== 'play' });
  button('zoom', 248, y, 196, 52, zoom ? 'MAGNIFIER ON' : 'MAGNIFIER', { active: zoom });
  button('pause', 460, y, 150, 52, paused ? 'RESUME' : 'PAUSE');
  button('restart', 626, y, 170, 52, 'RESTART');
  button('menu', 812, y, 170, 52, 'POSTCARDS');
  text(`mistakes ${mistakes} · −5s each`, 1244, y + 16, 16, 'rgba(255,248,236,.75)', 'right', 'normal');
  text('H hint · Z magnifier · P pause', 1244, y + 40, 14,
    'rgba(255,248,236,.55)', 'right', 'normal');
  if (message && now < messageUntil) {
    const w = Math.min(880, 30 + message.length * 10.5);
    rr(W / 2 - w / 2, 596, w, 40, 20, 'rgba(20,14,40,.88)');
    text(message, W / 2, 617, 19, PAPER);
  }
}

function drawEffects(dt) {
  particles = particles.filter((p) => (p.age += dt) < p.life);
  for (const p of particles) {
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 330 * dt;
    ctx.globalAlpha = Math.max(0, 1 - p.age / p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  floaters = floaters.filter((f) => (f.age += dt) < 1.15);
  for (const f of floaters) {
    ctx.globalAlpha = Math.max(0, 1 - f.age / 1.15);
    text(f.text, f.x, f.y - f.age * 56, 30, GOLD);
  }
  ctx.globalAlpha = 1;
  misses = misses.filter((m) => (m.age += dt) < 0.8);
}

function overlayCard(w, h) {
  ctx.fillStyle = 'rgba(16,10,34,.72)';
  ctx.fillRect(0, 0, W, H);
  rr(W / 2 - w / 2, H / 2 - h / 2, w, h, 24, PAPER);
}

function drawDone(now) {
  drawPlay(now, 0);
  overlayCard(620, 430);
  const cy = H / 2;
  text(state === 'win' ? 'CASE CLOSED!' : 'POSTCARD COMPLETE!', W / 2, cy - 158, 40, INK);
  text(state === 'win' ? 'Every postcard solved, detective.' : level().name, W / 2, cy - 118, 20, PLUM, 'center', 'normal');
  for (let i = 0; i < 3; i++) {
    const x = W / 2 + (i - 1) * 84, y = cy - 62;
    ctx.save(); ctx.translate(x, y); ctx.scale(2.1, 2.1);
    ctx.beginPath();
    for (let k = 0; k < 10; k++) {
      const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 8 : 18;
      const px = Math.cos(a) * r, py = Math.sin(a) * r;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = i < finalStars ? '#ffb703' : 'rgba(36,26,61,.16)';
    ctx.fill(); ctx.restore();
  }
  text(`time bonus +${timeBonus}    mistakes ${mistakes}    hints ${hintsUsed}`, W / 2, cy + 6, 19, PLUM, 'center', 'normal');
  text(`score ${score}    ·    campaign ${totalScore}`, W / 2, cy + 42, 26, INK);
  if (state === 'win') {
    button('again', W / 2 - 210, cy + 84, 200, 56, 'PLAY AGAIN', { primary: true });
    button('menu', W / 2 + 10, cy + 84, 200, 56, 'POSTCARDS', { dark: true });
  } else {
    button('next', W / 2 - 220, cy + 84, 210, 56, 'NEXT POSTCARD', { primary: true, size: 18 });
    button('replay', W / 2 + 10, cy + 84, 200, 56, 'REPLAY', { dark: true });
  }
}

function drawOver(now) {
  drawPlay(now, 0);
  // reveal the ones that got away
  for (const origin of [LEFT, RIGHT]) {
    for (const d of level().diffs) {
      if (found.has(d.id)) continue;
      ctx.strokeStyle = CORAL; ctx.lineWidth = 4.5;
      ctx.setLineDash([9, 7]); ctx.lineDashOffset = -now / 30;
      ctx.beginPath(); ctx.arc(origin.x + d.x, origin.y + d.y, Math.max(d.r, 30), 0, Math.PI * 2);
      ctx.stroke(); ctx.setLineDash([]);
    }
  }
  overlayCard(620, 360);
  const cy = H / 2;
  text('TIME UP!', W / 2, cy - 118, 44, '#c4452b');
  text(`${remaining()} difference${remaining() === 1 ? '' : 's'} still hiding — circled in red behind this card.`,
    W / 2, cy - 66, 19, PLUM, 'center', 'normal');
  text(`found ${found.size} of ${level().diffs.length} · score ${score}`, W / 2, cy - 22, 24, INK);
  button('retry', W / 2 - 210, cy + 34, 200, 56, 'TRY AGAIN', { primary: true });
  button('menu', W / 2 + 10, cy + 34, 200, 56, 'POSTCARDS', { dark: true });
}

function drawMenu(now) {
  text('DOUBLE TAKE', W / 2, 76, 64, GOLD);
  text('postcard detective — spot every difference before the clock runs out', W / 2, 122, 21, PAPER, 'center', 'normal');
  text('Click a difference in EITHER picture. Wrong clicks cost 5 seconds. Hints ring one hiding spot.',
    W / 2, 152, 17, 'rgba(255,248,236,.75)', 'center', 'normal');
  const cardW = 372, cardH = 196, gap = 26;
  const x0 = W / 2 - (cardW * 3 + gap * 2) / 2, y0 = 182;
  LEVELS.forEach((lv, i) => {
    const x = x0 + (i % 3) * (cardW + gap), y = y0 + Math.floor(i / 3) * (cardH + 22);
    const locked = i >= unlocked;
    const hover = mouse.inside && mouse.x >= x && mouse.x <= x + cardW && mouse.y >= y && mouse.y <= y + cardH;
    rr(x, y, cardW, cardH, 16, PAPER);
    ctx.save();
    ctx.beginPath(); ctx.roundRect(x + 8, y + 8, cardW - 16, 128, 10); ctx.clip();
    const mini = document.createElement('canvas');
    mini.width = PANEL_W; mini.height = PANEL_H;
    lv.draw(mini.getContext('2d'), () => false);
    ctx.drawImage(mini, x + 8, y + 8, cardW - 16, 128);
    if (locked) { ctx.fillStyle = 'rgba(24,15,44,.62)'; ctx.fillRect(x + 8, y + 8, cardW - 16, 128); }
    ctx.restore();
    if (hover && !locked) {
      ctx.strokeStyle = GOLD; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.roundRect(x + 2, y + 2, cardW - 4, cardH - 4, 16); ctx.stroke();
    }
    text(`${i + 1}. ${lv.name}`, x + 16, y + 156, 20, INK, 'left');
    const stars = starsByLevel[lv.id] || 0;
    text(locked ? 'locked — finish the postcard before' : `${lv.diffs.length} differences · ${Math.floor(lv.time / 60)}:${String(lv.time % 60).padStart(2, '0')} · ${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}`,
      x + 16, y + 180, 15.5, PLUM, 'left', 'normal');
    if (!locked) buttons.push({ id: `level:${i}`, x, y, w: cardW, h: cardH });
  });
  text('keyboard: arrows move the ring · Enter marks · Tab switches picture · H hint · Z magnifier · P pause · M mute',
    W / 2, H - 26, 15, 'rgba(255,248,236,.6)', 'center', 'normal');
}

function drawPlay(now, dt) {
  drawHeader(now);
  drawPanel(0, now);
  drawPanel(1, now);
  drawMagnifier();
  drawFooter(now);
  drawEffects(dt);
  if (paused && state === 'play') {
    overlayCard(460, 300);
    text('PAUSED', W / 2, H / 2 - 84, 42, INK);
    text('The postcards will wait. Probably.', W / 2, H / 2 - 40, 18, PLUM, 'center', 'normal');
    button('pause', W / 2 - 110, H / 2 - 6, 220, 56, 'RESUME', { primary: true });
    button('menu', W / 2 - 110, H / 2 + 64, 220, 52, 'POSTCARDS', { dark: true });
  }
}

// ---- input -----------------------------------------------------------------
function toGame(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
}

canvas.addEventListener('pointermove', (e) => {
  const p = toGame(e);
  mouse = { ...p, inside: true };
});
canvas.addEventListener('pointerleave', () => { mouse.inside = false; });
canvas.addEventListener('pointerdown', (e) => {
  canvas.focus();
  const p = toGame(e);
  mouse = { ...p, inside: true };
  const btn = [...buttons].reverse().find((b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h);
  if (btn) { press(btn.id); return; }
  if (state !== 'play' || paused) return;
  for (const [side, origin] of [[0, LEFT], [1, RIGHT]]) {
    const px = p.x - origin.x, py = p.y - origin.y;
    if (px >= 0 && py >= 0 && px <= PANEL_W && py <= PANEL_H) { guess(side, px, py); return; }
  }
});

function press(id) {
  soundClick();
  if (id.startsWith('level:')) startLevel(Number(id.slice(6)), false);
  else if (id === 'hint') useHint();
  else if (id === 'zoom') { zoom = !zoom; say(zoom ? 'Magnifier on — hover a picture to inspect it.' : 'Magnifier off.', 1800); }
  else if (id === 'pause') { if (state === 'play') paused = !paused; }
  else if (id === 'restart' || id === 'retry' || id === 'replay') startLevel(levelIndex, state !== 'play');
  else if (id === 'next') startLevel(Math.min(LEVELS.length - 1, levelIndex + 1));
  else if (id === 'again') startLevel(0, false);
  else if (id === 'menu') { state = 'menu'; paused = false; }
  else if (id === 'sound') setMuted(!isMuted());
}

window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'h') useHint();
  else if (k === 'z') press('zoom');
  else if (k === 'p' || k === 'escape') press('pause');
  else if (k === 'm') setMuted(!isMuted());
  else if (k === 'r' && state !== 'menu') startLevel(levelIndex, state !== 'play');
  else if (e.key === 'Tab' && state === 'play') {
    e.preventDefault();
    cursor.side = 1 - cursor.side; cursor.shown = true;
  } else if (e.key.startsWith('Arrow') && state === 'play') {
    e.preventDefault();
    cursor.shown = true;
    const step = e.shiftKey ? 34 : 13;
    if (e.key === 'ArrowLeft') cursor.x -= step;
    if (e.key === 'ArrowRight') cursor.x += step;
    if (e.key === 'ArrowUp') cursor.y -= step;
    if (e.key === 'ArrowDown') cursor.y += step;
    cursor.x = Math.max(8, Math.min(PANEL_W - 8, cursor.x));
    cursor.y = Math.max(8, Math.min(PANEL_H - 8, cursor.y));
  } else if ((e.key === 'Enter' || e.key === ' ') && state === 'play' && cursor.shown) {
    e.preventDefault();
    guess(cursor.side, cursor.x, cursor.y);
  } else if (/^[1-6]$/.test(k) && state === 'menu') {
    const i = Number(k) - 1;
    if (i < unlocked) startLevel(i, false);
  }
});

// ---- screenshot staging (?shot=cover|hint|reef|win) -------------------------
function stageShot() {
  if (!SHOT) return;
  unlocked = LEVELS.length;
  const setups = {
    cover: () => { startLevel(0, false); markFound(3); timeLeft = 96; score = 375; streak = 3; },
    alpine: () => { startLevel(1, false); markFound(4); timeLeft = 118; score = 550; streak = 2; },
    hint: () => {
      startLevel(3, false); markFound(3); timeLeft = 64; score = 320;
      hintDiff = level().diffs.find((d) => !found.has(d.id));
      hintUntil = performance.now() + 60000; hintsLeft = 2; hintsUsed = 1;
      zoom = true; mouse = { x: RIGHT.x + 250, y: RIGHT.y + 230, inside: true };
    },
    reef: () => { startLevel(4, false); markFound(4); timeLeft = 131; score = 600; streak = 4; },
    win: () => {
      startLevel(5, false); markFound(level().diffs.length);
      timeLeft = 74; score = 1180; totalScore = 5240; finalStars = 3; timeBonus = 370;
      state = 'win';
    },
  };
  (setups[SHOT] || setups.cover)();
  message = ''; messageUntil = 0;
  function markFound(n) {
    level().diffs.slice(0, n).forEach((d, i) => {
      found.add(d.id);
      foundAt.set(d.id, performance.now() - 2000 - i * 100);
    });
  }
}

// ---- main loop ---------------------------------------------------------------
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  buttons = [];
  backdrop(now);
  if (state === 'play' && !paused && !SHOT) {
    timeLeft -= dt;
    const secs = Math.ceil(timeLeft);
    if (secs !== lastTickSec) {
      lastTickSec = secs;
      if (secs <= 10 && secs > 0) soundTick();
    }
    if (timeLeft <= 0) { timeLeft = 0; timeUp(); }
  }
  if (state === 'menu') drawMenu(now);
  else if (state === 'done' || state === 'win') drawDone(now);
  else if (state === 'over') drawOver(now);
  else drawPlay(now, SHOT ? 0 : dt);
  requestAnimationFrame(frame);
}

stageShot();
announce('Double Take. Choose a postcard to start spotting differences.');
requestAnimationFrame(frame);
