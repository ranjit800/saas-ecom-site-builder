// Mock order data for development
export interface MockOrder {
    _id: string;
    orderNumber: string;
    createdAt: string;
    status: 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
    items: {
        product: {
            _id: string;
            name: string;
            images: string[];
            price: number;
            currency: 'INR' | 'USD';
        };
        quantity: number;
        price: number;
    }[];
    vendor: {
        _id: string;
        shopName: string;
    };
    shippingAddress: {
        fullName: string;
        mobile: string;
        addressLine1: string;
        city: string;
        state: string;
        pincode: string;
        country: string;
    };
    paymentMethod: string;
    subtotal: number;
    currency: 'INR' | 'USD';
}

export const mockOrders: MockOrder[] = [
    {
        _id: 'order-1',
        orderNumber: 'ORD-2024-001',
        createdAt: '2024-01-05T10:30:00Z',
        status: 'DELIVERED',
        items: [
            {
                product: {
                    _id: '1',
                    name: 'iPhone 15 Pro Max',
                    images: ['https://images.unsplash.com/photo-1696446702183-cbd50213bb1c?w=500'],
                    price: 129900,
                    currency: 'INR',
                },
                quantity: 1,
                price: 129900,
            },
        ],
        vendor: {
            _id: 'v1',
            shopName: 'TechHub India',
        },
        shippingAddress: {
            fullName: 'John Doe',
            mobile: '+91 9876543210',
            addressLine1: '123 MG Road',
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400001',
            country: 'India',
        },
        paymentMethod: 'Razorpay',
        subtotal: 129900,
        currency: 'INR',
    },
    {
        _id: 'order-2',
        orderNumber: 'ORD-2024-002',
        createdAt: '2024-01-04T15:20:00Z',
        status: 'SHIPPED',
        items: [
            {
                product: {
                    _id: '4',
                    name: 'Sony WH-1000XM5',
                    images: ['https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500'],
                    price: 27999,
                    currency: 'INR',
                },
                quantity: 2,
                price: 55998,
            },
        ],
        vendor: {
            _id: 'v3',
            shopName: 'AudioPro',
        },
        shippingAddress: {
            fullName: 'John Doe',
            mobile: '+91 9876543210',
            addressLine1: '123 MG Road',
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400001',
            country: 'India',
        },
        paymentMethod: 'Cash on Delivery',
        subtotal: 55998,
        currency: 'INR',
    },
    {
        _id: 'order-3',
        orderNumber: 'ORD-2024-003',
        createdAt: '2024-01-03T09:15:00Z',
        status: 'CONFIRMED',
        items: [
            {
                product: {
                    _id: '3',
                    name: 'Nike Air Jordan 1',
                    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'],
                    price: 99,
                    currency: 'USD',
                },
                quantity: 1,
                price: 99,
            },
            {
                product: {
                    _id: '7',
                    name: 'Minimalist Watch',
                    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'],
                    price: 149,
                    currency: 'USD',
                },
                quantity: 1,
                price: 149,
            },
        ],
        vendor: {
            _id: 'v2',
            shopName: 'SneakerWorld',
        },
        shippingAddress: {
            fullName: 'John Doe',
            mobile: '+91 9876543210',
            addressLine1: '123 MG Road',
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400001',
            country: 'India',
        },
        paymentMethod: 'Razorpay',
        subtotal: 248,
        currency: 'USD',
    },
    {
        _id: 'order-4',
        orderNumber: 'ORD-2024-004',
        createdAt: '2024-01-02T14:45:00Z',
        status: 'PENDING',
        items: [
            {
                product: {
                    _id: '11',
                    name: 'Smart Watch Series 9',
                    images: ['https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500'],
                    price: 34999,
                    currency: 'INR',
                },
                quantity: 1,
                price: 34999,
            },
        ],
        vendor: {
            _id: 'v1',
            shopName: 'TechHub India',
        },
        shippingAddress: {
            fullName: 'John Doe',
            mobile: '+91 9876543210',
            addressLine1: '123 MG Road',
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400001',
            country: 'India',
        },
        paymentMethod: 'Razorpay',
        subtotal: 34999,
        currency: 'INR',
    },
];
