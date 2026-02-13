# Multi-Vendor E-Commerce Marketplace - Implementation Plan

Building a production-ready **multi-vendor marketplace** platform from scratch with Next.js 16 frontend and Node.js/Express/MongoDB backend.

## User Review Required

> [!IMPORTANT]
> **Technology Stack Confirmation**
> - **Frontend**: **2 Separate Next.js Apps** (customer-app + admin-app)
> - **Backend**: Node.js, Express.js, MongoDB with Mongoose (One API for all)
> - **State Management**: Redux Toolkit with React-Redux
> - **Authentication**: JWT with HTTP-only cookies + Role-based access control
> - **Payment**: Razorpay with **vendor payout system**
> - **File Upload**: Cloudinary (recommended for multi-vendor)
> 
> **Multi-Vendor Architecture** 🎯:
> 1. **SuperAdmin** (You/Company) - Platform owner with full control
> 2. **Vendor/Seller** - Shop owners who sell products
> 3. **Customer** - Users who browse and purchase from vendors
> 
> **Core Features to Implement**:
> - **Multi-role authentication** (SuperAdmin, Vendor, Customer)
> - **Vendor onboarding & approval workflow**
> - **Vendor shop management** (branding, profile, analytics)
> - **Vendor-specific product management**
> - Product catalog with **vendor filtering**
> - Shopping cart with **multi-vendor order splitting**
> - Order management (**vendor-wise order routing**)
> - **Commission system** for platform revenue
> - **Vendor payout/earnings dashboard**
> - **Vendor performance analytics**
> - Review and rating system (products **+ vendors**)
> - SuperAdmin vendor approval & management
> - Platform-wide analytics for SuperAdmin
> 
> Please confirm if this multi-vendor scope aligns with your vision or if you'd like to adjust priorities.

> [!WARNING]
> **Multi-Vendor Complexity** 
> - Multi-vendor is significantly more complex than single-vendor
> - All code will be written from scratch
> - Requires careful database design for vendor relationships
> - Order management needs vendor-wise splitting logic
> - Payment flow requires commission calculation and vendor payouts
> - This will take more time but provides a scalable marketplace platform

## 2-App Frontend Architecture

> [!NOTE]
> **Why 2 Separate Frontend Apps?**
> 
> We're building **TWO separate Next.js applications** instead of one monolith:
> 
> **1. Customer App** (`customer-app/`) - Public Shopping Experience
> - Homepage, product listings, vendor shops
> - Cart, checkout, order tracking
> - Customer dashboard (orders, profile)
> - **Optimized for**: Speed, SEO, conversion
> - **Domain**: `yourstore.com`
> 
> **2. Admin App** (`admin-app/`) - Management Dashboards
> - Vendor dashboard (products, orders, analytics, earnings)
> - SuperAdmin dashboard (vendor approval, platform analytics, payouts)
> - **Optimized for**: Productivity, complex features, analytics
> - **Domain**: `admin.yourstore.com`
> 
> **Benefits**:
> - ✅ Better performance (smaller bundles per app)
> - ✅ Enhanced security (admin on separate domain)
> - ✅ Independent deployments (customer updates won't affect vendors)
> - ✅ Clear separation of concerns
> - ✅ Shared components via monorepo/shared folder
> - ✅ Easier to scale independently

## Proposed Changes

> [!NOTE]
> **Security: UUID Usage**
> 
> All database models will use **UUID (v4)** for IDs instead of sequential integers:
> - **Prevents ID enumeration attacks** (users can't guess order/user/product IDs)
> - **More secure for public-facing data** (orders, products, vendors)
> - **Unpredictable** (e.g., Order ID: `550e8400-e29b-41d4-a716-446655440000` instead of `1234`)
> 
> Models using UUID:
> - User, Vendor, Shop, Product, Order, Cart, Review, Rating, VendorPayout

### Backend - Core Setup

#### [NEW] [package.json](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/package.json)
Initialize Node.js project with dependencies:
- Express.js for API server
- Mongoose for MongoDB ODM
- bcryptjs for password hashing
- jsonwebtoken for authentication
- **uuid** for secure unique ID generation
- cors for cross-origin requests
- dotenv for environment variables
- express-validator for input validation
- helmet for security headers
- express-rate-limit for rate limiting
- morgan for logging
- cookie-parser for JWT cookies
- razorpay for payment processing

#### [NEW] [.env.example](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/.env.example)
Template for environment variables with placeholders.

#### [NEW] [src/config/db.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/config/db.js)
MongoDB connection setup with retry logic and error handling.

#### [NEW] [src/server.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/server.js)
Main Express server with middleware configuration (CORS, helmet, rate limiting, body parsing).

---

### Backend - Multi-Vendor System

#### [NEW] [src/models/Vendor.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/models/Vendor.js)
Vendor schema: user reference, shopName, shopDescription, shopLogo, shopBanner, businessEmail, businessPhone, businessAddress, taxId/GST, bankDetails (for payouts), approvalStatus (PENDING, APPROVED, REJECTED, SUSPENDED), isActive, commissionRate, totalSales, totalEarnings, rating, createdAt.

#### [NEW] [src/models/Shop.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/models/Shop.js)
Shop profile schema: vendor reference, slug, socialMedia links, policies (return, shipping), operatingHours, verified badge.

#### [NEW] [src/controllers/vendorController.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/controllers/vendorController.js)
Vendor endpoints: applyAsVendor, getVendorProfile, updateVendorProfile, getVendorShop, updateShopSettings, getVendorDashboardStats (sales, earnings, orders).

#### [NEW] [src/controllers/superAdminController.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/controllers/superAdminController.js)
SuperAdmin endpoints: getAllVendors, getPendingVendors, approveVendor, rejectVendor, suspendVendor, setCommissionRate, getPlatformAnalytics (total vendors, sales, revenue, commission earned).

#### [NEW] [src/middleware/checkRole.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/middleware/checkRole.js)
Role-based middleware: isSuperAdmin, isVendor, isCustomer, isVendorApproved.

#### [NEW] [src/routes/vendor.routes.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/routes/vendor.routes.js)
Vendor routes on `/api/vendor` (vendor dashboard, shop management, analytics).

#### [NEW] [src/routes/superadmin.routes.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/routes/superadmin.routes.js)
SuperAdmin routes on `/api/superadmin` (vendor approval, platform analytics, commission settings).

---

### Backend - Analytics System

#### [NEW] [src/models/Analytics.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/models/Analytics.js)
Platform analytics schema: date, totalSales, totalOrders, totalRevenue, totalCommission, totalVendors, activeVendors, newCustomers, totalCustomers, avgOrderValue, topSellingProducts, topVendors, conversionRate.

#### [NEW] [src/models/VendorAnalytics.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/models/VendorAnalytics.js)
Vendor-specific analytics: vendor reference, date, totalSales, totalOrders, totalRevenue, totalEarnings (after commission), newCustomers, returningCustomers, avgOrderValue, topSellingProducts, productViews, shopViews, conversionRate, cancellationRate, ratingAverage.

#### [NEW] [src/controllers/analyticsController.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/controllers/analyticsController.js)
SuperAdmin analytics endpoints: 
- **getPlatformOverview**: Total sales, revenue, orders, vendors, customers
- **getSalesAnalytics**: Sales trends (daily, weekly, monthly graphs)
- **getRevenueAnalytics**: Revenue breakdown, commission earned
- **getVendorAnalytics**: Active vendors, top performers, new registrations
- **getCustomerAnalytics**: New vs returning, demographics, lifetime value
- **getProductAnalytics**: Top selling products across platform, categories performance
- **getOrderAnalytics**: Order status distribution, avg fulfillment time
- **exportAnalyticsReport**: Generate PDF/Excel reports

#### [NEW] [src/controllers/vendorAnalyticsController.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/controllers/vendorAnalyticsController.js)
Vendor dashboard analytics endpoints:
- **getVendorOverview**: Total sales, earnings, orders, customers
- **getSalesTrends**: Daily/weekly/monthly sales graphs
- **getTopProducts**: Best selling products with quantities sold
- **getRecentOrders**: Latest orders with status
- **getCustomerInsights**: New vs returning, repeat purchase rate
- **getTrafficAnalytics**: Shop views, product views, click-through rates
- **getRevenueBreakdown**: Earnings - commission breakdown
- **getPerformanceMetrics**: Order fulfillment time, customer satisfaction score

#### [NEW] [src/routes/analytics.routes.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/routes/analytics.routes.js)
SuperAdmin analytics routes on `/api/analytics` (platform-wide analytics).

#### [NEW] [src/routes/vendorAnalytics.routes.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/routes/vendorAnalytics.routes.js)
Vendor analytics routes on `/api/vendor/analytics` (vendor-specific analytics).

---

### Backend - Authentication & User Management

#### [NEW] [src/models/User.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/models/User.js)
User schema with fields: email, password, firstName, lastName, mobile, **role (SUPERADMIN, VENDOR, CUSTOMER)**, addresses array, isEmailVerified, createdAt, updatedAt. Pre-save hook for password hashing.

#### [NEW] [src/models/Address.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/models/Address.js)
Address schema embedded in user model: street, city, state, zipCode, country.

#### [NEW] [src/controllers/authController.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/controllers/authController.js)
Endpoints: register (with role selection), login (returns user with role), logout, getCurrentUser, refreshToken, **applyForVendorAccount**.

#### [NEW] [src/middleware/auth.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/middleware/auth.js)
JWT verification middleware with **multi-role support**.

#### [NEW] [src/routes/auth.routes.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/routes/auth.routes.js)
Authentication routes mounted on `/api/auth`.

---

### Backend - Product Management (Multi-Vendor)

#### [NEW] [src/models/Category.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/models/Category.js)
Category schema: name, slug, description, parent (for nested categories), image.

#### [NEW] [src/models/Product.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/models/Product.js)
Product schema: **vendor reference**, title, description, price, discountedPrice, discountPercent, quantity, brand, color, sizes array, images array, category, **vendorApprovalStatus (PENDING, APPROVED, REJECTED)**, isActive, ratings array, reviews array, numRatings, totalSales, createdAt.

#### [NEW] [src/controllers/productController.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/controllers/productController.js)
Public endpoints: getAllProducts (with **vendor filter**, pagination, filtering, sorting), getProductById, searchProducts, **getProductsByVendor**, getVendorShopPage.

#### [NEW] [src/controllers/vendorProductController.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/controllers/vendorProductController.js)
Vendor endpoints: createProduct (**vendor-specific**), updateOwnProduct, deleteOwnProduct, getMyProducts, uploadProductImages.

#### [NEW] [src/controllers/superAdminProductController.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/controllers/superAdminProductController.js)
SuperAdmin endpoints: getAllProducts (all vendors), approveProduct, rejectProduct, deleteAnyProduct, **manageFeaturedProducts**.

#### [NEW] [src/routes/product.routes.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/routes/product.routes.js)
Public product routes on `/api/products`.

#### [NEW] [src/routes/vendorProduct.routes.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/routes/vendorProduct.routes.js)
Vendor product routes on `/api/vendor/products` (vendor can only manage their own products).

#### [NEW] [src/routes/superadminProduct.routes.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/routes/superadminProduct.routes.js)
SuperAdmin product routes on `/api/superadmin/products` (platform-wide product management).

---

### Backend - Cart & Orders (Multi-Vendor)

#### [NEW] [src/models/Cart.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/models/Cart.js)
Cart schema: user reference, cartItems array (**grouped by vendor**), totalPrice, totalDiscountedPrice, totalItem, discount.

#### [NEW] [src/models/CartItem.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/models/CartItem.js)
CartItem schema: cart reference, product reference, **vendor reference**, size, quantity, price, discountedPrice.

#### [NEW] [src/models/Order.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/models/Order.js)
Order schema: user, **vendor reference**, orderItems array, orderDate, deliveryDate, shippingAddress, paymentDetails, totalPrice, totalDiscountedPrice, discount, **platformCommission, vendorEarnings**, orderStatus (PENDING, PLACED, CONFIRMED, SHIPPED, DELIVERED, CANCELLED), **vendorPayoutStatus (PENDING, PROCESSING, COMPLETED)**, createdAt.

#### [NEW] [src/models/VendorPayout.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/models/VendorPayout.js)
Vendor payout tracking: vendor, amount, orders array, status (PENDING, PROCESSING, COMPLETED), transactionId, paymentMethod, createdAt, completedAt.

#### [NEW] [src/controllers/cartController.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/controllers/cartController.js)
Endpoints: addToCart, getCart (**with vendor grouping**), updateCartItem, removeCartItem, clearCart.

#### [NEW] [src/controllers/orderController.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/controllers/orderController.js)
Customer endpoints: createOrder (**splits cart by vendor, creates separate orders**), getUserOrders, getOrderById, cancelOrder.

#### [NEW] [src/controllers/vendorOrderController.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/controllers/vendorOrderController.js)
Vendor endpoints: getMyOrders, updateOrderStatus (vendor can only update their own orders), getOrderDetails, getPayoutHistory.

#### [NEW] [src/controllers/superAdminOrderController.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/controllers/superAdminOrderController.js)
SuperAdmin endpoints: getAllOrders (all vendors), processVendorPayouts, getPayoutRequests, approvePayout, **getPlatformRevenue**.

#### [NEW] [src/routes/cart.routes.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/routes/cart.routes.js)
Cart routes on `/api/cart`.

#### [NEW] [src/routes/order.routes.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/routes/order.routes.js)
Customer order routes on `/api/orders`.

#### [NEW] [src/routes/vendorOrder.routes.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/routes/vendorOrder.routes.js)
Vendor order routes on `/api/vendor/orders`.

#### [NEW] [src/routes/superadminOrder.routes.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/routes/superadminOrder.routes.js)
SuperAdmin order routes on `/api/superadmin/orders`.

---

### Backend - Reviews, Ratings & Payment (Multi-Vendor)

#### [NEW] [src/models/Review.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/models/Review.js)
Review schema: product reference, **vendor reference** (optional, for vendor reviews), user, review text, createdAt.

#### [NEW] [src/models/Rating.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/models/Rating.js)
Rating schema: product reference, **vendor reference** (optional, for vendor ratings), user, rating (1-5), createdAt.

#### [NEW] [src/controllers/reviewController.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/controllers/reviewController.js)
Endpoints: createProductReview, **createVendorReview**, getAllProductReviews, **getAllVendorReviews**, deleteReview.

#### [NEW] [src/controllers/ratingController.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/controllers/ratingController.js)
Endpoints: createProductRating, **createVendorRating**, getProductRatings, **getVendorRatings**.

#### [NEW] [src/controllers/paymentController.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/controllers/paymentController.js)
Razorpay integration: createPaymentOrder (**with commission calculation**), verifyPayment, webhookHandler, **processVendorPayout**, **calculateCommission**.

#### [NEW] [src/routes/review.routes.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/routes/review.routes.js)
Review routes on `/api/reviews`.

#### [NEW] [src/routes/rating.routes.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/routes/rating.routes.js)
Rating routes on `/api/ratings`.

#### [NEW] [src/routes/payment.routes.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/routes/payment.routes.js)
Payment routes on `/api/payment`.

---

### Backend - Utilities & Error Handling

#### [NEW] [src/middleware/errorHandler.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/middleware/errorHandler.js)
Global error handling middleware with proper status codes and error messages.

#### [NEW] [src/utils/ApiError.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/utils/ApiError.js)
Custom error class for consistent error responses.

#### [NEW] [src/utils/validators.js](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/backend/src/utils/validators.js)
Input validation helpers using express-validator.

---

### Frontend - Shared Setup (Both Apps)

#### [NEW] [shared/](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/shared/)
Shared folder for code reuse between customer-app and admin-app:
- `components/ui/` - Button, Input, Card, Badge (shared UI components)
- `types/` - TypeScript types from API
- `utils/` - Helper functions, formatters
- `lib/axios.ts` - Configured axios instance
- `hooks/` - Custom React hooks

**Dependencies** (both apps):
- axios, react-hook-form, zod
- @reduxjs/toolkit, react-redux
- react-hot-toast
- next-themes
- framer-motion
- lucide-react
- sharp

---

### Frontend - Customer App Setup

#### [NEW] [customer-app/package.json](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/customer-app/package.json)
Customer-focused dependencies (lighter bundle).

#### [NEW] [customer-app/.env.local](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/customer-app/.env.local)
Environment variables: `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_RAZORPAY_KEY`.

#### [NEW] [customer-app/src/store/store.ts](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/customer-app/src/store/store.ts)
Redux store for customer app: authSlice, cartSlice, productSlice.

---

### Frontend - Admin App Setup

#### [NEW] [admin-app/package.json](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/admin-app/package.json)
Admin dependencies including **recharts** for analytics, **date-fns** for date formatting.

#### [NEW] [admin-app/.env.local](file:///c:/Users/rjven/Desktop/Front-End%20Domination/ecommerce-mern-clg/ecommerce-mern-clg/NewEcommerce/admin-app/.env.local)
Environment variables for admin API access.

### Automated Testing

#### Backend API Tests
```bash
# Navigate to backend directory
cd backend

# Install development dependencies (jest, supertest)
npm install --save-dev jest supertest

# Run API tests
npm test
```

**Test Coverage**:
- Authentication endpoints (register, login, token validation)
- Product CRUD operations
- Cart operations (add, update, remove)
- Order creation and status updates
- Input validation for all endpoints

#### Frontend Build & Lint
```bash
# Navigate to frontend directory
cd frontend

# Check TypeScript compilation
npm run build

# Run linting
npm run lint
```

### Manual Verification

#### 1. Backend API Verification (Using Postman/Thunder Client)
- **Start Backend**: Run `cd backend && npm run dev`, verify server starts on port 5000
- **Test Authentication**:
  1. POST `/api/auth/register` with new user credentials
  2. POST `/api/auth/login` with registered credentials
  3. GET `/api/auth/me` with JWT token to verify authentication
- **Test Product API**:
  1. Create admin user and login
  2. POST `/api/admin/products` to create a product (admin only)
  3. GET `/api/products` to fetch all products (public)
  4. GET `/api/products/:id` to fetch single product
- **Test Cart API** (requires authentication):
  1. POST `/api/cart/add` to add product to cart
  2. GET `/api/cart` to view cart
  3. PUT `/api/cart/update/:id` to update quantity
- **Test Order API**:
  1. POST `/api/orders` to create order from cart
  2. GET `/api/orders` to view user orders
  
#### 2. Frontend User Flow
- **Start Frontend**: Run `cd frontend && npm run dev`, verify app loads at localhost:3000
- **Homepage**:
  1. Verify hero section displays
  2. Check featured products load from API
  3. Test category navigation
- **Authentication Flow**:
  1. Navigate to `/auth/register` and create new account
  2. Logout and login at `/auth/login`
  3. Verify redirect after successful login
- **Product Browsing**:
  1. Navigate to `/products` and verify product grid loads
  2. Test filters (category, price range)
  3. Test sorting (price, newest)
  4. Click product card to view `/products/[id]`
- **Shopping Cart**:
  1. Add product to cart from product detail page
  2. Verify cart icon updates with item count
  3. Navigate to `/cart` and verify items display
  4. Update quantity and verify price recalculates
  5. Remove item from cart
- **Checkout Process**:
  1. Proceed to checkout from cart page
  2. Fill shipping address form
  3. Complete payment (test mode)
  4. Verify order confirmation page
- **User Dashboard**:
  1. Navigate to `/dashboard/orders`
  2. Verify order appears in order history with correct status
  3. Update profile at `/dashboard/profile`

#### 3. Admin Dashboard
- **Login as Admin**: Use admin credentials
- **Product Management**:
  1. Navigate to `/admin/products`
  2. Create new product with images
  3. Edit existing product
  4. Delete product
- **Order Management**:
  1. Navigate to `/admin/orders`
  2. View all orders in table
  3. Update order status (PLACED → SHIPPED → DELIVERED)
  4. Verify user sees updated status in their dashboard

#### 4. Responsive Design Testing
- Test all pages on mobile (375px), tablet (768px), and desktop (1920px) viewports
- Verify navigation menu works on mobile
- Check touch interactions for cart quantity controls

#### 5. Performance & SEO
- Run Lighthouse audit on homepage (target: 90+ performance, 100 SEO)
- Verify all images use Next.js Image component with optimization
- Check meta tags on all pages

### User Acceptance Testing

**USER: Please manually verify the following after implementation**:
1. Complete a full purchase flow from browsing to checkout
2. Test admin dashboard functionality for managing products and orders
3. Verify email notifications (if implemented)
4. Test on your preferred browsers (Chrome, Firefox, Safari)
5. Provide feedback on UI/UX and any missing features
