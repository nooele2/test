/**
 * Get browser locale (e.g., 'en-US', 'th-TH')
 */
export const getLocale = () => {
  return navigator.language || 'en-US';
};

/**
 * Get timezone offset string (e.g., 'UTC+7')
 */
export const getTimezone = () => {
  const offset = -(new Date().getTimezoneOffset() / 60);
  const sign = offset >= 0 ? '+' : '';
  return `UTC${sign}${offset}`;
};

/**
 * Generate a unique conversation ID
 */
export const generateConversationId = () => {
  return `conv-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
};

/**
 * Format ISO timestamp to readable time (e.g., '12:30 PM')
 */
export const formatTime = (isoString) => {
  const date = new Date(isoString);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

/**
 * Format ISO timestamp to readable date (e.g., 'Mar 1, 2026')
 */
export const formatDate = (isoString) => {
  const date = new Date(isoString);
  return date.toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

/**
 * Format price with currency (e.g., '฿189.00')
 */
export const formatPrice = (amount, currency = 'THB') => {
  const symbols = { THB: '฿', USD: '$', EUR: '€' };
  const symbol = symbols[currency] || currency;
  return `${symbol}${Number(amount).toFixed(2)}`;
};

/**
 * Extract error message from API error response
 */
export const getErrorMessage = (error) => {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.response?.data?.error) {
    return error.response.data.error.replace(/_/g, ' ');
  }
  if (error.message) {
    return error.message;
  }
  return 'Something went wrong';
};
