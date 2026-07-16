import { Link } from 'react-router-dom'
import { Facebook, Instagram, Twitter, Phone, Mail, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Footer({ darkMode }) {
  const footerSections = [
    {
      title: 'Quick Links',
      links: [
        { name: 'Home', href: '/' },
        { name: 'Menu', href: '/menu' },
        { name: 'Reservation', href: '/reservation' },
        { name: 'Contact', href: '#contact' },
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '#about' },
        { name: 'Careers', href: '#careers' },
        { name: 'Blog', href: '#blog' },
        { name: 'Press', href: '#press' },
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Help Center', href: '#help' },
        { name: 'Contact Us', href: '#contact' },
        { name: 'Privacy Policy', href: '#privacy' },
        { name: 'Terms', href: '#terms' },
      ]
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  }

  return (
    <footer className={`${darkMode ? 'bg-gray-900 text-gray-200' : 'bg-gray-900 text-gray-100'} pt-16 pb-8`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12"
        >
          {/* Brand Section */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-playfair font-bold bg-gradient-luxury bg-clip-text text-transparent mb-4">
              RestaurantHub
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Experience fine dining like never before. Premium restaurant management at your fingertips.
            </p>
            <div className="flex space-x-4">
              <a href="#" className={`p-2 rounded-lg ${darkMode ? 'bg-gray-800 hover:bg-primary' : 'bg-gray-800 hover:bg-primary'} transition-colors`}>
                <Facebook size={18} />
              </a>
              <a href="#" className={`p-2 rounded-lg ${darkMode ? 'bg-gray-800 hover:bg-primary' : 'bg-gray-800 hover:bg-primary'} transition-colors`}>
                <Instagram size={18} />
              </a>
              <a href="#" className={`p-2 rounded-lg ${darkMode ? 'bg-gray-800 hover:bg-primary' : 'bg-gray-800 hover:bg-primary'} transition-colors`}>
                <Twitter size={18} />
              </a>
            </div>
          </motion.div>

          {/* Links */}
          {footerSections.map((section, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <h4 className="font-playfair font-semibold text-lg mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <Link to={link.href} className="text-sm text-gray-400 hover:text-primary transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Contact Section */}
          <motion.div variants={itemVariants}>
            <h4 className="font-playfair font-semibold text-lg mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin size={16} className="text-primary mt-1 flex-shrink-0" />
                <p className="text-sm text-gray-400">123 Culinary Street, Food City, FC 12345</p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-primary" />
                <a href="tel:+1234567890" className="text-sm text-gray-400 hover:text-primary transition-colors">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-primary" />
                <a href="mailto:info@restauranthub.com" className="text-sm text-gray-400 hover:text-primary transition-colors">
                  info@restauranthub.com
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <div className={`border-t ${darkMode ? 'border-gray-800' : 'border-gray-700'} my-8`}></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © 2024 RestaurantHub. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
