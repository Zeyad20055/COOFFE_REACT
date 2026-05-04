import axios from 'axios';

// ===== Axios Instance =====
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ── Request Interceptor (attach JWT) ──────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response Interceptor (handle 401) ─────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ===== Auth Endpoints =====
export const authAPI = {
  login:    (credentials) => api.post('/auth/login', credentials),
  register: (userData)    => api.post('/auth/register', userData),
  logout:   ()            => api.post('/auth/logout'),
  getMe:    ()            => api.get('/auth/me'),
  updateProfile: (data)   => api.put('/auth/profile', data),
};

// ===== Products Endpoints =====
export const productsAPI = {
  getAll:       (params)   => api.get('/products', { params }),
  getById:      (id)       => api.get(`/products/${id}`),
  getByCategory:(category) => api.get(`/products?category=${category}`),
  getPopular:   ()         => api.get('/products?popular=true'),
  search:       (query)    => api.get(`/products?search=${query}`),
};

// ===== Orders Endpoints =====
export const ordersAPI = {
  create:  (orderData) => api.post('/orders', orderData),
  getAll:  ()          => api.get('/orders'),
  getById: (id)        => api.get(`/orders/${id}`),
  cancel:  (id)        => api.put(`/orders/${id}/cancel`),
};

// ===== Cart Endpoints (server-side cart) =====
export const cartAPI = {
  get:         ()                   => api.get('/cart'),
  addItem:     (productId, qty)     => api.post('/cart', { productId, quantity: qty }),
  updateItem:  (productId, qty)     => api.put(`/cart/${productId}`, { quantity: qty }),
  removeItem:  (productId)          => api.delete(`/cart/${productId}`),
  clear:       ()                   => api.delete('/cart'),
};

export default api;
