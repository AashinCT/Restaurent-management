# 🍽️ RestaurantHub – AI-Powered Restaurant Management System

A production-ready, full-stack MERN application with a premium customer portal and a feature-rich admin dashboard.

---

## ✨ Features

### Customer Portal
| Feature | Details |
|---------|---------|
| Authentication | Register, Login, JWT, protected routes |
| Home Page | Hero banner, featured dishes, today's special, testimonials, contact |
| Menu | Categories, search, filters, sort, pagination, veg/non-veg badges |
| Food Details | Full details, ingredients, spice level, reviews |
| Cart | Add/remove/update qty, coupon codes, GST, delivery charge, grand total |
| Checkout | Address, delivery type, payment method, order placement |
| Order Tracking | Live 7-step status progress bar, order details |
| Reservations | Full form (date, time, guests, occasion, seating), status display |
| Reviews | Star rating, review form, public approved reviews |
| User Dashboard | Profile edit, loyalty points, stats, recent orders |
| Order History | Past orders, expand details, reorder, cancel |
| Favorites | Save / remove dishes, quick add to cart |
| Notifications | Notification centre with read/unread, delete |
| Gallery | Filterable masonry grid with lightbox |
| AI Chatbot | Context-aware responses for menu, offers, timings, FAQs |

### Admin Dashboard
| Feature | Details |
|---------|---------|
| Dashboard | Live stats, weekly revenue chart, order type pie, recent orders |
| Menu Management | Add/edit/delete food, toggle availability, image URL, spice level |
| Orders Management | View all orders, advance status in one click, order detail modal |
| Reservations | Approve/reject/complete reservations, detail view |
| Customers | View all users, block/unblock, profile modal |
| Reviews | Approve/reject/delete reviews, filter by status |
| Offers & Coupons | Create/edit/delete coupons, percent or flat discount, expiry |
| Inventory | Track stock levels, low/out-of-stock alerts, inline edit |
| Delivery Dashboard | Partner status, active deliveries, ETA |
| Kitchen Display (KDS) | 4-column Kanban board, drag-free advance, urgent timer |
| Reports | Revenue area chart, orders bar chart, category pie, top foods table, CSV export |

---

## 🛠️ Tech Stack

**Frontend** — React 18, React Router v6, Tailwind CSS, Framer Motion, Recharts, Axios, React Hot Toast, TanStack Query, Redux Toolkit

**Backend** — Node.js, Express, Socket.IO, Helmet, express-rate-limit, Multer, JWT, bcryptjs

**Database** — MongoDB (Mongoose ODM)

---

## 🚀 Quick Start

### 1. Clone & install

```bash
git clone <your-repo-url>
cd restauranthub
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and set at minimum:

```env
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/restauranthub
JWT_SECRET=your_very_long_random_secret_here
```

### 3. Seed the database

```bash
npm run seed
```

This creates:
- **Admin** → `admin@restauranthub.com` / `admin123`
- **Customer** → `customer@restauranthub.com` / `customer123`
- 30 food items, 5 reviews, 3 sample reservations

### 4. Run (frontend + backend together)

```bash
npm start
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:3000/api |
| Health check | http://localhost:3000/api/health |

---

## 📁 Project Structure

```
restauranthub/
├── server/
│   ├── models/          # Mongoose schemas (User, Food, Order, Reservation, Review)
│   ├── routes/          # Express routers (auth, foods, orders, reservations, reviews, users)
│   ├── middleware/       # JWT auth (verifyToken, adminOnly, customerOnly)
│   ├── uploads/         # Local file uploads
│   ├── db.js            # MongoDB connection
│   ├── seed.js          # Database seeder
│   └── server-v2.js     # Main Express + Socket.IO server
│
├── src/
│   ├── context/         # AuthContext, CartContext
│   ├── utils/           # Axios API client (api.js)
│   ├── layouts/         # CustomerLayout, AdminLayout
│   ├── components/
│   │   ├── common/      # Navbar, Footer, Chatbot
│   │   └── admin/       # AdminSidebar, AdminTopbar
│   └── pages/
│       ├── auth/        # LoginPage, RegisterPage
│       ├── customer/    # 13 customer pages
│       └── admin/       # 11 admin pages
│
├── .env.example
├── vite.config.js       # Vite + /api proxy
├── tailwind.config.js   # Custom design tokens
└── package.json
```

---

## 🔐 API Reference

### Auth
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | — | Create account |
| POST | `/api/auth/login` | — | Login, returns JWT |
| GET | `/api/auth/me` | ✅ | Current user profile |
| PUT | `/api/auth/profile` | ✅ | Update name/phone |
| POST | `/api/auth/favorites/:id` | ✅ | Add to favourites |
| DELETE | `/api/auth/favorites/:id` | ✅ | Remove favourite |

### Foods
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/foods` | — | List (search, category, sortBy) |
| GET | `/api/foods/:id` | — | Single food item |
| GET | `/api/foods/featured/list` | — | Top-rated items |
| POST | `/api/foods` | 🔒 Admin | Create item |
| PUT | `/api/foods/:id` | 🔒 Admin | Update item |
| DELETE | `/api/foods/:id` | 🔒 Admin | Delete item |

### Orders
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/orders` | — | Place order |
| GET | `/api/orders/my-orders` | ✅ | Customer's orders |
| GET | `/api/orders/:id` | ✅ | Single order |
| GET | `/api/orders` | 🔒 Admin | All orders |
| PUT | `/api/orders/:id/status` | 🔒 Admin | Update status |
| PUT | `/api/orders/:id/cancel` | ✅ | Cancel order |

### Reservations
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/reservations` | — | Submit reservation |
| GET | `/api/reservations` | 🔒 Admin | All reservations |
| PUT | `/api/reservations/:id/status` | 🔒 Admin | Approve/reject |

### Reviews
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/reviews` | — | Approved reviews |
| POST | `/api/reviews` | — | Submit review |
| PUT | `/api/reviews/:id` | 🔒 Admin | Approve/reject |
| DELETE | `/api/reviews/:id` | 🔒 Admin | Delete review |

---

## 🏗️ Build for Production

```bash
npm run build       # outputs to dist/
npm run server:start  # starts backend only
```

---

## 🧪 Coupon Codes (Demo)

| Code | Discount | Min Order |
|------|----------|-----------|
| `WELCOME20` | 20% off | ₹200 |
| `FLAT100` | ₹100 off | ₹500 |
| `SAVE50` | ₹50 off | None |

---

## 📦 Environment Variables

See `.env.example` for the full list. Required to run:

```env
MONGODB_URI=...      # MongoDB Atlas connection string
JWT_SECRET=...       # Random 32+ char string
```

Optional integrations: Cloudinary (images), Razorpay (payments), OpenAI/Gemini (chatbot), Firebase (push notifications), Nodemailer (email).

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary (Burgundy) | `#6D071A` |
| Secondary (Gold) | `#D4AF37` |
| Accent (Orange) | `#FF7A00` |
| Light BG | `#FFF8F0` |
| Dark BG | `#111111` |
| Fonts | Playfair Display (headings), Poppins (body) |

Dark mode is toggled via a button in Navbar/Topbar and persisted to `localStorage`.
