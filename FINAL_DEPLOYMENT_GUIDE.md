# 🚀 RestaurantHub – Final Deployment & Setup Guide

## Current Status

✅ **Frontend**: Running on `http://localhost:5173`
- All 24 React pages (13 customer + 11 admin)
- Fully styled with Tailwind CSS + Framer Motion
- Ready for production build

✅ **Backend**: Running on `http://localhost:3001`
- Express server with Socket.IO
- Security: Helmet, CORS, Rate Limiting
- API routes for auth, foods, orders, reservations, reviews, coupons

⏳ **Database**: Waiting for MongoDB Atlas IP whitelist

---

## 🔧 Step 1: Configure MongoDB Atlas (REQUIRED)

Your MongoDB connection string is configured in `.env`:
```
MONGODB_URI=mongodb+srv://aashinchristopherthampi_db_user:ast@restaurent.vggcs0b.mongodb.net/restauranthub?retryWrites=true&w=majority&connectTimeoutMS=30000&socketTimeoutMS=45000
```

**To enable database connection:**

1. Open https://cloud.mongodb.com
2. Sign in with your MongoDB account
3. Select cluster: **restaurent**
4. Go to **Security** → **Network Access**
5. Click **"+ Add IP Address"**
6. Choose one:
   - **Option A (Recommended for Development):** Click "Allow Access From Anywhere" → select `0.0.0.0/0`
   - **Option B (More Secure):** Enter your current IP address

7. Click **"Confirm"**
8. Wait 2-3 minutes for the whitelist to apply

**To find your IP:**
- If you're unsure, use Option A (0.0.0.0/0) for development
- Or check your IP at: https://whatismyipaddress.com/

---

## 📦 Step 2: Seed the Database (After MongoDB is Whitelisted)

Once MongoDB Atlas is configured:

```bash
npm run seed
```

This will populate your database with:
- 1 admin user: `admin@restauranthub.com` / `admin123`
- 1 customer user: `customer@restauranthub.com` / `customer123`
- 30 food items across all categories
- 3 sample coupons
- 3 sample reservations
- 5 approved reviews

Expected output:
```
✅ MongoDB connected → restaurent.vggcs0b.mongodb.net
🌱 Seeding database...
✨ 1 admin user created
✨ 1 customer created
✨ 30 foods inserted
✨ 3 coupons created
✨ 3 reservations created
✨ 5 reviews created
✅ Seed complete!
```

---

## 🏃 Step 3: Run the Application

### Development Mode (with hot reload):
```bash
npm run dev
```

This starts:
- **Frontend**: http://localhost:5173 (Vite)
- **Backend**: http://localhost:3001 (Express with nodemon)

### Manual Start (if needed):
```bash
# Terminal 1 - Frontend
npm run dev

# Terminal 2 - Backend
npm run server:dev
```

---

## 🧪 Step 4: Test the Application

### Test Accounts:

**Admin:**
- Email: `admin@restauranthub.com`
- Password: `admin123`
- Access: http://localhost:5173/admin/dashboard

**Customer:**
- Email: `customer@restauranthub.com`
- Password: `customer123`
- Access: http://localhost:5173/

### Test Flows:

#### 1. Customer Journey
1. Go to http://localhost:5173/
2. Browse menu (MenuPage)
3. Add items to cart
4. Proceed to checkout
5. Place order
6. Track order in real-time (OrderTrackingPage)

#### 2. Admin Dashboard
1. Login as admin
2. View live orders (OrdersManagement)
3. Update order status
4. Watch customer see real-time updates (Socket.IO)
5. Manage inventory/menu/reservations

#### 3. Real-Time Features
- Open admin dashboard in one window
- Place order in customer window
- Watch order appear in admin dashboard instantly (Socket.IO)

---

## 📁 Project Structure

```
restauranthub/
├── src/
│   ├── pages/
│   │   ├── customer/      (13 customer pages)
│   │   ├── admin/         (11 admin pages)
│   │   ├── auth/          (Login/Register)
│   │   └── NotFoundPage.jsx
│   ├── components/
│   │   ├── common/        (Navbar, Footer, Chatbot, ErrorBoundary)
│   │   └── admin/         (AdminSidebar, AdminTopbar)
│   ├── context/           (AuthContext, CartContext)
│   ├── utils/
│   │   └── api.js         (Axios client with 3001 port)
│   ├── layouts/           (CustomerLayout, AdminLayout)
│   └── App.jsx            (Routes + ErrorBoundary)
│
├── server/
│   ├── routes/            (auth, foods, orders, reservations, reviews, coupons)
│   ├── models/            (User, Food, Order, Reservation, Review, Coupon)
│   ├── middleware/        (auth.js - JWT verification)
│   ├── server-v2.js       (Main Express server on port 3001)
│   ├── db.js              (MongoDB connection with retries)
│   └── seed.js            (Database seeding script)
│
├── .env                   (Environment variables - MongoDB URI configured)
├── .env.example           (Template)
├── package.json           (Scripts: dev, server:dev, seed, build)
└── tailwind.config.js     (Tailwind configuration)
```

---

## 🔌 API Endpoints

All endpoints are prefixed with `http://localhost:3001/api`

### Auth
- `POST /auth/register` - Create account
- `POST /auth/login` - Login
- `GET /auth/me` - Get current user

### Foods
- `GET /foods` - List all foods
- `GET /foods/:id` - Get food details
- `POST /foods` - Create food (admin)
- `PUT /foods/:id` - Update food (admin)

### Orders
- `GET /orders` - List all orders (admin)
- `POST /orders` - Create order (customer)
- `GET /orders/my-orders` - Get my orders (customer)
- `PUT /orders/:id/status` - Update status (admin)

### Reservations
- `GET /reservations` - List all (admin)
- `POST /reservations` - Create reservation (customer)
- `PUT /reservations/:id/status` - Update status (admin)

### Reviews
- `GET /reviews` - List reviews
- `POST /reviews` - Create review (customer)
- `PUT /reviews/:id` - Approve/reject (admin)

### Coupons
- `GET /coupons` - List all coupons
- `POST /coupons/validate` - Validate coupon code

---

## 🛠️ Environment Variables

Current `.env` configuration:

```env
PORT=3001                                          # Backend port
NODE_ENV=development                              # Environment
API_URL=http://localhost:3001                     # Backend URL

MONGODB_URI=mongodb+srv://...                     # Database connection
JWT_SECRET=restauranthub_super_secret_jwt_key... # JWT signing key
JWT_EXPIRES_IN=7d                                 # Token expiry

CORS_ORIGIN=http://localhost:5173                # Frontend origin
RESTAURANT_NAME=RestaurantHub                    # Restaurant name
```

**Optional (for future features):**
```env
CLOUDINARY_CLOUD_NAME=                           # Image uploads
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

RAZORPAY_KEY_ID=                                 # Payments
RAZORPAY_KEY_SECRET=

OPENAI_API_KEY=                                  # AI Chatbot
GEMINI_API_KEY=

FIREBASE_PROJECT_ID=                             # Push notifications
```

---

## 🚀 Production Deployment

### Frontend Deployment (Vercel)
```bash
npm run build
# Deploy the 'dist/' folder to Vercel
```

### Backend Deployment (Railway/Heroku/AWS)
1. Push code to GitHub
2. Connect to Railway/Heroku
3. Set environment variables
4. Deploy

### Database
MongoDB Atlas is already cloud-based - no additional setup needed.

---

## 🐛 Troubleshooting

### Issue: "MongoDB connection failed - IP whitelist"
**Solution:** Add your IP to MongoDB Atlas Network Access (see Step 1)

### Issue: "Cannot GET /api/foods"
**Solution:** Backend might not be running. Check:
- Port 3001 is open
- `npm run server:dev` is running in Terminal 2

### Issue: "Port 3001 already in use"
**Solution:** 
```bash
# Kill process using port 3001
netstat -ano | findstr :3001
taskkill /F /PID <PID>
```

### Issue: "CORS error accessing backend"
**Solution:** CORS is configured for `http://localhost:5173`. For other origins, update:
```env
CORS_ORIGIN=http://your-frontend-url
```

---

## 📋 Checklist

Before going live:

- [ ] MongoDB Atlas IP whititelisted (Step 1)
- [ ] Database seeded with test data (Step 2)
- [ ] Frontend running on 5173
- [ ] Backend running on 3001
- [ ] Login works with test credentials
- [ ] Add to cart & checkout flow works
- [ ] Admin dashboard displays orders
- [ ] Real-time Socket.IO updates working
- [ ] Build passes: `npm run build`
- [ ] No console errors in browser
- [ ] Environment variables configured

---

## 📞 Support

If you encounter any issues:

1. Check the backend console for errors
2. Check browser console (F12)
3. Verify MongoDB connection status
4. Ensure all ports are available (5173, 3001)
5. Clear browser cache if needed

---

**Last Updated:** July 18, 2026
**Version:** RestaurantHub 2.0.0 (Production Ready)
