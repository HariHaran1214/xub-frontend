import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, Briefcase, ArrowUpRight, ArrowDownRight, PieChart, BarChart3 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart as RechartPie, Pie, Cell } from 'recharts';

const portfolioData = {
    totalValue: 2450000000,
    totalInvested: 1500000000,
    totalReturns: 950000000,
    activeProjects: 5,
    completedProjects: 3,
    monthlyChange: 12.5,
};

const investments = [
    { id: 1, project: 'AI-Powered Agri Assistant', sector: 'AgriTech', invested: 500000000, currentValue: 620000000, status: 'ACTIVE', roi: 24, milestone: 'Beta Testing' },
    { id: 2, project: 'GreenEV Fleet Management', sector: 'CleanTech', invested: 300000000, currentValue: 345000000, status: 'ACTIVE', roi: 15, milestone: 'MVP Development' },
    { id: 3, project: 'MedAI Diagnostics', sector: 'HealthTech', invested: 400000000, currentValue: 520000000, status: 'ACTIVE', roi: 30, milestone: 'Clinical Trials' },
    { id: 4, project: 'FinLit Platform', sector: 'FinTech', invested: 200000000, currentValue: 265000000, status: 'COMPLETED', roi: 32.5, milestone: 'Completed' },
    { id: 5, project: 'SmartPark IoT', sector: 'IoT', invested: 100000000, currentValue: 115000000, status: 'ACTIVE', roi: 15, milestone: 'Market Launch' },
];

const monthlyChart = [
    { month: 'Jul', value: 1800000 }, { month: 'Aug', value: 1920000 }, { month: 'Sep', value: 2050000 },
    { month: 'Oct', value: 2100000 }, { month: 'Nov', value: 2280000 }, { month: 'Dec', value: 2450000 },
];

const sectorAllocation = [
    { name: 'AgriTech', value: 500000000, color: '#00C9A7' },
    { name: 'CleanTech', value: 300000000, color: '#7C5DFA' },
    { name: 'HealthTech', value: 400000000, color: '#3B82F6' },
    { name: 'FinTech', value: 200000000, color: '#F5A623' },
    { name: 'IoT', value: 100000000, color: '#EF4444' },
];

export default function Portfolio() {
    const formatCurrency = (paise: number) => `₹${(paise / 100).toLocaleString('en-IN')}`;

    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h1 className="section-title">My Portfolio</h1>
                <p className="text-xub-text-muted mt-1">Track your investments and returns</p>
            </div>

            {/* Stats */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="stat-card">
                    <div className="flex items-start justify-between mb-4">
                        <div className="p-3 rounded-xl bg-xub-teal-dim"><TrendingUp size={22} className="text-xub-teal" /></div>
                        <span className="flex items-center gap-0.5 text-xs font-semibold text-emerald-400"><ArrowUpRight size={14} />{portfolioData.monthlyChange}%</span>
                    </div>
                    <p className="text-2xl font-bold font-display">{formatCurrency(portfolioData.totalValue)}</p>
                    <p className="text-sm text-xub-text-muted mt-1">Portfolio Value</p>
                </div>
                <div className="stat-card">
                    <div className="p-3 rounded-xl bg-xub-purple-dim mb-4"><DollarSign size={22} className="text-xub-purple" /></div>
                    <p className="text-2xl font-bold font-display">{formatCurrency(portfolioData.totalInvested)}</p>
                    <p className="text-sm text-xub-text-muted mt-1">Total Invested</p>
                </div>
                <div className="stat-card">
                    <div className="flex items-start justify-between mb-4">
                        <div className="p-3 rounded-xl bg-emerald-500/10"><ArrowUpRight size={22} className="text-emerald-400" /></div>
                    </div>
                    <p className="text-2xl font-bold font-display text-emerald-400">{formatCurrency(portfolioData.totalReturns)}</p>
                    <p className="text-sm text-xub-text-muted mt-1">Total Returns</p>
                </div>
                <div className="stat-card">
                    <div className="p-3 rounded-xl bg-xub-amber-dim mb-4"><Briefcase size={22} className="text-xub-amber" /></div>
                    <p className="text-2xl font-bold font-display">{portfolioData.activeProjects}</p>
                    <p className="text-sm text-xub-text-muted mt-1">Active Investments</p>
                </div>
            </div>

            {/* Charts Row */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Growth Chart */}
                <div className="lg:col-span-2 glass-card p-6">
                    <h2 className="text-lg font-semibold font-display mb-4 flex items-center gap-2"><BarChart3 size={18} className="text-xub-teal" /> Portfolio Growth</h2>
                    <ResponsiveContainer width="100%" height={220}>
                        <AreaChart data={monthlyChart}>
                            <defs>
                                <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#00C9A7" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#00C9A7" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="month" stroke="#555" fontSize={12} />
                            <YAxis stroke="#555" fontSize={12} tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} />
                            <Tooltip contentStyle={{ background: '#1A1A2E', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} labelStyle={{ color: '#999' }} formatter={(v: number) => [`₹${(v / 100).toLocaleString('en-IN')}`, 'Value']} />
                            <Area type="monotone" dataKey="value" stroke="#00C9A7" fill="url(#colorVal)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Sector Allocation */}
                <div className="glass-card p-6">
                    <h2 className="text-lg font-semibold font-display mb-4 flex items-center gap-2"><PieChart size={18} className="text-xub-purple" /> Sector Allocation</h2>
                    <ResponsiveContainer width="100%" height={180}>
                        <RechartPie>
                            <Pie data={sectorAllocation} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" stroke="none">
                                {sectorAllocation.map((entry) => (
                                    <Cell key={entry.name} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={{ background: '#1A1A2E', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} formatter={(v: number) => [formatCurrency(v), 'Invested']} />
                        </RechartPie>
                    </ResponsiveContainer>
                    <div className="space-y-2 mt-2">
                        {sectorAllocation.map((s) => (
                            <div key={s.name} className="flex items-center justify-between text-xs">
                                <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />{s.name}</span>
                                <span className="text-xub-text-muted">{((s.value / portfolioData.totalInvested) * 100).toFixed(0)}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Investments Table */}
            <div>
                <h2 className="text-xl font-semibold font-display mb-4">Active Investments</h2>
                <div className="space-y-3">
                    {investments.map((inv) => {
                        const changeAmt = inv.currentValue - inv.invested;
                        const isPositive = changeAmt >= 0;
                        return (
                            <motion.div key={inv.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-5">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg">{inv.project}</h3>
                                        <div className="flex items-center gap-3 mt-1">
                                            <span className="badge-teal">{inv.sector}</span>
                                            <span className={`badge ${inv.status === 'COMPLETED' ? 'badge-purple' : 'badge-amber'}`}>{inv.status}</span>
                                            <span className="text-xs text-xub-text-muted">Milestone: {inv.milestone}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-8">
                                        <div className="text-right">
                                            <p className="text-xs text-xub-text-muted">Invested</p>
                                            <p className="font-semibold">{formatCurrency(inv.invested)}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs text-xub-text-muted">Current Value</p>
                                            <p className="font-semibold text-xub-teal">{formatCurrency(inv.currentValue)}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs text-xub-text-muted">ROI</p>
                                            <p className={`font-bold flex items-center gap-0.5 ${isPositive ? 'text-emerald-400' : 'text-xub-red'}`}>
                                                {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                                {inv.roi}%
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
