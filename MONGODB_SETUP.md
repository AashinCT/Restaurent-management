# MongoDB Setup Guide

Your RestaurantHub server is now connected to MongoDB Atlas!

## ✅ MongoDB Connection Details

### Connection String Added to `.env`
```
MONGODB_URI=mongodb+srv://aashinchristopherthampi_db_user:ast@restaurent.vggcs0b.mongodb.net/restauranthub
DB_NAME=restauranthub
```

## 🗄️ Installed Models

### 1. **Food Model** (`server/models/Food.js`)
Stores restaurant menu items:
```javascript
{
  name: String,
  description: String,
  category: ['Appetizers', 'Main Course', 'Desserts', 'Beverages', 'Soups', 'Salads'],
  price: Number,
  image: String,
  rating: Number (0-5),
  reviews: Number,
  isVegetarian: Boolean,
  calories: Number,
  ingredients: [String],
  isAvailable: Boolean,
  preparationTime: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### 2. **Order Model** (`server/models/Order.js`)
Stores customer orders:
```javascript
{
  orderNumber: String (auto-generated: ORD00001),
  customer: {
    name, email, phone, address
  },
  items: [{
    foodId, name, quantity, price
  }],
  subtotal: Number,
  tax: Number,
  deliveryCharge: Number,
  total: Number,
  status: ['Pending', 'Confirmed', 'Preparing', 'Cooking', 'Packed', 'Out for Delivery', 'Delivered', 'Cancelled'],
  paymentStatus: ['Pending', 'Completed', 'Failed', 'Refunded'],
  paymentMethod: String,
  deliveryType: String,
  specialInstructions: String,
  estimatedDeliveryTime: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### 3. **Reservation Model** (`server/models/Reservation.js`)
Stores table reservations:
```javascript
{
  reservationNumber: String (auto-generated: RES00001),
  customer: {
    name, email, phone
  },
  date: Date,
  time: String,
  numberOfGuests: Number,
  tableNumber: String,
  status: ['Pending', 'Confirmed', 'Cancelled', 'Completed'],
  specialRequests: String,
  occasion: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🚀 API Endpoints (Now Using MongoDB)

### Foods
```
GET    /api/foods              - Get all available foods
GET    /api/foods/:id          - Get food by ID
POST   /api/foods              - Create food (admin)
PUT    /api/foods/:id          - Update food (admin)
DELETE /api/foods/:id          - Delete food (admin)
```

### Orders
```
GET    /api/orders             - Get all orders
POST   /api/orders             - Create order
GET    /api/orders/:id         - Get order by ID
PUT    /api/orders/:id         - Update order status
```

### Reservations
```
GET    /api/reservations       - Get all reservations
POST   /api/reservations       - Create reservation
GET    /api/reservations/:id   - Get reservation by ID
PUT    /api/reservations/:id   - Update reservation
```

## 🧪 Test MongoDB Connection

### 1. Start the Server

```bash
npm run server:dev
```

You should see:
```
🔗 Connecting to MongoDB...
✅ Connected to MongoDB successfully!
📦 Database: restauranthub
```

### 2. Test Endpoints

**Get Foods:**
```bash
curl http://localhost:3000/api/foods
```

**Create Food:**
```bash
curl -X POST http://localhost:3000/api/foods \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Premium Steak",
    "category": "Main Course",
    "price": 45,
    "rating": 4.8,
    "isVegetarian": false
  }'
```

**Create Order:**
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customer": {
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1234567890",
      "address": "123 Main St"
    },
    "items": [{
      "foodId": "ObjectId",
      "name": "Premium Steak",
      "quantity": 2,
      "price": 45
    }],
    "subtotal": 90,
    "total": 100,
    "deliveryType": "Delivery"
  }'
```

**Create Reservation:**
```bash
curl -X POST http://localhost:3000/api/reservations \
  -H "Content-Type: application/json" \
  -d '{
    "customer": {
      "name": "Jane Smith",
      "email": "jane@example.com",
      "phone": "+1987654321"
    },
    "date": "2024-02-15",
    "time": "19:00",
    "numberOfGuests": 4,
    "specialRequests": "Window table please"
  }'
```

## 📊 Database Structure

Your MongoDB database has 3 main collections:

1. **foods** - Menu items (1000+ documents recommended)
2. **orders** - Customer orders (automatically numbered)
3. **reservations** - Table reservations (auto-numbered)

## 🔐 Security Notes

### Your Connection String is in .env
- ✅ Stored in `.env` (git-ignored)
- ✅ Not exposed in frontend code
- ✅ Never commit `.env` to git
- ✅ Use `.env.example` as template for others

### Protect Your Credentials
- ❌ Don't share MongoDB URI publicly
- ❌ Don't commit `.env` file
- ❌ Change password if exposed
- ✅ Use environment variables only

## 🔄 Frontend Integration

### Use API Utilities

Update `src/utils/api.js`:

```javascript
const API_URL = 'http://localhost:3000'

export const api = {
  // Fetch foods from MongoDB
  async getFoods() {
    const response = await fetch(`${API_URL}/api/foods`)
    return response.json()
  },

  // Create order in MongoDB
  async createOrder(orderData) {
    const response = await fetch(`${API_URL}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    })
    return response.json()
  },

  // Create reservation in MongoDB
  async createReservation(reservationData) {
    const response = await fetch(`${API_URL}/api/reservations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reservationData)
    })
    return response.json()
  }
}
```

## 🎯 Next Steps

### 1. Seed Initial Data

Add sample foods to MongoDB:

```bash
# Run this in the server console
curl -X POST http://localhost:3000/api/foods \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Premium Steak",
    "description": "Grade A beef steak",
    "category": "Main Course",
    "price": 45,
    "rating": 4.8,
    "isVegetarian": false,
    "calories": 450
  }'
```

### 2. Test Full Flow

1. Create food items
2. Create orders referencing foods
3. Create reservations
4. Fetch and display data on frontend

### 3. Monitor MongoDB Atlas

View your data in [MongoDB Atlas](https://cloud.mongodb.com):
1. Go to your cluster
2. Click "Collections"
3. View `foods`, `orders`, `reservations`

## 🚨 Troubleshooting

### Connection Error

**Error:** "MONGODB_URI not found in .env file"

**Solution:** Check `.env` file has:
```env
MONGODB_URI=mongodb+srv://aashinchristopherthampi_db_user:ast@restaurent.vggcs0b.mongodb.net/restauranthub
```

### Network Error

**Error:** "Failed to connect to MongoDB"

**Solution:**
1. Check internet connection
2. Verify MongoDB Atlas cluster is running
3. Check IP whitelist allows your IP
4. Verify username/password are correct

### Duplicate Key Error

**Error:** "E11000 duplicate key error"

**Solution:** Order/Reservation numbers are auto-generated. If you have duplicate errors, reset the database or check for existing data with same number.

## 📈 Performance Tips

### Indexing

The server automatically creates indexes on frequently queried fields:
- `Food.isAvailable`
- `Order.status`
- `Reservation.date`

### Queries

For better performance:
```javascript
// Good - uses index
await Food.find({ isAvailable: true })

// Less efficient - full scan
await Food.find({ price: { $gt: 40 } })
```

## 📚 MongoDB Resources

- [MongoDB Documentation](https://docs.mongodb.com)
- [Mongoose Documentation](https://mongoosejs.com)
- [MongoDB Atlas](https://cloud.mongodb.com)
- [Best Practices](https://docs.mongodb.com/manual/core/data-model-design/)

## 🎉 You're Ready!

Your RestaurantHub now has:

✅ MongoDB Atlas connection
✅ 3 data models (Food, Order, Reservation)
✅ Full CRUD API endpoints
✅ Data persistence
✅ Auto-generated IDs
✅ Timestamp tracking

Start using it:

```bash
npm start
```

Visit:
- Frontend: http://localhost:5173
- API: http://localhost:3000/api

---

**MongoDB Connected** ✅  
**Mongoose Models Ready** ✅  
**API Endpoints Active** ✅  

Happy coding! 🚀
