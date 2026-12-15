// The six picture painters. Each one draws the same scene twice; the
// `alt` set names which differences this panel carries, so the right-hand
// picture is the left-hand one with those few details quietly changed.
import {
  SCENE_W, SCENE_H, seeded, sky, circle, ellipse, rect, roundRect, poly,
  line, sunDisc, crescent, cloud, bird, starField, pine, roundTree,
  cottage, lampPost, paperLantern, flowerPatch, grassTufts, hillBand,
  stringLights,
} from './props.js';

function paintHarbor(c, alt) {
  sky(c, '#7ec8e3', '#f7c98b', '#ffd9a0');
  sunDisc(c, 472, 92, 34, '#fff3c4', 'rgba(255,190,90,0.55)');
  cloud(c, 130, 62, 1, 'rgba(255,246,230,0.92)');
  cloud(c, 330, 44, 0.75, 'rgba(255,240,220,0.85)');
  cloud(c, 540, 150, 0.65, 'rgba(255,238,214,0.8)');
  bird(c, 212, 96, 1, '#3d4a63');
  bird(c, 262, 118, 0.8, '#3d4a63');
  bird(c, 96, 128, 0.85, '#3d4a63');
  if (alt.has('bird')) bird(c, 150, 74, 0.95, '#3d4a63');
  hillBand(c, 268, 34, '#8a7bb8', 41);
  hillBand(c, 296, 22, '#5f7fa6', 42);

  // sea
  const sea = c.createLinearGradient(0, 302, 0, SCENE_H);
  sea.addColorStop(0, '#3e9db8');
  sea.addColorStop(1, '#1d6f8e');
  c.fillStyle = sea;
  c.fillRect(0, 302, SCENE_W, SCENE_H - 302);
  const rnd = seeded(7);
  c.strokeStyle = 'rgba(255,255,255,0.5)';
  c.lineWidth = 2.4;
  c.lineCap = 'round';
  for (let i = 0; i < 42; i++) {
    const x = rnd() * 560 + 12;
    const y = 316 + rnd() * 122;
    const w = 12 + rnd() * 26;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + w / 2, y - 4, x + w, y);
    c.stroke();
  }
  ellipse(c, 472, 330, 46, 7, 'rgba(255,214,140,0.55)');
  ellipse(c, 472, 356, 34, 6, 'rgba(255,214,140,0.4)');
  ellipse(c, 472, 384, 24, 5, 'rgba(255,214,140,0.3)');

  // rocky point with the lighthouse
  poly(c, [[0, 450], [0, 330], [52, 308], [118, 318], [150, 356], [138, 450]], '#6e5a7e');
  poly(c, [[0, 450], [0, 372], [70, 352], [138, 380], [138, 450]], '#59466b');
  const band = alt.has('band') ? '#2ec4b6' : '#e4572e';
  poly(c, [[58, 316], [102, 316], [96, 252], [64, 252]], '#fdf6ec');
  poly(c, [[64, 252], [96, 252], [93, 214], [67, 214]], band);
  poly(c, [[67, 214], [93, 214], [90, 178], [70, 178]], '#fdf6ec');
  rect(c, 64, 160, 32, 18, '#33415e');
  roundRect(c, 72, 163, 16, 13, 3, '#ffd97a');
  poly(c, [[58, 160], [102, 160], [80, 138]], '#33415e');
  roundRect(c, 73, 282, 14, 34, 6, '#5d3a26');
  circle(c, 80, 196, 5, '#33415e');

  // shore cottages
  poly(c, [[452, 450], [470, 330], [600, 318], [600, 450]], '#7a9a5b');
  cottage(c, 486, 322, 92, 64, '#fdf0d5', '#c75146', !alt.has('window'));
  cottage(c, 540, 356, 56, 44, '#f6d8b8', '#8a5a44', true);
  roundTree(c, 462, 336, 0.72, '#4e8d4e', '#6db56d');

  // the little fishing boat
  ellipse(c, 398, 386, 88, 10, 'rgba(10,60,80,0.35)');
  line(c, 415, 356, 415, 190, '#5d3a26', 5);
  poly(c, [[421, 202], [421, 330], [482, 330]], '#fdf6ec');
  poly(c, [[409, 218], [409, 330], [352, 330]], '#f6e3c2');
  line(c, 421, 202, 482, 330, 'rgba(93,58,38,0.5)', 2);
  line(c, 409, 218, 352, 330, 'rgba(93,58,38,0.5)', 2);
  poly(c, [[415, 190], [415, 210], [448, 200]], alt.has('flag') ? '#2ec4b6' : '#e4572e');
  poly(c, [[322, 344], [492, 344], [466, 384], [348, 384]], '#b84a2b');
  poly(c, [[322, 344], [492, 344], [484, 358], [330, 358]], '#e07b39');
  circle(c, 382, 368, 7, '#ffd97a');
  circle(c, 420, 368, 7, '#ffd97a');
  roundRect(c, 430, 318, 30, 26, 4, '#8a5a44');
  circle(c, 445, 312, 9, '#f2c49b');
  poly(c, [[434, 306], [456, 306], [445, 294]], '#ffc857');

  // striped buoy bobbing on the left
  ellipse(c, 196, 416, 30, 6, 'rgba(10,60,80,0.35)');
  poly(c, [[178, 414], [214, 414], [204, 378], [188, 378]], alt.has('buoy') ? '#7b5ea7' : '#e4572e');
  poly(c, [[183, 398], [209, 398], [206, 388], [186, 388]], '#fdf6ec');
  circle(c, 196, 370, 7, '#ffd97a');
  line(c, 196, 378, 196, 370, '#5d3a26', 3);

  // dock planks in the near corner
  for (let i = 0; i < 5; i++) {
    rect(c, 470 + i * 27, 424 - i * 2, 24, 26, i % 2 ? '#8a5a44' : '#7a4c38');
  }
  lampPost(c, 566, 428, 0.8, 'rgba(255,205,100,0.65)');
}

function paintForest(c, alt) {
  sky(c, '#123a4d', '#1d5c63', '#2e7d6b');
  starField(c, 99, 90, 210, 'rgba(255,246,214,0.9)');
  if (alt.has('moon')) {
    sunDisc(c, 516, 68, 27, '#fdf3d0', 'rgba(240,230,180,0.4)');
    circle(c, 506, 60, 5, 'rgba(200,190,150,0.6)');
    circle(c, 526, 78, 4, 'rgba(200,190,150,0.6)');
  } else {
    crescent(c, 516, 68, 27, '#fdf3d0', '#17465a');
  }
  cloud(c, 120, 58, 0.9, 'rgba(20,60,80,0.55)');
  cloud(c, 330, 40, 0.7, 'rgba(20,60,80,0.45)');
  hillBand(c, 300, 40, '#17503f', 51);
  for (const [x, s] of [[36, 1.25], [96, 0.95], [520, 1.15], [574, 1.35], [452, 0.8]]) {
    pine(c, x, 330, s, '#0f3d2e', '#17503f');
  }
  hillBand(c, 372, 16, '#1e6b4a', 52);
  rect(c, 0, 404, SCENE_W, 46, '#185c3e');
  grassTufts(c, 61, 46, 388, 446, '#2e9e66');
  flowerPatch(c, 62, 12, 404, 442, ['#ffd97a', '#ff9fb2', '#ffffff']);

  // big round tree with the owl's branch
  roundTree(c, 478, 368, 1.15, '#1e6b4a', '#2e9e66');
  line(c, 452, 268, 404, 240, '#6b4632', 8);
  if (!alt.has('owl')) {
    ellipse(c, 428, 218, 17, 21, '#8a5a44');
    ellipse(c, 428, 228, 11, 13, '#e8cfa8');
    circle(c, 421, 208, 7.5, '#fdf6ec');
    circle(c, 435, 208, 7.5, '#fdf6ec');
    circle(c, 421, 209, 3.6, '#26221f');
    circle(c, 435, 209, 3.6, '#26221f');
    poly(c, [[424, 216], [432, 216], [428, 222]], '#e8a13a');
    poly(c, [[414, 200], [420, 190], [424, 202]], '#8a5a44');
    poly(c, [[442, 200], [436, 190], [432, 202]], '#8a5a44');
    line(c, 420, 239, 420, 244, '#e8a13a', 3);
    line(c, 436, 239, 436, 244, '#e8a13a', 3);
  }

  // tent with its coloured stripe
  ellipse(c, 222, 380, 104, 12, 'rgba(0,0,0,0.25)');
  poly(c, [[128, 378], [222, 252], [316, 378]], '#e07b39');
  poly(c, [[222, 252], [316, 378], [222, 378]], '#c9642e');
  poly(c, [[196, 378], [222, 306], [248, 378]], '#5d3a26');
  poly(c, [[207, 378], [222, 330], [237, 378]], '#ffd97a');
  poly(c, [[152, 346], [292, 346], [306, 364], [138, 364]], alt.has('tent') ? '#2ec4b6' : '#7b5ea7');
  line(c, 222, 252, 222, 232, '#5d3a26', 4);
  poly(c, [[222, 232], [222, 248], [246, 240]], '#ffc857');
  line(c, 128, 378, 104, 396, '#d9c9a8', 2.4);
  line(c, 316, 378, 342, 396, '#d9c9a8', 2.4);
  roundRect(c, 318, 356, 30, 36, 9, '#4361a8');
  roundRect(c, 324, 368, 18, 16, 5, '#ffc857');

  // campfire
  ellipse(c, 392, 420, 52, 10, 'rgba(0,0,0,0.3)');
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI;
    ellipse(c, 392 + Math.cos(a) * 40, 414 - Math.sin(a) * 7, 10, 7, '#8d8d9e');
  }
  line(c, 364, 416, 420, 402, '#6b4632', 9);
  line(c, 420, 416, 364, 402, '#7a4c38', 9);
  const flame = alt.has('flame') ? ['#2ec4b6', '#7be0d4', '#d8fff8'] : ['#e4572e', '#f59e42', '#ffd97a'];
  poly(c, [[368, 408], [392, 348], [416, 408]], flame[0]);
  poly(c, [[378, 408], [392, 366], [406, 408]], flame[1]);
  poly(c, [[385, 408], [392, 384], [399, 408]], flame[2]);
  const glow = c.createRadialGradient(392, 392, 4, 392, 392, 74);
  glow.addColorStop(0, alt.has('flame') ? 'rgba(80,220,200,0.4)' : 'rgba(255,170,70,0.42)');
  glow.addColorStop(1, 'rgba(255,170,70,0)');
  c.fillStyle = glow;
  c.fillRect(312, 312, 160, 160);
  const sparks = seeded(63);
  for (let i = 0; i < 12; i++) {
    circle(c, 362 + sparks() * 62, 330 + sparks() * 58, 1.8, '#ffd97a');
  }
  roundRect(c, 300, 402, 54, 15, 7, '#7a4c38');
  roundRect(c, 440, 402, 54, 15, 7, '#7a4c38');

  // mushrooms in the near grass
  const shroom = (x, y, s, cap) => {
    rect(c, x - 4 * s, y - 13 * s, 8 * s, 14 * s, '#f2e4c8');
    c.beginPath();
    c.arc(x, y - 12 * s, 15 * s, Math.PI, 0);
    c.closePath();
    c.fillStyle = cap;
    c.fill();
    circle(c, x - 6 * s, y - 19 * s, 2.6 * s, '#fdf6ec');
    circle(c, x + 5 * s, y - 23 * s, 2.2 * s, '#fdf6ec');
  };
  shroom(64, 428, 1, '#e4572e');
  shroom(112, 438, 0.8, '#e4572e');
  if (!alt.has('shroom')) shroom(88, 414, 0.9, '#e4572e');

  // trail signpost
  rect(c, 534, 322, 8, 76, '#6b4632');
  if (alt.has('sign')) {
    poly(c, [[500, 330], [566, 330], [580, 342], [566, 354], [500, 354]], '#a9744f');
  } else {
    poly(c, [[496, 330], [562, 330], [562, 354], [496, 354], [482, 342]], '#a9744f');
  }
  circle(c, 538, 342, 3.4, '#5d3a26');
  poly(c, [[512, 362], [556, 362], [556, 380], [512, 380]], '#8a5a44');
  const flies = seeded(64);
  for (let i = 0; i < 16; i++) {
    circle(c, flies() * 580 + 10, 250 + flies() * 150, 2.2, 'rgba(255,240,160,0.9)');
  }
}

function stall(c, x, w, awningA, awningB, counter) {
  rect(c, x + 6, 252, 9, 158, '#5d3a26');
  rect(c, x + w - 15, 252, 9, 158, '#5d3a26');
  rect(c, x, 336, w, 74, counter);
  rect(c, x - 4, 328, w + 8, 14, '#7a4c38');
  const stripes = 7;
  for (let i = 0; i < stripes; i++) {
    const sx = x - 12 + (i * (w + 24)) / stripes;
    poly(c, [[sx, 252], [sx + (w + 24) / stripes, 252], [sx + (w + 24) / stripes - 8, 206], [sx + 8, 206]],
      i % 2 ? awningB : awningA);
    c.beginPath();
    c.arc(sx + (w + 24) / stripes / 2, 252, (w + 24) / stripes / 2, 0, Math.PI);
    c.fillStyle = i % 2 ? awningB : awningA;
    c.fill();
  }
}

function paintMarket(c, alt) {
  sky(c, '#191238', '#2c1e5c', '#45307a');
  starField(c, 123, 110, 240, 'rgba(255,244,214,0.9)');
  crescent(c, 66, 56, 22, '#fdf3d0', '#20164a');
  hillBand(c, 330, 26, '#241847', 71);
  rect(c, 0, 398, SCENE_W, 52, '#33245e');
  const cobble = seeded(72);
  c.strokeStyle = 'rgba(255,255,255,0.13)';
  c.lineWidth = 2;
  for (let i = 0; i < 34; i++) {
    c.beginPath();
    c.ellipse(cobble() * 600, 406 + cobble() * 40, 17 + cobble() * 14, 6, 0, 0, Math.PI * 2);
    c.stroke();
  }

  stringLights(c, 36, 58, 564, 58, 52, 11,
    ['#ffc857', '#ff9fb2', '#ffd97a', '#ffb26b'],
    alt.has('bulb') ? 7 : -1, '#4de3ff');
  stringLights(c, 10, 150, 300, 128, 40, 8, ['#ffb26b', '#ffc857', '#ff9fb2']);
  stringLights(c, 320, 128, 596, 156, 40, 8, ['#ffc857', '#ffb26b', '#ffd97a']);

  paperLantern(c, 150, 122, 27, alt.has('lantern') ? '#ffc857' : '#e4572e', '#8a2d1d');
  line(c, 150, 66, 150, 96, 'rgba(20,12,40,0.8)', 2.4);
  paperLantern(c, 300, 108, 21, '#ff9fb2', '#a44a63');
  line(c, 300, 58, 300, 88, 'rgba(20,12,40,0.8)', 2.4);
  paperLantern(c, 470, 118, 24, '#7b5ea7', '#4a3570');
  line(c, 470, 64, 470, 92, 'rgba(20,12,40,0.8)', 2.4);

  // left stall: spice sacks and the painted sign
  stall(c, 34, 178, '#e4572e', '#fdf0d5', '#6b4632');
  roundRect(c, 66, 268, 96, 52, 7, '#fdf0d5');
  rect(c, 66, 268, 96, 9, '#e4572e');
  if (alt.has('sign')) {
    crescent(c, 114, 298, 15, '#7b5ea7', '#fdf0d5');
  } else {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? 8 : 17;
      const px = 114 + Math.cos(a) * r;
      const py = 298 + Math.sin(a) * r;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
    c.fillStyle = '#e8a13a';
    c.fill();
  }
  const sack = (x, col) => {
    poly(c, [[x, 336], [x + 8, 308], [x + 36, 308], [x + 44, 336]], '#a9744f');
    ellipse(c, x + 22, 308, 15, 6, col);
  };
  sack(48, '#e4572e');
  sack(98, '#e8a13a');
  sack(148, '#7fb069');

  // middle stall: steaming pot
  stall(c, 238, 142, '#2a9d8f', '#fdf0d5', '#5d3a26');
  ellipse(c, 309, 330, 40, 9, 'rgba(0,0,0,0.3)');
  poly(c, [[272, 330], [346, 330], [336, 292], [282, 292]], '#3d405b');
  ellipse(c, 309, 292, 27, 8, '#f2cc8f');
  ellipse(c, 300, 290, 8, 3.4, '#e07b39');
  ellipse(c, 320, 294, 7, 3, '#7fb069');
  c.strokeStyle = 'rgba(255,255,255,0.75)';
  c.lineWidth = 3.4;
  c.lineCap = 'round';
  const swirl = (x) => {
    c.beginPath();
    c.moveTo(x, 282);
    c.bezierCurveTo(x - 9, 268, x + 9, 258, x, 244);
    c.stroke();
  };
  swirl(292);
  swirl(309);
  if (!alt.has('steam')) swirl(326);
  roundRect(c, 246, 306, 22, 24, 4, '#e4572e');
  roundRect(c, 352, 306, 22, 24, 4, '#ffc857');

  // right stall: jars under the striped awning
  stall(c, 402, 168, alt.has('awning') ? '#2ec4b6' : '#e4572e', '#fdf0d5', '#6b4632');
  const jar = (x, h, col) => {
    roundRect(c, x, 336 - h, 30, h, 9, col);
    rect(c, x + 7, 336 - h - 7, 16, 8, '#5d3a26');
    ellipse(c, x + 10, 336 - h + 14, 4, 9, 'rgba(255,255,255,0.4)');
  };
  jar(420, 44, '#7b5ea7');
  jar(462, 56, alt.has('jar') ? '#2e9e66' : '#c7517a');
  jar(504, 40, '#e8a13a');
  jar(538, 50, '#4361a8');
  paperLantern(c, 486, 292, 15, '#ffc857', '#a8641e');

  // crate with the market cat
  roundRect(c, 282, 384, 62, 44, 5, '#8a5a44');
  line(c, 282, 399, 344, 399, '#6b4632', 3);
  line(c, 282, 414, 344, 414, '#6b4632', 3);
  if (!alt.has('cat')) {
    ellipse(c, 313, 372, 21, 14, '#3d405b');
    circle(c, 296, 356, 12, '#3d405b');
    poly(c, [[287, 350], [289, 338], [296, 347]], '#3d405b');
    poly(c, [[300, 347], [307, 338], [308, 351]], '#3d405b');
    circle(c, 292, 355, 2.4, '#ffd97a');
    circle(c, 301, 355, 2.4, '#ffd97a');
    c.beginPath();
    c.moveTo(332, 376);
    c.quadraticCurveTo(352, 366, 348, 344);
    c.strokeStyle = '#3d405b';
    c.lineWidth = 6;
    c.lineCap = 'round';
    c.stroke();
  }
  lampPost(c, 24, 436, 0.85, 'rgba(255,205,100,0.6)');
  lampPost(c, 580, 436, 0.85, 'rgba(255,205,100,0.6)');
}

function paintSnow(c, alt) {
  sky(c, '#2b3a67', '#5a6fa8', '#a8bde0');
  starField(c, 201, 70, 190, 'rgba(255,255,255,0.9)');
  sunDisc(c, 84, 66, 24, '#fdf6ec', 'rgba(220,230,255,0.45)');
  circle(c, 76, 58, 4.5, 'rgba(190,200,220,0.7)');
  circle(c, 94, 76, 3.6, 'rgba(190,200,220,0.7)');
  hillBand(c, 300, 38, '#dbe7f7', 81);
  hillBand(c, 356, 20, '#eef4fc', 82);
  rect(c, 0, 402, SCENE_W, 48, '#f7fbff');
  const drift = seeded(83);
  for (let i = 0; i < 16; i++) {
    ellipse(c, drift() * 600, 396 + drift() * 48, 34 + drift() * 40, 8, 'rgba(190,210,238,0.5)');
  }

  // cabin with chimney smoke and the wreath door
  rect(c, 356, 176, 26, 62, '#8d8d9e');
  rect(c, 350, 168, 38, 12, '#f7fbff');
  if (!alt.has('smoke')) {
    circle(c, 372, 148, 11, 'rgba(255,255,255,0.85)');
    circle(c, 386, 128, 14, 'rgba(255,255,255,0.7)');
    circle(c, 404, 104, 17, 'rgba(255,255,255,0.5)');
  }
  cottage(c, 300, 368, 168, 118, '#a9744f', '#7a4c38', true);
  poly(c, [[288, 252], [480, 252], [384, 190]], '#f7fbff');
  for (let i = 0; i < 5; i++) {
    const ix = 316 + i * 34;
    poly(c, [[ix, 254], [ix + 9, 254], [ix + 4.5, 254 + (alt.has('icicle') && i === 2 ? 10 : 22)]], '#cfe6fb');
  }
  // door wreath (drawn over the cottage door)
  c.beginPath();
  c.arc(384, 336, 13, 0, Math.PI * 2);
  c.strokeStyle = alt.has('wreath') ? '#c7517a' : '#2e7d4f';
  c.lineWidth = 7;
  c.stroke();
  circle(c, 384, 323, 4.4, '#e4572e');
  circle(c, 372, 342, 3.4, '#ffc857');
  circle(c, 396, 342, 3.4, '#ffc857');
  lampPost(c, 272, 392, 0.9, 'rgba(255,205,100,0.7)');

  // decorated pine
  pine(c, 128, 392, 1.7, '#17503f', '#1e6b4a');
  poly(c, [[104, 300], [152, 300], [128, 272]], 'rgba(247,251,255,0.85)');
  poly(c, [[112, 250], [144, 250], [128, 228]], 'rgba(247,251,255,0.85)');
  const baubles = [[104, 330, '#e4572e'], [150, 322, '#ffc857'], [122, 296, '#4de3ff'],
    [142, 276, alt.has('bauble') ? '#2e9e66' : '#ff9fb2'], [110, 268, '#ffc857'], [130, 352, '#7b5ea7']];
  for (const [bx, by, col] of baubles) {
    circle(c, bx, by, 6.4, col);
    circle(c, bx - 2, by - 2, 2, 'rgba(255,255,255,0.85)');
  }
  if (!alt.has('star')) {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? 7 : 16;
      const px = 128 + Math.cos(a) * r;
      const py = 196 + Math.sin(a) * r;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
    c.fillStyle = '#ffc857';
    c.fill();
  }
  pine(c, 36, 384, 1.05, '#17503f', '#1e6b4a');
  pine(c, 228, 378, 0.9, '#17503f', '#1e6b4a');
  pine(c, 548, 386, 1.2, '#17503f', '#1e6b4a');
  poly(c, [[520, 330], [576, 330], [548, 300]], 'rgba(247,251,255,0.8)');

  // snowman with his scarf
  ellipse(c, 500, 428, 44, 9, 'rgba(160,190,225,0.6)');
  circle(c, 500, 398, 30, '#ffffff');
  circle(c, 500, 352, 21, '#ffffff');
  if (!alt.has('hat')) {
    rect(c, 482, 306, 36, 30, '#33415e');
    rect(c, 472, 332, 56, 8, '#33415e');
    rect(c, 482, 326, 36, 7, '#e4572e');
  }
  circle(c, 493, 348, 2.8, '#26221f');
  circle(c, 507, 348, 2.8, '#26221f');
  poly(c, [[500, 352], [500, 358], [522, 355]], '#e07b39');
  circle(c, 500, 390, 3.4, '#26221f');
  circle(c, 500, 404, 3.4, '#26221f');
  const scarf = alt.has('scarf') ? '#2ec4b6' : '#e4572e';
  roundRect(c, 478, 364, 44, 12, 6, scarf);
  poly(c, [[516, 372], [532, 372], [528, 404], [514, 398]], scarf);
  line(c, 476, 386, 438, 362, '#6b4632', 5);
  line(c, 452, 372, 444, 354, '#6b4632', 4);
  line(c, 524, 386, 556, 366, '#6b4632', 5);

  // wooden sled, sometimes left by the cabin
  if (!alt.has('sled')) {
    c.beginPath();
    c.moveTo(176, 432);
    c.lineTo(252, 432);
    c.quadraticCurveTo(272, 432, 270, 414);
    c.strokeStyle = '#8a5a44';
    c.lineWidth = 5;
    c.stroke();
    for (let i = 0; i < 4; i++) rect(c, 186 + i * 18, 412, 14, 7, '#c75146');
    line(c, 196, 419, 196, 432, '#6b4632', 4);
    line(c, 240, 419, 240, 432, '#6b4632', 4);
  }
  const flakes = seeded(84);
  for (let i = 0; i < 90; i++) {
    circle(c, flakes() * 600, flakes() * 440, 1.4 + flakes() * 2.2, 'rgba(255,255,255,0.9)');
  }
}

function palm(c, x, y, s, lean, coconuts) {
  c.beginPath();
  c.moveTo(x, y);
  c.quadraticCurveTo(x + lean * 30 * s, y - 70 * s, x + lean * 52 * s, y - 128 * s);
  c.strokeStyle = '#8a5a44';
  c.lineWidth = 11 * s;
  c.lineCap = 'round';
  c.stroke();
  const tx = x + lean * 52 * s;
  const ty = y - 128 * s;
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.08 + i * 0.14);
    c.beginPath();
    c.moveTo(tx, ty);
    c.quadraticCurveTo(tx + Math.cos(a) * 58 * s, ty - Math.sin(a) * 44 * s - 12 * s,
      tx + Math.cos(a) * 88 * s, ty - Math.sin(a) * 30 * s + 26 * s);
    c.strokeStyle = i % 2 ? '#2e9e66' : '#1e7d4f';
    c.lineWidth = 6.5 * s;
    c.stroke();
  }
  for (let i = 0; i < coconuts; i++) {
    circle(c, tx - 12 * s + i * 13 * s, ty + 12 * s, 7.5 * s, '#6b4632');
  }
  return { tx, ty };
}

function paintOasis(c, alt) {
  sky(c, '#f7b267', '#f4845f', '#f27059');
  sunDisc(c, 300, 128, 42, '#ffe8b0', 'rgba(255,170,90,0.6)');
  cloud(c, 110, 64, 0.9, 'rgba(255,220,190,0.85)');
  cloud(c, 496, 52, 0.75, 'rgba(255,214,180,0.8)');
  bird(c, 150, 120, 0.9, '#6b3a4a');
  bird(c, 206, 142, 0.75, '#6b3a4a');
  if (alt.has('bird')) bird(c, 442, 104, 0.85, '#6b3a4a');
  poly(c, [[0, 300], [150, 238], [330, 300], [470, 246], [600, 300], [600, 450], [0, 450]], '#e8a15c');
  poly(c, [[0, 352], [190, 300], [400, 352], [600, 312], [600, 450], [0, 450]], '#f2bc7e');
  // dune crest flag
  line(c, 468, 252, 468, 222, '#6b4632', 3.4);
  poly(c, [[468, 222], [468, 238], [492, 230]], alt.has('flag') ? '#4361a8' : '#e4572e');

  // oasis pool
  ellipse(c, 300, 398, 178, 40, '#2a9d8f');
  ellipse(c, 300, 392, 160, 33, '#3ec6b8');
  ellipse(c, 300, 388, 54, 10, 'rgba(255,232,176,0.75)');
  ellipse(c, 300, 404, 36, 7, 'rgba(255,232,176,0.5)');
  if (!alt.has('ripple')) {
    c.strokeStyle = 'rgba(255,255,255,0.8)';
    c.lineWidth = 2.6;
    for (const [rx, ry, rr] of [[196, 398, 20], [196, 398, 32], [196, 398, 44]]) {
      c.beginPath();
      c.ellipse(rx, ry, rr, rr * 0.32, 0, 0, Math.PI * 2);
      c.stroke();
    }
  }
  grassTufts(c, 91, 30, 356, 384, '#2e9e66');
  flowerPatch(c, 92, 9, 362, 388, ['#ff9fb2', '#ffd97a']);
  for (const [fx, fy] of [[262, 366], [284, 374], [306, 364]]) {
    line(c, fx, fy + 12, fx, fy, '#1e7d4f', 3);
    for (let p = 0; p < 6; p++) {
      const a = (p / 6) * Math.PI * 2;
      circle(c, fx + Math.cos(a) * 7, fy - 3 + Math.sin(a) * 7, 5.6,
        alt.has('flower') ? '#4de3ff' : '#ff6b9d');
    }
    circle(c, fx, fy - 3, 4, '#fff3c4');
  }

  palm(c, 96, 384, 1.15, 1, alt.has('coconut') ? 2 : 4);
  palm(c, 512, 378, 1.0, -1, 3);
  palm(c, 556, 396, 0.72, -1, 2);

  // striped tent
  poly(c, [[392, 368], [452, 282], [512, 368]], '#fdf0d5');
  poly(c, [[452, 282], [512, 368], [452, 368]], '#f2ddba');
  poly(c, [[414, 368], [452, 282], [470, 368]], alt.has('tent') ? '#7b5ea7' : '#c75146');
  poly(c, [[436, 368], [452, 322], [468, 368]], '#5d3a26');
  line(c, 452, 282, 452, 264, '#6b4632', 3.4);
  circle(c, 452, 260, 5, '#ffc857');

  // resting camel with its saddle blanket
  ellipse(c, 168, 372, 66, 9, 'rgba(150,90,40,0.4)');
  ellipse(c, 168, 338, 52, 26, '#d9a05b');
  circle(c, 150, 316, 19, '#d9a05b');
  circle(c, 190, 316, 19, '#d9a05b');
  c.beginPath();
  c.moveTo(212, 330);
  c.quadraticCurveTo(238, 316, 240, 288);
  c.strokeStyle = '#d9a05b';
  c.lineWidth = 17;
  c.lineCap = 'round';
  c.stroke();
  ellipse(c, 248, 282, 16, 11, '#d9a05b', -0.4);
  circle(c, 252, 278, 2.6, '#26221f');
  poly(c, [[236, 272], [244, 260], [248, 274]], '#c98d4b');
  roundRect(c, 146, 312, 48, 30, 7, alt.has('saddle') ? '#2a9d8f' : '#c75146');
  rect(c, 146, 324, 48, 6, '#ffc857');
  line(c, 132, 356, 124, 376, '#c98d4b', 10);
  line(c, 204, 356, 212, 376, '#c98d4b', 10);
  c.beginPath();
  c.moveTo(118, 332);
  c.quadraticCurveTo(102, 348, 106, 366);
  c.strokeStyle = '#c98d4b';
  c.lineWidth = 6;
  c.stroke();

  // clay jars by the water
  const jar = (x, h, col) => {
    ellipse(c, x, 404 - h / 2, 15, h / 2, col);
    rect(c, x - 6, 398 - h, 12, 9, col);
    ellipse(c, x, 398 - h, 8, 3.4, '#5d3a26');
  };
  jar(452, 42, '#b84a2b');
  jar(486, 32, '#e07b39');
  if (!alt.has('jar')) jar(418, 36, '#a9744f');
  lampPost(c, 36, 430, 0.8, 'rgba(255,205,100,0.55)');
}

function paintFestival(c, alt) {
  sky(c, '#140f38', '#2a1a5e', '#4a2470');
  starField(c, 301, 130, 260, 'rgba(255,244,214,0.95)');
  sunDisc(c, 528, 58, 23, '#fdf3d0', 'rgba(240,230,180,0.4)');
  hillBand(c, 344, 30, '#1e1448', 111);
  rect(c, 0, 396, SCENE_W, 54, '#2c1a56');
  ellipse(c, 300, 428, 250, 20, 'rgba(255,200,120,0.14)');

  // pagoda silhouette
  const tier = (cx, y, w, col) => {
    poly(c, [[cx - w / 2 - 16, y], [cx + w / 2 + 16, y], [cx + w / 2 - 8, y - 22], [cx - w / 2 + 8, y - 22]], col);
    rect(c, cx - w / 2 + 12, y, w - 24, 34, '#3a2a6e');
  };
  rect(c, 262, 330, 76, 72, '#3a2a6e');
  tier(300, 330, 120, '#3d2a72');
  tier(300, 288, 96, '#46307e');
  tier(300, 248, 72, '#4f368c');
  line(c, 300, 226, 300, 196, '#ffc857', 4);
  circle(c, 300, 192, 6, '#ffc857');
  for (const [wx, wy] of [[282, 356], [312, 356], [288, 306], [306, 306], [296, 266]]) {
    roundRect(c, wx, wy, 13, 17, 3, '#ffd97a');
  }
  if (!alt.has('window')) roundRect(c, 282, 382, 13, 17, 3, '#ffd97a');

  // lantern strings sweeping in from both sides
  stringLights(c, 6, 96, 300, 210, 58, 9, ['#ffc857', '#ff9fb2', '#ffb26b', '#ffd97a'],
    alt.has('bulb') ? 3 : -1, '#4de3ff');
  stringLights(c, 594, 96, 300, 210, 58, 9, ['#ffb26b', '#ffc857', '#ffd97a', '#ff9fb2']);
  stringLights(c, 6, 210, 594, 210, 66, 13, ['#ffd97a', '#ffc857', '#ff9fb2']);

  paperLantern(c, 92, 150, 30, alt.has('lanternL') ? '#2ec4b6' : '#e4572e', '#8a2d1d');
  line(c, 92, 96, 92, 122, 'rgba(16,10,38,0.85)', 2.6);
  paperLantern(c, 508, 150, 30, '#ffc857', '#a8641e');
  line(c, 508, 96, 508, 122, 'rgba(16,10,38,0.85)', 2.6);
  paperLantern(c, 186, 96, 20, '#ff9fb2', '#a44a63');
  paperLantern(c, 414, 96, 20, alt.has('lanternR') ? '#e4572e' : '#7b5ea7', '#4a3570');

  // torii-style gate posts with banners
  rect(c, 52, 268, 13, 140, '#8a2d3d');
  rect(c, 142, 268, 13, 140, '#8a2d3d');
  rect(c, 34, 252, 140, 15, '#a63a4c');
  rect(c, 46, 288, 116, 11, '#a63a4c');
  roundRect(c, 86, 300, 34, 66, 5, alt.has('banner') ? '#2a9d8f' : '#ffc857');
  circle(c, 103, 324, 10, '#8a2d3d');
  circle(c, 103, 348, 6, '#8a2d3d');
  rect(c, 445, 268, 13, 140, '#8a2d3d');
  rect(c, 535, 268, 13, 140, '#8a2d3d');
  rect(c, 427, 252, 140, 15, '#a63a4c');
  rect(c, 439, 288, 116, 11, '#a63a4c');
  roundRect(c, 480, 300, 34, 66, 5, '#ff9fb2');
  circle(c, 497, 324, 10, '#8a2d3d');
  if (!alt.has('bannerDot')) circle(c, 497, 348, 6, '#8a2d3d');

  // festival drums
  const drum = (x, skin) => {
    ellipse(c, x, 420, 34, 9, 'rgba(0,0,0,0.35)');
    poly(c, [[x - 30, 386], [x + 30, 386], [x + 24, 420], [x - 24, 420]], '#b84a2b');
    ellipse(c, x, 386, 30, 10, skin);
    circle(c, x, 386, 7, '#8a2d1d');
    line(c, x - 26, 394, x + 26, 394, '#ffc857', 3);
  };
  drum(212, '#fdf0d5');
  drum(388, alt.has('drum') ? '#ffd97a' : '#fdf0d5');

  // paper fans on stands and floating sky lanterns
  const fan = (x, y, col) => {
    line(c, x, y + 34, x, y + 6, '#6b4632', 4);
    c.beginPath();
    c.arc(x, y + 8, 24, Math.PI, 0);
    c.closePath();
    c.fillStyle = col;
    c.fill();
    for (let i = 0; i <= 4; i++) {
      const a = Math.PI + (i * Math.PI) / 4;
      line(c, x, y + 8, x + Math.cos(a) * 24, y + 8 + Math.sin(a) * 24, 'rgba(90,40,30,0.5)', 2);
    }
  };
  fan(300, 398, alt.has('fan') ? '#4de3ff' : '#ff9fb2');
  const skyLantern = (x, y, s) => {
    ellipse(c, x, y, 13 * s, 16 * s, 'rgba(255,214,140,0.95)');
    ellipse(c, x, y + 3 * s, 7 * s, 9 * s, 'rgba(255,160,80,0.9)');
  };
  skyLantern(150, 210, 0.8);
  skyLantern(452, 196, 0.65);
  if (!alt.has('sky')) skyLantern(238, 150, 0.55);
  if (alt.has('firework')) {
    const fx = 392;
    const fy = 64;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      line(c, fx + Math.cos(a) * 10, fy + Math.sin(a) * 10,
        fx + Math.cos(a) * 34, fy + Math.sin(a) * 34, i % 2 ? '#4de3ff' : '#ff9fb2', 3);
      circle(c, fx + Math.cos(a) * 38, fy + Math.sin(a) * 38, 3, '#ffd97a');
    }
  }
  flowerPatch(c, 112, 10, 416, 444, ['#ff9fb2', '#ffc857']);
}

export const PAINTERS = {
  harbor: paintHarbor,
  forest: paintForest,
  market: paintMarket,
  snow: paintSnow,
  oasis: paintOasis,
  festival: paintFestival,
};
