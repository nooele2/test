import './styles/CardSkeleton.css';

/**
 * Single skeleton card placeholder — matches ProductCard dimensions.
 */
function CardSkeleton() {
  return (
    <div className="card-skeleton">
      <div className="card-skeleton__image skeleton-pulse" />
      <div className="card-skeleton__body">
        <div className="skeleton-line skeleton-line--title" />
        <div className="skeleton-line skeleton-line--desc" />
        <div className="skeleton-line skeleton-line--price" />
      </div>
    </div>
  );
}

/**
 * A full skeleton row (3 placeholder cards in a horizontal scroll).
 */
export function SkeletonRow() {
  return (
    <div className="horizontal-card-list scrollbar-hide">
      {[1, 2, 3].map((i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

/**
 * A 2-column skeleton grid for the full-page menu layout.
 */
export function SkeletonGrid({ count = 6 }) {
  return (
    <div className="menu-grid">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card-skeleton menu-card-skeleton">
          <div className="card-skeleton__image skeleton-pulse" />
          <div className="card-skeleton__body">
            <div className="skeleton-line skeleton-line--title" />
            <div className="skeleton-line skeleton-line--desc" />
            <div className="skeleton-line skeleton-line--price" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default CardSkeleton;
