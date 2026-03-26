import ProductCard from './ProductCard';
import './styles/HorizontalCardList.css';

/**
 * Horizontally scrollable row of ProductCards.
 *
 * @param {array}  items        – menu items to render
 * @param {Set}    favoriteIds  – set of favorited item IDs
 * @param {func}   onToggleFav  – toggle favorite
 * @param {func}   onAdd        – add to cart
 * @param {func}   onTap        – navigate to item detail
 * @param {string} emptyText    – message when items array is empty
 */
export default function HorizontalCardList({
  items,
  favoriteIds = new Set(),
  onToggleFav,
  onAdd,
  onTap,
  emptyText = 'Nothing here yet',
}) {
  if (!items.length) {
    return (
      <div className="horizontal-card-list__empty">
        <p>{emptyText}</p>
      </div>
    );
  }

  return (
    <div className="horizontal-card-list-wrap">
      <div className="horizontal-card-list scrollbar-hide">
        {items.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
            isFavorite={favoriteIds.has(item.id)}
            onToggleFav={onToggleFav}
            onAdd={onAdd}
            onTap={onTap}
          />
        ))}
      </div>
    </div>
  );
}
