# RestaurantHub - Visual Navigation Guide

Welcome! This guide helps you navigate the RestaurantHub interface visually.

## 🏠 Customer Portal Map

```
┌─────────────────────────────────────────────────────────────┐
│  NAVBAR                                                     │
│  [RestaurantHub]  [Home] [Menu] [Gallery] [Reservation]  ☀ │
│                                                  [🔍] [🛒] [👤]
└─────────────────────────────────────────────────────────────┘

          ┌────────────────────────────────────┐
          │     HOME PAGE                      │
          │ ╔════════════════════════════════╗ │
          │ ║  HERO SECTION                  ║ │
          │ ║  Premium Dining Experience     ║ │
          │ ║  [Explore Menu] [Reservation]  ║ │
          │ ╚════════════════════════════════╝ │
          │                                    │
          │  TODAY'S SPECIALS                 │
          │  ┌──────┐ ┌──────┐ ┌──────┐       │
          │  │ Steak│ │Salmon│ │Pasta │       │
          │  └──────┘ └──────┘ └──────┘       │
          └────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  FOOTER                                                     │
│  [Links] [Contact] [Social] [Terms] [Privacy]           │
└─────────────────────────────────────────────────────────────┘
```

## 🍽️ Menu Page Layout

```
┌─────────────────────────────────────────────────────────────┐
│ MENU PAGE                                                   │
├─────────────────────────────────────────────────────────────┤
│ [🔍 Search...] [Filters ▼]                                 │
│                                                              │
│ [All] [Appetizers] [Main] [Desserts] [Beverages]          │
│                                                              │
│ ┌──────────┐  ┌──────────┐  ┌──────────┐                  │
│ │   Dish   │  │   Dish   │  │   Dish   │                  │
│ │ ⭐⭐⭐⭐⭐│  │ ⭐⭐⭐⭐⭐│  │ ⭐⭐⭐⭐⭐│                  │
│ │   $45    │  │   $42    │  │   $52    │                  │
│ │ [Add ❤️] │  │ [Add ❤️] │  │ [Add ❤️] │                  │
│ └──────────┘  └──────────┘  └──────────┘                  │
└─────────────────────────────────────────────────────────────┘
```

## 🛒 Cart Page Flow

```
┌──────────────────────────────────────────────────────────────┐
│ SHOPPING CART                                                │
├──────────────────────────────────────────────────────────────┤
│ Items:                          │ Summary:                   │
│                                 │                            │
│ [Premium Steak] $45      [-][1][+]  Subtotal: $95.60        │
│ [Fresh Salmon] $42×2            │  Tax:      $9.56           │
│                                 │  Delivery: $5.00           │
│                                 │  ──────────────            │
│                                 │  Total:    $110.16         │
│                                 │                            │
│                                 │ [Checkout →]              │
└──────────────────────────────────────────────────────────────┘
```

## 📋 Checkout Steps

```
     ┌─────────────────────────────────────────┐
     │ STEP 1: Address  │ STEP 2: Payment │ STEP 3: Review
     │ ✓               │                │
     │                 │                │
     │ Name: [_______] │                │
     │ Email: [_______] │              │
     │ Phone: [_______] │              │
     │ Street: [_______] │             │
     │                 │                │
     │ [← Back] [Continue →]           │
     └─────────────────────────────────────────┘
```

## 📦 Order Tracking

```
┌─────────────────────────────────────────────────────────────┐
│ ORDER TRACKING - ORD001                                     │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│ ✓ Confirmed  →  ✓ Preparing  →  ✓ Cooking  →  → Delivered│
│ 10:30 AM       10:35 AM         11:00 AM   Soon            │
│                                                              │
│ ┌────────────────────────────────────────────────────────┐ │
│ │ Driver: John Driver ⭐ 4.9                            │ │
│ │ Vehicle: 🏍️ Arriving in 12 mins                      │ │
│ └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## 👤 User Dashboard

```
┌─────────────────────────────────────────────────────────────┐
│ MY DASHBOARD                                                │
├─────────────────────────────────────────────────────────────┤
│ ╔══════════════════════════════════════════════════════╗   │
│ ║ 👤 Welcome Back! John Doe                [Logout] ║   │
│ ╚══════════════════════════════════════════════════════╝   │
│                                                              │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐       │
│ │ Orders   │ │ Loyalty  │ │Addresses │ │Favorites │       │
│ │   24     │ │  2,450   │ │    3     │ │   12     │       │
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘       │
│                                                              │
│ ┌─ Reservations        ┐ ┌─ Recent Orders      ┐           │
│ │ Next: Jan 20, 7PM    │ │ ORD024: $95.60 ✓    │           │
│ │ Table: 5 persons     │ │ ORD023: $62.40 ✓    │           │
│ └──────────────────────┘ └─────────────────────┘           │
└─────────────────────────────────────────────────────────────┘
```

## 🎯 Admin Dashboard

```
┌────────────────┬──────────────────────────────────────────────┐
│ ADMIN MENU     │ DASHBOARD                                    │
├────────────────┼──────────────────────────────────────────────┤
│ 📊 Dashboard   │ ┌──────────────┐ ┌──────────────────────┐  │
│ 🍽️  Menu       │ │ Revenue      │ │ Orders: 1,234  ↑12% │  │
│ 📦 Orders      │ │ $24,580 ↑13% │ │ Customers: 5,678     │  │
│ 📅 Reservations│ └──────────────┘ └──────────────────────┘  │
│ 🎁 Offers      │                                            │
│ 📊 Inventory   │ ┌─ Weekly Sales ─────┐ ┌─ Pie Chart ────┐ │
│ 🚚 Delivery    │ │ [Bar Chart]         │ │ [Pie Chart]    │ │
│ 👥 Customers   │ │                     │ │                │ │
│ ⭐ Reviews     │ └─────────────────────┘ └────────────────┘ │
│ 👨‍🍳 Kitchen     │                                            │
│ 📊 Reports     │ ┌─ Recent Orders ────────────────────────┐ │
│                │ │ ORD001: John Doe - $95.60 ✓           │ │
│                │ │ ORD002: Jane Smith - $62.40 (Transit) │ │
│                │ └────────────────────────────────────────┘ │
└────────────────┴──────────────────────────────────────────────┘
```

## 🌙 Dark Mode Toggle

```
Light Mode                      Dark Mode
┌─────────────────────┐        ┌─────────────────────┐
│ ☀️ Light Theme      │  ☀️→🌙  │ 🌙 Dark Theme       │
│                     │   [↔]  │                     │
│ White Background    │ ────→  │ Dark Background     │
│ Dark Text           │        │ Light Text          │
│                     │        │                     │
│ Warm Glow           │        │ Cooler Tones        │
│                     │        │                     │
│ Easy on Eyes (Day)  │        │ Easy on Eyes (Night)│
└─────────────────────┘        └─────────────────────┘
```

## 📱 Responsive Design

```
MOBILE             TABLET              DESKTOP
┌──────────┐      ┌──────────────┐    ┌────────────────────┐
│░░░░░░░░░░│      │░░░░░░░░░░░░░░│    │ ░░░░░░░░░░░░░░░░░░ │
│░░░░░░░░░░│      │░░░░░░░░░░░░░░│    │ ░░░░░░░░░░░░░░░░░░ │
│░░░░░░░░░░│      │░░░░┐    ┌░░░░│    │ ░┐         ┌░░░░░░ │
│░░░░░░░░░░│  →   │░░░░│    │░░░░│ →  │ ░│ Sidebar │Content │
│░░░░░░░░░░│      │░░░░│    │░░░░│    │ ░│         │░░░░░░ │
│░░░░░░░░░░│      │░░░░┘    └░░░░│    │ ░└─────────┘░░░░░░ │
│ ░ ░ ░ ░ ░│      │░░░░░░░░░░░░░░│    │ ░░░░░░░░░░░░░░░░░░ │
└──────────┘      └──────────────┘    └────────────────────┘
1 Column          2 Columns            3+ Columns
```

## 🎯 Kitchen Display System

```
┌─────────────────────────────────────────────────────────────┐
│ KITCHEN DISPLAY                                             │
├─────────────────────────────────────────────────────────────┤
│ Queue: 5 | Cooking: 5 | Ready: 2                           │
│                                                              │
│ ┌──────────────────────┐ ┌──────────────────────┐           │
│ │ HIGH PRIORITY         │ │ NORMAL               │           │
│ │ ORD001                │ │ ORD002               │           │
│ │ • Steak               │ │ • Salad              │           │
│ │ • Salmon              │ │ • Soup               │           │
│ │ ⏱️ 8 mins             │ │ ⏱️ 3 mins             │           │
│ │ 🔴 COOKING            │ │ 🟡 PREPARING         │           │
│ └──────────────────────┘ └──────────────────────┘           │
│                                                              │
│ ┌──────────────────────┐                                    │
│ │ ORD003               │                                    │
│ │ • Pasta              │                                    │
│ │ ⏱️ 0 mins             │                                    │
│ │ 🟢 READY FOR PICKUP   │                                    │
│ └──────────────────────┘                                    │
└─────────────────────────────────────────────────────────────┘
```

## 🎨 Color Scheme

```
Primary Color          Secondary Color        Accent Color
┌──────────────┐      ┌──────────────┐       ┌──────────────┐
│              │      │              │       │              │
│   #6D071A    │      │   #D4AF37    │       │   #FF7A00    │
│              │      │              │       │              │
│ Luxury Red   │      │ Gold         │       │ Orange       │
└──────────────┘      └──────────────┘       └──────────────┘

Success              Warning                  Danger
┌──────────────┐      ┌──────────────┐       ┌──────────────┐
│              │      │              │       │              │
│   #00C853    │      │   #FFB300    │       │   #FF3D57    │
│              │      │              │       │              │
│ Green        │      │ Amber        │       │ Red          │
└──────────────┘      └──────────────┘       └──────────────┘
```

## 🎬 Animation Examples

### Fade-Up Animation
```
Frame 1          Frame 2          Frame 3
┌────────┐       ┌────────┐       ┌────────┐
│        │       │   ▲    │       │   ◆    │
│   ◇    │  →    │   ◆    │  →    │   ◆    │
│ opacity│       │opacity │       │opacity │
│ 0%     │       │ 50%    │       │ 100%   │
└────────┘       └────────┘       └────────┘
```

### Scale Hover Animation
```
Idle            Hover           Release
┌────────┐      ┌─────────┐      ┌────────┐
│  Card  │  →   │  Card   │  →   │  Card  │
│ 100%   │      │ 105%    │      │ 100%   │
└────────┘      └─────────┘      └────────┘
```

## 📊 Chart Examples

```
Revenue Chart              Order Distribution
$30K │     ╱╲             Dine-In: ████ 40%
     │    ╱  ╲            Delivery: ███ 30%
$20K │   ╱    ╲           Takeout: ███ 30%
     │  ╱      ╲
$10K │ ╱        ╲╲
     │╱          ╲╲╲___
  $0 └─────────────────────
     Mon Tue Wed Thu Fri Sat Sun
```

## 🚀 Navigation Flow

```
START
  ↓
[Home Page]
  ↓
├─→ [Menu] → [Food Details] → [Cart] → [Checkout] → [Order Tracking]
│
├─→ [Reservation]
│
├─→ [Gallery]
│
├─→ [Reviews]
│
├─→ [Dashboard] → [Orders] / [Favorites] / [Notifications]
│
└─→ [Admin Portal]
     └─→ [Dashboard] → [Management Pages]
```

## 💡 Pro Tips for Navigation

### Customer Portal
1. Start at **/** (Home Page)
2. Browse **Menu** at **/menu**
3. Add items to cart
4. Go to **/cart**
5. Checkout at **/checkout**
6. Track at **/order-tracking**

### Admin Dashboard
1. Start at **/admin**
2. Browse menu at **/admin/menu**
3. Check orders at **/admin/orders**
4. View kitchen at **/admin/kitchen**
5. See reports at **/admin/reports**

---

**Color Guide**: Colors are consistent across all pages.  
**Animation Guide**: All animations are smooth and purposeful.  
**Responsive Guide**: All layouts adapt to screen size.  
**Navigation Guide**: All paths are intuitive and clear.

Enjoy exploring RestaurantHub! 🎉
