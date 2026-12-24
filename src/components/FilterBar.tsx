import { FILTERS, type Filter } from '../todos';

const LABELS: Record<Filter, string> = { all: 'All', active: 'Active', completed: 'Completed' };

interface Props {
  filter: Filter;
  onChange: (filter: Filter) => void;
}

export function FilterBar({ filter, onChange }: Props) {
  return (
    <div className="filters" role="group" aria-label="Filter tasks">
      {FILTERS.map((f) => (
        <button key={f} type="button" aria-pressed={f === filter} onClick={() => onChange(f)}>
          {LABELS[f]}
        </button>
      ))}
    </div>
  );
}
