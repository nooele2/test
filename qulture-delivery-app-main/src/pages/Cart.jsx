import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, MapPin, Minus, Plus, Clock, Phone, Star, Heart, Tag } from 'lucide-react';
import { useBranch } from '../context/BranchContext';
import smokedSalmonToast from '../assets/smoked-salmon-toast.png';
import blackenedSalmon from '../assets/blackened-salmon.png';
import oatmealBowl from '../assets/oatmeal-bowl.png';
import salmonPlate from '../assets/salmon-plate.png';
import './styles/Cart.css';

const initialItems = [
  {
    id: 1,
    name: 'Smoked Salmon and Cream Cheese Toast',
    desc: '2 whole wheat toast with cream cheese and smoked salmon on top',
    price: 100,
    qty: 1,
    img: smokedSalmonToast,
  },
  {
    id: 2,
    name: 'Smoked Salmon and Cream Cheese Toast',
    desc: '2 whole wheat toast with cream cheese and smoked salmon on top',
    price: 100,
    qty: 1,
    img: smokedSalmonToast,
  },
];

const recommended = [
  {
    id: 10,
    name: 'Oatmeal Bowl',
    desc: 'Fresh mixed berries blend with yogurt along with a garnish of strawberries, bananas, blueberries, and granola',
    price: 180,
    img: oatmealBowl,
  },
  {
    id: 11,
    name: 'Smoked Salmon and Cream Cheese Toast',
    desc: '2 whole wheat toast with cream cheese and smoked salmon on top',
    price: 200,
    img: smokedSalmonToast,
  },
  {
    id: 12,
    name: 'Blackened Stuffed Salmon with Cajun Cream Sauce',
    desc: '2 whole wheat toast with cream cheese and smoked salmon on top',
    price: 390,
    img: blackenedSalmon,
  },
];

function FoodCard({ item }) {
  return (
    <div className="cart-food-card">
      <div className="cart-food-card__image-wrap">
        <img src={item.img} alt={item.name} />
        <button className="cart-food-card__heart">
          <Heart size={18} />
        </button>
      </div>
      <div className="cart-food-card__body">
        <div>
          <p className="cart-food-card__name">{item.name}</p>
          <p className="cart-food-card__desc">{item.desc}</p>
        </div>
        <div className="cart-food-card__footer">
          <span className="cart-food-card__price">฿{item.price}</span>
          <button className="cart-food-card__add">
            <Plus size={10} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Cart() {
  const navigate = useNavigate();
  const { selectedBranch } = useBranch();
  const [deliveryMode, setDeliveryMode] = useState('pickup');
  const [items, setItems] = useState(initialItems);

  const updateQty = (id, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const subtotal = 31.49;
  const pointDiscount = 5.0;
  const taxFees = 2.85;
  const total = 29.34;

  return (
    <div className="cart-page">
      {/* Nav Bar */}
      <div className="cart-navbar">
        <button className="cart-navbar__back" onClick={() => navigate(-1)}>
          <ChevronLeft size={24} />
        </button>
        <span className="cart-navbar__title">Your Cart</span>
      </div>

      {/* Branch Location */}
      <div className="cart-branch">
        <div className="cart-branch__icon">
          <MapPin size={24} />
        </div>
        <div className="cart-branch__info">
          <p className="cart-branch__label">Current Branch</p>
          <p className="cart-branch__name">{selectedBranch?.name ?? '—'}</p>
        </div>
        <button className="cart-branch__edit">Edit</button>
      </div>

      {/* Delivery / Pick-up Toggle */}
      <div className="cart-toggle">
        <button
          className={`cart-toggle__btn${deliveryMode === 'delivery' ? ' cart-toggle__btn--active' : ''}`}
          onClick={() => setDeliveryMode('delivery')}
        >
          Delivery
        </button>
        <button
          className={`cart-toggle__btn${deliveryMode === 'pickup' ? ' cart-toggle__btn--active' : ''}`}
          onClick={() => setDeliveryMode('pickup')}
        >
          Pick-up
        </button>
      </div>

      {/* Details Section */}
      <h2 className="cart-section-title">
        {deliveryMode === 'delivery' ? 'Delivery Details' : 'Pick-Up Details'}
      </h2>

      <div className="cart-details">
        <div className="cart-detail-card">
          <div className="cart-detail-card__left">
            <div className="cart-detail-card__icon">
              <Clock size={20} />
            </div>
            <div className="cart-detail-card__text">
              <span className="cart-detail-card__value">Today, 12:45 PM</span>
              <span className="cart-detail-card__label">Estimated Pick-up Time</span>
            </div>
          </div>
        </div>

        <div className="cart-detail-card">
          <div className="cart-detail-card__left">
            <div className="cart-detail-card__icon">
              <Phone size={18} />
            </div>
            <div className="cart-detail-card__text">
              <span className="cart-detail-card__value">(+66) 0618842063</span>
              <span className="cart-detail-card__label">Customer Contact</span>
            </div>
          </div>
          <button className="cart-detail-card__edit">Edit</button>
        </div>
      </div>

      {/* Items */}
      <div className="cart-items-header">
        <h2 className="cart-items-header__title">
          Items <span>({items.length})</span>
        </h2>
        <button className="cart-items-header__add">Add More</button>
      </div>

      <div className="cart-items-list">
        {items.map((item) => (
          <div key={item.id} className="cart-item">
            <img className="cart-item__image" src={item.img} alt={item.name} />
            <div className="cart-item__content">
              <div className="cart-item__top">
                <div className="cart-item__info">
                  <p className="cart-item__name">{item.name}</p>
                  <p className="cart-item__desc">{item.desc}</p>
                </div>
                <button className="cart-item__edit">Edit</button>
              </div>
              <div className="cart-item__bottom">
                <span className="cart-item__price">฿{item.price}</span>
                <div className="cart-qty">
                  <button className="cart-qty__btn" onClick={() => updateQty(item.id, -1)}>
                    <Minus size={12} />
                  </button>
                  <span className="cart-qty__count">{item.qty}</span>
                  <button className="cart-qty__btn" onClick={() => updateQty(item.id, 1)}>
                    <Plus size={12} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Promo Code */}
      <div className="cart-promo">
        <div className="cart-promo__input-wrap">
          <Tag size={16} />
          <input className="cart-promo__input" type="text" placeholder="Promo code" />
        </div>
        <button className="cart-promo__btn">Apply</button>
      </div>

      {/* Loyalty Points */}
      <div className="cart-loyalty">
        <div className="cart-loyalty__header">
          <div className="cart-loyalty__header-left">
            <span className="cart-loyalty__star">
              <Star size={20} />
            </span>
            <span className="cart-loyalty__title">Loyalty Points</span>
          </div>
          <span className="cart-loyalty__points">2,450 pts</span>
        </div>
        <p className="cart-loyalty__desc">Redeem points for a discount on your order</p>
        <div className="cart-loyalty__slider">
          <div className="cart-loyalty__slider-fill">
            <div className="cart-loyalty__slider-handle" />
          </div>
        </div>
        <div className="cart-loyalty__labels">
          <span className="cart-loyalty__label">0 Pts</span>
          <span className="cart-loyalty__label cart-loyalty__label--active">
            Redeeming 1,500 Pts (-฿5.00)
          </span>
          <span className="cart-loyalty__label">2,450 Pts</span>
        </div>
      </div>

      {/* Recommended */}
      <div className="cart-recommended">
        <h2 className="cart-recommended__title">Recommended for you</h2>
        <div className="cart-recommended__scroll">
          {recommended.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </div>

      {/* Price Summary */}
      <div className="cart-summary">
        <div className="cart-summary__row cart-summary__row--default">
          <span>Subtotal</span>
          <span>฿{subtotal.toFixed(2)}</span>
        </div>
        <div className="cart-summary__row cart-summary__row--discount">
          <span>Point Discount</span>
          <span>-฿{pointDiscount.toFixed(2)}</span>
        </div>
        <div className="cart-summary__row cart-summary__row--default">
          <span>Tax &amp; Fees</span>
          <span>฿{taxFees.toFixed(2)}</span>
        </div>
        <div className="cart-summary__divider" />
        <div className="cart-summary__total">
          <span className="cart-summary__total-label">Total</span>
          <span className="cart-summary__total-value">฿{total.toFixed(2)}</span>
        </div>
      </div>

      {/* Checkout */}
      <button className="cart-checkout">
        <span className="cart-checkout__label">Check Out</span>
      </button>
    </div>
  );
}
