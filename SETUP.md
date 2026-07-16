# RestaurantHub - Setup & Installation Guide

## Prerequisites

Before getting started, ensure you have:
- Node.js 16+ installed
- npm 7+ or yarn installed
- A modern web browser
- Code editor (VS Code recommended)

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

This installs all required packages including:
- React 18
- Vite
- Tailwind CSS
- Framer Motion
- And more...

### 2. Start Development Server

```bash
npm run dev
```

The application will:
- Start on `http://localhost:5173/`
- Hot reload on file changes
- Open in your default browser

### 3. Build for Production

```bash
npm run build
```

Creates an optimized production build in the `dist/` folder.

## Project Structure

```
Restaurent-management/
├── src/
│   ├── assets/              # Static assets
│   ├── components/
│   │   ├── common/          # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Chatbot.jsx
│   │   ├── customer/        # Customer portal components
│   │   └── admin/           # Admin dashboard components
│   │       ├── AdminSidebar.jsx
│   │       └── AdminTopbar.jsx
│   ├── layouts/
│   │   ├── CustomerLayout.jsx
│   │   └── AdminLayout.jsx
│   ├── pages/
│   │   ├── customer/        # Customer pages
│   │   │   ├── HomePage.jsx
│   │   │   ├── MenuPage.jsx
│   │   │   ├── FoodDetailsPage.jsx
│   │   │   ├── CartPage.jsx
│   │   │   ├── CheckoutPage.jsx
│   │   │   ├── OrderTrackingPage.jsx
│   │   │   ├── ReservationPage.jsx
│   │   │   ├── GalleryPage.jsx
│   │   │   ├── ReviewsPage.jsx
│   │   │   ├── UserDashboard.jsx
│   │   │   ├── OrderHistoryPage.jsx
│   │   │   ├── FavoritesPage.jsx
│   │   │   └── NotificationsPage.jsx
│   │   └── admin/           # Admin pages
│   │       ├── AdminDashboard.jsx
│   │       ├── MenuManagement.jsx
│   │       ├── OrdersManagement.jsx
│   │       ├── ReservationManagement.jsx
│   │       ├── OffersManagement.jsx
│   │       ├── InventoryManagement.jsx
│   │       ├── DeliveryDashboard.jsx
│   │       ├── CustomerManagement.jsx
│   │       ├── ReviewManagement.jsx
│   │       ├── KitchenDisplay.jsx
│   │       └── ReportsPage.jsx
│   ├── styles/
│   │   └── index.css        # Global styles
│   ├── App.jsx              # Main app component
│   └── main.jsx             # Entry point
├── public/                  # Public assets
├── index.html               # HTML template
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
├── package.json             # Dependencies
└── README.md                # Documentation
```

## Configuration Files

### vite.config.js
Configures Vite build tool and dev server settings.

### tailwind.config.js
Customizes Tailwind CSS theme including:
- Color palette
- Font families
- Custom animations
- Glassmorphism effects

### postcss.config.js
Processes CSS with Tailwind and autoprefixer.

## Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build
```

## Component Guidelines

### Creating New Components

1. **Functional Components**: Always use function components with hooks
2. **Styling**: Use Tailwind CSS classes
3. **Animations**: Use Framer Motion for animations
4. **Icons**: Import from `lucide-react` or `react-icons`
5. **Responsive**: Mobile-first approach

### Example Component

```jsx
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'

export default function MyComponent() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white p-6 rounded-lg shadow-soft"
    >
      <Plus size={24} />
      Content here
    </motion.div>
  )
}
```

## Dark Mode Implementation

The app supports dark mode with these conventions:

```jsx
// Use conditional classes
<div className={darkMode ? 'bg-dark-bg text-dark-text' : 'bg-light-bg text-light-text'}>

// Or use Tailwind dark: prefix (requires dark mode class on root)
<div className="bg-white dark:bg-gray-900">
```

## Adding New Pages

1. Create a new file in `src/pages/customer/` or `src/pages/admin/`
2. Add route in `App.jsx`
3. Link from navigation/sidebar
4. Use consistent styling and animations

## Styling Guidelines

### Tailwind Classes

```jsx
// Use consistent spacing
<div className="p-6 mb-8 px-4">

// Colors
className="text-primary bg-gradient-luxury"

// Responsive
className="text-2xl md:text-4xl lg:text-5xl"

// Hover effects
className="hover:shadow-luxury hover:scale-105 transition-all"
```

### Custom Classes

```css
/* From index.css */
.glass              /* Glassmorphism effect */
.glass.dark         /* Dark mode glassmorphism */
.shimmer            /* Loading shimmer animation */
.animate-slide-in   /* Slide in animation */
```

## Performance Tips

1. **Lazy Load Routes**: Use React.lazy() for code splitting
2. **Optimize Images**: Use appropriate sizes and formats
3. **Memoization**: Use React.memo() for expensive components
4. **Suspense**: Wrap lazy components in Suspense

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Port Already in Use
```bash
npm run dev -- --port 5174
```

### Build Failures
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
npm run build
```

### Hot Reload Not Working
- Check if file changes are being saved
- Restart dev server
- Clear browser cache

## Environment Variables

Create `.env.local` for local development:

```
VITE_API_URL=http://localhost:3000
VITE_APP_NAME=RestaurantHub
```

Access in code with:
```jsx
import.meta.env.VITE_API_URL
```

## Next Steps

1. **Customize Colors**: Update `tailwind.config.js`
2. **Add Content**: Replace mock data with real data
3. **Create Components**: Build additional components as needed
4. **Connect Backend**: Integrate with your API
5. **Deploy**: Ready for deployment to any hosting service

## Resources

- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [React Router](https://reactrouter.com)

## Support

For issues or questions, refer to:
- README.md for project overview
- Component comments for implementation details
- Tailwind docs for styling help
- React docs for React-specific questions

---

Happy coding! 🚀
