import api from '../utils/api';
import { ENDPOINTS } from '../utils/constants';

export const getFavorites = () => api.get(ENDPOINTS.FAVORITES);

export const addFavorite = (itemId) =>
  api.post(ENDPOINTS.FAVORITES, { item_id: itemId });

export const removeFavorite = (itemId) =>
  api.delete(`${ENDPOINTS.FAVORITES}/${itemId}`);
