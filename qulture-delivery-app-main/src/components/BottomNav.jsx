import { NavLink } from 'react-router-dom';
import { Home, BookOpen, Clock, ShoppingBag, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './styles/BottomNav.css';

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/menu', icon: BookOpen, label: 'Menu' },
  { to: '/orders', icon: Clock, label: 'Orders' },
  { to: '/cart', icon: ShoppingBag, label: 'Cart', badge: 'cart' },
  { to: '/more', icon: Menu, label: 'More' },
];

export default function BottomNav() {
  const { cartCount } = useCart();

  return (
    <nav className="bottom-nav">
      <div className="bottom-nav__inner">
        {navItems.map(({ to, icon: Icon, label, badge }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `bottom-nav__link ${isActive ? 'bottom-nav__link--active' : ''}`
            }
          >
            <span className="bottom-nav__icon-wrap">
              <Icon size={22} strokeWidth={1.8} />
              {badge === 'cart' && cartCount > 0 && (
                <span className="bottom-nav__badge">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </span>
            <span className="bottom-nav__label">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
