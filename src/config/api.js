// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const config = {
  apiUrl: API_BASE_URL,
  endpoints: {
    health: `${API_BASE_URL}/`,
    healthCheck: `${API_BASE_URL}/api/health`,
    courses: `${API_BASE_URL}/api/courses`,
    auth: {
      register: `${API_BASE_URL}/api/auth/register`,
      login: `${API_BASE_URL}/api/auth/login`,
      logout: `${API_BASE_URL}/api/auth/logout`,
      me: `${API_BASE_URL}/api/auth/me`,
    },
    payments: {
      createOrder: `${API_BASE_URL}/api/payments/create-order`,
      verifyPayment: `${API_BASE_URL}/api/payments/verify-payment`,
    },
  },
};

export default config;
