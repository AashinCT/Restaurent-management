# Phase 4 - Frontend Backend Integration Analysis

## ✅ Issues Found & Solutions

### Issue 1: Socket.IO Port Mismatch ✅ FIXED
- **File**: `src/hooks/useSocket.js`
- **Was**: `http://localhost:3000`
- **Fixed To**: `http://localhost:3001`
- **Status**: ✅ DONE

---

### Issue 2: Inconsistent Backend Response Formats

**Problem**: Different routes return responses in different formats:

#### Format 1: Auth routes (with nested data)
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "...",
    "refreshToken": "...",
    "user": {}
  }
}
```

#### Format 2: Orders routes (top-level fields)
```json
{
  "success": true,
  "orders": [],
  "stats": {}
}
```

#### Format 3: Foods routes (direct response)
```json
{
  "foods": [],
  "total": 100,
  "page": 1,
  "pages": 10
}
```
Or simple error:
```json
{
  "error": "Food not found"
}
```

#### Frontend expects:
- **OrdersManagement**: `data.orders`
- **MenuPage**: `data.foods || data` (handles both)
- **FoodDetailsPage**: `data` directly
- **CheckoutPage**: `data.order` (expects nested)

---

### Solution: Standardize to Format 1 (with data wrapper)

All responses should follow:

**Success**:
```json
{
  "success": true,
  "message": "Optional message",
  "data": {
    // actual response data
  }
}
```

**Error** (already consistent via errorHandler):
```json
{
  "success": false,
  "error": {
    "message": "Error message",
    "statusCode": 400,
    "details": ["optional details"]
  }
}
```

---

## Implementation Plan

### Step 1: Fix Food Routes (Highest Priority)
- Wrap food data in `{ data: food }`
- Wrap foods array in `{ data: { foods: [] } }`
- Keep pagination data at top level

### Step 2: Fix Order Routes
- Change `{ success, orders, stats }` to `{ success, data: { orders, stats } }`

### Step 3: Fix Reservation Routes
- Change `{ success, reservations, stats }` to `{ success, data: { reservations, stats } }`

### Step 4: Fix Review Routes
- Change `{ success, reviews }` to `{ success, data: { reviews } }`

### Step 5: Fix User Routes
- Change `{ success, users }` to `{ success, data: { users } }`

### Step 6: Update Frontend Pages (if needed)
- MenuPage: Already handles both formats
- CheckoutPage: ✅ Already fixed
- FoodDetailsPage: May need tweaking for `fRes.data`
- OrdersManagement: Update to `data.data.orders`
- OrderHistoryPage: Update to `data.data.orders`
- OrderTrackingPage: Update to `data.data.order`

---

## Expected Behavior After Fix

### Login Flow
1. User enters email/password
2. Frontend sends POST /auth/login
3. Backend returns: `{ success, data: { accessToken, refreshToken, user } }`
4. Frontend extracts: `data.data.accessToken`, `data.data.refreshToken`, `data.data.user`
5. Stores in localStorage
6. Sets axios header: `Authorization: Bearer {accessToken}`
7. Redirects to home or admin dashboard

### Register Flow
Similar to login

### Food Listing
1. Frontend sends GET /foods?category=All
2. Backend returns: `{ success, data: { foods: [], total: 100, pages: 10 } }`
3. Frontend extracts: `foods, total, pages`
4. Displays paginated results

### Order Creation
1. Frontend sends POST /orders
2. Backend returns: `{ success, data: { order: {...} } }`
3. Frontend redirects to: `/order-tracking/{order._id}`

### Protected Route Access
1. User visits protected page
2. AuthContext checks token in localStorage
3. If token exists but expired:
   - API interceptor catches 401
   - Calls POST /auth/refresh-token
   - Gets new access token
   - Retries original request
4. If no token or refresh fails:
   - Clears localStorage
   - Redirects to /login

---

## Testing Checklist

- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Token stored in localStorage
- [ ] Token sent in Authorization header
- [ ] Can access /admin protected route (if admin)
- [ ] Cannot access /admin protected route (if customer)
- [ ] Token refresh works on 401
- [ ] Profile loads after login
- [ ] Can reload page and stay logged in
- [ ] Can logout
- [ ] Can browse menu
- [ ] Can add to cart
- [ ] Can place order
- [ ] Can track order
- [ ] Can view order history
- [ ] Admin can view all orders
- [ ] Admin can update order status
- [ ] Proper error messages displayed

