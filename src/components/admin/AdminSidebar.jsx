import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, UtensilsCrossed, ShoppingBag, CalendarDays,
  Tag, Package, Truck, Users, Star, ChefHat, BarChart3,
  ChevronLeft, Utensils
} from 'lucide-react'

const navItems = [
  { label: 'Dashboard', icon: <LayoutDashboard size={18} />, href: '/admin' },
  { label: 'Menu', icon: <UtensilsCrossed size={18} />, href: '/admin/menu' },
  { label: 'Orders', icon: <ShoppingBag size={18} />, href: '/admin/orders' },
  { label: 'Reservations', icon: <CalendarDays size={18} />, href: '/admin/reservations' },
  { label: 'Offers & Coupons', icon: <Tag size={18} />, href: '/admin/offers' },
  { label: 'Inventory', icon: <Package size={18} />, href: '/admin/inventory' },
  { label: 'Delivery', icon: <Truck size={18} />, href: '/admin/delivery' },
  { label: 'Customers', icon: <Users size={18} />, href: '/admin/customers' },
  { label: 'Reviews', icon: <Star size={18} />, href: '/admin/reviews' },
  { label: 'Kitchen Display', icon: <ChefHat size={18} />, href: '/admin/kitchen' },
  { label: 'Reports', icon: <BarChart3 size={18} />, href: '/admin/reports' },
]

export default function AdminSidebar({ open, setOpen, darkMode }) {
  const location = useLocation()

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-20 lg:hidden"
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{ width: open ? 240 : 64 }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        className={`relative shrink-0 flex flex-col overflow-hidden z-30 ${
          darkMode ? 'bg-gray-950 border-gray-800' : 'bg-gray-900 border-gray-700'
        } border-r h-full`}
      >
        {/* Logo */}
        <div className="flex items-center h-16 px-4 shrink-0 border-b border-white/10">
          <div className="w-8 h-8 bg-gradient-luxury rounded-lg flex items-center justify-center shrink-0">
            <Utensils size={16} className="text-white" />
          </div>
          <AnimatePresence>
            {open && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="ml-3 text-white font-playfair font-bold text-base whitespace-nowrap"
              >
                RestaurantHub
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 py-4 overflow-y-auto overflow-x-hidden">
          {navItems.map(item => {
            const active = location.pathname === item.href
            return (
              <Link
                key={item.href}
                to={item.href}
                title={!open ? item.label : undefined}
                className={`flex items-center gap-3 mx-2 my-0.5 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                  active
                    ? 'bg-gradient-luxury text-white shadow-md'
                    : 'text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="shrink-0">{item.icon}</span>
                <AnimatePresence>
                  {open && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-sm font-medium whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            )
          })}
        </nav>

        {/* Collapse Button */}
        <button
          onClick={() => setOpen(!open)}
          className="absolute -right-3 top-20 w-6 h-6 bg-gray-700 hover:bg-gray-600 border border-gray-600 rounded-full flex items-center justify-center text-gray-300 hover:text-white transition-all shadow-md"
        >
          <motion.span animate={{ rotate: open ? 0 : 180 }} transition={{ duration: 0.25 }}>
            <ChevronLeft size={12} />
          </motion.span>
        </button>
      </motion.aside>
    </>
  )
}
