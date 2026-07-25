# ⚡ QUICK START - GET RUNNING IN 5 MINUTES

**Fast track to running RestaurantHub locally**

---

## 🎯 5-Minute Setup

### Step 1: Prerequisites (1 min)
```bash
# Verify you have Node.js and npm installed
node --version    # Should be v16+
npm --version     # Should be v7+

# If not installed, download from https://nodejs.org/
```

### Step 2: Install Dependencies (2 min)
```bash
# Navigate to project folder
cd restaurent-management

# Install all packages
npm install

# ⏳ Wait for installation to complete (shows "added XXX packages")
```

### Step 3: Setup Environment (1 min)
```bash
# Copy environment template
cp .env.example .env

# Edit .env file and set:
# - MONGODB_URI (see below)
# - JWT_SECRET (any random string, 32+ chars)
```

### Step 4: Start Application (1 min)
```bash
# Run frontend + backend together
npm start

# ✅ Both will start automatically
```

### Step 5: Open in Browser (0 min)
```
Frontend:  http://localhost:5173
Backend:   http://localhost:3001/api/health
```

---

## 🗄️ MONGODB - CHOOSE ONE

### Option A: Quick Local MongoDB (Recommended)
```bash
# If you don't have MongoDB installed yet, skip this
# and use Option B instead

# Update .env:
MONGODB_URI=mongodb://localhost:27017/restauranthub

# Start MongoDB:
# macOS: brew services start mongodb-community
# Windows: net start MongoDB (Admin prompt)
# Linux: sudo systemctl start mongod
```

### Option B: Use MongoDB Atlas (Free Cloud)
```
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up (free)
3. Create M0 cluster
4. Create user: restauranthub_user / password123
5. Get connection string: mongodb+srv://...
6. Update .env:
   MONGODB_URI=mongodb+srv://restauranthub_user:password123@cluster.mongodb.net/restauranthub?retryWrites=true&w=majority
```

---

## 🔑 QUICK LOGIN

### After npm start, use these to login:

**Admin Dashboard:**
```
Email: admin@restauranthub.com
Password: admin123
```

**Customer Account:**
```
Email: customer@test.com
Password: customer123
```

**Or Register New:**
- Click "Register" on login page
- Fill in details and sign up

---

## ✅ VERIFY IT'S WORKING

Check these in your browser:

1. **Frontend loads:** http://localhost:5173 ✅
2. **Can login:** Try admin credentials ✅
3. **Menu loads:** See 50+ food items ✅
4. **Backend API:** http://localhost:3001/api/health ✅
5. **No console errors:** Press F12 → Console tab ✅

---

## 🛑 STOP & RESTART

```bash
# Stop: Press Ctrl+C in terminal
# Restart: npm start
```

---

## 🚀 NEXT STEPS

| What | Where |
|------|-------|
| **Explore Features** | Click around the app! |
| **Try Admin Panel** | Login as admin@restauranthub.com |
| **Learn More** | Read `HOW_TO_RUN_LOCALLY.md` |
| **Deploy to Production** | See `PRODUCTION_DEPLOYMENT_GUIDE.md` |
| **Full Documentation** | See `PROJECT_COMPLETION_SUMMARY.md` |

---

## 🆘 Quick Fixes

### Problem: MongoDB Connection Error
```
Solution: Skip to MongoDB Atlas (Option B)
- Free, no installation needed
- Works from anywhere
```

### Problem: Port 3001 Already in Use
```
Solution: Change PORT in .env to 3002 (or another number)
```

### Problem: Modules Not Found
```
Solution: Run npm install again
npm install
```

### Problem: Frontend Can't Connect to Backend
```
Check:
1. Backend running? (see output after npm start)
2. API responds? (http://localhost:3001/api/health)
3. Check browser console (F12)
```

---

## 📞 COMMANDS CHEAT SHEET

```bash
npm start              # Run both frontend & backend (MAIN)
npm run dev           # Frontend only
npm run server:dev    # Backend only
npm run seed          # Load sample data
npm run build         # Build for production
npm install           # Install/reinstall packages
```

---

## 🎉 YOU'RE DONE!

RestaurantHub is now running! 🚀

- ✅ Frontend: http://localhost:5173
- ✅ Backend: http://localhost:3001
- ✅ Database: Connected & running
- ✅ Ready to test!

**Happy exploring!**

