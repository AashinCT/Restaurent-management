import { motion } from 'framer-motion'
import { ShoppingCart, Trash2, Plus, Minus } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CartPage() {
  const cartItems = [
    { id: 1, name: 'Premium Steak', price: 45, qty: 1 },
    { id: 2, name: 'Fresh Salmon', price: 42, qty: 2 },
  ]

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0)
  const tax = subtotal * 0.1
  const delivery = 5
  const total = subtotal + tax + delivery

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-playfair font-bold mb-12"
        >
          Shopping Cart
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="lg:col-span-2 space-y-4"
          >
            {cartItems.map(item => (
              <motion.div
                key={item.id}
                layout
                className="bg-white p-6 rounded-lg shadow-soft flex items-center justify-between group hover:shadow-luxury transition-all"
              >
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
                  <p className="text-2xl font-bold text-primary">${item.price}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border-2 border-gray-300 rounded-lg">
                    <button className="px-3 py-2"><Minus size={16} /></button>
                    <span className="px-4 py-2 border-l border-r">{item.qty}</span>
                    <button className="px-3 py-2"><Plus size={16} /></button>
                  </div>
                  <button className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors">
                    <Trash2 size={20} />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-8 rounded-lg shadow-luxury h-fit sticky top-24"
          >
            <h3 className="font-playfair font-bold text-2xl mb-6">Order Summary</h3>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (10%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>${delivery.toFixed(2)}</span>
              </div>
              <div className="border-t-2 pt-4 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>
            </div>
            <Link
              to="/checkout"
              className="w-full bg-gradient-luxury text-white py-4 rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-luxury transition-all"
            >
              <ShoppingCart size={20} />
              Proceed to Checkout
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
