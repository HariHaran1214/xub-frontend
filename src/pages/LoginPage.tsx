import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import Navbar from '../components/layout/Navbar';

export default function LoginPage() {
    const navigate = useNavigate();
    const { login, isLoading } = useAuthStore();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await login(email, password);
            const user = useAuthStore.getState().user;
            toast.success(`Welcome back, ${user?.name}!`);
            navigate(`/dashboard/${user?.role.toLowerCase()}`);
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className="min-h-screen bg-xub-bg">
            <Navbar />
            <div className="flex items-center justify-center min-h-screen px-4 pt-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md"
                >
                    <div className="glass-card p-8">
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold font-display mb-2">Welcome Back</h1>
                            <p className="text-xub-text-muted">Sign in to your XUB account</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-xub-text-muted mb-2">Email</label>
                                <div className="relative">
                                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-xub-text-muted" />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="input-field pl-11"
                                        placeholder="your@email.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-xub-text-muted mb-2">Password</label>
                                <div className="relative">
                                    <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-xub-text-muted" />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="input-field pl-11 pr-11"
                                        placeholder="••••••••"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-xub-text-muted hover:text-xub-text"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                {isLoading ? (
                                    <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                                ) : 'Sign In'}
                            </button>
                        </form>

                        <div className="glow-line mt-8 mb-6" />

                        <p className="text-center text-sm text-xub-text-muted">
                            Don't have an account?{' '}
                            <Link to="/choose-path" className="text-xub-teal hover:text-xub-teal-hover font-medium">
                                Get Started
                            </Link>
                        </p>

                        {/* Demo section */}
                        <div className="mt-6 p-4 rounded-xl bg-xub-bg/50 border border-xub-border/30">
                            <p className="text-xs text-xub-text-muted mb-3 font-medium">Quick Demo Login:</p>
                            <div className="grid grid-cols-2 gap-2">
                                {[
                                    { label: 'Investor', email: 'investor@xub.com' },
                                    { label: 'Ideator', email: 'ideator@xub.com' },
                                    { label: 'Executor', email: 'executor@xub.com' },
                                    { label: 'Expert', email: 'expert@xub.com' },
                                ].map((demo) => (
                                    <button
                                        key={demo.email}
                                        type="button"
                                        onClick={() => { setEmail(demo.email); setPassword('Password123!'); }}
                                        className="text-xs px-3 py-2 rounded-lg border border-xub-border/30 text-xub-text-muted hover:text-xub-teal hover:border-xub-teal/30 transition-colors"
                                    >
                                        {demo.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
