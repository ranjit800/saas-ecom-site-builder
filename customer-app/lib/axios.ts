import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
    baseURL: API_URL,
    withCredentials: true, // Important for cookies
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor - Add auth token
api.interceptors.request.use(
    (config) => {
        // Token is handled via HTTP-only cookies
        // But we can add custom headers if needed
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor - Handle errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            // Server responded with error
            const message = error.response.data?.message || 'Something went wrong';

            // Handle specific status codes
            if (error.response.status === 401) {
                // Unauthorized - redirect to login
                if (typeof window !== 'undefined') {
                    window.location.href = '/auth/login';
                }
            }

            return Promise.reject(new Error(message));
        } else if (error.request) {
            // Request made but no response
            return Promise.reject(new Error('No response from server'));
        } else {
            // Request setup error
            return Promise.reject(new Error(error.message));
        }
    }
);

export default api;
