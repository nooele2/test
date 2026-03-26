import api from '../utils/api';
import { ENDPOINTS } from '../utils/constants';

export const getProfile = () => api.get(ENDPOINTS.PROFILE);
export const updateProfile = (data) => api.put(ENDPOINTS.PROFILE, data);

export const getAddresses = () => api.get(ENDPOINTS.ADDRESS);
export const addAddress = (data) => api.post(ENDPOINTS.ADDRESS, data);
export const updateAddress = (id, data) =>
  api.put(`${ENDPOINTS.ADDRESS}/${id}`, data);
export const deleteAddress = (id) =>
  api.delete(`${ENDPOINTS.ADDRESS}/${id}`);

export const getDietaryPreferences = () => api.get(ENDPOINTS.DIETARY);

/**
 * @param {string[]} preferences - Array of dietary tags
 */
export const updateDietaryPreferences = (preferences) =>
  api.put(ENDPOINTS.DIETARY, { preferences });

export const getLanguagePreference = () => api.get(ENDPOINTS.LANGUAGE);
export const updateLanguagePreference = (language) =>
  api.put(ENDPOINTS.LANGUAGE, { language });
