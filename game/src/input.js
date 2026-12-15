// Mouse and keyboard input. Clicks land on either panel; the keyboard
// drives a mirrored cursor that shows on both pictures at once.
import { panelAt } from './render.js';
import { SCENE_W, SCENE_H } from './props.js';

export function attachInput(canvas, handlers) {
  canvas.addEventListener('pointerdown', (ev) => {
    const box = canvas.getBoundingClientRect();
    const px = ((ev.clientX - box.left) / box.width) * canvas.width;
    const py = ((ev.clientY - box.top) / box.height) * canvas.height;
    const hit = panelAt(px, py);
    if (hit) handlers.guess(hit.x, hit.y);
  });

  canvas.addEventListener('pointermove', (ev) => {
    const box = canvas.getBoundingClientRect();
    const px = ((ev.clientX - box.left) / box.width) * canvas.width;
    const py = ((ev.clientY - box.top) / box.height) * canvas.height;
    const hit = panelAt(px, py);
    if (hit) handlers.hover(hit.x, hit.y);
  });

  const held = new Set();
  window.addEventListener('keydown', (ev) => {
    const key = ev.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
      ev.preventDefault();
    }
    if (ev.repeat && !key.startsWith('arrow') && !'wasd'.includes(key)) return;
    held.add(key);
    if (key === 'enter' || key === ' ') handlers.guessAtCursor();
    else if (key === 'h') handlers.hint();
    else if (key === 'p' || key === 'escape') handlers.pause();
    else if (key === 'r') handlers.restart();
    else if (key === 'm') handlers.sound();
    else if (key === 'n') handlers.next();
  });
  window.addEventListener('keyup', (ev) => held.delete(ev.key.toLowerCase()));
  window.addEventListener('blur', () => held.clear());

  return {
    // Called once per frame; moves the twin cursor while keys are held.
    stepCursor(cursor, dt) {
      const speed = 330 * dt;
      let dx = 0;
      let dy = 0;
      if (held.has('arrowleft') || held.has('a')) dx -= speed;
      if (held.has('arrowright') || held.has('d')) dx += speed;
      if (held.has('arrowup') || held.has('w')) dy -= speed;
      if (held.has('arrowdown') || held.has('s')) dy += speed;
      if (dx || dy) {
        cursor.x = Math.min(SCENE_W - 8, Math.max(8, cursor.x + dx));
        cursor.y = Math.min(SCENE_H - 8, Math.max(8, cursor.y + dy));
        cursor.visible = true;
      }
    },
  };
}
