import axios from 'axios'

const API_BASE = 'http://localhost:3000/api'

const api = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
})

// Request interceptor – attach token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('rh_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor – handle 401 and refresh token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true
      
      const refreshToken = localStorage.getItem('rh_refresh_token')
      if (refreshToken) {
        try {
          const refreshRes = await axios.post(`${API_BASE}/auth/refresh-token`, { 
            refreshToken 
          })
          
          const newAccessToken = refreshRes.data.data.accessToken
          localStorage.setItem('rh_token', newAccessToken)
          
          // Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`
          return api(originalRequest)
        } catch (refreshError) {
          // Refresh failed, clear tokens and redirect to login
          localStorage.removeItem('rh_token')
          localStorage.removeItem('rh_refresh_token')
          localStorage.removeItem('rh_user')
          window.location.href = '/login'
          return Promise.reject(refreshError)
        }
      } else {
        // No refresh token, redirect to login
        localStorage.removeItem('rh_token')
        localStorage.removeItem('rh_user')
        window.location.href = '/login'
      }
    }
    
    return Promise.reject(error)
  }
)

export default api

// ── Auth ──────────────────────────────────────────────────
export const authAPI = {
  register: (d) => api.post('/auth/register', d),
  login: (d) => api.post('/auth/login', d),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
  updateProfile: (d) => api.put('/auth/profile', d),
  changePassword: (d) => api.post('/auth/change-password', d),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, d) => api.post(`/auth/reset-password/${token}`, d),
  verifyEmail: (token) => api.post(`/auth/verify-email/${token}`),
  requestEmailVerification: () => api.post('/auth/request-email-verification'),
  refreshToken: (token) => api.post('/auth/refresh-token', { refreshToken: token }),
  addFavorite: (id) => api.post(`/auth/favorites/${id}`),
  removeFavorite: (id) => api.delete(`/auth/favorites/${id}`),
  addAddress: (d) => api.post('/auth/addresses', d),
}

// ── Foods ─────────────────────────────────────────────────
export const foodsAPI = {
  getAll: (params) => api.get('/foods', { params }),
  getOne: (id) => api.get(`/foods/${id}`),
  getFeatured: () => api.get('/foods/featured/list'),
  getCategories: () => api.get('/foods/categories/list'),
  create: (d) => api.post('/foods', d),
  update: (id, d) => api.put(`/foods/${id}`, d),
  delete: (id) => api.delete(`/foods/${id}`),
  toggleAvailability: (id, isAvailable) => api.put(`/foods/${id}`, { isAvailable }),
}

// ── Orders ────────────────────────────────────────────────
export const ordersAPI = {
  getAll: (params) => api.get('/orders', { params }),
  getMyOrders: () => api.get('/orders/my-orders'),
  getOne: (id) => api.get(`/orders/${id}`),
  create: (d) => api.post('/orders', d),
  updateStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
  updatePaymentStatus: (id, paymentStatus) => api.put(`/orders/${id}/payment-status`, { paymentStatus }),
  cancel: (id) => api.put(`/orders/${id}/cancel`),
  getAnalytics: () => api.get('/orders/analytics/summary'),
}

// ── Reservations ──────────────────────────────────────────
export const reservationsAPI = {
  getAll: (params) => api.get('/reservations', { params }),
  getOne: (id) => api.get(`/reservations/${id}`),
  create: (d) => api.post('/reservations', d),
  updateStatus: (id, status) => api.put(`/reservations/${id}/status`, { status }),
  getAvailableSlots: (date) => api.get(`/reservations/available-slots/${date}`),
  getAnalytics: () => api.get('/reservations/analytics/summary'),
}

// ── Reviews ───────────────────────────────────────────────
export const reviewsAPI = {
  getAll: (params) => api.get('/reviews', { params }),
  create: (d) => api.post('/reviews', d),
  approve: (id) => api.put(`/reviews/${id}`, { status: 'approved' }),
  reject: (id) => api.put(`/reviews/${id}`, { status: 'rejected' }),
  delete: (id) => api.delete(`/reviews/${id}`),
}

// ── Users (admin) ─────────────────────────────────────────
export const usersAPI = {
  getAll: (params) => api.get('/users', { params }),
  getOne: (id) => api.get(`/users/${id}`),
  block: (id) => api.put(`/users/${id}/block`),
  unblock: (id) => api.put(`/users/${id}/unblock`),
}

// ── Coupons ───────────────────────────────────────────────
export const couponsAPI = {
  getAll: () => api.get('/coupons'),
  create: (d) => api.post('/coupons', d),
  update: (id, d) => api.put(`/coupons/${id}`, d),
  delete: (id) => api.delete(`/coupons/${id}`),
  validate: (code, amount) => api.post('/coupons/validate', { code, amount }),
}
