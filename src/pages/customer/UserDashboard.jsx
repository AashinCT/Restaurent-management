import { motion } from 'framer-motion'
import { User, Heart, Gift, Ticket, Clock, LogOut } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function UserDashboard() {
  const dashboardItems = [
    { title: 'Profile Settings', icon: User, href: '#', count: null },
    { title: 'Favorite Dishes', icon: Heart, href: '/favorites', count: '12' },
    { title: 'Loyalty Points', icon: Gift, href: '#', count: '2,450' },
    { title: 'My Reservations', icon: Ticket, href: '#', count: '3' },
    { title: 'Recent Orders', icon: Clock, href: '/orders', count: '8' },
  ]

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-luxury text-white p-8 rounded-2xl mb-12 flex items-center justify-between"
        >
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-4xl font-bold">
              👤
            </div>
            <div>
              <h1 className="text-3xl font-playfair font-bold">Welcome Back!</h1>
              <p className="opacity-90">John Doe</p>
            </div>
          </div>
          <button className="p-3 hover:bg-white/10 rounded-lg transition-colors">
            <LogOut size={24} />
          </button>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: 'Total Orders', value: '24' },
            { label: 'Loyalty Points', value: '2,450' },
            { label: 'Saved Addresses', value: '3' },
            { label: 'Favorite Items', value: '12' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-6 rounded-lg shadow-soft text-center hover:shadow-luxury transition-all"
            >
              <p className="text-gray-600 mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-primary">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Menu Items */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {dashboardItems.map((item, idx) => (
            <motion.div
              key={idx}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.02 }}
            >
              <Link
                to={item.href}
                className="bg-white p-6 rounded-lg shadow-soft hover:shadow-luxury transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-luxury rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                    <item.icon size={24} />
                  </div>
                  <span className="font-semibold text-lg">{item.title}</span>
                </div>
                {item.count && (
                  <span className="text-2xl font-bold text-primary">{item.count}</span>
                )}
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
