import axios from '@/lib/axios';
import { PlatformStats } from '@/types';

export const statsService = {
    // Get platform statistics (SUPERADMIN only)
    async getPlatformStats() {
        const response = await axios.get('/superadmin/stats');
        return response.data;
    },

    // Get vendor statistics
    async getVendorStats(vendorId?: string) {
        const endpoint = vendorId ? `/vendor/stats/${vendorId}` : '/vendor/stats';
        const response = await axios.get(endpoint);
        return response.data;
    },

    // Get revenue data with date range
    async getRevenueData(params?: {
        startDate?: string;
        endDate?: string;
        vendorId?: string;
    }) {
        const response = await axios.get('/stats/revenue', { params });
        return response.data;
    },

    // Get top performing vendors
    async getTopVendors(limit: number = 10) {
        const response = await axios.get('/stats/top-vendors', { params: { limit } });
        return response.data;
    },
};
