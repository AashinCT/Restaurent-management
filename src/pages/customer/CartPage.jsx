import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, Trash2, Tag, ShoppingBag, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { couponsAPI } from '../../utils/api'
import toast from 'react-hot-toast'

export default function CartPage() {
  const { items, itemCount, subtotal, tax, deliveryCharge, discount, total, coupon,
    removeFromCart, updateQuantity, applyCoupon, removeCoupon, clearCart } = useCart()
  const { isAuthenticated, user } = useAuth()
  const navigate = useNavigate()
  const [couponInput, setCouponInput] = useState('')
  const [validating, setValidating] = useState(false)

  const handleApplyCoupon = async () => {
    const code = couponInput.trim()
    if (!code) return toast.error('Enter a coupon code')
    setValidating(true)
    try {
      // Try backend first, fallback to demo codes if server is offline
      const { data } = await couponsAPI.validate(code, subtotal, user?.email)
      if (data.valid) {
        applyCoupon(data.code, data.discount)
        setCouponInput('')
        toast.success(`Coupon applied! You save ₹${data.discount}`)
      } else {
        toast.error(data.error || 'Invalid coupon')
      }
    } catch {
      // Fallback: demo codes work offline
      const DEMO = [
        { code: 'WELCOME20', discount: Math.floor(subtotal * 0.20), type: 'percent' },
        { code: 'FLAT100',   discount: 100,                          type: 'flat' },
        { code: 'SAVE50',    discount: 50,                           type: 'flat' },
      ]
      const found = DEMO.find(c => c.code === code.toUpperCase())
      if (found) {
        applyCoupon(found.code, found.discount)
        setCouponInput('')
      } else {
        toast.error('Invalid coupon code')
      }
    } finally {
      setValidating(false)
    }
  }

  if (items.length === 0) return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col items-center justify-center gap-6 px-4">
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
        <div className="text-8xl mb-6">🛒</div>
        <h2 className="text-3xl font-playfair font-bold text-gray-900 dark:text-white mb-3">Your cart is empty</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8">Add some delicious items from our menu!</p>
        <Link to="/menu" className="inline-flex items-center gap-2 bg-gradient-luxury text-white font-semibold px-8 py-4 rounded-xl hover:opacity-90 transition-opacity">
          <ShoppingBag size={20} /> Browse Menu
        </Link>
      </motion.div>
    </div>
  )

  return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-playfair font-bold text-gray-900 dark:text-white">Your Cart</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">{itemCount} item{itemCount !== 1 ? 's' : ''}</p>
          </div>
          <button onClick={() => { if (confirm('Clear cart?')) clearCart() }}
            className="text-red-400 hover:text-red-500 text-sm font-medium flex items-center gap-1">
            <Trash2 size={15} /> Clear All
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {items.map(item => (
                <motion.div key={item._id}
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-4 flex gap-4 items-center shadow-soft border border-gray-100 dark:border-gray-700">
                  <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                    <img src={item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&q=80'}
                      alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white truncate">{item.name}</h3>
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${item.isVegetarian ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {item.isVegetarian ? 'VEG' : 'NON-VEG'}
                        </span>
                      </div>
                      <button onClick={() => removeFromCart(item._id)}
                        className="text-gray-400 hover:text-red-400 transition-colors shrink-0">
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-0.5">
                        <button onClick={() => updateQuantity(item._id, item.quantity - 1)}
                          className="w-7 h-7 rounded-md bg-white dark:bg-gray-600 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm">
                          <Minus size={14} />
                        </button>
                        <span className="w-6 text-center text-sm font-bold text-gray-900 dark:text-white">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item._id, item.quantity + 1)}
                          className="w-7 h-7 rounded-md bg-white dark:bg-gray-600 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm">
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="font-bold text-primary dark:text-secondary">₹{item.price * item.quantity}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <Link to="/menu" className="flex items-center gap-2 text-primary dark:text-secondary font-medium hover:underline mt-4">
              <ArrowLeft size={16} /> Continue Shopping
            </Link>
          </div>

          {/* Summary */}
          <div className="space-y-4">
            {/* Coupon */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Tag size={18} className="text-secondary" /> Promo Code
              </h3>
              {coupon ? (
                <div className="flex items-center justify-between bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-xl px-4 py-3">
                  <div>
                    <span className="font-bold text-green-700 dark:text-green-400 text-sm">{coupon}</span>
                    <p className="text-green-600 text-xs mt-0.5">-₹{discount} saved!</p>
                  </div>
                  <button onClick={removeCoupon} className="text-green-600 hover:text-red-500 transition-colors">
                    <Trash2 size={15} />
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input value={couponInput} onChange={e => setCouponInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleApplyCoupon()}
                    placeholder="Enter code (try SAVE50)"
                    className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-sm focus:outline-none focus:border-secondary text-gray-900 dark:text-white" />
                  <button onClick={handleApplyCoupon} disabled={validating}
                    className="bg-gradient-luxury text-white text-sm font-semibold px-4 rounded-xl hover:opacity-90 disabled:opacity-60 flex items-center gap-1.5 min-w-[72px] justify-center">
                    {validating ? <Loader2 size={14} className="animate-spin" /> : 'Apply'}
                  </button>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Order Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Subtotal ({itemCount} items)</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>GST (5%)</span>
                  <span>₹{tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Delivery</span>
                  {deliveryCharge === 0
                    ? <span className="text-green-600 font-medium">FREE</span>
                    : <span>₹{deliveryCharge}</span>
                  }
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600 font-medium">
                    <span>Discount ({coupon})</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                {deliveryCharge > 0 && (
                  <p className="text-xs text-gray-400 bg-blue-50 dark:bg-blue-900/20 p-2 rounded-lg">
                    Add ₹{(500 - subtotal).toFixed(0)} more for FREE delivery!
                  </p>
                )}
                <div className="border-t border-gray-200 dark:border-gray-700 pt-3 flex justify-between font-bold text-lg text-gray-900 dark:text-white">
                  <span>Total</span>
                  <span className="text-primary dark:text-secondary">₹{total.toFixed(2)}</span>
                </div>
              </div>

              <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                onClick={() => isAuthenticated ? navigate('/checkout') : navigate('/login', { state: { from: { pathname: '/checkout' } } })}
                className="w-full mt-6 flex items-center justify-center gap-2 bg-gradient-luxury text-white font-bold py-4 rounded-xl hover:opacity-90 transition-opacity">
                Proceed to Checkout <ArrowRight size={18} />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
