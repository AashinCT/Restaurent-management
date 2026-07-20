import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Mail, Lock, User, Phone, Utensils } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' })
  const [showPw, setShowPw] = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.phone) e.phone = 'Phone is required'
    else if (!/^[6-9]\d{9}$/.test(form.phone)) e.phone = 'Enter a valid 10-digit mobile number'
    if (!form.password) e.password = 'Password is required'
    else if (form.password.length < 6) e.password = 'Minimum 6 characters'
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      const result = await register({ name: form.name, email: form.email, phone: form.phone, password: form.password })
      setLoading(false)
      if (result?.success) {
        navigate('/')
      } else {
        console.error('Registration failed:', result?.error)
      }
    } catch (error) {
      setLoading(false)
      console.error('Registration error:', error)
    }
  }

  const field = (key, label, icon, type = 'text', placeholder = '') => (
    <div>
      <label className="block text-white/80 text-sm font-medium mb-1.5">{label}</label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40">{icon}</span>
        <input
          type={type === 'password' ? (showPw ? 'text' : 'password') : type}
          value={form[key]}
          onChange={e => setForm({ ...form, [key]: e.target.value })}
          placeholder={placeholder}
          className={`w-full bg-white/10 text-white placeholder-white/30 border ${errors[key] ? 'border-red-400' : 'border-white/20'} rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-secondary transition-colors`}
        />
        {(type === 'password' || key === 'confirmPassword') && (
          <button type="button" onClick={() => setShowPw(!showPw)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/80">
            {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {errors[key] && <p className="text-red-400 text-xs mt-1">{errors[key]}</p>}
    </div>
  )

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-gray-900 to-black px-4 py-8">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="relative w-full max-w-md">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-luxury p-8">
          {/* Logo */}
          <div className="flex flex-col items-center mb-7">
            <div className="w-14 h-14 bg-gradient-luxury rounded-xl flex items-center justify-center mb-3 shadow-lg">
              <Utensils className="text-white" size={28} />
            </div>
            <h1 className="text-3xl font-playfair font-bold text-white">Create Account</h1>
            <p className="text-white/60 text-sm mt-1">Join RestaurantHub today</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {field('name', 'Full Name', <User size={18} />, 'text', 'John Doe')}
            {field('email', 'Email Address', <Mail size={18} />, 'email', 'you@example.com')}
            {field('phone', 'Mobile Number', <Phone size={18} />, 'tel', '9876543210')}
            {field('password', 'Password', <Lock size={18} />, 'password', '••••••••')}
            {field('confirmPassword', 'Confirm Password', <Lock size={18} />, 'password', '••••••••')}

            <div className="flex items-start gap-2 pt-1">
              <input type="checkbox" required id="tos" className="w-4 h-4 accent-secondary mt-0.5 cursor-pointer" />
              <label htmlFor="tos" className="text-white/60 text-sm cursor-pointer">
                I agree to the{' '}
                <span className="text-secondary hover:underline cursor-pointer">Terms of Service</span>
                {' '}and{' '}
                <span className="text-secondary hover:underline cursor-pointer">Privacy Policy</span>
              </label>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              type="submit" disabled={loading}
              className="w-full bg-gradient-luxury text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Creating account...
                </span>
              ) : 'Create Account'}
            </motion.button>
          </form>

          <p className="text-center text-white/50 text-sm mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-secondary font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
