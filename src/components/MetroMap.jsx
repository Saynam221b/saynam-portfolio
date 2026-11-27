import { useRef, useState } from 'react';
import { lines, stations, person } from '../data/profile';
import useTraffic from './useTraffic';

const W = 1200;
const H = 500;
const lineById = Object.fromEntries(lines.map(l => [l.id, l]));
const byId = Object.fromEntries(stations.map(s => [s.id, s]));
const trainCount = line => (line.traffic.dwell ? 1 : line.traffic.count);

export function Bullet({ id, size = 'md' }) {
  const line = lineById[id];
  return (
    <span className={`bullet bullet-${size} bullet-${id}`} title={line.name} aria-label={line.name}>
      {id}
    </span>
  );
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
// Small train cars loop along every line; the Career line's train stops at each milestone.
export default function MetroMap() {
  const [selectedId, setSelectedId] = useState('airflow');
  const selected = byId[selectedId];
  const rootRef = useRef(null);
  const selectedRef = useRef(selectedId);
  selectedRef.current = selectedId;
  useTraffic(rootRef, lines, stations, selectedRef);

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
          {stations.filter(s => s.interchange).map(s => (
            <circle key={s.id} cx={s.x} cy={s.y} r={15} className="stop-interchange" data-st={s.id} />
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
        <ul className="legend" aria-label="Lines">
          {lines.map(l => (
            <li key={l.id}><Bullet id={l.id} size="sm" /> {l.name}</li>
          ))}
        </ul>
      </aside>

      <div className="strips">
        <p className="map-hint">{person.stripHint}</p>
        {lines.map(l => (
          <section key={l.id} className={`strip strip-${l.id}`} data-line={l.id} aria-label={l.name}>
            <h3 className="strip-name"><Bullet id={l.id} /> {l.name}</h3>
            <div className="strip-track">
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
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
