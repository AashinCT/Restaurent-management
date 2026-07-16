import { Menu, Moon, Sun, Bell, Settings, LogOut } from 'lucide-react'
import { motion } from 'framer-motion'

export default function AdminTopbar({ toggleSidebar, darkMode, toggleDarkMode }) {
  return (
    <div className={`${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-900 text-white'} border-b border-gray-800 px-6 py-4`}>
      <div className="flex justify-between items-center">
        {/* Left */}
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleSidebar}
            className="md:hidden p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <Menu size={20} />
          </button>
          <h1 className="text-2xl font-playfair font-bold hidden md:block">Dashboard</h1>
        </div>

        {/* Right */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="hidden md:flex items-center">
            <input
              type="text"
              placeholder="Search..."
              className="px-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:outline-none focus:border focus:border-primary"
            />
          </div>

          {/* Icons */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors relative"
          >
            <Bell size={20} />
            <span className="absolute top-0 right-0 bg-danger w-2 h-2 rounded-full"></span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleDarkMode}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <Settings size={20} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-danger"
          >
            <LogOut size={20} />
          </motion.button>

          {/* Profile Avatar */}
          <div className="w-10 h-10 rounded-full bg-gradient-luxury flex items-center justify-center font-bold cursor-pointer hover:shadow-lg transition-all">
            AD
          </div>
        </div>
      </div>
    </div>
  )
}
