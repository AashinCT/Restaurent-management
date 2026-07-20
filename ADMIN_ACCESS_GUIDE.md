# 🔐 Admin Panel Access Guide

## Quick Start - Admin Access (3 Steps)

### Step 1: Go to Login
**URL**: http://localhost:5173/login

### Step 2: Enter Admin Credentials
```
Email:    admin@restauranthub.com
Password: admin123
```

### Step 3: Click Sign In
After successful login, you'll be automatically redirected to the admin dashboard.

---

## Admin Dashboard URLs

| Feature | URL |
|---------|-----|
| **Dashboard Home** | http://localhost:5173/admin |
| **Dashboard (alt)** | http://localhost:5173/admin/dashboard |
| **Orders Management** | http://localhost:5173/admin/orders |
| **Menu Management** | http://localhost:5173/admin/menu |
| **Reservations** | http://localhost:5173/admin/reservations |
| **Inventory** | http://localhost:5173/admin/inventory |
| **Kitchen Display** | http://localhost:5173/admin/kitchen |
| **Customers** | http://localhost:5173/admin/customers |
| **Reviews** | http://localhost:5173/admin/reviews |
| **Delivery Dashboard** | http://localhost:5173/admin/delivery |
| **Offers/Coupons** | http://localhost:5173/admin/offers |
| **Reports** | http://localhost:5173/admin/reports |

---

## Admin Features Overview

### 📊 Dashboard
- Overview of key metrics
- Today's orders count
- Revenue summary
- Customer statistics
- Quick access to all features

### 📦 Orders Management
- View all customer orders
- Update order status (Pending → Confirmed → Preparing → Cooking → Packed → Out for Delivery → Delivered)
- View order details
- Update payment status
- See order timeline
- Real-time order updates via Socket.IO

### 🍽️ Menu Management
- Add new food items
- Edit existing items
- Delete items
- Upload food images
- Set prices and availability
- Manage categories
- Add descriptions and ingredients

### 📋 Reservations
- View all table reservations
- Check available time slots
- Confirm or reject reservations
- View guest details
- Manage special requests
- View reservation analytics

### 🏪 Inventory Management
- Track food item stock
- Set low stock alerts
- View inventory history
- Update stock quantities
- Manage suppliers
- Generate reports

### 👥 Customers
- View all customers
- See customer details
- Track customer orders
- View loyalty points
- Block/unblock users
- See customer activity

### ⭐ Reviews
- View pending reviews
- Approve or reject reviews
- See review ratings
- Manage review content
- View featured reviews
- Track review trends

### 🍳 Kitchen Display System
- Real-time order display
- Orders organized by status
- Sound/visual alerts
- Quick status updates
- Priority ordering
- Print receipts

### 🚚 Delivery Dashboard
- Track all deliveries
- Assign delivery partners
- View delivery status
- See delivery routes
- Track delivery time
- Manage delivery zones

### 🎁 Offers Management
- Create coupon codes
- Set discount percentages
- Set expiration dates
- Manage promotion rules
- Track coupon usage
- View promotion analytics

### 📊 Reports
- Sales reports
- Customer analytics
- Order history
- Revenue trends
- Popular items
- Peak hours analysis

---

## Authentication Requirements

### What You Need
✅ Valid email address (admin@restauranthub.com for demo)  
✅ Correct password (admin123 for demo)  
✅ Account must have 'admin' role  
✅ Database must be connected (or use demo mode)

### Security Features
- JWT token-based authentication
- Password hashing (bcryptjs)
- Role-based access control (RBAC)
- Secure session management
- Automatic logout on token expiration

---

## Steps to Enable Admin with Real Database

If you want to use your own admin credentials:

### Step 1: Whitelist MongoDB Atlas IP
1. Go to https://cloud.mongodb.com
2. Select your cluster "restaurent"
3. Click Security → Network Access
4. Add IP Address → Allow Access From Anywhere (0.0.0.0/0)
5. Wait 2-3 minutes

### Step 2: Disable Demo Mode
Edit `.env` file:
```env
DEMO_MODE=false
```

### Step 3: Seed Database
Run in terminal:
```bash
npm run seed
```

This creates:
- Admin user: admin@restauranthub.com / admin123
- Customer user: customer@restauranthub.com / customer123
- 30 sample food items
- Sample orders, reservations, reviews, coupons

### Step 4: Restart Backend
The backend will automatically reconnect to MongoDB.

### Step 5: Login
Now use the credentials:
- Email: admin@restauranthub.com
- Password: admin123

---

## Common Admin Tasks

### Add a New Food Item
1. Go to Menu Management
2. Click "Add New Item"
3. Fill in details (name, category, price, description)
4. Upload image
5. Set as available
6. Save

### Manage Orders
1. Go to Orders Management
2. View all orders
3. Click order to see details
4. Update status
5. Confirm changes

### Create a Coupon
1. Go to Offers Management
2. Click "Create Coupon"
3. Enter coupon code
4. Set discount (% or fixed)
5. Set expiration date
6. Save

### View Reports
1. Go to Reports
2. Select date range
3. Choose report type (sales, customers, etc.)
4. View analytics
5. Export if needed

### Approve Reviews
1. Go to Reviews
2. View pending reviews
3. Read review content
4. Click Approve or Reject
5. Save

---

## Access Control Matrix

| Action | Customer | Delivery | Admin | Owner |
|--------|----------|----------|-------|-------|
| View Menu | ✅ | ✅ | ✅ | ✅ |
| Place Order | ✅ | - | - | ✅ |
| Track Order | ✅ | ✅ | ✅ | ✅ |
| Edit Menu | - | - | ✅ | ✅ |
| Manage Orders | - | ✅ | ✅ | ✅ |
| Manage Users | - | - | ✅ | ✅ |
| View Reports | - | - | ✅ | ✅ |
| Access Admin | - | - | ✅ | ✅ |

---

## Troubleshooting

### Login Not Working
**Problem**: Can't login with admin credentials

**Solutions**:
1. Check if backend is running (http://localhost:3001)
2. Verify database connection (check backend logs)
3. Ensure DEMO_MODE is set correctly in .env
4. Clear browser cache and cookies
5. Try in incognito/private mode

### Can't Access Admin Dashboard
**Problem**: After login, can't see admin panel

**Solutions**:
1. Verify your account has 'admin' role
2. Check user role in database
3. Logout and login again
4. Try direct URL: http://localhost:5173/admin/dashboard
5. Check browser console for errors (F12)

### Forgot Admin Password
**Problem**: Don't remember admin password

**Solutions**:
1. Reseed the database: `npm run seed`
2. This resets admin password to "admin123"
3. Or create new admin account through database

### Session Expired
**Problem**: Logged out unexpectedly

**Reason**: JWT token expired (default 7 days)

**Solution**:
1. Login again
2. Token will be refreshed

### Slow Admin Dashboard
**Problem**: Admin features loading slowly

**Solutions**:
1. Check internet connection
2. Restart backend server
3. Clear browser cache
4. Check database connection
5. Reduce browser tabs open

---

## Admin User Roles

### Admin (Full Access)
- Can access all admin features
- Can manage all content
- Can view analytics
- Can manage users
- Can create/delete items

### Delivery Partner (Limited Access)
- Can view assigned deliveries
- Can update delivery status
- Can view customer details
- Cannot modify menu or orders

### Customer (No Admin Access)
- Can only place orders
- Can view their own orders
- Can leave reviews
- Cannot access admin panel

---

## Security Best Practices

✅ **Do's**:
- Change default admin password regularly
- Use strong, unique passwords
- Logout when not using admin panel
- Keep API keys secure
- Use HTTPS in production
- Enable two-factor authentication (when available)

❌ **Don'ts**:
- Share admin credentials
- Use admin account for testing
- Leave admin panel open unattended
- Use same password as personal accounts
- Share login info via email
- Use weak passwords

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `/` | Search (in admin panel) |
| `?` | Help/Settings |
| `Esc` | Close modals |

---

## Support & Help

| Issue | Reference |
|-------|-----------|
| General Help | README_START_HERE.md |
| API Details | API_DOCUMENTATION.md |
| Deployment | FINAL_DEPLOYMENT_GUIDE.md |
| Backend Setup | BACKEND_INTEGRATION_GUIDE.md |

---

## Quick Reference Card

```
╔══════════════════════════════════════════╗
║         ADMIN PANEL QUICK ACCESS         ║
╠══════════════════════════════════════════╣
║ URL:      http://localhost:5173/admin    ║
║ Email:    admin@restauranthub.com        ║
║ Password: admin123                       ║
║ Status:   ✅ Ready                       ║
╚══════════════════════════════════════════╝
```

---

**Ready to explore the admin panel?**

1. **Login URL**: http://localhost:5173/login
2. **Admin Dashboard**: http://localhost:5173/admin
3. **Start managing!**

For any issues, check the troubleshooting section above or refer to the main documentation.
