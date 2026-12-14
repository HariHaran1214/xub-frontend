import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, Circle, Clock, DollarSign, Send, FileCode, AlertCircle, ArrowUpRight } from 'lucide-react';
import toast from 'react-hot-toast';

interface Task {
    id: number;
    title: string;
    project: string;
    payout: string;
    deadline: string;
    status: 'IN_PROGRESS' | 'PENDING_REVIEW' | 'COMPLETED';
    steps: { text: string; done: boolean }[];
    guidance: string;
}

const initialTasks: Task[] = [
    {
        id: 1,
        title: 'Implement Real-time WebSocket Telemetry',
        project: 'GreenEV Fleet Management',
        payout: '₹75,000',
        deadline: '3 days left',
        status: 'IN_PROGRESS',
        steps: [
            { text: 'Set up STOMP client over SockJS connection', done: true },
            { text: 'Add heartbeat ping/pong interval listeners', done: true },
            { text: 'Render live vehicle coordinates on Leaflet map', done: false },
            { text: 'Add unit tests for reconnection fallback', done: false }
        ],
        guidance: 'Ensure exponential backoff reconnection so client mobile networks do not flood the backend server.'
    },
    {
        id: 2,
        title: 'Smart Contract Escrow Event Webhooks',
        project: 'UrbanFarm Vertical Agriculture',
        payout: '₹1,20,000',
        deadline: '5 days left',
        status: 'IN_PROGRESS',
        steps: [
            { text: 'Listen to MilestoneCompleted solidity event', done: true },
            { text: 'Sign transaction proof with executor ECDSA key', done: false },
            { text: 'Trigger automated fund disbursement API', done: false }
        ],
        guidance: 'Verify block confirmations (minimum 3 blocks) before executing state mutation.'
    },
    {
        id: 3,
        title: 'JWT Refresh Token Rotation & Cookie Auth',
        project: 'MedAI Diagnostics',
        payout: '₹50,000',
        deadline: 'Completed',
        status: 'COMPLETED',
        steps: [
            { text: 'Configure HttpOnly secure SameSite cookies', done: true },
            { text: 'Add sliding expiration window in Redis cache', done: true },
            { text: 'Implement frontend Axios interceptor for 401 retry', done: true }
        ],
        guidance: 'All tokens must be hashed in Redis before persistence.'
    }
];

export default function ExecutorTasks() {
    const [tasks, setTasks] = useState<Task[]>(initialTasks);
    const [activeTab, setActiveTab] = useState<'ALL' | 'IN_PROGRESS' | 'COMPLETED'>('ALL');

    const toggleStep = (taskId: number, stepIndex: number) => {
        setTasks(prev => prev.map(t => {
            if (t.id !== taskId) return t;
            const updatedSteps = [...t.steps];
            updatedSteps[stepIndex] = {
                ...updatedSteps[stepIndex],
                done: !updatedSteps[stepIndex].done
            };
            const allDone = updatedSteps.every(s => s.done);
            return {
                ...t,
                steps: updatedSteps,
                status: allDone ? 'PENDING_REVIEW' : 'IN_PROGRESS'
            };
        }));
    };

    const submitForReview = (taskId: number) => {
        setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'PENDING_REVIEW' } : t));
        toast.success('Task milestone submitted! Expert validator notified for escrow release.');
    };

    const filtered = tasks.filter(t => {
        if (activeTab === 'IN_PROGRESS') return t.status === 'IN_PROGRESS' || t.status === 'PENDING_REVIEW';
        if (activeTab === 'COMPLETED') return t.status === 'COMPLETED';
        return true;
    });

    return (
        <div className="space-y-8 animate-fade-in max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="section-title flex items-center gap-3">
                        <Briefcase className="text-xub-teal" size={28} /> My Tasks & Milestones
                    </h1>
                    <p className="text-xub-text-muted mt-1">
                        Track progress, view AI guidance, and submit deliverables for milestone release
                    </p>
                </div>
            </div>

            {/* Filter tabs */}
            <div className="flex gap-2 border-b border-xub-border/30 pb-3">
                {(['ALL', 'IN_PROGRESS', 'COMPLETED'] as const).map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${activeTab === tab
                            ? 'bg-xub-teal text-black'
                            : 'bg-white/5 text-xub-text-muted hover:text-xub-text'
                        }`}
                    >
                        {tab === 'ALL' ? 'All Milestones' : tab === 'IN_PROGRESS' ? 'Active Tasks' : 'Completed'}
                    </button>
                ))}
            </div>

            {/* Tasks list */}
            <div className="space-y-6">
                {filtered.map((task) => {
                    const doneCount = task.steps.filter(s => s.done).length;
                    const percent = Math.round((doneCount / task.steps.length) * 100);

                    return (
                        <motion.div
                            key={task.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="glass-card p-6"
                        >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                                <div>
                                    <span className="text-xs text-xub-text-muted uppercase tracking-wider">{task.project}</span>
                                    <h2 className="text-lg font-bold font-display text-xub-text mt-0.5">{task.title}</h2>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="text-right">
                                        <p className="text-base font-bold text-xub-teal font-display">{task.payout}</p>
                                        <p className="text-xs text-xub-text-muted">{task.deadline}</p>
                                    </div>
                                    <span className={task.status === 'COMPLETED' ? 'badge-teal' : task.status === 'PENDING_REVIEW' ? 'badge-amber' : 'badge-blue'}>
                                        {task.status.replace('_', ' ')}
                                    </span>
                                </div>
                            </div>

                            {/* Progress bar */}
                            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden mb-6">
                                <div
                                    className="bg-gradient-to-r from-xub-teal to-emerald-400 h-full transition-all duration-300"
                                    style={{ width: `${percent}%` }}
                                />
                            </div>

                            {/* Steps checklist */}
                            <div className="space-y-2 mb-6">
                                <p className="text-xs font-semibold text-xub-text-muted uppercase">Milestone Checklist</p>
                                {task.steps.map((step, idx) => (
                                    <div
                                        key={idx}
                                        onClick={() => toggleStep(task.id, idx)}
                                        className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-xub-border/20 cursor-pointer hover:bg-white/10 transition-colors"
                                    >
                                        {step.done ? (
                                            <CheckCircle2 size={18} className="text-emerald-400 flex-shrink-0" />
                                        ) : (
                                            <Circle size={18} className="text-xub-text-muted flex-shrink-0" />
                                        )}
                                        <span className={`text-sm ${step.done ? 'line-through text-xub-text-muted' : 'text-xub-text'}`}>
                                            {step.text}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* AI Guidance callout */}
                            <div className="p-4 rounded-xl bg-xub-purple/10 border border-xub-purple/20 mb-6 flex items-start gap-3">
                                <FileCode size={18} className="text-xub-purple flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-xs font-semibold text-xub-purple uppercase">AI Architecture Guidance</p>
                                    <p className="text-xs text-xub-text-muted mt-1 leading-relaxed">{task.guidance}</p>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center justify-end gap-3 pt-4 border-t border-xub-border/30">
                                {task.status !== 'COMPLETED' && (
                                    <button
                                        onClick={() => submitForReview(task.id)}
                                        className="btn-primary text-xs py-2.5 px-4 flex items-center gap-2"
                                    >
                                        <Send size={14} /> Submit Deliverable for Escrow Release
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
