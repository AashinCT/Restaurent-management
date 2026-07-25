import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, CreditCard, Wallet, Banknote, CheckCircle2, ArrowLeft } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { ordersAPI } from '../../utils/api'
import toast from 'react-hot-toast'

const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit / Debit Card', icon: <CreditCard size={18} /> },
  { id: 'upi', label: 'UPI', icon: <Wallet size={18} /> },
  { id: 'cod', label: 'Cash on Delivery', icon: <Banknote size={18} /> },
]

export default function CheckoutPage() {
  const { items, subtotal, tax, deliveryCharge, discount, total, coupon, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [address, setAddress] = useState({
    name: user?.name || '', phone: user?.phone || '',
    street: '', city: '', state: '', zipCode: ''
  })
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [deliveryType, setDeliveryType] = useState('Delivery')
  const [specialInstructions, setSpecialInstructions] = useState('')
  const [placing, setPlacing] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!address.name.trim()) e.name = 'Required'
    if (!address.phone.trim()) e.phone = 'Required'
    if (deliveryType === 'Delivery') {
      if (!address.street.trim()) e.street = 'Required'
      if (!address.city.trim()) e.city = 'Required'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const placeOrder = async () => {
    if (!validate()) return toast.error('Please fill all required fields')
    if (items.length === 0) return toast.error('Your cart is empty')
    setPlacing(true)
    try {
      const orderData = {
        customer: {
          name: address.name, email: user?.email || '', phone: address.phone,
          address: deliveryType === 'Delivery' ? `${address.street}, ${address.city}, ${address.state} ${address.zipCode}` : 'Dine-In'
        },
        items: items.map(i => ({ foodId: i._id, name: i.name, quantity: i.quantity, price: i.price })),
        subtotal, tax, deliveryCharge,
        total: total,
        paymentMethod: paymentMethod === 'card' ? 'Credit Card' : paymentMethod === 'upi' ? 'Online Wallet' : 'Cash',
        deliveryType,
        specialInstructions,
        couponCode: coupon || undefined,
      }
      const { data } = await ordersAPI.create(orderData)
      clearCart()
      toast.success('Order placed successfully!')
      navigate(`/order-tracking/${data.data.order._id}`)
    } catch (err) {
      toast.error(err.response?.data?.error?.message || err.response?.data?.error || 'Failed to place order')
    } finally {
      setPlacing(false)
    }
  }

  const inputClass = (key) => `w-full px-4 py-3 rounded-xl border ${errors[key] ? 'border-red-400' : 'border-gray-200 dark:border-gray-700'} bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-secondary transition-colors`

  return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <button onClick={() => navigate('/cart')} className="flex items-center gap-2 text-gray-500 hover:text-primary dark:hover:text-secondary mb-6 transition-colors">
          <ArrowLeft size={18} /> Back to Cart
        </button>
        <h1 className="text-4xl font-playfair font-bold text-gray-900 dark:text-white mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Type */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
              <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Order Type</h2>
              <div className="grid grid-cols-3 gap-3">
                {['Delivery', 'Takeout', 'Dine-In'].map(t => (
                  <button key={t} onClick={() => setDeliveryType(t)}
                    className={`py-3 rounded-xl text-sm font-medium border-2 transition-all ${
                      deliveryType === t ? 'border-primary bg-primary/5 text-primary dark:border-secondary dark:text-secondary' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'
                    }`}>
                    {t === 'Delivery' ? '🚚 ' : t === 'Takeout' ? '🥡 ' : '🍽️ '}{t}
                  </button>
                ))}
              </div>
            </div>

            {/* Address */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
              <h2 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <MapPin size={18} className="text-secondary" /> Delivery Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5 font-medium">Full Name *</label>
                  <input value={address.name} onChange={e => setAddress({...address, name: e.target.value})} placeholder="John Doe" className={inputClass('name')} />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5 font-medium">Phone *</label>
                  <input value={address.phone} onChange={e => setAddress({...address, phone: e.target.value})} placeholder="9876543210" className={inputClass('phone')} />
                  {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                </div>
                {deliveryType === 'Delivery' && <>
                  <div className="sm:col-span-2">
                    <label className="block text-xs text-gray-500 mb-1.5 font-medium">Street Address *</label>
                    <input value={address.street} onChange={e => setAddress({...address, street: e.target.value})} placeholder="123 Main Street, Apt 4B" className={inputClass('street')} />
                    {errors.street && <p className="text-red-400 text-xs mt-1">{errors.street}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1.5 font-medium">City *</label>
                    <input value={address.city} onChange={e => setAddress({...address, city: e.target.value})} placeholder="Mumbai" className={inputClass('city')} />
                    {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1.5 font-medium">State</label>
                    <input value={address.state} onChange={e => setAddress({...address, state: e.target.value})} placeholder="Maharashtra" className={inputClass('state')} />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1.5 font-medium">PIN Code</label>
                    <input value={address.zipCode} onChange={e => setAddress({...address, zipCode: e.target.value})} placeholder="400001" className={inputClass('zipCode')} />
                  </div>
                </>}
                <div className="sm:col-span-2">
                  <label className="block text-xs text-gray-500 mb-1.5 font-medium">Special Instructions</label>
                  <textarea value={specialInstructions} onChange={e => setSpecialInstructions(e.target.value)}
                    placeholder="Allergy info, extra spice, ring the bell..." rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:border-secondary resize-none text-gray-900 dark:text-white" />
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
              <h2 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <CreditCard size={18} className="text-secondary" /> Payment Method
              </h2>
              <div className="space-y-3">
                {PAYMENT_METHODS.map(pm => (
                  <label key={pm.id}
                    className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      paymentMethod === pm.id ? 'border-primary bg-primary/5 dark:border-secondary dark:bg-secondary/5' : 'border-gray-200 dark:border-gray-700'
                    }`}>
                    <input type="radio" name="payment" value={pm.id} checked={paymentMethod === pm.id}
                      onChange={() => setPaymentMethod(pm.id)} className="accent-primary" />
                    <span className="text-primary dark:text-secondary">{pm.icon}</span>
                    <span className="font-medium text-gray-900 dark:text-white text-sm">{pm.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700 sticky top-20">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4">
                {items.map(i => (
                  <div key={i._id} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0">
                      <img src={i.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&q=80'} alt={i.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{i.name}</p>
                      <p className="text-xs text-gray-400">x{i.quantity}</p>
                    </div>
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">₹{i.price * i.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 dark:border-gray-700 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between text-gray-500"><span>GST</span><span>₹{tax.toFixed(2)}</span></div>
                <div className="flex justify-between text-gray-500">
                  <span>Delivery</span>
                  {deliveryCharge === 0 ? <span className="text-green-600 font-medium">FREE</span> : <span>₹{deliveryCharge}</span>}
                </div>
                {discount > 0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>-₹{discount}</span></div>}
                <div className="flex justify-between font-bold text-base text-gray-900 dark:text-white border-t border-gray-100 dark:border-gray-700 pt-2">
                  <span>Total</span>
                  <span className="text-primary dark:text-secondary">₹{total.toFixed(2)}</span>
                </div>
              </div>

              <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                onClick={placeOrder} disabled={placing}
                className="w-full mt-6 flex items-center justify-center gap-2 bg-gradient-luxury text-white font-bold py-4 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-60">
                {placing ? (
                  <><svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg> Placing Order...</>
                ) : (
                  <><CheckCircle2 size={18} /> Place Order</>
                )}
              </motion.button>
              <p className="text-center text-xs text-gray-400 mt-3">🔒 Secured & encrypted payment</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
