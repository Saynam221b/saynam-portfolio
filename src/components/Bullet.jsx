import { lines } from '../data/profile';

const lineById = Object.fromEntries(lines.map(l => [l.id, l]));

// A line's coloured letter bullet. `decorative` hides it from assistive tech where the
// line is already named in text next to it.
export default function Bullet({ id, size = 'md', decorative = false }) {
  const line = lineById[id];
  const a11y = decorative ? { 'aria-hidden': true } : { title: line.name, 'aria-label': line.name, role: 'img' };
  return (
    <span className={`bullet bullet-${size} bullet-${id}`} {...a11y}>
      {id}
    </span>
  );
}
