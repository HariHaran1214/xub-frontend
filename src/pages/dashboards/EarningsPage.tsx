import { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, Clock, ArrowUpRight, ArrowDownLeft, CheckCircle2, Wallet, Download } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import toast from 'react-hot-toast';

interface PayoutRecord {
    id: string;
    project: string;
    milestone: string;
    amount: string;
    date: string;
    status: 'SETTLED' | 'PROCESSING' | 'ESCROW_LOCKED';
    txHash: string;
}

const mockPayouts: PayoutRecord[] = [
    {
        id: 'TXN-8841',
        project: 'GreenEV Fleet Management',
        milestone: 'Milestone 1: Smart Contract Architecture',
        amount: '₹1,50,000',
        date: '18 Sep 2025',
        status: 'SETTLED',
        txHash: '0x8f3c...91b2'
    },
    {
        id: 'TXN-8819',
        project: 'MedAI Diagnostics',
        milestone: 'Milestone 2: Model Fine-tuning Pipeline',
        amount: '₹2,00,000',
        date: '05 Sep 2025',
        status: 'SETTLED',
        txHash: '0x3a1d...45e9'
    },
    {
        id: 'TXN-8794',
        project: 'UrbanFarm Vertical Agriculture',
        milestone: 'Milestone 1: Hardware Telemetry Protocol',
        amount: '₹1,00,000',
        date: '28 Aug 2025',
        status: 'SETTLED',
        txHash: '0x7e2a...c031'
    },
    {
        id: 'TXN-8902',
        project: 'SmartPark IoT',
        milestone: 'Milestone 3: Mobile App Beta release',
        amount: '₹1,20,000',
        date: 'Pending Review',
        status: 'PROCESSING',
        txHash: 'Pending'
    }
];

export default function EarningsPage() {
    const { user } = useAuthStore();
    const [payouts] = useState<PayoutRecord[]>(mockPayouts);

    const isExpert = user?.role === 'EXPERT';

    return (
        <div className="space-y-8 animate-fade-in max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="section-title flex items-center gap-3">
                        <DollarSign className="text-xub-teal" size={28} /> {isExpert ? 'Expert Advisory Earnings' : 'Executor Milestone Earnings'}
                    </h1>
                    <p className="text-xub-text-muted mt-1">
                        Track verified milestone disbursements, escrow locks, and withdrawal history
                    </p>
                </div>
                <button
                    onClick={() => toast.success('Withdrawal request of ₹4,50,000 sent to linked bank account!')}
                    className="btn-primary flex items-center gap-2 self-start md:self-auto"
                >
                    <ArrowDownLeft size={16} /> Request Instant Payout
                </button>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="stat-card">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-xub-text-muted uppercase">Total Earnings</span>
                        <div className="p-2 rounded-lg bg-xub-teal-dim text-xub-teal"><DollarSign size={18} /></div>
                    </div>
                    <p className="text-2xl font-bold font-display text-xub-text">₹5,70,000</p>
                    <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
                        <ArrowUpRight size={14} /> +18.4% this month
                    </p>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-xub-text-muted uppercase">Locked in Escrow</span>
                        <div className="p-2 rounded-lg bg-xub-amber-dim text-xub-amber"><Clock size={18} /></div>
                    </div>
                    <p className="text-2xl font-bold font-display text-xub-amber">₹1,20,000</p>
                    <p className="text-xs text-xub-text-muted mt-1">Releases on milestone approval</p>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-xub-text-muted uppercase">Withdrawn to Bank</span>
                        <div className="p-2 rounded-lg bg-xub-purple-dim text-xub-purple"><TrendingUp size={18} /></div>
                    </div>
                    <p className="text-2xl font-bold font-display text-xub-purple">₹4,50,000</p>
                    <p className="text-xs text-xub-text-muted mt-1">HDFC Bank •••• 4019</p>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-xub-text-muted uppercase">Verified Payouts</span>
                        <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400"><CheckCircle2 size={18} /></div>
                    </div>
                    <p className="text-2xl font-bold font-display text-emerald-400">100%</p>
                    <p className="text-xs text-xub-text-muted mt-1">Zero payment disputes</p>
                </div>
            </div>

            {/* Payout History Table */}
            <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-lg font-bold font-display text-xub-text">Milestone Settlement History</h2>
                        <p className="text-xs text-xub-text-muted mt-0.5">Automated smart contract releases upon validator consensus</p>
                    </div>
                    <button
                        onClick={() => toast.success('Earnings statement downloaded!')}
                        className="btn-ghost text-xs flex items-center gap-1.5 border border-xub-border/30"
                    >
                        <Download size={14} /> Export CSV
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-xub-border/30 text-xs text-xub-text-muted uppercase">
                                <th className="pb-3 font-semibold">Reference ID</th>
                                <th className="pb-3 font-semibold">Project & Milestone</th>
                                <th className="pb-3 font-semibold">Disbursed</th>
                                <th className="pb-3 font-semibold">Date</th>
                                <th className="pb-3 font-semibold">Status</th>
                                <th className="pb-3 font-semibold">Audit Proof</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-xub-border/20">
                            {payouts.map((record) => (
                                <tr key={record.id} className="hover:bg-white/5 transition-colors">
                                    <td className="py-4 font-mono text-xs text-xub-teal">{record.id}</td>
                                    <td className="py-4">
                                        <p className="font-medium text-xub-text">{record.project}</p>
                                        <p className="text-xs text-xub-text-muted">{record.milestone}</p>
                                    </td>
                                    <td className="py-4 font-bold text-xub-text font-display">{record.amount}</td>
                                    <td className="py-4 text-xs text-xub-text-muted">{record.date}</td>
                                    <td className="py-4">
                                        <span className={record.status === 'SETTLED' ? 'badge-teal' : 'badge-amber'}>
                                            {record.status}
                                        </span>
                                    </td>
                                    <td className="py-4 font-mono text-xs text-xub-text-muted">{record.txHash}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
