import api from '../lib/axios';

interface GetProductsParams {
    page?: number;
    limit?: number;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    vendor?: string;
    sort?: string;
    search?: string;
}

export const productService = {
    getAllProducts: async (params: GetProductsParams = {}) => {
        const response = await api.get('/products', { params });
        return response.data;
    },

    getProductById: async (id: string) => {
        const response = await api.get(`/products/${id}`);
        return response.data;
    },

    searchProducts: async (query: string) => {
        const response = await api.get(`/products/search?q=${query}`);
        return response.data;
    },

    getProductsByVendor: async (vendorId: string, params: GetProductsParams = {}) => {
        const response = await api.get(`/products/vendor/${vendorId}`, { params });
        return response.data;
    },

    getFeaturedProducts: async () => {
        const response = await api.get('/products?featured=true&limit=10');
        return response.data;
    },
};
