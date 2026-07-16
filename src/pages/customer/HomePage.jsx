import { motion } from 'framer-motion'
import { ArrowRight, Star, Utensils } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function HomePage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 }
    }
  }

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="min-h-screen flex items-center justify-center bg-gradient-luxury text-white relative overflow-hidden"
      >
        {/* Background Elements */}
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute inset-0 opacity-10"
        >
          <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
        </motion.div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-7xl font-playfair font-bold mb-6 leading-tight"
          >
            Experience Premium Dining
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl mb-8 opacity-90"
          >
            Discover culinary excellence and manage your restaurant experience with elegance
          </motion.p>
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/menu"
              className="bg-white text-primary px-8 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-luxury transition-all duration-300 hover:scale-105"
            >
              Explore Menu <ArrowRight size={20} />
            </Link>
            <Link
              to="/reservation"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-all duration-300"
            >
              Make Reservation
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Featured Dishes Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-24 px-4 max-w-7xl mx-auto"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-5xl font-playfair font-bold mb-4">Today's Specials</h2>
          <p className="text-xl text-gray-600">Handpicked culinary creations from our master chefs</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <motion.div
              key={item}
              variants={itemVariants}
              whileHover={{ y: -10, boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)' }}
              className="rounded-2xl overflow-hidden bg-white shadow-soft cursor-pointer"
            >
              <div className="h-64 bg-gradient-luxury relative overflow-hidden group">
                <motion.div
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center"
                >
                  <Utensils size={64} className="text-white opacity-80" />
                </motion.div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-playfair font-bold mb-2">Premium Dish</h3>
                <div className="flex items-center mb-3 space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-secondary text-secondary" />
                  ))}
                  <span className="text-sm text-gray-600 ml-2">(128 reviews)</span>
                </div>
                <p className="text-gray-600 mb-4">Exquisite flavors and premium ingredients combined</p>
                <Link
                  to="/menu"
                  className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all"
                >
                  View Menu <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Why Choose Us */}
      <motion.section
        className="py-24 px-4 bg-gray-50 max-w-7xl mx-auto w-full"
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-playfair font-bold mb-4">Why Choose RestaurantHub</h2>
          <p className="text-xl text-gray-600">Premium dining experience meets modern convenience</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Premium Quality', desc: 'Michelin-star quality ingredients' },
            { title: 'Expert Chefs', desc: 'Award-winning culinary team' },
            { title: 'Fast Delivery', desc: 'Ready in 30 minutes or less' },
            { title: '24/7 Support', desc: 'Always here to help you' },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 rounded-xl bg-white shadow-soft text-center hover:shadow-luxury transition-all"
            >
              <div className="w-12 h-12 bg-gradient-luxury rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="text-white" size={24} />
              </div>
              <h3 className="font-playfair font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-24 px-4 bg-gradient-luxury text-white rounded-3xl mx-4 max-w-7xl mx-auto mb-24"
      >
        <div className="text-center">
          <h2 className="text-4xl font-playfair font-bold mb-6">Ready to Experience Excellence?</h2>
          <p className="text-xl mb-8 opacity-90">Join thousands of satisfied customers enjoying premium dining</p>
          <Link
            to="/menu"
            className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:shadow-luxury transition-all duration-300 hover:scale-105"
          >
            Start Your Journey
          </Link>
        </div>
      </motion.section>
    </div>
  )
}
