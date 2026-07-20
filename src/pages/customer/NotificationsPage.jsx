import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bell, Package, Calendar, Tag, CheckCheck, Trash2 } from 'lucide-react'

const MOCK_NOTIFICATIONS = [
  { id: 1, type: 'order', title: 'Order Delivered!', message: 'Your order #ORD00045 has been delivered. Enjoy your meal!', time: '10 min ago', read: false, icon: '🎉' },
  { id: 2, type: 'reservation', title: 'Reservation Confirmed', message: 'Your table reservation for 2 on Dec 15 at 7:00 PM is confirmed.', time: '2 hours ago', read: false, icon: '📅' },
  { id: 3, type: 'offer', title: '🎁 Special Offer!', message: 'Use code SAVE50 for ₹50 off on your next order. Valid today only!', time: '5 hours ago', read: true, icon: '🏷️' },
  { id: 4, type: 'order', title: 'Order Confirmed', message: 'Your order #ORD00044 has been confirmed by the restaurant.', time: 'Yesterday', read: true, icon: '✅' },
  { id: 5, type: 'loyalty', title: 'Loyalty Points Earned!', message: 'You earned 320 points on your last order. Total: 1,420 points.', time: 'Yesterday', read: true, icon: '⭐' },
  { id: 6, type: 'offer', title: 'Weekend Special', message: 'Enjoy 20% off on all biryanis this weekend. Dine-in & delivery both!', time: '2 days ago', read: true, icon: '🍚' },
]

const TYPE_ICONS = {
  order: <Package size={18} />,
  reservation: <Calendar size={18} />,
  offer: <Tag size={18} />,
  loyalty: <Bell size={18} />,
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS)
  const [filter, setFilter] = useState('all')

  const markAllRead = () => setNotifications(n => n.map(notif => ({ ...notif, read: true })))
  const deleteNotif = (id) => setNotifications(n => n.filter(notif => notif.id !== id))
  const markRead = (id) => setNotifications(n => n.map(notif => notif.id === id ? { ...notif, read: true } : notif))

  const filtered = filter === 'unread' ? notifications.filter(n => !n.read) : notifications
  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-playfair font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <Bell size={32} className="text-secondary" /> Notifications
            </h1>
            {unreadCount > 0 && (
              <p className="text-gray-500 dark:text-gray-400 mt-1">{unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}</p>
            )}
          </div>
          {unreadCount > 0 && (
            <button onClick={markAllRead}
              className="flex items-center gap-2 text-sm text-primary dark:text-secondary hover:underline font-medium">
              <CheckCheck size={16} /> Mark all read
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-6">
          {[['all', 'All'], ['unread', `Unread (${unreadCount})`]].map(([val, label]) => (
            <button key={val} onClick={() => setFilter(val)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                filter === val ? 'bg-gradient-luxury text-white shadow-md' : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'
              }`}>
              {label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <Bell size={48} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
            <p className="text-gray-500">No notifications</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((notif, i) => (
              <motion.div key={notif.id}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                onClick={() => markRead(notif.id)}
                className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all hover:shadow-soft ${
                  !notif.read
                    ? 'bg-white dark:bg-gray-800 border-primary/20 dark:border-secondary/20 shadow-sm'
                    : 'bg-white/60 dark:bg-gray-800/60 border-gray-100 dark:border-gray-700'
                }`}>
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0 ${
                  notif.type === 'order' ? 'bg-blue-50 dark:bg-blue-900/20' :
                  notif.type === 'reservation' ? 'bg-green-50 dark:bg-green-900/20' :
                  notif.type === 'offer' ? 'bg-amber-50 dark:bg-amber-900/20' :
                  'bg-purple-50 dark:bg-purple-900/20'
                }`}>
                  {notif.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className={`font-semibold text-sm ${!notif.read ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                      {notif.title}
                    </p>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs text-gray-400">{notif.time}</span>
                      <button onClick={(e) => { e.stopPropagation(); deleteNotif(notif.id) }}
                        className="text-gray-300 hover:text-red-400 transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">{notif.message}</p>
                </div>
                {!notif.read && (
                  <div className="w-2 h-2 bg-primary dark:bg-secondary rounded-full mt-2 shrink-0" />
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
