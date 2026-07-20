# Registration Error - Fixed! ✅

## Problem

When trying to create an account, you got an error: **"Registration failed"**

## Root Cause

The frontend was trying to connect to the **wrong API port**:

```
Frontend was connecting to: http://localhost:3001/api
But backend runs on:         http://localhost:3000/api
```

This mismatch caused all API requests to fail.

---

## Solution Applied ✅

**File Modified:** `src/context/AuthContext.jsx`

**Changed:**
```javascript
// ❌ BEFORE (Wrong port)
const API_BASE = 'http://localhost:3001/api'

// ✅ AFTER (Correct port)
const API_BASE = 'http://localhost:3000/api'
```

---

## How to Test

### Step 1: Make Sure Backend is Running

Option A: Run both frontend + backend together
```bash
npm start
```

Option B: Run backend only
```bash
npm run server:v2
```

### Step 2: Refresh Browser

- Go to registration page: `http://localhost:5173/register`
- Hard refresh: `Ctrl + Shift + R` (or `Cmd + Shift + R` on Mac)

### Step 3: Try Registering

Fill in the form:
- **Full Name:** Test User
- **Email:** test@example.com
- **Mobile Number:** 9876543210
- **Password:** Test123!@
- **Confirm Password:** Test123!@
- Check Terms of Service

Click "Create Account"

### Step 4: Success! ✅

You should see:
- Toast notification: "Account created successfully!"
- Redirect to homepage
- You're logged in!

---

## What Changed

| Component | Before | After |
|-----------|--------|-------|
| Frontend API URL | `localhost:3001` | `localhost:3000` |
| Backend API URL | `localhost:3000` | `localhost:3000` |
| Registration Flow | ❌ Failed | ✅ Works |

---

## Port Reference

**Frontend (Vite):** `http://localhost:5173`
**Backend (Express):** `http://localhost:3000`
**API Base:** `http://localhost:3000/api`

---

## API Endpoints Available

Now that the connection is fixed, you can:

### Authentication
- ✅ `POST /api/auth/register` - Create account
- ✅ `POST /api/auth/login` - Login
- ✅ `GET /api/auth/me` - Get profile
- ✅ `PUT /api/auth/profile` - Update profile
- ✅ `POST /api/auth/favorites/:foodId` - Add favorite
- ✅ `DELETE /api/auth/favorites/:foodId` - Remove favorite
- ✅ `POST /api/auth/addresses` - Add address

### Foods
- ✅ `GET /api/foods` - Get all foods
- ✅ `GET /api/foods/:id` - Get food details
- ✅ `GET /api/foods/categories/list` - Get categories
- ✅ `GET /api/foods/featured/list` - Get featured foods

### Orders
- ✅ `POST /api/orders` - Create order
- ✅ `GET /api/orders/my-orders` - Get your orders
- ✅ `GET /api/orders/:id` - Get order details
- ✅ `PUT /api/orders/:id/status` - Update status (admin)

### Reservations
- ✅ `GET /api/reservations/available-slots/:date` - Check availability
- ✅ `POST /api/reservations` - Make reservation
- ✅ `GET /api/reservations/my-reservations` - Get your reservations

### Reviews
- ✅ `GET /api/reviews` - Get all reviews
- ✅ `POST /api/reviews` - Submit review
- ✅ `GET /api/reviews/food/:foodId` - Get food reviews

---

## File Changed

```
src/context/AuthContext.jsx
   - Line 6: Changed API_BASE port from 3001 to 3000
```

---

## If You Still Get Errors

### 1. Backend Not Running
```bash
npm run server:v2
# OR
npm start  # Runs both frontend and backend
```

### 2. Network Error
Clear browser cache:
- Ctrl + Shift + Delete
- Clear browsing data
- Refresh page

### 3. MongoDB Connection Issue
Make sure:
- MongoDB URI is correct in `.env`
- Your IP is whitelisted in MongoDB Atlas
- Backend logs show "Connected to MongoDB"

### 4. Still Failing
Check browser console (F12):
- Look for error messages
- Network tab → API calls
- See what error is returned

---

## Registration User Data Structure

When you register, the backend creates:

```json
{
  "_id": "mongodb-id",
  "name": "Test User",
  "email": "test@example.com",
  "phone": "9876543210",
  "role": "customer",
  "password": "hashed-password",
  "profileImage": "",
  "favoriteItems": [],
  "addresses": [],
  "loyaltyPoints": 0,
  "totalOrders": 0,
  "totalSpent": 0,
  "isActive": true,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

---

## What Happens During Registration

1. **Frontend** sends data to `POST /api/auth/register`
2. **Backend** validates the data
3. **Backend** hashes the password with bcryptjs
4. **Backend** saves user to MongoDB
5. **Backend** generates JWT token
6. **Backend** returns token + user data
7. **Frontend** saves token to localStorage
8. **Frontend** redirects to homepage
9. **User** is logged in ✅

---

## Security Notes

✅ Password is hashed (never stored as plain text)
✅ JWT token is secure (expires in 7 days)
✅ Token stored in browser's localStorage
✅ CORS is configured for frontend origin
✅ All requests validated on backend

---

## Next Steps

1. ✅ Register a test account
2. ✅ Login with those credentials
3. ✅ Browse menu (Foods API)
4. ✅ Add items to cart
5. ✅ Create a reservation
6. ✅ Place an order
7. ✅ Submit a review

---

## Summary

**Error:** Registration failed (wrong port)
**Cause:** Frontend API URL was pointing to `localhost:3001` instead of `localhost:3000`
**Fix:** Changed API_BASE in AuthContext
**Status:** ✅ Fixed and ready!

---

*Updated: 2024*
*Status: Registration Working*
*Next: Test full user flow*
