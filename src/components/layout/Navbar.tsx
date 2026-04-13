import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Menu, X, LogOut, User, ChevronDown } from 'lucide-react';

export default function Navbar() {
    const { isAuthenticated, user, logout } = useAuthStore();
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    const isLanding = location.pathname === '/';

    const handleLogout = () => {
        logout();
        navigate('/');
    };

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

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1">
                        {!isAuthenticated ? (
                            <>
                                <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
                                <a href="#how-it-works" className="nav-link">How It Works</a>
                                <a href="#pricing" className="nav-link">Pricing</a>
                            </>
                        ) : null}
                    </div>

                    {/* Actions */}
                    <div className="hidden md:flex items-center gap-3">
                        {!isAuthenticated ? (
                            <>
                                <Link to="/login" className="btn-ghost">Login</Link>
                                <Link to="/choose-path" className="btn-primary text-sm">Get Started</Link>
                            </>
                        ) : (
                            <>
                                <button className="relative p-2 text-xub-text-muted hover:text-xub-text transition-colors">
                                    <Bell size={20} />
                                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-xub-red rounded-full text-[10px] font-bold flex items-center justify-center">
                                        3
                                    </span>
                                </button>

                                <div className="relative">
                                    <button
                                        onClick={() => setProfileOpen(!profileOpen)}
                                        className="flex items-center gap-2 p-2 rounded-xl hover:bg-white/5 transition-colors"
                                    >
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-xub-teal to-xub-purple flex items-center justify-center">
                                            <span className="text-xs font-bold text-white">{user?.name[0]}</span>
                                        </div>
                                        <span className="text-sm font-medium text-xub-text">{user?.name.split(' ')[0]}</span>
                                        <ChevronDown size={14} className="text-xub-text-muted" />
                                    </button>

                                    <AnimatePresence>
                                        {profileOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 8 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 8 }}
                                                className="absolute right-0 mt-2 w-56 glass-card p-2"
                                            >
                                                <div className="px-3 py-2 border-b border-xub-border/30 mb-1">
                                                    <p className="text-sm font-medium">{user?.name}</p>
                                                    <p className="text-xs text-xub-text-muted">{user?.email}</p>
                                                    <span className="badge-teal mt-1 inline-block">{user?.role}</span>
                                                </div>
                                                <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-xub-text-muted hover:text-xub-text hover:bg-white/5 rounded-lg transition-colors">
                                                    <User size={16} />
                                                    Profile
                                                </button>
                                                <button
                                                    onClick={handleLogout}
                                                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-xub-red hover:bg-xub-red/10 rounded-lg transition-colors"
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

                    {/* Mobile menu button */}
                    <button className="md:hidden p-2 text-xub-text-muted" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="md:hidden border-t border-xub-border/30 bg-xub-bg/95 backdrop-blur-xl"
                    >
                        <div className="px-4 py-4 space-y-2">
                            {!isAuthenticated ? (
                                <>
                                    <Link to="/login" className="block px-4 py-3 text-xub-text-muted hover:text-xub-text rounded-xl hover:bg-white/5" onClick={() => setMobileMenuOpen(false)}>Login</Link>
                                    <Link to="/choose-path" className="block btn-primary text-center" onClick={() => setMobileMenuOpen(false)}>Get Started</Link>
                                </>
                            ) : (
                                <button onClick={handleLogout} className="w-full text-left px-4 py-3 text-xub-red rounded-xl hover:bg-xub-red/10">
                                    Logout
                                </button>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
