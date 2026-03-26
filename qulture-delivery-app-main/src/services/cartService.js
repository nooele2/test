import api from '../utils/api';
import { ENDPOINTS } from '../utils/constants';

export const getCart = () => api.get(ENDPOINTS.CART);

export const addToCart = (itemId, quantity, { addons = [], note = '' } = {}) =>
  api.post(ENDPOINTS.CART, { item_id: itemId, quantity, addons, note });

export const updateCartItem = (itemId, quantity) => {
  return api.put(`${ENDPOINTS.CART}/${itemId}`, { quantity });
};

export const removeFromCart = (itemId) =>
  api.delete(`${ENDPOINTS.CART}/${itemId}`);

export const clearCart = () => api.delete(ENDPOINTS.CART);

export const applyPromoCode = (code) =>
  api.post(ENDPOINTS.CART_PROMO, { code });
