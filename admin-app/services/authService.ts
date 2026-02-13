import axios from '../lib/axios';

interface SendOTPPayload {
    type: 'mobile' | 'email';
    value: string;
}

interface VerifyOTPPayload {
    type: 'mobile' | 'email';
    value: string;
    otp: string;
}

const authService = {
    // Send OTP to mobile or email
    async sendOTP(payload: SendOTPPayload) {
        const response = await axios.post('/auth/send-otp', payload);
        return response.data;
    },

    // Verify OTP
    async verifyOTP(payload: VerifyOTPPayload) {
        const response = await axios.post('/auth/verify-otp', payload);
        return response.data;
    },

    // Register user
    async register(userData: any) {
        const response = await axios.post('/auth/register', userData);
        return response.data;
    },

    // Login
    async login(credentials: { email: string; password: string }) {
        const response = await axios.post('/auth/login', credentials);
        return response.data;
    },
};

export default authService;
