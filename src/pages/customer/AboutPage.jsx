import { motion } from 'framer-motion'
import { Award, Users, Heart, MapPin, Phone, Mail, Clock, ChefHat } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function AboutPage() {
  const stats = [
    { value: '2000+', label: 'Happy Customers', icon: <Users size={28} /> },
    { value: '50+', label: 'Dishes', icon: <ChefHat size={28} /> },
    { value: '4.8★', label: 'Average Rating', icon: <Award size={28} /> },
    { value: '15+', label: 'Years Experience', icon: <Heart size={28} /> },
  ]

  const values = [
    {
      title: 'Quality First',
      description: 'We use only the freshest ingredients sourced from trusted suppliers.',
      icon: '🥗'
    },
    {
      title: 'Customer Care',
      description: 'Your satisfaction is our priority. We go the extra mile for you.',
      icon: '❤️'
    },
    {
      title: 'Tradition & Innovation',
      description: 'Honoring culinary traditions while embracing modern techniques.',
      icon: '🎯'
    },
    {
      title: 'Sustainability',
      description: 'We care about the environment and practice sustainable dining.',
      icon: '🌱'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900 pt-20">
      {/* Hero Section */}
      <section className="relative px-4 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-6 bg-gradient-luxury bg-clip-text text-transparent">
            About RestaurantHub
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
            Welcome to RestaurantHub, where culinary excellence meets exceptional service.
            Since 2009, we've been delighting food lovers with our signature dishes and
            memorable dining experiences.
          </p>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="px-4 py-12 max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow text-center"
            >
              <div className="text-secondary mb-4 flex justify-center">
                {stat.icon}
              </div>
              <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {stat.value}
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="px-4 py-16 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-8 md:p-12 shadow-lg"
        >
          <h2 className="text-3xl font-playfair font-bold mb-6 text-gray-900 dark:text-white">
            Our Story
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            RestaurantHub was founded with a simple vision: to bring people together through
            exceptional food and warm hospitality. What started as a small neighborhood eatery
            has grown into one of the city's most beloved dining destinations.
          </p>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            Our chef-owner brings decades of experience and a passion for creating dishes that
            tell stories. Every menu item is carefully crafted using traditional recipes with
            modern twists, ensuring an unforgettable culinary journey.
          </p>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Today, we're proud to serve thousands of happy customers through our restaurant,
            catering services, and now, our digital platform. We remain committed to our core
            values: quality, innovation, and genuine care for our guests.
          </p>
        </motion.div>
      </section>

      {/* Values Section */}
      <section className="px-4 py-16 max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-playfair font-bold mb-12 text-center text-gray-900 dark:text-white"
        >
          Our Core Values
        </motion.h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {values.map((value, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 hover:shadow-lg transition-shadow"
            >
              <div className="text-5xl mb-4">{value.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {value.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Contact Section */}
      <section className="px-4 py-16 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-luxury rounded-2xl p-8 md:p-12 text-white"
        >
          <h2 className="text-3xl font-playfair font-bold mb-8 text-center">
            Get In Touch
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center text-center"
            >
              <MapPin size={32} className="mb-3" />
              <h3 className="font-semibold mb-2">Location</h3>
              <p className="text-sm opacity-90">123 Food Street, Gourmet District, Mumbai 400001</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center text-center"
            >
              <Phone size={32} className="mb-3" />
              <h3 className="font-semibold mb-2">Call Us</h3>
              <p className="text-sm opacity-90">+91 98765 43210</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center text-center"
            >
              <Clock size={32} className="mb-3" />
              <h3 className="font-semibold mb-2">Hours</h3>
              <p className="text-sm opacity-90">11 AM - 11 PM Daily</p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-16 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-playfair font-bold mb-6 text-gray-900 dark:text-white">
            Ready to Experience Great Food?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg">
            Visit our menu and discover your favorite dishes today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/menu"
              className="px-8 py-3 bg-gradient-luxury text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Browse Menu
            </Link>
            <Link
              to="/reservation"
              className="px-8 py-3 border-2 border-secondary text-secondary dark:text-secondary rounded-lg font-semibold hover:bg-secondary hover:text-white transition-all"
            >
              Make Reservation
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
