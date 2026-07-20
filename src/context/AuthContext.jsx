import { createContext, useContext, useReducer, useEffect, useCallback } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

const API_BASE = 'http://localhost:3000/api'

const AuthContext = createContext(null)

const initialState = {
  user: null,
  token: null,
  loading: true,
  isAuthenticated: false,
}

function authReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        loading: false,
      }
    case 'UPDATE_USER':
      return { ...state, user: { ...state.user, ...action.payload } }
    case 'LOGOUT':
      return { ...initialState, loading: false }
    default:
      return state
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState)

  // Set axios default auth header
  useEffect(() => {
    if (state.token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${state.token}`
    } else {
      delete axios.defaults.headers.common['Authorization']
    }
  }, [state.token])

  // Load user from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem('rh_token')
    const user = localStorage.getItem('rh_user')
    if (token && user) {
      try {
        const parsedUser = JSON.parse(user)
        dispatch({ type: 'LOGIN_SUCCESS', payload: { user: parsedUser, token } })
        // Verify token is still valid
        axios.get(`${API_BASE}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` }
        }).then(res => {
          dispatch({ type: 'UPDATE_USER', payload: res.data.user })
        }).catch(() => {
          // Token expired
          logout()
        })
      } catch {
        dispatch({ type: 'SET_LOADING', payload: false })
      }
    } else {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }, [])

  const login = useCallback(async (email, password) => {
    try {
      const { data } = await axios.post(`${API_BASE}/auth/login`, { email, password })
      localStorage.setItem('rh_token', data.token)
      localStorage.setItem('rh_user', JSON.stringify(data.user))
      dispatch({ type: 'LOGIN_SUCCESS', payload: { user: data.user, token: data.token } })
      toast.success(`Welcome back, ${data.user.name}!`)
      return { success: true, user: data.user }
    } catch (err) {
      const msg = err.response?.data?.error || 'Login failed'
      toast.error(msg)
      return { success: false, error: msg }
    }
  }, [])

  const register = useCallback(async (formData) => {
    try {
      const { data } = await axios.post(`${API_BASE}/auth/register`, formData)
      localStorage.setItem('rh_token', data.token)
      localStorage.setItem('rh_user', JSON.stringify(data.user))
      dispatch({ type: 'LOGIN_SUCCESS', payload: { user: data.user, token: data.token } })
      toast.success('Account created successfully!')
      return { success: true, user: data.user }
    } catch (err) {
      const msg = err.response?.data?.error || err.message || 'Registration failed'
      console.error('Registration error:', msg)
      toast.error(msg)
      return { success: false, error: msg }
    }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('rh_token')
    localStorage.removeItem('rh_user')
    dispatch({ type: 'LOGOUT' })
    toast.success('Logged out successfully')
  }, [])

  const updateProfile = useCallback(async (profileData) => {
    try {
      const { data } = await axios.put(`${API_BASE}/auth/profile`, profileData)
      dispatch({ type: 'UPDATE_USER', payload: data.user })
      localStorage.setItem('rh_user', JSON.stringify({ ...state.user, ...data.user }))
      toast.success('Profile updated!')
      return { success: true }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Update failed')
      return { success: false }
    }
  }, [state.user])

  const addFavorite = useCallback(async (foodId) => {
    try {
      await axios.post(`${API_BASE}/auth/favorites/${foodId}`)
      dispatch({ type: 'UPDATE_USER', payload: { favoriteItems: [...(state.user?.favoriteItems || []), foodId] } })
      toast.success('Added to favorites!')
    } catch {
      toast.error('Failed to add favorite')
    }
  }, [state.user])

  const removeFavorite = useCallback(async (foodId) => {
    try {
      await axios.delete(`${API_BASE}/auth/favorites/${foodId}`)
      dispatch({ type: 'UPDATE_USER', payload: { favoriteItems: (state.user?.favoriteItems || []).filter(id => id !== foodId) } })
      toast.success('Removed from favorites')
    } catch {
      toast.error('Failed to remove favorite')
    }
  }, [state.user])

  return (
    <AuthContext.Provider value={{
      ...state,
      login,
      register,
      logout,
      updateProfile,
      addFavorite,
      removeFavorite,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
