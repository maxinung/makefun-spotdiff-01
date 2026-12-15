// Board renderer: draws the twin panels, found rings, hint pulse,
// wrong-click crosses, sparkle bursts and the mirrored keyboard cursor.
import { SCENE_W, SCENE_H } from './props.js';
import { PAINTERS } from './scenes.js';

export const PANEL_W = 612;
export const PANEL_H = 459;
export const PANELS = [
  { x: 8, y: 12 },
  { x: 644, y: 12 },
];
const SCALE = PANEL_W / SCENE_W;

export function panelAt(px, py) {
  for (let i = 0; i < PANELS.length; i++) {
    const p = PANELS[i];
    if (px >= p.x && px <= p.x + PANEL_W && py >= p.y && py <= p.y + PANEL_H) {
      return {
        panel: i,
        x: (px - p.x) / SCALE,
        y: (py - p.y) / SCALE,
      };
    }
  }
  return null;
}

function roundedClip(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.clip();
}

function drawPanel(c, state, index, now) {
  const p = PANELS[index];
  c.save();
  c.shadowColor = 'rgba(0,0,0,0.5)';
  c.shadowBlur = 18;
  c.shadowOffsetY = 6;
  c.beginPath();
  c.roundRect(p.x - 3, p.y - 3, PANEL_W + 6, PANEL_H + 6, 16);
  c.fillStyle = '#170f2b';
  c.fill();
  c.restore();

  c.save();
  roundedClip(c, p.x, p.y, PANEL_W, PANEL_H, 13);
  c.translate(p.x, p.y);
  c.scale(SCALE, SCALE);
  const alt = index === 1 ? state.altSet : new Set();
  PAINTERS[state.level.key](c, alt);
  drawMarks(c, state, now);
  c.restore();

  c.beginPath();
  c.roundRect(p.x - 3, p.y - 3, PANEL_W + 6, PANEL_H + 6, 16);
  c.strokeStyle = index === 0 ? 'rgba(255,200,87,0.85)' : 'rgba(46,196,182,0.85)';
  c.lineWidth = 3;
  c.stroke();

  const tag = index === 0 ? 'ORIGINAL' : 'TWIN';
  c.font = '800 13px "Trebuchet MS", Verdana, sans-serif';
  const tw = c.measureText(tag).width + 22;
  c.beginPath();
  c.roundRect(p.x + 10, p.y + 10, tw, 24, 12);
  c.fillStyle = 'rgba(16,9,32,0.78)';
  c.fill();
  c.fillStyle = index === 0 ? '#ffc857' : '#2ec4b6';
  c.textBaseline = 'middle';
  c.fillText(tag, p.x + 21, p.y + 23);
}

function ring(c, x, y, r, stroke, width, alpha = 1) {
  c.save();
  c.globalAlpha = alpha;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.stroke();
  c.restore();
}

function drawMarks(c, state, now) {
  for (const d of state.level.diffs) {
    if (!state.found.has(d.id)) continue;
    const born = state.foundAt.get(d.id) || 0;
    const age = Math.min(1, (now - born) / 420);
    const pop = 1 + Math.sin(age * Math.PI) * 0.22;
    const r = Math.max(26, d.r * 0.78) * pop;
    ring(c, d.x, d.y, r + 3.5, 'rgba(20,10,0,0.55)', 7);
    ring(c, d.x, d.y, r, '#ffc857', 4.6);
    ring(c, d.x, d.y, r - 4.6, 'rgba(255,255,255,0.9)', 1.8);
    const bx = d.x + r * 0.72;
    const by = d.y - r * 0.72;
    c.beginPath();
    c.arc(bx, by, 11, 0, Math.PI * 2);
    c.fillStyle = '#2e9e66';
    c.fill();
    c.strokeStyle = '#ffffff';
    c.lineWidth = 2.2;
    c.stroke();
    c.beginPath();
    c.moveTo(bx - 5, by + 0.5);
    c.lineTo(bx - 1.4, by + 4.4);
    c.lineTo(bx + 5.4, by - 4.4);
    c.strokeStyle = '#ffffff';
    c.lineWidth = 3;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.stroke();
  }

  if (state.hint) {
    const left = state.hint.until - now;
    if (left > 0) {
      const phase = (now % 900) / 900;
      const d = state.hint.diff;
      ring(c, d.x, d.y, 30 + phase * 34, '#4de3ff', 4, 1 - phase * 0.75);
      ring(c, d.x, d.y, 30, '#4de3ff', 3, 0.9);
      c.save();
      c.setLineDash([7, 6]);
      c.lineDashOffset = -now / 28;
      ring(c, d.x, d.y, 40, '#ffffff', 2.4, 0.85);
      c.restore();
    }
  }

  for (const w of state.wrongMarks) {
    const age = (now - w.at) / 650;
    if (age >= 1) continue;
    const s = 13 + age * 7;
    c.save();
    c.globalAlpha = 1 - age;
    c.strokeStyle = '#ff5252';
    c.lineWidth = 5;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(w.x - s, w.y - s);
    c.lineTo(w.x + s, w.y + s);
    c.moveTo(w.x + s, w.y - s);
    c.lineTo(w.x - s, w.y + s);
    c.stroke();
    c.restore();
  }

  for (const p of state.particles) {
    const age = (now - p.at) / p.life;
    if (age >= 1) continue;
    const x = p.x + p.vx * age * 46;
    const y = p.y + p.vy * age * 46 + age * age * 26;
    c.save();
    c.globalAlpha = 1 - age;
    c.beginPath();
    c.arc(x, y, p.r * (1 - age * 0.5), 0, Math.PI * 2);
    c.fillStyle = p.color;
    c.fill();
    c.restore();
  }

  for (const f of state.floaters) {
    const age = (now - f.at) / 1150;
    if (age >= 1) continue;
    c.save();
    c.globalAlpha = 1 - age * age;
    c.font = '900 25px "Trebuchet MS", Verdana, sans-serif';
    c.textAlign = 'center';
    c.lineWidth = 5;
    c.strokeStyle = 'rgba(20,10,0,0.65)';
    const fy = f.y - 34 - age * 44;
    c.strokeText(f.text, f.x, fy);
    c.fillStyle = '#ffe9a8';
    c.fillText(f.text, f.x, fy);
    c.restore();
  }

  if (state.cursor.visible && state.mode === 'play') {
    const { x, y } = state.cursor;
    ring(c, x, y, 19, 'rgba(255,255,255,0.95)', 2.6);
    ring(c, x, y, 19, 'rgba(20,10,40,0.5)', 5.4, 0.35);
    c.save();
    c.strokeStyle = '#ffffff';
    c.lineWidth = 2.6;
    c.lineCap = 'round';
    for (const [dx, dy] of [[0, -27], [0, 27], [-27, 0], [27, 0]]) {
      c.beginPath();
      c.moveTo(x + dx * 0.72, y + dy * 0.72);
      c.lineTo(x + dx, y + dy);
      c.stroke();
    }
    c.beginPath();
    c.arc(x, y, 2.8, 0, Math.PI * 2);
    c.fillStyle = '#ffc857';
    c.fill();
    c.restore();
  }
}

export function drawBoard(c, state, now) {
  c.clearRect(0, 0, 1264, 486);
  drawPanel(c, state, 0, now);
  drawPanel(c, state, 1, now);
  // centre divider medallion
  const cx = 632;
  const cy = 241;
  c.beginPath();
  c.arc(cx, cy, 21, 0, Math.PI * 2);
  c.fillStyle = '#2a1f47';
  c.fill();
  c.strokeStyle = '#ffc857';
  c.lineWidth = 2.6;
  c.stroke();
  c.font = '900 17px "Trebuchet MS", Verdana, sans-serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = '#ffe9a8';
  c.fillText('vs', cx, cy + 1);
  c.textAlign = 'left';
  if (state.mode === 'paused') {
    c.fillStyle = 'rgba(16,9,32,0.72)';
    c.fillRect(0, 0, 1264, 486);
    c.font = '900 54px "Trebuchet MS", Verdana, sans-serif';
    c.textAlign = 'center';
    c.fillStyle = '#ffe9a8';
    c.fillText('Paused', 632, 228);
    c.font = '700 19px "Trebuchet MS", Verdana, sans-serif';
    c.fillStyle = '#cdbfa8';
    c.fillText('Press P or the Pause button to keep hunting', 632, 268);
    c.textAlign = 'left';
  }
}

export { SCENE_W, SCENE_H };
