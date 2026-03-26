import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import * as menuService from '../services/menuService';
import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import SearchBar from '../components/SearchBar';
import SectionHeader from '../components/SectionHeader';
import HorizontalCardList from '../components/HorizontalCardList';
import { SkeletonRow } from '../components/CardSkeleton';
import './styles/Landing.css';

const extractItems = (res) => {
  const d = res?.data;
  if (!d) return [];
  return Array.isArray(d) ? d : Array.isArray(d.items) ? d.items : [];
};

export default function Landing() {
  const navigate = useNavigate();
  const [promos, setPromos] = useState([]);
  const [specialDeals, setSpecialDeals] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([
      menuService.getPromotions(),
      menuService.getSpecialDeals(),
      menuService.getBestSellers(),
      menuService.getRecommendations(),
    ]).then(([promoRes, dealsRes, bestsRes, recsRes]) => {
      if (promoRes.status === 'fulfilled') {
        const data = extractItems(promoRes.value);
        setPromos(data.map((p) => ({ ...p, title: p.title ?? p.name })));
      }
      if (dealsRes.status === 'fulfilled') setSpecialDeals(extractItems(dealsRes.value));
      if (bestsRes.status === 'fulfilled') setBestSellers(extractItems(bestsRes.value));
      if (recsRes.status === 'fulfilled') setRecommendations(extractItems(recsRes.value));
    }).finally(() => setLoading(false));
  }, []);

  const handleTapCard = (itemId) => navigate(`/menu/${itemId}`);

  return (
    <div className="landing-page">
      <Header />

      <HeroBanner promos={promos} onOrder={() => navigate('/menu')} />

      <SearchBar />

      {/* Special Deals */}
      <div className="landing-section">
        <SectionHeader title="Special Deals" />
        {loading ? <SkeletonRow count={3} /> : (
          <HorizontalCardList items={specialDeals} onTap={handleTapCard} />
        )}
      </div>

      {/* Join the Qulture CTA */}
      <div className="landing-cta">
        <div className="landing-cta__card">
          <h2 className="landing-cta__title">Join the Qulture</h2>
          <p className="landing-cta__desc">
            Sign in to unlock personalized recommendations and exclusive loyalty rewards.
          </p>
          <div className="landing-cta__buttons">
            <button className="landing-cta__btn--primary" onClick={() => navigate('/signup')}>
              Sign Up
            </button>
            <button className="landing-cta__btn--secondary" onClick={() => navigate('/login')}>
              Log In
            </button>
          </div>
        </div>
      </div>

      {/* Best Sellers */}
      <div className="landing-section">
        <SectionHeader title="Best Sellers" />
        {loading ? <SkeletonRow count={3} /> : (
          <HorizontalCardList items={bestSellers} onTap={handleTapCard} />
        )}
      </div>

      {/* New Menu Recommendation */}
      <div className="landing-section">
        <SectionHeader title="New Menu Recommendation" />
        {loading ? <SkeletonRow count={3} /> : (
          <HorizontalCardList items={recommendations} onTap={handleTapCard} />
        )}
      </div>
    </div>
  );
}
