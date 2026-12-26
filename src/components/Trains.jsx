// The cars on either map. They start hidden; useTraffic moves them. `scale` fits them to the map's track.

export function Packets({ line, count = 1, scale = 1 }) {
  return Array.from({ length: count }, (_, k) => (
    <g key={k} className={`packet packet-${line.id}`} data-line={line.id} opacity="0">
      <rect x="-22" y="-8" width="44" height="16" rx="8" transform={`scale(${scale})`} />
    </g>
  ));
}

// Two coupled cars, sent down a line by Rerun.
export function Express({ line, scale = 1 }) {
  return (
    <g className="express" data-line={line.id} opacity="0">
      <g transform={`scale(${scale})`}>
        <rect x="-44" y="-9" width="42" height="18" rx="9" />
        <rect x="2" y="-9" width="42" height="18" rx="9" />
      </g>
    </g>
  );
}
