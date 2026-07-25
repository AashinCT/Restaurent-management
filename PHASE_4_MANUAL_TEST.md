# Phase 4 - Manual Testing Guide

## Prerequisites
- Backend running: `npm run server:start`
- Frontend running: `npm run dev`
- MongoDB Atlas connected
- Network connection active

---

## Test Suite 1: Authentication

### Test 1.1: Registration with Strong Password ✅
**Steps**:
1. Navigate to `http://localhost:5173/register`
2. Fill form:
   - Name: "Test User"
   - Email: "test@example.com"
   - Phone: "9876543210"
   - Password: "SecurePass@123"
   - Confirm: "SecurePass@123"
3. Click "Register"

**Expected**:
- ✅ Success toast: "Account created successfully!"
- ✅ Redirected to home page
- ✅ localStorage contains: `rh_token`, `rh_refresh_token`, `rh_user`
- ✅ User can see profile in navbar

### Test 1.2: Registration with Weak Password ❌
**Steps**:
1. Navigate to `/register`
2. Fill form with password: "weak"
3. Click "Register"

**Expected**:
- ✅ Error toast shows password requirements
- ✅ Form not submitted
- ✅ Page stays on register

### Test 1.3: Registration with Duplicate Email ❌
**Steps**:
1. Register user 1: `user1@example.com`
2. Try to register user 2 with same email
3. Click "Register"

**Expected**:
- ✅ Error toast: "Email already registered"
- ✅ Form not submitted
- ✅ Account not created

### Test 1.4: Login with Correct Credentials ✅
**Steps**:
1. Navigate to `/login`
2. Enter:
   - Email: `test@example.com`
   - Password: `SecurePass@123`
3. Click "Login"

**Expected**:
- ✅ Success toast: "Welcome back!"
- ✅ Redirected to home (or admin if admin role)
- ✅ Token in localStorage
- ✅ Navbar shows user name

### Test 1.5: Login with Wrong Password ❌
**Steps**:
1. Navigate to `/login`
2. Enter correct email, wrong password
3. Click "Login"

**Expected**:
- ✅ Error toast: "Invalid email or password"
- ✅ Stays on login page
- ✅ No token stored

### Test 1.6: Session Persistence
**Steps**:
1. Login successfully
2. Check localStorage has tokens
3. Reload page (F5)
4. Wait for loading spinner to disappear

**Expected**:
- ✅ Still logged in
- ✅ No redirect to login
- ✅ User profile still visible
- ✅ localStorage unchanged

### Test 1.7: Logout
**Steps**:
1. Login as user
2. Find logout button in navbar/profile menu
3. Click logout

**Expected**:
- ✅ Success toast: "Logged out successfully"
- ✅ Redirected to login page
- ✅ localStorage cleared
- ✅ Cannot access protected pages

---

## Test Suite 2: Food Browsing

### Test 2.1: View All Foods
**Steps**:
1. Navigate to `/menu`
2. Wait for foods to load

**Expected**:
- ✅ Grid of food cards appears
- ✅ Each card shows: image, name, price, rating
- ✅ Loading spinner shown briefly
- ✅ Count shows "Showing X of Y items"

### Test 2.2: Filter by Category
**Steps**:
1. On `/menu`
2. Click category button: "Starters"
3. Wait for foods to filter

**Expected**:
- ✅ Only starters shown
- ✅ Button highlighted
- ✅ Count updated
- ✅ No loading delay (API response working)

### Test 2.3: Search Foods
**Steps**:
1. On `/menu`
2. Type in search: "butter"
3. Press Enter or wait

**Expected**:
- ✅ Food list filters in real-time
- ✅ Shows only items with "butter" in name/description
- ✅ No "Not found" if items exist
- ✅ Clear button (X) appears in search

### Test 2.4: Sort by Price
**Steps**:
1. On `/menu`
2. Click sort dropdown
3. Select "Price: Low to High"

**Expected**:
- ✅ Foods reorder by price
- ✅ Lowest priced items first
- ✅ Reflects immediately

### Test 2.5: Vegetarian Filter
**Steps**:
1. On `/menu`
2. Click "🌿 Veg Only" button
3. Toggle on/off

**Expected**:
- ✅ Shows only vegetarian items when ON
- ✅ Shows all items when OFF
- ✅ Button changes color when active
- ✅ Count updates

### Test 2.6: View Food Details
**Steps**:
1. On `/menu`
2. Click any food card or name

**Expected**:
- ✅ Navigate to `/food/{id}`
- ✅ See detailed view with:
  - Large image
  - Full description
  - Ingredients
  - Calories
  - Prep time
  - Reviews section
- ✅ "Add to Cart" button visible
- ✅ Heart icon to add to favorites

---

## Test Suite 3: Cart & Checkout

### Test 3.1: Add to Cart
**Steps**:
1. Browse `/menu`
2. Click "Add" button on any food
3. Quantity selector appears, click multiple times
4. Click "Add" again with qty=3

**Expected**:
- ✅ Toast: "Added to cart!"
- ✅ Cart badge updates in navbar
- ✅ Item appears in cart

### Test 3.2: Go to Checkout
**Steps**:
1. With items in cart, click cart icon or navigate to `/cart`
2. Review cart items
3. Click "Proceed to Checkout"

**Expected**:
- ✅ Navigate to `/checkout`
- ✅ See checkout form
- ✅ Customer info pre-filled from profile
- ✅ Address fields empty (needs fill)
- ✅ Total calculated correctly

### Test 3.3: Place Order
**Steps**:
1. On checkout page
2. Fill address:
   - Street: "123 Main St"
   - City: "Sample City"
   - State: "SC"
   - Zip: "12345"
3. Select payment method
4. Click "Place Order"

**Expected**:
- ✅ Toast: "Order placed successfully!"
- ✅ Cart cleared
- ✅ Redirect to `/order-tracking/{orderId}`
- ✅ Order number shown

### Test 3.4: Order Tracking
**Steps**:
1. After placing order, on tracking page
2. Watch for status updates

**Expected**:
- ✅ See order details:
  - Order number (e.g., ORD00001)
  - Items list
  - Total amount
  - Delivery address
- ✅ Status timeline shown
- ✅ Current status highlighted
- ✅ Socket.IO listening for updates

---

## Test Suite 4: Admin Features

### Test 4.1: Admin Access
**Steps**:
1. Login as admin:
   - Email: `admin@restauranthub.com`
   - Password: `admin123`

**Expected**:
- ✅ Redirected to `/admin`
- ✅ Navbar shows admin menu
- ✅ Can access admin pages

### Test 4.2: View Admin Dashboard
**Steps**:
1. Login as admin
2. Automatically on dashboard or click Dashboard

**Expected**:
- ✅ See analytics cards:
  - Total orders
  - Revenue
  - Average order value
- ✅ Recent orders table
- ✅ Data loaded from backend
- ✅ Real-time data (recent orders)

### Test 4.3: View All Orders (Admin)
**Steps**:
1. Login as admin
2. Click "Orders" in admin menu

**Expected**:
- ✅ See all orders (not just theirs)
- ✅ Search bar to filter
- ✅ Status filter dropdown
- ✅ Click order to see details

### Test 4.4: Update Order Status
**Steps**:
1. In Orders page, click any order
2. Order detail modal opens
3. Click "Advance to [next status]"

**Expected**:
- ✅ Status updates (Pending → Confirmed)
- ✅ Toast: "Status updated"
- ✅ Order list refreshes
- ✅ Customer's tracking page updates (real-time)

### Test 4.5: Add Food Item
**Steps**:
1. Login as admin
2. Navigate to `/admin/menu`
3. Click "Add New Food" button
4. Fill form:
   - Name: "Test Biryani"
   - Price: "250"
   - Category: "Biryani"
   - Description: "Delicious biryani"
   - Image URL: "https://..."
5. Click "Add Food"

**Expected**:
- ✅ Toast: "Food added!"
- ✅ Food appears in list
- ✅ Can browse it on customer menu

### Test 4.6: Edit Food
**Steps**:
1. In admin menu list, click edit icon
2. Change price: "300"
3. Click "Update Food"

**Expected**:
- ✅ Toast: "Food updated!"
- ✅ Price changes in list
- ✅ Changes visible on customer menu

### Test 4.7: Delete Food
**Steps**:
1. In admin menu list, click delete icon
2. Confirm deletion

**Expected**:
- ✅ Toast: "Deleted"
- ✅ Food removed from list
- ✅ No longer visible on customer menu

---

## Test Suite 5: Error Handling

### Test 5.1: Network Error
**Steps**:
1. Start on any page
2. Disconnect internet (or stop backend)
3. Try to load foods / make API call

**Expected**:
- ✅ Error toast appears
- ✅ No crash
- ✅ Can reconnect and retry

### Test 5.2: 401 Unauthorized (Token Expiration)
**Steps**:
1. Login as customer
2. Wait (or manually expire token by editing localStorage)
3. Make API call (go to protected page, refresh)

**Expected**:
- ✅ Interceptor catches 401
- ✅ Attempts token refresh
- ✅ If refresh succeeds: retries request, no redirect
- ✅ If refresh fails: redirects to /login

### Test 5.3: 403 Forbidden (Permission Denied)
**Steps**:
1. Login as customer
2. Try to visit `/admin/orders` directly

**Expected**:
- ✅ Redirected to `/`
- ✅ No error toast (just silent redirect)
- ✅ Cannot access admin features

### Test 5.4: 404 Not Found
**Steps**:
1. Navigate to `/food/invalid-id`

**Expected**:
- ✅ Error toast or error page
- ✅ Can go back to menu

---

## Test Suite 6: Real-time Features

### Test 6.1: Socket.IO Connection
**Steps**:
1. Place an order
2. On tracking page, open browser DevTools
3. Check Console for Socket.IO connection logs

**Expected**:
- ✅ Socket logs show "connected"
- ✅ No Socket.IO errors
- ✅ Connection on port 3001

### Test 6.2: Order Status Update Real-time
**Steps**:
1. Open 2 browser windows:
   - Window 1: Admin logged in, on Orders page
   - Window 2: Customer logged in, on tracking page
2. In admin window, update order status
3. Watch customer window

**Expected**:
- ✅ Customer window updates in real-time
- ✅ No page refresh needed
- ✅ Status changes immediately

---

## Test Suite 7: Data Consistency

### Test 7.1: Token Stored Correctly
**Steps**:
1. Login
2. Open DevTools → Application → Storage → localStorage
3. Check for keys

**Expected**:
- ✅ `rh_token` exists (access token)
- ✅ `rh_refresh_token` exists (refresh token)
- ✅ `rh_user` exists (user JSON)
- ✅ Tokens are long strings (not empty)

### Test 7.2: Token Sent in Requests
**Steps**:
1. Login
2. Open DevTools → Network
3. Make API call (go to /menu or protected page)
4. Click any request
5. Check "Request Headers"

**Expected**:
- ✅ `Authorization: Bearer {token}` header present
- ✅ Token matches localStorage value

### Test 7.3: Response Format Consistency
**Steps**:
1. Open DevTools → Network
2. Make API call
3. Click request → "Response" tab
4. Check JSON structure

**Expected**:
- ✅ Response has `success: true`
- ✅ Data wrapped in `data` field
- ✅ Consistent across all endpoints

---

## Test Suite 8: UI/UX

### Test 8.1: Loading States
**Steps**:
1. On `/menu`, watch while page loads
2. Scroll to see skeleton loaders

**Expected**:
- ✅ Skeleton cards appear while loading
- ✅ Replace with real content when loaded
- ✅ No blank space

### Test 8.2: Dark Mode Toggle
**Steps**:
1. Find dark/light mode toggle in navbar
2. Toggle ON
3. Check various pages

**Expected**:
- ✅ Dark background applied
- ✅ Text readable
- ✅ Colors adjusted for dark mode
- ✅ Preference persists on reload

### Test 8.3: Responsive Design
**Steps**:
1. Open any page
2. Resize browser window (narrow to wide)
3. Check mobile, tablet, desktop views

**Expected**:
- ✅ Mobile: 1 column, touch-friendly
- ✅ Tablet: 2 columns, comfortable spacing
- ✅ Desktop: 3-4 columns, optimized
- ✅ All interactive elements accessible

### Test 8.4: Toast Notifications
**Steps**:
1. Perform actions: login, add to cart, place order

**Expected**:
- ✅ Toast appears in bottom-right
- ✅ Auto-dismisses after 3 seconds
- ✅ Clear success/error styling
- ✅ Can close manually

---

## Verification Checklist

### Backend
- [ ] Server runs without errors on `npm run server:start`
- [ ] MongoDB connects (no connection errors in logs)
- [ ] All routes respond with correct status codes
- [ ] Response format consistent: `{ success, data }`
- [ ] Errors include helpful messages
- [ ] CORS configured correctly (no CORS errors)

### Frontend
- [ ] No console errors on load
- [ ] No console errors on navigation
- [ ] All pages render correctly
- [ ] API calls work (check Network tab)
- [ ] Data displays correctly
- [ ] Responsive on mobile/tablet/desktop
- [ ] Dark mode works
- [ ] Animations smooth

### Integration
- [ ] Auth flow complete (register → login → dashboard)
- [ ] Protected routes enforce permissions
- [ ] Token refresh works on 401
- [ ] Admin features accessible only to admin role
- [ ] Customer features accessible to all authenticated
- [ ] Real-time updates work (Socket.IO)
- [ ] Error handling graceful

### Performance
- [ ] Pages load < 2 seconds
- [ ] API requests < 1 second
- [ ] No memory leaks (check DevTools)
- [ ] Smooth animations (no jank)
- [ ] Images load properly

---

## Summary

All tests passing = Phase 4 Complete ✅

Ready for Phase 5: Advanced Features & Optimization

