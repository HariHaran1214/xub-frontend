import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, Zap, Wrench, Shield, ArrowRight, ArrowLeft, Send, Bot } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import { useAuthStore } from '../store/authStore';

const roles = [
    {
        id: 'INVESTOR',
        cta: 'Join as Investor',
        title: 'Capital Providers With Smart Control',
        desc: 'Browse expert-vetted opportunities with AI risk scoring, deploy capital into 70/30 milestone escrow, and approve every fund tranche release.',
        icon: <TrendingUp size={24} />,
        highlights: ['AI-Ranked Deal Flow', '70/30 Escrow Protection', 'Portfolio Analytics & ROI'],
    },
    {
        id: 'IDEATOR',
        cta: 'Join as Ideator',
        title: 'Visionaries Seeking Funding & Teams',
        desc: 'Submit your project with live pitch scoring, unlock 30% upfront capital to build your MVP without surrendering equity, and recruit matched executors.',
        icon: <Zap size={24} />,
        highlights: ['No Equity Dilution', '30% Upfront MVP Capital', 'AI Team Assembly & R&D Chat'],
    },
    {
        id: 'EXPERT',
        cta: 'OSR / Expert Join',
        title: 'Domain Specialists Validating Innovation',
        desc: 'Review AI pre-analyzed project briefs, score market fit and technical feasibility, set execution guidelines, and earn per validation.',
        icon: <Shield size={24} />,
        highlights: ['AI Market Pre-Analysis', 'Structured Validation Rubrics', 'Per-Review Fee & Badges'],
    },
    {
        id: 'EXECUTOR',
        cta: 'Join as Executor',
        title: 'Skilled Talent Earning While Building',
        desc: 'Escape the experience paradox. Join real funded projects matched to your skills, follow AI-guided Kanban modules, and earn verified certificates.',
        icon: <Wrench size={24} />,
        highlights: ['AI Skill-Matched Projects', 'Inline Ask AI Task Guide', '0% Fee Under ₹17K Salary'],
    },
];

export default function ChoosePath() {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuthStore();
    const [aiPrompt, setAiPrompt] = useState('');

    const handleAskAi = (e: React.FormEvent) => {
        e.preventDefault();
        if (isAuthenticated) {
            navigate(`/dashboard/ai-chat?q=${encodeURIComponent(aiPrompt)}`);
        } else {
            navigate(`/register?role=IDEATOR&next=${encodeURIComponent('/dashboard/ai-chat?q=' + aiPrompt)}`);
        }
    };

    return (
        <div className="min-h-screen bg-xub-bg">
            <Navbar />
            <div className="pt-28 pb-20 px-4">
                <div className="max-w-5xl mx-auto">
                    <div className="mb-12">
                        <Link to="/" className="inline-flex items-center gap-2 text-xub-text-muted hover:text-white text-sm mb-6 transition-colors">
                            <ArrowLeft size={16} /> Back to Home
                        </Link>
                        <h1 className="text-4xl sm:text-5xl font-bold font-display mb-3">
                            Choose What Suits You <span className="text-xub-teal">Best</span>
                        </h1>
                        <p className="text-xub-text-muted max-w-xl">
                            Select your role in the XUB innovation ecosystem to launch your dedicated onboarding flow.
                        </p>
                    </div>

                    {/* Alternating Role Cards matching Screen 02 */}
                    <div className="space-y-6 mb-14">
                        {roles.map((role, idx) => {
                            const reversed = idx % 2 === 1;
                            return (
                                <motion.div
                                    key={role.id}
                                    initial={{ opacity: 0, y: 18 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.08 }}
                                    className="glass-card-hover p-6 sm:p-8"
                                >
                                    <div className={`grid md:grid-cols-12 gap-6 items-center`}>
                                        <div className={`md:col-span-4 ${reversed ? 'md:order-2' : 'md:order-1'}`}>
                                            <Link
                                                to={`/register?role=${role.id}`}
                                                className="block p-6 rounded-[12px] bg-xub-surface border border-white/10 hover:border-xub-teal/60 transition-colors text-center"
                                            >
                                                <div className="w-12 h-12 rounded-[10px] bg-xub-teal-dim text-xub-teal flex items-center justify-center mx-auto mb-3">
                                                    {role.icon}
                                                </div>
                                                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-xub-teal">
                                                    {role.cta} <ArrowRight size={15} />
                                                </span>
                                            </Link>
                                        </div>

                                        <div className={`md:col-span-8 ${reversed ? 'md:order-1' : 'md:order-2'}`}>
                                            <h2 className="text-xl font-bold font-display text-white mb-2">{role.title}</h2>
                                            <p className="text-sm text-xub-text-muted leading-relaxed mb-4">{role.desc}</p>
                                            <div className="flex flex-wrap gap-2">
                                                {role.highlights.map((h) => (
                                                    <span key={h} className="badge-teal">{h}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Ask Our AI bar (Screen 02) */}
                    <div className="glass-card p-6 mb-10">
                        <form onSubmit={handleAskAi} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                            <div className="flex items-center gap-2 text-xub-teal font-semibold text-sm px-2">
                                <Bot size={18} /> Ask Our AI
                            </div>
                            <input
                                value={aiPrompt}
                                onChange={(e) => setAiPrompt(e.target.value)}
                                className="input-field flex-1"
                                placeholder="Ask about funding models, idea validation, or matched executor roles..."
                            />
                            <button type="submit" className="btn-primary inline-flex items-center justify-center gap-2 text-sm">
                                Open AI Chat <Send size={15} />
                            </button>
                        </form>
                    </div>

                    {/* Already have an account? (Screen 02) */}
                    <div className="text-center">
                        <p className="text-sm text-xub-text-muted mb-3">Already have an account?</p>
                        <Link to="/login" className="btn-outline inline-block text-sm px-8 py-2.5">
                            Sign In
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
