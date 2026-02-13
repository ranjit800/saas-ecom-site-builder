import axios from '@/lib/axios';
import { Product } from '@/types';

export const productService = {
    // Get vendor's own products
    async getProducts(params?: {
        category?: string;
        search?: string;
        page?: number;
        limit?: number;
        status?: string;
    }) {
        const response = await axios.get('/products/vendor/my-products', { params });
        return response.data;
    },

    // Get single product
    async getProductById(id: string) {
        const response = await axios.get(`/products/${id}`);
        return response.data;
    },

    // Create product (VENDOR only)
    async createProduct(data: any) {
        const response = await axios.post('/products', data);
        return response.data;
    },

    // Update product
    async updateProduct(id: string, data: any) {
        const response = await axios.put(`/products/${id}`, data);
        return response.data;
    },

    // Delete product
    async deleteProduct(id: string) {
        const response = await axios.delete(`/products/${id}`);
        return response.data;
    },

    // Toggle product active status
    async toggleProductStatus(id: string, isActive: boolean) {
        const status = isActive ? 'ACTIVE' : 'INACTIVE';
        const response = await axios.put(`/products/${id}`, { status });
        return response.data;
    },

    // Upload product images
    async uploadImages(files: File[]) {
        const formData = new FormData();
        files.forEach((file) => formData.append('images', file));

        const response = await axios.post('/products/upload-images', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },
};
