import api from './api';

export const authService = {
    login: async (email, password) => {
        const response = await api.post('auth/login', { email, password });
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
        }
        return response.data;
    },

    // 🌟 FIXED: Changed 'username' parameter parameter mapping to 'name' to align with the backend validation rules
    register: async (name, email, password) => {
        const response = await api.post('auth/register', { name, email, password });
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
        }
        return response.data;
    },

    getMe: async () => {
        const response = await api.get('auth/me');
        return response.data;
    },

    logout: () => {
        localStorage.removeItem('token');
    }
};

export default authService;