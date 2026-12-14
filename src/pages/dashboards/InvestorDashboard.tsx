import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, Briefcase, Clock, ArrowUpRight, ArrowDownRight, ExternalLink, Check, X } from 'lucide-react';
import type { InvestorDashboard as DashboardType, ProjectDto, FundRequestDto } from '../../types';
import api from '../../lib/api';
import toast from 'react-hot-toast';

const mockDashboard: DashboardType = {
    portfolioValue: 1250000000,
    totalInvested: 750000000,
    activeInvestments: 5,
    pendingApprovals: 2,
    monthlyChangePercent: 12.5,
    recommendedProjects: [
        { id: 1, title: 'GreenEV Fleet Management', sector: 'CleanTech', description: 'AI-powered fleet management for electric vehicle operators', fundRequired: 500000000, status: 'APPROVED', aiScore: 87, aiSummary: 'High market potential', expertScore: 82, expertNotes: null, ideatorName: 'Priya Sharma', ideatorId: 2, teamCount: 3, riskLevel: 'Low', roiPotential: 'Very High', createdAt: '2025-01-15T10:00:00Z' },
        { id: 2, title: 'MedAI Diagnostics', sector: 'HealthTech', description: 'Deep learning platform for early disease detection', fundRequired: 300000000, status: 'APPROVED', aiScore: 92, aiSummary: 'Exceptional innovation', expertScore: 90, expertNotes: null, ideatorName: 'Rahul Menon', ideatorId: 3, teamCount: 4, riskLevel: 'Low', roiPotential: 'Very High', createdAt: '2025-01-20T10:00:00Z' },
        { id: 3, title: 'AgroSense IoT', sector: 'AgriTech', description: 'Smart sensors for precision agriculture yield optimization', fundRequired: 200000000, status: 'APPROVED', aiScore: 75, aiSummary: 'Good sector potential', expertScore: 70, expertNotes: null, ideatorName: 'Deepa Jain', ideatorId: 4, teamCount: 2, riskLevel: 'Medium', roiPotential: 'High', createdAt: '2025-02-01T10:00:00Z' },
    ],
    pendingFundRequests: [
        { id: 1, projectId: 1, projectName: 'GreenEV Fleet Management', milestoneName: 'MVP Development', amountRequested: 50000000, status: 'PENDING', requestedAt: '2025-02-10T10:00:00Z', ideatorName: 'Priya Sharma' },
        { id: 2, projectId: 2, projectName: 'MedAI Diagnostics', milestoneName: 'Clinical Trial Phase 1', amountRequested: 80000000, status: 'PENDING', requestedAt: '2025-02-12T10:00:00Z', ideatorName: 'Rahul Menon' },
    ],
};

function StatCard({ icon, label, value, change, color }: { icon: React.ReactNode; label: string; value: string; change?: number; color: string }) {
    return (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="stat-card">
            <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl ${color}`}>{icon}</div>
                {change !== undefined && (
                    <span className={`flex items-center gap-0.5 text-xs font-semibold ${change >= 0 ? 'text-emerald-400' : 'text-xub-red'}`}>
                        {change >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                        {Math.abs(change)}%
                    </span>
                )}
            </div>
            <p className="text-2xl font-bold font-display">{value}</p>
            <p className="text-sm text-xub-text-muted mt-1">{label}</p>
        </motion.div>
    );
}

function ProjectCard({ project }: { project: ProjectDto }) {
    const scoreColor = (project.aiScore || 0) >= 80 ? 'text-emerald-400' : (project.aiScore || 0) >= 60 ? 'text-xub-amber' : 'text-xub-red';
    return (
        <div className="glass-card-hover p-5">
            <div className="flex items-start justify-between mb-3">
                <div>
                    <h3 className="font-semibold text-lg">{project.title}</h3>
                    <span className="badge-teal">{project.sector}</span>
                </div>
                <div className="text-right">
                    <p className={`text-2xl font-bold ${scoreColor}`}>{project.aiScore}</p>
                    <p className="text-xs text-xub-text-muted">AI Score</p>
                </div>
            </div>
            <p className="text-sm text-xub-text-muted mb-4 line-clamp-2">{project.description}</p>
            <div className="flex items-center justify-between text-sm">
                <div>
                    <span className="text-xub-text-muted">Fund Required: </span>
                    <span className="font-semibold text-xub-teal">₹{(project.fundRequired / 100).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className={`badge ${project.riskLevel === 'Low' ? 'badge-teal' : project.riskLevel === 'Medium' ? 'badge-amber' : 'bg-red-500/15 text-xub-red'}`}>
                        {project.riskLevel} Risk
                    </span>
                </div>
            </div>
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-xub-border/30">
                <span className="text-xs text-xub-text-muted">by {project.ideatorName}</span>
                <button
                    onClick={() => toast.success(`Escrow investment pledge initiated for ${project.title}!`)}
                    className="btn-primary text-xs px-4 py-2 flex items-center gap-1"
                >
                    Invest <ExternalLink size={12} />
                </button>
            </div>
        </div>
    );
}

export default function InvestorDashboard() {
    const [data] = useState<DashboardType>(mockDashboard);

    const formatCurrency = (paise: number) => `₹${(paise / 100).toLocaleString('en-IN')}`;

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div>
                <h1 className="section-title">Investor Dashboard</h1>
                <p className="text-xub-text-muted mt-1">Monitor your portfolio and discover new opportunities</p>
            </div>

            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={<TrendingUp size={22} className="text-xub-teal" />} label="Portfolio Value" value={formatCurrency(data.portfolioValue)} change={data.monthlyChangePercent} color="bg-xub-teal-dim" />
                <StatCard icon={<DollarSign size={22} className="text-xub-purple" />} label="Total Invested" value={formatCurrency(data.totalInvested)} color="bg-xub-purple-dim" />
                <StatCard icon={<Briefcase size={22} className="text-xub-amber" />} label="Active Investments" value={String(data.activeInvestments)} color="bg-xub-amber-dim" />
                <StatCard icon={<Clock size={22} className="text-xub-blue" />} label="Pending Approvals" value={String(data.pendingApprovals)} color="bg-xub-blue-dim" />
            </div>

            {/* Pending Fund Requests */}
            {data.pendingFundRequests.length > 0 && (
                <div>
                    <h2 className="text-xl font-semibold font-display mb-4">Pending Fund Requests</h2>
                    <div className="space-y-3">
                        {data.pendingFundRequests.map((fr) => (
                            <div key={fr.id} className="glass-card p-5 flex items-center justify-between">
                                <div>
                                    <p className="font-semibold">{fr.projectName}</p>
                                    <p className="text-sm text-xub-text-muted">Milestone: {fr.milestoneName}</p>
                                    <p className="text-sm text-xub-teal font-medium mt-1">
                                        Amount: {formatCurrency(fr.amountRequested)}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button className="p-2 rounded-xl bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25 transition-colors"
                                        onClick={() => toast.success('Fund request approved')}>
                                        <Check size={20} />
                                    </button>
                                    <button className="p-2 rounded-xl bg-red-500/15 text-xub-red hover:bg-red-500/25 transition-colors"
                                        onClick={() => toast.error('Fund request rejected')}>
                                        <X size={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Recommended Projects */}
            <div>
                <h2 className="text-xl font-semibold font-display mb-4">Recommended Projects</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data.recommendedProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </div>
    );
}
