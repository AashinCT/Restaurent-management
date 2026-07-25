# Test Login - After Fix

The login error "Illegal arguments: string, undefined" has been FIXED.

---

## Quick Test

### 1. Restart Backend
```powershell
npm start
```

Wait for:
```
✅ Server is ready to accept requests!
```

### 2. Clear Browser Cache
- Press F12
- Application tab → Storage → Clear all
- Close DevTools

### 3. Go to http://localhost:5173

### 4. Register New Account
- Click "Register"
- Fill in:
  - **Name**: Aashin
  - **Email**: aashin@test.com
  - **Phone**: 7339566849
  - **Password**: password123
  - **Confirm**: password123
- ✅ Check terms agreement
- Click "Create Account"

**Expected**: You're logged in, see dashboard

### 5. Test Logout
- Click menu → Logout
- Expected: Redirected to login page

### 6. Test Login
- Click "Sign in"
- Email: aashin@test.com
- Password: password123
- Click "Sign in"

**Expected**: ✅ You're logged in, NO "Illegal arguments" error

### 7. Test Wrong Password
- Click menu → Logout
- Click "Sign in"
- Email: aashin@test.com
- Password: wrongpassword
- Click "Sign in"

**Expected**: ✅ Error message "Invalid email or password", NO "Illegal arguments" error

### 8. Test Admin Login
- Click menu → Logout
- Click "Sign in"
- Email: admin@restauranthub.com
- Password: admin123
- Click "Sign in"

**Expected**: ✅ Admin dashboard loads

### 9. Check Backend Console
While testing, watch the terminal where you ran `npm start`.

**Expected**: 
- No "Illegal arguments" errors
- No "next is not a function" errors
- Login routes responding normally

### 10. Check Browser Console
- Press F12
- Console tab

**Expected**: 
- No red errors
- No "Illegal arguments"
- Clean console

---

## If It Works ✅

All 8 tests should pass:
1. ✅ Registration
2. ✅ Logout after registration
3. ✅ Login with correct credentials
4. ✅ Logout after login
5. ✅ Login after logout
6. ✅ Wrong password error
7. ✅ Admin login
8. ✅ Clean console, no errors

---

## If Something Fails ❌

Report:
1. Which test failed?
2. Error message (backend console)
3. Error message (browser console F12)
4. Screenshot of error

---

## What Was Fixed

**File**: `server/controllers/authController.js`  
**Line**: 127

**Before**:
```javascript
const user = await User.findOne({ email: email.toLowerCase() })
```

**After**:
```javascript
const user = await User.findOne({ email: email.toLowerCase() }).select("+password")
```

**Why**: 
- User model has `select: false` on password field
- Without `.select("+password")`, password is undefined
- bcryptjs.compare(password, undefined) causes error
- Adding `.select("+password")` includes the password field

---

## Next Steps

After confirming login works:
1. Test customer features (menu, cart, orders)
2. Test admin features (user management, analytics)
3. Test full workflows

---

**Status**: Ready to test. Run `npm start` now.
