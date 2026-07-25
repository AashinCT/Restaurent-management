# 🚀 HOW TO RUN RESTAURANTHUB LOCALLY

**Quick Start Guide for Development**

---

## 📋 PREREQUISITES

Before starting, ensure you have installed:

### Required Software
- **Node.js** (v16 or higher) - Download from https://nodejs.org/
- **npm** (comes with Node.js)
- **Git** (optional, for cloning)
- **MongoDB** (for local database) OR MongoDB Atlas account

### Verify Installation
```bash
# Check Node.js version (should be v16+)
node --version

# Check npm version (should be v7+)
npm --version
```

---

## 📁 PROJECT STRUCTURE

```
restaurent-management/
├── src/                          # React frontend
│   ├── pages/                    # 17 React pages
│   ├── components/               # Reusable components
│   ├── context/                  # Auth & Cart contexts
│   ├── utils/                    # API utilities
│   └── main.jsx                  # Entry point
├── server/                       # Express backend
│   ├── models/                   # 15 MongoDB models
│   ├── routes/                   # 8 API route files
│   ├── middleware/               # Authentication, error handling
│   ├── controllers/              # Business logic
│   ├── jobs/                     # Background jobs
│   ├── config/                   # Configuration
│   └── server.js                 # Express server
├── .env                          # Environment variables
├── .env.example                  # Environment template
├── package.json                  # Dependencies
└── vite.config.js               # Frontend build config
```

---

## 🔧 SETUP STEPS

### Step 1: Clone or Navigate to Project

```bash
# If cloning from GitHub
git clone <repository-url>
cd restaurent-management

# Or if already in project directory
cd /path/to/restaurent-management
```

### Step 2: Install Dependencies

```bash
# Install all npm packages
npm install

# This installs both frontend and backend dependencies
# (configured in package.json with "type": "module")
```

**Expected output:**
```
added 200+ packages in X seconds
```

### Step 3: Create Environment File

```bash
# Copy the example environment file
cp .env.example .env

# On Windows (if cp doesn't work):
# copy .env.example .env
```

### Step 4: Update Environment Variables

Open `.env` and configure:

```env
# ═══════════════════════════════════════════════════════════
# ✅ REQUIRED - Must configure these:

# MongoDB Connection (choose ONE option below)
# Option A: Local MongoDB
MONGODB_URI=mongodb://localhost:27017/restauranthub

# Option B: MongoDB Atlas (cloud)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/restauranthub?retryWrites=true&w=majority

# JWT Secret (generate a random string, e.g., 32+ characters)
JWT_SECRET=your-secret-key-here-make-it-random-32-characters-long

# Port for backend server
PORT=3001

# ═══════════════════════════════════════════════════════════
# ✅ RECOMMENDED - Keep these as default:

NODE_ENV=development
API_URL=http://localhost:3001
CORS_ORIGIN=http://localhost:5173
```

---

## 🗄️ DATABASE SETUP

### Option A: Local MongoDB (Recommended for Development)

#### Install MongoDB Community Edition
```bash
# Windows - Download from https://www.mongodb.com/try/download/community
# macOS - Using Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Linux - Follow official docs
```

#### Start MongoDB Service
```bash
# Windows (in PowerShell as Admin)
Start-Service -Name MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

#### Verify MongoDB is Running
```bash
# Test connection
mongo
# If connected, you'll see MongoDB shell prompt
# Exit with: exit
```

### Option B: MongoDB Atlas (Cloud - Recommended for Production)

1. **Create Account**
   - Visit https://www.mongodb.com/cloud/atlas
   - Sign up (free tier available)

2. **Create Cluster**
   - Create M0 free cluster
   - Wait 5-10 minutes for deployment

3. **Create Database User**
   - Go to Database Access
   - Add new database user
   - Username: `restauranthub_user`
   - Password: `YourSecurePassword123!`

4. **Get Connection String**
   - Go to Cluster → Connect → Drivers
   - Copy connection string
   - Replace `PASSWORD` with actual password
   - Example:
     ```
     mongodb+srv://restauranthub_user:PASSWORD@cluster.mongodb.net/restauranthub?retryWrites=true&w=majority
     ```

5. **Update .env**
   ```env
   MONGODB_URI=mongodb+srv://restauranthub_user:PASSWORD@cluster.mongodb.net/restauranthub?retryWrites=true&w=majority
   ```

---

## ▶️ RUN THE APPLICATION

### Option 1: Run Both Frontend & Backend Together (Easiest)

```bash
# From project root directory
npm start

# This runs:
# - Frontend: http://localhost:5173 (Vite dev server)
# - Backend: http://localhost:3001 (Express server)

# Both start in development mode with hot reload
```

**Expected output:**
```
> concurrently "npm run dev" "npm run server:dev"

[0] > vite
[0] 
[0]   VITE v5.2.11  ready in XXX ms
[0]
[0]   ➜  Local:   http://localhost:5173/
[0]   ➜  press h to show help

[1] > nodemon server/server.js
[1] 🚀 RestaurantHub API Server - PRODUCTION READY
[1] 📍 Server URL    : http://localhost:3001
[1] 🌍 Environment   : DEVELOPMENT
[1] 💾 Database      : restauranthub
[1] ✅ Server is ready to accept requests!
```

### Option 2: Run Frontend Only (Terminal 1)

```bash
# Terminal 1 - Frontend
npm run dev

# Frontend runs on: http://localhost:5173
# Frontend will try to connect to backend at: http://localhost:3001/api
```

### Option 3: Run Backend Only (Terminal 2)

```bash
# Terminal 2 - Backend
npm run server:dev

# Backend runs on: http://localhost:3001
# Backend serves API: http://localhost:3001/api
```

### Option 4: Run in Production Mode (Simulation)

```bash
# Build frontend
npm run build

# Start backend in production
npm run server:start

# Frontend: Open dist/index.html locally
```

---

## 🌐 ACCESS THE APPLICATION

### Development Mode

After running `npm start`, open your browser:

**Frontend:**
- **URL:** http://localhost:5173
- **Test Login (Admin):**
  - Email: `admin@restauranthub.com`
  - Password: `admin123`
- **Test Login (Customer):**
  - Email: `customer@test.com`
  - Password: `customer123`

**Backend API:**
- **Health Check:** http://localhost:3001/api/health
- **Expected Response:**
  ```json
  {
    "status": "ok",
    "message": "RestaurantHub API is running",
    "environment": "development"
  }
  ```

---

## 🧪 SEED SAMPLE DATA (Optional)

```bash
# Load sample data into database
npm run seed

# This will:
# - Create 50+ sample foods
# - Create admin user
# - Create test customers
# - Create sample orders
# - Create sample reservations
```

---

## 🛑 STOP THE APPLICATION

```bash
# Press Ctrl+C in the terminal running the application
# (Hold Ctrl and press C)

# This gracefully shuts down:
# - Frontend dev server
# - Backend Express server
# - Database connections
```

---

## 🔥 HOT RELOAD (Development)

### Frontend Changes
- Edit any file in `src/`
- Browser automatically reloads (Vite hot reload)
- No need to restart anything

### Backend Changes
- Edit any file in `server/`
- Server automatically restarts (nodemon)
- Frontend will show "API disconnected" briefly
- Refresh browser if needed

---

## 📱 FEATURES TO TEST

### Customer Features
1. **Register** - Create new account
2. **Login** - Sign in with credentials
3. **Browse Menu** - View 50+ food items
4. **Search** - Search for specific foods
5. **Filter** - Filter by category, veg/non-veg
6. **Sort** - Sort by price, rating, newest
7. **Food Details** - Click food to see details
8. **Add to Cart** - Add items to shopping cart
9. **View Cart** - Review items before checkout
10. **Checkout** - Create order
11. **Order Tracking** - Real-time order status (Socket.IO)
12. **Order History** - View past orders
13. **Reservations** - Book table
14. **Reviews** - Leave reviews
15. **Gallery** - View restaurant images
16. **Wishlist** - Save favorite items
17. **Dark Mode** - Toggle dark/light theme

### Admin Features
1. **Login** - Admin account
2. **Dashboard** - View KPIs
3. **Menu CRUD** - Add/edit/delete foods
4. **Orders Management** - Manage orders
5. **Reservations** - Manage bookings
6. **Reviews** - Moderate reviews
7. **Customers** - Manage users
8. **Reports** - View analytics

---

## 🐛 TROUBLESHOOTING

### Issue: MongoDB Connection Failed
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:**
1. Ensure MongoDB is installed and running
2. For local: `brew services start mongodb-community` (macOS)
3. For Atlas: Check connection string in .env
4. Verify IP whitelist in MongoDB Atlas (use 0.0.0.0/0 for dev)

### Issue: Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3001
```
**Solution:**
```bash
# Kill process using port 3001
# Windows (PowerShell as Admin)
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :3001
kill -9 <PID>
```

### Issue: Module Not Found
```
Error: Cannot find module 'express'
```
**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Issue: Frontend Can't Connect to Backend
```
Error: Failed to fetch from http://localhost:3001/api
```
**Solution:**
1. Verify backend is running: http://localhost:3001/api/health
2. Check CORS_ORIGIN in .env matches frontend URL
3. Check .env API_URL is correct

### Issue: Hot Reload Not Working
**Solution:**
```bash
# Stop and restart
npm start
```

---

## 📊 USEFUL COMMANDS

### Development Commands
```bash
# Run everything (frontend + backend)
npm start

# Run only frontend (Vite)
npm run dev

# Run only backend (with nodemon)
npm run server:dev

# Run backend in production mode
npm run server:start

# Seed sample data
npm run seed

# Build frontend for production
npm run build

# Preview production build
npm run preview
```

### Database Commands
```bash
# Connect to local MongoDB
mongo

# Connect to MongoDB Atlas
mongo "mongodb+srv://username:password@cluster.mongodb.net/restauranthub"

# View all databases
show dbs

# Use specific database
use restauranthub

# View all collections
show collections

# View documents in collection
db.foods.find()
```

---

## 🔑 TEST CREDENTIALS

### Pre-created Accounts (After `npm run seed`)

**Admin Account:**
```
Email: admin@restauranthub.com
Password: admin123
```

**Customer Account:**
```
Email: customer@test.com
Password: customer123
```

**Or Register New Account:**
1. Click "Register" on login page
2. Fill in details
3. Create account
4. Login

---

## 📝 PROJECT SCRIPTS EXPLAINED

From `package.json`:

```json
{
  "scripts": {
    "dev": "vite",                          // Run frontend only
    "build": "vite build",                  // Build for production
    "preview": "vite preview",              // Preview production build
    "server:dev": "nodemon server/server.js",  // Backend with auto-reload
    "server:start": "node server/server.js",   // Backend production
    "seed": "node server/seed.js",          // Load sample data
    "start": "concurrently \"npm run dev\" \"npm run server:dev\""  // Both
  }
}
```

---

## 🎯 QUICK START (TL;DR)

```bash
# 1. Install dependencies
npm install

# 2. Setup environment
cp .env.example .env
# Edit .env with your MongoDB URI and JWT_SECRET

# 3. Start application
npm start

# 4. Open browser
# Frontend: http://localhost:5173
# Backend: http://localhost:3001/api/health

# 5. Optional: Seed data
npm run seed

# 6. Login with test credentials
# Email: admin@restauranthub.com
# Password: admin123
```

---

## ✅ VERIFICATION CHECKLIST

After running, verify everything works:

- [ ] Frontend loads at http://localhost:5173
- [ ] No console errors (F12 → Console tab)
- [ ] Backend API responds at http://localhost:3001/api/health
- [ ] Can register new account
- [ ] Can login with credentials
- [ ] Menu page loads with foods
- [ ] Can add items to cart
- [ ] Admin dashboard accessible
- [ ] Dark mode toggle works
- [ ] Real-time order updates work (Socket.IO)

---

## 📚 ADDITIONAL RESOURCES

### Documentation
- `PRODUCTION_DEPLOYMENT_GUIDE.md` - Deploy to production
- `PROJECT_COMPLETION_SUMMARY.md` - Project overview
- `FINAL_PROJECT_TESTING_REPORT.md` - Test results

### Technology Docs
- React: https://react.dev
- Express: https://expressjs.com
- MongoDB: https://docs.mongodb.com
- Mongoose: https://mongoosejs.com
- Vite: https://vitejs.dev

### Tools
- MongoDB Atlas: https://www.mongodb.com/cloud/atlas
- VS Code: https://code.visualstudio.com (recommended editor)
- Postman: https://www.postman.com (test API endpoints)

---

## 🆘 NEED HELP?

### Check These First
1. **Dependencies not installed?** → Run `npm install`
2. **Database not connecting?** → Check MongoDB is running
3. **Port in use?** → Change PORT in .env
4. **Environment variables wrong?** → Check .env file
5. **Frontend/Backend not talking?** → Check CORS_ORIGIN

### If Still Stuck
1. Check error messages in terminal
2. Review `FINAL_PROJECT_TESTING_REPORT.md` for common issues
3. Verify all prerequisites are installed
4. Try stopping and restarting with `npm start`

---

## 🎉 YOU'RE READY!

You now have everything you need to run RestaurantHub locally.

**Next Steps:**
1. Complete Setup Steps above
2. Run `npm start`
3. Open http://localhost:5173
4. Test features
5. Check `PRODUCTION_DEPLOYMENT_GUIDE.md` when ready to deploy

**Happy coding! 🚀**

