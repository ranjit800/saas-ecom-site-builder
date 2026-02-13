import axios from '@/lib/axios';
import { Order } from '@/types';

export const orderService = {
    // Get all orders (with optional filtering)
    async getOrders(params?: {
        vendorId?: string;
        status?: 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
        startDate?: string;
        endDate?: string;
        page?: number;
        limit?: number;
    }) {
        const response = await axios.get('/orders', { params });
        return response.data;
    },

    // Get single order details
    async getOrderById(id: string) {
        const response = await axios.get(`/orders/${id}`);
        return response.data;
    },

    // Update order status (VENDOR only)
    async updateOrderStatus(
        id: string,
        status: 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED',
        additionalData?: { trackingNumber?: string; vendorNotes?: string }
    ) {
        const response = await axios.patch(`/orders/${id}/status`, { status, ...additionalData });
        return response.data;
    },

    // Get vendor's orders only (vendorId is determined from auth in backend)
    async getVendorOrders(params?: any) {
        const response = await axios.get(`/orders/vendor`, { params });
        return response.data;
    },
};
