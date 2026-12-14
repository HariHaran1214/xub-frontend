import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Brain, Users, TrendingUp, Zap, Lock, Bot, Globe } from 'lucide-react';

const features = [
    { icon: <Brain size={24} />, title: 'AI Pre-Scoring', desc: 'Every project evaluated by AI for viability before human review', color: 'text-xub-teal' },
    { icon: <Shield size={24} />, title: 'Expert Validation', desc: 'Domain experts verify feasibility and market fit', color: 'text-xub-purple' },
    { icon: <Lock size={24} />, title: '70/30 Escrow', desc: '70% funds locked in escrow, released on milestone completion', color: 'text-xub-amber' },
    { icon: <Users size={24} />, title: 'AI Team Matching', desc: 'Smart executor matching based on skills and project needs', color: 'text-xub-blue' },
    { icon: <Bot size={24} />, title: 'R&D AI Assistant', desc: 'Research and development chat powered by Claude AI', color: 'text-xub-teal' },
    { icon: <TrendingUp size={24} />, title: 'Real-time Tracking', desc: 'Live milestone tracking with percentage-based progress', color: 'text-xub-purple' },
];

const roles = [
    { title: 'Investor', desc: 'Fund innovation with AI-backed insights', icon: <TrendingUp size={28} />, color: 'from-xub-teal to-emerald-400' },
    { title: 'Ideator', desc: 'Transform ideas into funded projects', icon: <Zap size={28} />, color: 'from-xub-purple to-violet-400' },
    { title: 'Executor', desc: 'Build projects with AI-guided tasks', icon: <Users size={28} />, color: 'from-xub-amber to-orange-400' },
    { title: 'Expert', desc: 'Validate and earn from your expertise', icon: <Shield size={28} />, color: 'from-xub-blue to-sky-400' },
];

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-xub-bg overflow-hidden">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-4">
                {/* Background FX */}
                <div className="absolute inset-0 bg-glow-teal opacity-30" />
                <div className="absolute top-40 left-1/4 w-96 h-96 bg-xub-teal/5 rounded-full blur-[120px]" />
                <div className="absolute top-60 right-1/4 w-80 h-80 bg-xub-purple/5 rounded-full blur-[100px]" />

                <div className="relative max-w-5xl mx-auto text-center">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-xub-teal-dim border border-xub-teal/20 text-xub-teal text-sm font-medium mb-6">
                            <Globe size={14} /> Redefining Innovation Execution
                        </span>
                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold font-display leading-tight mb-6">
                            <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                                Execution
                            </span>
                            <br />
                            <span className="bg-gradient-to-r from-xub-teal via-emerald-300 to-xub-teal bg-clip-text text-transparent">
                                UnBound
                            </span>
                        </h1>
                        <p className="text-lg sm:text-xl text-xub-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
                            The professional hub where investors, ideators, executors, and expert validators
                            converge to build high-impact projects with AI-powered intelligence.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link to="/choose-path" className="btn-primary flex items-center gap-2 text-lg px-8 py-4">
                                Choose Your Path <ArrowRight size={20} />
                            </Link>
                            <a href="#how-it-works" className="btn-outline flex items-center gap-2 text-lg px-8 py-4">
                                How It Works
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section id="how-it-works" className="py-24 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold font-display mb-4">
                            Powered by <span className="text-xub-teal">Trust & Intelligence</span>
                        </h2>
                        <p className="text-xub-text-muted max-w-xl mx-auto">
                            Every feature designed to maximize transparency, accountability, and intelligent execution.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((f, i) => (
                            <motion.div
                                key={f.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="glass-card-hover p-6"
                            >
                                <div className={`${f.color} mb-4`}>{f.icon}</div>
                                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                                <p className="text-sm text-xub-text-muted">{f.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Roles Section */}
            <section className="py-24 px-4 relative">
                <div className="absolute inset-0 bg-glow-purple opacity-20" />
                <div className="relative max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold font-display mb-4">
                            <span className="text-xub-purple">Four Roles</span>, One Mission
                        </h2>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {roles.map((r, i) => (
                            <motion.div
                                key={r.title}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15 }}
                                className="glass-card-hover p-6 text-center group"
                            >
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${r.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                                    <span className="text-black">{r.icon}</span>
                                </div>
                                <h3 className="text-xl font-bold font-display mb-2">{r.title}</h3>
                                <p className="text-sm text-xub-text-muted">{r.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section id="pricing" className="py-24 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="glass-card p-12 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-xub-teal/5 to-xub-purple/5" />
                        <div className="relative">
                            <h2 className="text-3xl sm:text-4xl font-bold font-display mb-4">
                                Ready to <span className="text-xub-teal">Execute</span>?
                            </h2>
                            <p className="text-xub-text-muted mb-8 max-w-lg mx-auto">
                                Join XUB and be part of a new era of transparent, AI-powered innovation execution.
                            </p>
                            <Link to="/choose-path" className="btn-primary text-lg px-10 py-4 inline-flex items-center gap-2">
                                Get Started Now <ArrowRight size={20} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-xub-border/30 py-8 px-4">
                <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-gradient-to-br from-xub-teal to-emerald-400 flex items-center justify-center">
                            <span className="text-black font-bold text-xs">X</span>
                        </div>
                        <span className="text-sm text-xub-text-muted">© 2025 XUB. All rights reserved.</span>
                    </div>
                    <div className="flex gap-6 text-sm text-xub-text-muted">
                        <a href="#" className="hover:text-xub-text transition-colors">Privacy</a>
                        <a href="#" className="hover:text-xub-text transition-colors">Terms</a>
                        <a href="#" className="hover:text-xub-text transition-colors">Contact</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
