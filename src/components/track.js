// Geometry for the map's tracks, worked out from their path strings.
// Every track is a polyline of absolute M / L / H / V commands, so lengths and positions are exact,
// cost nothing per frame, and work while the map is hidden (phones).

const BEND = 14; // map units either side of a corner over which a car turns

export function polyline(d) {
  const points = [];
  let x = 0;
  let y = 0;
  const re = /([MLHV])\s*(-?\d*\.?\d+)(?:[\s,]+(-?\d*\.?\d+))?/g;
  let m;
  while ((m = re.exec(d))) {
    const [, cmd, a, b] = m;
    if (cmd === 'M' || cmd === 'L') { x = +a; y = +b; }
    else if (cmd === 'H') x = +a;
    else y = +a;
    points.push({ x, y });
  }
  const segs = [];
  let length = 0;
  for (let i = 1; i < points.length; i++) {
    const p = points[i - 1];
    const q = points[i];
    const len = Math.hypot(q.x - p.x, q.y - p.y);
    segs.push({ p, q, len, start: length, angle: Math.atan2(q.y - p.y, q.x - p.x) });
    length += len;
  }
  return { segs, length };
}

function turn(a, b, t) {
  let diff = b - a;
  while (diff > Math.PI) diff -= 2 * Math.PI;
  while (diff < -Math.PI) diff += 2 * Math.PI;
  return a + diff * t;
}

// Position and heading (degrees) at distance s along the track.
export function pointAt({ segs, length }, s) {
  const d = Math.max(0, Math.min(length, s));
  let i = segs.findIndex(g => d <= g.start + g.len);
  if (i < 0) i = segs.length - 1;
  const g = segs[i];
  const t = g.len ? (d - g.start) / g.len : 0;
  const into = d - g.start;
  const left = g.start + g.len - d;
  let angle = g.angle;
  if (i > 0 && into < BEND) angle = turn(segs[i - 1].angle, g.angle, 0.5 + into / (2 * BEND));
  else if (i < segs.length - 1 && left < BEND) angle = turn(g.angle, segs[i + 1].angle, 0.5 - left / (2 * BEND));
  return {
    x: g.p.x + (g.q.x - g.p.x) * t,
    y: g.p.y + (g.q.y - g.p.y) * t,
    deg: (angle * 180) / Math.PI,
  };
}

// Distance along the track of the point nearest to (x, y): where a station sits on its line.
export function project({ segs }, x, y) {
  let best = 0;
  let bestD = Infinity;
  segs.forEach(g => {
    const dx = g.q.x - g.p.x;
    const dy = g.q.y - g.p.y;
    const t = g.len ? Math.max(0, Math.min(1, ((x - g.p.x) * dx + (y - g.p.y) * dy) / (g.len * g.len))) : 0;
    const dist = (g.p.x + dx * t - x) ** 2 + (g.p.y + dy * t - y) ** 2;
    if (dist < bestD) { bestD = dist; best = g.start + g.len * t; }
  });
  return best;
}
