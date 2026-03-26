export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export const ENDPOINTS = {
  // Auth
  SIGNUP: '/api/auth/signup',
  LOGIN: '/api/auth/login',
  GOOGLE_AUTH: '/api/auth/google',
  LOGOUT: '/api/auth/logout',
  REFRESH: '/api/auth/refresh',
  FORGOT_PASSWORD: '/api/auth/forgot-password',
  VERIFY_EMAIL: '/api/auth/verify-email',
  RESEND_VERIFICATION: '/api/auth/resend-verification',
  CHANGE_PASSWORD: '/api/auth/change-password',

  // Chat
  CHAT: '/api/chat',
  CHAT_HISTORY: '/api/chat/history',
  CHAT_FEEDBACK: '/api/chat/feedback',

  // User
  PROFILE: '/api/user/profile',
  ADDRESS: '/api/user/address',
  DIETARY: '/api/user/dietary',
  LANGUAGE: '/api/user/language',

  // Menu (public)
  MENU: '/api/menu',
  MENU_CATEGORIES: '/api/menu/categories',
  MENU_SPECIAL_DEALS: '/api/menu?tag=special-deals',
  MENU_BEST_SELLERS: '/api/menu?tag=best-sellers',
  MENU_RECOMMENDATIONS: '/api/menu?tag=recommendations',

  // Branches
  BRANCHES: '/api/branches',

  // Promotions
  PROMOTIONS: '/api/promotions',

  // Cart
  CART: '/api/cart',
  CART_PROMO: '/api/cart/promo',

  // Orders
  ORDERS: '/api/orders',
  ORDERS_RECENT: '/api/orders/recent',

  // Notifications
  NOTIFICATIONS: '/api/notifications',
  NOTIFICATIONS_READ_ALL: '/api/notifications/read-all',

  // Rewards
  REWARDS: '/api/rewards',
  REWARDS_REDEEM: '/api/rewards/redeem',

  // Favorites
  FAVORITES: '/api/favorites',
};
