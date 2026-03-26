import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Heart, Share2, Minus, Plus, Check } from 'lucide-react';
import { getMenuItem, getRecommendations } from '../services/menuService';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useToast } from '../context/ToastContext';
import './styles/MenuItemDetail.css';

export default function MenuItemDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addToCart } = useCart();
  const { favoriteIds, toggleFavorite } = useFavorites();
  const { showToast } = useToast();

  const [item, setItem] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState(new Set());
  const [note, setNote] = useState('');
  const [adding, setAdding] = useState(false);

  /* ── Fetch item ── */
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setSelectedAddons(new Set());
    setQuantity(1);
    setNote('');

    getMenuItem(id)
      .then(({ data }) => { if (!cancelled) setItem(data); })
      .catch(() => { if (!cancelled) setError('Failed to load item. Please try again.'); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [id]);

  /* ── Fetch recommendations ── */
  useEffect(() => {
    let cancelled = false;
    getRecommendations()
      .then(({ data }) => {
        if (!cancelled) setRecommendations(data.items || data || []);
      })
      .catch(() => { /* keep empty */ });
    return () => { cancelled = true; };
  }, []);

  const toggleAddon = (addonName) => {
    setSelectedAddons((prev) => {
      const next = new Set(prev);
      if (next.has(addonName)) {
        next.delete(addonName);
      } else {
        next.add(addonName);
      }
      return next;
    });
  };

  const handleAddToCart = async () => {
    if (!item || adding) return;
    setAdding(true);
    try {
      const addons = (item.addons ?? []).filter((a) => selectedAddons.has(a.name));
      await addToCart(id, quantity, { addons, note: note.trim() });
      showToast('Added to cart');
    } catch {
      showToast('Failed to add to cart. Please try again.', { type: 'error' });
    } finally {
      setAdding(false);
    }
  };

  /* ── Loading state ── */
  if (loading) {
    return (
      <div className="mid-page">
        <div className="mid-loading">Loading…</div>
      </div>
    );
  }

  /* ── Error state ── */
  if (error || !item) {
    return (
      <div className="mid-page">
        <div className="mid-hero__overlay" style={{ position: 'relative', padding: '16px' }}>
          <button
            className="mid-hero__back"
            type="button"
            aria-label="Back"
            onClick={() => navigate(-1)}
            style={{ background: '#1e1e1e' }}
          >
            <ChevronLeft size={22} />
          </button>
        </div>
        <div className="mid-error">{error || 'Item not found.'}</div>
      </div>
    );
  }

  const isFavorited = favoriteIds.has(id);

  return (
    <div className="mid-page">
      {/* Hero Image */}
      <div className="mid-hero">
        <img
          className="mid-hero__img"
          src={item.image_url}
          alt={item.name}
        />
        <div className="mid-hero__overlay">
          <button
            className="mid-hero__back"
            type="button"
            aria-label="Back"
            onClick={() => navigate(-1)}
          >
            <ChevronLeft size={22} />
          </button>
          <div className="mid-hero__actions">
            <button
              className={`mid-hero__action-btn${isFavorited ? ' mid-hero__action-btn--fav' : ''}`}
              type="button"
              aria-label="Favorite"
              onClick={() => toggleFavorite(id)}
            >
              <Heart size={18} fill={isFavorited ? '#c59334' : 'none'} />
            </button>
            <button
              className="mid-hero__action-btn"
              type="button"
              aria-label="Share"
            >
              <Share2 size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="mid-body">
        {/* Product Info */}
        <div className="mid-product">
          <div className="mid-product__header">
            <h1 className="mid-product__name">{item.name}</h1>
            <span className="mid-product__price">฿{item.price}</span>
          </div>
          <p className="mid-product__desc">{item.description}</p>
        </div>

        <div className="mid-divider" />

        {/* Main Ingredients */}
        {(item.ingredients ?? []).length > 0 && (
          <div className="mid-ingredients">
            <h2 className="mid-section-title">Main Ingredients</h2>
            <div className="mid-chips">
              {item.ingredients.map((ing) => (
                <span key={ing} className="mid-chip">
                  {ing}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Add-ons */}
        {(item.addons ?? []).length > 0 && (
          <div className="mid-addons">
            <h2 className="mid-section-title">Add-ons</h2>
            <div className="mid-addons__list">
              {item.addons.map((addon) => (
                <div
                  key={addon.name}
                  className="mid-addon-row"
                  onClick={() => toggleAddon(addon.name)}
                >
                  <div className="mid-addon-row__left">
                    <span
                      className={`mid-addon-row__checkbox${
                        selectedAddons.has(addon.name)
                          ? ' mid-addon-row__checkbox--checked'
                          : ''
                      }`}
                    >
                      {selectedAddons.has(addon.name) && (
                        <Check size={12} strokeWidth={3} />
                      )}
                    </span>
                    <span className="mid-addon-row__name">{addon.name}</span>
                  </div>
                  <span className="mid-addon-row__price">+฿{addon.price}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Note */}
        <div className="mid-note">
          <h2 className="mid-section-title mid-section-title--note">
            Note <span className="mid-section-title__sub">(Optional)</span>
          </h2>
          <textarea
            className="mid-note__input"
            placeholder="E.g. No banana please!"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        {/* Recommended for you */}
        {recommendations.length > 0 && (
          <div className="mid-recommended">
            <h2 className="mid-section-title">Recommended for you</h2>
            <div className="mid-rec-scroll">
              {recommendations.map((rec) => {
                const recFavorited = favoriteIds.has(rec.id);
                return (
                  <div
                    key={rec.id}
                    className="mid-rec-card"
                    onClick={() => navigate(`/menu/${rec.id}`)}
                  >
                    <div className="mid-rec-card__img-wrap">
                      <img src={rec.image_url} alt={rec.name} />
                      <button
                        className={`mid-rec-card__fav${recFavorited ? ' mid-rec-card__fav--active' : ''}`}
                        type="button"
                        onClick={(e) => { e.stopPropagation(); toggleFavorite(rec.id); }}
                      >
                        <Heart size={18} fill={recFavorited ? '#c59334' : 'none'} />
                      </button>
                    </div>
                    <div className="mid-rec-card__body">
                      <div>
                        <p className="mid-rec-card__name">{rec.name}</p>
                        <p className="mid-rec-card__desc">{rec.description}</p>
                      </div>
                      <div className="mid-rec-card__footer">
                        <span className="mid-rec-card__price">฿{rec.price}</span>
                        <button
                          className="mid-rec-card__add"
                          type="button"
                          onClick={(e) => { e.stopPropagation(); addToCart(rec.id, 1); }}
                        >
                          <Plus size={10} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action Bar */}
      <div className="mid-bottom-bar">
        <div className="mid-qty">
          <button
            className="mid-qty__btn"
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          >
            <Minus size={14} />
          </button>
          <span className="mid-qty__count">{quantity}</span>
          <button
            className="mid-qty__btn"
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => q + 1)}
          >
            <Plus size={14} />
          </button>
        </div>
        <button
          className="mid-cart-btn"
          type="button"
          onClick={handleAddToCart}
          disabled={adding}
        >
          {adding ? 'Adding…' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
