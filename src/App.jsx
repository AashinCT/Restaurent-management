import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import { AuthProvider, useAuth } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import ErrorBoundary from './components/common/ErrorBoundary'

// Layouts
import CustomerLayout from './layouts/CustomerLayout'
import AdminLayout from './layouts/AdminLayout'

// Auth pages
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'

// Customer pages
import HomePage          from './pages/customer/HomePage'
import AboutPage         from './pages/customer/AboutPage'
import MenuPage          from './pages/customer/MenuPage'
import FoodDetailsPage   from './pages/customer/FoodDetailsPage'
import CartPage          from './pages/customer/CartPage'
import CheckoutPage      from './pages/customer/CheckoutPage'
import OrderTrackingPage from './pages/customer/OrderTrackingPage'
import ReservationPage   from './pages/customer/ReservationPage'
import GalleryPage       from './pages/customer/GalleryPage'
import ReviewsPage       from './pages/customer/ReviewsPage'
import UserDashboard     from './pages/customer/UserDashboard'
import OrderHistoryPage  from './pages/customer/OrderHistoryPage'
import FavoritesPage     from './pages/customer/FavoritesPage'
import NotificationsPage from './pages/customer/NotificationsPage'

// Admin pages
import AdminDashboard        from './pages/admin/AdminDashboard'
import MenuManagement        from './pages/admin/MenuManagement'
import OrdersManagement      from './pages/admin/OrdersManagement'
import ReservationManagement from './pages/admin/ReservationManagement'
import OffersManagement      from './pages/admin/OffersManagement'
import InventoryManagement   from './pages/admin/InventoryManagement'
import DeliveryDashboard     from './pages/admin/DeliveryDashboard'
import CustomerManagement    from './pages/admin/CustomerManagement'
import ReviewManagement      from './pages/admin/ReviewManagement'
import KitchenDisplay        from './pages/admin/KitchenDisplay'
import ReportsPage           from './pages/admin/ReportsPage'

// 404 page
import NotFoundPage from './pages/NotFoundPage'

// ─────────────────────────────────────────────────────────
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30_000,
      refetchOnWindowFocus: false,
    },
  },
})

// ── Full-screen spinner (used while auth is loading) ──────
function FullScreenSpinner() {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center gap-4">
      <div className="w-14 h-14 border-4 border-secondary border-t-transparent rounded-full animate-spin" />
      <p className="text-gray-400 text-sm font-medium tracking-wide">Loading RestaurantHub…</p>
    </div>
  )
}

// ── Route guards ──────────────────────────────────────────
function PrivateRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()
  if (loading) return <FullScreenSpinner />
  return isAuthenticated ? children : <Navigate to="/login" replace />
}

function AdminRoute({ children }) {
  const { isAuthenticated, loading, user } = useAuth()
  if (loading) return <FullScreenSpinner />
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (user?.role !== 'admin') return <Navigate to="/" replace />
  return children
}

// ── Main routes component ─────────────────────────────────
function AppRoutes() {
  const [darkMode, setDarkMode] = useState(() => {
    try { return localStorage.getItem('rh_dark') === 'true' } catch { return false }
  })

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    try { localStorage.setItem('rh_dark', String(darkMode)) } catch {}
  }, [darkMode])

  const toggleDarkMode = () => setDarkMode(d => !d)
  const layoutProps = { darkMode, toggleDarkMode }

  return (
    <Routes>
      {/* ── Auth ───────────────────────────────────────────── */}
      <Route path="/login"    element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* ── Customer portal ────────────────────────────────── */}
      <Route element={<CustomerLayout {...layoutProps} />}>
        <Route path="/"            element={<HomePage />} />
        <Route path="/about"       element={<AboutPage />} />
        <Route path="/menu"        element={<MenuPage />} />
        <Route path="/food/:id"    element={<FoodDetailsPage />} />
        <Route path="/gallery"     element={<GalleryPage />} />
        <Route path="/reviews"     element={<ReviewsPage />} />
        <Route path="/reservation" element={<ReservationPage />} />
        <Route path="/cart"        element={<CartPage />} />

        {/* Protected customer routes */}
        <Route path="/checkout"                element={<PrivateRoute><CheckoutPage /></PrivateRoute>} />
        <Route path="/order-tracking/:orderId" element={<PrivateRoute><OrderTrackingPage /></PrivateRoute>} />
        <Route path="/dashboard"               element={<PrivateRoute><UserDashboard /></PrivateRoute>} />
        <Route path="/orders"                  element={<PrivateRoute><OrderHistoryPage /></PrivateRoute>} />
        <Route path="/favorites"               element={<PrivateRoute><FavoritesPage /></PrivateRoute>} />
        <Route path="/notifications"           element={<PrivateRoute><NotificationsPage /></PrivateRoute>} />
      </Route>

      {/* ── Admin portal ───────────────────────────────────── */}
      <Route element={<AdminRoute><AdminLayout {...layoutProps} /></AdminRoute>}>
        <Route path="/admin"              element={<AdminDashboard />} />
        <Route path="/admin/menu"         element={<MenuManagement />} />
        <Route path="/admin/orders"       element={<OrdersManagement />} />
        <Route path="/admin/reservations" element={<ReservationManagement />} />
        <Route path="/admin/offers"       element={<OffersManagement />} />
        <Route path="/admin/inventory"    element={<InventoryManagement />} />
        <Route path="/admin/delivery"     element={<DeliveryDashboard />} />
        <Route path="/admin/customers"    element={<CustomerManagement />} />
        <Route path="/admin/reviews"      element={<ReviewManagement />} />
        <Route path="/admin/kitchen"      element={<KitchenDisplay />} />
        <Route path="/admin/reports"      element={<ReportsPage />} />
      </Route>

      {/* ── 404 ────────────────────────────────────────────── */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

// ── Root application ──────────────────────────────────────
export default function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <CartProvider>
            <Router>
              <AppRoutes />
              <Toaster
                position="top-right"
                gutter={10}
                toastOptions={{
                  duration: 3500,
                  style: {
                    background: '#1a1a1a',
                    color: '#fff',
                    border: '1px solid #D4AF37',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontFamily: 'Poppins, sans-serif',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                  },
                  success: { iconTheme: { primary: '#D4AF37', secondary: '#1a1a1a' } },
                  error:   { iconTheme: { primary: '#FF3D57', secondary: '#fff' } },
                  loading: { iconTheme: { primary: '#D4AF37', secondary: '#1a1a1a' } },
                }}
              />
            </Router>
          </CartProvider>
        </AuthProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  )
}
