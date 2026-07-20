import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, Moon, Sun, Bell, LogOut, User, Home } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'

export default function AdminTopbar({ toggleSidebar, darkMode, toggleDarkMode }) {
  const { user, logout } = useAuth()
  const [notifOpen, setNotifOpen] = useState(false)

  const notifications = [
    { id: 1, msg: 'New order #ORD00123 received', time: '2 min ago', unread: true },
    { id: 2, msg: 'Table reservation approved', time: '15 min ago', unread: true },
    { id: 3, msg: 'Low stock alert: Tomatoes', time: '1 hr ago', unread: false },
  ]

  return (
    <header className={`h-16 flex items-center justify-between px-6 border-b shrink-0 ${
      darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'
    }`}>
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className={`p-2 rounded-lg transition-colors ${
            darkMode ? 'text-gray-400 hover:bg-gray-800 hover:text-white' : 'text-gray-500 hover:bg-gray-100'
          }`}
        >
          <Menu size={20} />
        </button>
        <div>
          <p className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Admin Panel</p>
          <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Dark Mode */}
        <button
          onClick={toggleDarkMode}
          className={`p-2 rounded-lg transition-colors ${
            darkMode ? 'text-gray-400 hover:bg-gray-800 hover:text-white' : 'text-gray-500 hover:bg-gray-100'
          }`}
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* View Site */}
        <Link
          to="/"
          className={`p-2 rounded-lg transition-colors ${
            darkMode ? 'text-gray-400 hover:bg-gray-800 hover:text-white' : 'text-gray-500 hover:bg-gray-100'
          }`}
          title="View customer site"
        >
          <Home size={18} />
        </Link>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className={`relative p-2 rounded-lg transition-colors ${
              darkMode ? 'text-gray-400 hover:bg-gray-800 hover:text-white' : 'text-gray-500 hover:bg-gray-100'
            }`}
          >
            <Bell size={18} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className={`absolute right-0 top-full mt-2 w-80 rounded-xl shadow-luxury border z-50 overflow-hidden ${
                  darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'
                }`}
              >
                <div className={`px-4 py-3 border-b flex items-center justify-between ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                  <p className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>Notifications</p>
                  <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-medium">
                    {notifications.filter(n => n.unread).length} new
                  </span>
                </div>
                {notifications.map(n => (
                  <div
                    key={n.id}
                    className={`flex items-start gap-3 px-4 py-3 border-b transition-colors cursor-pointer ${
                      n.unread
                        ? darkMode ? 'bg-secondary/5 border-gray-700' : 'bg-amber-50 border-gray-100'
                        : darkMode ? 'border-gray-700 hover:bg-gray-800' : 'border-gray-100 hover:bg-gray-50'
                    }`}
                  >
                    <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.unread ? 'bg-secondary' : 'bg-gray-300'}`} />
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>{n.msg}</p>
                      <p className={`text-xs mt-0.5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{n.time}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Admin Profile */}
        <div className="flex items-center gap-2 ml-1">
          <div className="w-8 h-8 bg-gradient-luxury rounded-full flex items-center justify-center text-white text-sm font-bold">
            {user?.name?.charAt(0).toUpperCase() || 'A'}
          </div>
          <div className="hidden sm:block">
            <p className={`text-sm font-medium leading-none ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {user?.name || 'Admin'}
            </p>
            <p className={`text-xs mt-0.5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>Administrator</p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="p-2 rounded-lg text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors ml-1"
          title="Logout"
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  )
}
