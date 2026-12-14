import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import XubLogo from '../components/common/XubLogo';
import { motion } from 'framer-motion';
import {
    ArrowRight, ArrowUpRight, Shield, Brain, Users, TrendingUp,
    Zap, Lock, Play, X, Check, Bot, Layers
} from 'lucide-react';
import api from '../lib/api';
import type { PlatformStats } from '../types';

const roles = [
    { id: 'INVESTOR', title: 'Investor', desc: 'Fund expert-vetted opportunities with 70/30 milestone escrow protection.', icon: <TrendingUp size={22} /> },
    { id: 'IDEATOR', title: 'Ideator', desc: 'Pitch without equity dilution, access 30% upfront build capital, and assemble talent.', icon: <Zap size={22} /> },
    { id: 'EXPERT', title: 'OSR / Expert', desc: 'Validate high-impact innovations, guide execution blueprints, and earn per review.', icon: <Shield size={22} /> },
    { id: 'EXECUTOR', title: 'Executors', desc: 'Escape the experience paradox: build real funded projects with AI task guidance.', icon: <Users size={22} /> },
];

const aiModules = [
    { title: 'Project Validation Agent', desc: 'Scores market viability, feasibility, competitors, and risk flags before expert assignment.' },
    { title: 'Talent Matching Agent', desc: 'Matches verified executor skill vectors against project module requirements.' },
    { title: 'Execution Modulariser', desc: 'Breaks approved milestones into step-by-step Kanban tasks with estimated hours.' },
    { title: 'Milestone Completion Verifier', desc: 'Analyzes completion notes, demos, and artifacts for a 0–100% confidence score.' },
    { title: 'Market Intelligence Agent', desc: 'Synthesizes sector CAGR, top competitors, and macro tailwinds in real time.' },
    { title: 'Risk Prediction Engine', desc: 'Continuously scores active projects Low / Medium / High with plain-English explanations.' },
];

const differentiators = [
    { feature: 'Expert Validation', xub: 'Domain specialists + AI scoring', crowd: 'Community voting only', freelance: 'None', vc: 'Slow manual DD' },
    { feature: 'Capital Protection', xub: '70% escrow hold + milestone release', crowd: 'Full upfront transfer', freelance: 'Partial escrow', vc: 'Full commitment' },
    { feature: 'Execution Support', xub: 'AI modularization + matched teams', crowd: 'No support', freelance: 'Manual hiring', vc: 'No involvement' },
    { feature: 'Talent Access', xub: 'Vetted skill-matched executors', crowd: 'N/A', freelance: 'Unverified gigs', vc: 'Portfolio hiring' },
    { feature: 'Monetization', xub: 'Success-aligned (subs / fees / ROI)', crowd: '5–12% upfront fee', freelance: '10–20% cut', vc: 'Carry interest' },
];

const testimonials = [
    { name: 'Arjun Mehta', role: 'Investor', quote: '70/30 escrow plus AI completion verification cut my due diligence time by 80% while keeping capital accountable.' },
    { name: 'Priya Sharma', role: 'Ideator', quote: 'We went from concept to a 3-person matched execution team and ₹5L milestone funding without surrendering early equity.' },
    { name: 'Rohan Kumar', role: 'Executor', quote: 'Instead of unpaid internships, I delivered real production modules with AI guidance and built a verified portfolio.' },
    { name: 'Dr. Sunita Patel', role: 'Expert Validator', quote: 'AI pre-analysis briefs let me focus purely on deep domain feasibility and actionable architecture reviews.' },
];

export default function LandingPage() {
    const [stats, setStats] = useState<PlatformStats>({
        projectsFunded: 1,
        investorsActive: 7,
        executorsHired: 1,
        ideasValidated: 3,
        totalCapitalDeployed: 8500000,
    });
    const [activeTestimonial, setActiveTestimonial] = useState(0);
    const [showDemo, setShowDemo] = useState(false);
    const [legalModal, setLegalModal] = useState<string | null>(null);

    useEffect(() => {
        api.get('/stats')
            .then((res) => {
                if (res.data?.data) setStats(res.data.data);
            })
            .catch(() => {});
    }, []);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="min-h-screen bg-xub-bg text-white overflow-x-hidden">
            <Navbar />

            {/* Hero Section (Slide 1 + Screen 01) */}
            <section className="relative pt-28 pb-20 px-4 border-b border-white/10">
                <div className="absolute inset-0 bg-hero-teal pointer-events-none" />
                <div className="relative max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-7"
                    >
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-xub-teal-dim border border-xub-teal/30 text-xub-teal text-xs font-semibold tracking-wide mb-6">
                            Professional Hub for High Impact Projects
                        </span>
                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-display leading-[1.05] tracking-tight mb-6">
                            EXECUTION
                            <br />
                            <span className="text-xub-teal">UnBound.</span>
                        </h1>
                        <p className="text-lg text-xub-text-muted max-w-xl mb-8 leading-relaxed">
                            Where Capital Meets Ideas, Powered by Unbound Execution. Connecting Investors, Ideators,
                            Executors, and Expert Validators in a milestone-protected ecosystem.
                        </p>
                        <div className="flex flex-wrap items-center gap-4">
                            <Link to="/choose-path" className="btn-primary inline-flex items-center gap-2 text-base px-7 py-3.5">
                                Get Started <ArrowRight size={18} />
                            </Link>
                            <button
                                onClick={() => setShowDemo(true)}
                                className="btn-outline inline-flex items-center gap-2 text-base px-7 py-3.5"
                            >
                                <Play size={16} /> Watch Demo
                            </button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="lg:col-span-5 flex flex-col items-center justify-center"
                    >
                        <div className="glass-card p-10 flex flex-col items-center text-center w-full max-w-sm">
                            <XubLogo size={140} showText={false} />
                            <p className="mt-5 text-lg font-display font-semibold tracking-widest text-white">XUB</p>
                            <p className="text-xs text-xub-text-muted mt-1">Innovations with Our Support</p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Live Platform Statistics Counter */}
            <section className="py-12 px-4 border-b border-white/10 bg-xub-surface/40">
                <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        { label: 'Projects Funded', value: stats.projectsFunded },
                        { label: 'Investors Active', value: stats.investorsActive },
                        { label: 'Executors Hired', value: stats.executorsHired },
                        { label: 'Ideas Validated', value: stats.ideasValidated },
                    ].map((item) => (
                        <div key={item.label} className="stat-card text-center">
                            <p className="text-3xl sm:text-4xl font-bold font-display text-xub-teal">{item.value}+</p>
                            <p className="text-xs sm:text-sm text-xub-text-muted mt-1">{item.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* About Section & Core Differentiators */}
            <section id="about" className="py-20 px-4 border-b border-white/10">
                <div className="max-w-6xl mx-auto">
                    <div className="max-w-3xl mb-12">
                        <p className="text-xs font-semibold uppercase tracking-widest text-xub-teal mb-2">About XUB</p>
                        <h2 className="text-3xl sm:text-4xl font-bold font-display mb-4">
                            Solving the Triangular Innovation Gap
                        </h2>
                        <p className="text-xub-text-muted leading-relaxed">
                            Innovation stalls when capital, ideas, and execution operate in isolation. XUB unifies
                            all three forces with expert validation, 70/30 escrow protection, and AI-guided modular execution.
                        </p>
                    </div>

                    <div className="glass-card overflow-x-auto">
                        <table className="w-full text-left border-collapse text-sm">
                            <thead>
                                <tr className="border-b border-white/10 text-xub-text-muted">
                                    <th className="py-3.5 px-5 font-medium">Capability</th>
                                    <th className="py-3.5 px-5 font-semibold text-xub-teal">XUB</th>
                                    <th className="py-3.5 px-5 font-medium">Crowdfunding</th>
                                    <th className="py-3.5 px-5 font-medium">Freelance Markets</th>
                                    <th className="py-3.5 px-5 font-medium">Traditional VC</th>
                                </tr>
                            </thead>
                            <tbody>
                                {differentiators.map((row) => (
                                    <tr key={row.feature} className="border-b border-white/5 last:border-0">
                                        <td className="py-3.5 px-5 font-medium text-white">{row.feature}</td>
                                        <td className="py-3.5 px-5 text-xub-teal font-medium">{row.xub}</td>
                                        <td className="py-3.5 px-5 text-xub-text-muted">{row.crowd}</td>
                                        <td className="py-3.5 px-5 text-xub-text-muted">{row.freelance}</td>
                                        <td className="py-3.5 px-5 text-xub-text-muted">{row.vc}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* How It Works & Role Explore Cards (Screen 01) */}
            <section id="how-it-works" className="py-20 px-4 border-b border-white/10">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-14">
                        <p className="text-xs font-semibold uppercase tracking-widest text-xub-teal mb-2">How It Works</p>
                        <h2 className="text-3xl sm:text-4xl font-bold font-display">Three Steps From Idea to Impact</h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mb-14">
                        {[
                            { step: '01', title: 'Submit or Subscribe', desc: 'Ideators pitch with real-time AI scoring. Investors subscribe for curated deal flow.', icon: <Layers size={20} className="text-xub-teal" /> },
                            { step: '02', title: 'Expert Validation + AI Matching', desc: 'Domain experts vet feasibility while AI matches skilled executors to modules.', icon: <Brain size={20} className="text-xub-teal" /> },
                            { step: '03', title: '70/30 Escrow Execution', desc: '30% unlocks build start; 70% releases milestone-by-milestone upon investor approval.', icon: <Lock size={20} className="text-xub-teal" /> },
                        ].map((item) => (
                            <div key={item.step} className="glass-card p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-xs font-bold text-xub-teal tracking-widest">STEP {item.step}</span>
                                    {item.icon}
                                </div>
                                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                                <p className="text-sm text-xub-text-muted leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {roles.map((r) => (
                            <Link
                                key={r.id}
                                to={`/register?role=${r.id}`}
                                className="glass-card-hover p-6 flex flex-col justify-between group"
                            >
                                <div>
                                    <div className="w-11 h-11 rounded-[10px] bg-xub-teal-dim text-xub-teal flex items-center justify-center mb-4">
                                        {r.icon}
                                    </div>
                                    <h3 className="text-lg font-bold font-display mb-2">{r.title}</h3>
                                    <p className="text-sm text-xub-text-muted mb-6">{r.desc}</p>
                                </div>
                                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-xub-teal">
                                    Explore <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our AI Section (Screen 01 + Blueprint Section 02) */}
            <section id="our-ai" className="py-20 px-4 border-b border-white/10 bg-xub-surface/30">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-widest text-xub-teal mb-2">Our AI</p>
                            <h2 className="text-3xl sm:text-4xl font-bold font-display">Six Specialized AI Engines</h2>
                        </div>
                        <Link to="/choose-path" className="btn-outline text-sm py-2.5 px-5 inline-flex items-center gap-2 self-start">
                            <Bot size={16} /> Try Ask Our AI
                        </Link>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {aiModules.map((mod) => (
                            <div key={mod.title} className="glass-card p-6">
                                <h3 className="text-base font-semibold text-white mb-2">{mod.title}</h3>
                                <p className="text-sm text-xub-text-muted leading-relaxed">{mod.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section (Screen 01 + XUB Project.pdf) */}
            <section id="pricing" className="py-20 px-4 border-b border-white/10">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <p className="text-xs font-semibold uppercase tracking-widest text-xub-teal mb-2">Pricing</p>
                        <h2 className="text-3xl sm:text-4xl font-bold font-display mb-3">Win-Win Ecosystem Economics</h2>
                        <p className="text-xub-text-muted max-w-xl mx-auto text-sm">
                            Flexible plans aligned to each role — investors subscribe for curated deal flow, ideators retain equity, and executors earn before paying fees.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="glass-card p-7 flex flex-col justify-between">
                            <div>
                                <span className="badge-teal">Investors</span>
                                <h3 className="text-2xl font-bold font-display mt-3 mb-1"><span className="inr-value"><span className="inr-symbol">₹</span>999</span><span className="text-sm font-normal text-xub-text-muted"> / month</span></h3>
                                <p className="text-xs text-xub-text-muted mb-5">Quarterly ₹{'\u2009'}2,499 · Half-Yearly ₹{'\u2009'}4,499 · Yearly ₹{'\u2009'}7,999</p>
                                <ul className="space-y-2.5 text-sm text-xub-text-muted mb-6">
                                    <li className="flex items-center gap-2"><Check size={15} className="text-xub-teal" /> Expert-validated deal flow</li>
                                    <li className="flex items-center gap-2"><Check size={15} className="text-xub-teal" /> 70/30 milestone escrow control</li>
                                    <li className="flex items-center gap-2"><Check size={15} className="text-xub-teal" /> AI Risk & Market Intelligence</li>
                                </ul>
                            </div>
                            <Link to="/register?role=INVESTOR" className="btn-primary text-center text-sm">Join as Investor</Link>
                        </div>

                        <div className="glass-card p-7 flex flex-col justify-between border-xub-teal/40">
                            <div>
                                <span className="badge-teal">Ideators</span>
                                <h3 className="text-2xl font-bold font-display mt-3 mb-1"><span className="inr-value"><span className="inr-symbol">₹</span>0</span> Upfront</h3>
                                <p className="text-xs text-xub-text-muted mb-5">30% share of first realized profit post-deployment</p>
                                <ul className="space-y-2.5 text-sm text-xub-text-muted mb-6">
                                    <li className="flex items-center gap-2"><Check size={15} className="text-xub-teal" /> Zero equity dilution</li>
                                    <li className="flex items-center gap-2"><Check size={15} className="text-xub-teal" /> 30% upfront prototype capital</li>
                                    <li className="flex items-center gap-2"><Check size={15} className="text-xub-teal" /> AI R&D Chat + Executor matching</li>
                                </ul>
                            </div>
                            <Link to="/register?role=IDEATOR" className="btn-primary text-center text-sm">Join as Ideator</Link>
                        </div>

                        <div className="glass-card p-7 flex flex-col justify-between">
                            <div>
                                <span className="badge-teal">Executors & Experts</span>
                                <h3 className="text-2xl font-bold font-display mt-3 mb-1">Earn First</h3>
                                <p className="text-xs text-xub-text-muted mb-5">0% fee under ₹{'\u2009'}17,000 · 5% platform fee above ₹{'\u2009'}17,000</p>
                                <ul className="space-y-2.5 text-sm text-xub-text-muted mb-6">
                                    <li className="flex items-center gap-2"><Check size={15} className="text-xub-teal" /> Real funded projects & certificates</li>
                                    <li className="flex items-center gap-2"><Check size={15} className="text-xub-teal" /> AI-guided Kanban tasks</li>
                                    <li className="flex items-center gap-2"><Check size={15} className="text-xub-teal" /> Direct milestone & review payouts</li>
                                </ul>
                            </div>
                            <Link to="/register?role=EXECUTOR" className="btn-outline text-center text-sm">Join as Executor</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Carousel */}
            <section className="py-16 px-4 border-b border-white/10">
                <div className="max-w-4xl mx-auto">
                    <div className="glass-card p-8 sm:p-10 text-center">
                        <p className="text-xs font-semibold uppercase tracking-widest text-xub-teal mb-4">Community Voices</p>
                        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed mb-6">
                            "{testimonials[activeTestimonial].quote}"
                        </p>
                        <p className="text-sm font-semibold text-white">{testimonials[activeTestimonial].name}</p>
                        <p className="text-xs text-xub-teal mb-5">{testimonials[activeTestimonial].role}</p>
                        <div className="flex items-center justify-center gap-2">
                            {testimonials.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveTestimonial(idx)}
                                    aria-label={`Testimonial ${idx + 1}`}
                                    className={`h-2 rounded-full transition-all ${idx === activeTestimonial ? 'w-6 bg-xub-teal' : 'w-2 bg-white/20'}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer (Screen 01) */}
            <footer className="py-10 px-4 bg-xub-surface/40">
                <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <XubLogo size={26} />
                        <span className="text-xs text-xub-text-muted">© 2026 XUB — Execution UnBound. All rights reserved.</span>
                    </div>
                    <div className="flex flex-wrap gap-6 text-sm text-xub-text-muted">
                        <a href="#about" className="hover:text-white transition-colors">About</a>
                        {['Blog', 'Contact', 'Terms', 'Privacy'].map((item) => (
                            <button
                                key={item}
                                onClick={() => setLegalModal(item)}
                                className="hover:text-white transition-colors"
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                </div>
            </footer>

            {/* Watch Demo Modal */}
            {showDemo && (
                <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="glass-card max-w-2xl w-full p-6 sm:p-8 relative">
                        <button onClick={() => setShowDemo(false)} className="absolute top-4 right-4 text-xub-text-muted hover:text-white">
                            <X size={20} />
                        </button>
                        <h3 className="text-2xl font-bold font-display mb-2">XUB Platform Walkthrough</h3>
                        <p className="text-sm text-xub-text-muted mb-6">
                            Experience all four roles live using our pre-seeded demo workspace on the Sign In screen.
                        </p>
                        <div className="space-y-3 text-sm mb-6">
                            <div className="p-3.5 rounded-[10px] bg-white/5 border border-white/10">
                                <span className="text-xub-teal font-semibold">1. Ideator (`ideator@xub.com`):</span> Submits ideas with real-time Pitch Clarity Pre-Scoring, invites AI-matched executors, and requests milestone funds with evidence.
                            </div>
                            <div className="p-3.5 rounded-[10px] bg-white/5 border border-white/10">
                                <span className="text-xub-teal font-semibold">2. Expert (`expert@xub.com`):</span> Reviews AI pre-analysis & market briefs, scores Market Fit / Feasibility / Readiness, and approves or requests revisions.
                            </div>
                            <div className="p-3.5 rounded-[10px] bg-white/5 border border-white/10">
                                <span className="text-xub-teal font-semibold">3. Investor (`investor@xub.com`):</span> Commits capital into 70/30 escrow, tracks portfolio analytics, and approves AI-verified milestone releases.
                            </div>
                            <div className="p-3.5 rounded-[10px] bg-white/5 border border-white/10">
                                <span className="text-xub-teal font-semibold">4. Executor (`executor@xub.com`):</span> Accepts invites to auto-generate AI Kanban tasks, checks off steps with Ask AI, and withdraws milestone payouts.
                            </div>
                        </div>
                        <div className="flex justify-end gap-3">
                            <button onClick={() => setShowDemo(false)} className="btn-ghost">Close</button>
                            <Link to="/login" className="btn-primary text-sm">Launch Demo Sign In</Link>
                        </div>
                    </div>
                </div>
            )}

            {/* Footer Info Modal */}
            {legalModal && (
                <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="glass-card max-w-lg w-full p-6 relative">
                        <button onClick={() => setLegalModal(null)} className="absolute top-4 right-4 text-xub-text-muted hover:text-white">
                            <X size={20} />
                        </button>
                        <h3 className="text-xl font-bold font-display mb-3">XUB — {legalModal}</h3>
                        <p className="text-sm text-xub-text-muted leading-relaxed mb-5">
                            {legalModal === 'Privacy' && 'XUB complies with DPDP Act data portability and minimization standards. Authenticated users can export or delete their account data anytime under Profile & Settings.'}
                            {legalModal === 'Terms' && 'All milestone investments operate under XUB’s 70/30 escrow governance model. Capital is released strictly upon verified milestone completion and investor sign-off.'}
                            {legalModal === 'Contact' && 'Reach the XUB team at support@xub.in for investor onboarding, expert verification credentials, or enterprise API partnerships.'}
                            {legalModal === 'Blog' && 'Latest insights on research-driven innovation, 70/30 milestone escrow mechanics, and AI-guided execution squads coming soon.'}
                        </p>
                        <button onClick={() => setLegalModal(null)} className="btn-primary text-sm">Done</button>
                    </div>
                </div>
            )}
        </div>
    );
}
