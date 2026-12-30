import { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Menu, X, LogOut, Settings, ChevronDown, CheckCheck, ShieldCheck, Play } from 'lucide-react';
import XubLogo from '../common/XubLogo';
import api from '../../lib/api';
import type { NotificationDto } from '../../types';

const roleLinks: Record<string, { label: string; path: string }[]> = {
    INVESTOR: [
        { label: 'Dashboard', path: '/dashboard/investor' },
        { label: 'Marketplace', path: '/dashboard/marketplace' },
        { label: 'Portfolio', path: '/dashboard/investor/portfolio' },
        { label: 'AI Research', path: '/dashboard/ai-chat' },
        { label: 'Settings', path: '/dashboard/settings' },
    ],
    IDEATOR: [
        { label: 'Studio', path: '/dashboard/ideator' },
        { label: 'Team', path: '/dashboard/ideator/team' },
        { label: 'Funding', path: '/dashboard/ideator/funding' },
        { label: 'AI R&D', path: '/dashboard/ai-chat' },
        { label: 'Settings', path: '/dashboard/settings' },
    ],
    EXECUTOR: [
        { label: 'Workshop', path: '/dashboard/executor' },
        { label: 'Tasks', path: '/dashboard/executor/tasks' },
        { label: 'Earnings', path: '/dashboard/executor/earnings' },
        { label: 'AI Guide', path: '/dashboard/ai-chat' },
        { label: 'Settings', path: '/dashboard/settings' },
    ],
    EXPERT: [
        { label: 'Queue', path: '/dashboard/expert' },
        { label: 'Earnings', path: '/dashboard/expert/earnings' },
        { label: 'AI Research', path: '/dashboard/ai-chat' },
        { label: 'Settings', path: '/dashboard/settings' },
    ],
};

interface NavbarProps {
    onDemoClick?: () => void;
    onBlogClick?: () => void;
    activeSection?: string;
}

const publicNavItems = [
    { id: 'home', label: 'Home', href: '/#home' },
    { id: 'how-it-works', label: 'How it works', href: '/#how-it-works' },
    { id: 'our-ai', label: 'Our AI', href: '/#our-ai' },
    { id: 'role', label: 'Role', href: '/#role' },
    { id: 'pricing', label: 'Pricing', href: '/#pricing' },
    { id: 'blog', label: 'Blog', href: '/#blog' },
];

export default function Navbar({ onDemoClick, onBlogClick, activeSection }: NavbarProps = {}) {
    const { isAuthenticated, user, logout } = useAuthStore();
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [notifOpen, setNotifOpen] = useState(false);
    const [notifications, setNotifications] = useState<NotificationDto[]>([]);
    const [unreadCount, setUnreadCount] = useState(0);

    const loadNotifications = async () => {
        if (!isAuthenticated) return;
        try {
            const res = await api.get('/notifications');
            setNotifications(res.data.data?.notifications || []);
            setUnreadCount(res.data.data?.unreadCount || 0);
        } catch {
            // silent if unauthenticated
        }
    };

    useEffect(() => {
        loadNotifications();
        if (!isAuthenticated) return;
        const interval = setInterval(loadNotifications, 20000);
        return () => clearInterval(interval);
    }, [isAuthenticated, location.pathname]);

    const markRead = async (id: number, actionUrl?: string | null) => {
        try {
            await api.post(`/notifications/read/${id}`);
            setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
            setUnreadCount((c) => Math.max(0, c - 1));
        } catch {
            // ignore
        }
        setNotifOpen(false);
        if (actionUrl) navigate(actionUrl);
    };

    const markAllRead = async () => {
        try {
            await api.post('/notifications/read-all');
            setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
            setUnreadCount(0);
        } catch {
            // ignore
        }
    };

    const handleLogout = () => {
        setProfileOpen(false);
        logout();
        navigate('/');
    };

    const handleDemoTrigger = () => {
        setMobileMenuOpen(false);
        if (onDemoClick) {
            onDemoClick();
        } else {
            navigate('/login');
        }
    };

    const handlePublicNav = (e: React.MouseEvent, item: typeof publicNavItems[number]) => {
        setMobileMenuOpen(false);
        if (item.id === 'blog') {
            if (onBlogClick) {
                e.preventDefault();
                onBlogClick();
            }
            return;
        }
        if (location.pathname === '/') {
            e.preventDefault();
            const el = document.getElementById(item.id);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else if (item.id === 'home') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }
    };

    const dashboardHome = user ? `/dashboard/${user.role.toLowerCase()}` : '/';

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md transition-colors ${!isAuthenticated ? 'bg-black/95 border-b border-white/[0.06]' : 'bg-black/95 border-b border-white/10'}`}>
            <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[81px]">
                <div className="flex items-center justify-between h-[72px] lg:h-[78px]">
                    <Link to={isAuthenticated ? dashboardHome : '/'} className="flex items-center flex-shrink-0">
                        <XubLogo size={32} />
                    </Link>

                    <div className="hidden md:flex items-center gap-6 lg:gap-8">
                        {!isAuthenticated ? (
                            <>
                                {publicNavItems.map((item) => {
                                    const isActive = location.pathname === '/' && activeSection === item.id;
                                    return (
                                        <a
                                            key={item.id}
                                            href={item.href}
                                            onClick={(e) => handlePublicNav(e, item)}
                                            className={`text-[15px] lg:text-[16px] leading-none font-normal transition-colors duration-200 whitespace-nowrap ${
                                                isActive ? 'text-xub-teal font-medium' : 'text-white/90 hover:text-xub-teal'
                                            }`}
                                        >
                                            {item.label}
                                        </a>
                                    );
                                })}
                            </>
                        ) : (
                            <div className="flex items-center gap-1">
                                <Link to={dashboardHome} className={`nav-link ${location.pathname === dashboardHome ? 'active' : ''}`}>
                                    Dashboard
                                </Link>
                                <Link to="/dashboard/marketplace" className={`nav-link ${location.pathname === '/dashboard/marketplace' ? 'active' : ''}`}>
                                    Marketplace
                                </Link>
                                <Link to="/dashboard/ai-chat" className={`nav-link ${location.pathname === '/dashboard/ai-chat' ? 'active' : ''}`}>
                                    AI Workspace
                                </Link>
                            </div>
                        )}
                    </div>

                    <div className="hidden md:flex items-center gap-3">
                        {!isAuthenticated ? (
                            <button
                                onClick={handleDemoTrigger}
                                className="xub-demo-pill inline-flex items-center gap-2.5 pl-5 lg:pl-6 pr-2 py-1.5 rounded-full text-[14px] lg:text-[15px] leading-none font-semibold text-white"
                            >
                                <span>Demo</span>
                                <span className="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center flex-shrink-0">
                                    <Play size={11} fill="#00DFB7" className="text-xub-teal ml-0.5" />
                                </span>
                            </button>
                        ) : (
                            <>
                                {/* Notifications Bell */}
                                <div className="relative">
                                    <button
                                        onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
                                        className="relative p-2 text-xub-text-muted hover:text-white transition-colors rounded-[10px] hover:bg-white/5"
                                        aria-label="Notifications"
                                    >
                                        <Bell size={20} />
                                        {unreadCount > 0 && (
                                            <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-xub-teal text-xub-bg rounded-full text-[10px] font-bold flex items-center justify-center">
                                                {unreadCount > 9 ? '9+' : unreadCount}
                                            </span>
                                        )}
                                    </button>

                                    <AnimatePresence>
                                        {notifOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 8 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 8 }}
                                                className="absolute right-0 mt-2 w-80 glass-card p-3 z-50"
                                            >
                                                <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
                                                    <span className="text-sm font-semibold text-white">Notifications</span>
                                                    {unreadCount > 0 && (
                                                        <button
                                                            onClick={markAllRead}
                                                            className="text-xs text-xub-teal hover:underline flex items-center gap-1"
                                                        >
                                                            <CheckCheck size={12} /> Mark all read
                                                        </button>
                                                    )}
                                                </div>
                                                <div className="max-h-72 overflow-y-auto space-y-2">
                                                    {notifications.length === 0 ? (
                                                        <p className="text-xs text-xub-text-muted py-4 text-center">No notifications yet.</p>
                                                    ) : (
                                                        notifications.slice(0, 5).map((n) => (
                                                            <button
                                                                key={n.id}
                                                                onClick={() => markRead(n.id, n.actionUrl)}
                                                                className={`w-full text-left p-2.5 rounded-[10px] transition-colors ${n.isRead ? 'bg-transparent hover:bg-white/5' : 'bg-xub-teal/10 hover:bg-xub-teal/15'}`}
                                                            >
                                                                <div className="flex items-center justify-between gap-2">
                                                                    <span className="text-xs font-semibold text-white truncate">{n.title}</span>
                                                                    {n.priority === 'URGENT' && (
                                                                        <span className="px-1.5 py-0.5 text-[10px] rounded bg-xub-red/20 text-xub-red font-semibold">URGENT</span>
                                                                    )}
                                                                </div>
                                                                <p className="text-xs text-xub-text-muted mt-0.5 line-clamp-2">{n.message}</p>
                                                            </button>
                                                        ))
                                                    )}
                                                </div>
                                                <Link
                                                    to="/dashboard/notifications"
                                                    onClick={() => setNotifOpen(false)}
                                                    className="block text-center text-xs text-xub-teal hover:underline pt-2 mt-2 border-t border-white/10"
                                                >
                                                    View All Notifications →
                                                </Link>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* User Profile Menu */}
                                <div className="relative">
                                    <button
                                        onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
                                        className="flex items-center gap-2 p-1.5 pr-2.5 rounded-[10px] hover:bg-white/5 transition-colors"
                                    >
                                        <div className="w-8 h-8 rounded-full bg-xub-teal text-xub-bg flex items-center justify-center font-bold text-xs">
                                            {user?.name?.[0]?.toUpperCase() || 'U'}
                                        </div>
                                        <span className="text-sm font-medium text-white">{user?.name?.split(' ')[0]}</span>
                                        <ChevronDown size={14} className="text-xub-text-muted" />
                                    </button>

                                    <AnimatePresence>
                                        {profileOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 8 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 8 }}
                                                className="absolute right-0 mt-2 w-60 glass-card p-2 z-50"
                                            >
                                                <div className="px-3 py-2 border-b border-white/10 mb-1">
                                                    <p className="text-sm font-semibold text-white">{user?.name}</p>
                                                    <p className="text-xs text-xub-text-muted truncate">{user?.email}</p>
                                                    <div className="flex items-center gap-2 mt-1.5">
                                                        <span className="badge-teal">{user?.role}</span>
                                                        {user?.kycStatus === 'VERIFIED' && (
                                                            <span className="inline-flex items-center gap-1 text-[11px] text-xub-teal">
                                                                <ShieldCheck size={12} /> Verified
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                <Link
                                                    to="/dashboard/settings"
                                                    onClick={() => setProfileOpen(false)}
                                                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-xub-text-muted hover:text-white hover:bg-white/5 rounded-[8px] transition-colors"
                                                >
                                                    <Settings size={16} />
                                                    Profile & Settings
                                                </Link>
                                                <button
                                                    onClick={handleLogout}
                                                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-xub-red hover:bg-xub-red/10 rounded-[8px] transition-colors"
                                                >
                                                    <LogOut size={16} />
                                                    Logout
                                                </button>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </>
                        )}
                    </div>

                    <button className="md:hidden p-2 text-xub-text-muted" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="md:hidden border-t border-white/10 bg-xub-bg/95 backdrop-blur-xl"
                    >
                        <div className="px-4 py-4 space-y-2">
                            {!isAuthenticated ? (
                                <>
                                    {publicNavItems.map((item) => (
                                        <a
                                            key={item.id}
                                            href={item.href}
                                            onClick={(e) => handlePublicNav(e, item)}
                                            className={`block px-4 py-2.5 text-[15px] transition-colors ${
                                                location.pathname === '/' && activeSection === item.id
                                                    ? 'text-xub-teal font-medium'
                                                    : 'text-white/90 hover:text-xub-teal'
                                            }`}
                                        >
                                            {item.label}
                                        </a>
                                    ))}
                                    <div className="pt-2 px-4">
                                        <button
                                            onClick={handleDemoTrigger}
                                            className="xub-demo-pill w-full inline-flex items-center justify-center gap-2.5 py-2.5 rounded-full text-[15px] font-semibold text-white"
                                        >
                                            <span>Demo</span>
                                            <span className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center">
                                                <Play size={11} fill="#00DFB7" className="text-xub-teal ml-0.5" />
                                            </span>
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <>
                                    {(user ? roleLinks[user.role] || [] : []).map((l) => (
                                        <Link
                                            key={l.path}
                                            to={l.path}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="block px-4 py-2.5 text-xub-text-muted hover:text-white rounded-[10px] hover:bg-white/5"
                                        >
                                            {l.label}
                                        </Link>
                                    ))}
                                    <Link to="/dashboard/notifications" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2.5 text-xub-text-muted hover:text-white">
                                        Notifications ({unreadCount})
                                    </Link>
                                    <button onClick={handleLogout} className="w-full text-left px-4 py-2.5 text-xub-red rounded-[10px] hover:bg-xub-red/10">
                                        Logout
                                    </button>
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
