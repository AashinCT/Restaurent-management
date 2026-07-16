# RestaurantHub - Premium Restaurant Management System UI

A modern, luxury restaurant management system built with React, featuring both customer portal and admin dashboard. This is a **UI-only** implementation with mock data.

## 🎨 Features

### Customer Portal
- **Landing Page** - Cinematic hero section with parallax scrolling
- **Menu Page** - Modern grid layout with search, filter, and category tabs
- **Food Details** - Detailed product pages with ingredients and reviews
- **Shopping Cart** - Beautiful cart management
- **Checkout** - Multi-step checkout process
- **Order Tracking** - Real-time order status with timeline
- **Reservation** - Elegant table reservation system
- **Gallery** - Masonry grid for restaurant photos
- **Reviews** - Customer testimonials showcase
- **User Dashboard** - Profile, orders, favorites, loyalty points
- **Order History** - Complete order timeline
- **AI Chatbot** - Floating chat window with suggestions

### Admin Dashboard
- **Analytics Dashboard** - Revenue, orders, customers, reservations metrics
- **Menu Management** - Add, edit, delete food items
- **Orders Management** - Track and manage all orders
- **Reservation Management** - Calendar and reservation tracking
- **Offers Management** - Create and manage promotional offers
- **Inventory Management** - Track ingredient stock levels
- **Delivery Dashboard** - Real-time delivery tracking
- **Customer Management** - View customer details and history
- **Review Management** - Approve and manage customer reviews
- **Kitchen Display System** - Real-time order queue for kitchen
- **Reports & Analytics** - Detailed business analytics and charts

## 🛠 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Router DOM** - Routing
- **Recharts** - Data visualization
- **React Hook Form** - Form management
- **React Icons & Lucide React** - Icon libraries
- **Swiper** - Carousel functionality

## 🎯 Design System

### Color Palette
- **Primary**: #6D071A (Deep Red)
- **Secondary**: #D4AF37 (Gold)
- **Accent**: #FF7A00 (Orange)
- **Success**: #00C853 (Green)
- **Warning**: #FFB300 (Amber)
- **Danger**: #FF3D57 (Red)

### Typography
- **Headings**: Playfair Display (Serif)
- **Body**: Poppins (Sans-serif)
- **Buttons**: Inter (Sans-serif)

### Animations & Effects
- Glassmorphism cards with blur effects
- Fade-up/down/left/right animations
- Scale and zoom animations
- Floating elements
- Smooth page transitions
- Hover effects on interactive elements

## 📁 Project Structure

```
src/
├── assets/                 # Images, icons, etc.
├── components/
│   ├── common/            # Navbar, Footer, Chatbot, etc.
│   ├── customer/          # Customer-specific components
│   └── admin/             # Admin-specific components
├── layouts/
│   ├── CustomerLayout.jsx
│   └── AdminLayout.jsx
├── pages/
│   ├── customer/          # Customer pages
│   └── admin/             # Admin pages
├── styles/
│   └── index.css
├── App.jsx
└── main.jsx
```

## 🚀 Getting Started

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd Restaurent-management

# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

The application will open at `http://localhost:5173/`

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌓 Dark Mode

The application supports both light and dark modes. Toggle the theme using the moon/sun icon in the navbar or admin topbar.

### Theme Switching
- Dark mode is stored in localStorage
- Automatically applies `dark` class to document root
- All components support both themes

## 📱 Responsive Design

The UI is fully responsive with dedicated layouts for:
- **Desktop** (1024px+)
- **Tablet** (768px - 1023px)
- **Mobile** (< 768px)

Mobile features include:
- Bottom navigation
- Responsive drawer
- Floating action buttons
- Touch-friendly interactions

## 🎬 Key Animations

- **Page Transitions** - Smooth fade and slide animations
- **Hover Effects** - Scale and shadow changes
- **Scroll Reveals** - Elements animate on viewport entry
- **Loading States** - Skeleton loaders and shimmer effects
- **Button Ripples** - Interactive button feedback
- **Floating Elements** - Continuous subtle animations

## 📊 Mock Data

All data is currently mocked using local state. To integrate with a backend:

1. Replace mock data with API calls
2. Update Redux/Context for state management
3. Add authentication logic
4. Implement form submissions

## 🔄 Routing

### Customer Routes
- `/` - Home
- `/menu` - Menu page
- `/food/:id` - Food details
- `/cart` - Shopping cart
- `/checkout` - Checkout
- `/order-tracking/:orderId` - Order tracking
- `/reservation` - Reservations
- `/gallery` - Gallery
- `/reviews` - Reviews
- `/dashboard` - User dashboard
- `/orders` - Order history
- `/favorites` - Favorites
- `/notifications` - Notifications

### Admin Routes
- `/admin` - Dashboard
- `/admin/menu` - Menu management
- `/admin/orders` - Orders
- `/admin/reservations` - Reservations
- `/admin/offers` - Offers
- `/admin/inventory` - Inventory
- `/admin/delivery` - Delivery tracking
- `/admin/customers` - Customer management
- `/admin/reviews` - Review management
- `/admin/kitchen` - Kitchen display
- `/admin/reports` - Reports

## 🎨 Component Examples

### Using Framer Motion Animations

```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  whileHover={{ scale: 1.05 }}
>
  Content here
</motion.div>
```

### Dark Mode Usage

```jsx
<div className={darkMode ? 'bg-dark-bg text-dark-text' : 'bg-light-bg text-light-text'}>
  Content
</div>
```

## 📈 Performance Optimization

The build includes:
- Code splitting suggestions
- Lazy loading for routes
- Optimized bundle size (~783KB gzipped)
- CSS optimization with Tailwind
- Efficient re-renders with React

## 🎯 Future Enhancements

- Backend integration with Node.js/Express
- Database connectivity (MongoDB)
- User authentication (JWT)
- Payment gateway integration
- Real-time notifications
- Email services
- SMS notifications
- Analytics tracking
- SEO optimization

## 📝 License

This project is provided as-is for restaurant management purposes.

## 👨‍💻 Development Notes

- **No Backend**: This is a UI-only implementation
- **Mock Data**: All data is hardcoded for demonstration
- **Database**: Not connected - implement your own backend
- **Authentication**: Not implemented - add your own auth system
- **APIs**: Not implemented - create your own API endpoints

## 🤝 Support

For issues or questions, please create an issue in the repository.

---

**Built with ❤️ for premium restaurant experiences**
