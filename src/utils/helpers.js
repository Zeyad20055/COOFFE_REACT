// ===== Helper Utilities =====

/**
 * Format price to Egyptian Pounds
 */
export const formatPrice = (price) => {
  return `${price.toFixed(0)} ج.م`;
};

/**
 * Calculate discount percentage
 */
export const calcDiscount = (price, oldPrice) => {
  if (!oldPrice) return null;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
};

/**
 * Calculate cart total
 */
export const calcTotal = (items) => {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
};

/**
 * Calculate cart item count
 */
export const calcItemCount = (items) => {
  return items.reduce((sum, item) => sum + item.quantity, 0);
};

/**
 * Validate email format
 */
export const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

/**
 * Validate phone number (Egyptian)
 */
export const isValidPhone = (phone) => {
  return /^(010|011|012|015)\d{8}$/.test(phone);
};

/**
 * Truncate text
 */
export const truncate = (text, maxLength = 80) => {
  if (!text) return '';
  return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
};

/**
 * Generate star rating array
 */
export const getStars = (rating) => {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return { full, half, empty };
};

/**
 * Render star rating as string
 */
export const renderStars = (rating) => {
  const { full, half, empty } = getStars(rating);
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
};

/**
 * Get delivery time estimate
 */
export const getDeliveryTime = () => {
  const min = 25;
  const max = 45;
  return `${min}–${max} دقيقة`;
};

/**
 * Debounce function
 */
export const debounce = (func, wait) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};
