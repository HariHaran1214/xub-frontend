import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Rocket, Send, Users, DollarSign, Check, Bot, Plus, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

interface IdeaProject {
    id: number;
    title: string;
    sector: string;
    status: string;
    aiScore: number | null;
    fundRequired: number;
    teamSize: number;
}

const mockProjects: IdeaProject[] = [
    { id: 1, title: 'GreenEV Fleet Management', sector: 'CleanTech', status: 'FUNDED', aiScore: 87, fundRequired: 500000000, teamSize: 3 },
    { id: 2, title: 'Smart Parking System', sector: 'IoT', status: 'UNDER_REVIEW', aiScore: null, fundRequired: 200000000, teamSize: 0 },
];

const statusColors: Record<string, string> = {
    UNDER_REVIEW: 'badge-amber',
    APPROVED: 'badge-teal',
    FUNDED: 'badge-blue',
    IN_PROGRESS: 'badge-purple',
    REJECTED: 'bg-red-500/15 text-xub-red',
};

export default function IdeatorStudio() {
    const [showSubmit, setShowSubmit] = useState(false);
    const [title, setTitle] = useState('');
    const [sector, setSector] = useState('');
    const [description, setDescription] = useState('');
    const [fundRequired, setFundRequired] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success('Project submitted for AI pre-scoring!');
        setShowSubmit(false);
        setTitle(''); setSector(''); setDescription(''); setFundRequired('');
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="section-title">Ideator Studio</h1>
                    <p className="text-xub-text-muted mt-1">Manage your project ideas and team assembly</p>
                </div>
                <button onClick={() => setShowSubmit(!showSubmit)} className="btn-primary flex items-center gap-2">
                    <Plus size={18} /> New Project
                </button>
            </div>

            {/* Submit Form */}
            {showSubmit && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                    <div className="glass-card p-6">
                        <h2 className="text-xl font-semibold font-display mb-4">Submit New Idea</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-xub-text-muted mb-2">Project Title</label>
                                    <input value={title} onChange={e => setTitle(e.target.value)} className="input-field" placeholder="Your project name" required />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-xub-text-muted mb-2">Sector</label>
                                    <select value={sector} onChange={e => setSector(e.target.value)} className="input-field" required>
                                        <option value="">Select sector</option>
                                        <option value="CleanTech">CleanTech</option>
                                        <option value="HealthTech">HealthTech</option>
                                        <option value="FinTech">FinTech</option>
                                        <option value="AgriTech">AgriTech</option>
                                        <option value="EdTech">EdTech</option>
                                        <option value="IoT">IoT</option>
                                        <option value="AI/ML">AI/ML</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-xub-text-muted mb-2">Description</label>
                                <textarea value={description} onChange={e => setDescription(e.target.value)} className="input-field min-h-[120px] resize-none" placeholder="Describe your project idea in detail..." required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-xub-text-muted mb-2">Fund Required (₹)</label>
                                <input type="number" value={fundRequired} onChange={e => setFundRequired(e.target.value)} className="input-field" placeholder="e.g., 5000000" required />
                            </div>
                            <div className="flex gap-3">
                                <button type="submit" className="btn-primary flex items-center gap-2">
                                    <Send size={16} /> Submit for Review
                                </button>
                                <button type="button" onClick={() => setShowSubmit(false)} className="btn-ghost">Cancel</button>
                            </div>
                        </form>
                    </div>
                </motion.div>
            )}

            {/* Active Projects */}
            <div>
                <h2 className="text-xl font-semibold font-display mb-4">My Projects</h2>
                <div className="space-y-4">
                    {mockProjects.map((project) => (
                        <motion.div key={project.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card-hover p-6">
                            <div className="flex items-start justify-between mb-3">
                                <div>
                                    <h3 className="text-lg font-semibold flex items-center gap-2">
                                        <Rocket size={18} className="text-xub-purple" />
                                        {project.title}
                                    </h3>
                                    <span className="badge-teal mt-1 inline-block">{project.sector}</span>
                                </div>
                                <span className={`badge ${statusColors[project.status] || 'badge-teal'}`}>
                                    {project.status.replace('_', ' ')}
                                </span>
                            </div>
                            <div className="grid grid-cols-3 gap-4 mt-4">
                                <div className="flex items-center gap-2 text-sm">
                                    <Bot size={16} className="text-xub-teal" />
                                    <span className="text-xub-text-muted">AI Score:</span>
                                    <span className="font-semibold">{project.aiScore ?? 'Pending'}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <DollarSign size={16} className="text-xub-amber" />
                                    <span className="text-xub-text-muted">Fund:</span>
                                    <span className="font-semibold">₹{(project.fundRequired / 100).toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <Users size={16} className="text-xub-blue" />
                                    <span className="text-xub-text-muted">Team:</span>
                                    <span className="font-semibold">{project.teamSize} members</span>
                                </div>
                            </div>
                            <div className="flex items-center justify-end gap-3 mt-4 pt-4 border-t border-xub-border/30">
                                <Link
                                    to="/dashboard/ai-chat"
                                    className="btn-ghost text-xs border border-xub-border/30 flex items-center gap-1.5"
                                >
                                    <Bot size={13} className="text-xub-teal" /> AI R&D
                                </Link>
                                <Link
                                    to="/dashboard/ideator/team"
                                    className="btn-primary text-xs py-2 px-3 flex items-center gap-1.5"
                                >
                                    Assemble Team <ArrowRight size={13} />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
