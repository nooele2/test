import { useNavigate, useParams } from 'react-router-dom';
import {
  ChevronLeft,
  ShoppingBag,
  Bike,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Pencil,
  Truck,
  MessageSquare,
} from 'lucide-react';
import mapPattaya from '../assets/map-pattaya.png';
import './styles/OrderTracking.css';

const trackingData = {
  orderId: 'ORD-8829',
  status: 'Rider is nearby',
  etaMinutes: 12,
  etaTime: 'ETA 12:45 PM',
  address:
    'Thd Rivera 29/1108 Second Road Muang Pattaya, Bang Lamung District, Chon Buri 20150',
  yourPhone: '(+66)0618844063',
  deliveryFee: 5.0,
  restaurantName: 'Qulture Lounge and Bar Pattaya',
};

export default function OrderTracking() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="ot-page">
      {/* Nav Bar */}
      <div className="ot-navbar">
        <button
          className="ot-navbar__back"
          type="button"
          aria-label="Back"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft size={24} />
        </button>
        <span className="ot-navbar__title">Order Details</span>
      </div>

      {/* Map Area */}
      <div className="ot-map">
        <img
          className="ot-map__img"
          src={mapPattaya}
          alt="Map showing delivery area in Pattaya"
        />

        {/* User Marker */}
        <div className="ot-map__marker ot-map__marker--user">
          <div className="ot-map__marker-icon ot-map__marker-icon--user">
            <MapPin size={16} />
          </div>
        </div>

        {/* Rider Marker */}
        <div className="ot-map__marker ot-map__marker--rider">
          <div className="ot-map__marker-icon ot-map__marker-icon--rider">
            <Bike size={18} />
          </div>
          <span className="ot-map__marker-label">RIDER</span>
        </div>

      </div>

      {/* Body */}
      <div className="ot-body">
        {/* Order Info */}
        <div className="ot-order-info">
          <div className="ot-order-info__left">
            <p className="ot-order-info__id">Order #{trackingData.orderId}</p>
            <p className="ot-order-info__status">{trackingData.status}</p>
          </div>
          <div className="ot-order-info__right">
            <div className="ot-order-info__eta-badge">
              <Clock size={14} />
              {trackingData.etaMinutes} min
            </div>
            <span className="ot-order-info__eta-time">{trackingData.etaTime}</span>
          </div>
        </div>

        {/* Progress Tracker */}
        <div className="ot-progress">
          <div className="ot-progress__step ot-progress__step--completed">
            <ShoppingBag size={18} />
          </div>
          <div className="ot-progress__line ot-progress__line--filled" />
          <div className="ot-progress__step ot-progress__step--active">
            <Bike size={18} />
          </div>
          <div className="ot-progress__line ot-progress__line--empty" />
          <div className="ot-progress__step ot-progress__step--pending">
            <CheckCircle2 size={18} />
          </div>
        </div>

        {/* Notify Buttons */}
        <div className="ot-notify">
          <p className="ot-notify__label">Notify each status in:</p>
          <div className="ot-notify__buttons">
            <button className="ot-notify__btn" type="button">
              <svg className="ot-notify__btn-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .346-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .347-.281.63-.63.63h-2.386a.63.63 0 0 1-.63-.63V9.863c0-.346.282-.63.63-.63h2.386zm-3.855 0c.348 0 .63.285.63.631v3.016a.63.63 0 0 1-1.26 0V9.863c0-.346.282-.631.63-.631zm-2.333 0a.63.63 0 0 1 .63.631v3.016a.63.63 0 0 1-.63.63.63.63 0 0 1-.525-.281l-1.894-2.503v2.154a.63.63 0 0 1-1.26 0V9.863a.63.63 0 0 1 .63-.631.63.63 0 0 1 .526.281l1.893 2.504V9.863c0-.346.283-.631.63-.631zM8.869 9.863c.349 0 .63.285.63.631v2.385H7.614V9.863a.63.63 0 0 1 .63-.631.63.63 0 0 1 .63.631v1.754h-.63v.63h1.255a.63.63 0 0 1-.63.63H7.614a.63.63 0 0 1-.63-.63V9.863c0-.346.282-.631.63-.631h1.255zM12 2C6.48 2 2 6.48 2 12c0 5.52 4.48 10 10 10s10-4.48 10-10c0-5.52-4.48-10-10-10zm0 18.5c-4.687 0-8.5-3.813-8.5-8.5S7.313 3.5 12 3.5s8.5 3.813 8.5 8.5-3.813 8.5-8.5 8.5z" />
              </svg>
              LINE
            </button>
            <button className="ot-notify__btn" type="button">
              <svg className="ot-notify__btn-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
              </svg>
              WhatsApp
            </button>
          </div>
        </div>

        {/* Your Address Card */}
        <div className="ot-address-card">
          <div className="ot-address-card__icon">
            <MapPin size={18} />
          </div>
          <div className="ot-address-card__body">
            <p className="ot-address-card__label">Your Address</p>
            <p className="ot-address-card__text">{trackingData.address}</p>
          </div>
        </div>

        {/* Your Contact Card */}
        <div className="ot-contact-card">
          <div className="ot-contact-card__icon">
            <Phone size={16} />
          </div>
          <div className="ot-contact-card__body">
            <p className="ot-contact-card__label">Your Contact</p>
            <p className="ot-contact-card__value">{trackingData.yourPhone}</p>
          </div>
          <button
            className="ot-contact-card__action"
            type="button"
            aria-label="Edit your contact"
          >
            <Pencil size={16} />
          </button>
        </div>

        {/* Delivery Fee Row */}
        <div className="ot-fee-row">
          <div className="ot-fee-row__icon">
            <Truck size={18} />
          </div>
          <span className="ot-fee-row__label">Delivery Fee</span>
          <span className="ot-fee-row__amount">
            ฿{trackingData.deliveryFee.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="ot-bottom-bar">
        <button
          className="ot-bottom-bar__chat"
          type="button"
          aria-label="Chat"
          onClick={() => navigate('/chat')}
        >
          <MessageSquare size={20} />
        </button>
        <button className="ot-bottom-bar__contact" type="button">
          <Phone size={18} />
          Contact Rider
        </button>
      </div>
    </div>
  );
}
