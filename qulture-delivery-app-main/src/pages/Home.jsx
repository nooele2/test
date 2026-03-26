import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useToast } from '../context/ToastContext';
import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import SearchBar from '../components/SearchBar';
import SectionHeader from '../components/SectionHeader';
import HorizontalCardList from '../components/HorizontalCardList';
import { SkeletonRow } from '../components/CardSkeleton';
import * as menuService from '../services/menuService';
import * as orderService from '../services/orderService';
import * as notificationService from '../services/notificationService';
import oatmealBowl from '../assets/oatmeal-bowl.png';
import smokedSalmonToast from '../assets/smoked-salmon-toast.png';
import blackenedSalmon from '../assets/blackened-salmon.png';
import './styles/Home.css';

/* ── Fallback data (used while API is being built) ── */
const fallbackItems = [
  {
    id: 'item-001',
    name: 'Oatmeal Bowl',
    description:
      'Fresh mixed berries blend with yogurt along with a garnish of strawberries, bananas, blueberries, and granola',
    price: 180,
    image_url: oatmealBowl,
  },
  {
    id: 'item-002',
    name: 'Smoked Salmon and Cream Cheese Toast',
    description:
      '2 whole wheat toast with cream cheese and smoked salmon on top',
    price: 200,
    image_url: smokedSalmonToast,
  },
  {
    id: 'item-003',
    name: 'Blackened Stuffed Salmon with Cajun Cream Sauce',
    description:
      '2 whole wheat toast with cream cheese and smoked salmon on top',
    price: 390,
    image_url: blackenedSalmon,
  },
];

/* ── Main Page ── */
export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { favoriteIds, toggleFavorite } = useFavorites();
  const { showToast } = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const [promos, setPromos] = useState([]);
  const [specialDeals, setSpecialDeals] = useState([]);
  const [orderAgain, setOrderAgain] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [notificationCount, setNotificationCount] = useState(0);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  /* ── Shared data fetch ── */
  const fetchData = useCallback(async (signal) => {
    const [dealsRes, ordersRes, bestsRes, recsRes, promoRes, notifRes] =
      await Promise.allSettled([
        menuService.getSpecialDeals(),
        orderService.getRecentOrders(),
        menuService.getBestSellers(),
        menuService.getRecommendations(),
        menuService.getPromotions(),
        notificationService.getNotifications(),
      ]);

    if (signal?.aborted) return;

    /** Safely extract an array from an Axios response, falling back when
     *  the request failed or the shape is unexpected. */
    const getValue = (result, fallback = []) => {
      if (result.status === 'fulfilled' && result.value?.data) {
        const d = result.value.data;
        // Backend returns flat arrays — guard against wrapped objects
        return Array.isArray(d) ? d : Array.isArray(d.items) ? d.items : fallback;
      }
      return fallback;
    };

    setSpecialDeals(getValue(dealsRes, fallbackItems));
    setOrderAgain(getValue(ordersRes, []));
    setBestSellers(getValue(bestsRes, fallbackItems));
    setRecommendations(getValue(recsRes, fallbackItems));

    const promosData = getValue(promoRes, []).map((p) => ({ ...p, title: p.title ?? p.name }));
    setPromos(promosData);

    const notifs = getValue(notifRes, []);
    setNotificationCount(notifs.filter((n) => n && !n.read && !n.is_read).length);
  }, []);

  /* ── Initial load ── */
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    fetchData(controller.signal).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    return () => controller.abort();
  }, [fetchData]);

  /* ── Pull-to-refresh ── */
  const pageRef = useRef(null);
  const touchStartY = useRef(0);
  const pulling = useRef(false);

  const handleTouchStart = useCallback((e) => {
    if (pageRef.current?.scrollTop === 0) {
      touchStartY.current = e.touches[0].clientY;
      pulling.current = true;
    }
  }, []);

  const handleTouchEnd = useCallback(
    async (e) => {
      if (!pulling.current) return;
      pulling.current = false;
      const delta = e.changedTouches[0].clientY - touchStartY.current;
      if (delta > 80 && !refreshing) {
        setRefreshing(true);
        await fetchData();
        setRefreshing(false);
      }
    },
    [refreshing, fetchData]
  );

  /* ── Handlers ── */
  const handleToggleFav = useCallback(
    async (itemId) => {
      try {
        await toggleFavorite(itemId);
      } catch {
        showToast('Could not update favorites', { type: 'error' });
      }
    },
    [toggleFavorite, showToast]
  );

  const handleAddToCart = useCallback(
    async (itemId) => {
      try {
        await addToCart(itemId, 1);
        showToast('Added to cart');
      } catch {
        showToast('Could not add to cart', { type: 'error' });
      }
    },
    [addToCart, showToast]
  );

  const handleTapCard = useCallback(
    (itemId) => navigate(`/menu/${itemId}`),
    [navigate]
  );

  const handleSeeAll = useCallback(
    (section) => navigate(`/menu?section=${section}`),
    [navigate]
  );

  /* ── Render ── */
  return (
    <div
      className="home-page"
      ref={pageRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <Header notificationCount={notificationCount} />

      {/* Pull-to-refresh indicator */}
      <div
        className="home-refresh"
        style={{ height: refreshing ? 48 : 0 }}
      >
        {refreshing && <div className="home-refresh__spinner" />}
      </div>

      <HeroBanner promos={promos} onOrder={() => navigate('/menu')} />

      {/* Search */}
      <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        onFilter={() => navigate('/menu?filter=open')}
      />

      {/* Special Deals */}
      <section className="home-section">
        <SectionHeader
          title="Special Deals"
          onSeeAll={() => handleSeeAll('special-deals')}
        />
        {loading ? (
          <SkeletonRow />
        ) : (
          <HorizontalCardList
            items={specialDeals}
            favoriteIds={favoriteIds}
            onToggleFav={handleToggleFav}
            onAdd={handleAddToCart}
            onTap={handleTapCard}
            emptyText="No deals available right now"
          />
        )}
      </section>

      {/* Order Again — only for signed-in users with past orders */}
      {(loading || (orderAgain && orderAgain.length > 0)) && (
        <section className="home-section">
          <SectionHeader
            title="Order Again"
            onSeeAll={() => handleSeeAll('order-again')}
          />
          {loading ? (
            <SkeletonRow />
          ) : (
            <HorizontalCardList
              items={orderAgain}
              favoriteIds={favoriteIds}
              onToggleFav={handleToggleFav}
              onAdd={handleAddToCart}
              onTap={handleTapCard}
              emptyText="Your past orders will appear here"
            />
          )}
        </section>
      )}

      {/* Best Sellers */}
      <section className="home-section">
        <SectionHeader
          title="Best Sellers"
          onSeeAll={() => handleSeeAll('best-sellers')}
        />
        {loading ? (
          <SkeletonRow />
        ) : (
          <HorizontalCardList
            items={bestSellers}
            favoriteIds={favoriteIds}
            onToggleFav={handleToggleFav}
            onAdd={handleAddToCart}
            onTap={handleTapCard}
            emptyText="Best sellers coming soon"
          />
        )}
      </section>

      {/* New Menu Recommendation */}
      <section className="home-section home-section--last">
        <SectionHeader
          title="New Menu Recommendation"
          onSeeAll={() => handleSeeAll('recommendations')}
        />
        {loading ? (
          <SkeletonRow />
        ) : (
          <HorizontalCardList
            items={recommendations}
            favoriteIds={favoriteIds}
            onToggleFav={handleToggleFav}
            onAdd={handleAddToCart}
            onTap={handleTapCard}
            emptyText="New recommendations coming soon"
          />
        )}
      </section>
    </div>
  );
}
