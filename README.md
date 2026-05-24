# Inventory Reservation System

A full-stack inventory reservation system built using Next.js, Prisma ORM, and Supabase PostgreSQL. This application allows users to reserve inventory items from different warehouses, confirm purchases, or release reservations while maintaining stock consistency using transactional database operations.

---

## Features

- Product inventory listing
- Multi-warehouse stock visibility
- Reserve inventory for checkout
- 10-minute reservation hold system
- Confirm purchase workflow
- Cancel/release reservation workflow
- Expiry handling for reservations
- Transaction-safe stock updates
- PostgreSQL database integration
- REST API backend using Next.js App Router

---

## Tech Stack

### Frontend
- Next.js 16
- React
- TypeScript
- Tailwind CSS

### Backend
- Next.js API Routes
- Prisma ORM
- PostgreSQL (Supabase)

### Database
- Supabase PostgreSQL

### Tools
- Git
- GitHub
- Windsurf / VS Code

---

## Project Architecture

```bash
inventory-reservation-system/
│
├── app/
│   ├── api/
│   │   ├── products/
│   │   │   └── route.ts
│   │   │
│   │   ├── warehouses/
│   │   │   └── route.ts
│   │   │
│   │   └── reservations/
│   │       ├── route.ts
│   │       └── [id]/
│   │           ├── confirm/
│   │           │   └── route.ts
│   │           │
│   │           └── release/
│   │               └── route.ts
│   │
│   ├── checkout/
│   │   └── [id]/
│   │       └── page.tsx
│   │
│   ├── layout.tsx
│   └── page.tsx
│
├── lib/
│   └── prisma.ts
│
├── prisma/
│   ├── schema.prisma
│   ├── seed.ts
│   └── migrations/
│
├── public/
├── .env
├── .gitignore
├── package.json
└── README.md
```

---

## Database Schema

### Product
Stores product details.

Fields:
- id
- name
- price
- createdAt

---

### Warehouse
Stores warehouse information.

Fields:
- id
- name
- location
- createdAt

---

### Inventory
Maps products to warehouses and tracks stock.

Fields:
- id
- productId
- warehouseId
- totalStock
- reservedStock

---

### Reservation
Tracks temporary reservations.

Fields:
- id
- productId
- warehouseId
- quantity
- status
- expiresAt
- createdAt

---

## API Endpoints

### 1. Get Products

**Endpoint**

```http
GET /api/products
```

**Description**

Fetch all products with stock availability by warehouse.

**Response Example**

```json
[
  {
    "id": "abc123",
    "name": "iPhone 15",
    "price": 79999,
    "stock": [
      {
        "warehouseId": "wh1",
        "warehouseName": "Chennai Warehouse",
        "availableStock": 8
      }
    ]
  }
]
```

---

### 2. Get Warehouses

**Endpoint**

```http
GET /api/warehouses
```

**Description**

Fetch all warehouse details.

---

### 3. Create Reservation

**Endpoint**

```http
POST /api/reservations
```

**Description**

Creates a temporary inventory reservation.

**Request Body**

```json
{
  "productId": "abc123",
  "warehouseId": "wh1",
  "quantity": 1
}
```

**Success Response**

```json
{
  "id": "res123",
  "productId": "abc123",
  "warehouseId": "wh1",
  "quantity": 1,
  "status": "PENDING"
}
```

---

### 4. Confirm Reservation

**Endpoint**

```http
POST /api/reservations/:id/confirm
```

**Description**

Confirms the reservation and permanently deducts stock.

---

### 5. Release Reservation

**Endpoint**

```http
POST /api/reservations/:id/release
```

**Description**

Releases reserved stock back into inventory.

---

## Business Logic

### Reservation Flow

When a user clicks **Reserve**:

- inventory availability is checked
- reserved stock is increased
- reservation record is created
- expiry timestamp is set for 10 minutes

---

### Confirm Purchase Flow

When user confirms:

- reservation validity is checked
- stock is permanently deducted
- reserved stock is decreased
- reservation status becomes `CONFIRMED`

---

###