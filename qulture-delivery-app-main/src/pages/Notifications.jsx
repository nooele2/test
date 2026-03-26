import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  MoreVertical,
  CheckCircle2,
  Truck,
  UtensilsCrossed,
  Star,
  Store,
  CreditCard,
  Gift,
  AlertCircle,
  XCircle,
} from 'lucide-react';
import './styles/Notifications.css';

const notificationsData = {
  today: [
    {
      id: 1,
      type: 'arrived',
      title: 'Arrived',
      time: 'Just now',
      desc: 'Your Lalamove rider has arrived at your location. Enjoy your meal!',
      Icon: CheckCircle2,
    },
    {
      id: 2,
      type: 'delivery',
      title: 'Out for delivery',
      time: '12 mins ago',
      desc: 'Your order is on the way via Lalamove rider Brandon Orange.',
      Icon: Truck,
    },
    {
      id: 3,
      type: 'preparing',
      title: 'Preparing your order',
      time: '25 mins ago',
      desc: 'The kitchen is now preparing your delicious meal from Burger King.',
      Icon: UtensilsCrossed,
    },
    {
      id: 4,
      type: 'points-earned',
      title: 'Points Earned!',
      time: '1 hour ago',
      desc: "You've earned 50 loyalty points from your last order. Keep ordering to redeem rewards!",
      Icon: Star,
    },
  ],
  yesterday: [
    {
      id: 5,
      type: 'restaurant',
      title: 'Restaurant Confirmation',
      time: 'Yesterday\n19:42',
      desc: 'Waiting for The Pasta House to confirm your order details.',
      Icon: Store,
    },
    {
      id: 6,
      type: 'payment-success',
      title: 'Payment Successful',
      time: 'Yesterday\n19:40',
      desc: 'Transaction of $42.50 was successful. Your order is being processed.',
      Icon: CreditCard,
    },
    {
      id: 7,
      type: 'points-redeemed',
      title: 'Points Redeemed',
      time: 'Yesterday\n14:15',
      desc: 'You used 500 points for a $5 discount on your lunch order.',
      Icon: Gift,
    },
    {
      id: 8,
      type: 'payment-failed',
      title: 'Payment Failed',
      time: 'Yesterday\n12:30',
      desc: 'Your payment of $12.00 failed. Please check your card details or try another method.',
      Icon: AlertCircle,
    },
    {
      id: 9,
      type: 'cancelled',
      title: 'Order Cancelled',
      time: 'Yesterday\n12:35',
      desc: 'Order #FD-1029 was cancelled. Refund will be processed within 3-5 business days.',
      Icon: XCircle,
    },
  ],
};

function NotificationCard({ notification }) {
  const { type, title, time, desc, Icon } = notification;

  return (
    <div className="notif-card">
      <div className={`notif-card__icon notif-card__icon--${type}`}>
        <Icon size={20} />
      </div>
      <div className="notif-card__body">
        <div className="notif-card__header">
          <span className="notif-card__title">{title}</span>
          <span className="notif-card__time">
            {time.split('\n').map((line, i) => (
              <span key={i}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </span>
        </div>
        <p className="notif-card__desc">{desc}</p>
      </div>
    </div>
  );
}

export default function Notifications() {
  const navigate = useNavigate();

  return (
    <div className="notif-page">
      {/* Nav Bar */}
      <nav className="notif-navbar">
        <button
          type="button"
          aria-label="Back"
          className="notif-navbar__back"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft size={24} />
        </button>
        <span className="notif-navbar__title">Notifications</span>
        <button
          className="notif-navbar__menu"
          aria-label="Notifications menu"
          onClick={() => {
            // TODO: Implement notifications menu action
          }}
        >
          <MoreVertical size={24} />
        </button>
      </nav>

      {/* Today Section */}
      <div className="notif-section-header">
        <span className="notif-section-header__title">Today</span>
        <button className="notif-section-header__action" disabled>Mark all as read</button>
      </div>

      <div className="notif-list">
        {notificationsData.today.map((n) => (
          <NotificationCard key={n.id} notification={n} />
        ))}
      </div>

      {/* Divider */}
      <div className="notif-divider" />

      {/* Yesterday Section */}
      <p className="notif-section-date">Yesterday</p>

      <div className="notif-list">
        {notificationsData.yesterday.map((n) => (
          <NotificationCard key={n.id} notification={n} />
        ))}
      </div>
    </div>
  );
}
