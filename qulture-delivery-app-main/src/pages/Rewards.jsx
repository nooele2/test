import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ShoppingBag, Ticket, Truck, Lock, Star } from 'lucide-react';
import './styles/Rewards.css';

const pointsData = {
  remaining: 2450,
  tier: 'Standard',
  current: 1850,
  target: 2400,
  nextTier: 'VIP',
  ptsUntilNext: 550,
};

const earnUseCards = [
  {
    id: 1,
    icon: 'bag',
    title: 'Earn 1 pt per $1',
    desc: 'On all food and drink orders over $5',
  },
  {
    id: 2,
    icon: 'ticket',
    title: 'Redeem 500 pts',
    desc: 'Get an instant discount at checkout',
  },
];

const coupons = [
  {
    id: 1,
    type: 'amount',
    value: '$10',
    label: 'OFF',
    title: '$10 Off Total Order',
    desc: 'Min. spend $30 • Valid until Dec 31',
    code: 'HOLIDAY10',
    locked: false,
  },
  {
    id: 2,
    type: 'delivery',
    title: 'Free Delivery Reward',
    desc: 'No Min. spend • Valid until Jan 15',
    code: 'FREEDEL',
    locked: false,
  },
  {
    id: 3,
    type: 'delivery',
    title: 'Free Delivery Reward',
    desc: 'No Min. spend • Valid until Jan 15',
    code: 'FREEDEL',
    locked: false,
  },
  {
    id: 4,
    type: 'percent',
    value: '20%',
    label: 'OFF',
    title: 'Level Up Bonus',
    desc: 'Unlock at Platinum Level',
    code: null,
    locked: true,
  },
];

/* ── Inline helpers ── */

function PointsCard({ data }) {
  const progress = (data.current / data.target) * 100;

  return (
    <div className="rewards-points-card">
      <div className="rewards-points-card__top">
        <span className="rewards-points-card__label">Remaining Points</span>
        <span className="rewards-points-card__tier">
          <Star size={12} fill="#c59334" stroke="#c59334" />
          {data.tier}
        </span>
      </div>

      <p className="rewards-points-card__value">
        {data.remaining.toLocaleString()}
        <span className="rewards-points-card__unit"> pts</span>
      </p>

      <div className="rewards-points-card__bottom">
        <span className="rewards-points-card__until">
          {data.ptsUntilNext} pts until {data.nextTier}
        </span>
        <span className="rewards-points-card__ratio">
          {data.current.toLocaleString()} / {data.target.toLocaleString()}
        </span>
      </div>

      <div className="rewards-progress">
        <div
          className="rewards-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

function EarnCard({ icon, title, desc }) {
  const Icon = icon === 'bag' ? ShoppingBag : Ticket;
  return (
    <div className="rewards-earn-card">
      <div className="rewards-earn-card__icon">
        <Icon size={22} />
      </div>
      <p className="rewards-earn-card__title">{title}</p>
      <p className="rewards-earn-card__desc">{desc}</p>
    </div>
  );
}

function CouponCard({ coupon }) {
  const isDelivery = coupon.type === 'delivery';
  const isLocked = coupon.locked;

  return (
    <div className={`rewards-coupon${isLocked ? ' rewards-coupon--locked' : ''}`}>
      {/* Left accent */}
      <div
        className={`rewards-coupon__accent${
          isLocked ? ' rewards-coupon__accent--locked' : ''
        }${isDelivery ? ' rewards-coupon__accent--delivery' : ''}`}
      >
        {isDelivery ? (
          <Truck size={24} />
        ) : (
          <>
            <span className="rewards-coupon__accent-value">{coupon.value}</span>
            <span className="rewards-coupon__accent-label">{coupon.label}</span>
          </>
        )}
      </div>

      {/* Right body */}
      <div className="rewards-coupon__body">
        <p className="rewards-coupon__title">{coupon.title}</p>
        <p className="rewards-coupon__desc">{coupon.desc}</p>

        <div className="rewards-coupon__footer">
          {coupon.code && (
            <span className="rewards-coupon__code">CODE: {coupon.code}</span>
          )}
          {isLocked && (
            <span className="rewards-coupon__lock">
              <Lock size={14} />
            </span>
          )}
          <button
            className={`rewards-coupon__btn${
              isLocked ? ' rewards-coupon__btn--locked' : ''
            }`}
            type="button"
          >
            {isLocked ? 'Collect' : 'Use Now'}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Main Page ── */

export default function Rewards() {
  const navigate = useNavigate();

  return (
    <div className="rewards-page">
      {/* Nav Bar */}
      <div className="rewards-navbar">
        <button
          className="rewards-navbar__back"
          type="button"
          aria-label="Back"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft size={24} />
        </button>
        <span className="rewards-navbar__title">Rewards</span>
      </div>

      {/* Scrollable Content */}
      <div className="rewards-content">
        {/* Points Card */}
        <PointsCard data={pointsData} />

        {/* How to earn & use */}
        <h3 className="rewards-section__title">How to earn &amp; use</h3>
        <div className="rewards-earn-row scrollbar-hide">
          {earnUseCards.map((card) => (
            <EarnCard key={card.id} icon={card.icon} title={card.title} desc={card.desc} />
          ))}
        </div>

        {/* Available Coupons */}
        <h3 className="rewards-section__title">Available Coupons</h3>
        <div className="rewards-coupons">
          {coupons.map((coupon) => (
            <CouponCard key={coupon.id} coupon={coupon} />
          ))}
        </div>
      </div>
    </div>
  );
}
