# RestaurantHub API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### 1. Register User
**POST** `/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1234567890",
  "role": "customer"  // Optional: customer, admin, delivery
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer"
  }
}
```

### 2. Login User
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer",
    "phone": "+1234567890"
  }
}
```

### 3. Get Current User Profile
**GET** `/auth/me` *(Protected)*

**Response:**
```json
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "role": "customer",
    "profileImage": "image-url",
    "favoriteItems": [],
    "loyaltyPoints": 150,
    "totalOrders": 5,
    "totalSpent": 250.50
  }
}
```

### 4. Update Profile
**PUT** `/auth/profile` *(Protected)*

**Request Body:**
```json
{
  "name": "Jane Doe",
  "phone": "+0987654321",
  "address": "123 Main St"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "user": { /* updated user object */ }
}
```

### 5. Add to Favorites
**POST** `/auth/favorites/:foodId` *(Protected)*

**Response:**
```json
{
  "success": true,
  "message": "Added to favorites",
  "user": { /* updated user object */ }
}
```

### 6. Remove from Favorites
**DELETE** `/auth/favorites/:foodId` *(Protected)*

**Response:**
```json
{
  "success": true,
  "message": "Removed from favorites",
  "user": { /* updated user object */ }
}
```

### 7. Add Delivery Address
**POST** `/auth/addresses` *(Protected)*

**Request Body:**
```json
{
  "label": "Home",
  "street": "123 Main Street",
  "city": "New York",
  "state": "NY",
  "zipCode": "10001",
  "isDefault": true
}
```

**Response:**
```json
{
  "success": true,
  "message": "Address added successfully",
  "user": { /* updated user object */ }
}
```

---

## Food Endpoints

### 1. Get All Foods
**GET** `/foods`

**Query Parameters:**
- `category` - Filter by category (optional)
- `search` - Search by name or description (optional)
- `sortBy` - Sort option: price-low, price-high, rating, newest (optional)

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Margherita Pizza",
    "description": "Classic Italian pizza",
    "category": "Main Course",
    "price": 12.99,
    "image": "image-url",
    "rating": 4.5,
    "reviews": 23,
    "isVegetarian": true,
    "calories": 250,
    "ingredients": ["tomato", "mozzarella", "basil"],
    "isAvailable": true,
    "preparationTime": 30
  }
]
```

### 2. Get Single Food
**GET** `/foods/:id`

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Margherita Pizza",
  "description": "Classic Italian pizza",
  "category": "Main Course",
  "price": 12.99,
  "image": "image-url",
  "rating": 4.5,
  "reviews": 23,
  "isVegetarian": true,
  "calories": 250,
  "ingredients": ["tomato", "mozzarella", "basil"],
  "isAvailable": true,
  "preparationTime": 30
}
```

### 3. Get Categories
**GET** `/foods/categories/list`

**Response:**
```json
{
  "categories": ["Appetizers", "Main Course", "Desserts", "Beverages", "Soups", "Salads"]
}
```

### 4. Get Featured Foods
**GET** `/foods/featured/list`

**Response:**
```json
[
  { /* food objects */ }
]
```

### 5. Create Food *(Admin Only)*
**POST** `/foods` *(Protected, Admin)*

**Request Body:**
```json
{
  "name": "Margherita Pizza",
  "description": "Classic Italian pizza",
  "category": "Main Course",
  "price": 12.99,
  "image": "image-url",
  "isVegetarian": true,
  "calories": 250,
  "ingredients": ["tomato", "mozzarella", "basil"],
  "isAvailable": true,
  "preparationTime": 30
}
```

**Response:**
```json
{
  "success": true,
  "message": "Food item created",
  "food": { /* food object */ }
}
```

### 6. Update Food *(Admin Only)*
**PUT** `/foods/:id` *(Protected, Admin)*

**Request Body:** Same as create

**Response:**
```json
{
  "success": true,
  "message": "Food item updated",
  "food": { /* updated food object */ }
}
```

### 7. Delete Food *(Admin Only)*
**DELETE** `/foods/:id` *(Protected, Admin)*

**Response:**
```json
{
  "success": true,
  "message": "Food item deleted"
}
```

---

## Order Endpoints

### 1. Get All Orders *(Admin Only)*
**GET** `/orders` *(Protected, Admin)*

**Query Parameters:**
- `status` - Filter by status (optional): Pending, Confirmed, Preparing, Cooking, Packed, Out for Delivery, Delivered, Cancelled
- `dateFrom` - Filter from date (optional)
- `dateTo` - Filter to date (optional)

**Response:**
```json
{
  "success": true,
  "orders": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "orderNumber": "ORD00001",
      "customer": {
        "name": "John Doe",
        "email": "john@example.com",
        "phone": "+1234567890",
        "address": "123 Main St"
      },
      "items": [
        {
          "foodId": "507f1f77bcf86cd799439012",
          "name": "Pizza",
          "quantity": 2,
          "price": 12.99
        }
      ],
      "subtotal": 25.98,
      "tax": 2.08,
      "deliveryCharge": 5,
      "total": 33.06,
      "status": "Pending",
      "paymentStatus": "Pending",
      "paymentMethod": "Credit Card",
      "deliveryType": "Delivery",
      "specialInstructions": "No onions",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "stats": {
    "total": 25,
    "totalRevenue": 825.50,
    "statusCounts": {
      "pending": 5,
      "confirmed": 3,
      "preparing": 2,
      "completed": 10,
      "cancelled": 1
    }
  }
}
```

### 2. Get User's Orders *(Protected)*
**GET** `/orders/my-orders` *(Protected, Customer)*

**Response:**
```json
{
  "success": true,
  "orders": [ /* user's orders */ ]
}
```

### 3. Get Single Order *(Protected)*
**GET** `/orders/:id` *(Protected)*

**Response:**
```json
{
  "success": true,
  "order": { /* order object */ }
}
```

### 4. Create Order
**POST** `/orders`

**Request Body:**
```json
{
  "customer": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "address": "123 Main St"
  },
  "items": [
    {
      "foodId": "507f1f77bcf86cd799439012",
      "name": "Pizza",
      "quantity": 2,
      "price": 12.99
    }
  ],
  "subtotal": 25.98,
  "tax": 2.08,
  "deliveryCharge": 5,
  "paymentMethod": "Credit Card",
  "deliveryType": "Delivery",
  "specialInstructions": "No onions"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Order created successfully",
  "order": { /* order object */ }
}
```

### 5. Update Order Status *(Admin Only)*
**PUT** `/orders/:id/status` *(Protected, Admin)*

**Request Body:**
```json
{
  "status": "Confirmed"  // Pending, Confirmed, Preparing, Cooking, Packed, Out for Delivery, Delivered, Cancelled
}
```

**Response:**
```json
{
  "success": true,
  "message": "Order status updated",
  "order": { /* updated order object */ }
}
```

### 6. Update Payment Status *(Admin Only)*
**PUT** `/orders/:id/payment-status` *(Protected, Admin)*

**Request Body:**
```json
{
  "paymentStatus": "Completed"  // Pending, Completed, Failed, Refunded
}
```

**Response:**
```json
{
  "success": true,
  "message": "Payment status updated",
  "order": { /* updated order object */ }
}
```

### 7. Cancel Order *(Protected)*
**PUT** `/orders/:id/cancel` *(Protected)*

**Response:**
```json
{
  "success": true,
  "message": "Order cancelled successfully",
  "order": { /* updated order object */ }
}
```

### 8. Get Order Analytics *(Admin Only)*
**GET** `/orders/analytics/summary` *(Protected, Admin)*

**Response:**
```json
{
  "success": true,
  "analytics": {
    "totalOrders": 150,
    "recentOrders": 25,
    "totalRevenue": 3750.50,
    "recentRevenue": 625.25,
    "averageOrderValue": 25.00
  }
}
```

---

## Reservation Endpoints

### 1. Get All Reservations *(Admin Only)*
**GET** `/reservations` *(Protected, Admin)*

**Query Parameters:**
- `status` - Filter by status (optional)
- `dateFrom` - Filter from date (optional)
- `dateTo` - Filter to date (optional)

**Response:**
```json
{
  "success": true,
  "reservations": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "reservationNumber": "RES00001",
      "customer": {
        "name": "John Doe",
        "email": "john@example.com",
        "phone": "+1234567890"
      },
      "date": "2024-02-15T00:00:00Z",
      "time": "19:00",
      "numberOfGuests": 4,
      "tableNumber": "T5",
      "status": "Confirmed",
      "specialRequests": "Window seat",
      "occasion": "Anniversary",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "stats": {
    "total": 50,
    "totalGuests": 200,
    "statusCounts": {
      "pending": 5,
      "confirmed": 35,
      "cancelled": 5,
      "completed": 5
    }
  }
}
```

### 2. Get User's Reservations *(Protected)*
**GET** `/reservations/my-reservations` *(Protected, Customer)*

**Response:**
```json
{
  "success": true,
  "reservations": [ /* user's reservations */ ]
}
```

### 3. Get Available Time Slots
**GET** `/reservations/available-slots/:date`

**Parameters:**
- `date` - Date in YYYY-MM-DD format

**Response:**
```json
{
  "success": true,
  "date": "2024-02-15",
  "availableSlots": ["17:00", "17:30", "18:00", "18:30", "19:00"],
  "bookedSlots": ["19:30", "20:00"]
}
```

### 4. Get Single Reservation *(Protected)*
**GET** `/reservations/:id` *(Protected)*

**Response:**
```json
{
  "success": true,
  "reservation": { /* reservation object */ }
}
```

### 5. Create Reservation
**POST** `/reservations`

**Request Body:**
```json
{
  "customer": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890"
  },
  "date": "2024-02-15",
  "time": "19:00",
  "numberOfGuests": 4,
  "tableNumber": "T5",
  "specialRequests": "Window seat",
  "occasion": "Anniversary"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Reservation created successfully",
  "reservation": { /* reservation object */ }
}
```

### 6. Update Reservation *(Protected)*
**PUT** `/reservations/:id` *(Protected)*

**Request Body:**
```json
{
  "date": "2024-02-16",
  "time": "20:00",
  "numberOfGuests": 6,
  "specialRequests": "Corner table"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Reservation updated successfully",
  "reservation": { /* updated reservation object */ }
}
```

### 7. Cancel Reservation *(Protected)*
**PUT** `/reservations/:id/cancel` *(Protected)*

**Response:**
```json
{
  "success": true,
  "message": "Reservation cancelled successfully",
  "reservation": { /* updated reservation object */ }
}
```

### 8. Update Reservation Status *(Admin Only)*
**PUT** `/reservations/:id/status` *(Protected, Admin)*

**Request Body:**
```json
{
  "status": "Confirmed"  // Pending, Confirmed, Cancelled, Completed
}
```

**Response:**
```json
{
  "success": true,
  "message": "Reservation status updated",
  "reservation": { /* updated reservation object */ }
}
```

### 9. Get Reservation Analytics *(Admin Only)*
**GET** `/reservations/analytics/summary` *(Protected, Admin)*

**Response:**
```json
{
  "success": true,
  "analytics": {
    "totalReservations": 150,
    "recentReservations": 25,
    "totalGuests": 600,
    "recentGuests": 100,
    "averageGuestsPerReservation": 4.0
  }
}
```

---

## Review Endpoints

### 1. Get All Approved Reviews
**GET** `/reviews`

**Query Parameters:**
- `foodId` - Filter by food (optional)
- `sortBy` - Sort option: recent, helpful, rating-high, rating-low (optional)

**Response:**
```json
{
  "success": true,
  "reviews": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "food": {
        "_id": "507f1f77bcf86cd799439012",
        "name": "Margherita Pizza",
        "image": "image-url"
      },
      "user": {
        "_id": "507f1f77bcf86cd799439013",
        "name": "John Doe",
        "profileImage": "image-url"
      },
      "rating": 5,
      "title": "Amazing Pizza!",
      "comment": "Best pizza I've ever had. Highly recommend!",
      "images": ["image-url1", "image-url2"],
      "isApproved": true,
      "helpfulCount": 15,
      "unhelpfulCount": 1,
      "verifiedPurchase": true,
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### 2. Get Reviews for Specific Food
**GET** `/reviews/food/:foodId`

**Response:**
```json
{
  "success": true,
  "reviews": [ /* food reviews */ ],
  "stats": {
    "totalReviews": 23,
    "averageRating": "4.5",
    "ratingDistribution": {
      "5": 15,
      "4": 5,
      "3": 2,
      "2": 1,
      "1": 0
    }
  }
}
```

### 3. Get Single Review
**GET** `/reviews/:id`

**Response:**
```json
{
  "success": true,
  "review": { /* review object */ }
}
```

### 4. Create Review *(Protected)*
**POST** `/reviews` *(Protected)*

**Request Body:**
```json
{
  "foodId": "507f1f77bcf86cd799439012",
  "rating": 5,
  "title": "Amazing Pizza!",
  "comment": "Best pizza I've ever had. Highly recommend!",
  "images": ["image-url1", "image-url2"]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Review submitted successfully. Pending admin approval.",
  "review": { /* review object */ }
}
```

### 5. Update Review *(Protected)*
**PUT** `/reviews/:id` *(Protected)*

**Request Body:**
```json
{
  "rating": 4,
  "title": "Good Pizza",
  "comment": "Great taste and quality",
  "images": ["image-url1"]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Review updated successfully",
  "review": { /* updated review object */ }
}
```

### 6. Delete Review *(Protected)*
**DELETE** `/reviews/:id` *(Protected)*

**Response:**
```json
{
  "success": true,
  "message": "Review deleted successfully"
}
```

### 7. Mark Review as Helpful
**PUT** `/reviews/:id/helpful`

**Response:**
```json
{
  "success": true,
  "message": "Review marked as helpful",
  "review": { /* updated review object */ }
}
```

### 8. Mark Review as Unhelpful
**PUT** `/reviews/:id/unhelpful`

**Response:**
```json
{
  "success": true,
  "message": "Review marked as unhelpful",
  "review": { /* updated review object */ }
}
```

### 9. Get Pending Reviews *(Admin Only)*
**GET** `/reviews/admin/pending` *(Protected, Admin)*

**Response:**
```json
{
  "success": true,
  "reviews": [ /* pending reviews */ ],
  "count": 5
}
```

### 10. Approve Review *(Admin Only)*
**PUT** `/reviews/admin/:id/approve` *(Protected, Admin)*

**Response:**
```json
{
  "success": true,
  "message": "Review approved successfully",
  "review": { /* updated review object */ }
}
```

### 11. Reject Review *(Admin Only)*
**PUT** `/reviews/admin/:id/reject` *(Protected, Admin)*

**Response:**
```json
{
  "success": true,
  "message": "Review rejected successfully"
}
```

---

## File Upload Endpoints

### 1. Upload Single File
**POST** `/upload`

**Request:**
- Form-data with key `file` containing the file

**Response:**
```json
{
  "success": true,
  "message": "File uploaded successfully",
  "file": {
    "filename": "file-1234567890.png",
    "originalname": "image.png",
    "path": "/uploads/file-1234567890.png",
    "size": 102400,
    "mimetype": "image/png"
  }
}
```

### 2. Upload Multiple Files
**POST** `/upload-multiple`

**Request:**
- Form-data with key `files` containing multiple files (max 10)

**Response:**
```json
{
  "success": true,
  "message": "3 files uploaded successfully",
  "files": [ /* array of file objects */ ]
}
```

### 3. Get File List
**GET** `/files`

**Response:**
```json
{
  "success": true,
  "files": [
    {
      "filename": "file-1234567890.png",
      "path": "/uploads/file-1234567890.png",
      "size": 102400
    }
  ]
}
```

### 4. Delete File
**DELETE** `/files/:filename`

**Response:**
```json
{
  "success": true,
  "message": "File deleted successfully"
}
```

---

## Status Codes

- **200** - Success
- **201** - Created
- **400** - Bad Request
- **401** - Unauthorized
- **403** - Forbidden
- **404** - Not Found
- **500** - Internal Server Error

---

## Error Response Format

```json
{
  "error": "Error message describing what went wrong"
}
```

---

## JWT Token Format

The JWT token contains the following payload:
```json
{
  "userId": "507f1f77bcf86cd799439011",
  "role": "customer",
  "iat": 1642261200,
  "exp": 1642866000
}
```

Token expires in 7 days (configurable via JWT_EXPIRES_IN in .env)

---

## Quick Start Examples

### Example 1: Register and Login
```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "+1234567890"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Example 2: Create an Order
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
    "items": [
      {
        "foodId": "507f1f77bcf86cd799439012",
        "name": "Pizza",
        "quantity": 2,
        "price": 12.99
      }
    ],
    "subtotal": 25.98,
    "tax": 2.08,
    "deliveryCharge": 5,
    "paymentMethod": "Credit Card",
    "deliveryType": "Delivery"
  }'
```

### Example 3: Create a Reservation
```bash
curl -X POST http://localhost:3000/api/reservations \
  -H "Content-Type: application/json" \
  -d '{
    "customer": {
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1234567890"
    },
    "date": "2024-02-15",
    "time": "19:00",
    "numberOfGuests": 4,
    "specialRequests": "Window seat"
  }'
```

---

## Configuration

All API endpoints can be configured via environment variables in `.env` file:

- `PORT` - Server port (default: 3000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT signing secret
- `JWT_EXPIRES_IN` - Token expiration time (default: 7d)
- `CORS_ORIGIN` - CORS origin (default: http://localhost:5173)
- `MAX_FILE_SIZE` - Maximum file upload size (default: 50MB)

---

## Support

For issues or questions, please refer to the project documentation or contact the development team.
