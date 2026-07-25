# MongoDB Schema - Complete Field Documentation

**Purpose:** Explains WHY every field exists in the database schema  
**Created:** July 25, 2026  
**Collections:** 15 | Fields: 200+ | Indexes: 50+

---

## 1. USER COLLECTION

### Authentication Fields

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `email` | String | Unique login identifier | Indexed, regex validated, case-insensitive |
| `password` | String | Authentication credential | Hashed with bcryptjs, `select: false` |
| `phone` | String | Secondary contact | 10-digit regex validation |
| `name` | String | Display name | Min 2, Max 50 characters |

### Security Fields

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `passwordResetToken` | String | Forgot password flow | Hashed, 1-hour expiry |
| `passwordResetExpires` | Date | Reset token expiry | Auto-expire old tokens |
| `passwordChangedAt` | Date | Track password changes | For security audit |
| `emailVerificationToken` | String | Email confirmation | Hashed, 24-hour expiry |
| `emailVerificationExpires` | Date | Verification expiry | Auto-expire old tokens |
| `isEmailVerified` | Boolean | Email confirmation status | Fast query without token lookup |
| `loginAttempts` | Number | Failed login tracking | Reset on success, increment on failure |
| `lockUntil` | Date | Account lockout timestamp | Auto-unlock after 30 minutes |
| `lastLogin` | Date | Last successful login | For security & activity tracking |

### Role & Authorization Fields

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `role` | String | User type | Enum: customer, admin, delivery |
| `isActive` | Boolean | Account status | Fast filter for active users |

### Profile Fields

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `profileImage` | String | Avatar URL | CDN URL for profile picture |
| `favoriteItems` | Array[ObjectId] | Wishlist items | References Food collection |
| `addresses` | Array[Object] | Saved addresses | { label, street, city, state, zipCode, isDefault } |

### Loyalty & Spending Fields

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `loyaltyPoints` | Number | Rewards program balance | Min: 0 |
| `totalOrders` | Number | Order count | For VIP tier calculation |
| `totalSpent` | Number | Lifetime revenue | For analytics & tier classification |

### Preference Fields

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `preferences.notifications.email` | Boolean | Email notification opt-in | User choice |
| `preferences.notifications.sms` | Boolean | SMS notification opt-in | User choice |
| `preferences.notifications.push` | Boolean | Push notification opt-in | User choice |
| `preferences.dietary.vegetarian` | Boolean | Dietary preference | Filter menu items |
| `preferences.dietary.vegan` | Boolean | Dietary preference | Filter menu items |
| `preferences.dietary.glutenFree` | Boolean | Dietary preference | Filter menu items |
| `preferences.dietary.allergens` | Array[String] | Allergen list | e.g., ["peanuts", "dairy"] |

### Audit Fields

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `createdAt` | Date | Account creation time | Indexed for sorting |
| `updatedAt` | Date | Last profile update | Auto-updated by timestamps |
| `deletedAt` | Date | Soft delete timestamp | Null if active |

---

## 2. FOOD COLLECTION

### Product Identity

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `name` | String | Menu item title | Indexed, min 2, max 100 |
| `description` | String | Product details | Marketing copy, max 1000 |
| `category` | String | Fallback category | Legacy support (prefer categoryId) |
| `categoryId` | ObjectId | Category reference | Indexed for menu filtering |

### Pricing

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `price` | Number | Current selling price | Min: 0 (required) |
| `originalPrice` | Number | Strike-through price | Shows discount: "Was ₹500, now ₹400" |

### Images

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `image` | String | Primary image | Single URL (legacy) |
| `images` | Array[String] | Gallery | Multiple URLs for carousel |

### Ratings & Engagement

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `rating` | Number | Average star rating | 0-5, cached from Review collection |
| `reviews` | Number | Review count | Denormalized for display |

### Nutritional Info

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `isVegetarian` | Boolean | Dietary flag | Indexed for filtering |
| `isVegan` | Boolean | Dietary flag | Indexed for filtering |
| `calories` | Number | Nutritional info | For calorie-conscious users |
| `ingredients` | Array[String] | Recipe info | For allergen warnings |
| `allergens` | Array[String] | Allergy info | e.g., ["peanuts", "dairy", "gluten"] |

### Operational Fields

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `isAvailable` | Boolean | Stock status | Indexed for menu display |
| `isFeatured` | Boolean | Promotion flag | Indexed for featured section |
| `spicyLevel` | Number | Heat rating | 0-5, indexed for filtering |
| `preparationTime` | Number | Cooking duration | Minutes, used for delivery calculation |
| `tags` | Array[String] | Faceted search | e.g., ["bestseller", "healthy", "new"] |

### Status & Soft Delete

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `isActive` | Boolean | Active status | Indexed for query filtering |
| `deletedAt` | Date | Soft delete timestamp | Null if active |

### Audit Fields

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `createdAt` | Date | Creation timestamp | Indexed for "newest items" |
| `updatedAt` | Date | Last modification | Auto-updated |

---

## 3. CATEGORY COLLECTION

### Category Identity

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `name` | String | Category name | e.g., "Chinese", "Biryani" |
| `slug` | String | URL-friendly ID | Auto-generated from name |

### Display Info

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `description` | String | Category blurb | Marketing description |
| `image` | String | Category image | Thumbnail for UI |
| `icon` | String | Category icon | Icon name/URL |

### Management Fields

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `displayOrder` | Number | Sort position | Categories shown in this order |
| `isActive` | Boolean | Active status | Indexed for filtering |
| `foodCount` | Number | Item count | Denormalized for display |

### Audit Fields

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `createdAt` | Date | Creation time | Indexed |
| `updatedAt` | Date | Last modification | Auto-updated |
| `deletedAt` | Date | Soft delete time | Null if active |

---

## 4. ORDER COLLECTION

### Identifiers

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `orderNumber` | String | Human-readable ID | e.g., "ORD00042", auto-generated |
| `userId` | ObjectId | Customer reference | Indexed for order history |

### Customer Info

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `customer.name` | String | Recipient name | For delivery |
| `customer.email` | String | Confirmation email | Indexed for guest lookup |
| `customer.phone` | String | Contact number | For delivery coordination |
| `customer.address` | String | Delivery address | Full address string |

### Items

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `items` | Array | Ordered products | Embedded for quick retrieval |
| `items[].foodId` | ObjectId | Product reference | Links to Food collection |
| `items[].name` | String | Product name | Captured at order time |
| `items[].quantity` | Number | Units ordered | Min: 1 |
| `items[].price` | Number | Unit price | At time of order |
| `items[].customizations` | Array | Add-ons | e.g., size, toppings |

### Pricing

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `subtotal` | Number | Items total | Before tax & delivery |
| `tax` | Number | GST/Sales tax | Usually 5-18% in India |
| `deliveryCharge` | Number | Delivery fee | Can be 0 for promotions |
| `discount` | Number | Applied discount | From coupon/offer |
| `discountCode` | String | Coupon used | Which code was applied |
| `total` | Number | Final amount | subtotal + tax + delivery - discount |

### Workflow Status

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `status` | String | Preparation stage | Pending → Confirmed → Delivering → Delivered |
| `paymentStatus` | String | Payment state | Pending → Completed/Failed/Refunded |
| `paymentMethod` | String | How paid | Credit Card, Cash, UPI, etc. |
| `transactionId` | String | Gateway reference | For payment disputes |

### Fulfillment

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `deliveryType` | String | Delivery mode | Delivery, Takeout, or Dine-In |
| `tableNumber` | String | For dine-in | Table # if dine-in order |
| `deliveryPartnerId` | ObjectId | Delivery person | Reference to DeliveryPartner |
| `deliveryPartnerPhone` | String | Driver contact | Quick access phone number |

### Timeline

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `estimatedDeliveryTime` | Date | ETA | For SLA tracking |
| `actualDeliveryTime` | Date | Completion time | When delivered |
| `specialInstructions` | String | Delivery notes | "Ring twice, apt 305" |

### Cancellation

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `isCancelled` | Boolean | Cancellation flag | Set if order cancelled |
| `cancellationReason` | String | Why cancelled | Customer feedback |

### Audit Fields

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `createdAt` | Date | Order time | Indexed for date ranges |
| `updatedAt` | Date | Last change | Auto-updated |

---

## 5. ORDERITEM COLLECTION

### References

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `orderId` | ObjectId | Parent order | Indexed for item lookup |
| `foodId` | ObjectId | Product | Indexed for popularity analysis |

### Product Details

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `foodName` | String | Product title | Captured at order time |
| `quantity` | Number | Units ordered | Min: 1, Max: 100 |
| `priceAtPurchase` | Number | Historical price | What was paid, not current price |
| `subtotal` | Number | Line total | quantity × priceAtPurchase |

### Customization

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `customizations` | Array | Modifications | [{ name, value, additionalPrice }] |
| `specialInstructions` | String | Item notes | "No onions, extra sauce" |

### Status

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `status` | String | Prep status | Indexed for kitchen queue |

### Audit Fields

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `createdAt` | Date | Creation time | Indexed |
| `updatedAt` | Date | Last modification | Auto-updated |

---

## 6. RESERVATION COLLECTION

### Guest Info

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `userId` | ObjectId | Customer account | Optional (can be guest) |
| `name` | String | Guest name | Required |
| `email` | String | Contact email | Required |
| `phone` | String | Contact number | Regex validated |

### Reservation Details

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `reservationDate` | Date | Date of reservation | Indexed for calendar queries |
| `reservationTime` | String | Time slot | Format: "HH:MM" (e.g., "19:30") |
| `guests` | Number | Party size | Min: 1, Max: 30 |
| `occasion` | String | Event type | Birthday, Anniversary, etc. |
| `seating` | String | Preferred area | Indoor, Outdoor, Bar, Terrace |
| `specialInstructions` | String | Special requests | Celebration notes |

### Status Tracking

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `status` | String | Workflow stage | Pending → Confirmed → Checked In → Completed |
| `tableNumber` | String | Assigned table | Set when confirmed |

### Check-in/out

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `checkedInAt` | Date | Arrival time | When guest checked in |
| `checkedOutAt` | Date | Departure time | When guest left |

### Cancellation

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `cancellationReason` | String | Why cancelled | Customer feedback |
| `cancelledAt` | Date | Cancellation time | Timestamp |

### Audit Fields

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `isActive` | Boolean | Active status | Indexed |
| `deletedAt` | Date | Soft delete time | Null if active |
| `createdAt` | Date | Creation time | Indexed |
| `updatedAt` | Date | Last modification | Auto-updated |

---

## 7. REVIEW COLLECTION

### References

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `foodId` | ObjectId | Reviewed product | Indexed for display |
| `userId` | ObjectId | Reviewer account | Indexed for user's reviews |
| `orderId` | ObjectId | Related purchase | Validates reviewer bought it |

### Reviewer Info

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `customerName` | String | Display name | Default: "Anonymous" |

### Review Content

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `rating` | Number | Star rating | 1-5, indexed for sorting |
| `title` | String | Review headline | Short summary |
| `comment` | String | Detailed review | Min: 10, Max: 1000 chars |
| `images` | Array[String] | Photo uploads | Customer photos of dish |

### Engagement

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `helpfulCount` | Number | "Helpful" votes | Community moderation |
| `unhelpfulCount` | Number | "Not helpful" votes | Community feedback |

### Moderation

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `status` | String | Approval state | Pending, Approved, Rejected, Flagged |
| `rejectionReason` | String | Why rejected | Spam, Duplicate, etc. |
| `moderatedBy` | ObjectId | Moderator | Admin who approved/rejected |
| `moderatedAt` | Date | Moderation time | When action taken |

### Audit Fields

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `isActive` | Boolean | Active status | Indexed |
| `deletedAt` | Date | Soft delete time | Null if active |
| `createdAt` | Date | Creation time | Indexed |
| `updatedAt` | Date | Last modification | Auto-updated |



---

## 8. PAYMENT COLLECTION

### Transaction References

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `orderId` | ObjectId | Related order | Indexed for lookup |
| `userId` | ObjectId | Customer | Indexed for payment history |

### Amount & Currency

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `amount` | Number | Payment amount | Exact rupees/dollars paid |
| `currency` | String | Currency code | INR, USD, EUR support |

### Payment Method

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `paymentMethod` | String | How paid | Credit Card, Debit, UPI, Cash, etc. |
| `cardDetails.last4Digits` | String | Card identifier | ONLY last 4 digits (masked) |
| `cardDetails.cardBrand` | String | Card type | Visa, MasterCard, Amex |
| `cardDetails.expiryMonth` | Number | Card expiry month | 1-12 |
| `cardDetails.expiryYear` | Number | Card expiry year | e.g., 2027 |

### Gateway Integration

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `gatewayName` | String | Payment processor | Razorpay, PayPal, Stripe, Manual |
| `transactionId` | String | Gateway reference | For disputes & reconciliation |
| `gatewayResponse` | String | Full response | JSON for debugging |
| `errorMessage` | String | Failure reason | Why payment failed |

### Transaction Status

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `status` | String | Payment state | Initiated, Pending, Completed, Failed, Refunded |

### Refund Information

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `refundStatus` | String | Refund state | None, Initiated, Pending, Completed, Failed |
| `refundId` | String | Refund reference | External refund transaction ID |
| `refundAmount` | Number | Refund amount | Partial or full refund |
| `refundReason` | String | Why refunded | Customer feedback |
| `refundInitiatedAt` | Date | Refund request time | When initiated |
| `refundCompletedAt` | Date | Refund completion | When money received |

### Security & Audit

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `ipAddress` | String | Customer IP | Fraud detection context |
| `userAgent` | String | Browser info | Device identification |
| `createdAt` | Date | Transaction time | Indexed for reports |
| `updatedAt` | Date | Last update | Auto-updated |

---

## 9. COUPON COLLECTION

### Coupon Code

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `code` | String | Promo code | Unique, uppercase (e.g., "SAVE50") |

### Discount Configuration

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `type` | String | Discount type | "percent" or "flat" |
| `discount` | Number | Discount amount | % for percent, ₹ for flat |
| `maxDiscount` | Number | Cap discount | Limits max ₹ off for percent type |
| `minOrderAmount` | Number | Minimum spend | Required order value to use |
| `maxDiscountPercentage` | Number | Max % of order | Caps discount for flat type |

### Targeting

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `applicableToCategories` | Array[ObjectId] | Category targeting | Empty = all categories |
| `applicableToItems` | Array[ObjectId] | Item targeting | Empty = all items |

### Marketing

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `description` | String | Coupon description | Marketing copy |

### Validity

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `startDate` | Date | Start of validity | When coupon becomes valid |
| `expiryDate` | Date | End of validity | When coupon expires |

### Usage Tracking

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `isActive` | Boolean | Active status | Can disable without deleting |
| `usedCount` | Number | Times used | Cumulative usage |
| `maxUses` | Number | Usage budget | 0 = unlimited |
| `maxUsesPerUser` | Number | Per-user limit | Typically 1 |
| `usedBy` | Array | Usage history | [{ userId, userEmail, usedAt, usedCount }] |

### Admin

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `notes` | String | Internal notes | Reason, campaign info |
| `deletedAt` | Date | Soft delete time | Null if active |
| `createdAt` | Date | Creation time | Indexed |
| `updatedAt` | Date | Last modification | Auto-updated |

---

## 10. OFFER COLLECTION

### Offer Identity

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `title` | String | Offer name | e.g., "Summer Special 20% Off" |
| `description` | String | Offer details | Marketing copy |

### Discount Configuration

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `type` | String | Promotion type | percent, flat, bogo, free-shipping, combo |
| `discountValue` | Number | Discount amount | Depending on type |
| `maxDiscount` | Number | Maximum discount | Caps discount for percent type |
| `minOrderAmount` | Number | Minimum spend | Order must be at least this |

### Targeting

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `applicableItems` | Array[ObjectId] | Item targeting | Which items get discount |
| `applicableCategories` | Array[ObjectId] | Category targeting | Which categories apply |

### Scheduling

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `startDate` | Date | Campaign start | When offer goes live |
| `endDate` | Date | Campaign end | When offer expires |

### Budget Control

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `maxUsageCount` | Number | Usage cap | null = unlimited |
| `currentUsageCount` | Number | Times used | Incremented per use |
| `maxUsagePerUser` | Number | Per-user limit | How many times user can use |

### Display & Status

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `isActive` | Boolean | Active status | Indexed for queries |
| `isPinned` | Boolean | Featured offer | Show at top of list |
| `displayPriority` | Number | Sort order | Higher = shown first |
| `bannerImage` | String | Marketing image | Offer promotion banner |
| `code` | String | Optional coupon code | Some offers don't need codes |

### Audit Fields

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `deletedAt` | Date | Soft delete time | Null if active |
| `createdAt` | Date | Creation time | Indexed |
| `updatedAt` | Date | Last modification | Auto-updated |

---

## 11. GALLERY COLLECTION

### Entity Reference

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `entityType` | String | What's being imaged | Food, Restaurant, Offer, Reservation, Review |
| `entityId` | ObjectId | Which entity | Links to the specific item |

### Image Information

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `title` | String | Image title | For alt text |
| `description` | String | Image description | SEO and accessibility |

### Image URLs (CDN Links)

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `originalUrl` | String | Full resolution | 1000x1000+ px for zoom |
| `thumbnailUrl` | String | Small preview | 200x200 px for lists |
| `mediumUrl` | String | Medium size | 400x400 px for detail pages |
| `largeUrl` | String | Large size | 800x800 px for gallery |

### Image Metadata

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `mimeType` | String | Image type | image/jpeg, image/png |
| `fileSize` | Number | Size in bytes | Track storage usage |
| `width` | Number | Pixel width | Original dimensions |
| `height` | Number | Pixel height | Original dimensions |

### SEO & Accessibility

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `altText` | String | Alt text | For screen readers & SEO |
| `tags` | Array[String] | Image tags | "food", "garnish", "plating" |

### Display Control

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `displayOrder` | Number | Sort position | Order in gallery |
| `isPrimary` | Boolean | Main image | Shows in product lists |
| `isFeatured` | Boolean | Banner image | Highlighted in promotions |
| `isActive` | Boolean | Active status | Indexed |

### Upload Audit

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `uploadedBy` | ObjectId | Admin who uploaded | For audit trail |
| `uploadedAt` | Date | Upload time | Indexed |

### Audit Fields

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `deletedAt` | Date | Soft delete time | Null if active |
| `createdAt` | Date | Creation time | Indexed |
| `updatedAt` | Date | Last modification | Auto-updated |

---

## 12. INVENTORY COLLECTION

### Product Reference

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `foodId` | ObjectId | Linked product | Unique index (one inventory per food) |

### Stock Levels

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `currentStock` | Number | Available now | Real-time quantity |
| `minStockLevel` | Number | Reorder threshold | Alert when below this |
| `maxStockLevel` | Number | Maximum stock | Don't order more than this |

### Measurement

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `unit` | String | Stock unit | Piece, kg, Liter, Box, Pack |

### Supplier Information

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `supplier.name` | String | Supplier name | Who we buy from |
| `supplier.phone` | String | Supplier contact | Phone number |
| `supplier.email` | String | Supplier email | Email address |
| `supplier.address` | String | Supplier address | Location |
| `supplier.leadTime` | Number | Days to deliver | How long to receive order |

### Costing

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `costPrice` | Number | Purchase price | Per unit cost to us |
| `lastProcurementCost` | Number | Last purchase price | For cost variance analysis |

### Stock Movement

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `lastRestockedAt` | Date | Last restock time | When inventory updated |
| `lastRestockedQty` | Number | Last received quantity | How many added |
| `totalStockIn` | Number | Cumulative received | Total units received ever |
| `totalStockOut` | Number | Cumulative sold | Total units sold ever |

### Status Flags

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `isLowStock` | Boolean | Low alert flag | Indexed for alerts |
| `isOutOfStock` | Boolean | Out flag | Indexed for menu display |
| `isActive` | Boolean | Active status | Indexed |

### Reordering

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `reorderQty` | Number | Standard order size | How many to order |
| `reorderStatus` | String | Order state | Not Needed, Pending, Ordered, Received |
| `pendingOrderQty` | Number | On-order quantity | Units coming in |
| `expectedDeliveryDate` | Date | ETA | When stock arrives |

### Historical Data

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `stockHistory` | Array | Change log | [{ date, quantity, type, reason, changedBy }] |

### Audit Fields

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `createdAt` | Date | Creation time | Indexed |
| `updatedAt` | Date | Last modification | Auto-updated |

---

## 13. NOTIFICATION COLLECTION

### Recipient & Type

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `userId` | ObjectId | Who gets notified | Indexed for inbox |
| `type` | String | Notification category | 16 types: order_placed, payment_received, etc. |

### Content

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `title` | String | Headline | Max 100 characters |
| `message` | String | Full message | Max 500 characters |
| `imageUrl` | String | Thumbnail | Image for notification |
| `actionUrl` | String | Link destination | Click to open order, etc. |

### Context

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `metadata.orderId` | ObjectId | Related order | Link to order #ORD00042 |
| `metadata.foodId` | ObjectId | Related food | Link to product |
| `metadata.offerId` | ObjectId | Related offer | Link to promotion |
| `metadata.reservationId` | ObjectId | Related reservation | Link to booking |

### Read Status

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `isRead` | Boolean | Read flag | Indexed for unread count |
| `readAt` | Date | Read timestamp | When user opened |

### Multi-Channel Delivery

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `channels.email.status` | String | Email delivery | pending, sent, failed |
| `channels.email.sentAt` | Date | Email sent time | Timestamp |
| `channels.email.failureReason` | String | Why failed | Invalid email, etc. |
| `channels.sms.status` | String | SMS delivery | pending, sent, failed |
| `channels.sms.sentAt` | Date | SMS sent time | Timestamp |
| `channels.push.status` | String | Push delivery | pending, sent, failed |
| `channels.inApp.status` | String | In-app delivery | pending, delivered |
| `channels.inApp.deliveredAt` | Date | Delivered time | Timestamp |

### Priority & Expiry

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `priority` | String | Urgency level | low, normal, high, urgent |
| `expiresAt` | Date | Expiry time | Auto-hide old notifications |

### Preferences

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `respectUserPreferences` | Boolean | Check settings | Before sending |

### Audit Fields

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `deletedAt` | Date | Soft delete time | Null if active |
| `createdAt` | Date | Creation time | Indexed |
| `updatedAt` | Date | Last modification | Auto-updated |

---

## 14. DELIVERYPARTNER COLLECTION

### Identity

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `firstName` | String | First name | Min 2 characters |
| `lastName` | String | Last name | Min 2 characters |
| `email` | String | Email address | Unique, indexed |
| `phone` | String | Phone number | 10-digit validated |

### Account Status

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `status` | String | Account state | Active, Inactive, Suspended, OnLeave |
| `onlineStatus` | String | Real-time availability | Online, Busy, OffDuty, Offline |
| `lastStatusChange` | Date | Last status update | Timestamp |

### Location

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `currentLocation.type` | String | GeoJSON type | "Point" |
| `currentLocation.coordinates` | Array | GPS location | [longitude, latitude] |
| `currentLocation.address` | String | Human-readable | Current address |
| `currentLocation.updatedAt` | Date | Location refresh | Last GPS update |
| `serviceableAreas` | Array | Service zones | [{ areaName, pincode }] |

### Compliance Documents

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `documents.idProof` | String | ID document | Verified government ID |
| `documents.drivingLicense` | String | License number | Required for driving |
| `documents.drivingLicense.expiryDate` | Date | License expiry | Compliance tracking |
| `documents.backgroundCheck.status` | String | Background check | Pending, Cleared, Failed |
| `documents.backgroundCheck.validUntil` | Date | Expiry date | When to re-verify |

### Vehicle

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `vehicle.type` | String | Transport | Bike, Scooter, Car, Bicycle |
| `vehicle.registrationNumber` | String | Vehicle ID | License plate |
| `vehicle.insuranceExpiry` | Date | Insurance valid until | Compliance |
| `vehicle.pollutionCertificate.expiryDate` | Date | Emission cert | Compliance |

### Performance Metrics

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `rating` | Number | Star rating | 1-5, indexed for sorting |
| `totalDeliveries` | Number | Deliveries made | Career total |
| `successfulDeliveries` | Number | Completed successfully | Successful orders |
| `cancelledDeliveries` | Number | Cancelled orders | Failed deliveries |
| `averageDeliveryTime` | Number | Average time | Minutes per delivery |
| `onTimeDeliveryPercentage` | Number | SLA metric | % of on-time deliveries |
| `reviews` | Array | Customer feedback | [{ orderId, rating, comment, createdAt }] |

### Schedule

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `workingDays` | Object | Weekly schedule | { monday: {start, end}, ... } |
| `currentShift.startTime` | Date | Shift start | Today's working hours |
| `currentShift.endTime` | Date | Shift end | When shift ends |

### Payments

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `totalEarnings` | Number | Lifetime earnings | Total paid so far |
| `bankAccount.accountHolder` | String | Account name | For wire transfers |
| `bankAccount.accountNumber` | String | Bank account | Masked in logs |
| `bankAccount.ifscCode` | String | IFSC code | Bank identifier |
| `bankAccount.bankName` | String | Bank name | Which bank |
| `bankAccount.verified` | Boolean | Verification flag | Account validated |
| `paymentStatus` | String | Payment state | Active, OnHold, Suspended |

### Emergency

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `emergencyContact.name` | String | Contact name | Emergency person |
| `emergencyContact.phone` | String | Contact phone | Emergency number |
| `emergencyContact.relationship` | String | Relationship | Spouse, Parent, Friend |

### Compliance & Audit

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `termsAccepted` | Boolean | Terms acceptance | Opt-in confirmation |
| `termsAcceptedAt` | Date | Acceptance date | When agreed |
| `backgroundCheckValidUntil` | Date | Background expiry | When to re-check |
| `isActive` | Boolean | Active status | Indexed |
| `deletedAt` | Date | Soft delete time | Null if active |
| `createdAt` | Date | Creation time | Indexed |
| `updatedAt` | Date | Last modification | Auto-updated |

---

## 15. ADMINLOG COLLECTION

### Actor

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `adminId` | ObjectId | Admin user | Who made the change |
| `adminEmail` | String | Admin email | For audit trail |

### Action Details

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `action` | String | Type of action | CREATE, UPDATE, DELETE, REFUND, etc. |
| `entityType` | String | What was modified | User, Food, Order, etc. |
| `entityId` | ObjectId | Which record | Specific food/order/user |
| `entityName` | String | Entity title | "ORD00042", "Butter Chicken" |

### Change Tracking

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `oldValues` | Object | Previous state | Before the change |
| `newValues` | Object | Current state | After the change |
| `changedFields` | Array | Field-level changes | [{ fieldName, oldValue, newValue }] |

### Context

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `reason` | String | Why action taken | "Wrong price entered", "Customer request" |
| `ipAddress` | String | Admin's IP | Where action came from |
| `userAgent` | String | Browser/client | What device/browser |

### Result & Errors

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `status` | String | Outcome | Success, Failure, Partial |
| `errorMessage` | String | If failed | Error details |
| `notes` | String | Additional notes | Context or explanation |

### Bulk Operations

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `affectedRecordsCount` | Number | Scope of change | How many records modified |
| `requestBody` | String | Request data | Sanitized request (no passwords) |

### Audit & Retention

| Field | Type | Why It Exists | Notes |
|-------|------|---------------|-------|
| `isDeleted` | Boolean | Deletion flag | If log itself deleted |
| `createdAt` | Date | Timestamp | When action occurred |
| **TTL: 1 year** | | | Auto-delete after 365 days |

---

## Summary: Field Count by Collection

| Collection | Fields | Indexes | Rationale |
|------------|--------|---------|-----------|
| User | 20 | 7 | Auth, profile, loyalty |
| Food | 15 | 8 | Products, inventory, ratings |
| Category | 7 | 3 | Menu hierarchy |
| Order | 20 | 6 | Transactions, fulfillment |
| OrderItem | 10 | 3 | Line items, details |
| Reservation | 14 | 4 | Table booking |
| Review | 14 | 5 | Feedback, moderation |
| Payment | 18 | 4 | Financial, reconciliation |
| Coupon | 14 | 5 | Promotions, tracking |
| Offer | 15 | 5 | Campaigns, display |
| Gallery | 16 | 6 | Media management |
| Inventory | 17 | 5 | Stock control |
| Notification | 17 | 7 | Multi-channel comms |
| DeliveryPartner | 28 | 7 | Driver, logistics, compliance |
| AdminLog | 16 | 8 | Audit trail, compliance |
| **TOTAL** | **200+** | **50+** | **Production ready** |

---

**All fields are intentional and serve specific business functions.**
