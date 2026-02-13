import axios from '@/lib/axios';
import { Vendor } from '@/types';

export const vendorService = {
    // Get all vendors with optional filters (SUPERADMIN)
    async getAllVendors(params?: {
        status?: 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED';
        search?: string;
        page?: number;
        limit?: number;
    }) {
        const response = await axios.get('/superadmin/vendors', { params });
        return response.data;
    },

    // Get pending vendor approvals (SUPERADMIN)
    async getPendingVendors() {
        const response = await axios.get('/superadmin/vendors', { params: { status: 'PENDING' } });
        return response.data;
    },

    // Get single vendor details (SUPERADMIN)
    async getVendorById(id: string) {
        const response = await axios.get(`/superadmin/vendors/${id}`);
        return response.data;
    },

    // Approve vendor (SUPERADMIN)
    async approveVendor(id: string) {
        const response = await axios.put(`/superadmin/vendors/${id}/approve`);
        return response.data;
    },

    // Reject vendor (SUPERADMIN)
    async rejectVendor(id: string, reason?: string) {
        const response = await axios.put(`/superadmin/vendors/${id}/reject`, { reason });
        return response.data;
    },

    // Suspend vendor (SUPERADMIN)
    async suspendVendor(id: string, reason?: string) {
        const response = await axios.put(`/superadmin/vendors/${id}/suspend`, { reason });
        return response.data;
    },

    // Update vendor commission (SUPERADMIN)
    async updateCommission(id: string, commission: number) {
        const response = await axios.put(`/superadmin/vendors/${id}/commission`, { commission });
        return response.data;
    },

    // Create vendor profile (for logged-in vendor)
    async createVendorProfile(data: any) {
        const response = await axios.post('/vendor/apply', data);
        return response.data;
    },

    // Get vendor's own profile (VENDOR)
    async getVendorProfile() {
        const response = await axios.get('/vendor/profile');
        return response.data;
    },

    // Update vendor profile (VENDOR)
    async updateVendorProfile(data: any) {
        const response = await axios.put('/vendor/profile', data);
        return response.data;
    },
};
