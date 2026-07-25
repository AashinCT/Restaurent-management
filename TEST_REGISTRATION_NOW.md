# Test Registration & Login - After Mongoose Fix

The "next is not a function" error has been FIXED. Follow these steps to verify the entire flow works.

---

## STEP 1: Restart the Backend

Stop the current process (Ctrl+C in PowerShell), then:

```powershell
npm start
```

You should see:
```
✅ MongoDB connected → ac-w2hcpee-shard-00-02.vggcs0b.mongodb.net
✅ Server is ready to accept requests!
```

**If you see "next is not a function", the fix didn't work. Report this immediately.**

---

## STEP 2: Clear Browser Cache

Open browser DevTools (F12) → Application → Clear storage → Clear all

This ensures no stale cache interferes.

---

## STEP 3: Test Registration

**Open**: http://localhost:5173

You should see the **Register** page.

Fill in:
- **Full Name**: Aashin
- **Email Address**: aashin@test.com
- **Mobile Number**: 7339566849
- **Password**: password123
- **Confirm Password**: password123
- ✅ Check **"I agree to the Terms of Service and Privacy Policy"**

Click **"Create Account"**

### Expected Result ✅
- No error message
- Redirected to dashboard
- You're logged in as "Aashin"

### If You See Error ❌
- **"Validation failed"**: Check the error details (name, email, password, or phone format)
- **"Email already registered"**: Use a different email
- **"Request failed with status code 500"**: Backend error - check terminal
- **Network error**: API not running on port 3000 - check `npm start`

---

## STEP 4: Check Backend Console

While registering, watch the backend terminal (where `npm start` runs).

### Expected ✅
```
❌ Error: {   // <- This is from the password pre-save hook test
   message: 'Validation failed',
   ...
}
```

Wait a few seconds more. You should see a successful user creation without "next is not a function".

### Not Expected ❌
```
❌ Error: {
   message: 'next is not a function',
   ...
}
```

If you see this, the fix didn't work.

---

## STEP 5: Test Login with New Account

After registration, you should be logged in already.

If not, go to **Login** page and enter:
- **Email**: aashin@test.com
- **Password**: password123

Click **"Sign in"**

### Expected Result ✅
- You're logged in
- Dashboard loads
- Menu shows your name "Aashin"

---

## STEP 6: Test Admin Login

Go to **Logout** first (menu → logout)

Then go to **Login** page and enter:
- **Email**: admin@restauranthub.com
- **Password**: admin123

Click **"Sign in"**

### Expected Result ✅
- Admin dashboard loads
- You see admin-specific pages (Users, Orders, etc.)

---

## STEP 7: Check Users in Admin Dashboard

As Admin:
1. Click on **Menu** → **Admin Dashboard** (or navigate to admin section)
2. Go to **Users** or **Users Management**
3. Look for your newly registered user **"Aashin"** with email **aashin@test.com**

### Expected Result ✅
- Aashin appears in the users list
- No mock data
- Real user from MongoDB

### If Not Visible ❌
- Refresh the page (Ctrl+R)
- Check backend console for API errors
- Verify MongoDB connection is working

---

## STEP 8: Browser Console Check

Press **F12** to open DevTools → **Console** tab

### Expected ✅
- No red errors
- No "next is not a function"
- Clean console

### If You See Errors ❌
- Screenshot the errors
- Check what API calls are failing
- Report to developer

---

## STEP 9: Database Verification (Optional)

Go to MongoDB Atlas:
1. https://cloud.mongodb.com
2. Login
3. Go to your cluster → Collections
4. Find **users** collection
5. Look for your new user "Aashin"

### Expected ✅
- User document exists
- Password field: starts with `$2a$` or `$2b$` (bcrypt hashed)
- Email: aashin@test.com
- Phone: 7339566849 (without dashes)
- isEmailVerified: true (because we're in development)

### If Wrong ❌
- Password is plain text (not hashed)
- User doesn't exist in MongoDB
- Wrong data stored

---

## FINAL REPORT

After completing all steps, report:

1. ✅ Registration worked: YES / NO
2. ✅ New user login worked: YES / NO
3. ✅ Admin login worked: YES / NO
4. ✅ New user appears in admin dashboard: YES / NO
5. ✅ No "next is not a function" errors: YES / NO
6. ✅ No console errors: YES / NO
7. Any other issues: [DESCRIBE]

---

## If Something Fails

1. **Check backend terminal** for error messages
2. **Check browser console** (F12) for errors
3. **Screenshot the error**
4. **Share:**
   - Backend error message
   - Browser error message
   - What you were trying to do

---

## Need Help?

- Refresh page: Ctrl+R
- Hard refresh: Ctrl+Shift+R
- Restart backend: Stop `npm start` with Ctrl+C, then run `npm start` again
- Clear cache: F12 → Application → Clear storage → Clear all
