# System Design & Architecture Diagrams

You can copy these code blocks into [Mermaid Live Editor](https://mermaid.live/) or [Draw.io](https://app.diagrams.net/) (Insert -> Advanced -> Mermaid) to visualize and modify them.

## 1. High-Level Architecture (Container Diagram)

This shows how the three main applications interact with the backend and database.

```mermaid
graph TD
    classDef user fill:#f9f,stroke:#333,stroke-width:2px;
    classDef app fill:#e1f5fe,stroke:#0288d1,stroke-width:2px;
    classDef db fill:#fff9c4,stroke:#fbc02d,stroke-width:2px;

    User((User)):::user
    Vendor((Vendor)):::user
    Admin((Super Admin)):::user

    subgraph "Frontend Applications"
        CustomerApp["Customer App<br/>(Port 3001)"]:::app
        AdminApp["Admin App<br/>(Port 3000)"]:::app
    end

    subgraph "Backend System"
        API["Node.js + Express API<br/>(Port 5000)"]:::app
        DB[("MongoDB Database")]:::db
    end

    User -->|Visits Store| CustomerApp
    Vendor -->|Manages Store| AdminApp
    Admin -->|Manages Platform| AdminApp

    CustomerApp -->|GET /api/shop/:slug| API
    CustomerApp -->|POST /api/orders| API
    
    AdminApp -->|POST /api/auth/login| API
    AdminApp -->|PUT /api/shop| API
    AdminApp -->|POST /api/products| API

    API -->|Read/Write| DB
```

## 2. Store Builder Data Flow (Sequence Diagram)

This illustrates the exact flow of data when a vendor designs their store and a customer views it.

```mermaid
sequenceDiagram
    participant Vendor as Vendor (Admin App)
    participant API as Backend API
    participant DB as MongoDB
    participant Customer as Customer (Customer App)

    Note over Vendor, DB: 🎨 Design & Publish Phase
    Vendor->>Vendor: Open Store Builder
    Vendor->>Vendor: Configure Colors, Fonts, Layout
    Vendor->>Vendor: Add Sections (Banner, Grid)
    Vendor->>API: PUT /api/shop (Update Design)
    API->>DB: Update Shop Document (isPublished: true)
    DB-->>API: Success
    API-->>Vendor: "Store Published!"

    Note over Customer, DB: 🛍️ Viewing Phase
    Customer->>Customer: User visits /app/techstore-pro
    Customer->>API: GET /api/shop/techstore-pro
    API->>DB: Find Shop by Slug
    DB-->>API: Return Shop Data (Design + Sections)
    API-->>Customer: Return JSON Response
    Customer->>Customer: Apply Theme (CSS Variables)
    Customer->>Customer: Render Sections (Swiper, Grid)
```

## 3. Database Schema Relationships (ER Diagram)

This shows how the core entities relate to each other.

```mermaid
erDiagram
    USER ||--o{ SHOP : owns
    USER {
        string _id
        string email
        string role "VENDOR | CUSTOMER | SUPERADMIN"
    }

    SHOP ||--o{ PRODUCT : contains
    SHOP {
        string _id
        string slug
        string displayName
        object storeDesign "Colors, Fonts"
        array advancedSections "Banner, Grid Config"
        boolean isPublished
    }

    PRODUCT }|--|| CATEGORY : belongs_to
    PRODUCT {
        string _id
        string name
        number price
        string slug
        array images
        string vendorId
    }

    ORDER }|--|| USER : placed_by
    ORDER }|--|{ PRODUCT : includes
    ORDER {
        string _id
        number totalAmount
        string status
        array items
    }
```
