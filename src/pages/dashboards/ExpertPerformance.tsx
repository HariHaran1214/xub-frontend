import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ShieldCheck, Award, TrendingUp, CheckCircle, AlertTriangle, FileCheck } from 'lucide-react';

interface AuditRecord {
    id: number;
    project: string;
    sector: string;
    verdict: 'APPROVED' | 'REJECTED' | 'CONDITIONAL';
    consensusRate: number;
    auditDate: string;
    scoreGiven: number;
}

const mockAudits: AuditRecord[] = [
    {
        id: 1,
        project: 'GreenEV Fleet Management',
        sector: 'CleanTech',
        verdict: 'APPROVED',
        consensusRate: 98,
        auditDate: '15 Sep 2025',
        scoreGiven: 88
    },
    {
        id: 2,
        project: 'MedAI Diagnostics',
        sector: 'HealthTech',
        verdict: 'APPROVED',
        consensusRate: 94,
        auditDate: '10 Sep 2025',
        scoreGiven: 92
    },
    {
        id: 3,
        project: 'FinLit Platform',
        sector: 'FinTech',
        verdict: 'APPROVED',
        consensusRate: 91,
        auditDate: '25 Aug 2025',
        scoreGiven: 82
    },
    {
        id: 4,
        project: 'DeFi High-Yield Protocol',
        sector: 'Web3',
        verdict: 'REJECTED',
        consensusRate: 100,
        auditDate: '12 Aug 2025',
        scoreGiven: 35
    }
];

export default function ExpertPerformance() {
    const [audits] = useState<AuditRecord[]>(mockAudits);

    return (
        <div className="space-y-8 animate-fade-in max-w-7xl mx-auto">
            <div>
                <h1 className="section-title flex items-center gap-3">
                    <Star className="text-xub-amber" size={28} /> Expert Validator Performance
                </h1>
                <p className="text-xub-text-muted mt-1">
                    Your reputation metrics, consensus accuracy with peer validators, and audit records
                </p>
            </div>

            {/* Performance KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="stat-card">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-xub-text-muted uppercase">Consensus Accuracy</span>
                        <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400"><CheckCircle size={18} /></div>
                    </div>
                    <p className="text-2xl font-bold font-display text-emerald-400">96.8%</p>
                    <p className="text-xs text-xub-text-muted mt-1">Top 5% across network</p>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-xub-text-muted uppercase">Reputation Score</span>
                        <div className="p-2 rounded-lg bg-xub-amber-dim text-xub-amber"><Award size={18} /></div>
                    </div>
                    <p className="text-2xl font-bold font-display text-xub-amber">4.95 / 5.0</p>
                    <p className="text-xs text-xub-text-muted mt-1">Verified Expert Level 3</p>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-xub-text-muted uppercase">Total Audits Done</span>
                        <div className="p-2 rounded-lg bg-xub-teal-dim text-xub-teal"><FileCheck size={18} /></div>
                    </div>
                    <p className="text-2xl font-bold font-display text-xub-teal">24 Projects</p>
                    <p className="text-xs text-xub-text-muted mt-1">₹5.2 Cr Total Capital Vetted</p>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-xub-text-muted uppercase">Turnaround Time</span>
                        <div className="p-2 rounded-lg bg-xub-purple-dim text-xub-purple"><TrendingUp size={18} /></div>
                    </div>
                    <p className="text-2xl font-bold font-display text-xub-purple">18.4 hrs</p>
                    <p className="text-xs text-xub-text-muted mt-1">Benchmark: 48 hrs</p>
                </div>
            </div>

            {/* Audit History */}
            <div className="glass-card p-6">
                <h2 className="text-lg font-bold font-display text-xub-text mb-4">Past Validation Audits</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-xub-border/30 text-xs text-xub-text-muted uppercase">
                                <th className="pb-3 font-semibold">Project</th>
                                <th className="pb-3 font-semibold">Sector</th>
                                <th className="pb-3 font-semibold">Score Given</th>
                                <th className="pb-3 font-semibold">Consensus</th>
                                <th className="pb-3 font-semibold">Verdict</th>
                                <th className="pb-3 font-semibold">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-xub-border/20">
                            {audits.map((a) => (
                                <tr key={a.id} className="hover:bg-white/5 transition-colors">
                                    <td className="py-4 font-medium text-xub-text">{a.project}</td>
                                    <td className="py-4 text-xs text-xub-text-muted">{a.sector}</td>
                                    <td className="py-4 font-bold font-display text-xub-teal">{a.scoreGiven}/100</td>
                                    <td className="py-4 font-mono text-xs text-emerald-400">{a.consensusRate}%</td>
                                    <td className="py-4">
                                        <span className={a.verdict === 'APPROVED' ? 'badge-teal' : a.verdict === 'REJECTED' ? 'badge bg-red-500/10 text-red-400' : 'badge-amber'}>
                                            {a.verdict}
                                        </span>
                                    </td>
                                    <td className="py-4 text-xs text-xub-text-muted">{a.auditDate}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
