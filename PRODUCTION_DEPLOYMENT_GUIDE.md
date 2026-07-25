# 🚀 PRODUCTION DEPLOYMENT GUIDE

**Project:** RestaurantHub v2.0.0  
**Last Updated:** July 25, 2026  
**Status:** ✅ Ready for Production

---

## 📋 QUICK REFERENCE

### Three-Service Architecture
```
┌─────────────────────────────────────────────────────────┐
│ Frontend (React)                                         │
│ Deployment: Vercel                                       │
│ URL: https://restauranthub.vercel.app                   │
└──────────────────┬──────────────────────────────────────┘
                   │ API Calls
                   ▼
┌─────────────────────────────────────────────────────────┐
│ Backend (Node.js/Express)                               │
│ Deployment: Render                                       │
│ URL: https://api.restauranthub.com                      │
└──────────────────┬──────────────────────────────────────┘
                   │ Database Queries
                   ▼
┌─────────────────────────────────────────────────────────┐
│ Database (MongoDB)                                       │
│ Deployment: MongoDB Atlas                               │
│ Connection: mongodb+srv://...                           │
└─────────────────────────────────────────────────────────┘
```

---

## 🔑 REQUIRED CREDENTIALS

### 1. MongoDB Atlas
- **Account:** https://www.mongodb.com/cloud/atlas
- **Cluster:** M0 Free Tier (sufficient for MVP)
- **Credentials Needed:**
  - Connection string: `mongodb+srv://user:pass@cluster.mongodb.net/dbname`
  - Database user: Create with strong password

### 2. Render
- **Account:** https://render.com
- **Service Type:** Web Service (Node.js)
- **GitHub:** Connected to your repository

### 3. Vercel
- **Account:** https://vercel.com
- **GitHub:** Connected to your repository

### 4. Cloudinary (Optional, for Image CDN)
- **Account:** https://cloudinary.com
- **Free Tier:** 25GB storage, unlimited transformations
- **Credentials Needed:**
  - Cloud Name
  - API Key
  - API Secret

### 5. Razorpay (Optional, for Payments)
- **Account:** https://razorpay.com
- **Test Mode First:** Start in test mode before going live
- **Credentials Needed:**
  - Key ID
  - Key Secret

---

## 📐 DEPLOYMENT STEPS

### STEP 1: Prepare MongoDB Atlas

**1.1 Create Account & Cluster**
```
1. Visit https://www.mongodb.com/cloud/atlas
2. Sign up (free tier available)
3. Create organization and project
4. Create M0 cluster (shared cluster, free)
5. Wait 5-10 minutes for cluster to be ready
```

**1.2 Create Database User**
```
1. Go to Database Access
2. Click "Add New Database User"
3. Username: restauranthub_user
4. Password: Generate strong password (32+ chars)
5. Database User Privileges: Read and write to any database
6. Add User
```

**1.3 Whitelist IP Address**
```
1. Go to Network Access
2. Click "Add IP Address"
3. Enter: 0.0.0.0/0 (allows all IPs for MVP)
4. Production: Whitelist only Render's IP
```

**1.4 Get Connection String**
```
1. Go to Cluster → Connect
2. Choose "Drivers"
3. Copy connection string:
   mongodb+srv://restauranthub_user:PASSWORD@cluster.mongodb.net/restauranthub?retryWrites=true&w=majority
4. Replace PASSWORD with your database user password
5. Keep this safe (never commit to GitHub)
```

---

### STEP 2: Deploy Backend to Render

**2.1 Prepare Code**
```bash
# Ensure all code is committed
git add .
git commit -m "Ready for production deployment"
git push origin main
```

**2.2 Create Render Web Service**
```
1. Visit https://render.com
2. Login with GitHub account
3. New → Web Service
4. Select your repository
5. Name: restauranthub-backend
6. Environment: Node
7. Build Command: npm install
8. Start Command: npm run server:start
9. Instance Type: Free (sufficient for MVP)
```

**2.3 Add Environment Variables**
```
In Render Dashboard:
Environment Variables:
  MONGODB_URI = mongodb+srv://restauranthub_user:PASSWORD@cluster.mongodb.net/restauranthub?retryWrites=true&w=majority
  JWT_SECRET = <generate 64-char random string>
  NODE_ENV = production
  CORS_ORIGIN = https://restauranthub.vercel.app
  PORT = 3001
  DB_NAME = restauranthub
  JWT_EXPIRES_IN = 7d
  REFRESH_TOKEN_EXPIRES_IN = 30d
```

**How to generate JWT_SECRET:**
```bash
# On your computer, run:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
# Copy the output
```

**2.4 Deploy**
```
1. Click "Create Web Service"
2. Wait for build to complete (~2-3 minutes)
3. Once live, you'll get a URL like:
   https://restauranthub-backend.onrender.com
4. Keep this URL for frontend configuration
```

**2.5 Verify Backend**
```
Visit: https://restauranthub-backend.onrender.com/api/health
Expected Response:
{
  "status": "ok",
  "message": "RestaurantHub API is running",
  "timestamp": "2026-07-25T...",
  "uptime": 123.45,
  "environment": "production"
}
```

---

### STEP 3: Deploy Frontend to Vercel

**3.1 Configure Environment**
```
Update src/utils/api.js (for production):
const API_BASE = 'https://restauranthub-backend.onrender.com/api'
```

**3.2 Create Vercel Project**
```
1. Visit https://vercel.com
2. Login with GitHub account
3. Import Project
4. Select your repository
5. Project Name: restauranthub
6. Framework Preset: Vite
```

**3.3 Add Environment Variables**
```
In Vercel Dashboard:
Environment Variables:
  VITE_API_URL = https://restauranthub-backend.onrender.com/api

Note: This tells the frontend where to find the backend API
```

**3.4 Deploy**
```
1. Click "Deploy"
2. Wait for build to complete (~3-5 minutes)
3. Once live, you'll get URL:
   https://restauranthub.vercel.app
4. This is your public-facing application
```

**3.5 Verify Frontend**
```
1. Visit: https://restauranthub.vercel.app
2. Should load without errors
3. Try registering with test account
4. Check browser console (F12) for errors
```

---

### STEP 4: Configure Cloudinary (Optional)

**4.1 Create Account**
```
1. Visit https://cloudinary.com
2. Sign up (free tier: 25GB)
3. Get Cloud Name from dashboard
```

**4.2 Add to Backend Environment**
```
In Render Dashboard, add:
  CLOUDINARY_CLOUD_NAME = your-cloud-name
  CLOUDINARY_API_KEY = your-api-key
  CLOUDINARY_API_SECRET = your-api-secret
```

**4.3 Add to Food Routes** (see updated code)

---

### STEP 5: Configure Razorpay (Optional)

**5.1 Create Account**
```
1. Visit https://razorpay.com
2. Sign up (accept payments worldwide)
3. Start in Test mode
```

**5.2 Get Keys**
```
1. Go to Account Settings → API Keys
2. Copy Test Key ID
3. Copy Test Key Secret
```

**5.3 Add to Environment**
```
In Render Dashboard, add:
  RAZORPAY_KEY_ID = your-test-key-id
  RAZORPAY_KEY_SECRET = your-test-key-secret
  ENABLE_PAYMENTS = true
```

**5.4 Implement Payment Checkout** (TODO: See optional features)

---

## ✅ POST-DEPLOYMENT VERIFICATION

### Checklist (Do This!)

- [ ] **Frontend loads:** Visit https://restauranthub.vercel.app
- [ ] **No console errors:** Press F12, check Console tab
- [ ] **Backend API responds:** GET /api/health returns 200
- [ ] **Login works:** Register new account with valid email/phone
- [ ] **Database connected:** Check MongoDB Atlas Activity
- [ ] **Real-time works:** Create order, see updates instantly
- [ ] **Admin panel:** Login as admin, view dashboard
- [ ] **Mobile responsive:** Test on phone/tablet
- [ ] **Dark mode:** Toggle dark mode, persists on reload
- [ ] **Error handling:** Try invalid login, see proper error message

### Common Issues & Fixes

**Issue:** Frontend won't load
```
Fix 1: Check Vercel build logs
Fix 2: Verify VITE_API_URL environment variable
Fix 3: Check browser console for errors
```

**Issue:** API calls failing (CORS error)
```
Fix 1: Verify CORS_ORIGIN in Render environment matches frontend URL
Fix 2: Check that backend is running (visit /api/health)
Fix 3: Ensure JWT_SECRET is set
```

**Issue:** Database connection failed
```
Fix 1: Verify MONGODB_URI connection string is correct
Fix 2: Check IP whitelist in MongoDB Atlas (should include 0.0.0.0/0)
Fix 3: Verify database user password doesn't have special chars needing escaping
```

**Issue:** Login not working
```
Fix 1: Check browser localStorage (F12 → Application → Local Storage)
Fix 2: Verify JWT_SECRET is same in development and production
Fix 3: Check server logs in Render dashboard
```

---

## 📊 MONITORING & MAINTENANCE

### Daily Checks
```
1. Vercel Dashboard: Check for deployment errors
2. Render Dashboard: Check for crashes/restarts
3. MongoDB Atlas: Check for connection issues
4. Uptime: Use service like Pingdom (free)
```

### Weekly Checks
```
1. Error Logs: Any new errors?
2. Performance: API response times increasing?
3. Database: Storage usage okay?
4. User Issues: Any complaints?
```

### Monthly Tasks
```
1. Security Audit: Review access logs
2. Backup Verification: Ensure MongoDB is backing up
3. Dependency Updates: npm audit, update safe packages
4. Cost Review: Check Render usage (free tier sufficient?)
```

---

## 🔐 PRODUCTION SECURITY

### Before Going Live
- [ ] JWT_SECRET is 64+ characters, random
- [ ] MONGODB_URI password is strong (32+ chars)
- [ ] CORS_ORIGIN restricted to your frontend domain
- [ ] All environment variables set in Render (not in code)
- [ ] No secrets in GitHub repository (.env added to .gitignore)

### After Going Live
- [ ] Enable MongoDB Atlas backup
- [ ] Set up error logging (Sentry recommended)
- [ ] Monitor API rate limiting
- [ ] Watch for suspicious login attempts
- [ ] Keep dependencies updated
- [ ] Review server logs weekly

---

## 💰 COST ANALYSIS

| Service | Tier | Cost | Notes |
|---------|------|------|-------|
| MongoDB Atlas | M0 | $0/month | 512MB storage, sufficient for MVP |
| Render | Free | $0/month | Hibernates after 15 min inactivity |
| Vercel | Free | $0/month | Unlimited serverless functions |
| Cloudinary | Free | $0/month | 25GB storage, sufficient |
| Razorpay | Free | 0% commission | Pays for transaction infrastructure |
| **Total** | | **$0/month** | Free tier sufficient for MVP |

**When to Upgrade:**
- MongoDB: When storage > 512MB or need backups
- Render: When getting >10K requests/day (scales to $7-12/month)
- Vercel: Essentially unlimited free tier

---

## 🎯 NEXT STEPS

### Immediate (Today)
1. Create MongoDB Atlas account
2. Deploy backend to Render
3. Deploy frontend to Vercel
4. Test all functionality

### Short Term (This Week)
1. Set up monitoring alerts
2. Enable database backups
3. Test production payment gateway
4. Gather initial user feedback

### Medium Term (This Month)
1. Implement advanced features (Phase 9)
2. Optimize performance (Phase 8)
3. Add security hardening (Phase 7)
4. Set up analytics

### Long Term (Q2+)
1. Scale to paid Render tier if needed
2. Implement caching layer (Redis)
3. Add CDN for static assets
4. Expand to multiple regions

---

## 📞 SUPPORT

### For Technical Issues
- Check Render logs: https://dashboard.render.com/
- Check Vercel logs: https://vercel.com/dashboard/
- Check MongoDB status: https://cloud.mongodb.com/
- Review application error messages

### For Deployment Help
- Render docs: https://render.com/docs
- Vercel docs: https://vercel.com/docs
- MongoDB docs: https://docs.mongodb.com/

### Emergency
- If site is down:
  1. Check Render status
  2. Check Vercel status
  3. Check MongoDB status
  4. Review error logs
  5. Rollback last deployment if needed

