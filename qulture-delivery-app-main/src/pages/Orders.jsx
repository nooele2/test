import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import smokedSalmonToast from '../assets/smoked-salmon-toast.png';
import './styles/Orders.css';

const ordersData = {
  progress: [
    {
      id: 'ORD-9012',
      timestamp: 'Today At 12:30 PM',
      status: 'In Progress',
      date: '26 Feb, 2026',
      itemCount: 1,
      itemName: '1 x Smoked Salmon and Cream Cheese Toast',
      total: '18.50',
      img: smokedSalmonToast,
    },
  ],
  completed: [
    {
      id: 'ORD-8829',
      timestamp: 'Yesterday At 7:30 PM',
      status: 'Completed',
      date: '24 Feb, 2023',
      itemCount: 2,
      itemName: '2 x Smoked Salmon and Cream Cheese Toast',
      total: '32.40',
      img: smokedSalmonToast,
    },
    {
      id: 'ORD-8829',
      timestamp: 'Yesterday At 7:30 PM',
      status: 'Completed',
      date: '24 Feb, 2023',
      itemCount: 2,
      itemName: '2 x Smoked Salmon and Cream Cheese Toast',
      total: '32.40',
      img: smokedSalmonToast,
    },
  ],
  cancelled: [],
};

function OrderCard({ order, tab }) {
  const badgeClass =
    tab === 'completed'
      ? 'order-card__badge--completed'
      : tab === 'cancelled'
        ? 'order-card__badge--cancelled'
        : 'order-card__badge--in-progress';

  return (
    <div className="order-card">
      {/* Header: Timestamp + Order ID + Badge */}
      <div className="order-card__header">
        <div className="order-card__header-left">
          <span className="order-card__timestamp">{order.timestamp}</span>
          <span className="order-card__order-id">Order #{order.id}</span>
        </div>
        <span className={`order-card__badge ${badgeClass}`}>
          {order.status}
        </span>
      </div>

      {/* Food Tile */}
      <div className="order-card__tile">
        <div className="order-card__image-wrapper">
          <img src={order.img} alt={order.itemName} className="order-card__image" />
        </div>
        <div className="order-card__tile-info">
          <p className="order-card__tile-meta">
            {order.date} • {order.itemCount} {order.itemCount === 1 ? 'item' : 'items'}
          </p>
          <p className="order-card__tile-name">{order.itemName}</p>
        </div>
      </div>

      {/* Footer: Total Price + Action Button */}
      <div className="order-card__footer">
        <div className="order-card__price-block">
          <span className="order-card__price-label">Total Price</span>
          <span className="order-card__price">
            <span className="order-card__price-currency">฿</span>{order.total}
          </span>
        </div>
        {tab === 'completed' && (
          <button className="order-card__btn--reorder">Reorder</button>
        )}
        {tab === 'progress' && (
          <button className="order-card__btn--track">Track Order</button>
        )}
      </div>
    </div>
  );
}

export default function Orders() {
  const [activeTab, setActiveTab] = useState('completed');
  const navigate = useNavigate();

  const tabs = [
    { key: 'progress', label: 'In Progress' },
    { key: 'completed', label: 'Completed' },
    { key: 'cancelled', label: 'Cancelled' },
  ];

  const currentOrders = ordersData[activeTab] || [];

  return (
    <div className="orders-page">
      {/* Simple Nav Bar */}
      <nav className="orders-navbar">
        <button className="orders-navbar__back" onClick={() => navigate(-1)}>
          <ChevronLeft size={24} />
        </button>
        <span className="orders-navbar__title">Orders</span>
      </nav>

      {/* Tabs */}
      <div className="orders-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`orders-tab${activeTab === tab.key ? ' orders-tab--active' : ''}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Order Cards */}
      {currentOrders.length > 0 ? (
        <div className="orders-list">
          {currentOrders.map((order, index) => (
            <OrderCard key={`${order.id}-${index}`} order={order} tab={activeTab} />
          ))}
        </div>
      ) : (
        <div className="orders-empty">
          <p className="orders-empty__text">No {tabs.find(t => t.key === activeTab)?.label.toLowerCase()} orders</p>
        </div>
      )}
    </div>
  );
}
