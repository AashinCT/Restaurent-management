import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import CustomerLayout from './layouts/CustomerLayout'
import AdminLayout from './layouts/AdminLayout'
import HomePage from './pages/customer/HomePage'
import MenuPage from './pages/customer/MenuPage'
import FoodDetailsPage from './pages/customer/FoodDetailsPage'
import CartPage from './pages/customer/CartPage'
import CheckoutPage from './pages/customer/CheckoutPage'
import OrderTrackingPage from './pages/customer/OrderTrackingPage'
import ReservationPage from './pages/customer/ReservationPage'
import GalleryPage from './pages/customer/GalleryPage'
import ReviewsPage from './pages/customer/ReviewsPage'
import UserDashboard from './pages/customer/UserDashboard'
import OrderHistoryPage from './pages/customer/OrderHistoryPage'
import FavoritesPage from './pages/customer/FavoritesPage'
import NotificationsPage from './pages/customer/NotificationsPage'
import AdminDashboard from './pages/admin/AdminDashboard'
import MenuManagement from './pages/admin/MenuManagement'
import OrdersManagement from './pages/admin/OrdersManagement'
import ReservationManagement from './pages/admin/ReservationManagement'
import OffersManagement from './pages/admin/OffersManagement'
import InventoryManagement from './pages/admin/InventoryManagement'
import DeliveryDashboard from './pages/admin/DeliveryDashboard'
import CustomerManagement from './pages/admin/CustomerManagement'
import ReviewManagement from './pages/admin/ReviewManagement'
import KitchenDisplay from './pages/admin/KitchenDisplay'
import ReportsPage from './pages/admin/ReportsPage'

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('darkMode') === 'true'
    }
    return false
  })

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('darkMode', darkMode)
  }, [darkMode])

  const toggleDarkMode = () => setDarkMode(!darkMode)

  return (
    <Router>
      <Routes>
        {/* Customer Routes */}
        <Route element={<CustomerLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode} />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/food/:id" element={<FoodDetailsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-tracking/:orderId" element={<OrderTrackingPage />} />
          <Route path="/reservation" element={<ReservationPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/orders" element={<OrderHistoryPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
        </Route>

        {/* Admin Routes */}
        <Route element={<AdminLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode} />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/menu" element={<MenuManagement />} />
          <Route path="/admin/orders" element={<OrdersManagement />} />
          <Route path="/admin/reservations" element={<ReservationManagement />} />
          <Route path="/admin/offers" element={<OffersManagement />} />
          <Route path="/admin/inventory" element={<InventoryManagement />} />
          <Route path="/admin/delivery" element={<DeliveryDashboard />} />
          <Route path="/admin/customers" element={<CustomerManagement />} />
          <Route path="/admin/reviews" element={<ReviewManagement />} />
          <Route path="/admin/kitchen" element={<KitchenDisplay />} />
          <Route path="/admin/reports" element={<ReportsPage />} />
        </Route>
      </Routes>
    </Router>
  )
}
