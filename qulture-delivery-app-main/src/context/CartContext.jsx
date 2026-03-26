import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import * as cartService from '../services/cartService';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  /* ── Derived values ── */
  const cartCount = items.reduce((sum, i) => sum + (i.quantity || 1), 0);
  const cartTotal = items.reduce(
    (sum, i) => sum + (i.price || 0) * (i.quantity || 1),
    0
  );

  /* ── Fetch cart on auth change ── */
  useEffect(() => {
    if (!isAuthenticated) {
      setItems([]);
      return;
    }

    let cancelled = false;

    const fetchCart = async () => {
      setLoading(true);
      try {
        const { data } = await cartService.getCart();
        if (!cancelled) setItems(data.items || []);
      } catch {
        // Cart fetch failed — keep empty
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchCart();
    return () => { cancelled = true; };
  }, [isAuthenticated]);

  /* ── Actions ── */
  const addToCart = useCallback(async (itemId, quantity = 1, options = {}) => {
    const { data } = await cartService.addToCart(itemId, quantity, options);
    setItems(data.items || []);
    return data;
  }, []);

  const updateQuantity = useCallback(async (itemId, quantity) => {
    const { data } = await cartService.updateCartItem(itemId, quantity);
    setItems(data.items || []);
    return data;
  }, []);

  const removeFromCart = useCallback(async (itemId) => {
    const { data } = await cartService.removeFromCart(itemId);
    setItems(data.items || []);
    return data;
  }, []);

  const clearCart = useCallback(async () => {
    await cartService.clearCart();
    setItems([]);
  }, []);

  const applyPromoCode = useCallback(async (code) => {
    const { data } = await cartService.applyPromoCode(code);
    setItems(data.items || []);
    return data;
  }, []);

  const value = {
    items,
    loading,
    cartCount,
    cartTotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    applyPromoCode,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
