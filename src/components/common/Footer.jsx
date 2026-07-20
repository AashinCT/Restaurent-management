import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Utensils, MapPin, Phone, Mail, Clock,
  Facebook, Instagram, Twitter, Youtube
} from 'lucide-react'

export default function Footer({ darkMode }) {
  const links = {
    'Quick Links': [
      { label: 'Home', href: '/' },
      { label: 'Menu', href: '/menu' },
      { label: 'Gallery', href: '/gallery' },
      { label: 'Reservation', href: '/reservation' },
      { label: 'Reviews', href: '/reviews' },
    ],
    'Customer': [
      { label: 'My Account', href: '/dashboard' },
      { label: 'My Orders', href: '/orders' },
      { label: 'Favorites', href: '/favorites' },
      { label: 'Cart', href: '/cart' },
      { label: 'Notifications', href: '/notifications' },
    ],
    'Info': [
      { label: 'About Us', href: '/#about' },
      { label: 'Contact', href: '/#contact' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'FAQ', href: '#' },
    ],
  }

  const social = [
    { icon: <Facebook size={18} />, href: '#', label: 'Facebook' },
    { icon: <Instagram size={18} />, href: '#', label: 'Instagram' },
    { icon: <Twitter size={18} />, href: '#', label: 'Twitter' },
    { icon: <Youtube size={18} />, href: '#', label: 'YouTube' },
  ]

  return (
    <footer className={`${darkMode ? 'bg-gray-950 text-gray-300' : 'bg-gray-900 text-gray-400'} border-t border-white/5`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-luxury rounded-lg flex items-center justify-center">
                <Utensils size={18} className="text-white" />
              </div>
              <span className="text-xl font-playfair font-bold text-white">RestaurantHub</span>
            </Link>
            <p className="text-sm leading-relaxed mb-5 max-w-xs">
              Experience premium dining with our curated menu, elegant ambiance, and world-class service. Every meal is a celebration.
            </p>
            {/* Contact */}
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-3">
                <MapPin size={15} className="text-secondary shrink-0" />
                <span>123 Food Street, Gourmet District, Mumbai 400001</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={15} className="text-secondary shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={15} className="text-secondary shrink-0" />
                <span>info@restauranthub.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={15} className="text-secondary shrink-0" />
                <span>Mon–Sun: 11:00 AM – 11:00 PM</span>
              </div>
            </div>
            {/* Social */}
            <div className="flex items-center gap-3 mt-5">
              {social.map(s => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  aria-label={s.label}
                  className="w-9 h-9 bg-white/10 hover:bg-gradient-luxury rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all"
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link Groups */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">{title}</h4>
              <ul className="space-y-2">
                {items.map(item => (
                  <li key={item.label}>
                    <Link
                      to={item.href}
                      className="text-sm hover:text-secondary transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} RestaurantHub. All rights reserved.</p>
          <p>Made with ❤️ using the MERN Stack</p>
        </div>
      </div>
    </footer>
  )
}
