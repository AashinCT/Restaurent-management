import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot, User, Utensils } from 'lucide-react'

const PREDEFINED_RESPONSES = {
  hello: "Hello! 👋 Welcome to RestaurantHub! How can I help you today?",
  hi: "Hi there! 😊 I'm your RestaurantHub assistant. Ask me anything!",
  menu: "🍽️ We have a wonderful menu including:\n• **Starters** – Paneer Tikka, Spring Rolls\n• **Main Course** – Butter Chicken, Dal Makhani\n• **Biryani** – Royal Biryani, Veg Biryani\n• **Desserts** – Gulab Jamun, Ice Cream\n\nVisit our [Menu](/menu) to see all items!",
  hours: "⏰ We're open **Monday to Sunday, 11:00 AM – 11:00 PM**. Kitchen closes at 10:30 PM.",
  timing: "⏰ Restaurant hours: **11:00 AM – 11:00 PM**, 7 days a week.",
  reservation: "📅 To book a table, visit our [Reservation Page](/reservation) or tell me:\n• Date & time\n• Number of guests\n• Occasion\n\nWe'll confirm within 30 minutes!",
  booking: "📅 You can book a table on our [Reservation page](/reservation). We offer indoor, outdoor, and private dining options!",
  location: "📍 We're located at:\n**123 Food Street, Gourmet District, Mumbai 400001**\n\nNearby landmark: City Mall, opposite the Metro Station.",
  address: "📍 **123 Food Street, Gourmet District, Mumbai 400001**\nEasy parking available. 5 min from Central Metro Station.",
  phone: "📞 Call us at **+91 98765 43210**\n📧 Email: info@restauranthub.com",
  contact: "📞 Phone: **+91 98765 43210**\n📧 Email: **info@restauranthub.com**\n🌐 Open 7 days a week",
  order: "🛒 To place an order:\n1. Browse our [Menu](/menu)\n2. Add items to your cart\n3. Go to [Checkout](/checkout)\n4. Track your order in real-time!\n\nDelivery time: ~30-45 minutes",
  delivery: "🚚 We deliver within **10 km radius**.\n\n**Delivery charges:**\n• Free delivery on orders above ₹500\n• ₹50 for orders below ₹500\n\nEstimated time: 30-45 minutes",
  veg: "🌿 We have an excellent vegetarian menu! Items include:\n• Paneer Tikka, Dal Makhani, Palak Paneer\n• Veg Biryani, Aloo Paratha\n• Gulab Jamun, Kheer\n\nFilter by **Veg Only** on our [Menu page](/menu)!",
  vegetarian: "🌿 All vegetarian items are marked with a green VEG badge on our menu. You can filter by Veg Only on the [Menu page](/menu)!",
  price: "💰 Our prices start from ₹80 for snacks. Main courses range ₹200-₹500. Premium dishes up to ₹800.\n\nCheck our full [Menu](/menu) for exact pricing!",
  offer: "🏷️ Current offers:\n• **WELCOME20** – 20% off first order\n• **SAVE50** – ₹50 off any order\n• **FLAT100** – ₹100 off orders above ₹500\n\nApply at checkout!",
  coupon: "🎁 Use these coupon codes:\n• **WELCOME20** – 20% off\n• **SAVE50** – ₹50 off\n• **FLAT100** – ₹100 off (min ₹500)\n\nEnter at cart before checkout!",
  payment: "💳 We accept:\n• Credit & Debit Cards\n• UPI (GPay, PhonePe, Paytm)\n• Net Banking\n• Cash on Delivery\n\nAll online payments are secured with SSL encryption.",
  spicy: "🌶️ Our dishes are rated on a spicy scale from 1-5. You can see the spice level on each food item. Ask our staff to adjust spice levels for dine-in!",
  allergen: "⚠️ For allergy information, please mention your requirements in the **Special Instructions** while ordering. Our kitchen staff will ensure your meal is prepared safely.",
  parking: "🚗 Free parking available in our basement lot (up to 3 hours). Street parking also available nearby.",
  wifi: "📶 Complimentary high-speed WiFi available for dine-in customers. Ask staff for the password!",
  points: "⭐ **Loyalty Points:**\n• Earn 1 point per ₹1 spent\n• 500 points = ₹50 discount\n• Check your balance in [My Profile](/dashboard)\n\nPoints never expire!",
  loyalty: "🎁 Our loyalty program rewards you for every order!\n• Earn 1 point per ₹1 spent\n• Redeem 500 points for ₹50 off\n• View balance in your [Dashboard](/dashboard)",
  track: "📦 Track your order in real-time!\n1. Go to [My Orders](/orders)\n2. Click on your order\n3. See live status updates\n\nYou'll also get SMS/email notifications!",
  cancel: "❌ You can cancel orders in **Pending or Confirmed** status.\nGo to [My Orders](/orders) and click the ✕ button next to your order.\n\nRefunds are processed within 3-5 business days.",
  refund: "💰 Refunds are processed within **3-5 business days** to your original payment method. For issues, contact us at info@restauranthub.com",
  thanks: "😊 You're welcome! Is there anything else I can help you with?",
  thank: "😊 Happy to help! Enjoy your meal at RestaurantHub! 🍽️",
  bye: "👋 Goodbye! We hope to see you soon at RestaurantHub. Have a great day!",
}

const QUICK_PROMPTS = ['Menu', 'Offers', 'Opening Hours', 'Reserve Table', 'Track Order']

function getResponse(input) {
  const lower = input.toLowerCase().trim()
  for (const [key, response] of Object.entries(PREDEFINED_RESPONSES)) {
    if (lower.includes(key)) return response
  }
  return "🤔 I'm not sure about that specific question. For personalized help:\n• 📞 Call: **+91 98765 43210**\n• 📧 Email: **info@restauranthub.com**\n• Or try asking about: menu, offers, delivery, reservation, hours"
}

export default function Chatbot({ darkMode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { id: 1, role: 'bot', text: "👋 Hi! I'm **RestaurantHub AI**. How can I help you today?\n\nYou can ask me about our menu, offers, timings, reservations, and more!" }
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async (text) => {
    const msg = text || input.trim()
    if (!msg) return
    setInput('')
    setMessages(m => [...m, { id: Date.now(), role: 'user', text: msg }])
    setTyping(true)
    await new Promise(r => setTimeout(r, 600 + Math.random() * 500))
    setTyping(false)
    setMessages(m => [...m, { id: Date.now() + 1, role: 'bot', text: getResponse(msg) }])
  }

  // Render text with bold **text** support and newlines
  const renderText = (text) => {
    const parts = text.split(/(\*\*.*?\*\*|\n)/g)
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>
      }
      if (part === '\n') return <br key={i} />
      return part
    })
  }

  return (
    <>
      {/* Toggle Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-luxury rounded-full shadow-luxury flex items-center justify-center z-50 hover:scale-105 transition-transform"
          >
            <MessageCircle className="text-white" size={24} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-6 right-6 w-80 sm:w-96 h-[520px] flex flex-col rounded-2xl shadow-luxury z-50 overflow-hidden border border-white/20"
          >
            {/* Header */}
            <div className="bg-gradient-luxury p-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
                  <Utensils size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">RestaurantHub AI</p>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-white/70 text-xs">Online</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white transition-colors p-1">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className={`flex-1 overflow-y-auto p-4 space-y-3 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
              {messages.map(msg => (
                <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'bot' && (
                    <div className="w-7 h-7 bg-gradient-luxury rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <Bot size={14} className="text-white" />
                    </div>
                  )}
                  <div className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-gradient-luxury text-white rounded-tr-sm'
                      : darkMode ? 'bg-gray-800 text-gray-200 rounded-tl-sm' : 'bg-white text-gray-800 shadow-sm rounded-tl-sm'
                  }`}>
                    {renderText(msg.text)}
                  </div>
                  {msg.role === 'user' && (
                    <div className="w-7 h-7 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <User size={14} className="text-gray-600 dark:text-gray-300" />
                    </div>
                  )}
                </motion.div>
              ))}
              {typing && (
                <div className="flex gap-2 items-start">
                  <div className="w-7 h-7 bg-gradient-luxury rounded-full flex items-center justify-center shrink-0">
                    <Bot size={14} className="text-white" />
                  </div>
                  <div className={`px-4 py-3 rounded-2xl rounded-tl-sm ${darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
                    <div className="flex gap-1">
                      {[0, 0.2, 0.4].map((d, i) => (
                        <motion.div key={i} animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: d }}
                          className="w-2 h-2 bg-secondary rounded-full" />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts */}
            <div className={`px-3 py-2 flex gap-1.5 overflow-x-auto scrollbar-hide shrink-0 ${darkMode ? 'bg-gray-900 border-t border-gray-700' : 'bg-gray-50 border-t border-gray-200'}`}>
              {QUICK_PROMPTS.map(p => (
                <button key={p} onClick={() => sendMessage(p)}
                  className={`shrink-0 text-xs px-3 py-1.5 rounded-full border transition-colors ${
                    darkMode ? 'border-gray-600 text-gray-300 hover:border-secondary hover:text-secondary' : 'border-gray-300 text-gray-600 hover:border-primary hover:text-primary'
                  }`}>
                  {p}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className={`p-3 shrink-0 ${darkMode ? 'bg-gray-900 border-t border-gray-700' : 'bg-white border-t border-gray-200'}`}>
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                  placeholder="Type a message..."
                  className={`flex-1 px-4 py-2.5 rounded-xl text-sm border focus:outline-none focus:border-secondary ${
                    darkMode ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500' : 'bg-gray-100 border-gray-200 text-gray-900 placeholder-gray-400'
                  }`}
                />
                <button onClick={() => sendMessage()}
                  disabled={!input.trim()}
                  className="w-10 h-10 bg-gradient-luxury rounded-xl flex items-center justify-center text-white hover:opacity-90 disabled:opacity-40 transition-opacity shrink-0">
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
