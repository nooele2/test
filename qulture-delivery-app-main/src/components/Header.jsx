import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Bell, MapPin, Check } from 'lucide-react';
import { useBranch } from '../context/BranchContext';
import './styles/Header.css';

export default function Header({ notificationCount = 0 }) {
  const navigate = useNavigate();
  const { branches, selectedBranch, selectBranch } = useBranch();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return;
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('touchstart', handleClick);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('touchstart', handleClick);
    };
  }, [isOpen]);

  const handleSelect = (branch) => {
    selectBranch(branch);
    setIsOpen(false);
  };

  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__branch" ref={dropdownRef}>
          <div className="header__location-label">
            <MapPin size={14} />
            <p className="header__location-text">Current Branch</p>
          </div>
          <button
            className="header__branch-btn"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-haspopup="listbox"
            aria-expanded={isOpen}
          >
            <span className="header__branch-name">
              {selectedBranch?.short_name ?? '—'}
            </span>
            <ChevronDown
              size={14}
              className={`header__branch-chevron${isOpen ? ' header__branch-chevron--open' : ''}`}
            />
          </button>

          {isOpen && branches.length > 0 && (
            <div className="header__branch-dropdown" role="listbox">
              {branches.map((branch) => (
                <button
                  key={branch.id}
                  role="option"
                  aria-selected={branch.id === selectedBranch?.id}
                  className={`header__branch-option${
                    branch.id === selectedBranch?.id
                      ? ' header__branch-option--active'
                      : ''
                  }`}
                  onClick={() => handleSelect(branch)}
                >
                  <span>{branch.name}</span>
                  {branch.id === selectedBranch?.id && <Check size={14} />}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          className="header__bell-btn"
          aria-label="Notifications"
          onClick={() => navigate('/notifications')}
        >
          <Bell size={22} strokeWidth={1.5} />
          {notificationCount > 0 && (
            <span className="header__bell-badge">
              {notificationCount > 99 ? '99+' : notificationCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
