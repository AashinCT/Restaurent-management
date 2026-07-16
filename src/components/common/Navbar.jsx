import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, Moon, Sun, ShoppingCart, User, Bell } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Navbar({ darkMode, toggleDarkMode }) {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Menu', href: '/menu' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Reservation', href: '/reservation' },
    { name: 'Reviews', href: '/reviews' },
  ]

  return (
    <nav className={`fixed top-0 w-full z-50 ${darkMode ? 'bg-dark-bg/95' : 'bg-light-bg/95'} backdrop-blur-md border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-2xl font-playfair font-bold bg-gradient-luxury bg-clip-text text-transparent"
            >
              RestaurantHub
            </motion.div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-primary hover:text-white ${
                  darkMode ? 'text-gray-200 hover:bg-primary' : 'text-gray-700 hover:bg-primary'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            {/* Search Bar - Hidden on mobile */}
            <div className="hidden md:flex items-center">
              <input
                type="text"
                placeholder="Search..."
                className={`px-4 py-2 rounded-lg ${
                  darkMode
                    ? 'bg-gray-800 text-white placeholder-gray-400 border border-gray-700'
                    : 'bg-gray-100 text-gray-900 placeholder-gray-500 border border-gray-300'
                } focus:outline-none focus:border-primary`}
              />
            </div>

            {/* Icons */}
            <Link to="/notifications" className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'} transition-colors`}>
              <Bell size={20} />
            </Link>
            <Link to="/cart" className={`p-2 rounded-lg relative ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'} transition-colors`}>
              <ShoppingCart size={20} />
              <span className="absolute top-0 right-0 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
            </Link>
            <Link to="/dashboard" className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'} transition-colors`}>
              <User size={20} />
            </Link>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg ${darkMode ? 'bg-gray-800 text-yellow-400' : 'bg-gray-100 text-gray-700'} transition-colors`}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`md:hidden pb-4 ${darkMode ? 'border-t border-gray-700' : 'border-t border-gray-200'}`}
          >
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </motion.div>
        )}
      </div>
    </nav>
  )
}
