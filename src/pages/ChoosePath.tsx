import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, Zap, Wrench, Shield, ArrowRight, ArrowLeft } from 'lucide-react';
import Navbar from '../components/layout/Navbar';

const roles = [
    {
        id: 'INVESTOR',
        title: 'Investor',
        subtitle: 'Fund What Matters',
        desc: 'Discover AI-vetted projects, invest with escrow protection, and track milestones in real-time. Your capital, maximized.',
        icon: <TrendingUp size={32} />,
        gradient: 'from-xub-teal to-emerald-400',
        features: ['AI-Ranked Projects', 'Escrow Protection', 'Portfolio Analytics', 'Subscription Tiers'],
    },
    {
        id: 'IDEATOR',
        title: 'Ideator',
        subtitle: 'Build Your Vision',
        desc: 'Submit ideas, get AI pre-scoring, assemble the perfect team, and manage your project from concept to completion.',
        icon: <Zap size={32} />,
        gradient: 'from-xub-purple to-violet-400',
        features: ['AI Project Scoring', 'R&D AI Chat', 'Team Assembly', 'Fund Management'],
    },
    {
        id: 'EXECUTOR',
        title: 'Executor',
        subtitle: 'Execute with Precision',
        desc: 'Get matched to projects that fit your skills, work with AI-guided task breakdowns, and earn based on milestones.',
        icon: <Wrench size={32} />,
        gradient: 'from-xub-amber to-orange-400',
        features: ['AI Task Guidance', 'Skill Matching', 'Milestone Earnings', 'Portfolio Building'],
    },
    {
        id: 'EXPERT',
        title: 'Expert Validator',
        subtitle: 'Validate & Earn',
        desc: 'Review AI-scored projects, provide domain expertise, and earn from each validation. Your knowledge, monetized.',
        icon: <Shield size={32} />,
        gradient: 'from-xub-blue to-sky-400',
        features: ['AI Pre-Analysis', 'Domain Reviews', 'Validation Earnings', 'Performance Tracking'],
    },
];

export default function ChoosePath() {
    return (
        <div className="min-h-screen bg-xub-bg">
            <Navbar />
            <div className="pt-28 pb-16 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <Link to="/" className="inline-flex items-center gap-2 text-xub-text-muted hover:text-xub-text text-sm mb-6 transition-colors">
                            <ArrowLeft size={16} /> Back to Home
                        </Link>
                        <h1 className="text-4xl sm:text-5xl font-bold font-display mb-4">
                            Choose Your <span className="text-xub-teal">Path</span>
                        </h1>
                        <p className="text-xub-text-muted max-w-lg mx-auto">
                            Select the role that best describes how you want to contribute to the XUB ecosystem.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        {roles.map((role, i) => (
                            <motion.div
                                key={role.id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.15 }}
                            >
                                <Link
                                    to={`/register?role=${role.id}`}
                                    className="block glass-card-hover p-8 h-full group"
                                >
                                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${role.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                                        <span className="text-black">{role.icon}</span>
                                    </div>
                                    <h2 className="text-2xl font-bold font-display mb-1">{role.title}</h2>
                                    <p className="text-sm text-xub-teal font-medium mb-3">{role.subtitle}</p>
                                    <p className="text-sm text-xub-text-muted mb-5 leading-relaxed">{role.desc}</p>
                                    <ul className="space-y-2 mb-6">
                                        {role.features.map((f) => (
                                            <li key={f} className="flex items-center gap-2 text-sm text-xub-text-muted">
                                                <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${role.gradient}`} />
                                                {f}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="flex items-center gap-2 text-xub-teal font-medium text-sm group-hover:gap-3 transition-all">
                                        Register as {role.title} <ArrowRight size={16} />
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
