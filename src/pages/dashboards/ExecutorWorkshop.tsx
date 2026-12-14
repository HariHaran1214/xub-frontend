import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Wrench, CheckCircle2, Circle, Clock, DollarSign, Star, TrendingUp, ArrowRight } from 'lucide-react';

interface MockTask {
    id: number;
    projectName: string;
    title: string;
    steps: string[];
    completedSteps: number;
    status: string;
    aiGuidance: string;
}

const mockTasks: MockTask[] = [
    {
        id: 1, projectName: 'GreenEV Fleet Management', title: 'Build Vehicle Tracking Module',
        steps: ['Set up WebSocket connection', 'Create map component', 'Integrate GPS API', 'Add real-time updates'],
        completedSteps: 2, status: 'IN_PROGRESS', aiGuidance: 'Use Leaflet.js for map rendering.'
    },
    {
        id: 2, projectName: 'GreenEV Fleet Management', title: 'API Authentication Layer',
        steps: ['Implement JWT middleware', 'Add refresh token rotation', 'Write auth tests'],
        completedSteps: 3, status: 'COMPLETED', aiGuidance: 'Follow OWASP best practices.'
    },
];

export default function ExecutorWorkshop() {
    const [tasks] = useState(mockTasks);
    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="section-title">Executor Workshop</h1>
                    <p className="text-xub-text-muted mt-1">AI-guided task management workspace</p>
                </div>
                <Link to="/dashboard/executor/tasks" className="btn-primary flex items-center gap-2 self-start sm:self-auto">
                    <Wrench size={16} /> Open Task Workspace
                </Link>
            </div>

            <div className="grid sm:grid-cols-4 gap-4">
                {[
                    { icon: <DollarSign size={20} className="text-xub-teal" />, val: '₹4,50,000', label: 'Total Earnings', to: '/dashboard/executor/earnings' },
                    { icon: <TrendingUp size={20} className="text-xub-purple" />, val: '₹1,20,000', label: 'This Month', to: '/dashboard/executor/earnings' },
                    { icon: <CheckCircle2 size={20} className="text-xub-amber" />, val: '7', label: 'Projects Done', to: '/dashboard/executor/tasks' },
                    { icon: <Star size={20} className="text-xub-blue" />, val: '4.8', label: 'Rating', to: '/dashboard/profile' },
                ].map((s, i) => (
                    <Link to={s.to} key={i} className="stat-card hover:border-xub-teal/40 transition-colors">
                        {s.icon}
                        <p className="text-xl font-bold mt-2">{s.val}</p>
                        <p className="text-xs text-xub-text-muted">{s.label}</p>
                    </Link>
                ))}
            </div>

            <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold font-display">Active Task Board</h2>
                    <Link to="/dashboard/executor/tasks" className="btn-ghost text-xs border border-xub-border/30 flex items-center gap-1">
                        View All <ArrowRight size={13} />
                    </Link>
                </div>

                <div className="space-y-4">
                    {tasks.map((task) => {
                        const pct = task.steps.length > 0 ? (task.completedSteps / task.steps.length) * 100 : 0;
                        return (
                            <motion.div key={task.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-6">
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <p className="text-xs text-xub-text-muted mb-1">{task.projectName}</p>
                                        <h3 className="text-lg font-semibold flex items-center gap-2">
                                            <Wrench size={18} className="text-xub-amber" /> {task.title}
                                        </h3>
                                    </div>
                                    <span className={`badge ${task.status === 'COMPLETED' ? 'badge-teal' : 'badge-amber'}`}>{task.status.replace('_', ' ')}</span>
                                </div>
                                <div className="mb-4">
                                    <div className="flex justify-between text-xs text-xub-text-muted mb-1">
                                        <span>{task.completedSteps}/{task.steps.length} steps</span>
                                        <span>{Math.round(pct)}%</span>
                                    </div>
                                    <div className="h-2 bg-xub-bg rounded-full overflow-hidden">
                                        <div className="h-full bg-gradient-to-r from-xub-teal to-emerald-400 rounded-full" style={{ width: `${pct}%` }} />
                                    </div>
                                </div>
                                <div className="space-y-2 mb-4">
                                    {task.steps.map((step, i) => (
                                        <div key={i} className={`flex items-center gap-3 text-sm ${i < task.completedSteps ? 'text-xub-text-muted line-through' : ''}`}>
                                            {i < task.completedSteps ? <CheckCircle2 size={16} className="text-xub-teal" /> :
                                                i === task.completedSteps && task.status === 'IN_PROGRESS' ? <Clock size={16} className="text-xub-amber" /> :
                                                    <Circle size={16} className="text-xub-border" />}
                                            {step}
                                        </div>
                                    ))}
                                </div>
                                <div className="p-3 rounded-xl bg-xub-teal-dim/50 border border-xub-teal/10 mb-4">
                                    <p className="text-xs font-medium text-xub-teal mb-1">🤖 AI Guidance</p>
                                    <p className="text-xs text-xub-text-muted">{task.aiGuidance}</p>
                                </div>
                                <div className="flex justify-end pt-3 border-t border-xub-border/30">
                                    <Link to="/dashboard/executor/tasks" className="btn-primary text-xs py-2 px-3 flex items-center gap-1.5">
                                        Open Milestone Checklist <ArrowRight size={13} />
                                    </Link>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
