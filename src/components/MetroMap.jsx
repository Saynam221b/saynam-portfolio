import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { FiChevronDown } from 'react-icons/fi';
import { lines, stations, person } from '../data/profile';
import Bullet from './Bullet';
import DepartureBoard from './DepartureBoard';
import useTraffic from './useTraffic';

export { Bullet };

const W = 1200;
const H = 500;
const lineById = Object.fromEntries(lines.map(l => [l.id, l]));
const byId = Object.fromEntries(stations.map(s => [s.id, s]));
const trainCount = line => (line.traffic.dwell ? 1 : line.traffic.count);
const PAUSE_KEY = 'metro-paused';
const SHOW_MS = 4000; // how long a line stays picked out after "show it on the map"

function readPaused() {
  try { return sessionStorage.getItem(PAUSE_KEY) === '1'; } catch { return false; }
}

// Ordinary stations are ticks on the label side; line ends are bars across the line.
function Tick({ s }) {
  const { x, y } = s;
  const seg = {
    up: [x, y, x, y - 24],
    down: [x, y, x, y + 24],
    bar: [x, y - 17, x, y + 17],
    'bar-d': [x - 13, y + 13, x + 13, y - 13],
  }[s.tick];
  const isBar = s.tick.startsWith('bar');
  return (
    <line
      x1={seg[0]} y1={seg[1]} x2={seg[2]} y2={seg[3]}
      className="tick"
      data-st={s.id}
      data-lines={s.lines.join(' ')}
      style={{ '--c': lineById[s.lines[0]].color, strokeWidth: isBar ? 12 : 9 }}
    />
  );
}

function StationLinks({ station }) {
  if (!station.links) return null;
  return (
    <p className="station-links">
      {station.links.map(l => (
        <a key={l.href} href={l.href} {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {l.label}
        </a>
      ))}
    </p>
  );
}

function Nameboard({ station }) {
  return (
    <div className="nameboard" aria-live="polite">
      <div className="nameboard-band">
        <span className="nameboard-bullets">
          {station.lines.map(id => <Bullet key={id} id={id} />)}
        </span>
        <h3>{station.name}</h3>
        <span className="eta" data-eta aria-hidden="true" />
      </div>
      <div className="nameboard-body">
        <p>{station.note}</p>
        <StationLinks station={station} />
      </div>
    </div>
  );
}

// Desktop: the network diagram with a station nameboard beside it.
// Phones: one vertical line diagram per line, like the strip maps above train doors.
// Under both: the departure board. Small train cars loop along every line; the Career line's
// car stops at each milestone; Rerun sends an express down a line.
export default function MetroMap() {
  const [selectedId, setSelectedId] = useState('databricks');
  const [paused, setPaused] = useState(false);
  const [hoverLine, setHoverLine] = useState(null);
  const [runLine, setRunLine] = useState(null);
  const [shown, setShown] = useState(null);
  const [openLines, setOpenLines] = useState([lines[0].id]); // phones: which line diagrams are unfolded
  const selected = byId[selectedId];
  const rootRef = useRef(null);
  const selectedRef = useRef(selectedId);
  selectedRef.current = selectedId;
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  const controlRef = useRef(null);
  // After mount, not in useState: the page is pre-rendered without storage.
  useEffect(() => { if (readPaused()) setPaused(true); }, []);
  useTraffic(rootRef, { lines, stations, selectedRef, pausedRef, controlRef });

  // Pick out one line (board hover, a running express) or a few (a skill), dimming the rest.
  const focus = hoverLine ? [hoverLine] : runLine ? [runLine] : shown;
  const focusKey = focus ? focus.join(' ') : '';
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const keep = focusKey ? focusKey.split(' ') : null;
    root.querySelectorAll('.network [data-line], .network [data-lines]').forEach(el => {
      const own = (el.dataset.lines || el.dataset.line).split(' ');
      el.classList.toggle('is-dim', !!keep && !own.some(id => keep.includes(id)));
    });
  }, [focusKey]);

  const togglePause = useCallback(() => {
    setPaused(p => {
      try { sessionStorage.setItem(PAUSE_KEY, p ? '0' : '1'); } catch { /* storage blocked: pause for this page only */ }
      return !p;
    });
  }, []);

  const openLine = id => setOpenLines(open => (open.includes(id) ? open : [...open, id]));
  const toggleLine = id => setOpenLines(open => (open.includes(id) ? open.filter(x => x !== id) : [...open, id]));

  const rerun = useCallback(async id => {
    openLine(id); // so the express is visible on phones too
    setRunLine(id);
    await controlRef.current?.rerun(id);
    setRunLine(current => (current === id ? null : current));
  }, []);

  // "Show it on the map" from the skills index and the work section.
  useEffect(() => {
    let timer = 0;
    const onShow = e => {
      const { station, lines: ls } = e.detail || {};
      const picked = ls?.length ? ls : station ? byId[station]?.lines : null;
      const strip = station ? picked?.find(id => byId[station]?.lines.includes(id)) : picked?.[0];
      // Rendered at once, so the phone diagram is unfolded before we scroll to it.
      flushSync(() => {
        if (station && byId[station]) setSelectedId(station);
        setShown(picked || null);
        if (strip) openLine(strip);
      });
      clearTimeout(timer);
      timer = setTimeout(() => setShown(null), SHOW_MS);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const phone = window.matchMedia('(max-width: 860px)').matches;
      const root = rootRef.current;
      const target = phone
        ? (station && root?.querySelector(`.strip[data-line="${strip}"] li[data-stop="${station}"]`))
          || (strip && root?.querySelector(`.strip[data-line="${strip}"]`))
        : document.getElementById('map');
      target?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: phone ? 'center' : 'start' });
    };
    window.addEventListener('metro:show', onShow);
    return () => {
      window.removeEventListener('metro:show', onShow);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="metro" ref={rootRef}>
      <div className="network" role="group" aria-label="Map of the pipelines I built. Select a station to read about it.">
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="network-svg">
          {lines.map((l, i) => (
            <path
              key={l.id}
              d={l.path}
              pathLength="1"
              data-line={l.id}
              className="track"
              style={{ stroke: l.color, animationDelay: `${i * 0.15}s` }}
            />
          ))}
          {stations.filter(s => !s.interchange).map(s => <Tick key={s.id} s={s} />)}
          {lines.map(l =>
            Array.from({ length: trainCount(l) }, (_, k) => (
              <g key={`${l.id}-${k}`} className={`packet packet-${l.id}`} data-line={l.id} opacity="0">
                <rect x="-22" y="-8" width="44" height="16" rx="8" />
              </g>
            )),
          )}
          {lines.filter(l => l.board?.rerun).map(l => (
            <g key={`express-${l.id}`} className="express" data-line={l.id} opacity="0">
              <rect x="-44" y="-9" width="42" height="18" rx="9" />
              <rect x="2" y="-9" width="42" height="18" rx="9" />
            </g>
          ))}
          {stations.filter(s => s.interchange).map(s => (
            <circle key={s.id} cx={s.x} cy={s.y} r={15} className="stop-interchange" data-st={s.id} data-lines={s.lines.join(' ')} />
          ))}
          {selected && (
            <circle cx={selected.x} cy={selected.y} r={selected.interchange ? 27 : 22} className="stop-selected" />
          )}
        </svg>

        {stations.map(s => (
          <button
            key={s.id}
            type="button"
            className={`stop-btn label-${s.label}`}
            data-lines={s.lines.join(' ')}
            style={{ left: `${(s.x / W) * 100}%`, top: `${(s.y / H) * 100}%` }}
            aria-pressed={s.id === selectedId}
            onClick={() => setSelectedId(s.id)}
          >
            <span className="stop-label">
              {s.name}
              {s.sub && <small>{s.sub}</small>}
            </span>
          </button>
        ))}
      </div>

      <aside className="network-side">
        {selected && <Nameboard station={selected} />}
        <p className="map-hint">{person.mapHint}</p>
      </aside>

      <DepartureBoard
        lines={lines}
        paused={paused}
        onTogglePause={togglePause}
        onRerun={rerun}
        onFocusLine={setHoverLine}
      />

      <div className="strips">
        <p className="map-hint">{person.stripHint}</p>
        {lines.map(l => (
          <section key={l.id} className={`strip strip-${l.id}`} data-line={l.id} aria-label={l.name}>
            <h3 className="strip-name">
              <button
                type="button"
                className="strip-toggle"
                aria-expanded={openLines.includes(l.id)}
                aria-controls={`strip-${l.id}`}
                onClick={() => toggleLine(l.id)}
              >
                <Bullet id={l.id} decorative />
                <span>
                  {l.name}
                  <span className="strip-project">{l.stripNote || l.project}</span>
                </span>
                <FiChevronDown aria-hidden="true" className="strip-chevron" />
              </button>
            </h3>
            <div className="strip-track" id={`strip-${l.id}`} hidden={!openLines.includes(l.id)}>
              <ol>
                {l.stops.map(id => byId[id]).map(s => {
                  const open = s.id === selectedId;
                  const others = s.lines.filter(x => x !== l.id);
                  return (
                    <li key={s.id} data-stop={s.id} data-st={s.id} className={s.interchange ? 'is-interchange' : undefined}>
                      <button type="button" aria-expanded={open} onClick={() => setSelectedId(open ? null : s.id)}>
                        <span className="strip-stop-name">
                          {s.name}
                          {others.length > 0 && (
                            <span className="change-for">
                              <span className="visually-hidden">Change for </span>
                              {others.map(id => <Bullet key={id} id={id} size="sm" />)}
                            </span>
                          )}
                        </span>
                        {s.sub && <span className="strip-stop-sub">{s.sub}</span>}
                      </button>
                      {open && (
                        <div className="strip-note">
                          <p>{s.note}</p>
                          <StationLinks station={s} />
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>
              <span className={`strip-train strip-train-${l.id}`} aria-hidden="true" />
              {l.board?.rerun && <span className="strip-express" aria-hidden="true" />}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
