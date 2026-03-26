import { useState, useEffect, useRef, useCallback } from 'react';
import './styles/HeroBanner.css';

const FALLBACK_IMAGE =
  'https://www.shutterstock.com/shutterstock/photos/2059817444/display_1500/stock-vector-no-image-available-photo-coming-soon-illustration-vector-2059817444.jpg';

const AUTOPLAY_INTERVAL = 5000;

/**
 * Dark promotional hero banner carousel.
 *
 * @param {array|object} promos  – single promo or array of { title, label, price, image_url }
 * @param {func}         onOrder – called when "Order Now" is tapped
 */
export default function HeroBanner({ promos, promo, onOrder }) {
  // Accept either `promos` (array) or legacy `promo` (single object)
  const slides = Array.isArray(promos) ? promos : promo ? [promo] : [];
  const [active, setActive] = useState(0);
  const timerRef = useRef(null);
  const touchStartRef = useRef(null);

  const count = slides.length;

  /* ── Auto-play ── */
  const startTimer = useCallback(() => {
    if (count <= 1) return;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % count);
    }, AUTOPLAY_INTERVAL);
  }, [count]);

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, [startTimer]);

  /* ── Touch swipe ── */
  const handleTouchStart = (e) => {
    clearInterval(timerRef.current);
    touchStartRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartRef.current === null) return;
    const diff = touchStartRef.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      setActive((prev) =>
        diff > 0 ? (prev + 1) % count : (prev - 1 + count) % count
      );
    }
    touchStartRef.current = null;
    startTimer();
  };

  if (count === 0) return null;

  const current = slides[active];

  return (
    <div
      className="hero-banner"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Left: food image */}
      <div className="hero-banner__image-panel">
        <img
          src={current.image_url || FALLBACK_IMAGE}
          alt={current.title}
          className="hero-banner__image"
          onError={(e) => { e.target.src = FALLBACK_IMAGE; }}
        />
        {/* Gradient that blends image into the dark right panel */}
        <div className="hero-banner__blend" />
      </div>

      {/* Right: text content */}
      <div className="hero-banner__content">
        {(current.label || current.subtitle) && (
          <p className="hero-banner__label">{current.label || current.subtitle}</p>
        )}
        <h1 className="hero-banner__title">{current.title}</h1>
        <p className="hero-banner__price">{current.price} ฿</p>
        <button onClick={onOrder} className="hero-banner__cta">
          {current.cta_text || 'Order Now'}
        </button>
      </div>

      {/* Dot indicators */}
      {count > 1 && (
        <div className="hero-banner__dots">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`hero-banner__dot ${i === active ? 'hero-banner__dot--active' : ''}`}
              onClick={() => { setActive(i); startTimer(); }}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
