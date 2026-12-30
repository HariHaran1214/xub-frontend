import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import XubLogo from '../components/common/XubLogo';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowRight, Shield, Brain, Users, TrendingUp,
    Lock, X, Check, Bot
} from 'lucide-react';
import api from '../lib/api';
import { useAuthStore } from '../store/authStore';
import type { PlatformStats } from '../types';

type RoleKey = 'INVESTOR' | 'IDEATOR' | 'EXECUTOR' | 'EXPERT';

const trustFeatures = [
    {
        title: 'AI Pre-Scoring',
        desc: 'Every project is evaluated by AI for viability before human review.',
        icon: <Brain size={22} className="text-xub-teal flex-shrink-0" />,
    },
    {
        title: 'Expert Validation',
        desc: 'Domain experts verify feasibility and market fit.',
        icon: <Shield size={22} className="text-xub-teal flex-shrink-0" />,
    },
    {
        title: '70/30 Escrow',
        desc: '70% of funds are locked in escrow and released at each milestone.',
        icon: <Lock size={22} className="text-xub-teal flex-shrink-0" />,
    },
    {
        title: 'AI Team Matching',
        desc: 'Smart executor matching based on skills and project needs.',
        icon: <Users size={22} className="text-xub-teal flex-shrink-0" />,
    },
    {
        title: 'R&D AI Assistant',
        desc: 'Research and development chat powered by Claude AI.',
        icon: <Bot size={22} className="text-xub-teal flex-shrink-0" />,
    },
    {
        title: 'Real-time Tracking',
        desc: 'Live milestone tracking with percentage-based progress.',
        icon: <TrendingUp size={22} className="text-xub-teal flex-shrink-0" />,
    },
];

const aiEnginesRow1 = [
    'Project Validation Agent',
    'Talent Matching Agent',
    'Execution Modularizer',
];

const aiEnginesRow2 = [
    'Risk Prediction Engine',
    'Market Intelligence Agent',
    'Milestone Completion Verifier',
];

const roleCards: {
    id: RoleKey;
    label: string;
    headlineBefore: string;
    highlight: string;
    headlineAfter: string;
    desc: string;
}[] = [
    {
        id: 'INVESTOR',
        label: 'Investor',
        headlineBefore: 'Looking to ',
        highlight: 'invest',
        headlineAfter: ' in the right business?',
        desc: 'Fund innovation with AI-backed insights and an end-to-end secure transaction system.',
    },
    {
        id: 'IDEATOR',
        label: 'Ideator',
        headlineBefore: 'Don’t know where to build your ',
        highlight: 'idea',
        headlineAfter: '?',
        desc: 'Transform ideas into funded, staffed projects without giving up equity.',
    },
    {
        id: 'EXECUTOR',
        label: 'Executor',
        headlineBefore: 'Get your first project to ',
        highlight: 'work',
        headlineAfter: ' on.',
        desc: 'Build projects with AI-guided tasks, a verified portfolio, and certification.',
    },
    {
        id: 'EXPERT',
        label: 'Expert',
        headlineBefore: 'Earn by evaluating projects with your ',
        highlight: 'expertise',
        headlineAfter: '.',
        desc: 'Review and validate projects in your field, earn per review, and build a verified reputation.',
    },
];

const pricingTabs: Record<RoleKey, {
    label: string;
    summary: string;
    quote: React.ReactNode;
    detailsHeadline: string;
    detailsPrice: string;
    detailsSub: string;
    bullets: string[];
}> = {
    INVESTOR: {
        label: 'Investor',
        summary: 'Gets vetted projects with the standard plan they prefer.',
        quote: (
            <>
                <span className="text-white">“Plans run from </span>
                <span className="text-white/45">monthly</span>
                <span className="text-white"> to yearly. Your investment sits in escrow and is </span>
                <span className="text-white/45">released in steps as you approve</span>
                <span className="text-white"> each milestone.”</span>
            </>
        ),
        detailsHeadline: 'Investor Subscription Plans',
        detailsPrice: '₹\u2009999 / month',
        detailsSub: 'Quarterly ₹\u20092,499 · Half-Yearly ₹\u20094,499 · Yearly ₹\u20097,999',
        bullets: [
            'Curated, expert-validated project deal flow',
            '70/30 milestone escrow capital protection',
            'AI Risk Prediction & Market Intelligence insights',
            'Full audit trail and approval control on every tranche',
        ],
    },
    IDEATOR: {
        label: 'Ideator',
        summary: 'Gets platform support throughout deployment and pays from the 3rd to the 6th month of the profit period.',
        quote: (
            <>
                <span className="text-white">“No listing fee. </span>
                <span className="text-white/45">Nothing is owed </span>
                <span className="text-white">until </span>
                <span className="text-white/45">the project earns profit, and the terms are agreed upon before </span>
                <span className="text-white">funding starts.”</span>
            </>
        ),
        detailsHeadline: 'Ideator Zero-Equity Model',
        detailsPrice: '₹\u20090 Upfront',
        detailsSub: 'Profit-period fee applies from month 3 to month 6 post-deployment',
        bullets: [
            'Zero early equity dilution or listing fee',
            '30% upfront prototype capital upon funding',
            'AI R&D Assistant & matched execution squad',
            'NDA-protected pitches with verified member access',
        ],
    },
    EXECUTOR: {
        label: 'Executor',
        summary: 'Gets platform support through project completion, documents workflows and decisions, and earns a score with certification.',
        quote: (
            <>
                <span className="text-white">“Free to join. </span>
                <span className="text-white/45">Completed projects </span>
                <span className="text-white">add to your portfolio </span>
                <span className="text-white/45">and earn you a certificate. </span>
                <span className="text-white">A platform fee applies </span>
                <span className="text-white/45">to earnings above prototype terms.”</span>
            </>
        ),
        detailsHeadline: 'Executor Growth Economics',
        detailsPrice: 'Free to Join',
        detailsSub: '0% fee under ₹\u200917,000 · 5% platform fee above ₹\u200917,000',
        bullets: [
            'AI skill-matched real funded projects',
            'Inline AI task guidance & workflow journals',
            'Verified portfolio score and XUB certificates',
            'Direct milestone payouts upon verification',
        ],
    },
    EXPERT: {
        label: 'Expert',
        summary: 'Gets leverage to evaluate projects and builds customized AI frameworks.',
        quote: (
            <>
                <span className="text-white">“Paid per review. </span>
                <span className="text-white/45">You start from an </span>
                <span className="text-white">AI pre-analysis, </span>
                <span className="text-white/45">and you can </span>
                <span className="text-white">shape the AI </span>
                <span className="text-white/45">frameworks used for your sector.”</span>
            </>
        ),
        detailsHeadline: 'Domain Expert Reviewer Model',
        detailsPrice: 'Paid per Review',
        detailsSub: 'Earn per verified project review + sector reputation score',
        bullets: [
            'AI pre-analysis brief generated before every review',
            'Structured feasibility and market-fit rubrics',
            'Shape custom AI evaluation frameworks for your domain',
            'Build verified credibility across funded launches',
        ],
    },
};

const protectionPillars = [
    {
        title: 'Escrow on every project',
        desc: 'Funds are held by a licensed payment partner. Nothing is released without investor approval.',
    },
    {
        title: 'Verified people only',
        desc: 'Investors and ideators complete identity checks before they can move money or post projects.',
    },
    {
        title: 'Experts review first',
        desc: 'No project reaches investors until a domain expert has signed off on it.',
    },
    {
        title: 'Ideas stay private',
        desc: 'Pitches are shared under NDA, and every fund movement leaves an audit trail.',
    },
];

const sectionIds = ['home', 'how-it-works', 'our-ai', 'role', 'pricing'];

export default function LandingPage() {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuthStore();
    const [stats, setStats] = useState<PlatformStats>({
        projectsFunded: 1,
        investorsActive: 2,
        executorsHired: 1,
        ideasValidated: 1,
        totalCapitalDeployed: 8500000,
    });
    const [activeSection, setActiveSection] = useState('home');
    const [activePricingRole, setActivePricingRole] = useState<RoleKey>('INVESTOR');
    const [askPrompt, setAskPrompt] = useState('');
    const [showDemo, setShowDemo] = useState(false);
    const [pricingModalRole, setPricingModalRole] = useState<RoleKey | null>(null);
    const [infoModal, setInfoModal] = useState<string | null>(null);

    useEffect(() => {
        api.get('/stats')
            .then((res) => {
                if (res.data?.data) setStats(res.data.data);
            })
            .catch(() => {});
    }, []);

    useEffect(() => {
        const onScroll = () => {
            const scrollMid = window.scrollY + 260;
            let current = 'home';
            for (const id of sectionIds) {
                const el = document.getElementById(id);
                if (el && el.offsetTop <= scrollMid) {
                    current = id;
                }
            }
            setActiveSection(current);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleAskUnbound = (e: React.FormEvent) => {
        e.preventDefault();
        const q = askPrompt.trim();
        if (isAuthenticated) {
            navigate(q ? `/dashboard/ai-chat?q=${encodeURIComponent(q)}` : '/dashboard/ai-chat');
        } else {
            navigate(q ? `/register?role=IDEATOR&next=${encodeURIComponent('/dashboard/ai-chat?q=' + q)}` : '/choose-path');
        }
    };

    const currentPricing = pricingTabs[activePricingRole];
    const modalPricing = pricingModalRole ? pricingTabs[pricingModalRole] : null;

    return (
        <div className="min-h-screen w-full max-w-full bg-black text-white overflow-x-clip font-sans">
            <Navbar
                activeSection={activeSection}
                onDemoClick={() => setShowDemo(true)}
                onBlogClick={() => setInfoModal('Blog')}
            />

            {/* PAGE 1: HERO & STATS BAR */}
            <section id="home" className="relative pt-[96px] lg:pt-[104px] pb-12 px-5 sm:px-10 lg:px-[81px] min-h-screen flex flex-col justify-between">
                {/* Ambient emerald top glow behind navbar (PDF-matched) */}
                <div
                    className="absolute inset-x-0 top-0 h-[380px] pointer-events-none"
                    style={{ background: 'radial-gradient(ellipse 52% 90% at 50% 0%, rgba(0, 72, 65, 0.78) 0%, rgba(0, 38, 34, 0.48) 46%, transparent 80%)' }}
                />
                {/* Seamless ambient emerald bottom glow centered behind stats row (#00514A -> #00312B -> transparent) */}
                <div
                    className="absolute inset-x-0 -bottom-[90px] h-[340px] pointer-events-none"
                    style={{ background: 'radial-gradient(ellipse 46% 52% at 50% 50%, #00514A 0%, #00312B 36%, #001B16 64%, transparent 82%)' }}
                />

                <div className="relative max-w-[1440px] w-full mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center py-6 lg:py-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-6 min-w-0 w-full"
                    >
                        <h1 className="text-[40px] sm:text-[54px] lg:text-[60px] font-bold font-display leading-[1.04] lg:leading-[1.0] tracking-[-0.02em] mb-6 lg:mb-7">
                            Where ideas
                            <br />
                            become
                            <br />
                            <span className="text-xub-teal">outcomes</span>.
                        </h1>
                        <p className="text-[16px] sm:text-[20px] text-white/90 font-light w-full max-w-[530px] leading-[1.5] lg:leading-[1.45] mb-8 lg:mb-10">
                            XUB brings investors, ideators, and executors onto one platform. Funds sit in escrow and move only when an expert-verified milestone is complete.
                        </p>

                        <form
                            onSubmit={handleAskUnbound}
                            className="xub-ask-pill rounded-full flex items-center gap-3 pl-4 sm:pl-6 pr-3 sm:pr-4 py-3 sm:py-4 w-full max-w-[535px] mb-5 relative"
                        >
                            <XubLogo size={24} showText={false} />
                            <div className="relative flex-1 min-w-0">
                                {!askPrompt && (
                                    <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center text-[14px] sm:text-[15px] whitespace-nowrap select-none">
                                        <span className="text-white font-medium mr-1.5">Ask</span>
                                        <span className="text-white/60 italic font-light">Unbound AI</span>
                                    </span>
                                )}
                                <input
                                    id="ask-unbound-ai"
                                    name="ask-unbound-ai"
                                    type="text"
                                    value={askPrompt}
                                    onChange={(e) => setAskPrompt(e.target.value)}
                                    aria-label="Ask Unbound AI"
                                    className="w-full bg-transparent text-[14px] sm:text-[15px] text-white focus:outline-none min-w-0"
                                />
                            </div>
                            <button
                                type="submit"
                                aria-label="Open Unbound AI"
                                className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center flex-shrink-0 hover:bg-xub-teal transition-colors"
                            >
                                <ArrowRight size={16} strokeWidth={2.5} />
                            </button>
                        </form>

                        <p className="text-[13px] sm:text-[15px] text-white/85 font-light pl-1">
                            Free to join. Identity-verified members only.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="lg:col-span-6 min-w-0 w-full flex items-center justify-center lg:justify-end"
                    >
                        <div className="relative flex items-center justify-center w-full max-w-[470px]">
                            <div
                                className="absolute w-[240px] h-[240px] sm:w-[380px] sm:h-[380px] lg:w-[460px] lg:h-[460px] rounded-full pointer-events-none"
                                style={{ background: 'radial-gradient(circle, rgba(0, 159, 130, 0.14) 0%, transparent 68%)' }}
                            />
                            <img
                                src="/xub-logo.png"
                                alt="XUB Brand Mark"
                                className="relative w-[220px] sm:w-[360px] lg:w-[470px] max-w-full h-auto object-contain select-none"
                                draggable={false}
                            />
                        </div>
                    </motion.div>
                </div>

                {/* Live Stats Row */}
                <div className="relative max-w-[1280px] w-full mx-auto pt-8 lg:pt-10 pb-4 lg:pb-5">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 md:divide-x divide-white/75 text-center items-center">
                        <div className="px-2 sm:px-4 py-2 text-[14px] sm:text-[18px] lg:text-[20px] text-white font-normal">
                            {stats.projectsFunded}+ Projects Funded
                        </div>
                        <div className="px-2 sm:px-4 py-2 text-[14px] sm:text-[18px] lg:text-[20px] text-white font-normal">
                            {stats.investorsActive}+ Investors Active
                        </div>
                        <div className="px-2 sm:px-4 py-2 text-[14px] sm:text-[18px] lg:text-[20px] text-white font-normal">
                            {stats.executorsHired}+ Executors Evaluated
                        </div>
                        <div className="px-2 sm:px-4 py-2 text-[14px] sm:text-[18px] lg:text-[20px] text-white font-normal">
                            {stats.ideasValidated}+ Ideas Validated
                        </div>
                    </div>
                </div>
            </section>

            {/* PAGE 2: HOW IT WORKS */}
            <section id="how-it-works" className="relative py-28 px-5 sm:px-10 lg:px-[81px]">
                <div className="max-w-[1240px] mx-auto">
                    <h2 className="text-center text-[36px] sm:text-[48px] lg:text-[60px] leading-[1.08] font-bold font-display tracking-[-0.02em] mb-16">
                        Powered by <span className="text-xub-teal">Trust</span> &amp; <span className="text-xub-teal">Intelligence</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                        {trustFeatures.map((feat) => (
                            <div
                                key={feat.title}
                                className="xub-pdf-card px-7 py-10 text-center flex flex-col items-center justify-center min-h-[180px] hover:border-xub-teal/30 transition-colors"
                            >
                                <div className="inline-flex items-center gap-2.5 mb-3.5">
                                    {feat.icon}
                                    <h3 className="text-[20px] font-semibold text-white">{feat.title}</h3>
                                </div>
                                <p className="text-[15px] text-white/75 font-light leading-[1.5] max-w-[290px]">
                                    {feat.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                    <p className="text-center text-[17px] sm:text-[20px] text-white/90 font-normal">
                        Every feature is designed to maximize transparency, accountability, and intelligent execution.
                    </p>
                </div>
            </section>

            {/* PAGE 3: OUR AI */}
            <section id="our-ai" className="relative py-32 px-5 sm:px-10 lg:px-[81px]">
                <div
                    className="absolute inset-x-0 -bottom-[110px] h-[340px] pointer-events-none"
                    style={{ background: 'radial-gradient(ellipse 46% 52% at 50% 50%, #004E47 0%, #002F2A 38%, #001814 66%, transparent 84%)' }}
                />
                <div className="relative max-w-[1180px] mx-auto text-center">
                    <h2 className="text-[36px] sm:text-[48px] lg:text-[60px] leading-[1.08] font-bold font-display tracking-[-0.02em] mb-14">
                        Six Specialized <span className="text-xub-teal whitespace-nowrap">AI Engines</span>
                    </h2>

                    <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                        {aiEnginesRow1.map((name) => (
                            <span
                                key={name}
                                className="px-5 sm:px-8 py-2.5 sm:py-3.5 rounded-full border border-white/55 text-[14px] sm:text-[20px] text-white/95 font-normal bg-black/50"
                            >
                                {name}
                            </span>
                        ))}
                    </div>
                    <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-14 sm:mb-16">
                        {aiEnginesRow2.map((name) => (
                            <span
                                key={name}
                                className="px-5 sm:px-8 py-2.5 sm:py-3.5 rounded-full border border-white/55 text-[14px] sm:text-[20px] text-white/95 font-normal bg-black/50"
                            >
                                {name}
                            </span>
                        ))}
                    </div>

                    <p className="text-[17px] sm:text-[20px] text-white/85 font-light max-w-[900px] mx-auto leading-[1.5]">
                        Our AI engines streamline innovation from idea validation to execution through market intelligence, risk assessment, talent matching, and milestone verification.
                    </p>
                </div>
            </section>

            {/* PAGE 4: ROLE — CHOOSE YOUR PATH */}
            <section id="role" className="relative py-28 px-5 sm:px-10 lg:px-[81px]">
                <div
                    className="absolute inset-x-0 -bottom-[120px] h-[320px] pointer-events-none"
                    style={{ background: 'radial-gradient(ellipse 48% 52% at 50% 50%, #004E47 0%, #002F2A 38%, #001814 66%, transparent 84%)' }}
                />
                <div className="relative max-w-[1280px] mx-auto">
                    <h2 className="text-[36px] sm:text-[48px] lg:text-[60px] leading-[1.05] font-bold font-display tracking-[-0.02em] mb-14">
                        Choose Your <span className="text-xub-teal">Path.</span>
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
                        {roleCards.map((role) => (
                            <div key={role.id} className="xub-role-card p-3.5 flex flex-col justify-between">
                                <div>
                                    <div className="xub-role-card-inner p-6 min-h-[168px] flex items-center mb-6">
                                        <h3 className="text-[26px] font-semibold leading-[1.18] text-white">
                                            {role.headlineBefore}
                                            <span className="text-xub-teal">{role.highlight}</span>
                                            {role.headlineAfter}
                                        </h3>
                                    </div>
                                    <p className="px-2 text-[13px] text-white/65 font-light leading-[1.5] min-h-[72px]">
                                        {role.desc}
                                    </p>
                                </div>

                                <div className="px-2 pt-5 pb-3 mt-4 border-t border-white/75">
                                    <Link
                                        to={`/register?role=${role.id}`}
                                        className="block text-[17px] font-semibold text-white hover:text-xub-teal transition-colors leading-snug"
                                    >
                                        Get Started as <span className="text-xub-teal">{role.label}</span>
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={() => setShowDemo(true)}
                                        className="mt-1 text-[13px] text-white/75 hover:text-white transition-colors"
                                    >
                                        or get a quick demo
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <p className="text-center text-[17px] sm:text-[20px] text-white/90 font-normal">
                        See your pricing by choosing the path that fits your role.
                    </p>
                </div>
            </section>

            {/* PAGES 5–8: PRICING THAT FOLLOWS THE MONEY */}
            <section id="pricing" className="relative py-28 px-5 sm:px-10 lg:px-[81px]">
                <div
                    className="absolute inset-x-0 -top-[60px] h-[440px] pointer-events-none"
                    style={{ background: 'radial-gradient(ellipse 62% 58% at 50% 42%, #004A43 0%, #002A26 42%, transparent 80%)' }}
                />
                <div className="relative max-w-[1280px] mx-auto">
                    <h2 className="text-[36px] sm:text-[48px] lg:text-[60px] leading-[1.08] font-bold font-display tracking-[-0.02em] mb-4">
                        Pricing that follows the <span className="text-xub-teal">money</span>
                    </h2>
                    <p className="text-[17px] sm:text-[20px] text-white/85 font-light max-w-[660px] leading-[1.45] mb-10">
                        One flow from the first investment to a verified outcome.{' '}
                        <br className="hidden sm:block" />
                        Each step shows what that role gets and what it gives back.
                    </p>

                    {/* Role Tabs */}
                    <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 sm:gap-4 mb-12 sm:mb-16">
                        {(['INVESTOR', 'IDEATOR', 'EXECUTOR', 'EXPERT'] as RoleKey[]).map((key) => {
                            const active = activePricingRole === key;
                            return (
                                <button
                                    key={key}
                                    type="button"
                                    onClick={() => setActivePricingRole(key)}
                                    className={`w-full sm:w-auto sm:min-w-[172px] px-5 sm:px-7 py-2.5 rounded-full border text-[15px] sm:text-[17px] transition-all duration-200 ${
                                        active
                                            ? 'border-white/75 text-xub-teal font-semibold bg-white/[0.03]'
                                            : 'border-white/40 text-white/85 font-normal hover:border-white/70 hover:text-white'
                                    }`}
                                >
                                    {pricingTabs[key].label}
                                </button>
                            );
                        })}
                    </div>

                    {/* Dynamic Tab Split Content */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activePricingRole}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center min-h-[220px]"
                        >
                            <div className="lg:col-span-5 min-w-0">
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="w-[4px] h-7 bg-white rounded-full" />
                                    <h3 className="text-[30px] font-bold text-xub-teal leading-none">
                                        {currentPricing.label}
                                    </h3>
                                </div>
                                <p className="text-[17px] sm:text-[20px] text-white/85 font-light leading-[1.45] max-w-[390px] mb-8">
                                    {currentPricing.summary}
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setPricingModalRole(activePricingRole)}
                                    className="xub-detail-btn px-10 py-4 text-[20px] font-medium text-white"
                                >
                                    Get more details
                                </button>
                            </div>

                            <div className="lg:col-span-7 min-w-0 lg:text-right">
                                <blockquote className="text-[21px] sm:text-[25px] font-normal leading-[1.38] tracking-[-0.01em] max-w-[660px] lg:ml-auto">
                                    {currentPricing.quote}
                                </blockquote>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>

            {/* PAGE 9: TRUST & PROTECTION */}
            <section className="relative py-28 px-5 sm:px-10 lg:px-[81px]">
                <div className="max-w-[1280px] mx-auto text-center">
                    <h2 className="text-[36px] sm:text-[48px] lg:text-[60px] font-bold font-display tracking-[-0.02em] leading-[1.06] mb-16">
                        Your money and your idea
                        <br />
                        stay <span className="text-xub-teal">protected</span>
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
                        {protectionPillars.map((item) => (
                            <div key={item.title} className="px-2">
                                <h3 className="text-[20px] font-semibold text-white mb-4">
                                    {item.title}
                                </h3>
                                <p className="text-[15px] text-white/75 font-light leading-[1.55] max-w-[270px] mx-auto" style={{ textWrap: 'balance' } as React.CSSProperties}>
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                    <p className="text-[17px] sm:text-[20px] text-white/90 font-normal">
                        Funds sit in escrow, members are verified, projects are expert-reviewed, and pitches stay private.
                    </p>
                </div>
            </section>

            {/* PAGE 10: FINAL CTA & FOOTER */}
            <section className="relative pt-24 pb-10 px-5 sm:px-10 lg:px-[81px] overflow-x-clip">
                {/* Decorative top-right translucent brand shapes */}
                <img
                    src="/xub-logo.png"
                    alt=""
                    aria-hidden="true"
                    className="hidden lg:block absolute -top-24 -right-24 w-[520px] opacity-20 pointer-events-none select-none"
                />
                {/* Ambient bottom glow */}
                <div
                    className="absolute inset-x-0 bottom-0 h-[240px] pointer-events-none"
                    style={{ background: 'radial-gradient(ellipse 46% 95% at 50% 100%, #004E47 0%, #002F2A 38%, #001814 66%, transparent 86%)' }}
                />

                <div className="relative max-w-[1280px] mx-auto">
                    <h2 className="text-[38px] sm:text-[50px] lg:text-[60px] font-bold font-display leading-[1.04] tracking-[-0.02em] mb-10">
                        Ready to move from
                        <br />
                        <span className="text-xub-teal">idea to outcome?</span>
                    </h2>

                    <Link
                        to="/choose-path"
                        className="xub-cta-banner flex flex-col sm:flex-row sm:items-center justify-between gap-6 px-8 sm:px-12 py-10 mb-24 group hover:border-xub-teal/50 transition-colors"
                    >
                        <p className="text-[20px] sm:text-[25px] font-light text-white/95 max-w-[440px] leading-[1.38]">
                            Choose your role and see your first step in under a minute.
                        </p>
                        <span className="inline-flex items-center gap-4 text-[28px] sm:text-[35px] font-bold text-xub-teal flex-shrink-0 group-hover:translate-x-1 transition-transform">
                            <span>Get Started</span>
                            <XubLogo size={42} showText={false} />
                        </span>
                    </Link>

                    <footer className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10 text-[15px] text-white/85">
                        <p>© 2026 XUB. Executive Operations Unbound.</p>
                        <div className="flex flex-wrap gap-8">
                            {['About', 'Privacy', 'Terms', 'Contact'].map((item) => (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => setInfoModal(item)}
                                    className="hover:text-xub-teal transition-colors"
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    </footer>
                </div>
            </section>

            {/* Watch Demo Modal */}
            {showDemo && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="xub-pdf-card max-w-2xl w-full p-6 sm:p-8 relative border-white/15">
                        <button onClick={() => setShowDemo(false)} className="absolute top-4 right-4 text-white/60 hover:text-white">
                            <X size={20} />
                        </button>
                        <h3 className="text-2xl font-bold font-display mb-2">XUB Platform Walkthrough</h3>
                        <p className="text-sm text-white/70 mb-6">
                            Experience all four roles live using our pre-seeded demo workspace on the Sign In screen.
                        </p>
                        <div className="space-y-3 text-sm mb-6">
                            <div className="p-3.5 rounded-[10px] bg-white/[0.04] border border-white/10">
                                <span className="text-xub-teal font-semibold">1. Ideator (ideator@xub.com):</span> Submits ideas with real-time AI Pre-Scoring, invites matched executors, and requests milestone funds with evidence.
                            </div>
                            <div className="p-3.5 rounded-[10px] bg-white/[0.04] border border-white/10">
                                <span className="text-xub-teal font-semibold">2. Expert (expert@xub.com):</span> Reviews AI pre-analysis &amp; market briefs, validates feasibility, and signs off before investor review.
                            </div>
                            <div className="p-3.5 rounded-[10px] bg-white/[0.04] border border-white/10">
                                <span className="text-xub-teal font-semibold">3. Investor (investor@xub.com):</span> Commits capital into 70/30 escrow, tracks portfolio progress, and approves milestone releases.
                            </div>
                            <div className="p-3.5 rounded-[10px] bg-white/[0.04] border border-white/10">
                                <span className="text-xub-teal font-semibold">4. Executor (executor@xub.com):</span> Works on AI-guided tasks, documents decisions, builds a verified portfolio, and receives milestone payouts.
                            </div>
                        </div>
                        <div className="flex justify-end gap-3">
                            <button onClick={() => setShowDemo(false)} className="btn-ghost">Close</button>
                            <Link to="/login" className="btn-primary text-sm">Launch Demo Sign In</Link>
                        </div>
                    </div>
                </div>
            )}

            {/* Role Pricing Details Modal */}
            {modalPricing && pricingModalRole && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="xub-pdf-card max-w-lg w-full p-6 sm:p-8 relative border-white/15">
                        <button onClick={() => setPricingModalRole(null)} className="absolute top-4 right-4 text-white/60 hover:text-white">
                            <X size={20} />
                        </button>
                        <span className="badge-teal">{modalPricing.label}</span>
                        <h3 className="text-2xl font-bold font-display mt-3 mb-1">{modalPricing.detailsHeadline}</h3>
                        <p className="text-3xl font-bold text-xub-teal mt-2 mb-1 inr-value">{modalPricing.detailsPrice}</p>
                        <p className="text-xs text-white/65 mb-6">{modalPricing.detailsSub}</p>
                        <ul className="space-y-2.5 text-sm text-white/85 mb-7">
                            {modalPricing.bullets.map((b) => (
                                <li key={b} className="flex items-start gap-2.5">
                                    <Check size={16} className="text-xub-teal mt-0.5 flex-shrink-0" />
                                    <span>{b}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="flex justify-end gap-3">
                            <button onClick={() => setPricingModalRole(null)} className="btn-ghost">Close</button>
                            <Link to={`/register?role=${pricingModalRole}`} className="btn-primary text-sm">
                                Get Started as {modalPricing.label}
                            </Link>
                        </div>
                    </div>
                </div>
            )}

            {/* Footer / Blog Info Modal */}
            {infoModal && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="xub-pdf-card max-w-lg w-full p-6 relative border-white/15">
                        <button onClick={() => setInfoModal(null)} className="absolute top-4 right-4 text-white/60 hover:text-white">
                            <X size={20} />
                        </button>
                        <h3 className="text-xl font-bold font-display mb-3">XUB — {infoModal}</h3>
                        <p className="text-sm text-white/75 leading-relaxed mb-5">
                            {infoModal === 'About' && 'XUB — Executive Operations Unbound brings investors, ideators, executors, and domain experts together with 70/30 escrow protection and six specialized AI engines.'}
                            {infoModal === 'Privacy' && 'Pitches are shared under NDA and protected with identity checks. Authenticated users can export or delete their account data anytime under Profile & Settings.'}
                            {infoModal === 'Terms' && 'Funds are held by a licensed payment partner under XUB’s 70/30 escrow governance model. Nothing is released without verified milestone completion and investor approval.'}
                            {infoModal === 'Contact' && 'Reach the XUB team at support@xub.in for investor onboarding, expert verification credentials, or enterprise partnerships.'}
                            {infoModal === 'Blog' && 'Insights on milestone-protected investing, AI pre-scoring, and verified execution squads are coming soon.'}
                        </p>
                        <div className="flex justify-end">
                            <button onClick={() => setInfoModal(null)} className="btn-primary text-sm">Done</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
