import { NavLink, Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import {
    LayoutDashboard, Rocket, Wrench, Shield, MessageSquare,
    TrendingUp, Briefcase, DollarSign, Star, Users, FolderOpen, Bot, User
} from 'lucide-react';

const roleNavItems: Record<string, { label: string; path: string; icon: React.ReactNode }[]> = {
    INVESTOR: [
        { label: 'Dashboard', path: '/dashboard/investor', icon: <LayoutDashboard size={20} /> },
        { label: 'Explore Projects', path: '/dashboard/investor/projects', icon: <FolderOpen size={20} /> },
        { label: 'Portfolio', path: '/dashboard/investor/portfolio', icon: <TrendingUp size={20} /> },
        { label: 'AI Research', path: '/dashboard/ai-chat', icon: <Bot size={20} /> },
    ],
    IDEATOR: [
        { label: 'My Studio', path: '/dashboard/ideator', icon: <Rocket size={20} /> },
        { label: 'Team Assembly', path: '/dashboard/ideator/team', icon: <Users size={20} /> },
        { label: 'AI R&D Chat', path: '/dashboard/ai-chat', icon: <MessageSquare size={20} /> },
    ],
    EXECUTOR: [
        { label: 'Workshop', path: '/dashboard/executor', icon: <Wrench size={20} /> },
        { label: 'My Tasks', path: '/dashboard/executor/tasks', icon: <Briefcase size={20} /> },
        { label: 'Earnings', path: '/dashboard/executor/earnings', icon: <DollarSign size={20} /> },
        { label: 'AI Assistant', path: '/dashboard/ai-chat', icon: <Bot size={20} /> },
    ],
    EXPERT: [
        { label: 'Reviews', path: '/dashboard/expert', icon: <Shield size={20} /> },
        { label: 'Earnings', path: '/dashboard/expert/earnings', icon: <DollarSign size={20} /> },
        { label: 'Performance', path: '/dashboard/expert/performance', icon: <Star size={20} /> },
    ],
};

export default function Sidebar() {
    const { user } = useAuthStore();
    const location = useLocation();
    const items = user ? roleNavItems[user.role] || [] : [];
    const isProfileActive = location.pathname === '/dashboard/profile';

    return (
        <aside className="hidden lg:flex lg:flex-col w-64 min-h-[calc(100vh-4rem)] bg-xub-surface/50 border-r border-xub-border/30 p-4">
            {/* Role Badge */}
            <div className="mb-6 p-4 glass-card">
                <p className="text-xs text-xub-text-muted uppercase tracking-wider mb-1">Current Role</p>
                <p className="text-lg font-bold font-display text-xub-teal">{user?.role}</p>
            </div>

            {/* Nav Items */}
            <nav className="flex-1 space-y-1">
                {items.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end
                        className={({ isActive }) =>
                            `sidebar-link ${isActive ? 'active' : ''}`
                        }
                    >
                        {item.icon}
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            {/* Bottom profile section */}
            <div className="mt-auto pt-4 border-t border-xub-border/30">
                <Link
                    to="/dashboard/profile"
                    title="View Profile"
                    className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group ${isProfileActive
                        ? 'bg-xub-teal-dim border-l-2 border-xub-teal'
                        : 'hover:bg-white/5'
                        }`}
                >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-xub-teal to-xub-purple flex items-center justify-center shadow-md">
                        <span className="text-sm font-bold text-white">{user?.name ? user.name[0].toUpperCase() : 'U'}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium truncate ${isProfileActive ? 'text-xub-teal' : 'text-xub-text group-hover:text-white'}`}>
                            {user?.name}
                        </p>
                        <p className="text-xs text-xub-text-muted truncate">{user?.email}</p>
                    </div>
                    <User size={15} className={`text-xub-text-muted group-hover:text-xub-teal transition-colors ${isProfileActive ? 'text-xub-teal' : ''}`} />
                </Link>
            </div>
        </aside>
    );
}
