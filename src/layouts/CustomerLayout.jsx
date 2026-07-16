import { Outlet } from 'react-router-dom'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import Chatbot from '../components/common/Chatbot'

export default function CustomerLayout({ darkMode, toggleDarkMode }) {
  return (
    <div className={darkMode ? 'dark' : ''}>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main className={`min-h-screen ${darkMode ? 'bg-dark-bg text-dark-text' : 'bg-light-bg text-light-text'}`}>
        <Outlet />
      </main>
      <Footer darkMode={darkMode} />
      <Chatbot darkMode={darkMode} />
    </div>
  )
}
