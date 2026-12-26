import { useEffect } from 'react';
import { polyline, pointAt, project } from './track';
import { setFlaps } from './flap';

// One shared clock drives everything that moves on the map: the cars on the desktop map, the
// cars on the phone line diagrams, the departure board, and any express a visitor sends with
// Rerun. It writes straight to the DOM (no React render per frame), holds still while the map
// is off-screen, stops when the visitor pauses it, and under reduced motion fills the board once
// and never moves.

const START_DELAY = 1.3; // seconds: let the lines finish drawing in first
const FLASH_MS = 420; // how long a station stays lit after a car passes
const FADE = 30; // distance over which a car fades in/out at the line ends
const CYCLE = 7; // seconds each highlight stays on the board
const EXPRESS = 1.9; // an express runs this many times faster than the line's own cars
const HOLD = 3.5; // seconds the board shows a rerun's result before going back to service
const PHONE = '(max-width: 860px)';
const NARROW = '(max-width: 560px)'; // one-line board rows: the destination joins the highlights

const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = v => Math.max(0, Math.min(1, v));
const mod = (a, n) => ((a % n) + n) % n;

// A car that stops at every station, then fades out at the end of the line and starts over.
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
  const local = mod(time, plan.total);
  const seg = plan.segs.find(s => local < s.start + s.dur) || plan.segs[plan.segs.length - 1];
  const f = seg.dur ? clamp01((local - seg.start) / seg.dur) : 1;
  const pos = seg.move ? seg.from + (seg.to - seg.from) * ease(f) : seg.from;
  const opacity = Math.min(clamp01(local / 0.35), clamp01((plan.total - local) / 0.45));
  return [{ pos, opacity }];
}

// Cars run off the end and wait a moment (30% of the line) before re-entering.
function flowAt(length, count, speed, time) {
  const cycle = length * 1.3;
  const out = [];
  for (let k = 0; k < count; k++) {
    const pos = mod(time * speed + (k * cycle) / count, cycle);
    const opacity = pos > length ? 0 : Math.min(clamp01(pos / FADE), clamp01((length - pos) / FADE));
    out.push({ pos: Math.min(pos, length), opacity });
  }
  return out;
}

// The board's status for a looping line: seconds until the next car pulls out, 'Now' as it does.
function departure(length, count, speed, time) {
  const cycle = length * 1.3;
  let best = Infinity;
  for (let k = 0; k < count; k++) {
    const pos = mod(time * speed + (k * cycle) / count, cycle);
    if (pos < speed * 0.8) return 'Now';
    best = Math.min(best, (cycle - pos) / speed);
  }
  return `In ${Math.ceil(best)} sec`;
}

const pune = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const clockText = () => `Pune ${pune.format(new Date())}`;

export default function useTraffic(rootRef, { lines, stations, selectedRef, pausedRef, controlRef }) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const byId = Object.fromEntries(stations.map(s => [s.id, s]));

    // ---- Departure board ---------------------------------------------------
    const flapEl = name => root.querySelector(`[data-flap="${name}"]`);
    const boardEl = root.querySelector('[data-board]');
    const title = flapEl('title');
    const clockEl = flapEl('clock');
    const rows = lines.map((line, i) => ({
      line,
      to: flapEl(`to-${line.id}`),
      text: flapEl(`text-${line.id}`),
      status: flapEl(`status-${line.id}`),
      offset: i * 1.4, // rows take turns, so the board flips in a slow wave
      filled: false,
    }));

    if (reduce) {
      const still = { instant: true };
      const rest = row => {
        setFlaps(row.text, row.line.board.highlights[0], still);
        setFlaps(row.status, row.line.board.status || '', still);
      };
      setFlaps(title, 'Departures', still);
      setFlaps(clockEl, clockText(), { ...still, align: 'right' });
      rows.forEach(row => { setFlaps(row.to, row.line.board.to, still); rest(row); });
      const tick = setInterval(() => setFlaps(clockEl, clockText(), { ...still, align: 'right' }), 15000);
      const timers = new Set();
      controlRef.current = {
        rerun: id => {
          const row = rows.find(r => r.line.id === id);
          if (!row?.line.board.rerun) return Promise.resolve();
          setFlaps(row.status, 'Landed', still);
          setFlaps(row.text, row.line.board.rerun.result, still);
          const t = setTimeout(() => { rest(row); timers.delete(t); }, (HOLD + 2) * 1000);
          timers.add(t);
          return Promise.resolve();
        },
      };
      return () => {
        clearInterval(tick);
        timers.forEach(clearTimeout);
        controlRef.current = null;
      };
    }

    // ---- Stations ------------------------------------------------------------
    const lit = new Map(); // station id -> last time a car passed
    const stationEls = new Map();
    root.querySelectorAll('[data-st]').forEach(el => {
      const id = el.dataset.st;
      if (!stationEls.has(id)) stationEls.set(id, []);
      stationEls.get(id).push(el);
    });

    const phoneMq = window.matchMedia(PHONE);
    let phone = phoneMq.matches;
    const narrowMq = window.matchMedia(NARROW);
    let narrow = narrowMq.matches;
    const onNarrowChange = e => { narrow = e.matches; };
    narrowMq.addEventListener('change', onNarrowChange);

    // ---- Desktop network -----------------------------------------------------
    const netLines = lines.map(line => {
      const poly = polyline(line.path);
      const stops = line.stops
        .map(id => ({ id, pos: project(poly, byId[id].x, byId[id].y) }))
        .sort((a, b) => a.pos - b.pos);
      return {
        line,
        poly,
        length: poly.length,
        stops,
        trains: [...root.querySelectorAll(`.packet[data-line="${line.id}"]`)],
        express: root.querySelector(`.express[data-line="${line.id}"]`),
        plan: line.traffic.dwell ? buildDwell(stops.map(s => s.pos), line.traffic.speed, line.traffic.dwell) : null,
      };
    });
    const netById = Object.fromEntries(netLines.map(n => [n.line.id, n]));

    // ---- Phone line diagrams -------------------------------------------------
    const strips = [...root.querySelectorAll('.strip[data-line]')].map(el => ({
      line: lines.find(l => l.id === el.dataset.line),
      el,
      track: el.querySelector('.strip-track'),
      train: el.querySelector('.strip-train'),
      express: el.querySelector('.strip-express'),
      stops: [],
      plan: null,
      length: 0,
      y0: 0,
    }));
    const stripById = Object.fromEntries(strips.map(s => [s.line.id, s]));
    const stripSpeed = line => 70 + line.traffic.speed * 0.25; // px/s

    const measureStrips = () => {
      strips.forEach(st => {
        const items = [...st.el.querySelectorAll('li[data-stop]')];
        if (!items.length) return;
        const ys = items.map(li => li.offsetTop + 23); // the tick sits ~23px below the top of each stop
        st.y0 = ys[0];
        st.length = ys[ys.length - 1] - ys[0];
        st.stops = items.map((li, i) => ({ id: li.dataset.stop, pos: ys[i] - st.y0 }));
        st.plan = st.line.traffic.dwell ? buildDwell(st.stops.map(s => s.pos), 110, st.line.traffic.dwell) : null;
      });
    };
    measureStrips();
    const ro = new ResizeObserver(measureStrips);
    strips.forEach(st => ro.observe(st.track));
    const onPhoneChange = e => { phone = e.matches; measureStrips(); };
    phoneMq.addEventListener('change', onPhoneChange);

    const etaFor = (id, time) => {
      const st = stripById[id];
      if (phone && st?.length) return st.plan ? '' : departure(st.length, 1, stripSpeed(st.line), time);
      // Desktop, or a phone line that is folded away (nothing to measure): use the map's own timing.
      const net = netById[id];
      return net && !net.plan ? departure(net.length, net.trains.length, net.line.traffic.speed, time) : '';
    };

    // The board flips in the first time it scrolls into view.
    let boardSeen = !boardEl;
    let bootAt = null;
    const io = boardEl
      ? new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting)) { boardSeen = true; io.disconnect(); }
      }, { threshold: 0.2 })
      : null;
    if (io) io.observe(boardEl);

    // ---- Rerun: one express per line, sent by the visitor ------------------
    const runs = new Map(); // line id -> { elapsed, duration, passed, stage, landedAt, waiters }
    controlRef.current = {
      rerun: id => new Promise(resolve => {
        const net = netById[id];
        if (!net?.line.board?.rerun) { resolve(); return; }
        const current = runs.get(id);
        if (current && current.landedAt == null) { current.waiters.push(resolve); return; }
        runs.set(id, {
          elapsed: 0,
          duration: net.length / (net.line.traffic.speed * EXPRESS),
          passed: 0,
          stage: byId[net.stops[0].id].name,
          landedAt: null,
          waiters: [resolve],
        });
      }),
    };

    // ---- The clock -----------------------------------------------------------
    // It only advances while the map is on screen and not paused. Browsers already stop
    // requestAnimationFrame in background tabs, and each step is capped, so cars resume where
    // they were instead of jumping ahead.
    let raf = 0;
    let clock = 0;
    let last = performance.now();
    let lastClock = '';

    const light = (stops, pos, now) => {
      stops.forEach(s => { if (Math.abs(s.pos - pos) < 7) lit.set(s.id, now); });
    };

    const placeCar = (el, poly, pos, opacity) => {
      const p = pointAt(poly, pos);
      el.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.deg.toFixed(1)})`);
      el.setAttribute('opacity', opacity.toFixed(2));
    };

    const frame = now => {
      raf = requestAnimationFrame(frame);
      const step = Math.min(now - last, 100);
      last = now;
      const box = root.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return; // off screen: hold still
      const paused = pausedRef.current;
      if (!paused) clock += step;
      const time = clock / 1000 - START_DELAY;

      // Looping cars stay exactly where they are while paused.
      if (!paused && !phone) {
        netLines.forEach(({ line, poly, length, stops, trains, plan }) => {
          const states = time < 0
            ? trains.map(() => ({ pos: 0, opacity: 0 }))
            : plan ? dwellAt(plan, time) : flowAt(length, trains.length, line.traffic.speed, time);
          trains.forEach((el, i) => {
            const { pos, opacity } = states[i];
            placeCar(el, poly, pos, opacity);
            if (opacity > 0.5) light(stops, pos, now);
          });
        });
      }
      if (!paused && phone) {
        strips.forEach(st => {
          if (!st.length) return;
          const [{ pos, opacity }] = time < 0
            ? [{ pos: 0, opacity: 0 }]
            : st.plan ? dwellAt(st.plan, time) : flowAt(st.length, 1, stripSpeed(st.line), time);
          st.train.style.transform = `translateY(${(st.y0 + pos).toFixed(1)}px)`;
          st.train.style.opacity = opacity.toFixed(2);
          if (opacity > 0.5) light(st.stops, pos, now);
        });
      }

      // Expresses run even while paused: the visitor asked for this one.
      runs.forEach((run, id) => {
        run.elapsed += step / 1000;
        const net = netById[id];
        const st = stripById[id];
        const onStrip = phone && st && st.length > 0;
        const p = Math.min(1, run.elapsed / run.duration);
        const e = ease(p);
        const stops = onStrip ? st.stops : net.stops;
        const pos = e * (onStrip ? st.length : net.length);
        while (run.passed < stops.length && stops[run.passed].pos <= pos + 2) {
          const s = stops[run.passed];
          run.stage = byId[s.id].name;
          lit.set(s.id, now);
          run.passed += 1;
        }
        if (run.landedAt == null && p >= 1) {
          run.landedAt = run.elapsed;
          run.waiters.forEach(done => done());
          run.waiters = [];
        }
        const since = run.landedAt == null ? 0 : run.elapsed - run.landedAt;
        const opacity = run.landedAt == null ? clamp01(run.elapsed / 0.2) : clamp01(1 - since / 0.4);
        if (!onStrip && net.express) placeCar(net.express, net.poly, e * net.length, opacity);
        if (onStrip && st.express) {
          st.express.style.transform = `translateY(${(st.y0 + pos).toFixed(1)}px)`;
          st.express.style.opacity = opacity.toFixed(2);
        }
        if (since > HOLD) {
          runs.delete(id);
          if (net.express) net.express.setAttribute('opacity', '0');
          if (st?.express) st.express.style.opacity = '0';
        }
      });

      // Live readout in the nameboard: time until the next batch reaches the selected station.
      const etaEl = root.querySelector('[data-eta]');
      if (etaEl && !phone) {
        let text = '';
        if (paused) text = 'Paused';
        else if (time >= 0) {
          const id = selectedRef.current;
          let best = Infinity;
          netLines.forEach(({ line, length, stops }) => {
            if (line.traffic.dwell) return;
            const stop = stops.find(s => s.id === id);
            if (!stop) return;
            const cycle = length * 1.3;
            const n = line.traffic.count;
            for (let k = 0; k < n; k++) {
              const pos = mod(time * line.traffic.speed + (k * cycle) / n, cycle);
              best = Math.min(best, mod(stop.pos - pos, cycle) / line.traffic.speed);
            }
          });
          text = best === Infinity ? '' : best < 0.6 ? 'Batch arriving' : `Next batch in ${Math.ceil(best)} s`;
        }
        if (etaEl.textContent !== text) etaEl.textContent = text;
      }

      // Departure board.
      if (boardSeen) {
        if (bootAt == null) {
          bootAt = now;
          setFlaps(title, 'Departures', { stagger: 24 });
          rows.forEach((r, i) => setFlaps(r.to, r.line.board.to, { delay: 260 + i * 120 }));
        }
        const c = paused ? 'Paused' : clockText();
        if (c !== lastClock) {
          setFlaps(clockEl, c, { align: 'right', delay: lastClock ? 0 : 180 });
          lastClock = c;
        }
        if (now - bootAt > 700) {
          rows.forEach((r, i) => {
            const b = r.line.board;
            const run = runs.get(r.line.id);
            let status;
            let text;
            if (run) {
              status = run.landedAt == null ? 'Express' : 'Landed';
              text = run.landedAt == null ? `At ${run.stage}` : narrow ? b.rerun.landed || b.rerun.result : b.rerun.result;
            } else {
              status = b.status || etaFor(r.line.id, time);
              const turns = narrow ? [`To ${b.to}`, ...b.highlights] : b.highlights;
              text = turns[mod(Math.floor((time + r.offset) / CYCLE), turns.length)];
            }
            if (!r.filled) {
              r.filled = true;
              setFlaps(r.status, status, { delay: i * 120 });
              setFlaps(r.text, text, { delay: 120 + i * 120 });
              return;
            }
            setFlaps(r.status, status, { steps: run ? 3 : 1, stagger: 12 });
            setFlaps(r.text, text, run ? { steps: 2, stagger: 9, stepMs: 60 } : undefined);
          });
        }
      }

      stationEls.forEach((els, id) => {
        const on = now - (lit.get(id) || -1e9) < FLASH_MS;
        els.forEach(el => { if (el.classList.contains('lit') !== on) el.classList.toggle('lit', on); });
      });
    };

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      if (io) io.disconnect();
      phoneMq.removeEventListener('change', onPhoneChange);
      narrowMq.removeEventListener('change', onNarrowChange);
      runs.forEach(run => run.waiters.forEach(done => done()));
      controlRef.current = null;
    };
  }, [rootRef, lines, stations, selectedRef, pausedRef, controlRef]);
}
