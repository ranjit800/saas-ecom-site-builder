# API Documentation

Base URL: `http://localhost:5000/api`

## 🔐 Authentication

### Register User
```http
POST /auth/register
```
**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "vendor" // Optional, default is 'customer'
}
```

### Login User
```http
POST /auth/login
```
**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
**Response:** Returns JWT token.

---

## 🏪 Shop Management

### Get Shop by Slug (Public)
```http
GET /shop/:slug
```
**Response:** Returns shop details, design config, and advanced sections.

### Update Shop Design (Vendor)
```http
PUT /shop
Headers: Authorization: Bearer {token}
```
**Body:**
```json
{
  "storeDesign": {
    "colors": { "primary": "#ff0000" },
    "fonts": { "heading": "Roboto" }
  },
  "advancedSections": [...]
}
```

---

## 📦 Products

### Get All Products (Public)
```http
GET /products?limit=10&page=1
```

### Get Single Product
```http
GET /products/:slug
```

### Create Product (Vendor)
```http
POST /products
Headers: Authorization: Bearer {token}
```
**Body:**
```json
{
  "name": "Product Name",
  "price": 100,
  "description": "...",
  "stock": 50
}
```

---

## 🚚 Orders

### Create Order (Customer)
```http
POST /orders
Headers: Authorization: Bearer {token}
```
**Body:**
```json
{
  "items": [
    { "product": "productId", "quantity": 1 }
  ],
  "shippingAddress": { ... }
}
```

### Get Vendor Orders (Vendor)
```http
GET /orders/vendor/orders
Headers: Authorization: Bearer {token}
```
**Response:** List of orders containing products from this vendor.
