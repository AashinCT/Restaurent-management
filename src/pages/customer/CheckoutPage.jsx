import { motion } from 'framer-motion'
import { MapPin, CreditCard, Truck, Check } from 'lucide-react'
import { useState } from 'react'

export default function CheckoutPage() {
  const [step, setStep] = useState(1)

  const steps = [
    { num: 1, title: 'Delivery Address', icon: MapPin },
    { num: 2, title: 'Payment Method', icon: CreditCard },
    { num: 3, title: 'Order Review', icon: Truck },
  ]

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4">
        {/* Steps */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between mb-12"
        >
          {steps.map((s, idx) => (
            <div key={s.num} className="flex items-center flex-1">
              <motion.div
                whileHover={{ scale: 1.1 }}
                onClick={() => setStep(s.num)}
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold cursor-pointer transition-all ${
                  step >= s.num
                    ? 'bg-gradient-luxury text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {step > s.num ? <Check size={24} /> : s.num}
              </motion.div>
              <div className="flex-1 px-4">
                <p className="font-semibold">{s.title}</p>
              </div>
              {idx < steps.length - 1 && (
                <div className={`w-16 h-1 ${step > s.num ? 'bg-primary' : 'bg-gray-200'}`}></div>
              )}
            </div>
          ))}
        </motion.div>

        {/* Form Content */}
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="bg-white p-8 rounded-2xl shadow-luxury mb-8"
        >
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-playfair font-bold mb-6">Delivery Address</h2>
              <div className="space-y-4">
                <input type="text" placeholder="Full Name" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none" />
                <input type="email" placeholder="Email" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none" />
                <input type="tel" placeholder="Phone" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none" />
                <input type="text" placeholder="Street Address" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none" />
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="City" className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none" />
                  <input type="text" placeholder="ZIP Code" className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none" />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-2xl font-playfair font-bold mb-6">Payment Method</h2>
              <div className="space-y-4">
                <label className="flex items-center p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-primary transition-colors">
                  <input type="radio" name="payment" defaultChecked className="mr-4" />
                  <span className="font-semibold">Credit Card</span>
                </label>
                <div className="space-y-4">
                  <input type="text" placeholder="Card Number" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none" />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="MM/YY" className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none" />
                    <input type="text" placeholder="CVV" className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-2xl font-playfair font-bold mb-6">Review Order</h2>
              <div className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-2">Delivering to</p>
                  <p className="font-semibold">123 Main Street, City, ST 12345</p>
                </div>
                <div className="border-t pt-4">
                  <p className="text-sm text-gray-600 mb-2">Payment Method</p>
                  <p className="font-semibold">Visa ending in 4242</p>
                </div>
                <div className="border-t pt-4 space-y-2">
                  <p className="font-semibold">Order Total: $95.60</p>
                  <p className="text-sm text-gray-600">Estimated delivery: 30-45 minutes</p>
                </div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Buttons */}
        <div className="flex gap-4">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="px-8 py-4 border-2 border-gray-300 rounded-lg font-semibold hover:border-primary transition-colors"
            >
              Back
            </button>
          )}
          <button
            onClick={() => step < 3 ? setStep(step + 1) : window.location.href = '/'}
            className="flex-1 bg-gradient-luxury text-white py-4 rounded-lg font-semibold hover:shadow-luxury transition-all"
          >
            {step === 3 ? 'Place Order' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  )
}
