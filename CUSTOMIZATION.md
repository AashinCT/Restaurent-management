# RestaurantHub - Customization Guide

This guide will help you customize RestaurantHub to match your restaurant's brand and requirements.

## 🎨 Customizing Colors

### Primary Method: Tailwind Config

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#6D071A',        // Main brand color
      secondary: '#D4AF37',      // Accent gold
      accent: '#FF7A00',         // Orange accent
      success: '#00C853',        // Green
      warning: '#FFB300',        // Yellow
      danger: '#FF3D57',         // Red
    }
  }
}
```

### Example: Change to Italian Theme

```javascript
colors: {
  primary: '#009246',    // Italian green
  secondary: '#CE2B37',  // Italian red
  accent: '#F4F1DE',     // Italian cream
}
```

### Example: Change to French Theme

```javascript
colors: {
  primary: '#2E5090',    // French blue
  secondary: '#D4AF37',  // Gold (keep)
  accent: '#FDB913',     // French yellow
}
```

## 🏷️ Updating Restaurant Name

### In Components

1. **Navbar** - `src/components/common/Navbar.jsx`
```jsx
<h1>Your Restaurant Name</h1>  // Change "RestaurantHub"
```

2. **Footer** - `src/components/common/Footer.jsx`
```jsx
<h3>Your Restaurant Name</h3>
```

3. **Admin Sidebar** - `src/components/admin/AdminSidebar.jsx`
```jsx
<h2>Your Restaurant Name</h2>
```

### In HTML

Edit `index.html`:
```html
<title>Your Restaurant Name - Management System</title>
```

## 📸 Adding Images

### Replace Mock Emojis with Real Images

1. **Create images folder**
```bash
src/assets/images/
├── dishes/
├── restaurant/
└── gallery/
```

2. **Update Food Cards**

Before (with emoji):
```jsx
<div className="h-56 bg-gradient-luxury flex items-center justify-center text-7xl">
  🍝
</div>
```

After (with image):
```jsx
import pastImage from '../assets/images/dishes/pasta.jpg'

<div className="h-56 bg-cover bg-center" style={{backgroundImage: `url(${pastImage})`}}>
</div>
```

### Add Restaurant Logo

```jsx
import logo from '../assets/images/logo.png'

<img src={logo} alt="Logo" className="h-12 w-auto" />
```

## 🎯 Updating Content

### Menu Items

Edit `src/pages/customer/MenuPage.jsx`:

```javascript
const foods = [
  { 
    id: 1, 
    name: 'Your Dish Name',
    category: 'Your Category',
    price: 45, 
    rating: 4.8, 
    image: 'dish-emoji' 
  },
  // Add more items
]
```

### Restaurant Hours

Update footer in `src/components/common/Footer.jsx`:
```jsx
<p>Monday - Thursday: 11:00 AM - 11:00 PM</p>
<p>Friday - Saturday: 11:00 AM - 12:00 AM</p>
<p>Sunday: 11:00 AM - 10:00 PM</p>
```

### Contact Information

Update in Footer and admin pages:
```jsx
<p>📍 123 Your Street, Your City, ST 12345</p>
<p>📞 +1 (Your) Number</p>
<p>✉️ your-email@restaurant.com</p>
```

## 🎬 Customizing Animations

### Speed

Edit `tailwind.config.js` keyframes:

```javascript
keyframes: {
  fadeUp: {
    '0%': { opacity: '0', transform: 'translateY(30px)' },
    '100%': { opacity: '1', transform: 'translateY(0)' }
  },
}

animation: {
  'fade-up': 'fadeUp 0.3s ease-out',  // Faster
  'fade-up': 'fadeUp 1s ease-out',    // Slower
}
```

### Disable Animations

```jsx
// Remove motion wrapper or disable animations
<div>
  Content
</div>
```

Or set `transition={{ duration: 0 }}` in Framer Motion.

## 🌐 Language/Localization

### Simple Translation

Create `src/utils/translations.js`:

```javascript
export const translations = {
  en: {
    home: 'Home',
    menu: 'Menu',
    cart: 'Cart',
    checkout: 'Checkout',
  },
  es: {
    home: 'Inicio',
    menu: 'Menú',
    cart: 'Carrito',
    checkout: 'Pagar',
  }
}
```

Use in components:
```jsx
import { translations } from '../utils/translations'

<Link to="/">{translations[language].home}</Link>
```

## 📱 Custom Breakpoints

Edit `tailwind.config.js`:

```javascript
theme: {
  screens: {
    'sm': '640px',
    'md': '768px',
    'lg': '1024px',
    'xl': '1280px',
    '2xl': '1536px',
  }
}
```

## 🔤 Custom Fonts

### Add Custom Fonts

Edit `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;600;700&display=swap" rel="stylesheet">
```

Update `tailwind.config.js`:

```javascript
fontFamily: {
  playfair: ['Your Serif Font', 'serif'],
  poppins: ['Your Sans Font', 'sans-serif'],
  inter: ['Your UI Font', 'sans-serif'],
}
```

## 🛣️ Adding New Pages

### Step 1: Create Page File
```jsx
// src/pages/customer/NewPage.jsx
import { motion } from 'framer-motion'

export default function NewPage() {
  return (
    <div className="pt-24 pb-16">
      <h1 className="text-5xl font-playfair font-bold">New Page</h1>
      {/* Content */}
    </div>
  )
}
```

### Step 2: Add Route
Edit `App.jsx`:
```jsx
<Route path="/new-page" element={<NewPage />} />
```

### Step 3: Add Navigation Link
Edit `Navbar.jsx`:
```jsx
{ name: 'New Page', href: '/new-page' },
```

## 🎨 Custom Color Scheme

### Create Luxury Dark Theme

```javascript
// tailwind.config.js
colors: {
  primary: '#1a1a1a',       // Black
  secondary: '#FFD700',     // Gold
  accent: '#FF6B35',        // Orange
}
```

### Create Nature Theme

```javascript
colors: {
  primary: '#2D5016',       // Forest green
  secondary: '#D4A574',     // Sand
  accent: '#E8745B',        // Rust
}
```

## 📊 Mock Data to Real Data

### Before: Mock Data
```jsx
const foods = [
  { id: 1, name: 'Steak', price: 45 },
]
```

### After: API Call
```jsx
useEffect(() => {
  const fetchFoods = async () => {
    const response = await fetch('/api/foods')
    setFoods(await response.json())
  }
  fetchFoods()
}, [])
```

## 🔐 Adding Authentication

### Create Auth Context

```jsx
// src/context/AuthContext.jsx
import { createContext, useState } from 'react'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  
  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}
```

### Use in App

```jsx
import { AuthProvider } from './context/AuthContext'

<AuthProvider>
  <App />
</AuthProvider>
```

## 🎯 Admin Customization

### Add Custom Menu Items

Edit `AdminSidebar.jsx`:
```jsx
const menuItems = [
  { 
    name: 'Your Section', 
    icon: YourIcon, 
    href: '/admin/your-section',
    badge: '5'
  },
]
```

### Create Custom Admin Page

```jsx
// src/pages/admin/YourSection.jsx
export default function YourSection() {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-playfair font-bold">Your Section</h1>
      {/* Add content */}
    </div>
  )
}
```

## 🌙 Custom Dark Mode Colors

Edit component styles:
```jsx
<div className={darkMode ? 'bg-gray-900 text-white' : 'bg-white text-black'}>
```

Or create CSS variables:
```css
:root {
  --bg-light: #FFF8F0;
  --bg-dark: #111111;
}

body.dark {
  background-color: var(--bg-dark);
}
```

## 📝 Update Legal Pages

Create new pages in `src/pages/customer/`:

```jsx
// PrivacyPage.jsx
export default function PrivacyPage() {
  return (
    <div className="pt-24 pb-16 max-w-4xl mx-auto px-4">
      <h1 className="text-4xl font-playfair font-bold mb-8">Privacy Policy</h1>
      {/* Your content */}
    </div>
  )
}
```

Add links in Footer.

## 🎁 Special Offers Configuration

Edit `OffersManagement.jsx`:

```jsx
const offers = [
  { 
    id: 1, 
    title: 'Your Offer', 
    discount: '30%', 
    code: 'SPECIAL30',
    active: true 
  },
]
```

## 📍 Location/Delivery Settings

Create `src/config/settings.js`:

```javascript
export const settings = {
  restaurant: {
    name: 'Your Restaurant',
    address: '123 Your Street',
    phone: '+1 (555) 123-4567',
    email: 'info@yourrestaurant.com',
  },
  delivery: {
    minOrder: 15,
    deliveryCharge: 5,
    freeDeliveryAbove: 50,
  },
  hours: {
    open: '11:00 AM',
    close: '11:00 PM',
  }
}
```

## 🎯 Performance Tuning

### Lazy Load Routes
```jsx
import { lazy, Suspense } from 'react'

const MenuPage = lazy(() => import('./pages/customer/MenuPage'))

<Suspense fallback={<Loading />}>
  <Route path="/menu" element={<MenuPage />} />
</Suspense>
```

### Optimize Images
```jsx
<img src={image} alt="Food" loading="lazy" />
```

## ✅ Customization Checklist

- [ ] Update brand colors
- [ ] Change restaurant name
- [ ] Add restaurant logo
- [ ] Update contact information
- [ ] Replace emoji with real images
- [ ] Customize animation speed
- [ ] Add legal pages
- [ ] Setup mock data properly
- [ ] Test dark mode
- [ ] Test responsive design
- [ ] Update navigation menu
- [ ] Setup admin customizations

## 📚 Resources for Customization

- [Tailwind Color Palette Generator](https://uicolors.app/)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [React Documentation](https://react.dev)
- [Font Awesome Icons](https://fontawesome.com)

---

**Remember**: Always test your customizations across different devices and browsers before going live!
