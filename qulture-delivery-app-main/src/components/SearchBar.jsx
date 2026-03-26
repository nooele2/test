import { Search, SlidersHorizontal } from 'lucide-react';
import './styles/SearchBar.css';

/**
 * Dark search bar with filter icon.
 *
 * @param {string} value       – current search text
 * @param {func}   onChange    – called with new text
 * @param {func}   onFilter   – called when filter icon tapped
 * @param {string} placeholder – input placeholder
 */
export default function SearchBar({
  value = '',
  onChange,
  onFilter,
  placeholder = 'What are you craving today?',
}) {
  return (
    <div className="search-bar">
      <div className="search-bar__wrapper">
        <Search size={18} className="search-bar__icon" />
        <input
          type="text"
          placeholder={placeholder}
          className="search-bar__input"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
        />
        {onFilter && (
          <button
            className="search-bar__filter-btn"
            aria-label="Filter"
            onClick={onFilter}
          >
            <SlidersHorizontal size={18} />
          </button>
        )}
      </div>
    </div>
  );
}
