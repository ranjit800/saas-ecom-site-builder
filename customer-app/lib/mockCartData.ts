// Mock cart data for development
import type { MockProduct } from './mockData';

export interface MockCartItem {
    _id: string;
    product: MockProduct;
    quantity: number;
    size?: string;
}

export const mockCartItems: MockCartItem[] = [
    {
        _id: 'cart-1',
        product: {
            _id: '1',
            name: 'iPhone 15 Pro Max',
            description: 'Latest flagship smartphone with A17 Pro chip',
            price: 134900,
            discountedPrice: 129900,
            currency: 'INR' as const,
            images: ['https://images.unsplash.com/photo-1696446702183-cbd50213bb1c?w=500'],
            category: 'Electronics',
            vendor: {
                _id: 'v1',
                shopName: 'TechHub India',
            },
            stock: 15,
            rating: 4.8,
            numRatings: 234,
        },
        quantity: 1,
    },
    {
        _id: 'cart-2',
        product: {
            _id: '4',
            name: 'Sony WH-1000XM5',
            description: 'Industry-leading noise cancelling wireless headphones',
            price: 29999,
            discountedPrice: 27999,
            currency: 'INR' as const,
            images: ['https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500'],
            category: 'Electronics',
            vendor: {
                _id: 'v3',
                shopName: 'AudioPro',
            },
            stock: 32,
            rating: 4.9,
            numRatings: 678,
        },
        quantity: 2,
    },
    {
        _id: 'cart-3',
        product: {
            _id: '3',
            name: 'Nike Air Jordan 1',
            description: 'Classic basketball sneakers with premium leather',
            price: 120,
            discountedPrice: 99,
            currency: 'USD' as const,
            images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'],
            category: 'Fashion',
            vendor: {
                _id: 'v2',
                shopName: 'SneakerWorld',
            },
            stock: 25,
            rating: 4.7,
            numRatings: 456,
        },
        quantity: 1,
    },
    {
        _id: 'cart-4',
        product: {
            _id: '7',
            name: 'Minimalist Watch',
            description: 'Elegant timepiece with leather strap',
            price: 199,
            discountedPrice: 149,
            currency: 'USD' as const,
            images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'],
            category: 'Fashion',
            vendor: {
                _id: 'v6',
                shopName: 'Timeless Watches',
            },
            stock: 18,
            rating: 4.7,
            numRatings: 234,
        },
        quantity: 1,
    },
];
