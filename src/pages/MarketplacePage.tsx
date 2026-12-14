import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal, ExternalLink, Shield, Users, X, Bot } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../lib/api';
import type { ProjectDto } from '../types';
import { InrAmount } from '../utils/currency';

export default function MarketplacePage() {
    const navigate = useNavigate();
    const [projects, setProjects] = useState<ProjectDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [q, setQ] = useState('');
    const [sector, setSector] = useState('ALL');
    const [status, setStatus] = useState('ALL');
    const [riskLevel, setRiskLevel] = useState('ALL');
    const [sort, setSort] = useState('newest');
    const [selectedProject, setSelectedProject] = useState<ProjectDto | null>(null);

    const fetchProjects = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (q.trim()) params.set('q', q.trim());
            if (sector !== 'ALL') params.set('sector', sector);
            if (status !== 'ALL') params.set('status', status);
            if (riskLevel !== 'ALL') params.set('riskLevel', riskLevel);
            params.set('sort', sort);
            const res = await api.get(`/projects/search?${params.toString()}`);
            setProjects(res.data.data || []);
        } catch {
            toast.error('Failed to load marketplace projects');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(fetchProjects, 250);
        return () => clearTimeout(timer);
    }, [q, sector, status, riskLevel, sort]);

    const openDetail = async (id: number) => {
        try {
            const res = await api.get(`/projects/${id}`);
            setSelectedProject(res.data.data);
        } catch {
            toast.error('Unable to load project details');
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="section-title">Project Marketplace</h1>
                <p className="text-sm text-xub-text-muted mt-1">
                    Explore expert-validated and active funded projects across the XUB ecosystem
                </p>
            </div>

            {/* Search & Filter Bar (Blueprint p. 9) */}
            <div className="glass-card p-4 grid md:grid-cols-12 gap-3 items-center">
                <div className="md:col-span-4 relative">
                    <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xub-text-muted" />
                    <input
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                        className="input-field pl-10 py-2.5 text-sm"
                        placeholder="Search by keyword, sector, or problem..."
                    />
                </div>
                <div className="md:col-span-2">
                    <select value={sector} onChange={(e) => setSector(e.target.value)} className="input-field py-2.5 text-sm">
                        <option value="ALL">All Sectors</option>
                        <option value="CleanTech">CleanTech</option>
                        <option value="HealthTech">HealthTech</option>
                        <option value="Agritech">Agritech</option>
                        <option value="FinTech">FinTech</option>
                        <option value="EdTech">EdTech</option>
                        <option value="AI/ML">AI/ML</option>
                    </select>
                </div>
                <div className="md:col-span-2">
                    <select value={status} onChange={(e) => setStatus(e.target.value)} className="input-field py-2.5 text-sm">
                        <option value="ALL">All Stages</option>
                        <option value="APPROVED">Seeking Funding</option>
                        <option value="FUNDED">Funded</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="COMPLETED">Completed</option>
                    </select>
                </div>
                <div className="md:col-span-2">
                    <select value={riskLevel} onChange={(e) => setRiskLevel(e.target.value)} className="input-field py-2.5 text-sm">
                        <option value="ALL">All Risks</option>
                        <option value="Low">Low Risk</option>
                        <option value="Medium">Medium Risk</option>
                        <option value="High">High Risk</option>
                    </select>
                </div>
                <div className="md:col-span-2 flex items-center gap-2">
                    <SlidersHorizontal size={15} className="text-xub-teal flex-shrink-0" />
                    <select value={sort} onChange={(e) => setSort(e.target.value)} className="input-field py-2.5 text-sm">
                        <option value="newest">Newest</option>
                        <option value="highest_funded">Highest Funded</option>
                        <option value="lowest_risk">Lowest Risk</option>
                    </select>
                </div>
            </div>

            {loading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="glass-card p-6 h-56 animate-pulse" />
                    ))}
                </div>
            ) : projects.length === 0 ? (
                <div className="glass-card p-10 text-center text-sm text-xub-text-muted">
                    No matching vetted projects found. Try clearing filters.
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {projects.map((p) => {
                        const pct = p.fundRequired > 0 ? Math.min(100, Math.round(((p.fundedAmount || 0) / p.fundRequired) * 100)) : 0;
                        return (
                            <div key={p.id} className="glass-card-hover p-5 flex flex-col justify-between">
                                <div>
                                    <div className="flex items-start justify-between gap-2 mb-3">
                                        <div>
                                            <span className="badge-teal">{p.sector}</span>
                                            <h3 className="text-lg font-semibold text-white mt-2">{p.title}</h3>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xl font-bold text-xub-teal">{p.aiScore ?? '-'}</p>
                                            <p className="text-[10px] text-xub-text-muted">AI Score</p>
                                        </div>
                                    </div>
                                    <p className="text-xs text-xub-text-muted line-clamp-3 mb-4">{p.description}</p>
                                </div>

                                <div>
                                    <div className="flex justify-between text-xs text-xub-text-muted mb-1">
                                        <span>Funded: <InrAmount value={p.fundedAmount || 0} /></span>
                                        <span>Goal: <InrAmount value={p.fundRequired} /></span>
                                    </div>
                                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mb-4">
                                        <div className="h-full bg-xub-teal rounded-full" style={{ width: `${pct}%` }} />
                                    </div>

                                    <div className="flex items-center justify-between text-xs pt-3 border-t border-white/10">
                                        <div className="flex items-center gap-3 text-xub-text-muted">
                                            <span className="flex items-center gap-1"><Users size={13} /> {p.teamCount}</span>
                                            <span className="flex items-center gap-1"><Shield size={13} className="text-xub-teal" /> {p.riskLevel} Risk</span>
                                        </div>
                                        <button onClick={() => openDetail(p.id)} className="text-xub-teal font-semibold inline-flex items-center gap-1 hover:underline">
                                            Details <ExternalLink size={12} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Project Detail Modal */}
            {selectedProject && (
                <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="glass-card max-w-3xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 relative">
                        <button onClick={() => setSelectedProject(null)} className="absolute top-4 right-4 text-xub-text-muted hover:text-white">
                            <X size={20} />
                        </button>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="badge-teal">{selectedProject.sector}</span>
                            <span className="badge-blue">{selectedProject.status}</span>
                            <span className="badge-amber">{selectedProject.riskLevel} Risk</span>
                        </div>
                        <h2 className="text-2xl font-bold font-display mb-2">{selectedProject.title}</h2>
                        <p className="text-xs text-xub-text-muted mb-5">
                            Founded by {selectedProject.ideatorName} · Target Market: {selectedProject.targetMarket || 'India & Global'}
                        </p>

                        <p className="text-sm text-white/90 leading-relaxed mb-6">{selectedProject.description}</p>

                        <div className="grid sm:grid-cols-3 gap-3 mb-6">
                            <div className="p-3.5 rounded-[10px] bg-xub-surface border border-white/10">
                                <p className="text-xs text-xub-text-muted">Fund Required</p>
                                <p className="text-lg font-bold text-xub-teal"><InrAmount value={selectedProject.fundRequired} /></p>
                            </div>
                            <div className="p-3.5 rounded-[10px] bg-xub-surface border border-white/10">
                                <p className="text-xs text-xub-text-muted">AI / Expert Score</p>
                                <p className="text-lg font-bold text-white">{selectedProject.aiScore ?? '-'} / {selectedProject.expertScore ?? '-'}</p>
                            </div>
                            <div className="p-3.5 rounded-[10px] bg-xub-surface border border-white/10">
                                <p className="text-xs text-xub-text-muted">Escrow Structure</p>
                                <p className="text-lg font-bold text-white">70% Held / 30% Init</p>
                            </div>
                        </div>

                        {selectedProject.aiSummary && (
                            <div className="p-4 rounded-[10px] bg-xub-teal-dim border border-xub-teal/30 mb-4">
                                <p className="text-xs font-semibold text-xub-teal mb-1">AI Validation & Risk Report</p>
                                <p className="text-xs text-white/90 whitespace-pre-line">{selectedProject.aiSummary}</p>
                                {selectedProject.riskExplanation && (
                                    <p className="text-xs text-xub-text-muted whitespace-pre-line mt-2">{selectedProject.riskExplanation}</p>
                                )}
                            </div>
                        )}

                        {selectedProject.expertNotes && (
                            <div className="p-4 rounded-[10px] bg-xub-surface border border-white/10 mb-5">
                                <p className="text-xs font-semibold text-white mb-1">Expert Validation Notes</p>
                                <p className="text-xs text-xub-text-muted whitespace-pre-line">{selectedProject.expertNotes}</p>
                            </div>
                        )}

                        {selectedProject.milestones && selectedProject.milestones.length > 0 && (
                            <div className="mb-6">
                                <h3 className="text-sm font-semibold mb-2">Milestone Roadmap</h3>
                                <div className="space-y-2">
                                    {selectedProject.milestones.map((m) => (
                                        <div key={m.id} className="p-3 rounded-[10px] bg-xub-surface border border-white/10 flex items-center justify-between text-xs">
                                            <div>
                                                <p className="font-semibold text-white">{m.title}</p>
                                                <p className="text-xub-text-muted">{m.description}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-semibold text-xub-teal"><InrAmount value={m.fundAmount} /></p>
                                                <span className="text-[10px] text-xub-text-muted">{m.status}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => navigate(`/dashboard/ai-chat?projectId=${selectedProject.id}&q=${encodeURIComponent('Provide a deep hybrid evaluation for ' + selectedProject.title)}`)}
                                className="btn-outline text-xs py-2.5 px-4 flex items-center gap-1.5"
                            >
                                <Bot size={15} /> Hybrid Evaluate with AI
                            </button>
                            <button onClick={() => setSelectedProject(null)} className="btn-primary text-xs py-2.5 px-5">
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

