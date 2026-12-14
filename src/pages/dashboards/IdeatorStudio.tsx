import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Rocket, Send, Users, IndianRupee, Bot, Plus,
    CheckCircle2, Sparkles, Upload, X, Landmark
} from 'lucide-react';
import { formatInrText, InrAmount } from '../../utils/currency';
import toast from 'react-hot-toast';
import api from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import type { ExecutorMatchDto, FundRequestDto, ProjectDto, TeamMemberDto } from '../../types';

const statusStages = ['UNDER_REVIEW', 'APPROVED', 'FUNDED', 'IN_PROGRESS', 'COMPLETED'];

export default function IdeatorStudio() {
    const { user } = useAuthStore();
    const navigate = useNavigate();
    const location = useLocation();
    const isTeamView = location.pathname.endsWith('/team');
    const isFundingView = location.pathname.endsWith('/funding');

    const [projects, setProjects] = useState<ProjectDto[]>([]);
    const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
    const [suggestions, setSuggestions] = useState<ExecutorMatchDto[]>([]);
    const [teamMembers, setTeamMembers] = useState<TeamMemberDto[]>([]);
    const [fundRequests, setFundRequests] = useState<FundRequestDto[]>([]);
    const [loading, setLoading] = useState(true);

    // Wizard state
    const [showSubmit, setShowSubmit] = useState(false);
    const [title, setTitle] = useState('');
    const [sector, setSector] = useState('');
    const [description, setDescription] = useState('');
    const [targetMarket, setTargetMarket] = useState('');
    const [timelineMonths, setTimelineMonths] = useState('6');
    const [skillsInput, setSkillsInput] = useState('React, Spring Boot, PostgreSQL');
    const [fundRequired, setFundRequired] = useState('500000');
    const [uploadedDocs, setUploadedDocs] = useState<string[]>([]);
    const [pitchScore, setPitchScore] = useState<{ clarityScore: number; suggestions: string[] } | null>(null);

    // Fund request modal
    const [showFundModal, setShowFundModal] = useState(false);
    const [milestoneId, setMilestoneId] = useState<string>('');
    const [requestAmount, setRequestAmount] = useState('');
    const [completionNotes, setCompletionNotes] = useState('');
    const [demoUrl, setDemoUrl] = useState('');
    const [evidenceUrls, setEvidenceUrls] = useState<string[]>([]);

    const loadAll = async () => {
        setLoading(true);
        try {
            const [projRes, fundRes] = await Promise.all([
                api.get('/ideator/project/active'),
                api.get('/ideator/fund/requests'),
            ]);
            const list: ProjectDto[] = projRes.data.data || [];
            setProjects(list);
            setFundRequests(fundRes.data.data || []);
            if (list.length > 0 && !selectedProjectId) {
                setSelectedProjectId(list[0].id);
            }
        } catch {
            toast.error('Failed to load Ideator Studio');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadAll();
    }, []);

    useEffect(() => {
        if (!selectedProjectId) return;
        Promise.all([
            api.get(`/ideator/team/suggestions?projectId=${selectedProjectId}`),
            api.get(`/ideator/team/members?projectId=${selectedProjectId}`),
        ])
            .then(([sRes, mRes]) => {
                setSuggestions(sRes.data.data || []);
                setTeamMembers(mRes.data.data || []);
            })
            .catch(() => {});
    }, [selectedProjectId]);

    // Debounced live Pitch Clarity Pre-Scorer (Blueprint p. 6)
    useEffect(() => {
        if (!showSubmit || (!title.trim() && !description.trim())) return;
        const timer = setTimeout(() => {
            api.post('/ideator/project/prescore', { title, sector, description })
                .then((res) => setPitchScore(res.data.data))
                .catch(() => {});
        }, 500);
        return () => clearTimeout(timer);
    }, [title, sector, description, showSubmit]);

    const handleDocUpload = async (file: File, target: 'project' | 'evidence') => {
        try {
            const form = new FormData();
            form.append('file', file);
            form.append('category', target === 'project' ? 'project-docs' : 'milestone-evidence');
            if (selectedProjectId) form.append('projectId', String(selectedProjectId));
            const res = await api.post('/files/upload', form, { headers: { 'Content-Type': 'multipart/form-data' } });
            const url = res.data.data.url;
            if (target === 'project') {
                setUploadedDocs((prev) => [...prev, url]);
            } else {
                setEvidenceUrls((prev) => [...prev, url]);
            }
            toast.success(`Uploaded ${res.data.data.originalFilename}`);
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Upload failed');
        }
    };

    const handleSubmitProject = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await api.post('/ideator/project/submit', {
                title,
                sector,
                description,
                fundRequired: Number(fundRequired),
                targetMarket,
                timelineMonths: Number(timelineMonths) || 6,
                requiredSkills: skillsInput.split(',').map((s) => s.trim()).filter(Boolean),
                documentUrls: uploadedDocs,
            });
            toast.success('Project submitted for AI & Expert validation!');
            setShowSubmit(false);
            setTitle(''); setSector(''); setDescription(''); setTargetMarket(''); setUploadedDocs([]);
            await loadAll();
            if (res.data.data?.id) setSelectedProjectId(res.data.data.id);
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Project submission failed');
        }
    };

    const inviteExecutor = async (executorId: number) => {
        if (!selectedProjectId) return;
        try {
            await api.post(`/ideator/team/invite?projectId=${selectedProjectId}&executorId=${executorId}&roleTitle=Full+Stack+Developer&budget=25000`);
            toast.success('Invitation sent to executor!');
            const mRes = await api.get(`/ideator/team/members?projectId=${selectedProjectId}`);
            setTeamMembers(mRes.data.data || []);
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Failed to invite executor');
        }
    };

    const submitFundRequest = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedProjectId) return;
        try {
            const res = await api.post('/ideator/fund/request/v2', {
                projectId: selectedProjectId,
                milestoneId: milestoneId ? Number(milestoneId) : null,
                amount: Number(requestAmount),
                completionNotes,
                demoUrl: demoUrl || null,
                evidenceUrls,
            });
            const score = res.data.data?.aiConfidenceScore;
            toast.success(`Fund request submitted! AI Completion Verifier Score: ${score ?? 75}%`);
            setShowFundModal(false);
            setCompletionNotes(''); setDemoUrl(''); setEvidenceUrls([]);
            loadAll();
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Fund request failed');
        }
    };

    const activeProject = projects.find((p) => p.id === selectedProjectId) || projects[0] || null;
    const stageIdx = activeProject ? Math.max(0, statusStages.indexOf(activeProject.status)) : 0;

    if (loading) {
        return <div className="glass-card p-8 text-center text-sm text-xub-text-muted">Loading Ideator Studio...</div>;
    }

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Screen 04 Header + Top Project Status Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="section-title">Welcome, {user?.name}</h1>
                    <p className="text-sm text-xub-text-muted mt-1">Manage your validated ideas, 70/30 escrow funding, and AI-matched team</p>
                </div>
                <div className="flex items-center gap-3">
                    {activeProject && (
                        <div className="px-4 py-2 rounded-[10px] bg-xub-surface border border-white/10 text-xs">
                            <span className="text-xub-text-muted mr-2">Project Status:</span>
                            <span className="text-xub-teal font-semibold">{activeProject.status.replace('_', ' ')}</span>
                        </div>
                    )}
                    <button onClick={() => setShowSubmit(!showSubmit)} className="btn-primary text-sm py-2.5 px-5 flex items-center gap-2">
                        <Plus size={16} /> New Project
                    </button>
                </div>
            </div>

            {/* Project Submission Wizard with Live Pitch Clarity Pre-Scorer */}
            {showSubmit && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold font-display">Submit New Idea</h2>
                        {pitchScore && (
                            <span className="badge-teal flex items-center gap-1.5">
                                <Sparkles size={13} /> Live Pitch Clarity Score: {pitchScore.clarityScore}/100
                            </span>
                        )}
                    </div>
                    <form onSubmit={handleSubmitProject} className="space-y-4">
                        <div className="grid md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-xs text-xub-text-muted mb-1">Project Title</label>
                                <input value={title} onChange={(e) => setTitle(e.target.value)} className="input-field" placeholder="e.g., SolarGrid Telemetry" required />
                            </div>
                            <div>
                                <label className="block text-xs text-xub-text-muted mb-1">Sector</label>
                                <select value={sector} onChange={(e) => setSector(e.target.value)} className="input-field" required>
                                    <option value="">Select sector</option>
                                    {['CleanTech', 'HealthTech', 'FinTech', 'Agritech', 'EdTech', 'IoT', 'AI/ML'].map((s) => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs text-xub-text-muted mb-1">Fund Required (₹)</label>
                                <input type="number" min={10000} value={fundRequired} onChange={(e) => setFundRequired(e.target.value)} className="input-field" required />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs text-xub-text-muted mb-1">Elevator Pitch & Solution Description</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="input-field min-h-[110px]"
                                placeholder="Describe problem, AI/tech architecture, and measurable outcomes..."
                                required
                            />
                            {pitchScore && pitchScore.suggestions?.length > 0 && (
                                <div className="mt-2 p-3 rounded-[10px] bg-xub-teal-dim border border-xub-teal/30 text-xs text-xub-teal">
                                    AI Tip: {pitchScore.suggestions[0]}
                                </div>
                            )}
                        </div>

                        <div className="grid md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-xs text-xub-text-muted mb-1">Target Market</label>
                                <input value={targetMarket} onChange={(e) => setTargetMarket(e.target.value)} className="input-field" placeholder="e.g., Indian EV Fleet Operators" />
                            </div>
                            <div>
                                <label className="block text-xs text-xub-text-muted mb-1">Timeline (Months)</label>
                                <input type="number" min={1} max={36} value={timelineMonths} onChange={(e) => setTimelineMonths(e.target.value)} className="input-field" />
                            </div>
                            <div>
                                <label className="block text-xs text-xub-text-muted mb-1">Required Skills (comma-separated)</label>
                                <input value={skillsInput} onChange={(e) => setSkillsInput(e.target.value)} className="input-field" />
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                            <label className="inline-flex items-center gap-2 text-xs text-xub-teal cursor-pointer hover:underline">
                                <Upload size={14} />
                                Attach Business Plan / Deck (PDF, DOCX, PNG)
                                <input type="file" className="hidden" onChange={(e) => e.target.files?.[0] && handleDocUpload(e.target.files[0], 'project')} />
                            </label>
                            {uploadedDocs.length > 0 && <span className="text-xs text-xub-text-muted">{uploadedDocs.length} doc(s) attached</span>}
                            <div className="flex gap-3">
                                <button type="button" onClick={() => setShowSubmit(false)} className="btn-ghost text-xs">Cancel</button>
                                <button type="submit" className="btn-primary text-xs flex items-center gap-1.5">
                                    <Send size={14} /> Submit for Expert & AI Validation
                                </button>
                            </div>
                        </div>
                    </form>
                </motion.div>
            )}

            {/* Active Project Selector + Detail Card (Screen 04) */}
            {!isTeamView && !isFundingView && (
                <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <h2 className="text-xl font-semibold font-display">My Projects</h2>
                        {projects.length > 1 && (
                            <select
                                value={selectedProjectId ?? ''}
                                onChange={(e) => setSelectedProjectId(Number(e.target.value))}
                                className="input-field w-auto text-xs py-2"
                            >
                                {projects.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
                            </select>
                        )}
                    </div>

                    {projects.length === 0 ? (
                        <div className="glass-card p-8 text-center text-sm text-xub-text-muted">
                            You haven't submitted a project yet. Click <strong>New Project</strong> above to start!
                        </div>
                    ) : activeProject && (
                        <div className="glass-card p-6 space-y-5">
                            <div className="flex flex-wrap items-start justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <Rocket size={18} className="text-xub-teal" />
                                        <h3 className="text-xl font-bold font-display">{activeProject.title}</h3>
                                        <span className="badge-teal">{activeProject.sector}</span>
                                    </div>
                                    <p className="text-xs text-xub-text-muted">
                                        {activeProject.expertScore ? `✓ Expert Approved (${activeProject.expertScore}/100)` : `AI Pre-Score: ${activeProject.aiScore ?? 'Pending'}/100`}
                                    </p>
                                </div>
                                <span className="badge-teal">{activeProject.status}</span>
                            </div>

                            {/* Validation Progress Timeline */}
                            <div className="grid grid-cols-5 gap-2">
                                {statusStages.map((st, idx) => (
                                    <div key={st} className={`p-2 rounded-[8px] text-center text-[10px] font-semibold border ${idx <= stageIdx ? 'bg-xub-teal-dim border-xub-teal/40 text-xub-teal' : 'border-white/10 text-xub-text-muted'}`}>
                                        {st.replace('_', ' ')}
                                    </div>
                                ))}
                            </div>

                            {/* Funding Progress Meter */}
                            <div>
                                <div className="flex justify-between text-xs mb-1.5">
                                    <span className="text-xub-text-muted">
                                        Funded: <strong className="text-white"><InrAmount value={activeProject.fundedAmount || 0} /></strong> / <InrAmount value={activeProject.fundRequired} />
                                    </span>
                                    <span className="text-xub-teal">
                                        Team: {activeProject.teamCount} executors onboarded
                                    </span>
                                </div>
                                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-xub-teal rounded-full"
                                        style={{ width: `${Math.min(100, Math.round(((activeProject.fundedAmount || 0) / activeProject.fundRequired) * 100))}%` }}
                                    />
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <button onClick={() => navigate('/dashboard/ideator/team')} className="btn-outline text-xs py-2 px-4 flex items-center gap-1.5">
                                    <Users size={14} /> Get Executors
                                </button>
                                <button onClick={() => setShowFundModal(true)} className="btn-primary text-xs py-2 px-4 flex items-center gap-1.5">
                                    <IndianRupee size={14} /> Request Fund
                                </button>
                                <button
                                    onClick={() => navigate(`/dashboard/ai-chat?projectId=${activeProject.id}&type=RESEARCH`)}
                                    className="btn-ghost border border-white/10 text-xs py-2 px-4 flex items-center gap-1.5"
                                >
                                    <Bot size={14} className="text-xub-teal" /> Research with AI
                                </button>
                            </div>

                            {activeProject.milestones && activeProject.milestones.length > 0 && (
                                <div className="pt-3 border-t border-white/10">
                                    <p className="text-xs font-semibold text-xub-text-muted mb-2.5">Milestones</p>
                                    <div className="grid sm:grid-cols-3 gap-3">
                                        {activeProject.milestones.map((m) => (
                                            <div key={m.id} className="p-3 rounded-[10px] bg-xub-surface border border-white/10 text-xs">
                                                <div className="flex items-center justify-between mb-1">
                                                    <span className="font-semibold text-white truncate">{m.title}</span>
                                                    <span className="text-[10px] text-xub-teal">{m.status}</span>
                                                </div>
                                                <p className="text-xub-text-muted"><InrAmount value={m.fundAmount} /></p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}

            {/* Team Assembly Panel (Screen 04) */}
            {!isFundingView && activeProject && (
                <div className="grid lg:grid-cols-2 gap-6">
                    <div className="glass-card p-6">
                        <h2 className="text-lg font-semibold font-display mb-4 flex items-center gap-2">
                            <Users size={18} className="text-xub-teal" /> AI Suggested Executors
                        </h2>
                        {suggestions.length === 0 ? (
                            <p className="text-xs text-xub-text-muted">No executor suggestions available yet.</p>
                        ) : (
                            <div className="space-y-3">
                                {suggestions.map((exec) => (
                                    <div key={exec.executorId} className="p-4 rounded-[10px] bg-xub-surface border border-white/10 flex items-center justify-between gap-3">
                                        <div>
                                            <p className="font-semibold text-sm text-white">
                                                {exec.name} <span className="text-xub-teal text-xs ml-1">(Match: {exec.matchScore}%)</span>
                                            </p>
                                            <p className="text-xs text-xub-text-muted mt-0.5">{exec.skills.join(' · ')}</p>
                                            <p className="text-[11px] text-xub-text-muted/80 mt-1">{exec.reasoning}</p>
                                        </div>
                                        <button onClick={() => inviteExecutor(exec.executorId)} className="btn-primary text-xs py-1.5 px-3.5 flex-shrink-0">
                                            Invite
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="glass-card p-6">
                        <h2 className="text-lg font-semibold font-display mb-4">Project Team Members</h2>
                        {teamMembers.length === 0 ? (
                            <p className="text-xs text-xub-text-muted">No executors invited to this project yet.</p>
                        ) : (
                            <div className="space-y-3">
                                {teamMembers.map((tm) => (
                                    <div key={tm.id} className="p-4 rounded-[10px] bg-xub-surface border border-white/10 flex items-center justify-between text-xs">
                                        <div>
                                            <p className="font-semibold text-white">{tm.executorName}</p>
                                            <p className="text-xub-text-muted">{tm.roleTitle} · <InrAmount value={tm.budget} /></p>
                                        </div>
                                        <span className="badge-teal">{tm.status}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Fund Release History */}
            {(isFundingView || fundRequests.length > 0) && (
                <div className="glass-card p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold font-display flex items-center gap-2">
                            <Landmark size={18} className="text-xub-teal" /> Milestone Fund Release Requests
                        </h2>
                        {activeProject && (
                            <button onClick={() => setShowFundModal(true)} className="btn-primary text-xs py-2 px-4">
                                + New Fund Request
                            </button>
                        )}
                    </div>
                    {fundRequests.length === 0 ? (
                        <p className="text-xs text-xub-text-muted">No fund requests submitted yet.</p>
                    ) : (
                        <div className="space-y-3">
                            {fundRequests.map((fr) => (
                                <div key={fr.id} className="p-4 rounded-[10px] bg-xub-surface border border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                                    <div>
                                        <p className="font-semibold text-white">{fr.projectName} — {fr.milestoneName || 'Milestone'}</p>
                                        <p className="text-xub-text-muted mt-0.5">
                                            Amount: <span className="text-xub-teal font-semibold"><InrAmount value={fr.amountRequested} /></span>
                                            {fr.aiConfidenceScore != null && ` · AI Confidence: ${fr.aiConfidenceScore}%`}
                                        </p>
                                        {fr.rejectionReason && <p className="text-xub-red mt-1">Feedback: {fr.rejectionReason}</p>}
                                    </div>
                                    <span className="badge-teal">{fr.status}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Fund Release Request Modal (with AI Milestone Completion Verifier) */}
            {showFundModal && activeProject && (
                <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
                    <form onSubmit={submitFundRequest} className="glass-card max-w-lg w-full p-6 relative space-y-4">
                        <button type="button" onClick={() => setShowFundModal(false)} className="absolute top-4 right-4 text-xub-text-muted hover:text-white"><X size={20} /></button>
                        <h3 className="text-xl font-bold font-display">Request Escrow Fund Release</h3>
                        <p className="text-xs text-xub-text-muted">AI Completion Verifier evaluates your evidence before notifying the investor.</p>

                        <div>
                            <label className="block text-xs text-xub-text-muted mb-1">Milestone</label>
                            <select value={milestoneId} onChange={(e) => setMilestoneId(e.target.value)} className="input-field text-sm">
                                <option value="">Select milestone</option>
                                {(activeProject.milestones || []).map((m) => (
                                    <option key={m.id} value={m.id}>{m.title} ({formatInrText(m.fundAmount)})</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs text-xub-text-muted mb-1">Amount Requested (₹)</label>
                            <input type="number" min={1000} value={requestAmount} onChange={(e) => setRequestAmount(e.target.value)} className="input-field" placeholder="100000" required />
                        </div>

                        <div>
                            <label className="block text-xs text-xub-text-muted mb-1">Completion Notes</label>
                            <textarea value={completionNotes} onChange={(e) => setCompletionNotes(e.target.value)} className="input-field min-h-[80px]" placeholder="Summarize deliverables completed..." required />
                        </div>

                        <div>
                            <label className="block text-xs text-xub-text-muted mb-1">Staging / Demo URL</label>
                            <input type="url" value={demoUrl} onChange={(e) => setDemoUrl(e.target.value)} className="input-field" placeholder="https://demo.yourproject.in" />
                        </div>

                        <div className="flex items-center justify-between">
                            <label className="inline-flex items-center gap-2 text-xs text-xub-teal cursor-pointer hover:underline">
                                <Upload size={14} /> Upload Evidence (PDF/PNG/MP4)
                                <input type="file" className="hidden" onChange={(e) => e.target.files?.[0] && handleDocUpload(e.target.files[0], 'evidence')} />
                            </label>
                            {evidenceUrls.length > 0 && <span className="text-xs text-xub-teal flex items-center gap-1"><CheckCircle2 size={13} /> {evidenceUrls.length} attached</span>}
                        </div>

                        <div className="flex justify-end gap-2 pt-2">
                            <button type="button" onClick={() => setShowFundModal(false)} className="btn-ghost text-xs">Cancel</button>
                            <button type="submit" className="btn-primary text-xs">Run AI Verifier & Submit</button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}
