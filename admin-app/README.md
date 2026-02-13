# E-Commerce Admin Dashboard

Modern admin dashboard for multi-vendor e-commerce platform built with Next.js 15 and TypeScript.

## 🎯 Features

### SUPERADMIN Features
- **Dashboard**: Platform-wide statistics and metrics
- **Vendor Management**: Approve, reject, suspend vendors
- **Category Management**: Create and manage product categories
- **Order Management**: View all platform orders
- **Revenue & Stats**: Platform analytics and commission tracking
- **Settings**: Configure platform settings (commission, tax, vendor requirements)

### VENDOR Features
- **Dashboard**: Vendor-specific statistics
- **Product Management**: Full CRUD operations for products
- **Order Management**: View and update order status
- **Shop Settings**: Manage business information and bank details

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios
- **Forms**: React Hook Form
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## 📋 Prerequisites

- Node.js (v18 or higher)
- Backend API running

## ⚙️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ecommerce-admin.git
   cd ecommerce-admin
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   
   Create `.env.local` file:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000)

## 🔑 Login Credentials

**SUPERADMIN:**
- Email: `superadmin@gmail.com`
- Password: `super123456`

**VENDOR:**
- Email: `vendor@gmail.com`
- Password: `vendor123456`

## 🗂️ Project Structure

```
admin-app/
├── app/                    # Next.js 15 app directory
│   ├── superadmin/        # SUPERADMIN pages
│   ├── vendor/            # VENDOR pages
│   ├── login/             # Auth pages
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── Sidebar.tsx       # Navigation sidebar
│   └── DashboardLayout.tsx
├── services/             # API services
├── store/                # Redux store
├── types/                # TypeScript types
└── lib/                  # Utilities
```

## 🎨 UI Components

18 reusable components built with Tailwind CSS:
- Button, Input, Card, Badge, Modal
- Table, Select, Checkbox, Radio, Switch
- Tabs, Alert, Avatar, Breadcrumbs, Tooltip
- Loader, Skeleton, EmptyState

## 🚀 Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Import repository in Vercel
3. Add environment variable:
   ```
   NEXT_PUBLIC_API_URL=https://your-api.com/api
   ```
4. Deploy!

## 📸 Screenshots

### SUPERADMIN Dashboard
![SUPERADMIN Dashboard](./screenshots/superadmin-dashboard.png)

### Vendor Management
![Vendor Management](./screenshots/vendor-management.png)

### Product Management
![Product Management](./screenshots/product-management.png)

## 📝 License

MIT

## 👨‍💻 Author

Ranjit Jana

