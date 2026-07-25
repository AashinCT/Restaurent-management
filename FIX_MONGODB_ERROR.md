# 🔧 FIX: MongoDB Connection Error

**Error:** `querySrv ENOTFOUND _mongodb._tcp.cluster0.xxxxx.mongodb.net`

---

## ✅ QUICK FIX (2 minutes)

### Your `.env` has been FIXED!

The MongoDB URI has been updated to use **local MongoDB** (simpler for development).

**Change in `.env`:**
```env
# ✅ NEW (Fixed)
MONGODB_URI=mongodb://localhost:27017/restauranthub

# ❌ OLD (Was causing error)
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/...
```

---

## 🚀 NOW DO THIS

### Option 1: Use Local MongoDB (RECOMMENDED for Development)

**Step 1: Install MongoDB Community**

**Windows:**
- Download from: https://www.mongodb.com/try/download/community
- Run installer
- Select "Install MongoDB as a Service"
- Click Install

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community
```

**Linux (Ubuntu):**
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
```

**Step 2: Verify MongoDB is Running**

```bash
# Connect to MongoDB
mongo

# If connected, you'll see MongoDB shell prompt
# Type: exit (to quit)
```

**Step 3: Restart Application**

```bash
# Stop current application (Ctrl+C)
# Then restart:
npm start
```

✅ **Done!** Backend should now connect to MongoDB

---

### Option 2: Use MongoDB Atlas (Cloud - Free Tier)

**If you don't want to install local MongoDB:**

**Step 1: Create MongoDB Atlas Account**
```
1. Visit: https://www.mongodb.com/cloud/atlas
2. Click "Sign Up" (free tier available)
3. Create organization and project
```

**Step 2: Create Cluster**
```
1. Click "Create Deployment"
2. Select "M0 Free Tier"
3. Choose cloud provider & region
4. Click "Create"
5. Wait 5-10 minutes for deployment
```

**Step 3: Create Database User**
```
1. Go to "Database Access"
2. Click "Add New Database User"
3. Username: restauranthub_user
4. Password: generate strong password (copy it!)
5. Click "Add User"
```

**Step 4: Whitelist IP**
```
1. Go to "Network Access"
2. Click "Add IP Address"
3. Enter: 0.0.0.0/0 (allows all IPs - for development only)
4. Click "Confirm"
```

**Step 5: Get Connection String**
```
1. Go to "Cluster" → "Connect"
2. Choose "Drivers"
3. Copy connection string
4. Replace PASSWORD with your actual password
```

**Step 6: Update `.env`**
```env
MONGODB_URI=mongodb+srv://restauranthub_user:YourPassword@cluster0.xxxxx.mongodb.net/restauranthub?retryWrites=true&w=majority
```

**Step 7: Restart Application**
```bash
# Stop current (Ctrl+C)
npm start
```

✅ **Done!** Backend should connect to MongoDB Atlas

---

## ✅ VERIFY CONNECTION

After restarting, check the logs:

**Look for this message:**
```
✅ MongoDB connected successfully
```

**NOT this:**
```
❌ MongoDB error: querySrv ENOTFOUND...
```

---

## 📊 WHAT YOU SHOULD SEE

**Good Output:**
```
✅ Environment variables validated
✅ MongoDB connected successfully
🚀 RestaurantHub API Server - PRODUCTION READY
📍 Server URL    : http://localhost:3001
✅ Server is ready to accept requests!
```

**Bad Output (still getting):**
```
❌ MongoDB attempt 1/5 failed: querySrv ENOTFOUND...
⚠️  Continuing without database in DEMO mode...
```

---

## 🆘 STILL HAVING ISSUES?

### Problem: MongoDB Service Won't Start

**Windows:**
```bash
# Check if MongoDB is installed
dir "C:\Program Files\MongoDB\Server"

# Start MongoDB service
net start MongoDB

# If error, check if installed correctly
```

**macOS:**
```bash
# Check if installed
brew list mongodb-community

# Restart service
brew services restart mongodb-community
```

**Linux:**
```bash
# Check status
sudo systemctl status mongod

# Start service
sudo systemctl start mongod
```

### Problem: Port 27017 Already in Use

```bash
# Windows (PowerShell as Admin)
netstat -ano | findstr :27017
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :27017
kill -9 <PID>
```

### Problem: Still Can't Connect

1. **Check MongoDB is actually running:**
   ```bash
   mongo
   # Should open MongoDB shell
   # Type: exit
   ```

2. **Check .env file is correct:**
   - For local: `mongodb://localhost:27017/restauranthub`
   - For Atlas: Has valid credentials

3. **Check connection string:**
   - No `<username>` or `<password>` placeholders
   - No `xxxxx` in URL

4. **Try Atlas instead of local:**
   - Easier to troubleshoot
   - Free tier available
   - No installation needed

---

## 🎯 RECOMMENDED APPROACH

For fastest setup with no troubleshooting:

1. **Use MongoDB Atlas** (cloud)
2. **No installation needed**
3. **Works immediately**
4. **Free tier sufficient**

**Takes 10 minutes total:**
- Create account: 2 min
- Create cluster: 5 min
- Setup credentials: 2 min
- Configure .env: 1 min

---

## ✅ NEXT STEPS

1. Choose Option 1 (Local) or Option 2 (Cloud)
2. Follow steps for your choice
3. Update `.env` with correct URI
4. Run `npm start`
5. Check for success message

**It should work now!** 🚀

