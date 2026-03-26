import api from '../utils/api';
import { ENDPOINTS } from '../utils/constants';

export const login = (email, password) => {
  return api.post(ENDPOINTS.LOGIN, { email, password });
};

export const signUp = (data) => {
  return api.post(ENDPOINTS.SIGNUP, data);
};

export const googleAuth = (googleToken) => {
  return api.post(ENDPOINTS.GOOGLE_AUTH, { token: googleToken });
};

export const logout = () => {
  return api.post(ENDPOINTS.LOGOUT);
};

export const forgotPassword = (email) => {
  return api.post(ENDPOINTS.FORGOT_PASSWORD, { email });
};

export const verifyEmail = (email, code) => {
  return api.post(ENDPOINTS.VERIFY_EMAIL, { email, code });
};

export const resendVerification = (email) => {
  return api.post(ENDPOINTS.RESEND_VERIFICATION, { email });
};

export const changePassword = (currentPassword, newPassword) => {
  return api.post(ENDPOINTS.CHANGE_PASSWORD, {
    current_password: currentPassword,
    new_password: newPassword,
  });
};

/**
 * Store tokens after login/signup
 */
export const storeTokens = (accessToken, refreshToken) => {
  localStorage.setItem('access_token', accessToken);
  localStorage.setItem('refresh_token', refreshToken);
};

/**
 * Clear tokens on logout
 */
export const clearTokens = () => {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
};

/**
 * Get current access token
 */
export const getAccessToken = () => localStorage.getItem('access_token');

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
  return !!localStorage.getItem('access_token');
};
