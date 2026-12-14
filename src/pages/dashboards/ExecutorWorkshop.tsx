import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    Wrench, CheckCircle2, Circle, Clock, IndianRupee, Star,
    TrendingUp, Bot, Award, Sparkles, X, Check
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import { InrAmount } from '../../utils/currency';
import type { EarningsResponse, TaskDto, TaskStep, TeamMemberDto } from '../../types';

export default function ExecutorWorkshop() {
    const { user } = useAuthStore();
    const navigate = useNavigate();
    const location = useLocation();
    const isTasksOnly = location.pathname.endsWith('/tasks');
    const isEarningsOnly = location.pathname.endsWith('/earnings');

    const [matchedProjects, setMatchedProjects] = useState<any[]>([]);
    const [invites, setInvites] = useState<TeamMemberDto[]>([]);
    const [tasks, setTasks] = useState<TaskDto[]>([]);
    const [earnings, setEarnings] = useState<EarningsResponse | null>(null);
    const [skillGaps, setSkillGaps] = useState<any[]>([]);
    const [certificates, setCertificates] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const [withdrawAmt, setWithdrawAmt] = useState('');
    const [showWithdraw, setShowWithdraw] = useState(false);
    const [activeCert, setActiveCert] = useState<any>(null);

    const loadAll = async () => {
        setLoading(true);
        try {
            const [mRes, iRes, tRes, eRes, gRes, cRes] = await Promise.all([
                api.get('/executor/projects/matched'),
                api.get('/executor/invites'),
                api.get('/executor/tasks/all'),
                api.get('/executor/earnings'),
                api.get('/executor/skill-gaps'),
                api.get('/executor/certificates'),
            ]);
            setMatchedProjects(mRes.data.data || []);
            setInvites(iRes.data.data || []);
            setTasks(tRes.data.data || []);
            setEarnings(eRes.data.data || null);
            setSkillGaps(gRes.data.data || []);
            setCertificates(cRes.data.data || []);
        } catch {
            toast.error('Failed to load executor workshop');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { loadAll(); }, []);

    const respondInvite = async (teamId: number, accept: boolean) => {
        try {
            await api.post(`/executor/invite/${teamId}/respond?accept=${accept}`);
            toast.success(accept ? 'Invitation accepted! AI task board generated.' : 'Invitation declined');
            loadAll();
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Action failed');
        }
    };

    const toggleStep = async (taskId: number, stepIndex: number, currentlyCompleted: boolean) => {
        try {
            const res = await api.post(`/executor/task/step/complete?taskId=${taskId}&stepIndex=${stepIndex}&completed=${!currentlyCompleted}`);
            const updated: TaskDto = res.data.data;
            setTasks((prev) => prev.map((t) => (t.id === taskId ? updated : t)));
            toast.success(!currentlyCompleted ? 'Step marked complete' : 'Step reopened');
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Failed to update step');
        }
    };

    const handleWithdraw = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/executor/withdraw', { amount: Number(withdrawAmt) });
            toast.success('Payout initiated to your registered bank/UPI!');
            setShowWithdraw(false);
            setWithdrawAmt('');
            loadAll();
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Withdrawal failed');
        }
    };

    const parseSteps = (raw: string): TaskStep[] => {
        try {
            const parsed = JSON.parse(raw || '[]');
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    };

    if (loading) {
        return <div className="glass-card p-8 text-center text-sm text-xub-text-muted">Loading Executor Workshop...</div>;
    }

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Screen 05 Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="section-title">Hello, {user?.name}</h1>
                    <p className="text-sm text-xub-text-muted mt-1">AI-guided project workspace, skill gap coaching & verified earnings</p>
                </div>
                <div className="px-4 py-2 rounded-[10px] bg-xub-surface border border-white/10 text-xs">
                    <span className="text-xub-text-muted mr-2">Available Balance:</span>
                    <span className="text-xub-teal font-bold"><InrAmount value={earnings?.availableBalance || 0} /></span>
                </div>
            </div>

            {/* Pending Invitations */}
            {invites.length > 0 && (
                <div className="glass-card p-5 border-xub-teal/40 space-y-3">
                    <h2 className="text-sm font-semibold text-xub-teal">Pending Project Invitations ({invites.length})</h2>
                    {invites.map((inv) => (
                        <div key={inv.id} className="p-3.5 rounded-[10px] bg-xub-surface border border-white/10 flex flex-wrap items-center justify-between gap-3">
                            <div className="text-xs">
                                <p className="font-semibold text-white">{inv.projectTitle} — {inv.roleTitle}</p>
                                <p className="text-xub-text-muted">Budget: <InrAmount value={inv.budget} /></p>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => respondInvite(inv.id, true)} className="btn-primary text-xs py-1.5 px-3.5 flex items-center gap-1">
                                    <Check size={14} /> Accept & Generate Tasks
                                </button>
                                <button onClick={() => respondInvite(inv.id, false)} className="btn-ghost text-xs text-xub-red">Decline</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Earnings Stats Grid */}
            {!isTasksOnly && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="stat-card">
                        <IndianRupee size={19} className="text-xub-teal mb-2" />
                        <p className="text-xl font-bold font-display"><InrAmount value={earnings?.totalEarnings || 0} /></p>
                        <p className="text-xs text-xub-text-muted">Total Net Earnings</p>
                    </div>
                    <div className="stat-card">
                        <TrendingUp size={19} className="text-xub-teal mb-2" />
                        <p className="text-xl font-bold font-display"><InrAmount value={earnings?.totalFees || 0} /></p>
                        <p className="text-xs text-xub-text-muted">Platform Fee (5% &gt; ₹{'\u2009'}17K)</p>
                    </div>
                    <div className="stat-card">
                        <CheckCircle2 size={19} className="text-xub-teal mb-2" />
                        <p className="text-xl font-bold font-display">{earnings?.completedProjects || 0}</p>
                        <p className="text-xs text-xub-text-muted">Projects Completed</p>
                    </div>
                    <div className="stat-card">
                        <Star size={19} className="text-xub-teal mb-2" />
                        <p className="text-xl font-bold font-display">{(earnings?.rating || 0).toFixed(1)} / 5</p>
                        <p className="text-xs text-xub-text-muted">Executor Rating</p>
                    </div>
                </div>
            )}

            {/* Your Projects (Best Match) — Screen 05 */}
            {!isTasksOnly && !isEarningsOnly && (
                <div className="grid lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-4">
                        <h2 className="text-lg font-semibold font-display">Your Projects (Active)</h2>
                        {matchedProjects.length === 0 ? (
                            <div className="glass-card p-6 text-xs text-xub-text-muted">No active assigned projects yet. Check Marketplace or accept an invite!</div>
                        ) : (
                            matchedProjects.map((proj) => (
                                <div key={proj.projectId} className="glass-card p-5 space-y-3">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <span className="badge-teal">{proj.sector}</span>
                                            <h3 className="text-lg font-semibold text-white mt-2">{proj.projectTitle}</h3>
                                            <p className="text-xs text-xub-text-muted">Role: {proj.roleTitle} · Budget: <InrAmount value={Number(proj.budget)} /></p>
                                        </div>
                                        <span className="text-xs font-semibold text-xub-teal">{proj.progress}%</span>
                                    </div>
                                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                                        <div className="h-full bg-xub-teal rounded-full" style={{ width: `${proj.progress}%` }} />
                                    </div>
                                    <p className="text-xs text-xub-text-muted">
                                        Next Milestone: <span className="text-white">{proj.nextMilestone}</span> (<InrAmount value={Number(proj.nextMilestoneAmount || 0)} />)
                                    </p>
                                    <div className="flex gap-2">
                                        <button onClick={() => navigate('/dashboard/executor/tasks')} className="btn-primary text-xs py-2 px-4">
                                            Continue Work
                                        </button>
                                        <button
                                            onClick={() => navigate(`/dashboard/ai-chat?projectId=${proj.projectId}&type=DEVELOPMENT`)}
                                            className="btn-outline text-xs py-2 px-4 flex items-center gap-1.5"
                                        >
                                            <Bot size={14} /> AI Dev Guide
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* AI Skill Gap Analyser (Level Up Widget) */}
                    <div className="glass-card p-5 space-y-3">
                        <h2 className="text-base font-semibold font-display flex items-center gap-2">
                            <Sparkles size={16} className="text-xub-teal" /> Level Up — AI Skill Gaps
                        </h2>
                        {skillGaps.map((g, i) => (
                            <div key={i} className="p-3.5 rounded-[10px] bg-xub-surface border border-white/10 text-xs space-y-1">
                                <div className="flex items-center justify-between">
                                    <span className="font-semibold text-white">{g.skill}</span>
                                    <span className="text-xub-teal text-[10px] font-semibold">{g.priority}</span>
                                </div>
                                <p className="text-xub-text-muted">{g.reason}</p>
                                <p className="text-[11px] text-xub-teal">Resources: {(g.resources || []).join(' · ')}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* AI-Assisted Work Module (Interactive Step Checkboxes + Ask AI) */}
            {!isEarningsOnly && (
                <div>
                    <h2 className="text-xl font-semibold font-display mb-4">AI-Assisted Work Module</h2>
                    {tasks.length === 0 ? (
                        <div className="glass-card p-6 text-xs text-xub-text-muted">No tasks assigned yet.</div>
                    ) : (
                        <div className="space-y-4">
                            {tasks.map((task) => {
                                const steps = parseSteps(task.steps);
                                const completedCount = steps.filter((s) => s.completed).length;
                                const pct = steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0;
                                return (
                                    <div key={task.id} className="glass-card p-6">
                                        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                                            <div>
                                                <p className="text-xs text-xub-text-muted">{task.projectName}{task.milestoneTitle ? ` · ${task.milestoneTitle}` : ''}</p>
                                                <h3 className="text-lg font-semibold flex items-center gap-2 mt-0.5">
                                                    <Wrench size={17} className="text-xub-teal" /> {task.title}
                                                </h3>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="badge-teal">{task.status.replace('_', ' ')}</span>
                                                <button
                                                    onClick={() => navigate(`/dashboard/ai-chat?projectId=${task.projectId}&type=DEVELOPMENT&q=${encodeURIComponent(`Help me complete task: ${task.title}`)}`)}
                                                    className="btn-outline text-xs py-1.5 px-3 flex items-center gap-1"
                                                >
                                                    <Bot size={13} /> Ask AI
                                                </button>
                                            </div>
                                        </div>

                                        <div className="mb-4">
                                            <div className="flex justify-between text-xs text-xub-text-muted mb-1">
                                                <span>{completedCount}/{steps.length} steps completed</span>
                                                <span>{pct}%</span>
                                            </div>
                                            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                                                <div className="h-full bg-xub-teal rounded-full transition-all" style={{ width: `${pct}%` }} />
                                            </div>
                                        </div>

                                        <div className="space-y-2 mb-4">
                                            {steps.map((s, idx) => (
                                                <button
                                                    key={idx}
                                                    onClick={() => toggleStep(task.id, idx, s.completed)}
                                                    className={`w-full text-left flex items-center gap-3 p-2 rounded-[8px] hover:bg-white/5 text-sm transition-colors ${s.completed ? 'text-xub-text-muted line-through' : 'text-white'}`}
                                                >
                                                    {s.completed ? (
                                                        <CheckCircle2 size={16} className="text-xub-teal flex-shrink-0" />
                                                    ) : idx === completedCount ? (
                                                        <Clock size={16} className="text-xub-amber flex-shrink-0" />
                                                    ) : (
                                                        <Circle size={16} className="text-white/25 flex-shrink-0" />
                                                    )}
                                                    <span>{s.step}</span>
                                                </button>
                                            ))}
                                        </div>

                                        {task.aiGuidance && (
                                            <div className="p-3.5 rounded-[10px] bg-xub-teal-dim border border-xub-teal/30">
                                                <p className="text-xs font-semibold text-xub-teal mb-1">AI Guidance</p>
                                                <p className="text-xs text-white/90">{task.aiGuidance}</p>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            )}

            {/* Earnings Summary & XUB Completion Certificates (Screen 05) */}
            {!isTasksOnly && (
                <div className="grid lg:grid-cols-2 gap-6">
                    <div className="glass-card p-6 space-y-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-semibold font-display">Earnings Summary</h2>
                            <button
                                onClick={() => {
                                    setWithdrawAmt(String(earnings?.availableBalance || 0));
                                    setShowWithdraw(true);
                                }}
                                disabled={!earnings?.availableBalance}
                                className="btn-primary text-xs py-2 px-4"
                            >
                                Withdraw
                            </button>
                        </div>
                        <div className="space-y-2 text-xs">
                            {(earnings?.recentEarnings || []).map((e) => (
                                <div key={e.id} className="p-3 rounded-[10px] bg-xub-surface border border-white/10 flex items-center justify-between">
                                    <div>
                                        <p className="font-semibold text-white">{e.projectName || e.type}</p>
                                        <p className="text-xub-text-muted">Gross: <InrAmount value={e.amount} /> · Fee: <InrAmount value={e.feeDeducted} /></p>
                                    </div>
                                    <InrAmount value={e.netAmount} prefix="+" className="text-xub-teal font-bold" />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card p-6 space-y-4">
                        <h2 className="text-lg font-semibold font-display flex items-center gap-2">
                            <Award size={18} className="text-xub-teal" /> Portfolio & XUB Certificates
                        </h2>
                        {certificates.length === 0 ? (
                            <p className="text-xs text-xub-text-muted">Complete a project to unlock downloadable XUB certificates.</p>
                        ) : (
                            <div className="space-y-2.5">
                                {certificates.map((c) => (
                                    <div key={c.certificateId} className="p-3.5 rounded-[10px] bg-xub-surface border border-white/10 flex items-center justify-between text-xs">
                                        <div>
                                            <p className="font-semibold text-white">{c.projectTitle}</p>
                                            <p className="text-xub-text-muted">{c.roleTitle} · {c.certificateId}</p>
                                        </div>
                                        <button onClick={() => setActiveCert(c)} className="btn-outline text-xs py-1.5 px-3">
                                            View Certificate
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Withdraw Modal */}
            {showWithdraw && (
                <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
                    <form onSubmit={handleWithdraw} className="glass-card max-w-sm w-full p-6 relative space-y-4">
                        <button type="button" onClick={() => setShowWithdraw(false)} className="absolute top-4 right-4 text-xub-text-muted hover:text-white"><X size={18} /></button>
                        <h3 className="text-lg font-bold font-display">Withdraw Earnings</h3>
                        <p className="text-xs text-xub-text-muted">Available: <InrAmount value={earnings?.availableBalance || 0} /></p>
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

            {/* Certificate Preview Modal */}
            {activeCert && (
                <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="glass-card max-w-lg w-full p-8 text-center relative border-xub-teal/50">
                        <button onClick={() => setActiveCert(null)} className="absolute top-4 right-4 text-xub-text-muted hover:text-white"><X size={18} /></button>
                        <Award size={40} className="text-xub-teal mx-auto mb-3" />
                        <p className="text-xs uppercase tracking-widest text-xub-teal mb-1">XUB Verified Certificate</p>
                        <h3 className="text-2xl font-bold font-display mb-2">{activeCert.executorName}</h3>
                        <p className="text-sm text-xub-text-muted mb-4">
                            Successfully executed <strong className="text-white">{activeCert.roleTitle}</strong> deliverables for{' '}
                            <strong className="text-white">{activeCert.projectTitle}</strong> ({activeCert.sector}).
                        </p>
                        <p className="text-xs text-xub-text-muted mb-6">Certificate ID: {activeCert.certificateId}</p>
                        <button onClick={() => window.print()} className="btn-primary text-xs">Print / Save as PDF</button>
                    </div>
                </div>
            )}
        </div>
    );
}
