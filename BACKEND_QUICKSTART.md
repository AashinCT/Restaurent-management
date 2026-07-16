# Backend Quick Start Guide

Get the RestaurantHub backend running in 5 minutes!

---

## Prerequisites

- Node.js 16+ installed
- MongoDB Atlas account
- npm or yarn package manager

---

## Step 1: Start the Server

```bash
# From project root
npm start
```

This command runs:
- Frontend on `http://localhost:5173`
- Backend on `http://localhost:3000`

**Console Output:**
```
🚀 RestaurantHub Server v2 (Enhanced)
📍 Server running on: http://localhost:3000
🔗 API ready at: http://localhost:3000/api
📦 Database: Connected to MongoDB
```

---

## Step 2: Verify Backend is Running

```bash
curl http://localhost:3000/api/health
```

**Expected Response:**
```json
{
  "status": "ok",
  "message": "RestaurantHub Server is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

## Step 3: Create Test User

### Using cURL:
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "Test123!@",
    "phone": "+1234567890"
  }'
```

### Using Postman:
1. New POST request to: `http://localhost:3000/api/auth/register`
2. Body (JSON):
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "Test123!@",
  "phone": "+1234567890"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f...",
    "name": "Test User",
    "email": "test@example.com",
    "role": "customer"
  }
}
```

---

## Step 4: Login and Get Token

### Using cURL:
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test123!@"
  }'
```

**Save the token from response!** You'll need it for protected endpoints.

---

## Step 5: Test Protected Endpoint

```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

Replace `YOUR_TOKEN_HERE` with the token from Step 4.

---

## Common API Endpoints

### Authentication
```
POST   /api/auth/register          - Register new user
POST   /api/auth/login             - Login user
GET    /api/auth/me                - Get current user (protected)
PUT    /api/auth/profile           - Update profile (protected)
```

### Foods
```
GET    /api/foods                  - Get all foods
GET    /api/foods/:id              - Get food details
GET    /api/foods/categories/list  - Get all categories
GET    /api/foods/featured/list    - Get featured foods
POST   /api/foods                  - Create food (admin only)
PUT    /api/foods/:id              - Update food (admin only)
DELETE /api/foods/:id              - Delete food (admin only)
```

### Orders
```
GET    /api/orders                 - Get all orders (admin)
GET    /api/orders/my-orders       - Get my orders (protected)
GET    /api/orders/:id             - Get order details (protected)
POST   /api/orders                 - Create order
PUT    /api/orders/:id/status      - Update status (admin)
PUT    /api/orders/:id/cancel      - Cancel order (protected)
```

### Reservations
```
GET    /api/reservations                    - Get all (admin)
GET    /api/reservations/my-reservations    - Get mine (protected)
GET    /api/reservations/available-slots/:date  - Check availability
POST   /api/reservations                    - Create reservation
PUT    /api/reservations/:id                - Update (protected)
PUT    /api/reservations/:id/cancel         - Cancel (protected)
```

### Reviews
```
GET    /api/reviews                         - Get all approved
GET    /api/reviews/food/:foodId            - Get food reviews
POST   /api/reviews                         - Create review (protected)
PUT    /api/reviews/:id                     - Update review (protected)
DELETE /api/reviews/:id                     - Delete review (protected)
```

### Files
```
POST   /api/upload                 - Upload single file
POST   /api/upload-multiple        - Upload multiple files
GET    /api/files                  - List files
DELETE /api/files/:filename        - Delete file
```

---

## Using Postman Collection

### Setup:

1. **Create new environment:**
   - Name: RestaurantHub
   - Variables:
     - `base_url`: http://localhost:3000/api
     - `token`: (leave empty for now)

2. **Create requests:**

**Login Request:**
- Method: POST
- URL: `{{base_url}}/auth/login`
- Body (JSON):
```json
{
  "email": "test@example.com",
  "password": "Test123!@"
}
```
- Tests (automatically set token):
```javascript
if (pm.response.code === 200) {
  pm.environment.set("token", pm.response.json().token);
}
```

**Get Profile Request:**
- Method: GET
- URL: `{{base_url}}/auth/me`
- Headers:
  - Authorization: `Bearer {{token}}`

3. **Run Login first**, then other requests will have the token automatically!

---

## Troubleshooting

### "MongoDB Connection Error"
**Solution:**
1. Go to MongoDB Atlas dashboard
2. Click "Network Access"
3. Add your IP address or 0.0.0.0/0
4. Wait 2-3 minutes for it to apply
5. Restart the server

### "Port 3000 already in use"
```bash
# Kill the process using port 3000
lsof -ti:3000 | xargs kill -9

# Or on Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### "CORS Error"
- Make sure frontend URL is in CORS_ORIGIN in `.env`
- Default: `http://localhost:5173`

### "Invalid token"
- Make sure you're using the latest token from login
- Tokens expire in 7 days
- Include "Bearer " prefix in Authorization header

---

## MongoDB Connection String

Your connection string in `.env`:
```
MONGODB_URI=mongodb+srv://aashinchristopherthampi_db_user:ast@restaurent.vggcs0b.mongodb.net/restauranthub
```

If you need to test the connection:
```bash
node -e "require('mongoose').connect(process.env.MONGODB_URI, {dbName: 'restauranthub'}).then(() => console.log('Connected!')).catch(e => console.error('Error:', e.message))"
```

---

## Environment Variables

Key variables in `.env`:

```env
# Server
PORT=3000
NODE_ENV=development

# Database
MONGODB_URI=<your-connection-string>

# JWT
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:5173
```

---

## API Response Format

### Success Response:
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ }
}
```

### Error Response:
```json
{
  "error": "Error description here"
}
```

### Status Codes:
- **200** - OK
- **201** - Created
- **400** - Bad Request
- **401** - Unauthorized
- **403** - Forbidden
- **404** - Not Found
- **500** - Server Error

---

## Next Steps

1. **Review API Documentation**
   - Read `API_DOCUMENTATION.md` for complete reference

2. **Integrate with Frontend**
   - Follow `BACKEND_INTEGRATION_GUIDE.md`
   - Create API service layer in React

3. **Test with Postman**
   - Import API endpoints
   - Create test collection

4. **Deploy**
   - Push to GitHub
   - Deploy backend to cloud
   - Configure production database

---

## Database Models

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  role: String (customer, admin, delivery),
  loyaltyPoints: Number,
  favoriteItems: [ObjectId],
  addresses: Array
}
```

### Food
```javascript
{
  name: String,
  description: String,
  category: String,
  price: Number,
  image: String,
  rating: Number,
  isVegetarian: Boolean,
  calories: Number,
  ingredients: [String],
  isAvailable: Boolean
}
```

### Order
```javascript
{
  orderNumber: String (auto-generated: ORD00001),
  customer: Object,
  items: Array,
  subtotal: Number,
  tax: Number,
  deliveryCharge: Number,
  total: Number,
  status: String (Pending, Confirmed, Preparing, etc.),
  paymentStatus: String,
  paymentMethod: String,
  deliveryType: String
}
```

### Reservation
```javascript
{
  reservationNumber: String (auto-generated: RES00001),
  customer: Object,
  date: Date,
  time: String,
  numberOfGuests: Number,
  status: String (Pending, Confirmed, Cancelled, Completed),
  specialRequests: String
}
```

### Review
```javascript
{
  food: ObjectId (ref: Food),
  user: ObjectId (ref: User),
  rating: Number (1-5),
  title: String,
  comment: String,
  images: [String],
  isApproved: Boolean,
  helpfulCount: Number,
  verifiedPurchase: Boolean
}
```

---

## File Structure

```
server/
├── server-v2.js          (Main server file)
├── db.js                 (MongoDB connection)
├── models/
│   ├── User.js
│   ├── Food.js
│   ├── Order.js
│   ├── Reservation.js
│   └── Review.js
├── routes/
│   ├── auth.js
│   ├── foods.js
│   ├── orders.js
│   ├── reservations.js
│   └── reviews.js
└── middleware/
    └── auth.js           (JWT verification)
```

---

## npm Scripts

```bash
npm start                  # Run both frontend and backend
npm run dev              # Frontend only
npm run build            # Build for production
npm run server:dev:v2    # Backend dev with auto-reload
npm run server:v2        # Backend production
```

---

## Quick Test Flow

1. **Start Server**
   ```bash
   npm start
   ```

2. **Register User** (POST)
   ```
   http://localhost:3000/api/auth/register
   ```

3. **Login** (POST)
   ```
   http://localhost:3000/api/auth/login
   ```
   → Save token

4. **Get Profile** (GET)
   ```
   http://localhost:3000/api/auth/me
   ```
   → Add Bearer token to header

5. **Get Foods** (GET)
   ```
   http://localhost:3000/api/foods
   ```
   → No auth required

6. **Create Order** (POST)
   ```
   http://localhost:3000/api/orders
   ```

---

## Support & Help

- **Full API Reference**: `API_DOCUMENTATION.md`
- **Integration Guide**: `BACKEND_INTEGRATION_GUIDE.md`
- **Complete Summary**: `TASK4_COMPLETION_SUMMARY.md`
- **MongoDB Setup**: `MONGODB_SETUP.md`

---

**Happy Coding! 🚀**

Backend is ready to go. Start building!
