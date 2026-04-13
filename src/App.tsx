import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import DashboardLayout from './components/layout/DashboardLayout';

// Lazy load pages
const LandingPage = lazy(() => import('./pages/LandingPage'));
const ChoosePath = lazy(() => import('./pages/ChoosePath'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const InvestorDashboard = lazy(() => import('./pages/dashboards/InvestorDashboard'));
const IdeatorStudio = lazy(() => import('./pages/dashboards/IdeatorStudio'));
const ExecutorWorkshop = lazy(() => import('./pages/dashboards/ExecutorWorkshop'));
const ExpertDashboard = lazy(() => import('./pages/dashboards/ExpertDashboard'));
const AIChatPage = lazy(() => import('./pages/AIChatPage'));

function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode; allowedRoles?: string[] }) {
    const { isAuthenticated, user } = useAuthStore();
    if (!isAuthenticated) return <Navigate to="/login" replace />;
    if (allowedRoles && user && !allowedRoles.includes(user.role)) {
        return <Navigate to={`/dashboard/${user.role.toLowerCase()}`} replace />;
    }
    return <>{children}</>;
}

function LoadingSpinner() {
    return (
        <div className="min-h-screen bg-xub-bg flex items-center justify-center">
            <div className="w-12 h-12 border-3 border-xub-teal/20 border-t-xub-teal rounded-full animate-spin" />
        </div>
    );
}

export default function AppRouter() {
    const { isAuthenticated, user } = useAuthStore();

    return (
        <BrowserRouter>
            <Suspense fallback={<LoadingSpinner />}>
                <Routes>
                    {/* Public routes */}
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/choose-path" element={<ChoosePath />} />
                    <Route path="/login" element={isAuthenticated ? <Navigate to={`/dashboard/${user?.role.toLowerCase()}`} /> : <LoginPage />} />
                    <Route path="/register" element={isAuthenticated ? <Navigate to={`/dashboard/${user?.role.toLowerCase()}`} /> : <RegisterPage />} />

                    {/* Dashboard routes */}
                    <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
                        <Route path="investor" element={<ProtectedRoute allowedRoles={['INVESTOR']}><InvestorDashboard /></ProtectedRoute>} />
                        <Route path="ideator" element={<ProtectedRoute allowedRoles={['IDEATOR']}><IdeatorStudio /></ProtectedRoute>} />
                        <Route path="executor" element={<ProtectedRoute allowedRoles={['EXECUTOR']}><ExecutorWorkshop /></ProtectedRoute>} />
                        <Route path="expert" element={<ProtectedRoute allowedRoles={['EXPERT']}><ExpertDashboard /></ProtectedRoute>} />
                        <Route path="ai-chat" element={<AIChatPage />} />
                    </Route>

                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
}
