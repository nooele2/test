import api from '../utils/api';
import { ENDPOINTS } from '../utils/constants';

export const getMenu = (params = {}) =>
  api.get(ENDPOINTS.MENU, { params });

export const getCategories = () =>
  api.get(ENDPOINTS.MENU_CATEGORIES);

export const getMenuItem = (id) =>
  api.get(`${ENDPOINTS.MENU}/${id}`);

export const searchMenu = (query) =>
  api.get(ENDPOINTS.MENU, { params: { search: query } });

export const getSpecialDeals = () =>
  api.get(ENDPOINTS.MENU, { params: { tag: 'special-deals' } });

export const getBestSellers = () =>
  api.get(ENDPOINTS.MENU, { params: { tag: 'best-sellers' } });

export const getRecommendations = () =>
  api.get(ENDPOINTS.MENU, { params: { tag: 'recommendations' } });

export const getPromotions = () =>
  api.get(ENDPOINTS.PROMOTIONS);
