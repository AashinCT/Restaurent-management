# Admin & Test Credentials

## 🔐 ADMIN LOGIN

```
Email:    admin@restauranthub.com
Password: admin123
Role:     Admin
```

### How to Login as Admin
1. Go to: http://localhost:5173/login
2. Enter email: `admin@restauranthub.com`
3. Enter password: `admin123`
4. Click "Sign in"
5. ✅ You'll be logged in as Admin

---

## 👤 TEST CUSTOMER LOGIN

```
Email:    customer@restauranthub.com
Password: customer123
Role:     Customer
```

### How to Login as Customer
1. Go to: http://localhost:5173/login
2. Enter email: `customer@restauranthub.com`
3. Enter password: `customer123`
4. Click "Sign in"
5. ✅ You'll be logged in as Customer

---

## 📋 REGISTRATION TEST DATA

If you want to create a new account:

```
Full Name:        John Doe
Email:            test@example.com
Phone:            9876543210
Password:         password123
Confirm Password: password123
```

---

## 🛠️ CREATE SEED DATA

If you want to populate the database with admin and customer users, run:

```powershell
npm run seed
```

This will create:
- Admin user (admin@restauranthub.com / admin123)
- Customer user (customer@restauranthub.com / customer123)

---

## 📍 ACCESS ADMIN PANEL

### After Login as Admin

1. Go to: http://localhost:5173/admin/dashboard
2. You should see:
   - Dashboard with analytics
   - Food management
   - Order management
   - User management
   - Settings

### Admin Pages Available
- `/admin/dashboard` - Dashboard & analytics
- `/admin/foods` - Manage menu items
- `/admin/orders` - View & manage orders
- `/admin/users` - Manage customers
- `/admin/reservations` - Manage reservations
- `/admin/settings` - System settings
- `/admin/reports` - Reports & analytics

---

## ℹ️ NOTE

These are **default credentials for development**. 

For production:
- Change admin password ⚠️
- Set strong passwords
- Enable email verification
- Implement 2FA
- Add authentication logs

---

## QUICK LOGIN LINKS

**Admin:**
- Email: `admin@restauranthub.com`
- Password: `admin123`

**Customer:**
- Email: `customer@restauranthub.com`
- Password: `customer123`

**New Registration:**
- Go to: http://localhost:5173/register
- Use any unique email

---

**Keep these credentials safe!**
