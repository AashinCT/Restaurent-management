import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, ArrowLeft, UtensilsCrossed } from 'lucide-react'

export default function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-primary/30 to-gray-900 flex items-center justify-center px-4">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative text-center max-w-lg w-full"
      >
        {/* Icon */}
        <motion.div
          animate={{ rotate: [0, -10, 10, -10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 3 }}
          className="flex justify-center mb-8"
        >
          <div className="w-24 h-24 bg-gradient-luxury rounded-3xl flex items-center justify-center shadow-luxury">
            <UtensilsCrossed size={48} className="text-white" />
          </div>
        </motion.div>

        {/* 404 text */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="text-8xl md:text-9xl font-playfair font-bold text-transparent bg-clip-text bg-gradient-luxury mb-4"
        >
          404
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-2xl md:text-3xl font-playfair font-bold text-white mb-4"
        >
          Dish Not Found
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-400 text-lg mb-10 leading-relaxed"
        >
          Looks like this page wandered off the menu. Let us take you somewhere delicious.
        </motion.p>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-white/20 transition-all"
          >
            <ArrowLeft size={18} /> Go Back
          </button>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 bg-gradient-luxury text-white font-semibold px-7 py-3.5 rounded-xl hover:opacity-90 transition-opacity"
          >
            <Home size={18} /> Back to Home
          </Link>
          <Link
            to="/menu"
            className="inline-flex items-center justify-center gap-2 border-2 border-secondary text-secondary font-semibold px-7 py-3.5 rounded-xl hover:bg-secondary/10 transition-all"
          >
            🍽️ View Menu
          </Link>
        </motion.div>

        {/* Quick links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          {[
            { label: 'Reservation', href: '/reservation' },
            { label: 'Gallery', href: '/gallery' },
            { label: 'Reviews', href: '/reviews' },
            { label: 'Cart', href: '/cart' },
          ].map(link => (
            <Link
              key={link.href}
              to={link.href}
              className="text-sm text-gray-500 hover:text-secondary transition-colors px-3 py-1 rounded-full border border-gray-700 hover:border-secondary"
            >
              {link.label}
            </Link>
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}
