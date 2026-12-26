import { lines, stations } from '../data/profile';
import { Express, Packets } from './Trains';

const W = 360;
const H = 490;
const lineById = Object.fromEntries(lines.map(l => [l.id, l]));
const lineEnds = new Set(lines.flatMap(l => [l.stops[0], l.stops[l.stops.length - 1]]));
const TRACK_ORDER = ['L', 'S', 'M', 'C', 'D']; // Snowflake over Lakehouse where they part at Oracle Fusion

// The same network redrawn for a phone: lines run down the screen, still at 0, 45 and 90 degrees,
// with every name to the right of its stop (DexFlow's sits under it, clear of the Career line).
export default function PhoneMap({ selectedId, onSelect }) {
  const selected = stations.find(s => s.id === selectedId);
  return (
    <div className="phone-map" data-net="phone" role="group" aria-label="Map of the pipelines I built. Select a station to read about it.">
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        {TRACK_ORDER.map((id, i) => (
          <path
            key={id}
            d={lineById[id].phone.path}
            pathLength="1"
            data-line={id}
            className="track"
            style={{ stroke: lineById[id].color, animationDelay: `${i * 0.15}s` }}
          />
        ))}
        {stations.filter(s => !s.interchange).map(s => {
          const [x, y] = s.phone;
          const end = lineEnds.has(s.id);
          return (
            <line
              key={s.id}
              x1={end ? x - 11 : x} y1={y} x2={end ? x + 11 : x + 15} y2={y}
              className="tick"
              data-st={s.id}
              data-lines={s.lines.join(' ')}
              style={{ '--c': lineById[s.lines[0]].color }}
            />
          );
        })}
        {lines.map(l => <Packets key={l.id} line={l} count={l.phone.traffic.count} scale={0.62} />)}
        {lines.filter(l => l.board.rerun).map(l => <Express key={l.id} line={l} scale={0.62} />)}
        {stations.filter(s => s.interchange).map(s => (
          <circle key={s.id} cx={s.phone[0]} cy={s.phone[1]} r="9" className="stop-interchange" data-st={s.id} data-lines={s.lines.join(' ')} />
        ))}
        {selected && <circle cx={selected.phone[0]} cy={selected.phone[1]} r="16" className="stop-selected" />}
      </svg>
      {stations.map(s => (
        <button
          key={s.id}
          type="button"
          className={`phone-stop${s.id === 'dexflow' ? ' is-under' : ''}`}
          data-lines={s.lines.join(' ')}
          style={{ left: `${(s.phone[0] / W) * 100}%`, top: `${(s.phone[1] / H) * 100}%` }}
          aria-pressed={s.id === selectedId}
          onClick={() => onSelect(s.id)}
        >
          <span>{s.short || s.name}</span>
        </button>
      ))}
    </div>
  );
}
