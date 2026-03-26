import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './styles/More.css';

const accountItems = [
  { label: 'Account', to: '/account' },
  { label: 'Address', to: '/address' },
];

const generalItems = [
  { label: 'Rewards', to: '/rewards' },
  { label: 'My Favorites', to: '/favorites' },
  { label: 'Dietary Preferences', to: '/dietary' },
  { label: 'Language', to: '/language' },
];

const supportItems = [
  { label: 'Help Centre', to: '/chat' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Terms & Conditions', to: '/terms-conditions' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
];

function SettingsRow({ label, to, navigate }) {
  return (
    <button
      className="more-row"
      type="button"
      onClick={() => to && navigate(to)}
    >
      <span className="more-row__label">{label}</span>
      <span className="more-row__chevron">
        <ChevronRight size={18} />
      </span>
    </button>
  );
}

export default function More() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate('/', { replace: true });
  };

  return (
    <div className="more-page">
      {/* Nav Bar */}
      <div className="more-navbar">
        <button
          className="more-navbar__back"
          type="button"
          aria-label="Back"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft size={24} />
        </button>
        <span className="more-navbar__title">Setting</span>
      </div>

      {/* Body */}
      <div className="more-body">
        {/* User */}
        <div className="more-user">
          {user?.avatar_url ? (
            <img className="more-user__avatar" src={user.avatar_url} alt={user.name} />
          ) : (
            <div className="more-user__avatar more-user__avatar--placeholder">
              <User size={28} />
            </div>
          )}
          <p className="more-user__name">{user?.name || 'My Account'}</p>
        </div>

        {/* Account Management */}
        <div className="more-section">
          <h3 className="more-section__title">Account Management</h3>
          {accountItems.map((item) => (
            <SettingsRow key={item.label} {...item} navigate={navigate} />
          ))}
        </div>

        {/* General */}
        <div className="more-section">
          <h3 className="more-section__title">General</h3>
          {generalItems.map((item) => (
            <SettingsRow key={item.label} {...item} navigate={navigate} />
          ))}
        </div>

        {/* Support */}
        <div className="more-section">
          <h3 className="more-section__title">Support</h3>
          {supportItems.map((item) => (
            <SettingsRow key={item.label} {...item} navigate={navigate} />
          ))}
        </div>

        {/* Logout */}
        <button
          className="more-logout-btn"
          type="button"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
