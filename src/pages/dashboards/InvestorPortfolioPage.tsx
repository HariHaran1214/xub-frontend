import { useEffect, useState } from 'react';
import {
    PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
    AreaChart, Area, XAxis, YAxis, CartesianGrid
} from 'recharts';
import toast from 'react-hot-toast';
import api from '../../lib/api';

const COLORS = ['#00C2A8', '#008C7A', '#38BDF8', '#A0AEC0'];

export default function InvestorPortfolioPage() {
    const [portfolio, setPortfolio] = useState<any[]>([]);
    const [analytics, setAnalytics] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([api.get('/investor/portfolio'), api.get('/investor/analytics')])
            .then(([pRes, aRes]) => {
                setPortfolio(pRes.data.data || []);
                setAnalytics(aRes.data.data || null);
            })
            .catch(() => toast.error('Failed to load portfolio analytics'))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return <div className="glass-card p-8 text-center text-sm text-xub-text-muted">Loading portfolio analytics...</div>;
    }

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="section-title">Portfolio & Analytics</h1>
                <p className="text-sm text-xub-text-muted mt-1">Sector allocation, 70/30 escrow split, and projected monthly ROI</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
                <div className="glass-card p-6">
                    <h2 className="text-base font-semibold mb-4">Capital Allocation by Sector</h2>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={analytics?.sectorAllocation || []}
                                    dataKey="amount"
                                    nameKey="sector"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={85}
                                    label={({ sector }) => sector}
                                >
                                    {(analytics?.sectorAllocation || []).map((_: any, index: number) => (
                                        <Cell key={index} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip formatter={(val: any) => `₹${Number(val).toLocaleString('en-IN')}`} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card p-6">
                    <h2 className="text-base font-semibold mb-4">Capital Deployment & Projected Value</h2>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={analytics?.monthlyTrend || []}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                                <XAxis dataKey="month" stroke="#A0AEC0" fontSize={12} />
                                <YAxis stroke="#A0AEC0" fontSize={12} />
                                <Tooltip formatter={(val: any) => `₹${Number(val).toLocaleString('en-IN')}`} />
                                <Area type="monotone" dataKey="projectedValue" stroke="#00C2A8" fill="rgba(0,194,168,0.2)" />
                                <Area type="monotone" dataKey="deployed" stroke="#A0AEC0" fill="rgba(160,174,192,0.1)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="glass-card p-6 overflow-x-auto">
                <h2 className="text-base font-semibold mb-4">Investment Ledger</h2>
                {portfolio.length === 0 ? (
                    <p className="text-sm text-xub-text-muted">No investments recorded yet.</p>
                ) : (
                    <table className="w-full text-left text-xs">
                        <thead>
                            <tr className="border-b border-white/10 text-xub-text-muted">
                                <th className="py-3 pr-4">Project</th>
                                <th className="py-3 pr-4">Sector</th>
                                <th className="py-3 pr-4">Invested</th>
                                <th className="py-3 pr-4">In Escrow (70%)</th>
                                <th className="py-3 pr-4">Released (30%+)</th>
                                <th className="py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {portfolio.map((item) => (
                                <tr key={item.investmentId} className="border-b border-white/5 last:border-0">
                                    <td className="py-3 pr-4 font-semibold text-white">{item.projectTitle}</td>
                                    <td className="py-3 pr-4 text-xub-teal">{item.sector}</td>
                                    <td className="py-3 pr-4">₹{Number(item.amountInvested).toLocaleString('en-IN')}</td>
                                    <td className="py-3 pr-4 text-xub-teal">₹{Number(item.escrowHeld).toLocaleString('en-IN')}</td>
                                    <td className="py-3 pr-4">₹{Number(item.escrowReleased).toLocaleString('en-IN')}</td>
                                    <td className="py-3"><span className="badge-teal">{item.projectStatus}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

