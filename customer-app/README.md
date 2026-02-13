# E-Commerce Customer Website

Modern e-commerce customer-facing website for multi-vendor platform built with Next.js and TypeScript.

## 🎯 Features

- **Homepage**: Featured products, categories, vendor highlights
- **Product Catalog**: Browse products with advanced filters
- **Product Details**: Detailed product information with images
- **Shopping Cart**: Multi-vendor cart with multi-currency support
- **Checkout**: Secure checkout with multiple payment options
- **User Profile**: Order history, saved addresses, wishlist
- **Product Reviews**: Rate and review products
- **Vendor Stores**: Browse individual vendor shops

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
   git clone https://github.com/yourusername/ecommerce-customer-web.git
   cd ecommerce-customer-web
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

## 🗂️ Project Structure

```
customer-app/
├── app/                    # Next.js 15 app directory
│   ├── products/          # Product pages
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout flow
│   ├── profile/           # User profile
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── ProductCard.tsx   # Product display
│   └── Header.tsx        # Site header
├── services/             # API services
├── store/                # Redux store
└── lib/                  # Utilities
```

## 🚀 Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Import repository in Vercel
3. Add environment variable:
   ```
   NEXT_PUBLIC_API_URL=https://your-api.com/api
   ```
4. Deploy!

## 📝 License

MIT

## 👨‍💻 Author

Your Name
