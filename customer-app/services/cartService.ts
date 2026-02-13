import api from '../lib/axios';

export const cartService = {
    getCart: async () => {
        const response = await api.get('/cart');
        return response.data;
    },

    getGroupedCart: async () => {
        const response = await api.get('/cart/grouped');
        return response.data;
    },

    addToCart: async (productId: string, quantity: number = 1, size?: string) => {
        const response = await api.post('/cart/add', { productId, quantity, size });
        return response.data;
    },

    updateCartItem: async (cartItemId: string, quantity: number) => {
        const response = await api.put(`/cart/update/${cartItemId}`, { quantity });
        return response.data;
    },

    removeFromCart: async (cartItemId: string) => {
        const response = await api.delete(`/cart/remove/${cartItemId}`);
        return response.data;
    },

    clearCart: async () => {
        const response = await api.delete('/cart/clear');
        return response.data;
    },
};
