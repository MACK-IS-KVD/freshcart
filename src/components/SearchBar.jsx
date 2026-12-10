import { Search, X } from 'lucide-react';
import './catalogue.css';

export default function SearchBar({ value, onChange, placeholder = 'Search tomatoes, milk, bread…' }) {
  return (
    <label className="fc-search">
      <Search size={18} aria-hidden="true" />
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label="Search products" />
      {value && (
        <button type="button" className="fc-search-clear" onClick={() => onChange('')} aria-label="Clear search">
          <X size={16} />
        </button>
      )}
    </label>
  );
}
