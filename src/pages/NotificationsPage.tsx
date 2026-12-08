import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Check, CheckCheck, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../lib/api';
import type { NotificationDto } from '../types';

export default function NotificationsPage() {
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState<NotificationDto[]>([]);
    const [filter, setFilter] = useState<'ALL' | 'UNREAD' | 'URGENT'>('ALL');
    const [loading, setLoading] = useState(true);

    const load = async () => {
        setLoading(true);
        try {
            const res = await api.get('/notifications');
            setNotifications(res.data.data?.notifications || []);
        } catch {
            toast.error('Failed to load notifications');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { load(); }, []);

    const markRead = async (n: NotificationDto) => {
        try {
            if (!n.isRead) {
                await api.post(`/notifications/read/${n.id}`);
                setNotifications((prev) => prev.map((x) => (x.id === n.id ? { ...x, isRead: true } : x)));
            }
            if (n.actionUrl) navigate(n.actionUrl);
        } catch {
            toast.error('Failed to update notification');
        }
    };

    const markAll = async () => {
        try {
            await api.post('/notifications/read-all');
            setNotifications((prev) => prev.map((x) => ({ ...x, isRead: true })));
            toast.success('All notifications marked as read');
        } catch {
            toast.error('Failed to mark all as read');
        }
    };

    const filtered = notifications.filter((n) => {
        if (filter === 'UNREAD') return !n.isRead;
        if (filter === 'URGENT') return n.priority === 'URGENT';
        return true;
    });

    return (
        <div className="space-y-6 animate-fade-in max-w-4xl">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="section-title flex items-center gap-2"><Bell size={22} className="text-xub-teal" /> Notifications Centre</h1>
                    <p className="text-sm text-xub-text-muted mt-1">Prioritized alerts for escrow releases, project reviews, and milestones</p>
                </div>
                <button onClick={markAll} className="btn-outline text-xs py-2 px-4 flex items-center gap-1.5">
                    <CheckCheck size={15} /> Mark All Read
                </button>
            </div>

            <div className="flex gap-2">
                {(['ALL', 'UNREAD', 'URGENT'] as const).map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-[10px] text-xs font-semibold border transition-colors ${filter === f ? 'bg-xub-teal-dim border-xub-teal text-xub-teal' : 'border-white/10 text-xub-text-muted hover:text-white'}`}
                    >
                        {f}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="glass-card p-8 text-center text-sm text-xub-text-muted">Loading notifications...</div>
            ) : filtered.length === 0 ? (
                <div className="glass-card p-10 text-center text-sm text-xub-text-muted">No notifications in this filter.</div>
            ) : (
                <div className="space-y-3">
                    {filtered.map((n) => (
                        <div
                            key={n.id}
                            className={`glass-card p-5 flex items-start justify-between gap-4 ${!n.isRead ? 'border-xub-teal/40' : ''}`}
                        >
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    {n.priority === 'URGENT' && (
                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold rounded bg-xub-red/20 text-xub-red">
                                            <AlertTriangle size={11} /> URGENT
                                        </span>
                                    )}
                                    {n.priority === 'IMPORTANT' && <span className="badge-teal">IMPORTANT</span>}
                                    {!n.isRead && <span className="w-2 h-2 rounded-full bg-xub-teal" />}
                                    <h3 className="font-semibold text-sm text-white">{n.title}</h3>
                                </div>
                                <p className="text-xs text-xub-text-muted">{n.message}</p>
                                <p className="text-[11px] text-xub-text-muted/70 mt-1.5">
                                    {new Date(n.createdAt).toLocaleString()}
                                </p>
                            </div>
                            <button onClick={() => markRead(n)} className="btn-ghost text-xs flex items-center gap-1 flex-shrink-0">
                                <Check size={14} className="text-xub-teal" /> {n.actionUrl ? 'Open' : 'Read'}
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

