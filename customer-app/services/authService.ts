import api from '../lib/axios';

interface RegisterData {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    mobile?: string;
}

interface LoginData {
    email: string;
    password: string;
}

export const authService = {
    register: async (data: RegisterData) => {
        const response = await api.post('/auth/register', {
            ...data,
            role: 'CUSTOMER', // Always register as customer in customer app
        });
        return response.data;
    },

    login: async (data: LoginData) => {
        const response = await api.post('/auth/login', data);
        return response.data;
    },

    logout: async () => {
        const response = await api.post('/auth/logout');
        return response.data;
    },

    getCurrentUser: async () => {
        const response = await api.get('/auth/me');
        return response.data;
    },
};
