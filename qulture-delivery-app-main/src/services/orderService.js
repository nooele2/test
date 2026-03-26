import api from '../utils/api';
import { ENDPOINTS } from '../utils/constants';

export const getOrders = () => api.get(ENDPOINTS.ORDERS);

/**
 * Place an order from the current cart
 * Side effects: clears cart, awards points, creates notification
 * @param {Object} data - { address_id?, payment_method?, notes? }
 */
export const placeOrder = (data = {}) => api.post(ENDPOINTS.ORDERS, data);

export const getOrderDetails = (id) =>
  api.get(`${ENDPOINTS.ORDERS}/${id}`);

export const getOrderTracking = (id) =>
  api.get(`${ENDPOINTS.ORDERS}/${id}/tracking`);

export const cancelOrder = (id) =>
  api.put(`${ENDPOINTS.ORDERS}/${id}/cancel`);

export const getRecentOrders = () =>
  api.get(ENDPOINTS.ORDERS_RECENT);
