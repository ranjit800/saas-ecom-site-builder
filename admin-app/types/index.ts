// User & Auth Types
export interface User {
    _id: string;
    name: string;
    email: string;
    mobile?: string;
    role: 'CUSTOMER' | 'VENDOR' | 'SUPERADMIN';
    createdAt: string;
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
}

// Vendor Types
export interface Vendor {
    _id: string;
    user: User;
    shopName: string;
    shopDescription?: string;
    businessAddress?: string;
    businessPhone?: string;
    businessEmail?: string;
    gstNumber?: string;
    panNumber?: string;
    bankDetails?: {
        accountNumber: string;
        ifscCode: string;
        accountHolderName: string;
        bankName: string;
    };
    status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED';
    commission: number;
    createdAt: string;
    updatedAt: string;
}

// Product Types
export interface Product {
    _id: string;
    name: string;
    description: string;
    price: number;
    discountPrice?: number;
    currency: 'INR' | 'USD';
    category: Category;
    vendor: Vendor;
    images: string[];
    stock: number;
    isActive: boolean;
    specifications?: { key: string; value: string }[];
    createdAt: string;
    updatedAt: string;
}

// Category Types
export interface Category {
    _id: string;
    name: string;
    description?: string;
    createdAt: string;
    updatedAt: string;
}

// Order Types
export interface OrderItem {
    product: Product;
    quantity: number;
    price: number;
    currency: 'INR' | 'USD';
}

export interface Order {
    _id: string;
    orderNumber: string;
    customer: User;
    items: OrderItem[];
    totalAmount: number;
    currency: 'INR' | 'USD';
    status: 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
    shippingAddress: {
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
    };
    paymentMethod: string;
    paymentStatus: 'PENDING' | 'PAID' | 'FAILED';
    createdAt: string;
    updatedAt: string;
}

// Platform Stats Types
export interface PlatformStats {
    totalVendors: number;
    totalCustomers: number;
    totalOrders: number;
    totalRevenue: {
        INR: number;
        USD: number;
    };
    pendingVendors: number;
    activeProducts: number;
}

// Shop & Store Builder Types
export interface ShopSection {
    id: string;
    type: 'banner-swiper' | 'product-swiper' | 'product-grid' | 'featured-products' | 'main-products' | 'hero-banner' | 'rich-text' | 'newsletter' | 'testimonials';
    title?: string;
    position: number;
    enabled: boolean;
    banners?: {
        image: string;
        link?: string;
        altText?: string;
    }[];
    productLayout?: {
        type: 'swiper' | 'grid';
        columns?: number;
        rows?: number;
        showCount?: number;
    };
    productFilter?: {
        category?: string;
        onSale?: boolean;
        featured?: boolean;
        newArrivals?: boolean;
    };
    showSeeAll?: boolean;
    seeAllText?: string;
    seeAllLink?: string;
    content?: {
        heading?: string;
        text?: string;
        html?: string;
        images?: string[];
    };
}

export interface ShopDesign {
    colors: {
        primary: string;
        secondary: string;
        background: string;
        text: string;
    };
    fonts: {
        heading: string;
        body: string;
    };
    logo?: string;
    banner?: string;
    tagline?: string;
    announcementBar?: {
        enabled: boolean;
        text: string;
        backgroundColor?: string;
        textColor?: string;
        link?: string;
    };
}

export interface Shop {
    _id: string;
    vendor: Vendor | string;
    slug: string;
    displayName?: string; // Virtual or computed if needed
    storeDesign: ShopDesign;
    advancedSections: ShopSection[];
    components: {
        header: { showLogo: boolean; showSearch: boolean; showCart: boolean };
        hero: { enabled: boolean; image?: string; title?: string; subtitle?: string; ctaText?: string; ctaLink?: string };
        about: { enabled: boolean; story?: string; image?: string };
        testimonials: { enabled: boolean; reviews: any[] };
    };
    productFilters: {
        showPriceFilter: boolean;
        showCategoryFilter: boolean;
        showColorFilter: boolean;
        showSizeFilter: boolean;
        showStockFilter: boolean;
        showSaleFilter: boolean;
        defaultSort: string;
        defaultView: 'grid' | 'list';
        gridColumns: number;
        productsPerPage: number;
    };
    socialMedia?: {
        facebook?: string;
        instagram?: string;
        twitter?: string;
        linkedin?: string;
        website?: string;
        whatsapp?: string;
    };
    isPublished: boolean;
    isVerified: boolean;
    createdAt?: string;
    updatedAt?: string;
}
