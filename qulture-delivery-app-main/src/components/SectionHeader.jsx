import { ChevronRight } from 'lucide-react';
import './styles/SectionHeader.css';

/**
 * Section title row with "See all >" link.
 *
 * @param {string} title    – e.g. "Special Deals"
 * @param {func}   onSeeAll – callback for "See all" tap
 */
export default function SectionHeader({ title, onSeeAll }) {
  return (
    <div className="section-header">
      <h2 className="section-header__title">{title}</h2>
      {onSeeAll && (
        <button className="section-header__link" onClick={onSeeAll}>
          See all <ChevronRight size={14} />
        </button>
      )}
    </div>
  );
}
