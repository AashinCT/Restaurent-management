# Install MongoDB Community Edition on Windows

MongoDB is not currently installed on your system. Follow these steps to install it:

## Option 1: Using Chocolatey (Recommended - Easiest)

If you have **Chocolatey** installed, run this command in PowerShell as Administrator:

```powershell
choco install mongodb-community
```

Then MongoDB will be installed and the service will start automatically.

---

## Option 2: Manual Installation from MongoDB Website

### Step 1: Download MongoDB
1. Go to: https://www.mongodb.com/try/download/community
2. Select:
   - **Version**: Latest (currently 7.x or 8.x)
   - **Platform**: Windows x64
   - **Package**: MSI
3. Click **Download**

### Step 2: Run the Installer
1. Locate the downloaded `.msi` file (usually in Downloads)
2. Double-click to open the installer
3. Click **Next** through the setup wizard
4. **Important**: On "Service Configuration" page:
   - ✅ Check **"Install MongoDB as a Service"**
   - ✅ Check **"Run the service as Network Service user"**
   - Click **Next**
5. Complete the installation by clicking **Finish**

### Step 3: Verify Installation
MongoDB should now be running as a Windows service. Verify by opening PowerShell and running:

```powershell
mongosh
```

You should see:
```
Current Mongosh Log ID: ...
Connecting to: mongodb://127.0.0.1:27017/?directConnection=true
Ready to accept connections
```

Type `exit` to quit mongosh.

---

## Option 3: Using Windows Subsystem for Linux (WSL2)

If you have WSL2 installed:

```bash
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongodb
```

Then from PowerShell, you can connect the same way.

---

## Verify MongoDB is Running

### From PowerShell:
```powershell
Get-Service MongoDB
```

You should see:
```
Status   Name     DisplayName
------   ----     -----------
Running  MongoDB  MongoDB
```

### Test the Connection:
```powershell
mongosh
```

Should connect successfully.

---

## Common Issues

### Issue: "mongod: The term 'mongod' is not recognized"
**Cause**: MongoDB not installed or PATH not updated  
**Solution**: Follow Option 1 or Option 2 above, then restart PowerShell

### Issue: "Cannot connect to MongoDB"
**Solution**: 
1. Check MongoDB service is running: `Get-Service MongoDB`
2. If not running, start it:
   ```powershell
   Start-Service MongoDB
   ```

### Issue: Port 27017 already in use
**Solution**: 
```powershell
netstat -ano | findstr :27017
taskkill /PID <PID> /F
```

---

## Next Steps

Once MongoDB is installed and running:

1. Verify service is running:
   ```powershell
   Get-Service MongoDB
   ```

2. Restart your Node.js app:
   ```powershell
   npm start
   ```

3. You should see:
   ```
   ✅ MongoDB connected → localhost
   ```

4. Open `http://localhost:5173` in your browser

5. Login with:
   - Email: `admin@restauranthub.com`
   - Password: `admin123`

---

## Uninstall MongoDB (if needed)

### Using Chocolatey:
```powershell
choco uninstall mongodb-community
```

### Manual Uninstall:
- Go to **Settings** → **Apps** → **Apps & features**
- Find **MongoDB**
- Click **Uninstall**

---

**Need Help?**
- MongoDB Docs: https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows/
- Check if MongoDB is running: `Get-Service MongoDB`
- Start/Stop MongoDB:
  ```powershell
  Start-Service MongoDB    # Start
  Stop-Service MongoDB     # Stop
  ```
