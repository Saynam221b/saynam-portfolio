import { useEffect, useState } from 'react';
import { pipelines } from '../data/profile';

// Hero graphic: the two real pipelines, drawn as DAG runs.
// On load the steps turn green one after another, like an Airflow run finishing.
// Clicking a step shows what I built at that point.
const STEP_MS = 260;

export default function Pipeline() {
  const total = pipelines.reduce((n, p) => n + p.steps.length, 0);
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [done, setDone] = useState(reduced ? total : 0);
  const [selected, setSelected] = useState(pipelines[0].steps[2]);

  useEffect(() => {
    if (done >= total) return undefined;
    const t = setTimeout(() => setDone(d => d + 1), done === 0 ? 500 : STEP_MS);
    return () => clearTimeout(t);
  }, [done, total]);

  let index = 0;
  return (
    <figure className="pipeline" aria-label="Pipelines I built at KPI Partners">
      {pipelines.map(p => (
        <div className="lane" key={p.id}>
          <figcaption className="lane-name">{p.name}</figcaption>
          <ol className="steps">
            {p.steps.map(step => {
              const state = index++ < done ? 'ok' : 'queued';
              const isSelected = selected.id === step.id;
              return (
                <li key={step.id} className="step" data-state={state}>
                  <button
                    type="button"
                    className="node"
                    aria-pressed={isSelected}
                    onClick={() => setSelected(step)}
                  >
                    {step.label}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
      <p className="step-note" aria-live="polite">
        <strong>{selected.label}.</strong> {selected.note}
      </p>
      <p className="step-hint">Select a step to see what I built there.</p>
    </figure>
  );
}
