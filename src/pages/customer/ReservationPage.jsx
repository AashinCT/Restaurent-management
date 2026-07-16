import { motion } from 'framer-motion'
import { Calendar, Clock, Users, Phone, Mail } from 'lucide-react'
import { useState } from 'react'

export default function ReservationPage() {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: '',
    name: '',
    email: '',
    phone: ''
  })

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-playfair font-bold mb-4">Make a Reservation</h1>
          <p className="text-xl text-gray-600">Reserve your table at our premium restaurant</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 rounded-2xl shadow-luxury"
          >
            <form className="space-y-6">
              <div>
                <label className="flex items-center gap-2 font-semibold mb-2">
                  <Calendar size={18} /> Date
                </label>
                <input
                  type="date"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 font-semibold mb-2">
                  <Clock size={18} /> Time
                </label>
                <input
                  type="time"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 font-semibold mb-2">
                  <Users size={18} /> Number of Guests
                </label>
                <select className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none">
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4 Guests</option>
                  <option>5+ Guests</option>
                </select>
              </div>

              <div>
                <label className="font-semibold mb-2 block">Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 font-semibold mb-2">
                  <Mail size={18} /> Email
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 font-semibold mb-2">
                  <Phone size={18} /> Phone
                </label>
                <input
                  type="tel"
                  placeholder="+1 (234) 567-890"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                />
              </div>

              <textarea
                placeholder="Special requests..."
                rows="4"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-gradient-luxury text-white py-4 rounded-lg font-semibold hover:shadow-luxury transition-all"
              >
                Confirm Reservation
              </button>
            </form>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-white p-6 rounded-2xl shadow-soft">
              <h3 className="font-playfair font-bold text-xl mb-3">Restaurant Hours</h3>
              <div className="space-y-2 text-gray-600">
                <p>Monday - Thursday: 11:00 AM - 11:00 PM</p>
                <p>Friday - Saturday: 11:00 AM - 12:00 AM</p>
                <p>Sunday: 11:00 AM - 10:00 PM</p>
              </div>
            </div>

            <div className="bg-gradient-luxury text-white p-6 rounded-2xl shadow-luxury">
              <h3 className="font-playfair font-bold text-xl mb-3">Special Occasions</h3>
              <p>Celebrate your special moments with our premium dining experience. We offer exclusive arrangements for birthdays, anniversaries, and corporate events.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-soft">
              <h3 className="font-playfair font-bold text-xl mb-3">Cancellation Policy</h3>
              <p className="text-gray-600">Free cancellation up to 24 hours before reservation time.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
