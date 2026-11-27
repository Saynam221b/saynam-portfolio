import { useEffect } from 'react';

// One shared clock drives every train on the page, on the desktop map and on the phone
// line diagrams. It writes transforms straight to the DOM (no React re-render per frame),
// pauses while the map is off-screen or the tab is hidden, and never starts when the
// visitor prefers reduced motion.

const START_DELAY = 1.3; // seconds: let the lines finish drawing in first
const FLASH_MS = 420; // how long a station stays lit after a train passes
const FADE = 30; // distance over which a train fades in/out at the line ends

const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = v => Math.max(0, Math.min(1, v));

// A train that stops at every station, then fades out at the end of the line and starts over.
function buildDwell(stops, speed, pause) {
  const segs = [];
  let t = 0;
  for (let i = 0; i < stops.length; i++) {
    const dwell = i === stops.length - 1 ? pause * 1.6 : pause;
    segs.push({ start: t, dur: dwell, from: stops[i], to: stops[i] });
    t += dwell;
    if (i < stops.length - 1) {
      const dur = Math.abs(stops[i + 1] - stops[i]) / speed;
      segs.push({ start: t, dur, from: stops[i], to: stops[i + 1], move: true });
      t += dur;
    }
  }
  return { segs, total: t };
}

function dwellAt(plan, time) {
  const local = ((time % plan.total) + plan.total) % plan.total;
  const seg = plan.segs.find(s => local < s.start + s.dur) || plan.segs[plan.segs.length - 1];
  const f = seg.dur ? clamp01((local - seg.start) / seg.dur) : 1;
  const pos = seg.move ? seg.from + (seg.to - seg.from) * ease(f) : seg.from;
  const opacity = Math.min(clamp01(local / 0.35), clamp01((plan.total - local) / 0.45));
  return [{ pos, opacity }];
}

function flowAt(length, count, speed, time) {
  const cycle = length * 1.3; // trains run off the end and wait a moment before re-entering
  const out = [];
  for (let k = 0; k < count; k++) {
    const pos = (time * speed + (k * cycle) / count) % cycle;
    const opacity = pos > length ? 0 : Math.min(clamp01(pos / FADE), clamp01((length - pos) / FADE));
    out.push({ pos: Math.min(pos, length), opacity });
  }
  return out;
}

function nearestArc(path, length, x, y) {
  let best = 0;
  let bestD = Infinity;
  for (let s = 0; s <= length; s += 2) {
    const p = path.getPointAtLength(s);
    const d = (p.x - x) ** 2 + (p.y - y) ** 2;
    if (d < bestD) { bestD = d; best = s; }
  }
  return best;
}

export default function useTraffic(rootRef, lines, stations, selectedRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const byId = Object.fromEntries(stations.map(s => [s.id, s]));
    const lit = new Map(); // station id -> last time a train passed
    const stationEls = new Map();
    root.querySelectorAll('[data-st]').forEach(el => {
      const id = el.dataset.st;
      if (!stationEls.has(id)) stationEls.set(id, []);
      stationEls.get(id).push(el);
    });

    // ---- Desktop network --------------------------------------------------
    const network = root.querySelector('.network');
    const netLines = lines.map(line => {
      const path = root.querySelector(`path.track[data-line="${line.id}"]`);
      const length = path.getTotalLength();
      const stops = line.stops.map(id => ({ id, pos: nearestArc(path, length, byId[id].x, byId[id].y) }));
      const trains = [...root.querySelectorAll(`.packet[data-line="${line.id}"]`)];
      const plan = line.traffic.dwell
        ? buildDwell(stops.map(s => s.pos).sort((a, b) => a - b), line.traffic.speed, line.traffic.dwell)
        : null;
      return { line, path, length, stops, trains, plan };
    });

    // ---- Phone line diagrams ---------------------------------------------
    const strips = [...root.querySelectorAll('.strip[data-line]')].map(el => {
      const line = lines.find(l => l.id === el.dataset.line);
      return { line, el, track: el.querySelector('.strip-track'), train: el.querySelector('.strip-train'), stops: [], plan: null, length: 0, y0: 0 };
    });

    const measureStrips = () => {
      strips.forEach(st => {
        const items = [...st.el.querySelectorAll('li[data-stop]')];
        if (!items.length) return;
        const ys = items.map(li => li.offsetTop + 23); // tick sits ~23px below the top of each stop
        st.y0 = ys[0];
        st.length = ys[ys.length - 1] - ys[0];
        st.stops = items.map((li, i) => ({ id: li.dataset.stop, pos: ys[i] - st.y0, li }));
        st.plan = st.line.traffic.dwell ? buildDwell(st.stops.map(s => s.pos), 110, st.line.traffic.dwell) : null;
      });
    };
    measureStrips();
    const ro = new ResizeObserver(measureStrips);
    strips.forEach(st => ro.observe(st.track));

    // ---- The clock --------------------------------------------------------
    let raf = 0;
    let running = false;
    let started = performance.now();
    let pausedAt = 0;

    const light = (stops, pos, now) => {
      stops.forEach(s => { if (Math.abs(s.pos - pos) < 7) lit.set(s.id, now); });
    };

    const frame = now => {
      const time = (now - started) / 1000 - START_DELAY;

      if (network.offsetParent !== null) {
        netLines.forEach(({ line, path, length, stops, trains, plan }) => {
          const states = time < 0
            ? trains.map(() => ({ pos: 0, opacity: 0 }))
            : plan ? dwellAt(plan, time) : flowAt(length, trains.length, line.traffic.speed, time);
          trains.forEach((el, i) => {
            const { pos, opacity } = states[i];
            const a = path.getPointAtLength(Math.max(0, pos - 1));
            const b = path.getPointAtLength(Math.min(length, pos + 1));
            const p = path.getPointAtLength(pos);
            const deg = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
            el.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${deg.toFixed(1)})`);
            el.setAttribute('opacity', opacity.toFixed(2));
            if (opacity > 0.5) light(stops, pos, now);
          });
        });
      }

      strips.forEach(st => {
        if (!st.length || st.el.offsetParent === null) return;
        const speedPx = 70 + st.line.traffic.speed * 0.25;
        const [{ pos, opacity }] = time < 0
          ? [{ pos: 0, opacity: 0 }]
          : st.plan ? dwellAt(st.plan, time) : flowAt(st.length, 1, speedPx, time);
        st.train.style.transform = `translateY(${(st.y0 + pos).toFixed(1)}px)`;
        st.train.style.opacity = opacity.toFixed(2);
        if (opacity > 0.5) light(st.stops, pos, now);
      });

      // Live departure readout for the selected station: time until the next batch arrives.
      const etaEl = root.querySelector('[data-eta]');
      if (etaEl && time >= 0 && network.offsetParent !== null) {
        const id = selectedRef.current;
        let best = Infinity;
        netLines.forEach(({ line, length, stops }) => {
          if (line.traffic.dwell) return;
          const stop = stops.find(s => s.id === id);
          if (!stop) return;
          const cycle = length * 1.3;
          const n = line.traffic.count;
          for (let k = 0; k < n; k++) {
            const pos = (time * line.traffic.speed + (k * cycle) / n) % cycle;
            const dt = (((stop.pos - pos) % cycle) + cycle) % cycle / line.traffic.speed;
            best = Math.min(best, dt);
          }
        });
        const text = best === Infinity ? '' : best < 0.6 ? 'Batch arriving' : `Next batch in ${Math.ceil(best)} s`;
        if (etaEl.textContent !== text) etaEl.textContent = text;
      }

      stationEls.forEach((els, id) => {
        const on = now - (lit.get(id) || -1e9) < FLASH_MS;
        els.forEach(el => { if (el.classList.contains('lit') !== on) el.classList.toggle('lit', on); });
      });

      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running) return;
      running = true;
      if (pausedAt) started += performance.now() - pausedAt; // resume where it stopped
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      if (!running) return;
      running = false;
      pausedAt = performance.now();
      cancelAnimationFrame(raf);
    };

    let onScreen = true;
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen && !document.hidden) start(); else stop();
    });
    io.observe(root);
    const onVisibility = () => (document.hidden || !onScreen ? stop() : start());
    document.addEventListener('visibilitychange', onVisibility);
    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [rootRef, lines, stations, selectedRef]);
}
