// Twin Lanterns: game state, scoring, timer and level flow. The board
// itself is painted by render.js; this file decides what a click means.
import { LEVELS } from './levels.js';
import { drawBoard } from './render.js';
import { attachInput } from './input.js';
import {
  playFind, playWrong, playHint, playTick, playWin, playLose, toggleMute, isMuted,
} from './audio.js';

const $ = (id) => document.getElementById(id);
const canvas = $('board');
const ctx = canvas.getContext('2d');

const state = {
  levelIndex: 0,
  level: LEVELS[0],
  altSet: new Set(),
  found: new Set(),
  foundAt: new Map(),
  mode: 'play', // play | paused | complete | over | champion
  timeLeft: LEVELS[0].seconds,
  score: 0,
  combo: 1,
  comboUntil: 0,
  hints: 3,
  hint: null,
  mistakes: 0,
  wrongMarks: [],
  particles: [],
  floaters: [],
  cursor: { x: 300, y: 225, visible: false },
  lastTickSecond: -1,
  frozen: false,
};

let toastTimer = 0;
function toast(text, ms = 2400) {
  const el = $('toast');
  el.textContent = text;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, ms);
}

function remaining() {
  return state.level.diffs.length - state.found.size;
}

function syncHud(pop = false) {
  $('level-label').textContent = `Level ${state.levelIndex + 1} of ${LEVELS.length}`;
  $('level-name').textContent = state.level.name;
  $('remain-count').textContent = String(remaining());
  $('remain-word').textContent = remaining() === 1 ? 'last one!' : 'left to find';
  if (pop) {
    const box = $('remain-box');
    box.classList.remove('pop');
    void box.offsetWidth;
    box.classList.add('pop');
  }
  $('score').textContent = String(state.score);
  $('combo').textContent = `×${state.combo}`;
  $('hints').textContent = String(state.hints);
  $('hint-btn').disabled = state.hints <= 0 || state.mode !== 'play';
  $('found-text').textContent = `${state.found.size} / ${state.level.diffs.length} found`;
  const dots = $('found-dots');
  dots.innerHTML = '';
  for (let i = 0; i < state.level.diffs.length; i++) {
    const dot = document.createElement('i');
    if (i < state.found.size) dot.className = 'on';
    dots.appendChild(dot);
  }
  const secs = Math.max(0, Math.ceil(state.timeLeft));
  $('clock').textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
  const frac = Math.max(0, state.timeLeft / state.level.seconds);
  const fill = $('timer-fill');
  fill.style.width = `${frac * 100}%`;
  const danger = state.timeLeft <= 15 && state.mode === 'play';
  fill.classList.toggle('danger', danger);
  $('clock').classList.toggle('danger', danger);
}

function startLevel(index, keepScore = true) {
  state.levelIndex = index;
  state.level = LEVELS[index];
  state.altSet = new Set(state.level.diffs.map((d) => d.id));
  state.found = new Set();
  state.foundAt = new Map();
  state.mode = 'play';
  state.timeLeft = state.level.seconds;
  state.combo = 1;
  state.comboUntil = 0;
  state.hint = null;
  state.mistakes = 0;
  state.wrongMarks = [];
  state.particles = [];
  state.floaters = [];
  state.lastTickSecond = -1;
  if (!keepScore) {
    state.score = 0;
    state.hints = 3;
  }
  $('overlay').hidden = true;
  syncHud();
  toast(`${state.level.name} — ${state.level.blurb}`, 3400);
}

function burst(x, y) {
  const colors = ['#ffc857', '#ffe9a8', '#2ec4b6', '#ff9fb2', '#ffffff'];
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 0.35 + Math.random() * 1.15;
    state.particles.push({
      x, y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 0.35,
      r: 2 + Math.random() * 3.4,
      color: colors[i % colors.length],
      at: performance.now(),
      life: 620 + Math.random() * 380,
    });
  }
}

function guess(x, y) {
  if (state.mode !== 'play') return;
  const now = performance.now();
  let best = null;
  let bestDist = Infinity;
  for (const d of state.level.diffs) {
    if (state.found.has(d.id)) continue;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) {
      best = d;
      bestDist = dist;
    }
  }
  if (best) {
    state.found.add(best.id);
    state.foundAt.set(best.id, now);
    if (state.hint && state.hint.diff.id === best.id) state.hint = null;
    state.combo = now < state.comboUntil ? Math.min(5, state.combo + 1) : 1;
    state.comboUntil = now + 6000;
    const gained = 100 * state.combo + Math.round(state.timeLeft);
    state.score += gained;
    state.floaters.push({ x: best.x, y: best.y, text: `+${gained}`, at: now });
    burst(best.x, best.y);
    playFind(state.combo);
    toast(best.label, 2600);
    syncHud(true);
    if (remaining() === 0) finishLevel();
  } else {
    state.mistakes += 1;
    state.combo = 1;
    state.comboUntil = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongMarks.push({ x, y, at: now });
    playWrong();
    toast('Nothing changed there — minus 5 seconds', 1700);
    syncHud();
    if (state.timeLeft <= 0) timeUp();
  }
}

function useHint() {
  if (state.mode !== 'play' || state.hints <= 0) return;
  const open = state.level.diffs.filter((d) => !state.found.has(d.id));
  if (!open.length) return;
  const pick = open[Math.floor(Math.random() * open.length)];
  state.hints -= 1;
  state.score = Math.max(0, state.score - 150);
  state.hint = { diff: pick, until: performance.now() + 3200 };
  playHint();
  toast('A cyan ring marks the neighbourhood — 150 points', 2400);
  syncHud();
}

function starsFor() {
  const timeFrac = state.timeLeft / state.level.seconds;
  if (state.mistakes === 0 && timeFrac > 0.35) return 3;
  if (state.mistakes <= 2 && timeFrac > 0.12) return 2;
  return 1;
}

function showOverlay(kicker, title, stars, body, button) {
  $('overlay-kicker').textContent = kicker;
  $('overlay-title').textContent = title;
  $('overlay-stars').innerHTML = stars === null
    ? ''
    : '★'.repeat(stars) + `<span class="off">${'★'.repeat(3 - stars)}</span>`;
  $('overlay-body').textContent = body;
  $('overlay-button').textContent = button;
  $('overlay').hidden = false;
}

function finishLevel() {
  const bonus = Math.round(state.timeLeft) * 10;
  state.score += bonus;
  const last = state.levelIndex === LEVELS.length - 1;
  state.mode = last ? 'champion' : 'complete';
  playWin();
  syncHud();
  if (last) {
    showOverlay('Festival cleared', 'Lantern Champion!', starsFor(),
      `Every twin matched. Final score ${state.score} points, including a ${bonus}-point time bonus.`,
      'Play again');
  } else {
    showOverlay(`${state.level.name} complete`, 'Sharp eyes!', starsFor(),
      `All ${state.level.diffs.length} differences found with ${Math.ceil(state.timeLeft)} seconds to spare. Time bonus +${bonus}. Score ${state.score}.`,
      `Next: ${LEVELS[state.levelIndex + 1].name}`);
  }
}

function timeUp() {
  state.mode = 'over';
  playLose();
  syncHud();
  showOverlay('Out of time', 'The lanterns dim…', null,
    `${remaining()} difference${remaining() === 1 ? '' : 's'} stayed hidden in ${state.level.name}. Score so far ${state.score}.`,
    'Try this level again');
}

function overlayAction() {
  if (state.mode === 'complete') startLevel(state.levelIndex + 1);
  else if (state.mode === 'champion') startLevel(0, false);
  else if (state.mode === 'over') startLevel(state.levelIndex);
}

function togglePause() {
  if (state.mode === 'play') state.mode = 'paused';
  else if (state.mode === 'paused') state.mode = 'play';
  else return;
  $('pause-btn').innerHTML = state.mode === 'paused' ? 'Resume <kbd>P</kbd>' : 'Pause <kbd>P</kbd>';
  syncHud();
}

const input = attachInput(canvas, {
  guess,
  hover(x, y) {
    state.cursor.x = x;
    state.cursor.y = y;
  },
  guessAtCursor() {
    if (state.mode === 'complete' || state.mode === 'over' || state.mode === 'champion') {
      overlayAction();
    } else {
      state.cursor.visible = true;
      guess(state.cursor.x, state.cursor.y);
    }
  },
  hint: useHint,
  pause: togglePause,
  restart() {
    if (state.mode !== 'champion') startLevel(state.levelIndex);
  },
  sound() {
    const muted = toggleMute();
    $('sound-btn').innerHTML = muted ? 'Muted <kbd>M</kbd>' : 'Sound <kbd>M</kbd>';
    toast(muted ? 'Sound off' : 'Sound on', 1200);
  },
  next() {
    if (state.mode === 'complete') overlayAction();
  },
});

$('hint-btn').addEventListener('click', useHint);
$('pause-btn').addEventListener('click', togglePause);
$('restart-btn').addEventListener('click', () => startLevel(state.levelIndex));
$('sound-btn').addEventListener('click', () => {
  const muted = toggleMute();
  $('sound-btn').innerHTML = muted ? 'Muted <kbd>M</kbd>' : 'Sound <kbd>M</kbd>';
});
$('overlay-button').addEventListener('click', overlayAction);

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  input.stepCursor(state.cursor, dt);
  if (state.mode === 'play' && !state.frozen) {
    state.timeLeft -= dt;
    if (state.combo > 1 && now > state.comboUntil) {
      state.combo = 1;
      syncHud();
    }
    const secs = Math.ceil(state.timeLeft);
    if (secs <= 5 && secs >= 1 && secs !== state.lastTickSecond) {
      state.lastTickSecond = secs;
      playTick();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      syncHud();
      timeUp();
    } else {
      syncHud();
    }
  }
  const cutoff = now - 1600;
  state.wrongMarks = state.wrongMarks.filter((w) => w.at > cutoff);
  state.particles = state.particles.filter((p) => now - p.at < p.life);
  state.floaters = state.floaters.filter((f) => now - f.at < 1200);
  drawBoard(ctx, state, now);
  requestAnimationFrame(frame);
}

// Screenshot presets and a headless self-check, both reached by query
// string. A preset simply deals the game into a real mid-hunt state:
// some rings already earned, the clock frozen where the shot wants it.
function applyShot(name) {
  const presets = {
    cover: { level: 2, found: ['lantern', 'sign', 'awning', 'cat'], time: 68, score: 1840, combo: 3, hints: 2, cursor: [326, 262] },
    harbor: { level: 0, found: ['bird', 'band'], time: 94, score: 620, combo: 2, hints: 3, cursor: [432, 200] },
    festival: { level: 5, found: ['lanternL', 'banner', 'sky', 'fan', 'firework'], time: 57, score: 4260, combo: 4, hints: 1, hintId: 'drum', cursor: [497, 348] },
    complete: { level: 3, found: 'all', time: 41, score: 3980, combo: 1, hints: 2, overlay: true },
    forest: { level: 1, found: ['tent', 'shroom'], time: 82, score: 910, combo: 2, hints: 3, cursor: [428, 218] },
    oasis: { level: 4, found: ['saddle', 'flag'], time: 71, score: 2740, combo: 2, hints: 2, cursor: [284, 368] },
  };
  const preset = presets[name];
  if (!preset) return false;
  startLevel(preset.level, false);
  state.frozen = true;
  state.score = preset.score;
  state.combo = preset.combo;
  state.hints = preset.hints;
  state.timeLeft = preset.time;
  const ids = preset.found === 'all' ? state.level.diffs.map((d) => d.id) : preset.found;
  for (const id of ids) {
    state.found.add(id);
    state.foundAt.set(id, performance.now() - 2000);
  }
  if (preset.hintId) {
    const diff = state.level.diffs.find((d) => d.id === preset.hintId);
    state.hint = { diff, until: performance.now() + 60000 };
  }
  if (preset.cursor) {
    state.cursor = { x: preset.cursor[0], y: preset.cursor[1], visible: true };
  }
  $('toast').hidden = true;
  if (preset.overlay) {
    state.mode = 'complete';
    showOverlay('Snow Village complete', 'Sharp eyes!', 3,
      `All 8 differences found with 41 seconds to spare. Time bonus +410. Score ${state.score}.`,
      'Next: Desert Oasis');
  }
  syncHud();
  return true;
}

function runSelfTest() {
  const log = [];
  const check = (label, ok) => log.push(`${ok ? 'ok' : 'FAIL'} ${label}`);
  startLevel(0, false);
  const first = state.level.diffs[0];
  guess(first.x, first.y);
  check('correct click finds one', state.found.size === 1 && remaining() === 4);
  check('score rose', state.score > 0);
  const before = state.timeLeft;
  guess(300, 430);
  check('wrong click costs time', state.timeLeft <= before - 4.9 && state.mistakes === 1);
  useHint();
  check('hint spends and marks', state.hints === 2 && state.hint !== null);
  togglePause();
  check('pause engages', state.mode === 'paused');
  togglePause();
  for (const d of state.level.diffs) {
    if (!state.found.has(d.id)) guess(d.x, d.y);
  }
  check('level completes', state.mode === 'complete' && remaining() === 0);
  overlayAction();
  check('next level deals', state.levelIndex === 1 && state.mode === 'play' && remaining() === 6);
  state.timeLeft = 0.01;
  guess(10, 440);
  check('clock expiry ends level', state.mode === 'over');
  const verdict = log.every((l) => l.startsWith('ok')) ? 'SELFTEST PASS' : 'SELFTEST FAIL';
  document.title = verdict;
  const el = document.createElement('div');
  el.id = 'selftest-result';
  el.textContent = `${verdict} :: ${log.join(' | ')}`;
  document.body.appendChild(el);
}

const params = new URLSearchParams(location.search);
if (params.has('selftest')) {
  runSelfTest();
} else if (!applyShot(params.get('shot'))) {
  startLevel(0, false);
}
requestAnimationFrame(frame);
