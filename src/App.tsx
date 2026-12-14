import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import DashboardLayout from './components/layout/DashboardLayout';

// Lazy load pages
const LandingPage = lazy(() => import('./pages/LandingPage'));
const ChoosePath = lazy(() => import('./pages/ChoosePath'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const AIChatPage = lazy(() => import('./pages/AIChatPage'));

// Investor Pages
const InvestorDashboard = lazy(() => import('./pages/dashboards/InvestorDashboard'));
const ExploreProjects = lazy(() => import('./pages/dashboards/ExploreProjects'));
const Portfolio = lazy(() => import('./pages/dashboards/Portfolio'));

// Ideator Pages
const IdeatorStudio = lazy(() => import('./pages/dashboards/IdeatorStudio'));
const TeamAssembly = lazy(() => import('./pages/dashboards/TeamAssembly'));

// Executor Pages
const ExecutorWorkshop = lazy(() => import('./pages/dashboards/ExecutorWorkshop'));
const ExecutorTasks = lazy(() => import('./pages/dashboards/ExecutorTasks'));

// Expert Pages
const ExpertDashboard = lazy(() => import('./pages/dashboards/ExpertDashboard'));
const ExpertPerformance = lazy(() => import('./pages/dashboards/ExpertPerformance'));

// Shared Dashboard Pages
const EarningsPage = lazy(() => import('./pages/dashboards/EarningsPage'));

function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode; allowedRoles?: string[] }) {
    const { isAuthenticated, user } = useAuthStore();
    if (!isAuthenticated) return <Navigate to="/login" replace />;
    if (allowedRoles && user && !allowedRoles.includes(user.role)) {
        return <Navigate to={`/dashboard/${user.role.toLowerCase()}`} replace />;
    }
    return <>{children}</>;
}

function DashboardIndexRedirect() {
    const { user } = useAuthStore();
    const rolePath = user?.role ? user.role.toLowerCase() : 'investor';
    return <Navigate to={`/dashboard/${rolePath}`} replace />;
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
                    <Route path="/login" element={isAuthenticated ? <Navigate to={`/dashboard/${user?.role.toLowerCase()}`} replace /> : <LoginPage />} />
                    <Route path="/register" element={isAuthenticated ? <Navigate to={`/dashboard/${user?.role.toLowerCase()}`} replace /> : <RegisterPage />} />

                    {/* Dashboard routes */}
                    <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
                        <Route index element={<DashboardIndexRedirect />} />

                        {/* Investor */}
                        <Route path="investor" element={<ProtectedRoute allowedRoles={['INVESTOR']}><InvestorDashboard /></ProtectedRoute>} />
                        <Route path="investor/projects" element={<ProtectedRoute allowedRoles={['INVESTOR']}><ExploreProjects /></ProtectedRoute>} />
                        <Route path="investor/portfolio" element={<ProtectedRoute allowedRoles={['INVESTOR']}><Portfolio /></ProtectedRoute>} />

                        {/* Ideator */}
                        <Route path="ideator" element={<ProtectedRoute allowedRoles={['IDEATOR']}><IdeatorStudio /></ProtectedRoute>} />
                        <Route path="ideator/team" element={<ProtectedRoute allowedRoles={['IDEATOR']}><TeamAssembly /></ProtectedRoute>} />

                        {/* Executor */}
                        <Route path="executor" element={<ProtectedRoute allowedRoles={['EXECUTOR']}><ExecutorWorkshop /></ProtectedRoute>} />
                        <Route path="executor/tasks" element={<ProtectedRoute allowedRoles={['EXECUTOR']}><ExecutorTasks /></ProtectedRoute>} />
                        <Route path="executor/earnings" element={<ProtectedRoute allowedRoles={['EXECUTOR']}><EarningsPage /></ProtectedRoute>} />

                        {/* Expert */}
                        <Route path="expert" element={<ProtectedRoute allowedRoles={['EXPERT']}><ExpertDashboard /></ProtectedRoute>} />
                        <Route path="expert/earnings" element={<ProtectedRoute allowedRoles={['EXPERT']}><EarningsPage /></ProtectedRoute>} />
                        <Route path="expert/performance" element={<ProtectedRoute allowedRoles={['EXPERT']}><ExpertPerformance /></ProtectedRoute>} />

                        {/* Common authenticated routes */}
                        <Route path="ai-chat" element={<AIChatPage />} />
                        <Route path="profile" element={<ProfilePage />} />
                    </Route>

                    {/* Catch all */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
}
