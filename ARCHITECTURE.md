# System Architecture & Store Builder Flow

## 1. How the Store Builder Works

This diagram explains how a Vendor designs their store and how a Customer views it.

```mermaid
sequenceDiagram
    participant V as Vendor (Admin App)
    participant DB as MongoDB Database
    participant C as Customer (Customer App)

    Note over V, DB: 🎨 Design Phase
    V->>V: Use Store Builder UI (Colors, Fonts, Banners)
    V->>V: Add Sections (Banner, Product Grid)
    V->>DB: Click "Publish" -> Save to Shop Document
    
    Note over DB: Data is stored as JSON in `storeDesign` & `advancedSections`

    Note over C, DB: 🛍️ Shopping Phase
    C->>C: Visit /app/techstore-pro
    C->>DB: Fetch Shop Data by Slug
    DB-->>C: Return Shop Configuration
    C->>C: Apply CSS Variables (Colors)
    C->>C: Render Sections (Swiper, Grid) based on JSON
```

## 2. Technical Data Flow

```mermaid
graph TD
    subgraph "Vendor Dashboard (Port 3000)"
        A[Store Builder Logic] -->|Updates State| B[React State]
        B -->|PUT /api/shop| C[Backend API]
    end

    subgraph "Backend (Port 5000)"
        C -->|Update| D[(MongoDB 'Shop' Collection)]
    end

    subgraph "Customer App (Port 3001)"
        E[Page: /app/[slug]] -->|GET /api/shop/:slug| C
        C -->|Returns JSON| E
        E -->|Dynamic Rendering| F[Shop UI]
    end
```

## 3. How to Run the Project

You need to run **3 separate terminals** to start the full system.

### Terminal 1: Backend (The Core)
```bash
cd backend
npm run dev
# Runs on localhost:5000
```

### Terminal 2: Admin App (For Vendors/Admins)
```bash
cd admin-app
npm run dev
# Runs on localhost:3000
```
- **Use for:** Designing stores, managing products, viewing orders.
- **URL:** [http://localhost:3000/vendor/store-builder](http://localhost:3000/vendor/store-builder)

### Terminal 3: Customer App (For Shoppers)
```bash
cd customer-app
npm run dev
# Runs on localhost:3001
```
- **Use for:** Viewing the published shop, adding to cart, checkout.
- **URL:** [http://localhost:3001/app/techstore-pro](http://localhost:3001/app/techstore-pro)
