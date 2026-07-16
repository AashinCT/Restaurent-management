# Frontend-Server Integration Guide

This guide shows how to connect your React frontend to the Express server.

## 🔌 Quick Integration

### Step 1: Create API Utilities

Create `src/utils/api.js`:

```javascript
// src/utils/api.js
const API_URL = process.env.VITE_API_URL || 'http://localhost:3000'

export const api = {
  // File Operations
  async uploadFile(file) {
    const formData = new FormData()
    formData.append('file', file)
    const response = await fetch(`${API_URL}/api/upload`, {
      method: 'POST',
      body: formData
    })
    if (!response.ok) throw new Error('Upload failed')
    return response.json()
  },

  async uploadMultiple(files) {
    const formData = new FormData()
    files.forEach(file => formData.append('files', file))
    const response = await fetch(`${API_URL}/api/upload-multiple`, {
      method: 'POST',
      body: formData
    })
    if (!response.ok) throw new Error('Upload failed')
    return response.json()
  },

  async getFiles() {
    const response = await fetch(`${API_URL}/api/files`)
    if (!response.ok) throw new Error('Failed to get files')
    return response.json()
  },

  async deleteFile(filename) {
    const response = await fetch(`${API_URL}/api/files/${filename}`, {
      method: 'DELETE'
    })
    if (!response.ok) throw new Error('Delete failed')
    return response.json()
  },

  // Restaurant Data
  async getFoods() {
    const response = await fetch(`${API_URL}/api/foods`)
    if (!response.ok) throw new Error('Failed to get foods')
    return response.json()
  },

  async getFood(id) {
    const response = await fetch(`${API_URL}/api/foods/${id}`)
    if (!response.ok) throw new Error('Failed to get food')
    return response.json()
  },

  async getOrders() {
    const response = await fetch(`${API_URL}/api/orders`)
    if (!response.ok) throw new Error('Failed to get orders')
    return response.json()
  },

  async getReservations() {
    const response = await fetch(`${API_URL}/api/reservations`)
    if (!response.ok) throw new Error('Failed to get reservations')
    return response.json()
  }
}
```

### Step 2: Use in Components

#### Fetch Foods Example

```jsx
// src/pages/customer/MenuPage.jsx
import { useState, useEffect } from 'react'
import { api } from '../../utils/api'

export default function MenuPage() {
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const data = await api.getFoods()
        setFoods(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchFoods()
  }, [])

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <div>
      {foods.map(food => (
        <div key={food.id}>
          <h3>{food.name}</h3>
          <p>${food.price}</p>
          <p>⭐ {food.rating}</p>
        </div>
      ))}
    </div>
  )
}
```

#### Upload File Example

```jsx
// src/components/FileUpload.jsx
import { useState } from 'react'
import { api } from '../utils/api'

export default function FileUpload() {
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [uploadedFile, setUploadedFile] = useState(null)
  const [error, setError] = useState(null)

  const handleUpload = async (e) => {
    e.preventDefault()
    if (!file) return

    setUploading(true)
    setError(null)

    try {
      const result = await api.uploadFile(file)
      setUploadedFile(result.file)
      setFile(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div>
      <form onSubmit={handleUpload}>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files?.[0])}
          disabled={uploading}
        />
        <button type="submit" disabled={!file || uploading}>
          {uploading ? 'Uploading...' : 'Upload'}
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {uploadedFile && (
        <div>
          <p>File uploaded: {uploadedFile.originalname}</p>
          <img src={uploadedFile.path} alt="Uploaded" width="200" />
        </div>
      )}
    </div>
  )
}
```

#### File List Example

```jsx
// src/components/FileList.jsx
import { useState, useEffect } from 'react'
import { api } from '../utils/api'

export default function FileList() {
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadFiles()
  }, [])

  const loadFiles = async () => {
    try {
      const data = await api.getFiles()
      setFiles(data.files || [])
    } catch (err) {
      console.error('Failed to load files:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (filename) => {
    if (!confirm('Delete this file?')) return

    try {
      await api.deleteFile(filename)
      setFiles(files.filter(f => f.filename !== filename))
    } catch (err) {
      console.error('Failed to delete:', err)
    }
  }

  if (loading) return <div>Loading files...</div>

  return (
    <div>
      <h2>Uploaded Files</h2>
      {files.length === 0 ? (
        <p>No files uploaded</p>
      ) : (
        <ul>
          {files.map(file => (
            <li key={file.filename}>
              <span>{file.filename}</span>
              <span>({(file.size / 1024).toFixed(2)} KB)</span>
              <button onClick={() => handleDelete(file.filename)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
```

## 🔧 Environment Configuration

### Add VITE_API_URL

Create `.env.development`:

```env
VITE_API_URL=http://localhost:3000
```

Create `.env.production`:

```env
VITE_API_URL=https://your-api-domain.com
```

Access in code:

```javascript
const API_URL = import.meta.env.VITE_API_URL
```

## 🎬 Complete Integration Example

Create `src/pages/admin/MediaGallery.jsx`:

```jsx
import { useState, useEffect } from 'react'
import { api } from '../../utils/api'
import FileUpload from '../../components/FileUpload'
import FileList from '../../components/FileList'

export default function MediaGallery() {
  const [files, setFiles] = useState([])
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [filesData, foodsData] = await Promise.all([
        api.getFiles(),
        api.getFoods()
      ])
      setFiles(filesData.files || [])
      setFoods(foodsData)
    } catch (err) {
      console.error('Failed to load data:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div>Loading...</div>

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-4">Media Gallery</h1>
        <FileUpload onUpload={loadData} />
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Uploaded Files</h2>
        <FileList files={files} onDelete={loadData} />
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Foods ({foods.length})</h2>
        <div className="grid grid-cols-3 gap-4">
          {foods.map(food => (
            <div key={food.id} className="border p-4 rounded">
              <h3>{food.name}</h3>
              <p>${food.price}</p>
              <p>⭐ {food.rating}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
```

## 🔄 Data Flow

```
User Action
    ↓
React Component
    ↓
API Utility Function
    ↓
Fetch Request
    ↓
Express Server
    ↓
Process Request
    ↓
Response (JSON)
    ↓
Update React State
    ↓
Component Re-renders
```

## 🚀 Advanced Features

### Request with Loading State

```jsx
const [loading, setLoading] = useState(false)

const handleClick = async () => {
  setLoading(true)
  try {
    const result = await api.uploadFile(file)
    console.log('Success:', result)
  } catch (error) {
    console.error('Error:', error)
  } finally {
    setLoading(false)
  }
}
```

### Error Handling

```jsx
const [error, setError] = useState(null)

const fetchData = async () => {
  try {
    setError(null)
    const data = await api.getFoods()
    setFoods(data)
  } catch (err) {
    setError(err.message || 'An error occurred')
  }
}
```

### Retry Logic

```jsx
const fetchWithRetry = async (fn, maxRetries = 3) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn()
    } catch (err) {
      if (i === maxRetries - 1) throw err
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)))
    }
  }
}
```

## 📝 API Response Examples

### Upload Success

```json
{
  "success": true,
  "message": "File uploaded successfully",
  "file": {
    "filename": "file-1234567890.jpg",
    "originalname": "photo.jpg",
    "path": "/uploads/file-1234567890.jpg",
    "size": 102400,
    "mimetype": "image/jpeg"
  }
}
```

### Get Foods

```json
[
  {
    "id": 1,
    "name": "Premium Steak",
    "category": "Main Course",
    "price": 45,
    "rating": 4.8,
    "veg": false
  }
]
```

### Get Orders

```json
[
  {
    "id": 1,
    "customer": "John Doe",
    "total": 95.60,
    "status": "Delivered",
    "date": "Jan 15"
  }
]
```

## 🎯 Common Use Cases

### 1. Menu Management

```jsx
useEffect(() => {
  api.getFoods().then(setFoods)
}, [])
```

### 2. File Upload for Dish Image

```jsx
const handleImageUpload = async (file) => {
  const result = await api.uploadFile(file)
  return result.file.path
}
```

### 3. Order List

```jsx
useEffect(() => {
  api.getOrders().then(setOrders)
}, [])
```

### 4. Reservations

```jsx
useEffect(() => {
  api.getReservations().then(setReservations)
}, [])
```

## 🔐 Security Tips

1. **Never expose API keys in frontend**
   ```javascript
   // Bad
   const API_KEY = 'secret123'
   
   // Good - use environment variables
   const API_KEY = import.meta.env.VITE_API_KEY
   ```

2. **Validate file uploads**
   ```javascript
   if (file.size > 50 * 1024 * 1024) {
     throw new Error('File too large')
   }
   ```

3. **Handle errors gracefully**
   ```javascript
   try {
     // API call
   } catch (error) {
     console.error('Error:', error)
     // Show user-friendly message
   }
   ```

4. **Use HTTPS in production**
   ```javascript
   // Backend should enforce HTTPS in production
   const API_URL = process.env.VITE_API_URL
   ```

## 🧪 Testing

### Manual Testing

```bash
# 1. Start server
npm run server:dev

# 2. In another terminal, start frontend
npm run dev

# 3. Test API directly
curl http://localhost:3000/api/foods
curl http://localhost:3000/api/health

# 4. Test file upload
curl -X POST http://localhost:3000/api/upload \
  -F "file=@test.jpg"
```

### Component Testing

```jsx
import { render, screen, waitFor } from '@testing-library/react'
import MenuPage from './MenuPage'

test('displays foods from server', async () => {
  render(<MenuPage />)
  
  await waitFor(() => {
    expect(screen.getByText('Premium Steak')).toBeInTheDocument()
  })
})
```

## 🚀 Deployment

### Frontend (Vercel)

```bash
npm run build
# Deploy dist/ folder
```

### Server (Heroku)

```bash
# Update .env with production URL
npm run server  # production mode
```

### Environment Variables

**Development (.env.local)**
```env
VITE_API_URL=http://localhost:3000
```

**Production (.env)**
```env
VITE_API_URL=https://api.yourrestaurant.com
```

## 📚 Reference

### Utility Functions

```javascript
api.uploadFile(file)           // Upload single file
api.uploadMultiple(files)      // Upload multiple files
api.getFiles()                 // List all files
api.deleteFile(filename)       // Delete file
api.getFoods()                 // Get all foods
api.getFood(id)                // Get food by ID
api.getOrders()                // Get orders
api.getReservations()          // Get reservations
```

### HTTP Methods Used

```
GET    /api/foods              - Fetch foods
GET    /api/files              - List files
POST   /api/upload             - Upload file
DELETE /api/files/:filename    - Delete file
GET    /uploads/:filename      - Download file
```

---

**Ready to integrate!** Use the examples above to connect your frontend to the server. 🎉
