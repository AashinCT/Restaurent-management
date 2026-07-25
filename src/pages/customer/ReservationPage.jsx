import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Clock, Users, MessageSquare, CheckCircle2, Loader2 } from 'lucide-react'
import { reservationsAPI } from '../../utils/api'
import { useAuth } from '../../context/AuthContext'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

const OCCASIONS = ['Birthday', 'Anniversary', 'Business Dinner', 'Date Night', 'Family Gathering', 'Other']
const SEATING = ['Indoor', 'Outdoor', 'Bar', 'Terrace']
const TIME_SLOTS = ['11:00 AM','12:00 PM','1:00 PM','2:00 PM','6:00 PM','7:00 PM','7:30 PM','8:00 PM','8:30 PM','9:00 PM','9:30 PM','10:00 PM']

export default function ReservationPage() {
  const { isAuthenticated, user } = useAuth()
  const [form, setForm] = useState({
    name: user?.name || '', email: user?.email || '', phone: user?.phone || '',
    reservationDate: '', reservationTime: '', guests: 2, occasion: '', seating: 'Indoor', specialInstructions: ''
  })
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(null)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Required'
    if (!form.email.trim()) e.email = 'Required'
    if (!form.phone.trim()) e.phone = 'Required'
    if (!form.reservationDate) e.reservationDate = 'Required'
    if (!form.reservationTime) e.reservationTime = 'Required'
    const selected = new Date(form.reservationDate)
    if (form.reservationDate && selected < new Date(new Date().setHours(0,0,0,0))) e.reservationDate = 'Date cannot be in the past'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    try {
      // Convert 12-hour format to 24-hour format for API
      const timeIn24Hour = convert12to24Hour(form.reservationTime)
      
      // Convert date string to Date object and map field names
      const payload = {
        name: form.name,
        email: form.email,
        phone: form.phone,
        reservationDate: new Date(form.reservationDate),
        reservationTime: timeIn24Hour,
        guests: form.guests,
        occasion: form.occasion,
        seating: form.seating,
        specialInstructions: form.specialInstructions
      }

      console.log('📤 Sending reservation payload:', {
        ...payload,
        reservationDate: payload.reservationDate.toISOString().split('T')[0]
      })

      const { data } = await reservationsAPI.create(payload)
      setSuccess(data.reservation || data)
      toast.success('Reservation submitted successfully!')
    } catch (err) {
      console.error('❌ Reservation error:', err.response?.data || err.message)
      toast.error(err.response?.data?.error || 'Failed to submit reservation')
    } finally {
      setSubmitting(false)
    }
  }

  // Helper to convert 12-hour to 24-hour format
  const convert12to24Hour = (time12) => {
    const [time, period] = time12.split(' ')
    const [hours, minutes] = time.split(':')
    let hours24 = parseInt(hours)
    
    if (period === 'PM' && hours24 !== 12) {
      hours24 += 12
    } else if (period === 'AM' && hours24 === 12) {
      hours24 = 0
    }
    
    return `${String(hours24).padStart(2, '0')}:${minutes}`
  }

  const inputClass = (key) =>
    `w-full px-4 py-3 rounded-xl border ${errors[key] ? 'border-red-400' : 'border-gray-200 dark:border-gray-700'} bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-secondary transition-colors`

  if (success) return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-gray-800 rounded-3xl p-10 max-w-md w-full text-center border border-gray-100 dark:border-gray-700 shadow-luxury">
        <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={32} className="text-green-500" />
        </div>
        <h2 className="text-3xl font-playfair font-bold text-gray-900 dark:text-white mb-2">Reservation Submitted!</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Your table for <strong>{form.guests}</strong> on <strong>{new Date(form.reservationDate).toLocaleDateString()}</strong> at <strong>{form.reservationTime}</strong> is pending confirmation. We'll contact you shortly.
        </p>
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-xl p-4 mb-6 text-sm text-amber-700 dark:text-amber-400">
          Status: <strong>Pending Approval</strong>
        </div>
        <button onClick={() => { setSuccess(null); setForm({ name: user?.name||'', email: user?.email||'', phone: user?.phone||'', reservationDate:'', reservationTime:'', guests:2, occasion:'', seating:'Indoor', specialInstructions:'' }) }}
          className="w-full bg-gradient-luxury text-white font-semibold py-3 rounded-xl hover:opacity-90">
          Make Another Reservation
        </button>
      </motion.div>
    </div>
  )

  return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary to-gray-900 text-white py-16 text-center">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-playfair font-bold mb-4">Reserve Your Table</motion.h1>
        <p className="text-white/80 text-lg">Book your perfect dining experience</p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!isAuthenticated && (
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-2xl p-4 mb-6 text-sm text-amber-700 dark:text-amber-400 flex items-center gap-3">
            <span>💡</span>
            <span>
              <Link to="/login" className="font-semibold hover:underline">Sign in</Link> to pre-fill your details and track reservations.
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 overflow-hidden shadow-soft">
          {/* Contact Info */}
          <div className="p-8 border-b border-gray-100 dark:border-gray-700">
            <h2 className="font-semibold text-gray-900 dark:text-white mb-5 text-lg">Contact Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1.5 font-medium">Full Name *</label>
                <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="John Doe" className={inputClass('name')} />
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1.5 font-medium">Email *</label>
                <input value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="you@example.com" className={inputClass('email')} />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1.5 font-medium">Phone *</label>
                <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="9876543210" className={inputClass('phone')} />
                {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
              </div>
            </div>
          </div>

          {/* Booking Details */}
          <div className="p-8 border-b border-gray-100 dark:border-gray-700">
            <h2 className="font-semibold text-gray-900 dark:text-white mb-5 text-lg">Booking Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1.5 font-medium flex items-center gap-1"><Calendar size={12} /> Date *</label>
                <input type="date" value={form.reservationDate} min={new Date().toISOString().split('T')[0]}
                  onChange={e => setForm({...form, reservationDate: e.target.value})} className={inputClass('reservationDate')} />
                {errors.reservationDate && <p className="text-red-400 text-xs mt-1">{errors.reservationDate}</p>}
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1.5 font-medium flex items-center gap-1"><Clock size={12} /> Time *</label>
                <select value={form.reservationTime} onChange={e => setForm({...form, reservationTime: e.target.value})} className={inputClass('reservationTime')}>
                  <option value="">Select time</option>
                  {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                {errors.reservationTime && <p className="text-red-400 text-xs mt-1">{errors.reservationTime}</p>}
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1.5 font-medium flex items-center gap-1"><Users size={12} /> Guests</label>
                <select value={form.guests} onChange={e => setForm({...form, guests: Number(e.target.value)})} className={inputClass('guests')}>
                  {[1,2,3,4,5,6,7,8,10,12,15,20].map(n => <option key={n} value={n}>{n} Guest{n>1?'s':''}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1.5 font-medium">Seating</label>
                <select value={form.seating} onChange={e => setForm({...form, seating: e.target.value})} className={inputClass('seating')}>
                  {SEATING.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Occasion & Notes */}
          <div className="p-8">
            <h2 className="font-semibold text-gray-900 dark:text-white mb-5 text-lg">Special Preferences</h2>
            <div className="mb-4">
              <label className="block text-xs text-gray-500 mb-2 font-medium">Occasion</label>
              <div className="flex flex-wrap gap-2">
                {OCCASIONS.map(occ => (
                  <button key={occ} type="button" onClick={() => setForm({...form, occasion: form.occasion === occ ? '' : occ})}
                    className={`px-4 py-2 rounded-full text-xs font-medium border transition-all ${
                      form.occasion === occ ? 'bg-gradient-luxury text-white border-transparent' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary'
                    }`}>
                    {occ}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5 font-medium flex items-center gap-1"><MessageSquare size={12} /> Special Instructions</label>
              <textarea value={form.specialInstructions} onChange={e => setForm({...form, specialInstructions: e.target.value})}
                placeholder="Dietary requirements, decorations, wheelchair access..."
                rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:border-secondary resize-none text-gray-900 dark:text-white" />
            </div>
            <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
              type="submit" disabled={submitting}
              className="w-full mt-6 flex items-center justify-center gap-2 bg-gradient-luxury text-white font-bold py-4 rounded-xl hover:opacity-90 disabled:opacity-60">
              {submitting ? <><Loader2 size={18} className="animate-spin" /> Submitting...</> : <>Reserve Table for {form.guests}</>}
            </motion.button>
          </div>
        </form>
      </div>
    </div>
  )
}
