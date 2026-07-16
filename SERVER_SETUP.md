# RestaurantHub Server Setup Guide

This guide explains how to set up and run the RestaurantHub file server.

## 📋 Quick Overview

The file server provides:
- **File Upload/Download** - Save and retrieve files
- **File Management** - List and delete files
- **API Endpoints** - Restaurant data endpoints
- **CORS Support** - Frontend integration
- **Error Handling** - Robust error management

## ⚡ Quick Start (2 Minutes)

### 1. Dependencies Already Installed ✓

```bash
npm install
# Already completed!
```

### 2. Create .env File

The `.env` and `.env.local` files are already created with proper configuration.

### 3. Start Server

**Development Mode:**
```bash
npm run server:dev
```

**Production Mode:**
```bash
npm run server
```

**Both Frontend + Server:**
```bash
npm start
```

### 4. Verify Server Running

Open browser: `http://localhost:3000/api/health`

Should show:
```json
{ "status": "ok", "message": "Server is running" }
```

## 📁 File Structure Created

```
project-root/
├── .env                    # ✓ Configuration (production)
├── .env.local             # ✓ Configuration (local dev)
├── .env.example           # ✓ Example template
├── server/
│   ├── server.js          # ✓ Main server file
│   ├── README.md          # ✓ Server documentation
│   ├── uploads/           # ✓ Uploaded files directory
│   └── logs/              # Logs directory (auto-created)
└── package.json           # ✓ Updated with server scripts
```

## 🔧 Environment Variables

### Development (.env.local)

```env
PORT=3000
NODE_ENV=development
API_URL=http://localhost:3000
CORS_ORIGIN=http://localhost:5173,http://localhost:5174
```

### Production (.env)

```env
PORT=3000
NODE_ENV=production
API_URL=https://your-domain.com
CORS_ORIGIN=https://your-domain.com
```

### Custom Configuration

Edit the `.env` file to customize:

```env
# Server port (change if 3000 is busy)
PORT=3001

# Restaurant info
RESTAURANT_NAME=My Restaurant
RESTAURANT_EMAIL=info@myrestaurant.com
RESTAURANT_PHONE=+1-555-0123

# Delivery settings
MIN_ORDER_AMOUNT=20
DELIVERY_CHARGE=5
FREE_DELIVERY_ABOVE=50
```

## 🚀 Running the Server

### Option 1: Server Only

```bash
npm run server:dev
```

Output:
```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🚀 RestaurantHub File Server
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📍 Server running on: http://localhost:3000
📂 Upload directory: /path/to/uploads
🔗 API ready at: http://localhost:3000/api
📤 File uploads at: http://localhost:3000/api/upload
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

### Option 2: Frontend + Server Together

```bash
npm start
```

This runs both:
- Frontend: `http://localhost:5173`
- Server: `http://localhost:3000`

### Option 3: Specific Port

```bash
PORT=3001 npm run server:dev
```

## 📡 API Usage Examples

### Test Connection

```bash
curl http://localhost:3000/api/health
```

### Upload File

```bash
curl -X POST http://localhost:3000/api/upload \
  -F "file=@path/to/image.jpg"
```

### Upload Multiple Files

```bash
curl -X POST http://localhost:3000/api/upload-multiple \
  -F "files=@file1.jpg" \
  -F "files=@file2.png"
```

### Get File List

```bash
curl http://localhost:3000/api/files
```

### Delete File

```bash
curl -X DELETE http://localhost:3000/api/files/filename.jpg
```

### Get All Foods

```bash
curl http://localhost:3000/api/foods
```

### Get Orders

```bash
curl http://localhost:3000/api/orders
```

### Get Reservations

```bash
curl http://localhost:3000/api/reservations
```

## 🔌 Integrating with Frontend

### 1. Update API URL in Frontend

In your React components, use:

```javascript
const API_URL = process.env.VITE_API_URL || 'http://localhost:3000'

// Fetch foods
const response = await fetch(`${API_URL}/api/foods`)
const foods = await response.json()

// Upload file
const formData = new FormData()
formData.append('file', file)
const result = await fetch(`${API_URL}/api/upload`, {
  method: 'POST',
  body: formData
})
```

### 2. Create API Utility

```javascript
// src/utils/api.js
export const API_URL = 'http://localhost:3000'

export const api = {
  async getFoods() {
    const response = await fetch(`${API_URL}/api/foods`)
    return response.json()
  },

  async uploadFile(file) {
    const formData = new FormData()
    formData.append('file', file)
    const response = await fetch(`${API_URL}/api/upload`, {
      method: 'POST',
      body: formData
    })
    return response.json()
  },

  async getFiles() {
    const response = await fetch(`${API_URL}/api/files`)
    return response.json()
  }
}
```

### 3. Use in Components

```jsx
import { api } from '../utils/api'

export default function FoodList() {
  const [foods, setFoods] = useState([])

  useEffect(() => {
    api.getFoods().then(data => setFoods(data))
  }, [])

  return (
    <div>
      {foods.map(food => (
        <div key={food.id}>{food.name} - ${food.price}</div>
      ))}
    </div>
  )
}
```

## 🛡️ Security Considerations

### 1. File Validation

The server validates:
- ✓ File type (images, documents only)
- ✓ File size (max 50MB)
- ✓ File count (max 10 per upload)

### 2. Directory Traversal Protection

```javascript
// Prevents: /uploads/../../../etc/passwd
if (!filepath.startsWith(uploadDir)) {
  return res.status(403).json({ error: 'Access denied' })
}
```

### 3. CORS Configuration

Adjust in .env:
```env
CORS_ORIGIN=http://localhost:5173
```

For production, whitelist specific domains only.

### 4. Environment Variables

Never commit `.env` (only `.env.example`).

```bash
.env          # ← Git ignored (use locally)
.env.example  # ← Git tracked (template)
```

## 🐛 Troubleshooting

### Port 3000 Already in Use

**Solution 1:** Change port in .env
```env
PORT=3001
```

**Solution 2:** Kill process on port 3000

Windows:
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

Mac/Linux:
```bash
lsof -i :3000
kill -9 <PID>
```

### CORS Errors

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:** Check `.env` CORS_ORIGIN matches frontend URL

```env
# If frontend is on 5173
CORS_ORIGIN=http://localhost:5173

# If multiple URLs
CORS_ORIGIN=http://localhost:5173,http://localhost:5174
```

### Files Not Uploading

1. Check upload directory exists:
   ```bash
   ls -la server/uploads/
   ```

2. Check file size < 50MB

3. Check file type is allowed (images, documents)

4. Check server logs for errors

### Server Won't Start

1. Check Node.js version:
   ```bash
   node --version
   ```

2. Reinstall dependencies:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. Check `.env` file exists

4. Check port configuration

## 📊 File Organization

### Uploaded Files

All uploaded files go to: `server/uploads/`

Files are renamed with timestamp + random ID:
- `photo.jpg` → `file-1234567890-ab123cd45.jpg`

This prevents name conflicts and provides security.

### Server Logs

Created automatically in: `server/logs/`

Configure log level in .env:
```env
LOG_LEVEL=debug    # Verbose
LOG_LEVEL=info     # Normal
LOG_LEVEL=error    # Errors only
```

## 📚 API Documentation

### Complete API Reference

See `server/README.md` for:
- All endpoints
- Request/response examples
- Error codes
- Configuration options

## 🔄 Workflow

### Development Workflow

```
┌─ Edit frontend    ┐
│  (auto-reload)    │
├─ Edit server      ├─ nodemon auto-restarts
│  (auto-reload)    │
├─ Upload file      ├─ Saved to server/uploads/
└─ Download file    ┘
```

### Deployment Workflow

```
1. Configure .env for production
2. Build frontend: npm run build
3. Start server: npm run server (production mode)
4. Setup CORS for your domain
5. Setup cloud storage (optional)
6. Deploy to hosting (Vercel, Heroku, etc.)
```

## ✅ Verification Checklist

- [ ] `.env` file exists and configured
- [ ] Dependencies installed: `npm install`
- [ ] Server starts: `npm run server:dev`
- [ ] Health check works: `http://localhost:3000/api/health`
- [ ] Can upload file: `POST /api/upload`
- [ ] Can list files: `GET /api/files`
- [ ] Frontend connects: Check browser console
- [ ] CORS errors resolved

## 🚀 Next Steps

### 1. Test Locally

```bash
npm start  # Runs both frontend + server
```

### 2. Test API Endpoints

```bash
# In another terminal
curl http://localhost:3000/api/health
curl http://localhost:3000/api/foods
```

### 3. Integrate with Frontend

Use the API utility created above.

### 4. Deploy

Configure production `.env` and deploy.

## 📖 Additional Resources

- Server README: `server/README.md`
- Express Docs: https://expressjs.com
- Multer Docs: https://github.com/expressjs/multer
- CORS Guide: https://enable-cors.org

## 🆘 Getting Help

1. Check server console for error messages
2. Review server logs: `server/logs/`
3. Check .env configuration
4. Verify frontend/server URLs match
5. Read server/README.md for detailed docs

---

## Quick Command Reference

```bash
# Setup
npm install

# Development
npm run server:dev              # Server only
npm run dev                     # Frontend only
npm start                       # Both

# Production
npm run server                  # Server
npm run build                   # Build frontend
npm run preview                 # Preview build

# API Testing
curl http://localhost:3000/api/health
```

---

**Server Version**: 1.0.0  
**Status**: ✅ Ready to Use

Happy coding! 🚀
