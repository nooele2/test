import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { CartProvider, useCart } from '../CartContext';
import { AuthProvider } from '../AuthContext';

// Mock services
vi.mock('../../services/cartService', () => ({
  getCart: vi.fn().mockResolvedValue({ data: { items: [] } }),
  addToCart: vi.fn(),
  updateCartItem: vi.fn(),
  removeFromCart: vi.fn(),
  clearCart: vi.fn().mockResolvedValue({}),
  applyPromoCode: vi.fn(),
}));

vi.mock('../../services/authService', () => ({
  isAuthenticated: vi.fn().mockReturnValue(false),
  clearTokens: vi.fn(),
  storeTokens: vi.fn(),
}));

import * as cartService from '../../services/cartService';

function wrapper({ children }) {
  return (
    <AuthProvider>
      <CartProvider>{children}</CartProvider>
    </AuthProvider>
  );
}

describe('CartContext', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('starts with empty cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    expect(result.current.items).toEqual([]);
    expect(result.current.cartCount).toBe(0);
    expect(result.current.cartTotal).toBe(0);
  });

  it('addToCart updates items from API response', async () => {
    cartService.addToCart.mockResolvedValue({
      data: {
        items: [
          { id: 'item-1', name: 'Bowl', price: 180, quantity: 1 },
        ],
      },
    });

    const { result } = renderHook(() => useCart(), { wrapper });

    await act(async () => {
      await result.current.addToCart('item-1', 1);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.cartCount).toBe(1);
    expect(result.current.cartTotal).toBe(180);
  });

  it('addToCart computes correct count for multiple quantities', async () => {
    cartService.addToCart.mockResolvedValue({
      data: {
        items: [
          { id: 'item-1', name: 'Bowl', price: 180, quantity: 3 },
          { id: 'item-2', name: 'Toast', price: 200, quantity: 2 },
        ],
      },
    });

    const { result } = renderHook(() => useCart(), { wrapper });

    await act(async () => {
      await result.current.addToCart('item-1', 3);
    });

    expect(result.current.cartCount).toBe(5); // 3 + 2
    expect(result.current.cartTotal).toBe(940); // 180*3 + 200*2
  });

  it('removeFromCart updates items from API response', async () => {
    // Start with one item
    cartService.addToCart.mockResolvedValue({
      data: { items: [{ id: 'item-1', price: 180, quantity: 1 }] },
    });
    cartService.removeFromCart.mockResolvedValue({
      data: { items: [] },
    });

    const { result } = renderHook(() => useCart(), { wrapper });

    await act(async () => {
      await result.current.addToCart('item-1');
    });
    expect(result.current.cartCount).toBe(1);

    await act(async () => {
      await result.current.removeFromCart('item-1');
    });
    expect(result.current.items).toEqual([]);
    expect(result.current.cartCount).toBe(0);
  });

  it('clearCart resets items to empty', async () => {
    cartService.addToCart.mockResolvedValue({
      data: { items: [{ id: 'item-1', price: 180, quantity: 1 }] },
    });

    const { result } = renderHook(() => useCart(), { wrapper });

    await act(async () => {
      await result.current.addToCart('item-1');
    });
    expect(result.current.cartCount).toBe(1);

    await act(async () => {
      await result.current.clearCart();
    });
    expect(result.current.items).toEqual([]);
    expect(result.current.cartCount).toBe(0);
  });

  it('throws when used outside CartProvider', () => {
    // Suppress console.error from React error boundary
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      renderHook(() => useCart());
    }).toThrow('useCart must be used within a CartProvider');

    spy.mockRestore();
  });
});
