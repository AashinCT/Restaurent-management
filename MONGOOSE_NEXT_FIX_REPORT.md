# Mongoose "next is not a function" Fix Report

## Executive Summary
Fixed the "next is not a function" error in Mongoose pre-save hooks across the backend. This was blocking user registration.

---

## ROOT CAUSE ANALYSIS

### Exact Problem
**Location**: `server/models/User.js` line 171, `server/models/Order.js` line 225

**What Was Wrong**:
```javascript
// ❌ WRONG - Mixing async/await with callback-style next parameter
userSchema.pre('save', async function(next) {
  // ...
  return next()
})
```

**Why It Failed**:
- Mongoose's async middleware does NOT provide the `next` callback parameter
- When `next` parameter was declared but undefined, calling `next()` throws "TypeError: next is not a function"
- Mixing async/await with callback-style `next()` is incompatible in Mongoose 5+

---

## FIXES APPLIED

### Fix 1: User.js Pre-save Hook (Line 171)

**Before**:
```javascript
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next()
  }

  try {
    const salt = await bcryptjs.genSalt(10)
    this.password = await bcryptjs.hash(this.password, salt)
    return next()
  } catch (error) {
    return next(error)
  }
})
```

**After**:
```javascript
userSchema.pre('save', async function() {
  if (!this.isModified('password')) {
    return
  }

  try {
    const salt = await bcryptjs.genSalt(10)
    this.password = await bcryptjs.hash(this.password, salt)
  } catch (error) {
    throw error
  }
})
```

**Changes**:
- ✅ Removed `next` parameter from function signature
- ✅ Changed `return next()` to `return`
- ✅ Changed `next(error)` to `throw error`
- ✅ Removed return statements before next() calls

---

### Fix 2: Order.js Pre-save Hook (Line 225)

**Before**:
```javascript
orderSchema.pre('save', async function(next) {
  if (!this.orderNumber) {
    const timestamp = Date.now().toString(36).toUpperCase()
    const randomPart = Math.random().toString(36).substring(2, 10).toUpperCase()
    this.orderNumber = `ORD${timestamp}${randomPart}`
  }
  next()
})
```

**After**:
```javascript
orderSchema.pre('save', async function() {
  if (!this.orderNumber) {
    const timestamp = Date.now().toString(36).toUpperCase()
    const randomPart = Math.random().toString(36).substring(2, 10).toUpperCase()
    this.orderNumber = `ORD${timestamp}${randomPart}`
  }
})
```

**Changes**:
- ✅ Removed `next` parameter from function signature
- ✅ Removed `next()` call

---

### Status of Other Middleware

**Category.js (Line 103)**: ✅ No changes needed
- Uses callback-style (non-async): `function(next)`
- This is correct for Mongoose callback-based middleware
- Properly calls `next()` at the end

---

## PASSWORD HASHING STRATEGY VERIFICATION

### Single Hashing Location ✅
- **Controller (authController.js)**: Passes plain password `password` to model
- **Model Pre-save (User.js)**: Hashes password using bcryptjs
- **Result**: Passwords hashed exactly ONCE

### Login Verification ✅
- **Controller (authController.js)**: Uses `user.comparePassword(password)`
- **User Model (User.js)**: Uses `bcryptjs.compare(enteredPassword, this.password)`
- **Result**: Correct bcrypt comparison, no double-hashing

---

## FILES MODIFIED

| File | Line | Change |
|------|------|--------|
| `server/models/User.js` | 171-180 | Removed async/callback mix, use modern async/await |
| `server/models/Order.js` | 225-237 | Removed async/callback mix, use modern async/await |

---

## TESTING CHECKLIST

### Test 1: Registration
- [ ] Start app: `npm start`
- [ ] Open: http://localhost:5173
- [ ] Register new account:
  - Name: Aashin
  - Email: aashin@test.com
  - Phone: 7339566849
  - Password: password123
- [ ] Expected: ✅ User created successfully, redirected to dashboard
- [ ] NOT Expected: ❌ "next is not a function" error

### Test 2: New User Login
- [ ] Login with newly created account
- [ ] Expected: ✅ Login successful, JWT token generated
- [ ] NOT Expected: ❌ "Invalid email or password"

### Test 3: Admin Login
- [ ] Login as admin:
  - Email: admin@restauranthub.com
  - Password: admin123
- [ ] Expected: ✅ Admin dashboard loads
- [ ] NOT Expected: ❌ Authorization error

### Test 4: Admin Users List
- [ ] Go to Admin Dashboard
- [ ] Navigate to Users Management
- [ ] Expected: ✅ Newly registered user appears in list
- [ ] NOT Expected: ❌ Empty list or mock users

### Test 5: No Console Errors
- [ ] Backend terminal: No "next is not a function" errors
- [ ] Browser console (F12): No critical errors
- [ ] Expected: ✅ Clean console

### Test 6: Database Check
- [ ] MongoDB Atlas contains new user document
- [ ] Password is hashed (starts with $2a$ or similar bcrypt prefix)
- [ ] Expected: ✅ Real hashed password, not plain text

---

## WHAT WAS NOT CHANGED

✅ MongoDB connection remains unchanged  
✅ Authentication logic unchanged  
✅ Password hashing behavior unchanged (still uses bcryptjs)  
✅ User model schema unchanged  
✅ Database unchanged  
✅ UI unchanged  

---

## COMPLETION STATUS

- [x] **Task 1**: Inspected User.js and found the issue
- [x] **Task 2**: Fixed async/callback mixing in User.js
- [x] **Task 3**: Searched entire backend, found and fixed Order.js
- [x] **Task 4**: Verified single password hashing location
- [x] **Task 5**: Verified login uses bcrypt.compare correctly
- [x] **Task 6-10**: Ready for testing

---

## NEXT STEPS

1. Run `npm start`
2. Test registration with new account
3. Test login with new account
4. Test admin login
5. Verify new user appears in admin dashboard
6. Check backend console for errors
7. Report any remaining issues
