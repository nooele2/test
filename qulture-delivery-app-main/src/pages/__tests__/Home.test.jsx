import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Home from '../Home';

// ── Mock all services ──
vi.mock('../../services/menuService', () => ({
  getSpecialDeals: vi.fn(),
  getBestSellers: vi.fn(),
  getRecommendations: vi.fn(),
  getPromotions: vi.fn(),
}));

vi.mock('../../services/orderService', () => ({
  getRecentOrders: vi.fn(),
}));

vi.mock('../../services/notificationService', () => ({
  getNotifications: vi.fn(),
}));

vi.mock('../../services/cartService', () => ({
  getCart: vi.fn().mockResolvedValue({ data: { items: [] } }),
  addToCart: vi.fn(),
  updateCartItem: vi.fn(),
  removeFromCart: vi.fn(),
  clearCart: vi.fn(),
  applyPromoCode: vi.fn(),
}));

vi.mock('../../services/favoritesService', () => ({
  getFavorites: vi.fn().mockResolvedValue({ data: { favorites: [] } }),
  addFavorite: vi.fn(),
  removeFavorite: vi.fn(),
}));

vi.mock('../../services/authService', () => ({
  isAuthenticated: vi.fn().mockReturnValue(true),
  clearTokens: vi.fn(),
  storeTokens: vi.fn(),
}));

// Mock image imports
vi.mock('../../assets/hero-avocado-toast.png', () => ({ default: 'hero.png' }));
vi.mock('../../assets/oatmeal-bowl.png', () => ({ default: 'oatmeal.png' }));
vi.mock('../../assets/smoked-salmon-toast.png', () => ({ default: 'salmon-toast.png' }));
vi.mock('../../assets/blackened-salmon.png', () => ({ default: 'salmon.png' }));

import * as menuService from '../../services/menuService';
import * as orderService from '../../services/orderService';
import * as notificationService from '../../services/notificationService';

import { AuthProvider } from '../../context/AuthContext';
import { CartProvider } from '../../context/CartContext';
import { FavoritesProvider } from '../../context/FavoritesContext';
import { ToastProvider } from '../../context/ToastContext';

function renderHome() {
  return render(
    <MemoryRouter>
      <AuthProvider>
        <CartProvider>
          <FavoritesProvider>
            <ToastProvider>
              <Home />
            </ToastProvider>
          </FavoritesProvider>
        </CartProvider>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe('Home Page', () => {
  let consoleErrorSpy;

  beforeEach(() => {
    vi.clearAllMocks();
    // Suppress React act() warnings from async state updates in mocked APIs
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation((msg) => {
      if (typeof msg === 'string' && msg.includes('act(')) return;
      console.warn(msg);
    });

    // Default: all APIs reject (triggers fallback data)
    menuService.getSpecialDeals.mockRejectedValue(new Error('API'));
    menuService.getBestSellers.mockRejectedValue(new Error('API'));
    menuService.getRecommendations.mockRejectedValue(new Error('API'));
    menuService.getPromotions.mockRejectedValue(new Error('API'));
    orderService.getRecentOrders.mockRejectedValue(new Error('API'));
    notificationService.getNotifications.mockRejectedValue(new Error('API'));
  });

  afterEach(() => {
    consoleErrorSpy.mockRestore();
  });

  it('shows skeleton loaders initially', () => {
    renderHome();

    // Skeletons are rendered as .card-skeleton
    const skeletons = document.querySelectorAll('.card-skeleton');
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it('renders all section headers', async () => {
    renderHome();

    await waitFor(() => {
      expect(screen.getByText('Special Deals')).toBeInTheDocument();
      expect(screen.getByText('Best Sellers')).toBeInTheDocument();
      expect(screen.getByText('New Menu Recommendation')).toBeInTheDocument();
    });
  });

  it('renders the search bar', async () => {
    renderHome();

    await waitFor(() => {
      expect(
        screen.getByPlaceholderText('What are you craving today?')
      ).toBeInTheDocument();
    });
  });

  it('falls back to placeholder data when APIs fail', async () => {
    renderHome();

    // Fallback data includes "Oatmeal Bowl"
    await waitFor(() => {
      expect(screen.getAllByText('Oatmeal Bowl').length).toBeGreaterThan(0);
    });
  });

  it('renders API data when APIs succeed', async () => {
    const apiItems = [
      { id: 'api-1', name: 'API Burger', description: 'Juicy', price: 250, image_url: '/burger.png' },
    ];

    menuService.getSpecialDeals.mockResolvedValue({
      data: { items: apiItems },
    });
    menuService.getBestSellers.mockResolvedValue({
      data: { items: apiItems },
    });
    menuService.getRecommendations.mockResolvedValue({
      data: { items: apiItems },
    });
    orderService.getRecentOrders.mockResolvedValue({
      data: { items: apiItems },
    });

    renderHome();

    await waitFor(() => {
      expect(screen.getAllByText('API Burger').length).toBeGreaterThan(0);
    });
  });

  it('shows notification count from API', async () => {
    notificationService.getNotifications.mockResolvedValue({
      data: {
        notifications: [
          { id: 1, is_read: false },
          { id: 2, is_read: false },
          { id: 3, is_read: true },
        ],
      },
    });

    renderHome();

    // The header should show "2" unread
    await waitFor(() => {
      expect(screen.getByText('2')).toBeInTheDocument();
    });
  });

  it('shows Order Again section when orders exist', async () => {
    orderService.getRecentOrders.mockResolvedValue({
      data: {
        items: [
          { id: 'ord-1', name: 'Past Order', description: 'Yummy', price: 100, image_url: '/img.png' },
        ],
      },
    });

    renderHome();

    await waitFor(() => {
      expect(screen.getByText('Order Again')).toBeInTheDocument();
      expect(screen.getByText('Past Order')).toBeInTheDocument();
    });
  });
});
