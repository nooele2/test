import { useState } from 'react';
import { Heart, Plus } from 'lucide-react';
import './styles/ProductCard.css';

const FALLBACK_IMAGE =
  'https://www.shutterstock.com/shutterstock/photos/2059817444/display_1500/stock-vector-no-image-available-photo-coming-soon-illustration-vector-2059817444.jpg';

/**
 * Reusable food/menu item card used across Home, Landing, Menu, and Favorites.
 *
 * @param {object}  item         – { id, name, description, price, image_url }
 * @param {boolean} isFavorite   – whether the heart is filled
 * @param {func}    onToggleFav  – called with item.id
 * @param {func}    onAdd        – called with item.id (add-to-cart)
 * @param {func}    onTap        – called with item.id (navigate to detail)
 */
export default function ProductCard({
  item,
  isFavorite = false,
  onToggleFav,
  onAdd,
  onTap,
}) {
  const [imgSrc, setImgSrc] = useState(item.image_url || FALLBACK_IMAGE);

  return (
    <div className="product-card" onClick={() => onTap?.(item.id)}>
      <div className="product-card__image-wrapper">
        <img
          src={imgSrc}
          alt={item.name}
          className="product-card__image"
          loading="lazy"
          onError={() => setImgSrc(FALLBACK_IMAGE)}
        />
        {onToggleFav && (
          <button
            className={`product-card__fav-btn ${isFavorite ? 'product-card__fav-btn--active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFav(item.id);
            }}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart
              size={16}
              strokeWidth={2}
              fill={isFavorite ? 'currentColor' : 'none'}
            />
          </button>
        )}
      </div>
      <div className="product-card__body">
        <p className="product-card__name">{item.name}</p>
        <p className="product-card__desc">{item.description}</p>
        <div className="product-card__footer">
          <p className="product-card__price">฿{item.price}</p>
          {onAdd && (
            <button
              className="product-card__add-btn"
              onClick={(e) => {
                e.stopPropagation();
                onAdd(item.id);
              }}
              aria-label="Add to cart"
            >
              <Plus size={14} strokeWidth={2.5} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
