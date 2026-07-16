# Backend Integration Guide

## Overview

This guide explains how to integrate the RestaurantHub backend API with the React frontend. The backend provides RESTful APIs for authentication, food management, orders, reservations, and reviews.

---

## Environment Setup

### 1. Backend Configuration

Create/update `.env` file in the root directory:

```env
# Server Configuration
PORT=3000
NODE_ENV=development
API_URL=http://localhost:3000

# Database Configuration
MONGODB_URI=mongodb+srv://aashinchristopherthampi_db_user:ast@restaurent.vggcs0b.mongodb.net/restauranthub

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRES_IN=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:5173
```

### 2. Running the Server

```bash
# Development mode (server + frontend together)
npm start

# Server only in development
npm run server:dev:v2

# Server in production
npm run server:v2
```

---

## Frontend Integration

### 1. API Service Setup

Create `src/services/api.js`:

```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

// Get token from localStorage
const getAuthToken = () => localStorage.getItem('authToken')

// Common fetch options
const getFetchOptions = (method = 'GET', body = null) => {
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json'
    }
  }

  const token = getAuthToken()
  if (token) {
    options.headers.Authorization = `Bearer ${token}`
  }

  if (body) {
    options.body = JSON.stringify(body)
  }

  return options
}

// Generic fetch wrapper
export async function apiCall(endpoint, options = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...getFetchOptions(options.method || 'GET', options.body),
      ...options
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'API request failed')
    }

    return await response.json()
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}

// Authentication APIs
export const authAPI = {
  register: (data) => apiCall('/auth/register', { method: 'POST', body: data }),
  login: (data) => apiCall('/auth/login', { method: 'POST', body: data }),
  getProfile: () => apiCall('/auth/me'),
  updateProfile: (data) => apiCall('/auth/profile', { method: 'PUT', body: data }),
  addFavorite: (foodId) => apiCall(`/auth/favorites/${foodId}`, { method: 'POST' }),
  removeFavorite: (foodId) => apiCall(`/auth/favorites/${foodId}`, { method: 'DELETE' }),
  addAddress: (data) => apiCall('/auth/addresses', { method: 'POST', body: data })
}

// Food APIs
export const foodAPI = {
  getAll: (params) => {
    const query = new URLSearchParams(params).toString()
    return apiCall(`/foods${query ? '?' + query : ''}`)
  },
  getById: (id) => apiCall(`/foods/${id}`),
  getCategories: () => apiCall('/foods/categories/list'),
  getFeatured: () => apiCall('/foods/featured/list'),
  create: (data) => apiCall('/foods', { method: 'POST', body: data }),
  update: (id, data) => apiCall(`/foods/${id}`, { method: 'PUT', body: data }),
  delete: (id) => apiCall(`/foods/${id}`, { method: 'DELETE' })
}

// Order APIs
export const orderAPI = {
  getAll: (params) => {
    const query = new URLSearchParams(params).toString()
    return apiCall(`/orders${query ? '?' + query : ''}`)
  },
  getMyOrders: () => apiCall('/orders/my-orders'),
  getById: (id) => apiCall(`/orders/${id}`),
  create: (data) => apiCall('/orders', { method: 'POST', body: data }),
  updateStatus: (id, status) => apiCall(`/orders/${id}/status`, { method: 'PUT', body: { status } }),
  updatePaymentStatus: (id, paymentStatus) => apiCall(`/orders/${id}/payment-status`, { method: 'PUT', body: { paymentStatus } }),
  cancel: (id) => apiCall(`/orders/${id}/cancel`, { method: 'PUT' }),
  getAnalytics: () => apiCall('/orders/analytics/summary')
}

// Reservation APIs
export const reservationAPI = {
  getAll: (params) => {
    const query = new URLSearchParams(params).toString()
    return apiCall(`/reservations${query ? '?' + query : ''}`)
  },
  getMyReservations: () => apiCall('/reservations/my-reservations'),
  getById: (id) => apiCall(`/reservations/${id}`),
  getAvailableSlots: (date) => apiCall(`/reservations/available-slots/${date}`),
  create: (data) => apiCall('/reservations', { method: 'POST', body: data }),
  update: (id, data) => apiCall(`/reservations/${id}`, { method: 'PUT', body: data }),
  cancel: (id) => apiCall(`/reservations/${id}/cancel`, { method: 'PUT' }),
  updateStatus: (id, status) => apiCall(`/reservations/${id}/status`, { method: 'PUT', body: { status } }),
  getAnalytics: () => apiCall('/reservations/analytics/summary')
}

// Review APIs
export const reviewAPI = {
  getAll: (params) => {
    const query = new URLSearchParams(params).toString()
    return apiCall(`/reviews${query ? '?' + query : ''}`)
  },
  getByFood: (foodId) => apiCall(`/reviews/food/${foodId}`),
  getById: (id) => apiCall(`/reviews/${id}`),
  create: (data) => apiCall('/reviews', { method: 'POST', body: data }),
  update: (id, data) => apiCall(`/reviews/${id}`, { method: 'PUT', body: data }),
  delete: (id) => apiCall(`/reviews/${id}`, { method: 'DELETE' }),
  markHelpful: (id) => apiCall(`/reviews/${id}/helpful`, { method: 'PUT' }),
  markUnhelpful: (id) => apiCall(`/reviews/${id}/unhelpful`, { method: 'PUT' }),
  getPending: () => apiCall('/reviews/admin/pending'),
  approve: (id) => apiCall(`/reviews/admin/${id}/approve`, { method: 'PUT' }),
  reject: (id) => apiCall(`/reviews/admin/${id}/reject`, { method: 'PUT' })
}

// File Upload APIs
export const fileAPI = {
  upload: async (file) => {
    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch(`${API_BASE_URL}/upload`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${getAuthToken()}`
        },
        body: formData
      })

      if (!response.ok) {
        throw new Error('Upload failed')
      }

      return await response.json()
    } catch (error) {
      console.error('Upload Error:', error)
      throw error
    }
  },
  uploadMultiple: async (files) => {
    const formData = new FormData()
    files.forEach(file => formData.append('files', file))

    try {
      const response = await fetch(`${API_BASE_URL}/upload-multiple`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${getAuthToken()}`
        },
        body: formData
      })

      if (!response.ok) {
        throw new Error('Upload failed')
      }

      return await response.json()
    } catch (error) {
      console.error('Upload Error:', error)
      throw error
    }
  },
  getAll: () => apiCall('/files'),
  delete: (filename) => apiCall(`/files/${filename}`, { method: 'DELETE' })
}
```

### 2. Environment Variables

Create `.env.local` for frontend:

```env
VITE_API_URL=http://localhost:3000/api
```

### 3. Authentication Context

Create `src/context/AuthContext.jsx`:

```javascript
import React, { createContext, useState, useEffect } from 'react'
import { authAPI } from '../services/api'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Check if user is logged in
  useEffect(() => {
    const token = localStorage.getItem('authToken')
    if (token) {
      fetchUser()
    } else {
      setLoading(false)
    }
  }, [])

  async function fetchUser() {
    try {
      const response = await authAPI.getProfile()
      setUser(response.user)
    } catch (err) {
      localStorage.removeItem('authToken')
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  async function login(email, password) {
    setLoading(true)
    setError(null)
    try {
      const response = await authAPI.login({ email, password })
      localStorage.setItem('authToken', response.token)
      setUser(response.user)
      return response
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  async function register(data) {
    setLoading(true)
    setError(null)
    try {
      const response = await authAPI.register(data)
      localStorage.setItem('authToken', response.token)
      setUser(response.user)
      return response
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  function logout() {
    localStorage.removeItem('authToken')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, error, login, register, logout, fetchUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return React.useContext(AuthContext)
}
```

### 4. Usage in Components

#### Login Example (src/pages/customer/LoginPage.jsx):

```javascript
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await login(email, password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button type="submit">Login</button>
    </form>
  )
}
```

#### Fetch Foods Example (src/pages/customer/MenuPage.jsx):

```javascript
import { useEffect, useState } from 'react'
import { foodAPI } from '../services/api'

export default function MenuPage() {
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('all')

  useEffect(() => {
    async function fetchFoods() {
      try {
        const data = await foodAPI.getAll({
          category: category !== 'all' ? category : undefined
        })
        setFoods(data)
      } catch (err) {
        console.error('Failed to load foods:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchFoods()
  }, [category])

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="all">All Categories</option>
        <option value="Main Course">Main Course</option>
        <option value="Desserts">Desserts</option>
      </select>

      <div className="grid">
        {foods.map(food => (
          <div key={food._id} className="food-card">
            <h3>{food.name}</h3>
            <p>{food.description}</p>
            <p>${food.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  )
}
```

#### Create Order Example (src/pages/customer/CheckoutPage.jsx):

```javascript
import { orderAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function CheckoutPage() {
  const { user } = useAuth()
  const [cartItems, setCartItems] = useState([])

  async function handleCheckout() {
    try {
      const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
      const tax = total * 0.08
      const delivery = 5

      const response = await orderAPI.create({
        customer: {
          name: user.name,
          email: user.email,
          phone: user.phone,
          address: user.address
        },
        items: cartItems.map(item => ({
          foodId: item._id,
          name: item.name,
          quantity: item.quantity,
          price: item.price
        })),
        subtotal: total,
        tax,
        deliveryCharge: delivery,
        paymentMethod: 'Credit Card',
        deliveryType: 'Delivery'
      })

      alert('Order created successfully!')
      console.log('Order:', response.order)
    } catch (err) {
      alert('Failed to create order: ' + err.message)
    }
  }

  return (
    <div>
      {/* Checkout UI */}
      <button onClick={handleCheckout}>Place Order</button>
    </div>
  )
}
```

#### Create Reservation Example (src/pages/customer/ReservationPage.jsx):

```javascript
import { reservationAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { useState, useEffect } from 'react'

export default function ReservationPage() {
  const { user } = useAuth()
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [availableSlots, setAvailableSlots] = useState([])
  const [guests, setGuests] = useState(2)

  useEffect(() => {
    if (date) {
      fetchAvailableSlots()
    }
  }, [date])

  async function fetchAvailableSlots() {
    try {
      const data = await reservationAPI.getAvailableSlots(date)
      setAvailableSlots(data.availableSlots)
    } catch (err) {
      console.error('Failed to load available slots:', err)
    }
  }

  async function handleReservation() {
    try {
      const response = await reservationAPI.create({
        customer: {
          name: user.name,
          email: user.email,
          phone: user.phone
        },
        date,
        time,
        numberOfGuests: guests,
        specialRequests: ''
      })

      alert('Reservation confirmed!')
      console.log('Reservation:', response.reservation)
    } catch (err) {
      alert('Failed to create reservation: ' + err.message)
    }
  }

  return (
    <div>
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <select value={time} onChange={(e) => setTime(e.target.value)}>
        <option value="">Select time</option>
        {availableSlots.map(slot => (
          <option key={slot} value={slot}>{slot}</option>
        ))}
      </select>
      <input type="number" min="1" max="20" value={guests} onChange={(e) => setGuests(Number(e.target.value))} />
      <button onClick={handleReservation}>Reserve Table</button>
    </div>
  )
}
```

### 5. Setup Provider in Main App

Update `src/main.jsx`:

```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
)
```

---

## MongoDB Connection Troubleshooting

If you get "MongoDB connection error":

### Solution 1: IP Whitelist
1. Go to MongoDB Atlas (https://www.mongodb.com/cloud/atlas)
2. Navigate to Network Access
3. Add your IP address to the whitelist
4. Or add 0.0.0.0/0 to allow all IPs (not recommended for production)

### Solution 2: Connection String
Verify your MongoDB URI is correct in `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name
```

### Solution 3: Network Issues
- Check your internet connection
- Ensure MongoDB Atlas cluster is running
- Try connecting from a different network

---

## Testing API Endpoints

### Using Postman

1. Import the API endpoints from API_DOCUMENTATION.md
2. Set up environment variables:
   - `base_url`: http://localhost:3000/api
   - `token`: Your JWT token (get from login response)

3. Test endpoints:
   - Register user
   - Login to get token
   - Add token to Authorization header (Bearer <token>)
   - Test protected endpoints

### Using cURL

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "phone": "+1234567890"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'

# Get profile (replace TOKEN with actual token)
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer TOKEN"
```

---

## Development Tips

1. **Use React Query/SWR for data fetching** - Better than manual useState/useEffect
2. **Create custom hooks** - e.g., `useFoods()`, `useOrders()` wrapping API calls
3. **Error handling** - Always wrap API calls in try-catch
4. **Loading states** - Show loading indicators while fetching
5. **Caching** - Cache frequently used data (foods, categories)
6. **Token refresh** - Implement automatic token refresh before expiry

---

## Next Steps

1. Implement authentication flow in React
2. Build shopping cart with localStorage or Context API
3. Integrate order creation workflow
4. Add real-time order tracking (Socket.io)
5. Implement push notifications
6. Add payment gateway integration (Stripe, PayPal)

---

## Support

For questions or issues, refer to:
- API_DOCUMENTATION.md - Complete API reference
- .env.example - Environment variables
- MongoDB connection issues - See Troubleshooting section above
