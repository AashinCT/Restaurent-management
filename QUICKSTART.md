# RestaurantHub - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies (1 minute)
```bash
npm install
```

### Step 2: Start Development Server (30 seconds)
```bash
npm run dev
```

The app opens at **http://localhost:5173/**

### Step 3: Explore the Application

#### Customer Portal
- Visit the home page to see the landing page
- Navigate to `/menu` to see the menu
- Try `/cart` to see shopping cart
- Check `/admin` to access admin dashboard

#### Admin Dashboard
- Go to `/admin` for the main dashboard
- `/admin/menu` for menu management
- `/admin/orders` for orders
- `/admin/kitchen` for kitchen display

## 📖 Key Features to Try

### 1. **Dark Mode Toggle**
- Click the moon/sun icon in navbar
- Or in admin topbar
- Theme persists across sessions

### 2. **AI Chatbot**
- Click the floating chat button (bottom right)
- Try clicking suggested questions
- Custom messaging ready

### 3. **Responsive Design**
- Resize browser to mobile size
- Check responsive layouts
- Try mobile navigation

### 4. **Animations**
- Hover over buttons and cards
- Scroll to see reveal animations
- Click through pages for transitions

### 5. **Charts & Analytics**
- Visit admin dashboard
- See various chart types
- Explore data visualizations

## 🎯 Common Tasks

### Change Theme Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#6D071A',      // Change primary color
  secondary: '#D4AF37',    // Change secondary color
  // ... other colors
}
```

### Add New Page
1. Create file: `src/pages/customer/NewPage.jsx`
2. Add route in `App.jsx`
3. Link from navigation

### Customize Animation Speed
Edit `tailwind.config.js` in keyframes:
```javascript
animation: {
  'fade-up': 'fadeUp 0.3s ease-out',  // Faster
}
```

### Update Mock Data
Find mock data in component state:
```jsx
const [items, setItems] = useState([
  { id: 1, name: 'Item 1', ... }  // Edit here
])
```

## 🎨 Useful Tailwind Classes

```jsx
// Gradient
className="bg-gradient-luxury"

// Shadows
className="shadow-soft hover:shadow-luxury"

// Responsive
className="px-4 md:px-6 lg:px-8"

// Colors
className="text-primary bg-success/10"

// Hover Effects
className="hover:scale-105 transition-all"

// Animations
className="animate-fade-up"
```

## 🔍 File Navigation

| File | Purpose |
|------|---------|
| `App.jsx` | Routes and main app structure |
| `tailwind.config.js` | Colors and design tokens |
| `src/components/common/Navbar.jsx` | Navigation component |
| `src/pages/customer/HomePage.jsx` | Landing page |
| `src/pages/admin/AdminDashboard.jsx` | Admin main page |

## 🚨 Troubleshooting

### Port 5173 already in use?
```bash
npm run dev -- --port 5174
```

### Styles not applying?
1. Clear browser cache (Ctrl+Shift+Delete)
2. Restart dev server
3. Check Tailwind class names

### Components not showing?
1. Check console for errors
2. Verify imports are correct
3. Check file path spelling

## 📱 Browser Tools

### Chrome DevTools
- F12 to open
- Toggle responsive design (Ctrl+Shift+M)
- Inspect element to view classes

### React DevTools
- Install browser extension
- View component hierarchy
- Check prop values
- Debug state changes

## 🔗 Quick Links

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Vite Docs](https://vitejs.dev)

## 💡 Pro Tips

1. **Use Tailwind Intellisense**
   - Install VS Code extension
   - Get autocomplete for classes

2. **Hot Reload**
   - Dev server auto-reloads
   - Save file to see changes
   - Try editing a color value

3. **Component Reuse**
   - Check common components folder
   - Use existing components as templates
   - Follow naming conventions

4. **Testing**
   - Use browser DevTools
   - Check console for errors
   - Test dark mode
   - Test mobile responsiveness

## 🎬 Next Steps

1. **Customize Colors** - Update theme in `tailwind.config.js`
2. **Add Content** - Replace mock data with real data
3. **Build Features** - Add new components and pages
4. **Connect Backend** - Replace API calls with real endpoints
5. **Deploy** - Use Vercel, Netlify, or your hosting provider

## 📚 Example: Creating New Component

```jsx
// src/components/customer/NewComponent.jsx
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function NewComponent() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-6 rounded-lg shadow-soft hover:shadow-luxury transition-all"
    >
      <h2 className="font-playfair text-2xl font-bold mb-4">Title</h2>
      <p className="text-gray-600 mb-4">Description</p>
      <button className="flex items-center gap-2 text-primary hover:gap-3 transition-all">
        Learn More <ArrowRight size={18} />
      </button>
    </motion.div>
  )
}
```

## 🎉 Ready to Code?

You now have a production-ready restaurant management UI!

- 24 customer pages
- 11 admin pages
- Full dark mode support
- Responsive design
- Smooth animations
- Premium aesthetics

**Happy coding!** 🚀
