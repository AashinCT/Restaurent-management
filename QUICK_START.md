# 🚀 RestaurantHub – Quick Start Guide

**Status**: ✅ Ready to Use - Frontend & Backend Running

---

## 🎯 What You Get

A fully functional restaurant management system with:
- **Customer Portal**: Browse menu, order food, track delivery
- **Admin Dashboard**: Manage orders, inventory, reservations
- **Real-time Updates**: Live order tracking with Socket.IO
- **Responsive Design**: Works on desktop, tablet, mobile
- **Dark Mode**: Built-in theme toggle

---

## ⚡ Get Started NOW

### Option 1: Run as-is (Demo Mode - No Setup Required)

Everything is **already running**:

```
Frontend: http://localhost:5173  ✅
Backend:  http://localhost:3001  ✅
```

**Open in browser**: http://localhost:5173

Try these flows:
1. Browse menu
2. Add items to cart
3. Create account
4. Place an order

**Admin Dashboard**: http://localhost:5173/admin
- Login functionality enabled
- Order management ready

---

### Option 2: Full Setup with Real Database (5 minutes)

#### Step 1: Whitelist IP in MongoDB Atlas

1. Go to: https://cloud.mongodb.com
2. Login with your MongoDB account
3. Select cluster: **restaurent**
4. Click: **Security** → **Network Access**
5. Click: **+ Add IP Address**
6. Select: **"Allow Access From Anywhere"** → `0.0.0.0/0`
7. Click: **Confirm**
8. Wait 2-3 minutes ⏳

#### Step 2: Enable Database Mode

Open `.env` and change:
```env
DEMO_MODE=false
```

#### Step 3: Restart Backend

The server will reconnect automatically.

#### Step 4: Seed Data

Run in terminal:
```bash
npm run seed
```

Creates test data:
- Admin: `admin@restauranthub.com` / `admin123`
- Customer: `customer@restauranthub.com` / `customer123`
- 30 food items
- 3 coupons
- 3 reservations
- 5 reviews

---

## 🎮 How to Use

### As a Customer

1. **Visit**: http://localhost:5173
2. **Create Account**:
   - Click "Register"
   - Enter name, email, password, phone
3. **Browse Menu**:
   - Click on food items
   - Read descriptions
   - Check prices
4. **Order**:
   - Add items to cart
   - Proceed to checkout
   - Place order
5. **Track**:
   - View order status
   - Get real-time updates
   - See estimated delivery

### As an Admin

1. **Visit**: http://localhost:5173/admin/dashboard
2. **Login**:
   - Email: `admin@restauranthub.com`
   - Password: `admin123` (after seeding)
3. **Manage**:
   - View incoming orders
   - Update order status
   - Manage menu items
   - View analytics
4. **Real-Time**:
   - See customer orders instantly
   - Update inventory
   - Manage reservations

---

## 📱 Features to Try

✅ **Menu Browsing**
- View all foods by category
- See ratings and reviews
- Check availability

✅ **Shopping Cart**
- Add/remove items
- Update quantities
- Apply coupons

✅ **Orders**
- Place orders
- Track in real-time
- View history
- Cancel if needed

✅ **Reservations**
- Book tables
- Choose date/time
- Specify guest count

✅ **Reviews**
- Rate foods
- Leave comments
- See other reviews

✅ **Admin Controls**
- Accept/reject orders
- Update order status
- Manage inventory
- View analytics

---

## 🔗 Key URLs

| Feature | URL |
|---------|-----|
| Home | http://localhost:5173 |
| Menu | http://localhost:5173/menu |
| Cart | http://localhost:5173/cart |
| Checkout | http://localhost:5173/checkout |
| Orders | http://localhost:5173/orders |
| Reservations | http://localhost:5173/reservations |
| Reviews | http://localhost:5173/reviews |
| Admin Dashboard | http://localhost:5173/admin/dashboard |
| API Health | http://localhost:3001/api/health |

---

## 🧪 Test with cURL

### Check Backend is Running
```bash
curl http://localhost:3001/api/health
```

Expected response:
```json
{
  "status": "ok",
  "message": "RestaurantHub API is running",
  "timestamp": "2026-07-18T12:00:00.000Z",
  "uptime": 125.432,
  "environment": "development"
}
```

---

## 📚 Commands

```bash
# Start everything (if not running)
npm run dev              # Frontend
npm run server:dev      # Backend (in another terminal)

# Build for production
npm run build

# Seed database (after enabling DB mode)
npm run seed

# View logs
npm run server:dev      # Shows backend logs
```

---

## 🆘 Troubleshooting

### "Connection refused at localhost:5173"
- Frontend not running
- Run: `npm run dev`

### "Backend not responding"
- Backend not running
- Run: `npm run server:dev`

### "Orders not appearing in admin dashboard"
- Socket.IO not connected
- Refresh page
- Check browser console for errors

### "MongoDB connection error"
- Still in demo mode (this is OK)
- To use database:
  1. Whitelist IP in Atlas
  2. Set `DEMO_MODE=false`
  3. Restart backend

---

## 💡 Tips

1. **Keep terminals open**: Both frontend and backend need to keep running
2. **Use different browsers**: Open customer in Chrome, admin in Firefox to test simultaneously
3. **Check console**: Press F12 in browser to see any errors
4. **Clear cache**: If something looks weird, clear browser cache
5. **Reload page**: Changes might need page refresh

---

## 🚀 Next Steps

After trying the app:

1. **Customize**:
   - Change restaurant name in `.env`
   - Update colors in `tailwind.config.js`
   - Add your logo to `public/`

2. **Add Features**:
   - Payment integration
   - Email notifications
   - Push notifications
   - Analytics

3. **Deploy**:
   - Frontend to Vercel
   - Backend to Railway
   - Database already on MongoDB Atlas

---

## 📖 Full Documentation

- **API Docs**: `API_DOCUMENTATION.md`
- **Backend Setup**: `BACKEND_INTEGRATION_GUIDE.md`
- **Deployment**: `FINAL_DEPLOYMENT_GUIDE.md`
- **Project Info**: `PROJECT_COMPLETE.md`

---

## ✅ What's Included

✅ 24 React pages  
✅ 45+ API endpoints  
✅ 6 database models  
✅ Real-time Socket.IO  
✅ Admin dashboard  
✅ User authentication  
✅ Order management  
✅ Reservation system  
✅ Review system  
✅ Responsive design  
✅ Dark mode  
✅ Error handling  
✅ Production ready  

---

**Ready to go!** 🎉

Open http://localhost:5173 and start exploring!

Need help? Check the documentation files in the project root.
