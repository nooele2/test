import api from '../utils/api';
import { ENDPOINTS } from '../utils/constants';

export const getNotifications = () => api.get(ENDPOINTS.NOTIFICATIONS);

export const markAsRead = (id) =>
  api.put(`${ENDPOINTS.NOTIFICATIONS}/${id}/read`);

export const markAllAsRead = () =>
  api.put(ENDPOINTS.NOTIFICATIONS_READ_ALL);
