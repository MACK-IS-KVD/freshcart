import './catalogue.css';

export default function CategoryFilter({ categories, active, onChange, counts = {} }) {
  const all = ['All', ...categories];
  return (
    <div className="fc-chips" role="tablist" aria-label="Filter by category">
      {all.map((cat) => (
        <button key={cat} type="button" role="tab" aria-selected={active === cat}
          className={`fc-chip${active === cat ? ' is-active' : ''}`} onClick={() => onChange(cat)}>
          {cat}
          {counts[cat] !== undefined && <span className="fc-chip-count">{counts[cat]}</span>}
        </button>
      ))}
    </div>
  );
}
