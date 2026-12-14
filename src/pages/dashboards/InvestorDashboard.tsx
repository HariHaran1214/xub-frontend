import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    TrendingUp, IndianRupee, Briefcase, Clock, ArrowUpRight,
    Check, X, Bot, Send, Eye, ShieldCheck, Crown, Lock
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import { formatInrText, InrAmount } from '../../utils/currency';
import type { InvestorDashboard as DashboardType, ProjectDto, FundRequestDto } from '../../types';

export default function InvestorDashboard() {
    const navigate = useNavigate();
    const { user, fetchMe } = useAuthStore();
    const [data, setData] = useState<DashboardType | null>(null);
    const [loading, setLoading] = useState(true);
    const [askAiInput, setAskAiInput] = useState('');

    // Modals
    const [detailProject, setDetailProject] = useState<ProjectDto | null>(null);
    const [investProject, setInvestProject] = useState<ProjectDto | null>(null);
    const [investAmount, setInvestAmount] = useState('');
    const [investing, setInvesting] = useState(false);

    const [showSubModal, setShowSubModal] = useState(false);
    const [reviewFundReq, setReviewFundReq] = useState<FundRequestDto | null>(null);
    const [rejectReason, setRejectReason] = useState('');

    const loadDashboard = async () => {
        setLoading(true);
        try {
            const res = await api.get('/investor/dashboard');
            setData(res.data.data);
        } catch {
            toast.error('Failed to load investor dashboard');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDashboard();
    }, []);

    const formatCurrency = (inr: number) => formatInrText(inr);

    const handleAskAi = (e: React.FormEvent) => {
        e.preventDefault();
        if (!askAiInput.trim()) return;
        navigate(`/dashboard/ai-chat?q=${encodeURIComponent(askAiInput.trim())}`);
    };

    const openProjectDetail = async (projectId: number) => {
        try {
            const res = await api.get(`/projects/${projectId}`);
            setDetailProject(res.data.data);
        } catch {
            toast.error('Unable to load project details');
        }
    };

    const startInvest = (project: ProjectDto) => {
        if (!data?.subscriptionPlan) {
            setShowSubModal(true);
            return;
        }
        setInvestProject(project);
        setInvestAmount(String(Math.max(100000, Math.round(project.fundRequired * 0.25))));
    };

    const submitInvestment = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!investProject) return;
        const amt = Number(investAmount);
        if (!amt || amt <= 0) {
            toast.error('Enter a valid investment amount');
            return;
        }
        setInvesting(true);
        try {
            await api.post('/investor/invest', {
                projectId: investProject.id,
                amount: amt,
            });
            toast.success(`Invested ${formatCurrency(amt)} (70% held in escrow)`);
            setInvestProject(null);
            loadDashboard();
        } catch (err: any) {
            const msg = err.response?.data?.message || 'Investment failed';
            if (msg.toLowerCase().includes('subscription')) {
                setInvestProject(null);
                setShowSubModal(true);
            } else {
                toast.error(msg);
            }
        } finally {
            setInvesting(false);
        }
    };

    const activateSubscription = async (plan: string) => {
        try {
            await api.post('/payment/subscription/create', { plan });
            toast.success(`${plan} subscription activated!`);
            setShowSubModal(false);
            await fetchMe();
            loadDashboard();
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Subscription failed');
        }
    };

    const approveFundRequest = async (id: number) => {
        try {
            await api.post(`/investor/milestone/approve?fundRequestId=${id}`);
            toast.success('Milestone approved & funds released from escrow!');
            setReviewFundReq(null);
            loadDashboard();
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Approval failed');
        }
    };

    const rejectFundRequest = async (id: number) => {
        try {
            const params = new URLSearchParams({ fundRequestId: String(id) });
            if (rejectReason.trim()) params.set('reason', rejectReason.trim());
            await api.post(`/investor/milestone/reject?${params.toString()}`);
            toast.success('Fund request rejected & ideator notified');
            setReviewFundReq(null);
            setRejectReason('');
            loadDashboard();
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Rejection failed');
        }
    };

    if (loading || !data) {
        return <div className="glass-card p-8 text-center text-sm text-xub-text-muted">Loading investor workspace...</div>;
    }

    const parsedInvestAmount = Number(investAmount) || 0;
    const escrowPreview = Math.round(parsedInvestAmount * 0.7);
    const releasePreview = parsedInvestAmount - escrowPreview;

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Screen 03 Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="section-title">Welcome back, {user?.name}</h1>
                    <p className="text-sm text-xub-text-muted mt-1">Monitor your escrow-protected portfolio and AI-vetted deal flow</p>
                </div>
                <button
                    onClick={() => setShowSubModal(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] bg-xub-teal-dim border border-xub-teal/40 text-xub-teal text-xs font-semibold hover:bg-xub-teal/20 transition-colors"
                >
                    <Crown size={15} />
                    {data.subscriptionPlan ? `Subscription: ${data.subscriptionPlan} PRO` : 'Upgrade Subscription'}
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="stat-card">
                    <div className="flex items-start justify-between mb-3">
                        <div className="p-2.5 rounded-[10px] bg-xub-teal-dim text-xub-teal"><TrendingUp size={20} /></div>
                        <span className="flex items-center gap-0.5 text-xs font-semibold text-xub-teal">
                            <ArrowUpRight size={14} /> {data.monthlyChangePercent}%
                        </span>
                    </div>
                    <p className="text-2xl font-bold font-display"><InrAmount value={data.portfolioValue} /></p>
                    <p className="text-xs text-xub-text-muted mt-1">Portfolio Value</p>
                </div>

                <div className="stat-card">
                    <div className="p-2.5 rounded-[10px] bg-xub-teal-dim text-xub-teal w-fit mb-3"><Lock size={20} /></div>
                    <p className="text-2xl font-bold font-display"><InrAmount value={data.capitalInEscrow || 0} /></p>
                    <p className="text-xs text-xub-text-muted mt-1">Capital Held in Escrow (70%)</p>
                </div>

                <div className="stat-card">
                    <div className="p-2.5 rounded-[10px] bg-xub-teal-dim text-xub-teal w-fit mb-3"><IndianRupee size={20} /></div>
                    <p className="text-2xl font-bold font-display"><InrAmount value={data.capitalReleased || 0} /></p>
                    <p className="text-xs text-xub-text-muted mt-1">Capital Released (30%+)</p>
                </div>

                <div className="stat-card">
                    <div className="p-2.5 rounded-[10px] bg-xub-teal-dim text-xub-teal w-fit mb-3"><Briefcase size={20} /></div>
                    <p className="text-2xl font-bold font-display">{data.activeInvestments} <span className="text-sm font-normal text-xub-text-muted">({data.pendingApprovals} pending)</span></p>
                    <p className="text-xs text-xub-text-muted mt-1">Active Investments</p>
                </div>
            </div>

            {/* Screen 03 Ask AI Bar */}
            <form onSubmit={handleAskAi} className="glass-card p-3.5 flex items-center gap-3">
                <Bot size={18} className="text-xub-teal ml-2 flex-shrink-0" />
                <input
                    value={askAiInput}
                    onChange={(e) => setAskAiInput(e.target.value)}
                    className="flex-1 bg-transparent text-sm text-white placeholder:text-xub-text-muted focus:outline-none"
                    placeholder="Ask AI about deal risk, sector trends, or portfolio allocation..."
                />
                <button type="submit" className="btn-primary py-2 px-4 text-xs flex items-center gap-1.5">
                    Ask AI <Send size={13} />
                </button>
            </form>

            {/* Pending Approvals (Milestone Approval Console) */}
            <div>
                <h2 className="text-xl font-semibold font-display mb-4 flex items-center gap-2">
                    <Clock size={18} className="text-xub-teal" /> Pending Approvals ({data.pendingFundRequests.length})
                </h2>
                {data.pendingFundRequests.length === 0 ? (
                    <div className="glass-card p-6 text-sm text-xub-text-muted">No pending milestone fund requests.</div>
                ) : (
                    <div className="space-y-3">
                        {data.pendingFundRequests.map((fr) => (
                            <div key={fr.id} className="glass-card p-5 flex flex-wrap items-center justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <p className="font-semibold text-white">{fr.projectName}</p>
                                        {fr.aiConfidenceScore != null && (
                                            <span className="badge-teal">AI Verifier: {fr.aiConfidenceScore}%</span>
                                        )}
                                    </div>
                                    <p className="text-xs text-xub-text-muted mt-1">
                                        Milestone: {fr.milestoneName || 'General Tranche'} · Requested by {fr.ideatorName}
                                    </p>
                                    <p className="text-sm text-xub-teal font-semibold mt-1">
                                        Requesting {formatCurrency(fr.amountRequested)}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => setReviewFundReq(fr)}
                                        className="btn-outline text-xs py-2 px-3.5 flex items-center gap-1.5"
                                    >
                                        <Eye size={14} /> Review
                                    </button>
                                    <button
                                        onClick={() => approveFundRequest(fr.id)}
                                        className="btn-primary text-xs py-2 px-3.5 flex items-center gap-1"
                                    >
                                        <Check size={14} /> Approve
                                    </button>
                                    <button
                                        onClick={() => setReviewFundReq(fr)}
                                        className="px-3.5 py-2 rounded-[10px] border border-xub-red/40 text-xub-red text-xs font-semibold hover:bg-xub-red/10 flex items-center gap-1"
                                    >
                                        <X size={14} /> Reject
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Recommended Projects (AI Vetted) — Screen 03 */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold font-display">Recommended Projects (AI Vetted)</h2>
                    <button onClick={() => navigate('/dashboard/marketplace')} className="text-xs text-xub-teal hover:underline">
                        Browse Full Marketplace →
                    </button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {data.recommendedProjects.map((project) => (
                        <motion.div key={project.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card-hover p-5 flex flex-col justify-between">
                            <div>
                                <div className="flex items-start justify-between gap-2 mb-3">
                                    <div>
                                        <span className="badge-teal">{project.sector}</span>
                                        <h3 className="font-semibold text-lg text-white mt-2">{project.title}</h3>
                                    </div>
                                    <div className="text-right flex-shrink-0">
                                        <p className="text-2xl font-bold text-xub-teal">{project.aiScore ?? '-'}</p>
                                        <p className="text-[10px] text-xub-text-muted">AI Score</p>
                                    </div>
                                </div>
                                <p className="text-xs text-xub-text-muted mb-4 line-clamp-2">{project.description}</p>
                                <div className="grid grid-cols-2 gap-2 text-xs mb-4">
                                    <div className="p-2.5 rounded-[8px] bg-xub-surface border border-white/10">
                                        <span className="text-xub-text-muted block mb-0.5">Fund Required</span>
                                        <span className="font-semibold text-white"><InrAmount value={project.fundRequired} /></span>
                                    </div>
                                    <div className="p-2.5 rounded-[8px] bg-xub-surface border border-white/10">
                                        <span className="text-xub-text-muted block">Risk / ROI</span>
                                        <span className="font-semibold text-xub-teal">{project.riskLevel} · {project.roiPotential}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-3 border-t border-white/10 space-y-2">
                                <div className="flex items-center justify-between text-xs text-xub-text-muted">
                                    <span>by {project.ideatorName}</span>
                                    <span>Team: {project.teamCount} executors</span>
                                </div>
                                <div className="flex gap-2 pt-1">
                                    <button onClick={() => openProjectDetail(project.id)} className="btn-ghost border border-white/10 text-xs py-2 px-3 flex-1">
                                        View Details
                                    </button>
                                    <button onClick={() => startInvest(project)} className="btn-primary text-xs py-2 px-3 flex-1">
                                        Invest Now
                                    </button>
                                </div>
                                <button
                                    onClick={() => navigate(`/dashboard/ai-chat?projectId=${project.id}&q=${encodeURIComponent(`Hybrid evaluate ${project.title} for risk, moat, and ROI`)}`)}
                                    className="w-full text-xs py-2 rounded-[8px] border border-xub-teal/30 text-xub-teal hover:bg-xub-teal-dim flex items-center justify-center gap-1.5 transition-colors"
                                >
                                    <Bot size={13} /> Hybrid Evaluate (Screen 2b)
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Project Detail Modal */}
            {detailProject && (
                <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="glass-card max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 relative">
                        <button onClick={() => setDetailProject(null)} className="absolute top-4 right-4 text-xub-text-muted hover:text-white"><X size={20} /></button>
                        <span className="badge-teal">{detailProject.sector}</span>
                        <h3 className="text-2xl font-bold font-display mt-2 mb-1">{detailProject.title}</h3>
                        <p className="text-xs text-xub-text-muted mb-4">Ideator: {detailProject.ideatorName} · Status: {detailProject.status}</p>
                        <p className="text-sm text-white/90 mb-5">{detailProject.description}</p>
                        {detailProject.expertNotes && (
                            <div className="p-4 rounded-[10px] bg-xub-surface border border-white/10 mb-4 text-xs">
                                <p className="font-semibold text-xub-teal mb-1 flex items-center gap-1.5"><ShieldCheck size={14} /> Expert Validation Report ({detailProject.expertScore}/100)</p>
                                <p className="text-xub-text-muted whitespace-pre-line">{detailProject.expertNotes}</p>
                            </div>
                        )}
                        {detailProject.aiSummary && (
                            <div className="p-4 rounded-[10px] bg-xub-teal-dim border border-xub-teal/30 mb-4 text-xs">
                                <p className="font-semibold text-xub-teal mb-1">AI Risk Analysis ({detailProject.riskLevel} Risk)</p>
                                <p className="text-white/90">{detailProject.aiSummary}</p>
                            </div>
                        )}
                        <div className="flex justify-end gap-3 mt-5">
                            <button onClick={() => setDetailProject(null)} className="btn-ghost text-xs">Close</button>
                            <button onClick={() => { const p = detailProject; setDetailProject(null); startInvest(p); }} className="btn-primary text-xs">
                                Fund This Project
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Invest Modal (70/30 Escrow Calculator) */}
            {investProject && (
                <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
                    <form onSubmit={submitInvestment} className="glass-card max-w-md w-full p-6 relative space-y-4">
                        <button type="button" onClick={() => setInvestProject(null)} className="absolute top-4 right-4 text-xub-text-muted hover:text-white"><X size={20} /></button>
                        <h3 className="text-xl font-bold font-display">Commit Investment</h3>
                        <p className="text-xs text-xub-text-muted">{investProject.title} · Goal {formatCurrency(investProject.fundRequired)}</p>
                        <div>
                            <label className="block text-xs text-xub-text-muted mb-1">Investment Amount (₹)</label>
                            <input
                                type="number"
                                min={1000}
                                value={investAmount}
                                onChange={(e) => setInvestAmount(e.target.value)}
                                className="input-field"
                                required
                            />
                        </div>
                        <div className="p-3.5 rounded-[10px] bg-xub-surface border border-white/10 text-xs space-y-1.5">
                            <div className="flex justify-between"><span className="text-xub-text-muted">Held in Escrow (70%):</span><span className="font-semibold text-xub-teal">{formatCurrency(escrowPreview)}</span></div>
                            <div className="flex justify-between"><span className="text-xub-text-muted">Immediate Build Release (30%):</span><span className="font-semibold text-white">{formatCurrency(releasePreview)}</span></div>
                        </div>
                        <div className="flex justify-end gap-2">
                            <button type="button" onClick={() => setInvestProject(null)} className="btn-ghost text-xs">Cancel</button>
                            <button type="submit" disabled={investing} className="btn-primary text-xs">
                                {investing ? 'Processing...' : 'Confirm Escrow Deposit'}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Milestone Evidence Review & Rejection Modal */}
            {reviewFundReq && (
                <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="glass-card max-w-lg w-full p-6 relative space-y-4">
                        <button onClick={() => setReviewFundReq(null)} className="absolute top-4 right-4 text-xub-text-muted hover:text-white"><X size={20} /></button>
                        <h3 className="text-xl font-bold font-display">Review Fund Release Request</h3>
                        <div className="text-xs space-y-1">
                            <p className="text-white font-semibold">{reviewFundReq.projectName} — {reviewFundReq.milestoneName || 'Milestone'}</p>
                            <p className="text-xub-teal font-semibold">Amount: {formatCurrency(reviewFundReq.amountRequested)}</p>
                            {reviewFundReq.aiConfidenceScore != null && (
                                <p className="text-xub-text-muted">AI Completion Verifier Score: <span className="text-xub-teal font-bold">{reviewFundReq.aiConfidenceScore}%</span></p>
                            )}
                        </div>
                        {reviewFundReq.completionNotes && (
                            <div className="p-3 rounded-[10px] bg-xub-surface border border-white/10 text-xs text-white/90">
                                <p className="text-xub-text-muted mb-1">Completion Notes:</p>
                                {reviewFundReq.completionNotes}
                            </div>
                        )}
                        {reviewFundReq.demoUrl && (
                            <p className="text-xs text-xub-teal">Demo URL: {reviewFundReq.demoUrl}</p>
                        )}
                        {reviewFundReq.aiVerificationNotes && (
                            <p className="text-xs text-xub-text-muted bg-xub-teal-dim p-3 rounded-[10px]">
                                AI Notes: {reviewFundReq.aiVerificationNotes}
                            </p>
                        )}
                        <div>
                            <label className="block text-xs text-xub-text-muted mb-1">Rejection Reason (if rejecting)</label>
                            <input
                                value={rejectReason}
                                onChange={(e) => setRejectReason(e.target.value)}
                                className="input-field text-xs"
                                placeholder="Optional reason for ideator..."
                            />
                        </div>
                        <div className="flex justify-end gap-2">
                            <button
                                onClick={() => rejectFundRequest(reviewFundReq.id)}
                                className="px-4 py-2 rounded-[10px] border border-xub-red/40 text-xub-red text-xs font-semibold hover:bg-xub-red/10"
                            >
                                Reject
                            </button>
                            <button onClick={() => approveFundRequest(reviewFundReq.id)} className="btn-primary text-xs">
                                Approve & Release Funds
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Subscription Gate Modal */}
            {showSubModal && (
                <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="glass-card max-w-2xl w-full p-6 relative">
                        <button onClick={() => setShowSubModal(false)} className="absolute top-4 right-4 text-xub-text-muted hover:text-white"><X size={20} /></button>
                        <h3 className="text-xl font-bold font-display mb-1">Investor Subscription Plans</h3>
                        <p className="text-xs text-xub-text-muted mb-5">Activate a plan to commit capital into verified 70/30 escrow deals.</p>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                            {[
                                { plan: 'MONTHLY', price: 999, label: 'Monthly' },
                                { plan: 'QUARTERLY', price: 2499, label: 'Quarterly' },
                                { plan: 'HALF_YEARLY', price: 4499, label: 'Half-Yearly' },
                                { plan: 'YEARLY', price: 7999, label: 'Yearly' },
                            ].map((p) => (
                                <div key={p.plan} className="p-4 rounded-[12px] bg-xub-surface border border-white/10 flex flex-col justify-between">
                                    <div>
                                        <p className="text-xs font-semibold text-xub-teal">{p.label}</p>
                                        <p className="text-xl font-bold mt-1 mb-3"><InrAmount value={p.price} /></p>
                                    </div>
                                    <button onClick={() => activateSubscription(p.plan)} className="btn-primary text-xs py-2 w-full">
                                        Select
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
