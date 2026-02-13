import axios from '@/lib/axios';
import { Category } from '@/types';

export const categoryService = {
    // Get all categories
    async getCategories() {
        const response = await axios.get('/categories');
        return response.data;
    },

    // Get single category
    async getCategoryById(id: string) {
        const response = await axios.get(`/categories/${id}`);
        return response.data;
    },

    // Create category (SUPERADMIN only)
    async createCategory(data: { name: string; description?: string }) {
        const response = await axios.post('/categories', data);
        return response.data;
    },

    // Update category
    async updateCategory(id: string, data: { name: string; description?: string }) {
        const response = await axios.put(`/categories/${id}`, data);
        return response.data;
    },

    // Delete category
    async deleteCategory(id: string) {
        const response = await axios.delete(`/categories/${id}`);
        return response.data;
    },
};
