# 🚀 SWITCH TO LOCAL MONGODB (Quick Fix)

**Status:** MongoDB Atlas connection timing out. Using local MongoDB instead.

---

## ✅ WHAT CHANGED

Your `.env` now uses **LOCAL MongoDB** instead of Atlas:

```env
MONGODB_URI=mongodb://localhost:27017/restauranthub
```

This is **faster, more reliable**, and requires no network connectivity!

---

## 📥 INSTALL LOCAL MONGODB

### Windows
```
1. Download: https://www.mongodb.com/try/download/community
2. Run installer
3. Select "Install as Windows Service"
4. Complete installation
5. MongoDB will auto-start on system startup
```

### macOS
```bash
# Install using Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Check if running
brew services list | grep mongodb
```

### Linux (Ubuntu)
```bash
# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod

# Enable auto-start
sudo systemctl enable mongod
```

---

## ✅ VERIFY MONGODB IS RUNNING

### Quick Test
```bash
# Open MongoDB shell
mongo

# If successful, you'll see MongoDB shell prompt
# Type: exit (to quit)
```

### If MongoDB is not running

**Windows:**
- Check Services (services.msc)
- Search for "MongoDB"
- If stopped, right-click → Start

**macOS:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

---

## 🚀 RESTART APPLICATION

In your terminal:

```bash
# Stop current app
Ctrl+C

# Restart
npm start
```

---

## ✅ EXPECTED SUCCESS MESSAGES

```
✅ Environment variables validated
✅ MongoDB connected successfully
════════════════════════════════════
🚀 RestaurantHub API Server - PRODUCTION READY
📍 Server URL    : http://localhost:3000
════════════════════════════════════
✅ Server is ready to accept requests!

[0] ➜  Local:   http://localhost:5173/
```

---

## 🌐 OPEN IN BROWSER

```
Frontend: http://localhost:5173
Backend:  http://localhost:3000/api/health
```

---

## 🔑 LOGIN

**Admin:**
```
Email: admin@restauranthub.com
Password: admin123
```

---

## ⚡ ADVANTAGES OF LOCAL MONGODB

✅ No network delays (instant)
✅ No IP whitelist issues
✅ Works offline
✅ Perfect for development
✅ No cloud account needed

---

## 🆘 STILL NOT WORKING?

### Check MongoDB is Running

```bash
# Windows (PowerShell as Admin)
Get-Service MongoDB

# macOS
brew services list | grep mongodb

# Linux
sudo systemctl status mongod
```

### Check Port 27017 is Available

```bash
# Windows
netstat -ano | findstr :27017

# macOS/Linux
lsof -i :27017
```

### MongoDB Shell Test

```bash
mongo
# Should show MongoDB version and shell prompt
```

### Clear and Restart

```bash
# Delete node_modules (optional)
rm -r node_modules

# Reinstall
npm install

# Restart app
npm start
```

---

## 🎯 SIMPLE CHECKLIST

- [ ] Download MongoDB from https://www.mongodb.com/try/download/community
- [ ] Install MongoDB
- [ ] MongoDB is running (check Services/Terminal)
- [ ] Stop current app: Ctrl+C
- [ ] Restart: npm start
- [ ] See success message: ✅ MongoDB connected successfully
- [ ] Open: http://localhost:5173
- [ ] Login & enjoy!

---

## 📝 NOTES

**For Development:**
- Local MongoDB is perfect
- No network issues
- Fast and reliable

**For Production:**
- Use MongoDB Atlas (cloud)
- Or managed MongoDB service
- Proper backups and monitoring

---

## 🎉 YOU'RE READY!

1. Install MongoDB (if not already installed)
2. Make sure it's running
3. Ctrl+C (stop current app)
4. npm start (restart)
5. Open http://localhost:5173

**Your app should now work! 🚀**

