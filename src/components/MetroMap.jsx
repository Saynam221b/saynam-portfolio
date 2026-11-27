import { useState } from 'react';
import { lines, stations, person } from '../data/profile';

const W = 1200;
const H = 500;
const lineById = Object.fromEntries(lines.map(l => [l.id, l]));
const byId = Object.fromEntries(stations.map(s => [s.id, s]));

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
  const color = lineById[s.lines[0]].color;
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
      style={{ stroke: color, strokeWidth: isBar ? 12 : 9 }}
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
export default function MetroMap() {
  const [selectedId, setSelectedId] = useState('airflow');
  const selected = byId[selectedId];

  return (
    <div className="metro">
      <div className="network" role="group" aria-label="Map of the pipelines I built. Select a station to read about it.">
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="network-svg">
          {lines.map((l, i) => (
            <path
              key={l.id}
              d={l.path}
              pathLength="1"
              className="track"
              style={{ stroke: l.color, animationDelay: `${i * 0.15}s` }}
            />
          ))}
          {stations.filter(s => !s.interchange).map(s => <Tick key={s.id} s={s} />)}
          {stations.filter(s => s.interchange).map(s => (
            <circle key={s.id} cx={s.x} cy={s.y} r={15} className="stop-interchange" />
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
          <section key={l.id} className={`strip strip-${l.id}`} aria-label={l.name}>
            <h3 className="strip-name"><Bullet id={l.id} /> {l.name}</h3>
            <ol>
              {l.stops.map(id => byId[id]).map(s => {
                const open = s.id === selectedId;
                const others = s.lines.filter(x => x !== l.id);
                return (
                  <li key={s.id} className={s.interchange ? 'is-interchange' : undefined}>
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
          </section>
        ))}
      </div>
    </div>
  );
}
