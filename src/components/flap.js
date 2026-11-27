// Split-flap text for the departure board. Each character sits on its own tile; when the text
// changes, a tile flips through a few letters of the drum to reach the new one, left to right.
// Tiles are pre-rendered by React (`.flaps > .flap > .flap-face`), so nothing shifts as text changes.

const DRUM = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+-–%~:,.()';
const OUT = [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(-90deg)' }];
const IN = [{ transform: 'rotateX(90deg)' }, { transform: 'rotateX(0deg)' }];

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

function tiles(el) {
  if (!el.__tiles) {
    el.__tiles = [...el.querySelectorAll('.flap-face')].map(face => ({ face, shown: ' ', target: ' ', run: 0 }));
  }
  return el.__tiles;
}

// The last `max` letters of the drum before `to`, ending on `to`.
function drum(from, to, max) {
  const a = DRUM.indexOf(from);
  const b = DRUM.indexOf(to);
  if (a < 0 || b < 0 || max <= 1) return [to];
  const n = Math.min((b - a + DRUM.length) % DRUM.length, max);
  return Array.from({ length: n }, (_, k) => DRUM[(b - n + 1 + k + DRUM.length) % DRUM.length]);
}

function show(tile, ch) {
  tile.face.textContent = ch;
  tile.shown = ch;
}

async function spin(tile, seq, delay, stepMs) {
  const run = ++tile.run;
  if (delay) await wait(delay);
  for (const ch of seq) {
    if (run !== tile.run) return;
    try {
      await tile.face.animate(OUT, { duration: stepMs * 0.45, easing: 'cubic-bezier(0.5, 0, 1, 1)' }).finished;
    } catch { return; }
    if (run !== tile.run) return;
    show(tile, ch);
    try {
      await tile.face.animate(IN, { duration: stepMs * 0.55, easing: 'cubic-bezier(0, 0, 0.3, 1)' }).finished;
    } catch { return; }
  }
}

// Set the text on a row of tiles. `steps` is how many drum letters a tile may pass through,
// `instant` skips the animation (reduced motion, or a static fill).
export function setFlaps(el, text, { delay = 0, steps = 5, stepMs = 76, stagger = 16, align = 'left', instant = false } = {}) {
  if (!el) return;
  const ts = tiles(el);
  const n = ts.length;
  let t = String(text).toUpperCase().slice(0, n);
  t = align === 'right' ? t.padStart(n) : t.padEnd(n);
  if (el.__text === t) return;
  el.__text = t;
  ts.forEach((tile, i) => {
    const ch = t[i];
    if (tile.target === ch) return;
    tile.target = ch;
    tile.face.getAnimations?.().forEach(a => a.cancel());
    if (instant || !tile.face.animate) {
      tile.run += 1;
      show(tile, ch);
      return;
    }
    spin(tile, drum(tile.shown, ch, steps), delay + i * stagger, stepMs);
  });
}
