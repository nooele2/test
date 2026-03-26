import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Heart, Plus, Star, BookOpen } from 'lucide-react';

import oatmealBowl from '../assets/oatmeal-bowl.png';
import smokedSalmonToast from '../assets/smoked-salmon-toast.png';
import blackenedSalmon from '../assets/blackened-salmon.png';
import salmonPlate from '../assets/salmon-plate.png';
import heroAvocadoToast from '../assets/hero-avocado-toast.png';
import oatmealBowlHero from '../assets/oatmeal-bowl-hero.png';

import './styles/Favorites.css';

/* ── Mock Favorites Data ── */
const initialFavorites = [
  {
    id: 1,
    name: 'Blackened Stuffed Salmon',
    desc: 'Blackened salmon with cajun cream sauce served over mashed potatoes with broccoli',
    price: 389,
    rating: 4.8,
    category: 'Seafood',
    img: blackenedSalmon,
  },
  {
    id: 2,
    name: 'Smoked Salmon and Cream Cheese Toast',
    desc: '2 whole wheat toast with cream cheese and smoked salmon on top',
    price: 200,
    rating: 4.7,
    category: 'Breakfast',
    img: smokedSalmonToast,
  },
  {
    id: 3,
    name: 'Oatmeal Bowl',
    desc: 'Fresh mixed berries blend with yogurt along with a garnish of strawberries, bananas, blueberries, and granola',
    price: 180,
    rating: 4.5,
    category: 'Breakfast',
    img: oatmealBowl,
  },
  {
    id: 4,
    name: 'Grilled Salmon Plate',
    desc: 'Perfectly grilled salmon fillet served with seasonal vegetables and lemon herb butter',
    price: 350,
    rating: 4.9,
    category: 'Seafood',
    img: salmonPlate,
  },
  {
    id: 5,
    name: 'Avocado Toast',
    desc: 'Sourdough toast topped with fresh avocado, cherry tomatoes, microgreens, and poached egg',
    price: 165,
    rating: 4.6,
    category: 'Breakfast',
    img: heroAvocadoToast,
  },
  {
    id: 6,
    name: 'Oatmeal Bowl Deluxe',
    desc: 'Premium oatmeal bowl with extra berries, honey drizzle, chia seeds, and almond butter',
    price: 220,
    rating: 4.4,
    category: 'Breakfast',
    img: oatmealBowlHero,
  },
];

/* ── Card Component ── */
function FavoriteCard({ item, onRemove, onAddToCart, onNavigate }) {
  const [removing, setRemoving] = useState(false);

  const handleRemove = (e) => {
    e.stopPropagation();
    setRemoving(true);
    setTimeout(() => onRemove(item.id), 300);
  };

  const handleAdd = (e) => {
    e.stopPropagation();
    onAddToCart(item);
  };

  return (
    <div
      className={`fav-card${removing ? ' fav-card--removing' : ''}`}
      onClick={() => onNavigate(item.id)}
      role="button"
      tabIndex={0}
    >
      {/* Image */}
      <div className="fav-card__img-wrap">
        <img className="fav-card__img" src={item.img} alt={item.name} />
      </div>

      {/* Info */}
      <div className="fav-card__info">
        <div className="fav-card__top">
          <span className="fav-card__category">{item.category}</span>
          <h3 className="fav-card__name">{item.name}</h3>
          <p className="fav-card__desc">{item.desc}</p>
          <div className="fav-card__rating">
            <span className="fav-card__star">
              <Star size={12} fill="#c59334" strokeWidth={0} />
            </span>
            <span className="fav-card__rating-text">{item.rating}</span>
          </div>
        </div>

        <div className="fav-card__bottom">
          <span className="fav-card__price">
            <span className="fav-card__price-currency">฿</span>
            {item.price}
          </span>
          <div className="fav-card__actions">
            <button
              className="fav-card__btn fav-card__btn--add"
              type="button"
              aria-label="Add to cart"
              onClick={handleAdd}
            >
              <Plus size={18} strokeWidth={2.5} />
            </button>
            <button
              className="fav-card__btn fav-card__btn--heart"
              type="button"
              aria-label="Remove from favorites"
              onClick={handleRemove}
            >
              <Heart size={20} fill="#dc2626" strokeWidth={0} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Main Page ── */
export default function Favorites() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState(initialFavorites);

  const handleRemove = useCallback((id) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleAddToCart = useCallback((item) => {
    // TODO: integrate with cart state/context
    console.log('Added to cart:', item.name);
  }, []);

  const handleNavigate = useCallback(
    (id) => {
      navigate(`/menu/${id}`);
    },
    [navigate]
  );

  return (
    <div className="fav-page">
      {/* Nav Bar */}
      <div className="fav-navbar">
        <button
          className="fav-navbar__back"
          type="button"
          aria-label="Back"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft size={24} />
        </button>
        <span className="fav-navbar__title">My Favorites</span>
      </div>

      {favorites.length > 0 ? (
        <div className="fav-body">
          {/* Count */}
          <p className="fav-count">
            {favorites.length} item{favorites.length !== 1 ? 's' : ''} saved
          </p>

          {/* Card List */}
          <div className="fav-list">
            {favorites.map((item) => (
              <FavoriteCard
                key={item.id}
                item={item}
                onRemove={handleRemove}
                onAddToCart={handleAddToCart}
                onNavigate={handleNavigate}
              />
            ))}
          </div>

          {/* Browse Menu CTA */}
          <div className="fav-browse">
            <button
              className="fav-browse__btn"
              type="button"
              onClick={() => navigate('/menu')}
            >
              <BookOpen size={16} />
              Browse the Menu
            </button>
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="fav-empty">
          <div className="fav-empty__icon">
            <Heart size={32} />
          </div>
          <h2 className="fav-empty__title">No favorites yet</h2>
          <p className="fav-empty__desc">
            Browse our menu and tap the heart icon to save your favorite dishes
            here!
          </p>
          <button
            className="fav-empty__btn"
            type="button"
            onClick={() => navigate('/menu')}
          >
            Browse Menu
          </button>
        </div>
      )}
    </div>
  );
}
