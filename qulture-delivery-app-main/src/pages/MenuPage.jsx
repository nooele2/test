import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal, Heart, Plus } from 'lucide-react';
import Header from '../components/Header';
import { SkeletonGrid } from '../components/CardSkeleton';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useToast } from '../context/ToastContext';
import * as menuService from '../services/menuService';
import catBreakfast from '../assets/categories/cat-breakfast-food.png';
import catMeat from '../assets/categories/cat-meat-food.png';
import catSeafood from '../assets/categories/cat-seafood-food.png';
import catDrinks from '../assets/categories/cat-drinks-food.png';
import catAppetizer from '../assets/categories/cat-appetizer-food.png';
import catSideDish from '../assets/categories/cat-sidedish-food.png';
import catPasta from '../assets/categories/cat-pasta-food.png';
import catDessert from '../assets/categories/cat-dessert-food.png';
import './styles/MenuPage.css';

/* ── Slug → icon asset map (confirmed DB slugs) ── */
const SLUG_ICON = {
  breakfast: { img: catBreakfast, label: 'Breakfast' },
  meat:      { img: catMeat,      label: 'Meat' },
  seafood:   { img: catSeafood,   label: 'Seafood' },
  drinks:    { img: catDrinks,    label: 'Drinks' },
  appetizer: { img: catAppetizer, label: 'Appetizer' },
  sides:     { img: catSideDish,  label: 'Side Dish' },
  pasta:     { img: catPasta,     label: 'Pasta' },
  desserts:  { img: catDessert,   label: 'Dessert' },
};

const FALLBACK_IMAGE =
  'https://www.shutterstock.com/shutterstock/photos/2059817444/display_1500/stock-vector-no-image-available-photo-coming-soon-illustration-vector-2059817444.jpg';

/* ── Menu Card ── */
function MenuCard({ item, isFav, onToggleFav, onAdd, onTap }) {
  return (
    <div className="menu-card" onClick={() => onTap(item.id)} style={{ cursor: 'pointer' }}>
      <div className="menu-card__image-wrapper">
        <img
          src={item.image_url || FALLBACK_IMAGE}
          alt={item.name}
          className="menu-card__image"
          onError={(e) => { e.target.src = FALLBACK_IMAGE; }}
        />
        <button
          className={`menu-card__fav-btn${isFav ? ' menu-card__fav-btn--active' : ''}`}
          onClick={(e) => { e.stopPropagation(); onToggleFav(item.id); }}
          aria-label="Toggle favourite"
        >
          <Heart size={16} strokeWidth={2} fill={isFav ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="menu-card__body">
        <p className="menu-card__name">{item.name}</p>
        <p className="menu-card__desc">{item.description}</p>
        <div className="menu-card__footer">
          <p className="menu-card__price">฿{item.price}</p>
          <button
            className="menu-card__add-btn"
            onClick={(e) => { e.stopPropagation(); onAdd(item.id); }}
            aria-label="Add to cart"
          >
            <Plus size={14} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Main Page ── */
export default function MenuPage() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { favoriteIds, toggleFavorite } = useFavorites();
  const { showToast } = useToast();

  const [apiCategories, setApiCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [activeSlug, setActiveSlug] = useState(null); // null = All
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const searchTimer = useRef(null);

  /* ── Fetch categories once on mount ── */
  useEffect(() => {
    menuService.getCategories()
      .then((res) => {
        const data = Array.isArray(res?.data) ? res.data : [];
        setApiCategories(data);
      })
      .catch(() => {
        // Categories failed — use SLUG_ICON keys as fallback
        setApiCategories(
          Object.keys(SLUG_ICON).map((slug) => ({ category: slug, item_count: 0 }))
        );
      });
  }, []);

  /* ── Fetch menu items whenever slug or search changes ── */
  const fetchItems = useCallback(async (slug, search) => {
    setLoading(true);
    setError(false);
    try {
      const params = {};
      if (slug) params.category = slug;
      if (search) params.search = search;
      const res = await menuService.getMenu(params);
      const data = res?.data;
      const items = Array.isArray(data)
        ? data
        : Array.isArray(data?.items)
        ? data.items
        : [];
      setMenuItems(items);
    } catch {
      setError(true);
      setMenuItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load — all items
  useEffect(() => {
    fetchItems(null, '');
  }, [fetchItems]);

  /* ── Category tap ── */
  const handleCategoryTap = (slug) => {
    const next = slug === activeSlug ? null : slug;
    setActiveSlug(next);
    fetchItems(next, searchQuery);
  };

  /* ── Search with 400ms debounce ── */
  const handleSearchChange = (e) => {
    const q = e.target.value;
    setSearchQuery(q);
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => {
      fetchItems(activeSlug, q);
    }, 400);
  };

  /* ── Cart & favourites ── */
  const handleAddToCart = async (itemId) => {
    try {
      await addToCart(itemId, 1);
      showToast('Added to cart');
    } catch {
      showToast('Could not add to cart', { type: 'error' });
    }
  };

  const handleToggleFav = async (itemId) => {
    try {
      await toggleFavorite(itemId);
    } catch {
      showToast('Could not update favourites', { type: 'error' });
    }
  };

  /* ── Build category row: All + API categories + Build your own ── */
  const categoryRow = [
    { slug: null, label: 'All', img: null, isAll: true },
    ...apiCategories.map((c) => ({
      slug: c.category,
      label: SLUG_ICON[c.category]?.label ?? c.category,
      img: SLUG_ICON[c.category]?.img ?? null,
    })),
    { slug: '__build', label: 'Build your\nown', img: null, isBuild: true },
  ];

  return (
    <div className="menu-page">
      <Header />

      {/* Search Bar */}
      <div className="menu-search">
        <div className="menu-search__wrapper">
          <Search size={18} className="menu-search__icon" />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="What are you craving today?"
            className="menu-search__input"
          />
          <button className="menu-search__filter-btn" aria-label="Filter">
            <SlidersHorizontal size={18} />
          </button>
        </div>
      </div>

      {/* Category Row */}
      <div className="menu-categories scrollbar-hide">
        {categoryRow.map((cat) => {
          const isActive = cat.isAll ? activeSlug === null : activeSlug === cat.slug;
          return (
            <button
              key={cat.slug ?? cat.label}
              onClick={() => {
                if (cat.isBuild) { navigate('/build'); return; }
                handleCategoryTap(cat.slug);
              }}
              className="menu-category"
            >
              <div className={`menu-category__icon${isActive ? ' menu-category__icon--active' : ''}`}>
                {cat.img ? (
                  <img src={cat.img} alt={cat.label} className="menu-category__img" />
                ) : (
                  <Plus size={20} />
                )}
              </div>
              <span className="menu-category__label">{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Menu Grid */}
      {loading ? (
        <SkeletonGrid count={6} />
      ) : error ? (
        <div className="menu-empty">
          <p>Something went wrong.</p>
          <button onClick={() => fetchItems(activeSlug, searchQuery)} className="menu-empty__retry">
            Retry
          </button>
        </div>
      ) : menuItems.length === 0 ? (
        <div className="menu-empty">
          <p>No items found{activeSlug ? ` in this category` : ''}.</p>
        </div>
      ) : (
        <div className="menu-grid">
          {menuItems.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              isFav={favoriteIds?.has(item.id)}
              onToggleFav={handleToggleFav}
              onAdd={handleAddToCart}
              onTap={(id) => navigate(`/menu/${id}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
