import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard, UtensilsCrossed, ShoppingCart, Calendar, Gift,
  Package, Truck, Users, MessageSquare, ChefHat, BarChart3, ChevronRight
} from 'lucide-react'

export default function AdminSidebar({ open, setOpen, darkMode }) {
  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/admin', badge: null },
    { name: 'Menu Management', icon: UtensilsCrossed, href: '/admin/menu', badge: null },
    { name: 'Orders', icon: ShoppingCart, href: '/admin/orders', badge: '12' },
    { name: 'Reservations', icon: Calendar, href: '/admin/reservations', badge: '5' },
    { name: 'Offers', icon: Gift, href: '/admin/offers', badge: null },
    { name: 'Inventory', icon: Package, href: '/admin/inventory', badge: null },
    { name: 'Delivery', icon: Truck, href: '/admin/delivery', badge: null },
    { name: 'Customers', icon: Users, href: '/admin/customers', badge: null },
    { name: 'Reviews', icon: MessageSquare, href: '/admin/reviews', badge: null },
    { name: 'Kitchen Display', icon: ChefHat, href: '/admin/kitchen', badge: '8' },
    { name: 'Reports', icon: BarChart3, href: '/admin/reports', badge: null },
  ]

  const sidebarVariants = {
    open: { x: 0 },
    closed: { x: '-100%' }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.05 }
    })
  }

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
        />
      )}

      {/* Sidebar */}
      <motion.div
        variants={sidebarVariants}
        initial="closed"
        animate={open ? 'open' : 'closed'}
        transition={{ duration: 0.3 }}
        className={`fixed md:relative w-64 h-screen flex flex-col z-40 ${
          darkMode ? 'bg-gray-900 text-white' : 'bg-gray-900 text-white'
        }`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-800">
          <h2 className="text-2xl font-playfair font-bold bg-gradient-luxury bg-clip-text text-transparent">
            RestaurantHub
          </h2>
          <p className="text-xs text-gray-400 mt-1">Admin Dashboard</p>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {menuItems.map((item, idx) => (
            <motion.div key={item.name} custom={idx} variants={itemVariants} initial="hidden" animate="visible">
              <Link
                to={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-300 group hover:bg-primary hover:shadow-lg ${
                  darkMode ? 'hover:text-white' : 'text-gray-300 hover:text-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <item.icon size={20} className="group-hover:scale-110 transition-transform" />
                  <span className="font-poppins text-sm font-medium">{item.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  {item.badge && (
                    <span className="bg-danger text-white text-xs font-bold px-2 py-1 rounded-full">
                      {item.badge}
                    </span>
                  )}
                  <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Link>
            </motion.div>
          ))}
        </nav>

        {/* Footer */}
        <div className={`p-4 border-t ${darkMode ? 'border-gray-800' : 'border-gray-700'}`}>
          <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-800">
            <div className="w-10 h-10 rounded-full bg-gradient-luxury flex items-center justify-center text-white font-bold">
              AD
            </div>
            <div>
              <p className="text-sm font-semibold">Admin User</p>
              <p className="text-xs text-gray-400">admin@restauranthub.com</p>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  )
}
