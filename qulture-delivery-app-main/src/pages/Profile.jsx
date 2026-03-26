import { useNavigate } from 'react-router-dom';
import { ChevronRight, LogOut, User, MapPin, CreditCard, Heart, Leaf, Globe, Bell, Moon, HelpCircle, Info, FileText, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const accountItems = [
  { icon: User, label: 'Account', to: '/profile/account' },
  { icon: MapPin, label: 'Address', to: '/profile/address' },
  { icon: CreditCard, label: 'Bank Account & Cards', to: '/profile/bank' },
];

const generalItems = [
  { icon: Heart, label: 'My Favorites', to: '/favorites' },
  { icon: Leaf, label: 'Dietary Preferences', to: '/dietary' },
  { icon: Globe, label: 'Language', value: 'English' },
  { icon: Bell, label: 'Notifications', to: '/notifications' },
  { icon: Moon, label: 'Appearance', value: 'Dark' },
];

const supportItems = [
  { icon: HelpCircle, label: 'Help Centre', to: '/help' },
  { icon: Info, label: 'About', to: '/about' },
  { icon: FileText, label: 'FAQ', to: '/faq' },
  { icon: Shield, label: 'Terms & Privacy', to: '/terms' },
];

function SettingsItem({ icon: Icon, label, value }) {
  return (
    <button className="flex items-center gap-3 w-full py-3 border-0 bg-transparent text-left">
      <div className="w-9 h-9 bg-surface-light rounded-xl flex items-center justify-center shrink-0">
        <Icon size={16} className="text-[#888]" />
      </div>
      <span className="flex-1 text-sm text-white/80">{label}</span>
      {value && <span className="text-xs text-[#888] mr-1">{value}</span>}
      <ChevronRight size={16} className="text-[#666]" />
    </button>
  );
}

export default function Profile() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate('/', { replace: true });
  };

  return (
    <div className="bg-bg min-h-screen">
      {/* Profile Card */}
      <div className="pt-8 pb-5 flex flex-col items-center">
        <div className="relative mb-3">
          <div className="w-20 h-20 rounded-full bg-surface overflow-hidden">
            {user?.avatar_url ? (
              <img src={user.avatar_url} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-surface-light flex items-center justify-center">
                <User size={32} className="text-[#888]" />
              </div>
            )}
          </div>
        </div>
        <h2 className="text-base font-semibold text-white">{user?.name || 'My Account'}</h2>
        <p className="text-xs text-[#888] mt-0.5">{user?.email || ''}</p>
      </div>

      {/* Account Management */}
      <div className="px-5">
        <h3 className="text-xs font-semibold text-[#666] uppercase tracking-wider mb-1">
          Account Management
        </h3>
        <div>
          {accountItems.map((item) => (
            <SettingsItem key={item.label} {...item} />
          ))}
        </div>
      </div>

      {/* General */}
      <div className="px-5 mt-5">
        <h3 className="text-xs font-semibold text-[#666] uppercase tracking-wider mb-1">
          General
        </h3>
        <div>
          {generalItems.map((item) => (
            <SettingsItem key={item.label} {...item} />
          ))}
        </div>
      </div>

      {/* Support */}
      <div className="px-5 mt-5">
        <h3 className="text-xs font-semibold text-[#666] uppercase tracking-wider mb-1">
          Support
        </h3>
        <div>
          {supportItems.map((item) => (
            <SettingsItem key={item.label} {...item} />
          ))}
        </div>
      </div>

      {/* Logout */}
      <div className="px-5 mt-6 pb-6">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full border border-red-500/20 bg-red-500/10 text-red-400 font-semibold text-sm"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </div>
  );
}
