import { memo, useState } from 'react';
import { FiArrowRight, FiExternalLink, FiPause, FiPlay, FiRotateCw } from 'react-icons/fi';
import Bullet from './Bullet';

// The departure board under the map: one row per line, with its terminus, a highlight that
// flips in turn, a live status, and an action. The characters are split-flap tiles that the
// traffic clock (useTraffic) drives; screen readers get each row as plain text instead.

// Character widths of each field. Highlights in profile.js must fit in `text`.
const WIDTH = { title: 10, clock: 10, to: 11, text: 22, status: 9 };

const Flaps = memo(function Flaps({ name, width, className = '' }) {
  return (
    <span className={`flaps ${className}`} data-flap={name} aria-hidden="true">
      {Array.from({ length: width }, (_, i) => (
        <span className="flap" key={i}><span className="flap-face" /></span>
      ))}
    </span>
  );
});

function Action({ line, busy, onRerun }) {
  const { board } = line;
  if (board.rerun) {
    return (
      <button type="button" className="board-btn" onClick={() => onRerun(line)} disabled={busy}>
        <FiRotateCw aria-hidden="true" />
        <span className="board-btn-text">Rerun</span>
        <span className="visually-hidden"> the {line.name}</span>
      </button>
    );
  }
  if (board.action) {
    const { label, href, external } = board.action;
    return (
      <a className="board-btn" href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {external ? <FiExternalLink aria-hidden="true" /> : <FiArrowRight aria-hidden="true" />}
        <span className="board-btn-text">{label}</span>
        {external && <span className="visually-hidden"> (opens in a new tab)</span>}
      </a>
    );
  }
  return null;
}

function DepartureBoard({ lines, paused, onTogglePause, onRerun, onFocusLine }) {
  const [busy, setBusy] = useState({});
  const [said, setSaid] = useState('');

  const rerun = async line => {
    setBusy(b => ({ ...b, [line.id]: true }));
    setSaid('');
    await onRerun(line.id);
    setBusy(b => ({ ...b, [line.id]: false }));
    setSaid(line.board.rerun.announce);
  };

  const leave = e => {
    if (!e.currentTarget.contains(e.relatedTarget)) onFocusLine(null);
  };

  return (
    <section className="board" data-board aria-labelledby="board-title">
      <h3 id="board-title" className="visually-hidden">Departures: what each line delivered</h3>
      <div className="board-head">
        <Flaps name="title" width={WIDTH.title} />
        <Flaps name="clock" width={WIDTH.clock} className="board-clock" />
        <button type="button" className="board-btn board-pause" onClick={onTogglePause}>
          {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
          {paused ? 'Resume trains' : 'Pause trains'}
        </button>
      </div>
      <ul className="board-rows">
        {lines.map(line => (
          <li
            key={line.id}
            className="board-row"
            onMouseEnter={() => onFocusLine(line.id)}
            onMouseLeave={() => onFocusLine(null)}
            onFocus={() => onFocusLine(line.id)}
            onBlur={leave}
          >
            <Bullet id={line.id} decorative />
            <span className="visually-hidden">{`${line.name}, to ${line.board.to}: ${line.board.highlights.join(', ')}.`}</span>
            <span className="board-fields">
              <Flaps name={`to-${line.id}`} width={WIDTH.to} className="board-to" />
              <Flaps name={`text-${line.id}`} width={WIDTH.text} className="board-text" />
              <Flaps name={`status-${line.id}`} width={WIDTH.status} className="board-status" />
            </span>
            <span className="board-action"><Action line={line} busy={!!busy[line.id]} onRerun={rerun} /></span>
          </li>
        ))}
      </ul>
      {/* Phones: the rows are one line each, so the reruns sit together under the board */}
      <div className="board-phone-actions">
        {lines.filter(l => l.board.rerun).map(line => (
          <button key={line.id} type="button" className="board-btn" onClick={() => rerun(line)} disabled={!!busy[line.id]}>
            <FiRotateCw aria-hidden="true" />
            <Bullet id={line.id} size="sm" decorative />
            Rerun<span className="visually-hidden"> the {line.name}</span>
          </button>
        ))}
      </div>
      <p className="board-foot">Rerun replays a line's load. It lands with no duplicates, the way the real loads do.</p>
      <p className="visually-hidden" aria-live="polite">{said}</p>
    </section>
  );
}

export default memo(DepartureBoard);
