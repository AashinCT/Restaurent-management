# 🍽️ RestaurantHub - Complete System Architecture & Flow Guide

## 📋 Table of Contents
1. [System Overview](#system-overview)
2. [Architecture Diagram](#architecture-diagram)
3. [Technology Stack](#technology-stack)
4. [Data Flow](#data-flow)
5. [Database Schema](#database-schema)
6. [API Endpoints](#api-endpoints)
7. [Frontend Structure](#frontend-structure)
8. [Backend Structure](#backend-structure)
9. [How Components Work Together](#how-components-work-together)
10. [Complete User Journey](#complete-user-journey)

---

## System Overview

RestaurantHub is a full-stack MERN (MongoDB, Express, React, Node.js) application that provides:

- **Customer Portal**: Browse menu, place orders, make reservations, leave reviews
- **Admin Dashboard**: Manage orders, inventory, customers, analytics
- **Real-time Updates**: Socket.IO for live order tracking and kitchen display
- **Authentication**: JWT-based user authentication with role-based access control

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER (FRONTEND)                      │
│                     React 18 + Vite + Tailwind CSS                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐ │
│  │  Customer Pages  │  │  Admin Pages     │  │  Auth Pages      │ │
│  │  (13 pages)      │  │  (11 pages)      │  │  (Login/Reg)     │ │
│  └────────┬─────────┘  └────────┬─────────┘  └────────┬─────────┘ │
│           │                     │                     │            │
│           └─────────────────────┼─────────────────────┘            │
│                                 │                                   │
│                    Context API (Global State)                      │
│                  AuthContext | CartContext                         │
│                                 │                                   │
│                    Axios HTTP Client (API Calls)                   │
│                                 │                                   │
│                    Socket.IO Client (Real-time)                    │
│                                 │                                   │
└─────────────────────────────────┼─────────────────────────────────┘
                                  │
                   COMMUNICATION LAYER (HTTP + WebSocket)
                                  │
        ┌───────────────────────────────────────────────────────┐
        │                                                       │
        │   http://localhost:3001/api                          │
        │   WebSocket: ws://localhost:3001                     │
        │                                                       │
        └───────────────────────────┬───────────────────────────┘
                                  │
┌─────────────────────────────────┼─────────────────────────────────┐
│                    SERVER LAYER (BACKEND)                         │
│              Express.js + Node.js on Port 3001                    │
├─────────────────────────────────┼─────────────────────────────────┤
│                                 │                                 │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  API Routes (6 Modules)                                    │  │
│  │  • Auth Routes (/api/auth)       - Login, Register        │  │
│  │  • Foods Routes (/api/foods)     - Menu management        │  │
│  │  • Orders Routes (/api/orders)   - Order processing       │  │
│  │  • Reservations (/api/reservations) - Table booking       │  │
│  │  • Reviews Routes (/api/reviews) - Ratings & feedback     │  │
│  │  • Coupons Routes (/api/coupons) - Discount codes         │  │
│  └─────────────────────┬──────────────────────────────────────┘  │
│                        │                                          │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  Middleware & Security                                     │  │
│  │  • JWT Authentication                                      │  │
│  │  • CORS Protection                                         │  │
│  │  • Rate Limiting                                           │  │
│  │  • Helmet Security Headers                                 │  │
│  │  • Error Handling                                          │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                 │                                 │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  Business Logic Layer                                      │  │
│  │  • User Management                                         │  │
│  │  • Order Processing                                        │  │
│  │  • Reservation Management                                  │  │
│  │  • Real-time Updates (Socket.IO)                           │  │
│  └─────────────────────┬──────────────────────────────────────┘  │
│                        │                                          │
└────────────────────────┼──────────────────────────────────────────┘
                         │
        ┌────────────────────────────────────┐
        │                                    │
        │   MongoDB Connection (Mongoose)    │
        │                                    │
        └────────────────┬───────────────────┘
                         │
        ┌────────────────────────────────────┐
        │                                    │
        │   DATABASE LAYER (DATA)            │
        │   MongoDB Atlas (Cloud)            │
        │   Collections:                     │
        │   • Users                          │
        │   • Foods                          │
        │   • Orders                         │
        │   • Reservations                   │
        │   • Reviews                        │
        │   • Coupons                        │
        │                                    │
        └────────────────────────────────────┘
```

---

## Technology Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Axios** - HTTP client
- **Socket.IO Client** - Real-time communication
- **React Router v6** - Navigation
- **Context API** - State management
- **TanStack Query** - Data fetching

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **Mongoose** - MongoDB ODM
- **Socket.IO** - Real-time events
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin requests
- **Multer** - File uploads

### Database
- **MongoDB Atlas** - Cloud NoSQL database
- **6 Collections** - Data models

---

## Data Flow

### 1. User Registration Flow

```
┌──────────────┐
│ User enters  │
│ details on   │
│ Register     │
│ Page         │
└──────┬───────┘
       │
       ▼
┌──────────────────────────────────────────────┐
│ Frontend: RegisterPage.jsx                   │
│ • Collects: name, email, phone, password     │
│ • Validates input                            │
│ • Calls API: POST /api/auth/register         │
└──────┬───────────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────────┐
│ Network: Axios sends HTTPS request           │
│ URL: http://localhost:3001/api/auth/register │
│ Method: POST                                 │
│ Body: {name, email, phone, password}         │
└──────┬───────────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────────┐
│ Backend: server/routes/auth.js               │
│ • Receives request                           │
│ • Validates email format                     │
│ • Hashes password with bcryptjs              │
│ • Creates user object                        │
└──────┬───────────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────────┐
│ Mongoose: User Model                         │
│ • Saves user to MongoDB                      │
│ • Generates unique user ID                   │
│ • Sets role as 'customer'                    │
│ • Records creation timestamp                 │
└──────┬───────────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────────┐
│ MongoDB Atlas                                │
│ Database: restauranthub                      │
│ Collection: users                            │
│ • Stores encrypted password                  │
│ • Stores email (unique index)                │
│ • Stores user profile data                   │
└──────┬───────────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────────┐
│ Backend: JWT Token Generation                │
│ • Creates JWT token with user ID             │
│ • Sets expiration (7 days)                   │
│ • Returns token to frontend                  │
└──────┬───────────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────────┐
│ Frontend: AuthContext                        │
│ • Receives token                             │
│ • Stores in localStorage                     │
│ • Updates global auth state                  │
│ • Redirects to dashboard                     │
└──────────────────────────────────────────────┘
```

### 2. Placing an Order Flow

```
┌─────────────────────┐
│ User selects items  │
│ adds to cart        │
│ proceeds to order   │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────────────────────────┐
│ Frontend: CartContext                   │
│ • Stores items in state                 │
│ • Calculates total                      │
│ • Shows in CartPage                     │
└──────┬──────────────────────────────────┘
       │
       ▼
┌─────────────────────────────────────────┐
│ Frontend: CheckoutPage                  │
│ • Shows delivery address form           │
│ • Calculates delivery charge            │
│ • Applies coupon if available           │
│ • Calls API: POST /api/orders           │
└──────┬──────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────────┐
│ Network: Send order data to backend          │
│ POST http://localhost:3001/api/orders        │
│ Body: {items[], address, delivery_type}     │
│ Headers: Authorization: Bearer {token}      │
└──────┬───────────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────────┐
│ Backend: server/routes/orders.js             │
│ • Verifies JWT token                         │
│ • Validates order items                      │
│ • Checks food availability                   │
│ • Calculates final price                     │
└──────┬───────────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────────┐
│ MongoDB: Order Storage                       │
│ Collection: orders                           │
│ • Generates order number (ORD00001)          │
│ • Stores: customer_id, items, total, date    │
│ • Sets status: 'Pending'                     │
└──────┬───────────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────────┐
│ Socket.IO Real-time Events                   │
│ • Backend emits: 'new-order' to admin room   │
│ • All connected admins see new order         │
│ • Kitchen Display updates instantly          │
└──────┬───────────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────────┐
│ Frontend: OrderTrackingPage                  │
│ • Shows order status (Pending → Confirmed)   │
│ • Real-time updates via Socket.IO            │
│ • Customer sees delivery progress            │
└──────────────────────────────────────────────┘
```

### 3. Admin Order Management Flow

```
┌─────────────────────────────┐
│ Admin logs in               │
│ Goes to OrdersManagement    │
└──────┬──────────────────────┘
       │
       ▼
┌───────────────────────────────────────┐
│ Frontend: OrdersManagement.jsx        │
│ • Calls API: GET /api/orders (admin)  │
│ • Shows all pending orders            │
│ • Real-time socket updates            │
└──────┬────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────┐
│ Backend: Fetches orders from MongoDB     │
│ • Queries orders with status filter      │
│ • Returns complete order details         │
│ • Includes customer & item info          │
└──────┬───────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────┐
│ Admin updates order status               │
│ Click: "Confirm Order"                   │
│ Calls: PUT /api/orders/{id}/status      │
│ Body: {status: "Confirmed"}              │
└──────┬───────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────┐
│ Backend: Updates MongoDB                 │
│ Collection: orders                       │
│ • Updates status field                   │
│ • Records timestamp                      │
│ • Validates status transition            │
└──────┬───────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────┐
│ Socket.IO Broadcasts                     │
│ Event: 'order-updated'                   │
│ • Sends to customer's order room         │
│ • Sends to admin room                    │
│ • Kitchen display updates                │
└──────┬───────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────┐
│ Customer receives real-time update       │
│ OrderTrackingPage shows new status       │
│ No need to refresh page                  │
└──────────────────────────────────────────┘
```

---

## Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  role: 'customer' | 'admin' | 'delivery',
  isActive: Boolean,
  loyaltyPoints: Number,
  totalOrders: Number,
  favoriteItems: [ObjectId],
  addresses: [{
    street: String,
    city: String,
    zipCode: String
  }],
  createdAt: Date
}
```

### Foods Collection
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  category: String,
  price: Number,
  image: String (URL),
  rating: Number,
  reviews: Number,
  isVegetarian: Boolean,
  calories: Number,
  ingredients: [String],
  isAvailable: Boolean,
  isFeatured: Boolean,
  spicyLevel: Number,
  preparationTime: Number,
  tags: [String],
  createdAt: Date
}
```

### Orders Collection
```javascript
{
  _id: ObjectId,
  orderNumber: String (e.g., 'ORD00001'),
  customer: ObjectId (ref: User),
  items: [{
    food: ObjectId (ref: Food),
    quantity: Number,
    price: Number
  }],
  subtotal: Number,
  tax: Number,
  deliveryCharge: Number,
  total: Number,
  status: 'Pending' | 'Confirmed' | 'Preparing' | 'Delivered',
  paymentStatus: 'Pending' | 'Completed' | 'Failed',
  deliveryAddress: String,
  deliveryType: 'Delivery' | 'Takeout' | 'Dine-In',
  specialInstructions: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Reservations Collection
```javascript
{
  _id: ObjectId,
  reservationNumber: String,
  name: String,
  email: String,
  phone: String,
  date: Date,
  time: String,
  numberOfGuests: Number,
  tableType: String,
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled',
  specialRequests: String,
  createdAt: Date
}
```

### Reviews Collection
```javascript
{
  _id: ObjectId,
  food: ObjectId (ref: Food),
  customer: ObjectId (ref: User),
  rating: Number (1-5),
  title: String,
  comment: String,
  images: [String],
  isApproved: Boolean,
  helpfulCount: Number,
  createdAt: Date
}
```

### Coupons Collection
```javascript
{
  _id: ObjectId,
  code: String (unique),
  discountType: 'percentage' | 'fixed',
  discountValue: Number,
  minOrderAmount: Number,
  maxUsage: Number,
  currentUsage: Number,
  validFrom: Date,
  validUntil: Date,
  isActive: Boolean,
  createdAt: Date
}
```

---

## API Endpoints Summary

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Foods
- `GET /api/foods` - List all foods
- `GET /api/foods/:id` - Get food details
- `POST /api/foods` - Create food (admin)
- `PUT /api/foods/:id` - Update food (admin)

### Orders
- `GET /api/orders` - Get all orders (admin)
- `POST /api/orders` - Create order
- `GET /api/orders/my-orders` - Get my orders
- `PUT /api/orders/:id/status` - Update status (admin)

### Reservations
- `GET /api/reservations` - Get all (admin)
- `POST /api/reservations` - Create reservation
- `PUT /api/reservations/:id/status` - Update status (admin)

### Reviews
- `GET /api/reviews` - Get reviews
- `POST /api/reviews` - Create review
- `PUT /api/reviews/:id` - Update review

### Coupons
- `GET /api/coupons` - List coupons
- `POST /api/coupons/validate` - Validate coupon code

---

## Frontend Structure

```
src/
├── pages/
│   ├── customer/
│   │   ├── HomePage.jsx
│   │   ├── MenuPage.jsx
│   │   ├── CartPage.jsx
│   │   ├── CheckoutPage.jsx
│   │   ├── OrderTrackingPage.jsx
│   │   ├── ReservationPage.jsx
│   │   └── ... (10+ more pages)
│   ├── admin/
│   │   ├── AdminDashboard.jsx
│   │   ├── OrdersManagement.jsx
│   │   ├── MenuManagement.jsx
│   │   ├── KitchenDisplay.jsx
│   │   └── ... (8+ more pages)
│   └── auth/
│       ├── LoginPage.jsx
│       └── RegisterPage.jsx
├── components/
│   ├── common/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ErrorBoundary.jsx
│   │   └── Chatbot.jsx
│   ├── admin/
│   │   ├── AdminSidebar.jsx
│   │   └── AdminTopbar.jsx
│   └── ... (other components)
├── context/
│   ├── AuthContext.jsx
│   └── CartContext.jsx
├── utils/
│   ├── api.js (Axios client)
│   └── helpers.js
├── layouts/
│   ├── CustomerLayout.jsx
│   └── AdminLayout.jsx
├── App.jsx
└── main.jsx
```

---

## Backend Structure

```
server/
├── server-v2.js (Main server file)
├── server-mock.js (Mock server for testing)
├── db.js (MongoDB connection)
├── seed.js (Database seeding)
├── routes/
│   ├── auth.js
│   ├── foods.js
│   ├── orders.js
│   ├── reservations.js
│   ├── reviews.js
│   ├── coupons.js
│   └── users.js
├── models/
│   ├── User.js
│   ├── Food.js
│   ├── Order.js
│   ├── Reservation.js
│   ├── Review.js
│   └── Coupon.js
├── middleware/
│   └── auth.js (JWT verification)
└── uploads/ (File storage)
```

---

## How Components Work Together

### 1. Authentication Flow

```
RegisterPage.jsx
    ↓ (collects user data)
axios.post('/api/auth/register')
    ↓ (sends to backend)
server/routes/auth.js
    ↓ (validates & hashes password)
User.create() (Mongoose)
    ↓ (saves to MongoDB)
JWT Token Generated
    ↓ (returned to frontend)
AuthContext.jsx
    ↓ (saves token & user state)
Redirect to Dashboard
```

### 2. Cart & Order Management
```
CartPage.jsx (Add items)
    ↓
CartContext (Stores items in state)
    ↓
CheckoutPage.jsx (Enters address)
    ↓
axios.post('/api/orders')
    ↓
server/routes/orders.js
    ↓
Order.create() (MongoDB)
    ↓
Socket.IO emits to admin room
    ↓
AdminOrdersManagement.jsx (Updates in real-time)
    ↓
OrderTrackingPage.jsx (Customer sees update)
```

### 3. Real-time Updates via Socket.IO
```
Admin updates order status
    ↓
axios.put('/api/orders/:id/status')
    ↓
Backend receives & updates MongoDB
    ↓
io.to('admin-room').emit('order-updated')
io.to(`order-${orderId}`).emit('order-updated')
    ↓
Kitchen Display updates instantly
Admin sees confirmation
Customer sees tracking update
```

---

## Complete User Journey

### Customer Journey (From Start to Finish)

#### Step 1: Registration
1. Visit http://localhost:5174
2. Click "Create Account"
3. Enter details: name, email, phone, password
4. Frontend validates input
5. Axios sends to `POST /api/auth/register`
6. Backend hashes password with bcryptjs
7. MongoDB stores new user
8. JWT token returned to frontend
9. AuthContext saves token & user
10. Redirected to dashboard

#### Step 2: Browse Menu
1. Customer goes to MenuPage
2. Frontend calls `GET /api/foods`
3. Backend queries MongoDB Foods collection
4. Returns list of available items
5. Displays with Framer Motion animations
6. Tailwind CSS responsive layout

#### Step 3: Add to Cart
1. Click food item → FoodDetailsPage opens
2. Select quantity, read description
3. Click "Add to Cart"
4. CartContext updates state
5. Cart count updates in navbar
6. Data stored in localStorage

#### Step 4: Checkout
1. Go to CartPage
2. Review items & total
3. Click "Proceed to Checkout"
4. Enter delivery address
5. Apply coupon if available
6. Frontend calls `POST /api/orders`
7. Backend creates order in MongoDB
8. Gets order number (ORD00001, etc.)
9. Socket.IO emits to admin room
10. JWT token sent with request for authorization

#### Step 5: Real-time Order Tracking
1. Redirected to OrderTrackingPage
2. Shows "Pending" status
3. WebSocket listens for updates
4. Admin updates status → Socket.IO broadcasts
5. Page updates instantly (no page refresh needed)
6. Customer sees: Pending → Confirmed → Cooking → Out for Delivery → Delivered

---

### Admin Journey (From Start to Finish)

#### Step 1: Admin Login
1. Go to http://localhost:5174/login
2. Enter admin@restauranthub.com / admin123
3. Frontend validates & sends to backend
4. Backend verifies password (bcryptjs compare)
5. JWT token created & returned
6. AuthContext stores admin user with role='admin'
7. Redirected to `/admin/dashboard`

#### Step 2: View Orders
1. Click "Orders" in sidebar
2. Frontend calls `GET /api/orders` (only works with admin role)
3. Backend checks JWT & verifies admin role
4. Returns all pending orders from MongoDB
5. Socket.IO connects to admin room
6. New orders appear instantly without refresh

#### Step 3: Update Order Status
1. See new order in list
2. Click "Confirm" button
3. Frontend calls `PUT /api/orders/:id/status`
4. Backend updates MongoDB status field
5. Socket.IO broadcasts 'order-updated' event
6. Sends to: admin room + customer's order room
7. Kitchen Display updates instantly
8. Customer sees tracking update
9. Delivery status updates if assigned

#### Step 4: Manage Menu
1. Click "Menu" in sidebar
2. See all food items from MongoDB
3. Can add new food
4. Can edit existing food
5. Can delete food (removes from inventory)
6. Changes sync across all customers' pages

#### Step 5: View Analytics
1. Go to Reports/Dashboard
2. Fetches data from MongoDB
3. Processes aggregations (total revenue, top items, etc.)
4. Displays in charts (using Recharts)
5. Shows real-time data

---

## How Frontend Communicates with Backend

### 1. HTTP Requests (Axios)
```javascript
// Example: Login
const response = await axios.post(
  'http://localhost:3001/api/auth/login',
  { email, password },
  {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}` // If user already logged in
    }
  }
)

// Response: { token, user: { id, name, email, role } }
```

### 2. WebSocket Connection (Socket.IO)
```javascript
// Client connects to server
const socket = io('http://localhost:3001')

// Listen for order updates
socket.on('order-updated', (orderData) => {
  setOrderStatus(orderData.status)
  updateUI()
})

// Admin joins room
socket.emit('join-admin', null)

// Backend broadcasts
io.to('admin-room').emit('order-updated', orderData)
```

### 3. Authentication Flow
```
Browser (Frontend)
    ↓ User enters credentials
    ↓ Axios sends POST /api/auth/login
Backend (Server)
    ↓ Receives login request
    ↓ Queries MongoDB for user
    ↓ Compares password (bcryptjs)
    ↓ If valid, generates JWT token
    ↓ Returns { token, user }
Frontend (Browser)
    ↓ Receives token
    ↓ Stores in localStorage
    ↓ Adds to all future requests: Authorization: Bearer {token}
    ↓ Updates AuthContext (global state)
Backend (Server)
    ↓ For protected routes:
    ↓ Reads Authorization header
    ↓ Verifies JWT token
    ↓ Allows/denies access based on role
```

---

## How Backend Communicates with Database

### 1. Mongoose Connection
```javascript
// server/db.js
mongoose.connect(MONGODB_URI, options)
// Connects to MongoDB Atlas using connection string
```

### 2. Creating Data
```javascript
// server/routes/auth.js
const user = await User.create({
  name, email, password, phone, role: 'customer'
})
// Mongoose saves to MongoDB users collection
```

### 3. Reading Data
```javascript
// server/routes/foods.js
const foods = await Food.find({ isAvailable: true })
// Mongoose queries MongoDB foods collection
```

### 4. Updating Data
```javascript
// server/routes/orders.js
await Order.findByIdAndUpdate(
  orderId,
  { status: 'Confirmed' },
  { new: true }
)
// Mongoose updates MongoDB orders collection
```

### 5. Deleting Data
```javascript
// server/routes/foods.js
await Food.findByIdAndDelete(foodId)
// Mongoose deletes from MongoDB foods collection
```

---

## Request/Response Cycle Example

### Placing an Order
```
Frontend (HTTP Request)
POST http://localhost:3001/api/orders
Headers: {
  'Authorization': 'Bearer eyJhbGc...',
  'Content-Type': 'application/json'
}
Body: {
  "items": [
    { "foodId": "123", "quantity": 2 },
    { "foodId": "456", "quantity": 1 }
  ],
  "deliveryAddress": "123 Main St",
  "deliveryType": "Delivery"
}
    ↓
Backend (Processing)
1. Middleware: Verify JWT token
2. Routes: Extract user ID from token
3. Validation: Check all items exist & in stock
4. Create order in MongoDB
5. Socket.IO: Broadcast to admin
6. Response with order details
    ↓
Backend (Response)
Status: 201 Created
{
  "success": true,
  "order": {
    "_id": "64a2f...",
    "orderNumber": "ORD00001",
    "status": "Pending",
    "total": 450.50,
    "createdAt": "2024-07-18T..."
  }
}
    ↓
Frontend (Handling)
1. Receive response
2. Save order ID in state
3. Socket.IO joins room: `order-${orderId}`
4. Redirect to OrderTrackingPage
5. Render status updates in real-time
```

---

## Security & Authentication Flow

```
User Details
    ↓ (not sent as plain text)
HTTPS Encrypted Request
    ↓
Backend: Password hashed with bcryptjs
    ↓ (stored password is encrypted)
MongoDB: Hashed password stored
    ↓
JWT Token generated (expires in 7 days)
    ↓
Token sent to frontend
    ↓
Frontend stores in localStorage
    ↓
All future requests include: Authorization: Bearer {token}
    ↓
Backend verifies token signature
    ↓
If valid → Process request
If invalid → 401 Unauthorized
    ↓
Token expired → Auto logout → Redirect to login
```

---

## Summary

### Three Main Layers

1. **Frontend (Port 5174)**
   - React pages for customer & admin
   - Axios for HTTP requests
   - Socket.IO for real-time
   - Context API for global state
   - Tailwind CSS for styling

2. **Backend (Port 3001)**
   - Express.js server
   - 6 route modules (Auth, Foods, Orders, Reservations, Reviews, Coupons)
   - JWT authentication
   - Mongoose for database queries
   - Socket.IO for real-time events

3. **Database (MongoDB Atlas)**
   - 6 collections (Users, Foods, Orders, Reservations, Reviews, Coupons)
   - Cloud-based, no local setup
   - Automatic backups
   - Scalable & secure

### Data Flow Summary

1. User interacts with frontend
2. Frontend sends HTTP request with data
3. Backend receives, validates, processes
4. Mongoose queries/updates MongoDB
5. Backend returns response
6. Frontend updates UI
7. Socket.IO broadcasts real-time updates
8. All connected clients see changes instantly

### Key Technologies

- **React** - Frontend UI
- **Axios** - HTTP communication
- **Socket.IO** - Real-time events
- **Express** - Backend framework
- **Mongoose** - MongoDB ORM
- **JWT** - Secure authentication
- **Bcryptjs** - Password encryption
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations

### Running Locally

```bash
# Frontend
npm run dev  # Runs on http://localhost:5174

# Backend
npm run server:dev  # Runs on http://localhost:3001

# Database
# Already hosted on MongoDB Atlas (cloud)
```

---

**This is a complete, production-ready restaurant management system with secure authentication, real-time updates, and scalable architecture!** 🚀
