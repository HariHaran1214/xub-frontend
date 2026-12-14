import { NavLink } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import {
    LayoutDashboard, Rocket, Wrench, Shield, MessageSquare,
    TrendingUp, Briefcase, IndianRupee, Users, FolderOpen,
    Bell, Settings, Landmark
} from 'lucide-react';

const roleNavItems: Record<string, { label: string; path: string; icon: React.ReactNode }[]> = {
    INVESTOR: [
        { label: 'Dashboard', path: '/dashboard/investor', icon: <LayoutDashboard size={18} /> },
        { label: 'Marketplace', path: '/dashboard/marketplace', icon: <FolderOpen size={18} /> },
        { label: 'Portfolio & Analytics', path: '/dashboard/investor/portfolio', icon: <TrendingUp size={18} /> },
        { label: 'AI Research', path: '/dashboard/ai-chat', icon: <MessageSquare size={18} /> },
        { label: 'Notifications', path: '/dashboard/notifications', icon: <Bell size={18} /> },
        { label: 'Profile & Settings', path: '/dashboard/settings', icon: <Settings size={18} /> },
    ],
    IDEATOR: [
        { label: 'My Studio', path: '/dashboard/ideator', icon: <Rocket size={18} /> },
        { label: 'Team Assembly', path: '/dashboard/ideator/team', icon: <Users size={18} /> },
        { label: 'Funding & Escrow', path: '/dashboard/ideator/funding', icon: <Landmark size={18} /> },
        { label: 'AI R&D Chat', path: '/dashboard/ai-chat', icon: <MessageSquare size={18} /> },
        { label: 'Marketplace', path: '/dashboard/marketplace', icon: <FolderOpen size={18} /> },
        { label: 'Notifications', path: '/dashboard/notifications', icon: <Bell size={18} /> },
        { label: 'Profile & Settings', path: '/dashboard/settings', icon: <Settings size={18} /> },
    ],
    EXECUTOR: [
        { label: 'Workshop', path: '/dashboard/executor', icon: <Wrench size={18} /> },
        { label: 'Task Board', path: '/dashboard/executor/tasks', icon: <Briefcase size={18} /> },
        { label: 'Earnings & Certs', path: '/dashboard/executor/earnings', icon: <IndianRupee size={18} /> },
        { label: 'Marketplace', path: '/dashboard/marketplace', icon: <FolderOpen size={18} /> },
        { label: 'AI Assistant', path: '/dashboard/ai-chat', icon: <MessageSquare size={18} /> },
        { label: 'Notifications', path: '/dashboard/notifications', icon: <Bell size={18} /> },
        { label: 'Profile & Settings', path: '/dashboard/settings', icon: <Settings size={18} /> },
    ],
    EXPERT: [
        { label: 'Validation Queue', path: '/dashboard/expert', icon: <Shield size={18} /> },
        { label: 'Earnings & Badges', path: '/dashboard/expert/earnings', icon: <IndianRupee size={18} /> },
        { label: 'AI R&D Sessions', path: '/dashboard/ai-chat', icon: <MessageSquare size={18} /> },
        { label: 'Marketplace', path: '/dashboard/marketplace', icon: <FolderOpen size={18} /> },
        { label: 'Notifications', path: '/dashboard/notifications', icon: <Bell size={18} /> },
        { label: 'Profile & Settings', path: '/dashboard/settings', icon: <Settings size={18} /> },
    ],
};

export default function Sidebar() {
    const { user } = useAuthStore();
    const items = user ? roleNavItems[user.role] || [] : [];

    return (
        <aside className="hidden lg:flex lg:flex-col w-64 min-h-[calc(100vh-4rem)] bg-xub-surface/60 border-r border-white/10 p-4">
            <div className="mb-6 p-4 glass-card">
                <p className="text-xs text-xub-text-muted uppercase tracking-wider mb-1">Active Role</p>
                <div className="flex items-center justify-between">
                    <p className="text-lg font-bold font-display text-xub-teal">{user?.role}</p>
                    {user?.subscriptionPlan && (
                        <span className="badge-teal">{user.subscriptionPlan}</span>
                    )}
                </div>
            </div>

            <nav className="flex-1 space-y-1">
                {items.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end
                        className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                    >
                        {item.icon}
                        <span className="text-sm">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="mt-auto pt-4 border-t border-white/10">
                <div className="flex items-center gap-3 p-2">
                    <div className="w-9 h-9 rounded-full bg-xub-teal text-xub-bg flex items-center justify-center font-bold text-sm">
                        {user?.name?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">{user?.name}</p>
                        <p className="text-xs text-xub-text-muted truncate">{user?.email}</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
