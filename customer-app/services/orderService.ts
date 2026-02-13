import api from '../lib/axios';

interface ShippingAddress {
    fullName: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
}

interface CreateOrderData {
    shippingAddress: ShippingAddress;
    paymentMethod: 'CASH_ON_DELIVERY' | 'RAZORPAY';
    customerNotes?: string;
}

export const orderService = {
    createOrder: async (data: CreateOrderData) => {
        const response = await api.post('/orders', data);
        return response.data;
    },

    getUserOrders: async (status?: string, page: number = 1, limit: number = 10) => {
        const params: any = { page, limit };
        if (status) params.status = status;
        const response = await api.get('/orders/my-orders', { params });
        return response.data;
    },

    getOrderById: async (orderId: string) => {
        const response = await api.get(`/orders/${orderId}`);
        return response.data;
    },

    cancelOrder: async (orderId: string, reason: string) => {
        const response = await api.put(`/orders/${orderId}/cancel`, { reason });
        return response.data;
    },
};
