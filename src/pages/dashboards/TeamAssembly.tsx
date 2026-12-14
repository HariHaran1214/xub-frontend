import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, UserPlus, CheckCircle, Clock, Search, Filter, ShieldCheck, Mail, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

interface Candidate {
    id: number;
    name: string;
    role: string;
    matchScore: number;
    skills: string[];
    experience: string;
    rating: number;
    hourlyRate: string;
    status: 'AVAILABLE' | 'INVITED' | 'ASSIGNED';
}

const mockCandidates: Candidate[] = [
    {
        id: 1,
        name: 'Arjun Verma',
        role: 'Full Stack & Web3 Dev',
        matchScore: 96,
        skills: ['React', 'TypeScript', 'Solidity', 'Node.js'],
        experience: '5+ years',
        rating: 4.9,
        hourlyRate: '₹1,500/hr',
        status: 'AVAILABLE'
    },
    {
        id: 2,
        name: 'Sneha Rao',
        role: 'AI / ML Engineer',
        matchScore: 92,
        skills: ['Python', 'PyTorch', 'FastAPI', 'LLM Fine-tuning'],
        experience: '4 years',
        rating: 4.8,
        hourlyRate: '₹2,000/hr',
        status: 'AVAILABLE'
    },
    {
        id: 3,
        name: 'Kavita Nair',
        role: 'UI/UX Product Designer',
        matchScore: 89,
        skills: ['Figma', 'Design Systems', 'Micro-interactions', 'Prototyping'],
        experience: '6 years',
        rating: 5.0,
        hourlyRate: '₹1,800/hr',
        status: 'ASSIGNED'
    },
    {
        id: 4,
        name: 'Rohan Deshmukh',
        role: 'DevOps & Cloud Architect',
        matchScore: 85,
        skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD Pipelines'],
        experience: '4 years',
        rating: 4.7,
        hourlyRate: '₹1,600/hr',
        status: 'INVITED'
    }
];

export default function TeamAssembly() {
    const [candidates, setCandidates] = useState<Candidate[]>(mockCandidates);
    const [search, setSearch] = useState('');
    const [filterRole, setFilterRole] = useState('All');

    const handleInvite = (id: number) => {
        setCandidates(prev => prev.map(c => c.id === id ? { ...c, status: 'INVITED' } : c));
        toast.success('Invitation sent to candidate via Smart Contract escrow invitation!');
    };

    const filtered = candidates.filter(c => {
        const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
            c.role.toLowerCase().includes(search.toLowerCase()) ||
            c.skills.some(s => s.toLowerCase().includes(search.toLowerCase()));
        return matchesSearch;
    });

    return (
        <div className="space-y-8 animate-fade-in max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="section-title flex items-center gap-3">
                        <Users className="text-xub-teal" size={28} /> Team Assembly
                    </h1>
                    <p className="text-xub-text-muted mt-1">
                        Recruit AI-matched verified executors and specialists for your milestones
                    </p>
                </div>
                <button
                    onClick={() => toast.success('Smart AI Matchmaking updated for all open milestone requirements!')}
                    className="btn-primary flex items-center gap-2 self-start md:self-auto"
                >
                    <Sparkles size={16} /> AI Auto-Match Candidates
                </button>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="stat-card">
                    <p className="text-xs text-xub-text-muted uppercase">Active Team Members</p>
                    <p className="text-2xl font-bold font-display mt-2 text-xub-teal">4 Specialists</p>
                </div>
                <div className="stat-card">
                    <p className="text-xs text-xub-text-muted uppercase">Open Milestone Roles</p>
                    <p className="text-2xl font-bold font-display mt-2 text-xub-amber">2 Positions</p>
                </div>
                <div className="stat-card">
                    <p className="text-xs text-xub-text-muted uppercase">Avg AI Competency Match</p>
                    <p className="text-2xl font-bold font-display mt-2 text-emerald-400">92%</p>
                </div>
            </div>

            {/* Search and filters */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-xub-text-muted" />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="input-field pl-11 w-full"
                        placeholder="Search specialists by skill, role, or name..."
                    />
                </div>
            </div>

            {/* Candidate Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filtered.map((candidate) => (
                    <motion.div
                        key={candidate.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card p-6 flex flex-col justify-between"
                    >
                        <div>
                            <div className="flex items-start justify-between gap-4 mb-3">
                                <div>
                                    <h3 className="text-lg font-bold font-display text-xub-text">{candidate.name}</h3>
                                    <p className="text-sm text-xub-teal font-medium">{candidate.role}</p>
                                </div>
                                <div className="text-right">
                                    <span className="badge-teal text-xs">
                                        {candidate.matchScore}% Match
                                    </span>
                                    <p className="text-xs text-xub-text-muted mt-1">{candidate.hourlyRate}</p>
                                </div>
                            </div>

                            <p className="text-xs text-xub-text-muted mb-4">
                                Experience: <span className="text-xub-text font-medium">{candidate.experience}</span> • Rating: <span className="text-amber-400 font-medium">★ {candidate.rating}</span>
                            </p>

                            <div className="flex flex-wrap gap-1.5 mb-6">
                                {candidate.skills.map((skill, idx) => (
                                    <span key={idx} className="px-2.5 py-1 rounded-lg bg-white/5 border border-xub-border/30 text-xs text-xub-text-muted">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="pt-4 border-t border-xub-border/30 flex items-center justify-between">
                            <span className="text-xs text-xub-text-muted flex items-center gap-1">
                                <ShieldCheck size={14} className="text-emerald-400" /> Identity & Code Verified
                            </span>

                            {candidate.status === 'ASSIGNED' ? (
                                <span className="px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-semibold flex items-center gap-1">
                                    <CheckCircle size={14} /> Assigned
                                </span>
                            ) : candidate.status === 'INVITED' ? (
                                <span className="px-3 py-1.5 rounded-lg bg-xub-amber/10 text-xub-amber text-xs font-semibold flex items-center gap-1">
                                    <Clock size={14} /> Invited
                                </span>
                            ) : (
                                <button
                                    onClick={() => handleInvite(candidate.id)}
                                    className="btn-primary text-xs py-2 px-4 flex items-center gap-1.5"
                                >
                                    <UserPlus size={14} /> Invite to Team
                                </button>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
