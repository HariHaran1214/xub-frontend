import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserRole } from '../types';
import api from '../lib/api';

export interface RegisterPayload {
    name: string;
    email: string;
    password: string;
    role: UserRole;
    phone?: string;
    bio?: string;
    sectorExpertise?: string;
    ideaStage?: string;
    specialization?: string;
    experienceLevel?: string;
    portfolioUrl?: string;
    investmentRange?: string;
    sectorsOfInterest?: string[];
    skills?: string[];
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (data: RegisterPayload) => Promise<void>;
    fetchMe: () => Promise<void>;
    logout: () => void;
    clearAuth: () => void;
    setUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            isLoading: false,

            login: async (email: string, password: string) => {
                set({ isLoading: true });
                try {
                    const res = await api.post('/auth/login', { email, password });
                    const data = res.data.data;
                    set({
                        user: {
                            userId: data.userId,
                            name: data.name,
                            email: data.email,
                            role: data.role,
                            phone: data.phone,
                            emailVerified: data.emailVerified,
                            phoneVerified: data.phoneVerified,
                            kycStatus: data.kycStatus,
                            totpEnabled: data.totpEnabled,
                            subscriptionPlan: data.subscriptionPlan,
                        },
                        isAuthenticated: true,
                        isLoading: false,
                    });
                } catch (error) {
                    set({ isLoading: false });
                    throw error;
                }
            },

            register: async (data) => {
                set({ isLoading: true });
                try {
                    const res = await api.post('/auth/register', data);
                    const userData = res.data.data;
                    set({
                        user: {
                            userId: userData.userId,
                            name: userData.name,
                            email: userData.email,
                            role: userData.role,
                            phone: userData.phone,
                            emailVerified: userData.emailVerified,
                            phoneVerified: userData.phoneVerified,
                            kycStatus: userData.kycStatus,
                            totpEnabled: userData.totpEnabled,
                            subscriptionPlan: userData.subscriptionPlan,
                        },
                        isAuthenticated: true,
                        isLoading: false,
                    });
                } catch (error) {
                    set({ isLoading: false });
                    throw error;
                }
            },

            fetchMe: async () => {
                try {
                    const res = await api.get('/auth/me');
                    const d = res.data.data;
                    set({
                        user: {
                            userId: d.userId,
                            name: d.name,
                            email: d.email,
                            role: d.role,
                            phone: d.phone,
                            emailVerified: d.emailVerified,
                            phoneVerified: d.phoneVerified,
                            kycStatus: d.kycStatus,
                            totpEnabled: d.totpEnabled,
                            subscriptionPlan: d.subscriptionPlan,
                        },
                        isAuthenticated: true,
                    });
                } catch {
                    set({ user: null, isAuthenticated: false });
                }
            },

            logout: () => {
                api.post('/auth/logout').catch(() => {});
                set({ user: null, isAuthenticated: false });
            },

            clearAuth: () => set({ user: null, isAuthenticated: false }),

            setUser: (user) => set({ user, isAuthenticated: true }),
        }),
        { name: 'xub-auth' }
    )
);
