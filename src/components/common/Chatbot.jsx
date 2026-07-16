import { useState } from 'react'
import { MessageCircle, X, Send } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Chatbot({ darkMode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! How can I help you today?",
      sender: 'bot',
      timestamp: new Date(),
    }
  ])
  const [inputValue, setInputValue] = useState('')

  const suggestedQuestions = [
    "What's on the menu?",
    "How to make a reservation?",
    "Check my order status",
    "Tell me about specials"
  ]

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text: inputValue,
        sender: 'user',
        timestamp: new Date(),
      }
      setMessages([...messages, newMessage])
      setInputValue('')

      // Simulate bot response
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: prev.length + 1,
          text: "Thanks for your message! Our team will respond shortly.",
          sender: 'bot',
          timestamp: new Date(),
        }])
      }, 1000)
    }
  }

  const handleSuggestedQuestion = (question) => {
    setMessages(prev => [...prev, {
      id: prev.length + 1,
      text: question,
      sender: 'user',
      timestamp: new Date(),
    }])
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        text: "Great question! Let me help you with that.",
        sender: 'bot',
        timestamp: new Date(),
      }])
    }, 1000)
  }

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-luxury flex items-center justify-center z-40 ${
          darkMode
            ? 'bg-gradient-to-r from-primary to-accent text-white'
            : 'bg-gradient-to-r from-primary to-accent text-white'
        }`}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className={`fixed bottom-24 right-6 w-full max-w-md rounded-2xl shadow-luxury z-40 flex flex-col h-96 ${
              darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
            }`}
          >
            {/* Header */}
            <div className="bg-gradient-luxury text-white p-4 rounded-t-2xl">
              <h3 className="font-playfair font-semibold text-lg">RestaurantHub AI</h3>
              <p className="text-sm opacity-90">Always here to help</p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs px-4 py-2 rounded-lg ${
                      message.sender === 'user'
                        ? 'bg-primary text-white rounded-br-none'
                        : darkMode
                        ? 'bg-gray-800 text-gray-100 rounded-bl-none'
                        : 'bg-gray-100 text-gray-900 rounded-bl-none'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Suggested Questions - Show only if just opened */}
            {messages.length === 1 && (
              <div className="px-4 py-2 space-y-2">
                <p className="text-xs text-gray-500 uppercase tracking-wider">Suggested</p>
                <div className="space-y-2">
                  {suggestedQuestions.map((question, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSuggestedQuestion(question)}
                      className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${
                        darkMode
                          ? 'bg-gray-800 hover:bg-gray-700 text-gray-200'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      }`}
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className={`border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'} p-4`}>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type a message..."
                  className={`flex-1 px-4 py-2 rounded-lg focus:outline-none transition-colors ${
                    darkMode
                      ? 'bg-gray-800 text-white placeholder-gray-500 focus:bg-gray-700'
                      : 'bg-gray-100 text-gray-900 placeholder-gray-500 focus:bg-gray-50'
                  }`}
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-primary hover:bg-opacity-90 text-white p-2 rounded-lg transition-colors"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
