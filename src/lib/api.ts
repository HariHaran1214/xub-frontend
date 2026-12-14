import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const envBaseUrl = (import.meta as any).env?.VITE_API_BASE_URL;
const baseUrl = envBaseUrl && !String(envBaseUrl).includes('railway.app') ? envBaseUrl : '/api';

const api = axios.create({
    baseURL: baseUrl,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config || {};
        const url: string = originalRequest.url || '';

        const isAuthEndpoint =
            url.includes('/auth/login') ||
            url.includes('/auth/register') ||
            url.includes('/auth/refresh') ||
            url.includes('/auth/logout');

        if (error.response?.status === 401 && !originalRequest._retry && !isAuthEndpoint) {
            originalRequest._retry = true;
            try {
                await axios.post(`${baseUrl}/auth/refresh`, {}, { withCredentials: true });
                return api(originalRequest);
            } catch (refreshError) {
                useAuthStore.getState().clearAuth();
                if (typeof window !== 'undefined' && window.location.pathname.startsWith('/dashboard')) {
                    window.location.href = '/login';
                }
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default api;
