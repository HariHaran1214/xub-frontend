import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Bell, Menu, X, LogOut, User, ChevronDown, Check, Trash2,
    LayoutDashboard, FolderOpen, TrendingUp, Bot, Rocket, Users,
    MessageSquare, Wrench, Briefcase, DollarSign, Shield, Star
} from 'lucide-react';
import toast from 'react-hot-toast';

interface NotificationItem {
    id: number;
    title: string;
    message: string;
    time: string;
    read: boolean;
    link?: string;
}

const initialNotifications: NotificationItem[] = [
    {
        id: 1,
        title: 'Milestone Disbursed',
        message: '₹1,50,000 released from Escrow for GreenEV Fleet.',
        time: '15m ago',
        read: false,
        link: '/dashboard/investor/portfolio'
    },
    {
        id: 2,
        title: 'High AI Score Project',
        message: 'MedAI Diagnostics verified with 92 AI Innovation Score.',
        time: '1h ago',
        read: false,
        link: '/dashboard/investor/projects'
    },
    {
        id: 3,
        title: 'Escrow Verification',
        message: 'Phase 2 smart contract milestone lock confirmed on-chain.',
        time: '3h ago',
        read: false,
        link: '/dashboard/investor/portfolio'
    }
];

const roleNavItems: Record<string, { label: string; path: string; icon: React.ReactNode }[]> = {
    INVESTOR: [
        { label: 'Dashboard', path: '/dashboard/investor', icon: <LayoutDashboard size={18} /> },
        { label: 'Explore Projects', path: '/dashboard/investor/projects', icon: <FolderOpen size={18} /> },
        { label: 'Portfolio', path: '/dashboard/investor/portfolio', icon: <TrendingUp size={18} /> },
        { label: 'AI Research', path: '/dashboard/ai-chat', icon: <Bot size={18} /> },
    ],
    IDEATOR: [
        { label: 'My Studio', path: '/dashboard/ideator', icon: <Rocket size={18} /> },
        { label: 'Team Assembly', path: '/dashboard/ideator/team', icon: <Users size={18} /> },
        { label: 'AI R&D Chat', path: '/dashboard/ai-chat', icon: <MessageSquare size={18} /> },
    ],
    EXECUTOR: [
        { label: 'Workshop', path: '/dashboard/executor', icon: <Wrench size={18} /> },
        { label: 'My Tasks', path: '/dashboard/executor/tasks', icon: <Briefcase size={18} /> },
        { label: 'Earnings', path: '/dashboard/executor/earnings', icon: <DollarSign size={18} /> },
        { label: 'AI Assistant', path: '/dashboard/ai-chat', icon: <Bot size={18} /> },
    ],
    EXPERT: [
        { label: 'Reviews', path: '/dashboard/expert', icon: <Shield size={18} /> },
        { label: 'Earnings', path: '/dashboard/expert/earnings', icon: <DollarSign size={18} /> },
        { label: 'Performance', path: '/dashboard/expert/performance', icon: <Star size={18} /> },
    ],
};

export default function Navbar() {
    const { isAuthenticated, user, logout } = useAuthStore();
    const navigate = useNavigate();
    const location = useLocation();

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);

    const profileRef = useRef<HTMLDivElement>(null);
    const notificationRef = useRef<HTMLDivElement>(null);

    const unreadCount = notifications.filter(n => !n.read).length;

    // Handle outside clicks to close dropdowns
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
                setProfileOpen(false);
            }
            if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
                setNotificationsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Close menus on route changes
    useEffect(() => {
        setMobileMenuOpen(false);
        setProfileOpen(false);
        setNotificationsOpen(false);
    }, [location.pathname]);

    const handleLogout = () => {
        logout();
        setProfileOpen(false);
        setMobileMenuOpen(false);
        navigate('/');
    };

    const handleMarkAllRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
        toast.success('All notifications marked as read');
    };

    const handleClearAll = () => {
        setNotifications([]);
        toast.success('Notifications cleared');
    };

    const handleNotificationClick = (item: NotificationItem) => {
        setNotifications(prev => prev.map(n => n.id === item.id ? { ...n, read: true } : n));
        setNotificationsOpen(false);
        if (item.link) {
            navigate(item.link);
        }
    };

    const currentRoleItems = user ? roleNavItems[user.role] || [] : [];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-xub-bg/80 border-b border-xub-border/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-xub-teal to-emerald-400 flex items-center justify-center">
                            <span className="text-black font-bold text-sm font-display">X</span>
                        </div>
                        <span className="text-xl font-bold font-display bg-gradient-to-r from-xub-teal to-emerald-300 bg-clip-text text-transparent">
                            XUB
                        </span>
                    </Link>

                    {/* Desktop Navigation when NOT logged in */}
                    <div className="hidden md:flex items-center gap-1">
                        {!isAuthenticated ? (
                            <>
                                <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
                                <a href="#how-it-works" className="nav-link">How It Works</a>
                                <a href="#pricing" className="nav-link">Pricing</a>
                            </>
                        ) : null}
                    </div>

                    {/* Actions (Desktop & Tablet) */}
                    <div className="hidden md:flex items-center gap-3">
                        {!isAuthenticated ? (
                            <>
                                <Link to="/login" className="btn-ghost">Login</Link>
                                <Link to="/choose-path" className="btn-primary text-sm">Get Started</Link>
                            </>
                        ) : (
                            <>
                                {/* Notification Bell Button & Dropdown */}
                                <div className="relative" ref={notificationRef}>
                                    <button
                                        onClick={() => {
                                            setNotificationsOpen(!notificationsOpen);
                                            setProfileOpen(false);
                                        }}
                                        aria-label="Open notifications"
                                        className="relative p-2 text-xub-text-muted hover:text-xub-text transition-colors rounded-xl hover:bg-white/5"
                                    >
                                        <Bell size={20} />
                                        {unreadCount > 0 && (
                                            <span className="absolute top-1 right-1 w-4 h-4 bg-xub-red text-white rounded-full text-[10px] font-bold flex items-center justify-center shadow-lg shadow-xub-red/40 animate-pulse">
                                                {unreadCount}
                                            </span>
                                        )}
                                    </button>

                                    <AnimatePresence>
                                        {notificationsOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                                                transition={{ duration: 0.15 }}
                                                className="absolute right-0 mt-2 w-80 sm:w-96 glass-card p-3 shadow-2xl z-50 border border-xub-border/50"
                                            >
                                                <div className="flex items-center justify-between px-3 py-2 border-b border-xub-border/30">
                                                    <div className="flex items-center gap-2">
                                                        <p className="text-sm font-bold font-display text-xub-text">Notifications</p>
                                                        {unreadCount > 0 && (
                                                            <span className="badge-teal text-[10px] py-0.5 px-1.5">
                                                                {unreadCount} New
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        {unreadCount > 0 && (
                                                            <button
                                                                onClick={handleMarkAllRead}
                                                                title="Mark all as read"
                                                                className="text-xs text-xub-teal hover:underline flex items-center gap-1"
                                                            >
                                                                <Check size={12} /> Mark read
                                                            </button>
                                                        )}
                                                        {notifications.length > 0 && (
                                                            <button
                                                                onClick={handleClearAll}
                                                                title="Clear all"
                                                                className="text-xs text-xub-text-muted hover:text-xub-red"
                                                            >
                                                                <Trash2 size={13} />
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="max-h-80 overflow-y-auto divide-y divide-xub-border/20 my-1">
                                                    {notifications.length === 0 ? (
                                                        <div className="p-6 text-center text-xs text-xub-text-muted">
                                                            No notifications right now
                                                        </div>
                                                    ) : (
                                                        notifications.map((item) => (
                                                            <div
                                                                key={item.id}
                                                                onClick={() => handleNotificationClick(item)}
                                                                className={`p-3 rounded-xl transition-colors cursor-pointer text-left ${item.read ? 'hover:bg-white/5 opacity-75' : 'bg-xub-teal/5 hover:bg-xub-teal/10 border-l-2 border-xub-teal'
                                                                    }`}
                                                            >
                                                                <div className="flex items-start justify-between gap-2">
                                                                    <p className="text-xs font-semibold text-xub-text">{item.title}</p>
                                                                    <span className="text-[10px] text-xub-text-muted flex-shrink-0">{item.time}</span>
                                                                </div>
                                                                <p className="text-xs text-xub-text-muted mt-1 leading-snug">{item.message}</p>
                                                            </div>
                                                        ))
                                                    )}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* User Profile Dropdown */}
                                <div className="relative" ref={profileRef}>
                                    <button
                                        onClick={() => {
                                            setProfileOpen(!profileOpen);
                                            setNotificationsOpen(false);
                                        }}
                                        className="flex items-center gap-2 p-2 rounded-xl hover:bg-white/5 transition-colors"
                                    >
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-xub-teal to-xub-purple flex items-center justify-center shadow">
                                            <span className="text-xs font-bold text-white">{user?.name ? user.name[0].toUpperCase() : 'U'}</span>
                                        </div>
                                        <span className="text-sm font-medium text-xub-text">{user?.name.split(' ')[0]}</span>
                                        <ChevronDown size={14} className="text-xub-text-muted" />
                                    </button>

                                    <AnimatePresence>
                                        {profileOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                                                transition={{ duration: 0.15 }}
                                                className="absolute right-0 mt-2 w-56 glass-card p-2 shadow-2xl z-50 border border-xub-border/50"
                                            >
                                                <div className="px-3 py-2 border-b border-xub-border/30 mb-1">
                                                    <p className="text-sm font-medium text-xub-text truncate">{user?.name}</p>
                                                    <p className="text-xs text-xub-text-muted truncate">{user?.email}</p>
                                                    <span className="badge-teal mt-1.5 inline-block text-[11px]">{user?.role}</span>
                                                </div>

                                                <button
                                                    onClick={() => {
                                                        setProfileOpen(false);
                                                        navigate('/dashboard/profile');
                                                    }}
                                                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-xub-text-muted hover:text-xub-text hover:bg-white/5 rounded-lg transition-colors text-left"
                                                >
                                                    <User size={16} className="text-xub-teal" />
                                                    Profile
                                                </button>

                                                <button
                                                    onClick={handleLogout}
                                                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-xub-red hover:bg-xub-red/10 rounded-lg transition-colors text-left"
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

                    {/* Mobile & Tablet menu toggle button (visible when sidebar is hidden, i.e. < lg) */}
                    <div className="lg:hidden flex items-center gap-2">
                        {isAuthenticated && (
                            <button
                                onClick={() => {
                                    setNotificationsOpen(!notificationsOpen);
                                    setMobileMenuOpen(false);
                                }}
                                className="relative p-2 text-xub-text-muted hover:text-xub-text"
                            >
                                <Bell size={20} />
                                {unreadCount > 0 && (
                                    <span className="absolute top-1 right-1 w-4 h-4 bg-xub-red text-white rounded-full text-[10px] font-bold flex items-center justify-center">
                                        {unreadCount}
                                    </span>
                                )}
                            </button>
                        )}

                        <button
                            className="p-2 text-xub-text-muted hover:text-xub-text"
                            onClick={() => {
                                setMobileMenuOpen(!mobileMenuOpen);
                                setNotificationsOpen(false);
                            }}
                            aria-label="Toggle navigation menu"
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile & Tablet drawer */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="lg:hidden border-t border-xub-border/30 bg-xub-bg/98 backdrop-blur-2xl max-h-[calc(100vh-4rem)] overflow-y-auto"
                    >
                        <div className="px-4 py-4 space-y-3">
                            {!isAuthenticated ? (
                                <>
                                    <Link to="/" className="block px-4 py-3 text-xub-text-muted hover:text-xub-text rounded-xl hover:bg-white/5" onClick={() => setMobileMenuOpen(false)}>Home</Link>
                                    <a href="#how-it-works" className="block px-4 py-3 text-xub-text-muted hover:text-xub-text rounded-xl hover:bg-white/5" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
                                    <a href="#pricing" className="block px-4 py-3 text-xub-text-muted hover:text-xub-text rounded-xl hover:bg-white/5" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
                                    <Link to="/login" className="block px-4 py-3 text-xub-text-muted hover:text-xub-text rounded-xl hover:bg-white/5" onClick={() => setMobileMenuOpen(false)}>Login</Link>
                                    <Link to="/choose-path" className="block btn-primary text-center" onClick={() => setMobileMenuOpen(false)}>Get Started</Link>
                                </>
                            ) : (
                                <>
                                    {/* User header on mobile */}
                                    <div className="p-4 rounded-xl bg-white/5 border border-xub-border/30 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-xub-teal to-xub-purple flex items-center justify-center font-bold text-white">
                                                {user?.name ? user.name[0].toUpperCase() : 'U'}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-xub-text">{user?.name}</p>
                                                <p className="text-xs text-xub-text-muted truncate">{user?.email}</p>
                                            </div>
                                        </div>
                                        <span className="badge-teal text-xs">{user?.role}</span>
                                    </div>

                                    {/* Mobile role navigation links */}
                                    <div className="space-y-1 pt-2">
                                        <p className="text-[11px] text-xub-text-muted uppercase tracking-wider px-3 pb-1">Navigation</p>
                                        {currentRoleItems.map((item) => {
                                            const isActive = location.pathname === item.path;
                                            return (
                                                <Link
                                                    key={item.path}
                                                    to={item.path}
                                                    onClick={() => setMobileMenuOpen(false)}
                                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${isActive
                                                        ? 'bg-xub-teal/10 text-xub-teal border-l-2 border-xub-teal'
                                                        : 'text-xub-text-muted hover:bg-white/5 hover:text-xub-text'
                                                        }`}
                                                >
                                                    {item.icon}
                                                    {item.label}
                                                </Link>
                                            );
                                        })}

                                        <Link
                                            to="/dashboard/profile"
                                            onClick={() => setMobileMenuOpen(false)}
                                            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${location.pathname === '/dashboard/profile'
                                                ? 'bg-xub-teal/10 text-xub-teal border-l-2 border-xub-teal'
                                                : 'text-xub-text-muted hover:bg-white/5 hover:text-xub-text'
                                                }`}
                                        >
                                            <User size={18} />
                                            My Profile
                                        </Link>
                                    </div>

                                    <div className="pt-2 border-t border-xub-border/30">
                                        <button
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-2 px-4 py-3 text-sm text-xub-red rounded-xl hover:bg-xub-red/10 transition-colors"
                                        >
                                            <LogOut size={18} />
                                            Logout
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
