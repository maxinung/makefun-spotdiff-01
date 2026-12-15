// Shared canvas drawing helpers: every shape in the game is drawn from
// these small original primitives, so both panels share one art style.

export const SCENE_W = 600;
export const SCENE_H = 450;

export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function sky(c, top, mid, bottom) {
  const g = c.createLinearGradient(0, 0, 0, SCENE_H);
  g.addColorStop(0, top);
  g.addColorStop(0.55, mid);
  g.addColorStop(1, bottom);
  c.fillStyle = g;
  c.fillRect(0, 0, SCENE_W, SCENE_H);
}

export function circle(c, x, y, r, fill) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = fill;
  c.fill();
}

export function ellipse(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  c.fillStyle = fill;
  c.fill();
}

export function rect(c, x, y, w, h, fill) {
  c.fillStyle = fill;
  c.fillRect(x, y, w, h);
}

export function roundRect(c, x, y, w, h, r, fill) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fillStyle = fill;
  c.fill();
}

export function poly(c, points, fill) {
  c.beginPath();
  c.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
  c.closePath();
  c.fillStyle = fill;
  c.fill();
}

export function line(c, x1, y1, x2, y2, stroke, width = 3) {
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.lineCap = 'round';
  c.stroke();
}

export function sunDisc(c, x, y, r, core, halo) {
  const g = c.createRadialGradient(x, y, r * 0.4, x, y, r * 2.6);
  g.addColorStop(0, halo);
  g.addColorStop(1, 'rgba(255,220,150,0)');
  c.fillStyle = g;
  c.fillRect(x - r * 2.6, y - r * 2.6, r * 5.2, r * 5.2);
  circle(c, x, y, r, core);
  circle(c, x - r * 0.3, y - r * 0.3, r * 0.55, 'rgba(255,255,255,0.35)');
}

export function crescent(c, x, y, r, fill, bite) {
  circle(c, x, y, r, fill);
  circle(c, x + r * 0.55, y - r * 0.28, r * 0.82, bite);
}

export function cloud(c, x, y, s, fill) {
  ellipse(c, x, y, 34 * s, 15 * s, fill);
  ellipse(c, x - 24 * s, y + 5 * s, 24 * s, 11 * s, fill);
  ellipse(c, x + 26 * s, y + 5 * s, 26 * s, 12 * s, fill);
  ellipse(c, x + 2 * s, y - 9 * s, 24 * s, 14 * s, fill);
}

export function bird(c, x, y, s, stroke) {
  c.beginPath();
  c.arc(x - 9 * s, y, 9 * s, Math.PI * 1.08, Math.PI * 1.92);
  c.arc(x + 9 * s, y, 9 * s, Math.PI * 1.08, Math.PI * 1.92);
  c.strokeStyle = stroke;
  c.lineWidth = 2.6 * s;
  c.lineCap = 'round';
  c.stroke();
}

export function starField(c, seed, count, maxY, color) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * SCENE_W;
    const y = rnd() * maxY;
    const r = 0.9 + rnd() * 1.7;
    circle(c, x, y, r, color);
    if (rnd() > 0.86) {
      line(c, x - r * 3, y, x + r * 3, y, color, 1);
      line(c, x, y - r * 3, x, y + r * 3, color, 1);
    }
  }
}

export function pine(c, x, y, s, dark, light, trunk = '#6b4632') {
  rect(c, x - 4 * s, y - 16 * s, 8 * s, 18 * s, trunk);
  const tiers = [[46, 0], [37, 30], [27, 58]];
  for (const [w, lift] of tiers) {
    poly(c, [[x - w * s, y - 12 * s - lift * s], [x + w * s, y - 12 * s - lift * s], [x, y - 52 * s - lift * s]], dark);
    poly(c, [[x, y - 52 * s - lift * s], [x + w * s, y - 12 * s - lift * s], [x, y - 12 * s - lift * s]], light);
  }
}

export function roundTree(c, x, y, s, leaf, leafLight) {
  rect(c, x - 5 * s, y - 42 * s, 10 * s, 44 * s, '#6b4632');
  line(c, x, y - 34 * s, x - 24 * s, y - 58 * s, '#6b4632', 6 * s);
  line(c, x, y - 38 * s, x + 26 * s, y - 64 * s, '#6b4632', 6 * s);
  circle(c, x, y - 82 * s, 40 * s, leaf);
  circle(c, x - 34 * s, y - 60 * s, 28 * s, leaf);
  circle(c, x + 34 * s, y - 62 * s, 29 * s, leaf);
  circle(c, x - 14 * s, y - 96 * s, 24 * s, leafLight);
  circle(c, x + 20 * s, y - 78 * s, 20 * s, leafLight);
}

export function cottage(c, x, y, w, h, wall, roof, litWindow) {
  rect(c, x, y - h, w, h, wall);
  poly(c, [[x - 10, y - h], [x + w + 10, y - h], [x + w / 2, y - h - h * 0.52]], roof);
  rect(c, x + w / 2 - 11, y - 44, 22, 44, '#5d3a26');
  circle(c, x + w / 2 + 6, y - 22, 2.6, '#ffc857');
  const win = litWindow ? '#ffd97a' : '#33415e';
  for (const wx of [x + 14, x + w - 34]) {
    roundRect(c, wx, y - h + 22, 20, 24, 3, win);
    line(c, wx + 10, y - h + 22, wx + 10, y - h + 46, 'rgba(60,35,20,0.55)', 2);
    line(c, wx, y - h + 34, wx + 20, y - h + 34, 'rgba(60,35,20,0.55)', 2);
  }
}

export function lampPost(c, x, y, s, glow) {
  line(c, x, y, x, y - 74 * s, '#2c2c3e', 5 * s);
  line(c, x - 13 * s, y, x + 13 * s, y, '#2c2c3e', 5 * s);
  const g = c.createRadialGradient(x, y - 84 * s, 2, x, y - 84 * s, 34 * s);
  g.addColorStop(0, glow);
  g.addColorStop(1, 'rgba(255,200,90,0)');
  c.fillStyle = g;
  c.fillRect(x - 36 * s, y - 120 * s, 72 * s, 72 * s);
  roundRect(c, x - 9 * s, y - 96 * s, 18 * s, 24 * s, 5 * s, '#ffd97a');
  poly(c, [[x - 13 * s, y - 96 * s], [x + 13 * s, y - 96 * s], [x, y - 108 * s]], '#2c2c3e');
}

export function paperLantern(c, x, y, r, body, rib) {
  const g = c.createRadialGradient(x, y, r * 0.2, x, y, r * 2.1);
  g.addColorStop(0, 'rgba(255,190,90,0.5)');
  g.addColorStop(1, 'rgba(255,190,90,0)');
  c.fillStyle = g;
  c.fillRect(x - r * 2.1, y - r * 2.1, r * 4.2, r * 4.2);
  ellipse(c, x, y, r, r * 0.86, body);
  c.strokeStyle = rib;
  c.lineWidth = 1.6;
  for (const f of [-0.62, -0.3, 0, 0.3, 0.62]) {
    c.beginPath();
    c.ellipse(x, y, Math.abs(r * Math.cos(f * 1.2)) + 1, r * 0.86, 0, 0, Math.PI * 2);
    c.globalAlpha = 0.35;
    c.stroke();
    c.globalAlpha = 1;
  }
  rect(c, x - r * 0.34, y - r * 0.98, r * 0.68, 5, '#7a2d1d');
  rect(c, x - r * 0.34, y + r * 0.86, r * 0.68, 5, '#7a2d1d');
  line(c, x, y + r * 0.92, x, y + r * 1.5, '#e8b34b', 2.4);
  circle(c, x, y + r * 1.56, 3.4, '#e8b34b');
}

export function flowerPatch(c, seed, count, yMin, yMax, colors) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = 14 + rnd() * (SCENE_W - 28);
    const y = yMin + rnd() * (yMax - yMin);
    const col = colors[Math.floor(rnd() * colors.length)];
    line(c, x, y + 7, x, y, '#2e7d4f', 2);
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(c, x + Math.cos(a) * 4, y - 2 + Math.sin(a) * 4, 3.4, col);
    }
    circle(c, x, y - 2, 2.6, '#fff3c4');
  }
}

export function grassTufts(c, seed, count, yMin, yMax, color) {
  const rnd = seeded(seed);
  c.strokeStyle = color;
  c.lineWidth = 2;
  c.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const x = rnd() * SCENE_W;
    const y = yMin + rnd() * (yMax - yMin);
    for (const dx of [-4, 0, 4]) {
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x + dx * 0.5, y - 7, x + dx, y - 11 - rnd() * 5);
      c.stroke();
    }
  }
}

export function hillBand(c, baseY, amp, color, seed) {
  const rnd = seeded(seed);
  c.beginPath();
  c.moveTo(0, SCENE_H);
  c.lineTo(0, baseY);
  let x = 0;
  while (x < SCENE_W) {
    const nx = x + 90 + rnd() * 90;
    c.quadraticCurveTo(x + (nx - x) / 2, baseY - amp - rnd() * amp, nx, baseY - rnd() * amp * 0.5);
    x = nx;
  }
  c.lineTo(SCENE_W, SCENE_H);
  c.closePath();
  c.fillStyle = color;
  c.fill();
}

export function stringLights(c, x1, y1, x2, y2, sag, bulbs, palette, oddIndex = -1, oddColor = '#ffffff') {
  c.beginPath();
  c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  c.strokeStyle = 'rgba(30,20,40,0.75)';
  c.lineWidth = 2;
  c.stroke();
  const pts = [];
  for (let i = 0; i < bulbs; i++) {
    const t = (i + 0.5) / bulbs;
    const mx = (x1 + x2) / 2;
    const my = Math.max(y1, y2) + sag;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
    const col = i === oddIndex ? oddColor : palette[i % palette.length];
    line(c, x, y, x, y + 7, 'rgba(30,20,40,0.8)', 2);
    const g = c.createRadialGradient(x, y + 13, 1, x, y + 13, 15);
    g.addColorStop(0, col);
    g.addColorStop(1, 'rgba(255,210,120,0)');
    c.fillStyle = g;
    c.fillRect(x - 15, y - 2, 30, 30);
    circle(c, x, y + 13, 5.2, col);
    circle(c, x - 1.6, y + 11, 1.8, 'rgba(255,255,255,0.85)');
    pts.push({ x, y: y + 13 });
  }
  return pts;
}
