import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Shield, Brain, Check, X, Star, FileText, Clock, Award, IndianRupee } from 'lucide-react';
import { InrAmount } from '../../utils/currency';
import toast from 'react-hot-toast';
import api from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import type { EarningsResponse, PendingReviewDto, ProjectDto } from '../../types';

export default function ExpertDashboard() {
    const { user } = useAuthStore();
    const location = useLocation();
    const isEarningsView = location.pathname.endsWith('/earnings');

    const [pending, setPending] = useState<PendingReviewDto[]>([]);
    const [history, setHistory] = useState<ProjectDto[]>([]);
    const [earnings, setEarnings] = useState<EarningsResponse | null>(null);
    const [profileMeta, setProfileMeta] = useState<any>(null);
    const [marketBrief, setMarketBrief] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    // Structured review form
    const [activeReview, setActiveReview] = useState<PendingReviewDto | null>(null);
    const [marketFitScore, setMarketFitScore] = useState(8);
    const [techScore, setTechScore] = useState(8);
    const [teamScore, setTeamScore] = useState(7);
    const [financialScore, setFinancialScore] = useState(8);
    const [strengths, setStrengths] = useState('');
    const [weaknesses, setWeaknesses] = useState('');
    const [marketFit, setMarketFit] = useState('');
    const [recommendation, setRecommendation] = useState('');

    const [withdrawAmt, setWithdrawAmt] = useState('');
    const [showWithdraw, setShowWithdraw] = useState(false);

    const loadAll = async () => {
        setLoading(true);
        try {
            const [pRes, hRes, eRes, meRes] = await Promise.all([
                api.get('/expert/reviews/pending'),
                api.get('/expert/history'),
                api.get('/expert/earnings'),
                api.get('/auth/me'),
            ]);
            setPending(pRes.data.data || []);
            setHistory(hRes.data.data || []);
            setEarnings(eRes.data.data || null);
            setProfileMeta(meRes.data.data || null);
        } catch {
            toast.error('Failed to load expert dashboard');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { loadAll(); }, []);

    const openReview = async (p: PendingReviewDto) => {
        setActiveReview(p);
        setMarketBrief(null);
        try {
            const res = await api.get(`/expert/market-brief?sector=${encodeURIComponent(p.sector)}&context=${encodeURIComponent(p.projectTitle)}`);
            setMarketBrief(res.data.data);
        } catch {
            // ignore
        }
    };

    const overallScore = Math.round(((marketFitScore + techScore + teamScore + financialScore) / 40) * 100);

    const submitVerdict = async (verdict: 'APPROVE' | 'REQUEST_REVISION' | 'REJECT') => {
        if (!activeReview) return;
        try {
            await api.post('/expert/review/submit', {
                projectId: activeReview.projectId,
                overallScore,
                marketFitScore,
                technicalFeasibilityScore: techScore,
                teamReadinessScore: teamScore,
                financialRealismScore: financialScore,
                strengths,
                weaknesses,
                marketFit,
                recommendation,
                verdict,
                approved: verdict === 'APPROVE',
            });
            toast.success(`Review submitted (${verdict})! ₹5,000 review fee credited.`);
            setActiveReview(null);
            setStrengths(''); setWeaknesses(''); setMarketFit(''); setRecommendation('');
            loadAll();
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Review submission failed');
        }
    };

    const declineReview = async (projectId: number) => {
        try {
            await api.post(`/expert/review/decline?projectId=${projectId}&reason=Capacity`);
            toast.success('Assignment declined');
            loadAll();
        } catch {
            toast.error('Unable to decline review');
        }
    };

    const handleWithdraw = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/expert/withdraw', { amount: Number(withdrawAmt) });
            toast.success('Withdrawal processed!');
            setShowWithdraw(false);
            loadAll();
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Withdrawal failed');
        }
    };

    if (loading) {
        return <div className="glass-card p-8 text-center text-sm text-xub-text-muted">Loading Expert Dashboard...</div>;
    }

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Screen 06 Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="section-title">Welcome, {user?.name}</h1>
                    <p className="text-sm text-xub-text-muted mt-1">
                        {profileMeta?.specialization || 'Sector'} Specialist · Rating: {(earnings?.rating || 4.9).toFixed(1)} ({earnings?.completedProjects || 0} reviews)
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="px-4 py-2 rounded-[10px] bg-xub-surface border border-white/10 text-xs">
                        <span className="text-xub-text-muted mr-2">Balance:</span>
                        <span className="text-xub-teal font-bold"><InrAmount value={earnings?.availableBalance || 0} /></span>
                    </div>
                    <button
                        onClick={() => { setWithdrawAmt(String(earnings?.availableBalance || 0)); setShowWithdraw(true); }}
                        disabled={!earnings?.availableBalance}
                        className="btn-primary text-xs py-2 px-4"
                    >
                        Withdraw
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid sm:grid-cols-4 gap-4">
                <div className="stat-card"><Shield size={19} className="text-xub-teal mb-2" /><p className="text-xl font-bold">{earnings?.completedProjects || 0}</p><p className="text-xs text-xub-text-muted">Total Reviews</p></div>
                <div className="stat-card"><Star size={19} className="text-xub-teal mb-2" /><p className="text-xl font-bold">{(earnings?.rating || 4.9).toFixed(1)}</p><p className="text-xs text-xub-text-muted">Rating</p></div>
                <div className="stat-card"><Clock size={19} className="text-xub-teal mb-2" /><p className="text-xl font-bold">{pending.length}</p><p className="text-xs text-xub-text-muted">Pending Queue</p></div>
                <div className="stat-card"><IndianRupee size={19} className="text-xub-teal mb-2" /><p className="text-xl font-bold"><InrAmount value={earnings?.totalEarnings || 0} /></p><p className="text-xs text-xub-text-muted">Total Earned</p></div>
            </div>

            {!isEarningsView && (
                activeReview ? (
                    <div className="glass-card p-6 space-y-6">
                        <div className="flex items-start justify-between">
                            <div>
                                <span className="badge-teal">{activeReview.sector}</span>
                                <h2 className="text-2xl font-bold font-display mt-2">{activeReview.projectTitle}</h2>
                                <p className="text-xs text-xub-text-muted">by {activeReview.ideatorName} · SLA: {activeReview.slaHoursRemaining ?? 48}h left</p>
                            </div>
                            <button onClick={() => setActiveReview(null)} className="btn-ghost text-xs">← Back to Queue</button>
                        </div>

                        <p className="text-sm text-white/90">{activeReview.description}</p>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="p-4 rounded-[10px] bg-xub-teal-dim border border-xub-teal/30 text-xs">
                                <p className="font-semibold text-xub-teal mb-1.5 flex items-center gap-1.5">
                                    <Brain size={14} /> AI Pre-Analysis Report (Score: {activeReview.aiScore ?? '-'}/100)
                                </p>
                                <p className="text-white/90">{activeReview.aiSummary || 'Pending summary'}</p>
                            </div>
                            {marketBrief && (
                                <div className="p-4 rounded-[10px] bg-xub-surface border border-white/10 text-xs space-y-1">
                                    <p className="font-semibold text-white mb-1">Market Intelligence Brief</p>
                                    <p className="text-xub-teal">Estimated CAGR: {marketBrief.estimatedCagr}</p>
                                    <p className="text-xub-text-muted">Competitors: {(marketBrief.topCompetitors || []).join(', ')}</p>
                                </div>
                            )}
                        </div>

                        {/* Structured Rubric Sliders (Blueprint p. 8) */}
                        <div className="grid sm:grid-cols-2 gap-4">
                            {[
                                { label: 'Market Fit', val: marketFitScore, set: setMarketFitScore },
                                { label: 'Technical Feasibility', val: techScore, set: setTechScore },
                                { label: 'Team Readiness', val: teamScore, set: setTeamScore },
                                { label: 'Financial Plan Realism', val: financialScore, set: setFinancialScore },
                            ].map((s) => (
                                <div key={s.label} className="p-3.5 rounded-[10px] bg-xub-surface border border-white/10">
                                    <div className="flex justify-between text-xs mb-2">
                                        <span className="text-xub-text-muted">{s.label}</span>
                                        <span className="font-bold text-xub-teal">{s.val}/10</span>
                                    </div>
                                    <input type="range" min={1} max={10} value={s.val} onChange={(e) => s.set(Number(e.target.value))} className="w-full accent-xub-teal" />
                                </div>
                            ))}
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                            <textarea value={strengths} onChange={(e) => setStrengths(e.target.value)} className="input-field min-h-[80px] text-xs" placeholder="Key strengths..." />
                            <textarea value={weaknesses} onChange={(e) => setWeaknesses(e.target.value)} className="input-field min-h-[80px] text-xs" placeholder="Risks / weaknesses..." />
                            <textarea value={marketFit} onChange={(e) => setMarketFit(e.target.value)} className="input-field min-h-[80px] text-xs" placeholder="Market fit assessment..." />
                            <textarea value={recommendation} onChange={(e) => setRecommendation(e.target.value)} className="input-field min-h-[80px] text-xs" placeholder="Execution guidelines / recommendation..." />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                            <p className="text-sm font-semibold">Composite Score: <span className="text-xub-teal">{overallScore}/100</span></p>
                            <div className="flex flex-wrap gap-2">
                                <button onClick={() => submitVerdict('REJECT')} className="px-4 py-2 rounded-[10px] border border-xub-red/40 text-xub-red text-xs font-semibold hover:bg-xub-red/10 flex items-center gap-1">
                                    <X size={14} /> Reject
                                </button>
                                <button onClick={() => submitVerdict('REQUEST_REVISION')} className="btn-outline text-xs py-2 px-4">
                                    Request Revision
                                </button>
                                <button onClick={() => submitVerdict('APPROVE')} className="btn-primary text-xs py-2 px-5 flex items-center gap-1">
                                    <Check size={14} /> Approve Project
                                </button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div>
                        <h2 className="text-xl font-semibold font-display mb-4">Pending Review Assignments ({pending.length})</h2>
                        {pending.length === 0 ? (
                            <div className="glass-card p-6 text-xs text-xub-text-muted">All projects in the review queue have been evaluated.</div>
                        ) : (
                            <div className="space-y-4">
                                {pending.map((p) => (
                                    <div key={p.projectId} className="glass-card-hover p-5">
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <span className="badge-teal">{p.sector}</span>
                                                    <span className="text-xs text-xub-text-muted">SLA: {p.slaHoursRemaining ?? 48}h remaining</span>
                                                </div>
                                                <h3 className="font-semibold text-lg text-white mt-2">{p.projectTitle}</h3>
                                                <p className="text-xs text-xub-text-muted mt-1">{p.description}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-2xl font-bold text-xub-teal">{p.aiScore ?? '-'}</p>
                                                <p className="text-[10px] text-xub-text-muted">AI Score</p>
                                            </div>
                                        </div>
                                        {p.aiSummary && (
                                            <p className="text-xs text-white/80 mt-3 p-3 rounded-[8px] bg-xub-surface border border-white/10">
                                                AI Summary: {p.aiSummary}
                                            </p>
                                        )}
                                        <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/10">
                                            <span className="text-xs text-xub-text-muted">by {p.ideatorName} · Ask <InrAmount value={p.fundRequired} /></span>
                                            <div className="flex gap-2">
                                                <button onClick={() => declineReview(p.projectId)} className="btn-ghost text-xs">Decline</button>
                                                <button onClick={() => openReview(p)} className="btn-primary text-xs py-2 px-4 flex items-center gap-1.5">
                                                    <FileText size={13} /> Start Review
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )
            )}

            {/* Performance, History & Top Expert Badges (Screen 06) */}
            <div className="grid lg:grid-cols-2 gap-6">
                <div className="glass-card p-6">
                    <h2 className="text-lg font-semibold font-display mb-4">My Review History</h2>
                    {history.length === 0 ? (
                        <p className="text-xs text-xub-text-muted">No completed reviews yet.</p>
                    ) : (
                        <div className="space-y-2.5 text-xs">
                            {history.map((h) => (
                                <div key={h.id} className="p-3 rounded-[10px] bg-xub-surface border border-white/10 flex items-center justify-between">
                                    <div>
                                        <p className="font-semibold text-white">{h.title}</p>
                                        <p className="text-xub-text-muted">{h.sector} · Score: {h.expertScore ?? '-'}/100</p>
                                    </div>
                                    <span className="badge-teal">{h.status}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="glass-card p-6">
                    <h2 className="text-lg font-semibold font-display mb-4 flex items-center gap-2">
                        <Award size={18} className="text-xub-teal" /> Top Expert Badges
                    </h2>
                    <div className="flex flex-wrap gap-2.5 mb-5">
                        {(earnings?.badges || ['XUB Verified Expert']).map((b) => (
                            <span key={b} className="px-3.5 py-2 rounded-[10px] bg-xub-teal-dim border border-xub-teal/40 text-xs font-semibold text-xub-teal">
                                ★ {b}
                            </span>
                        ))}
                    </div>
                    <h3 className="text-sm font-semibold mb-2">Recent Review Fees</h3>
                    <div className="space-y-2 text-xs">
                        {(earnings?.recentEarnings || []).map((e) => (
                            <div key={e.id} className="p-3 rounded-[10px] bg-xub-surface border border-white/10 flex justify-between">
                                <span>{e.projectName || e.type}</span>
                                <span className="text-xub-teal font-semibold"><InrAmount prefix="+" value={e.netAmount} /></span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {showWithdraw && (
                <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
                    <form onSubmit={handleWithdraw} className="glass-card max-w-sm w-full p-6 relative space-y-4">
                        <button type="button" onClick={() => setShowWithdraw(false)} className="absolute top-4 right-4 text-xub-text-muted hover:text-white"><X size={18} /></button>
                        <h3 className="text-lg font-bold font-display">Withdraw Expert Earnings</h3>
                        <input
                            type="number"
                            min={100}
                            max={earnings?.availableBalance || 0}
                            value={withdrawAmt}
                            onChange={(e) => setWithdrawAmt(e.target.value)}
                            className="input-field"
                            required
                        />
                        <button type="submit" className="btn-primary w-full text-xs">Initiate Payout</button>
                    </form>
                </div>
            )}
        </div>
    );
}
