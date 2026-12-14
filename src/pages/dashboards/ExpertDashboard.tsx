import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, Brain, Check, X, Star, FileText, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

interface ReviewProject {
    projectId: number; projectTitle: string; sector: string; description: string;
    fundRequired: number; aiScore: number; aiSummary: string; ideatorName: string;
}

const mockPending: ReviewProject[] = [
    {
        projectId: 1, projectTitle: 'UrbanFarm Vertical Agriculture', sector: 'AgriTech',
        description: 'Automated vertical farming solution for urban areas using IoT sensors and AI for optimal plant growth.',
        fundRequired: 350000000, aiScore: 78, aiSummary: 'Strong innovation with moderate market risk.', ideatorName: 'Ananya Gupta'
    },
    {
        projectId: 2, projectTitle: 'EduVerse AR Learning', sector: 'EdTech',
        description: 'Augmented reality platform making complex STEM subjects interactive for K-12 students.',
        fundRequired: 200000000, aiScore: 85, aiSummary: 'High engagement potential, growing AR market.', ideatorName: 'Vikram Singh'
    },
];

export default function ExpertDashboard() {
    const [pending] = useState(mockPending);
    const [activeReview, setActiveReview] = useState<ReviewProject | null>(null);
    const [score, setScore] = useState(75);
    const [notes, setNotes] = useState('');

    const submitReview = (approved: boolean) => {
        toast.success(approved ? 'Project approved!' : 'Project rejected');
        setActiveReview(null);
        setScore(75);
        setNotes('');
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h1 className="section-title">Expert Dashboard</h1>
                <p className="text-xub-text-muted mt-1">Review AI-scored projects and validate innovation</p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
                <Link to="/dashboard/expert/performance" className="stat-card hover:border-xub-teal/40 transition-colors">
                    <Shield size={20} className="text-xub-teal mb-2" />
                    <p className="text-xl font-bold">24</p>
                    <p className="text-xs text-xub-text-muted">Total Reviews & Performance →</p>
                </Link>
                <Link to="/dashboard/expert/performance" className="stat-card hover:border-xub-teal/40 transition-colors">
                    <Star size={20} className="text-xub-amber mb-2" />
                    <p className="text-xl font-bold">4.9</p>
                    <p className="text-xs text-xub-text-muted">Rating & Consensus →</p>
                </Link>
                <div className="stat-card">
                    <Clock size={20} className="text-xub-purple mb-2" />
                    <p className="text-xl font-bold">{pending.length}</p>
                    <p className="text-xs text-xub-text-muted">Pending Audits</p>
                </div>
            </div>

            {activeReview ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-6">
                    <div className="flex items-start justify-between mb-6">
                        <div>
                            <h2 className="text-xl font-semibold">{activeReview.projectTitle}</h2>
                            <span className="badge-teal">{activeReview.sector}</span>
                        </div>
                        <button onClick={() => setActiveReview(null)} className="btn-ghost text-sm">← Back</button>
                    </div>
                    <p className="text-sm text-xub-text-muted mb-4">{activeReview.description}</p>
                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                        <div className="p-4 rounded-xl bg-xub-bg/50"><p className="text-xs text-xub-text-muted mb-1">Fund Required</p><p className="font-bold text-xub-teal">₹{(activeReview.fundRequired / 100).toLocaleString('en-IN')}</p></div>
                        <div className="p-4 rounded-xl bg-xub-bg/50"><p className="text-xs text-xub-text-muted mb-1">AI Score</p><p className="font-bold text-xub-amber">{activeReview.aiScore}/100</p></div>
                    </div>
                    <div className="p-4 rounded-xl bg-xub-teal-dim/30 border border-xub-teal/10 mb-6">
                        <p className="text-xs font-medium text-xub-teal mb-1"><Brain size={14} className="inline mr-1" />AI Analysis</p>
                        <p className="text-sm text-xub-text-muted">{activeReview.aiSummary}</p>
                    </div>
                    <div className="space-y-4 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-xub-text-muted mb-2">Your Score: {score}/100</label>
                            <input type="range" min="0" max="100" value={score} onChange={e => setScore(Number(e.target.value))} className="w-full accent-xub-teal" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-xub-text-muted mb-2">Review Notes</label>
                            <textarea value={notes} onChange={e => setNotes(e.target.value)} className="input-field min-h-[100px] resize-none" placeholder="Strengths, weaknesses, market fit..." />
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button onClick={() => submitReview(true)} className="btn-primary flex items-center gap-2"><Check size={16} /> Approve</button>
                        <button onClick={() => submitReview(false)} className="px-6 py-3 bg-xub-red/15 text-xub-red font-semibold rounded-xl hover:bg-xub-red/25 transition-colors flex items-center gap-2"><X size={16} /> Reject</button>
                    </div>
                </motion.div>
            ) : (
                <div>
                    <h2 className="text-xl font-semibold font-display mb-4">Pending Reviews</h2>
                    <div className="space-y-4">
                        {pending.map((p) => (
                            <div key={p.projectId} className="glass-card-hover p-5 cursor-pointer" onClick={() => setActiveReview(p)}>
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h3 className="font-semibold text-lg">{p.projectTitle}</h3>
                                        <span className="badge-teal">{p.sector}</span>
                                        <p className="text-sm text-xub-text-muted mt-2 line-clamp-2">{p.description}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-bold text-xub-amber">{p.aiScore}</p>
                                        <p className="text-xs text-xub-text-muted">AI Score</p>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between mt-4 pt-3 border-t border-xub-border/30 text-sm">
                                    <span className="text-xub-text-muted">by {p.ideatorName}</span>
                                    <span className="text-xub-teal font-medium flex items-center gap-1"><FileText size={14} /> Review →</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
