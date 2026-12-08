import { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Send, Bot, User, Plus, Share2, MessageSquare, Paperclip,
    FolderKanban, CheckCircle2, Sparkles, FileText
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../lib/api';
import { useAuthStore } from '../store/authStore';
import type { AiChatMessage, AiChatSession, ProjectDto } from '../types';

export default function AIChatPage() {
    const { user } = useAuthStore();
    const [searchParams] = useSearchParams();
    const initialProjectId = searchParams.get('projectId') ? Number(searchParams.get('projectId')) : null;
    const initialQuery = searchParams.get('q') || '';
    const initialType = (searchParams.get('type') as 'RESEARCH' | 'DEVELOPMENT') || 'RESEARCH';

    const [sessions, setSessions] = useState<AiChatSession[]>([]);
    const [sharedSessions, setSharedSessions] = useState<any[]>([]);
    const [projects, setProjects] = useState<ProjectDto[]>([]);
    const [activeSessionId, setActiveSessionId] = useState<number | null>(null);
    const [selectedProjectId, setSelectedProjectId] = useState<number | null>(initialProjectId);
    const [sessionType, setSessionType] = useState<'RESEARCH' | 'DEVELOPMENT'>(initialType);
    const [messages, setMessages] = useState<AiChatMessage[]>([]);
    const [input, setInput] = useState(initialQuery);
    const [attachmentInfo, setAttachmentInfo] = useState<{ name: string; url: string } | null>(null);
    const [isTyping, setIsTyping] = useState(false);
    const [uploading, setUploading] = useState(false);

    const endRef = useRef<HTMLDivElement>(null);
    const fileRef = useRef<HTMLInputElement>(null);

    const loadSessions = async () => {
        try {
            const res = await api.get('/ai/sessions');
            setSessions(res.data.data || []);
        } catch {
            // ignore
        }
        if (user?.role === 'EXPERT') {
            try {
                const sharedRes = await api.get('/expert/ai-sessions/shared');
                setSharedSessions(sharedRes.data.data || []);
            } catch {
                // ignore
            }
        }
    };

    const loadProjects = async () => {
        try {
            if (user?.role === 'IDEATOR') {
                const res = await api.get('/ideator/project/active');
                setProjects(res.data.data || []);
            } else {
                const res = await api.get('/projects/search');
                setProjects(res.data.data || []);
            }
        } catch {
            // ignore
        }
    };

    useEffect(() => {
        loadSessions();
        loadProjects();
    }, [user?.role]);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const openSession = async (session: AiChatSession) => {
        setActiveSessionId(session.id);
        setSessionType((session.sessionType as 'RESEARCH' | 'DEVELOPMENT') || 'RESEARCH');
        if (session.projectId) setSelectedProjectId(session.projectId);
        try {
            const res = await api.get(`/ai/sessions/${session.id}/messages`);
            setMessages(res.data.data || []);
        } catch {
            toast.error('Failed to load chat history');
        }
    };

    const startNewChat = () => {
        setActiveSessionId(null);
        setMessages([]);
        setAttachmentInfo(null);
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploading(true);
        try {
            const form = new FormData();
            form.append('file', file);
            form.append('category', 'ai-attachments');
            if (selectedProjectId) form.append('projectId', String(selectedProjectId));
            const res = await api.post('/files/upload', form, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            setAttachmentInfo({ name: res.data.data.originalFilename, url: res.data.data.url });
            toast.success(`Attached ${res.data.data.originalFilename}`);
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'File upload failed');
        } finally {
            setUploading(false);
        }
    };

    const sendMessage = async (overrideText?: string) => {
        const text = (overrideText ?? input).trim();
        if (!text || isTyping) return;

        const displayMsg = attachmentInfo ? `${text}\n[Attached: ${attachmentInfo.name}]` : text;
        setMessages((prev) => [...prev, { role: 'user', content: displayMsg }]);
        if (!overrideText) setInput('');
        setIsTyping(true);

        try {
            const res = await api.post('/ai/chat', {
                sessionId: activeSessionId,
                projectId: selectedProjectId,
                message: text,
                sessionType,
                attachmentContext: attachmentInfo ? `Attached document: ${attachmentInfo.name} (${attachmentInfo.url})` : undefined,
            });
            const data = res.data.data;
            setActiveSessionId(data.sessionId);
            setAttachmentInfo(null);
            setMessages((prev) => [...prev, { role: 'assistant', content: data.response }]);
            loadSessions();
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Failed to get AI response');
        } finally {
            setIsTyping(false);
        }
    };

    const shareToExpert = async () => {
        if (!activeSessionId) {
            toast.error('Start a conversation first before sharing with an expert');
            return;
        }
        try {
            await api.post(`/ai/session/share?sessionId=${activeSessionId}`);
            toast.success('Session shared with XUB Expert Validators!');
            loadSessions();
        } catch {
            toast.error('Could not share session');
        }
    };

    const activeProject = projects.find((p) => p.id === selectedProjectId);

    return (
        <div className="grid lg:grid-cols-12 gap-5 h-[calc(100vh-8rem)] animate-fade-in">
            {/* Screen 02b Left Sidebar: Your Projects + Chat History */}
            <div className="lg:col-span-3 glass-card p-4 flex flex-col overflow-hidden">
                <button onClick={startNewChat} className="btn-primary w-full flex items-center justify-center gap-2 text-sm py-2.5 mb-4">
                    <Plus size={16} /> New Chat
                </button>

                {/* Your Projects */}
                <div className="mb-4">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-xub-text-muted flex items-center gap-1.5 mb-2">
                        <FolderKanban size={13} className="text-xub-teal" /> Your Projects (Shared Memory)
                    </label>
                    <select
                        value={selectedProjectId ?? ''}
                        onChange={(e) => setSelectedProjectId(e.target.value ? Number(e.target.value) : null)}
                        className="input-field text-xs py-2"
                    >
                        <option value="">General Workspace</option>
                        {projects.map((p) => (
                            <option key={p.id} value={p.id}>{p.title}</option>
                        ))}
                    </select>
                </div>

                {/* Research vs Development Templates */}
                <div className="mb-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-xub-text-muted mb-2">Session Mode</p>
                    <div className="grid grid-cols-2 gap-1.5">
                        {(['RESEARCH', 'DEVELOPMENT'] as const).map((t) => (
                            <button
                                key={t}
                                onClick={() => setSessionType(t)}
                                className={`text-xs py-2 rounded-[8px] font-medium border transition-colors ${sessionType === t ? 'bg-xub-teal-dim border-xub-teal text-xub-teal' : 'border-white/10 text-xub-text-muted hover:text-white'}`}
                            >
                                {t === 'RESEARCH' ? 'Research' : 'Project Dev'}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Chat History */}
                <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-xub-text-muted mb-2">Chat History</p>
                    {sessions.length === 0 ? (
                        <p className="text-xs text-xub-text-muted py-3">No saved threads yet.</p>
                    ) : (
                        sessions.map((s) => (
                            <button
                                key={s.id}
                                onClick={() => openSession(s)}
                                className={`w-full text-left p-2.5 rounded-[10px] border transition-colors ${activeSessionId === s.id ? 'bg-xub-teal-dim border-xub-teal/50 text-white' : 'border-transparent hover:bg-white/5 text-xub-text-muted'}`}
                            >
                                <p className="text-xs font-medium truncate text-white">{s.title}</p>
                                <div className="flex items-center justify-between text-[10px] text-xub-text-muted mt-1">
                                    <span>{s.sessionType}</span>
                                    {s.sharedWithExpert && <span className="text-xub-teal">Shared</span>}
                                </div>
                            </button>
                        ))
                    )}

                    {user?.role === 'EXPERT' && sharedSessions.length > 0 && (
                        <div className="pt-3 mt-3 border-t border-white/10">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-xub-teal mb-2">Shared With Expert</p>
                            {sharedSessions.map((ss) => (
                                <button
                                    key={ss.id}
                                    onClick={() => openSession(ss)}
                                    className="w-full text-left p-2 rounded-[8px] hover:bg-white/5 text-xs text-xub-text-muted"
                                >
                                    <p className="font-medium text-white truncate">{ss.title}</p>
                                    <p className="text-[10px]">by {ss.userName} · {ss.projectTitle}</p>
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Bottom Project Status Indicator (Screen 02b) */}
                {activeProject && (
                    <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                        <span className="text-xub-text-muted">Project Status</span>
                        <span className="badge-teal">{activeProject.status}</span>
                    </div>
                )}
            </div>

            {/* Main AI Conversation Panel */}
            <div className="lg:col-span-9 flex flex-col glass-card p-5 overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10 mb-4">
                    <div>
                        <h1 className="section-title flex items-center gap-2 text-xl">
                            <Bot size={22} className="text-xub-teal" />
                            XUB AI — {sessionType === 'RESEARCH' ? 'Research & Hybrid Evaluation' : 'Project Development Guidelines'}
                        </h1>
                        <p className="text-xs text-xub-text-muted mt-0.5">
                            {activeProject ? `Context locked to ${activeProject.title} (${activeProject.sector})` : 'Shared memory across Research & Project Development threads'}
                        </p>
                    </div>
                    <button onClick={shareToExpert} className="btn-outline text-xs py-2 px-4 flex items-center gap-1.5">
                        <Share2 size={14} /> Share Session to Expert
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                    {messages.length === 0 && (
                        <div className="flex flex-col items-center justify-center h-full text-center py-6">
                            <div className="w-16 h-16 rounded-[12px] bg-xub-teal-dim border border-xub-teal/30 flex items-center justify-center mb-4">
                                <MessageSquare size={28} className="text-xub-teal" />
                            </div>
                            <h2 className="text-xl font-semibold mb-2">Collab Research & Execution AI</h2>
                            <p className="text-sm text-xub-text-muted max-w-md mb-6">
                                Ask questions, hybrid-evaluate projects, attach PDF/image specs, or collaborate on expert R&D guidelines.
                            </p>
                            <div className="grid sm:grid-cols-2 gap-3 max-w-xl w-full">
                                {[
                                    'Evaluate market viability and risk factors for this project',
                                    'Generate a 3-milestone 70/30 escrow execution roadmap',
                                    'Analyze competitive differentiation in CleanTech / HealthTech',
                                    'Outline technical architecture & testing requirements',
                                ].map((q) => (
                                    <button
                                        key={q}
                                        onClick={() => sendMessage(q)}
                                        className="text-left text-xs p-3.5 rounded-[12px] border border-white/10 text-xub-text-muted hover:text-xub-teal hover:border-xub-teal/40 transition-colors flex items-start gap-2"
                                    >
                                        <Sparkles size={14} className="text-xub-teal flex-shrink-0 mt-0.5" />
                                        <span>{q}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {messages.map((msg, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}
                        >
                            {msg.role === 'assistant' && (
                                <div className="w-8 h-8 rounded-[10px] bg-xub-teal text-xub-bg flex items-center justify-center flex-shrink-0 mt-1">
                                    <Bot size={16} />
                                </div>
                            )}
                            <div
                                className={`max-w-[78%] p-4 rounded-[12px] text-sm whitespace-pre-wrap leading-relaxed ${
                                    msg.role === 'user'
                                        ? 'bg-xub-teal text-xub-bg font-medium'
                                        : 'bg-xub-surface border border-white/10 text-white'
                                }`}
                            >
                                {msg.content}
                            </div>
                            {msg.role === 'user' && (
                                <div className="w-8 h-8 rounded-[10px] bg-white/10 text-white flex items-center justify-center flex-shrink-0 mt-1">
                                    <User size={16} />
                                </div>
                            )}
                        </motion.div>
                    ))}

                    {isTyping && (
                        <div className="flex gap-3">
                            <div className="w-8 h-8 rounded-[10px] bg-xub-teal text-xub-bg flex items-center justify-center">
                                <Bot size={16} />
                            </div>
                            <div className="bg-xub-surface border border-white/10 p-4 rounded-[12px] flex gap-1.5 items-center">
                                <div className="w-2 h-2 bg-xub-teal rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                <div className="w-2 h-2 bg-xub-teal rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                <div className="w-2 h-2 bg-xub-teal rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                            </div>
                        </div>
                    )}
                    <div ref={endRef} />
                </div>

                {attachmentInfo && (
                    <div className="mt-3 px-3 py-2 rounded-[10px] bg-xub-teal-dim border border-xub-teal/30 flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2 text-xub-teal">
                            <FileText size={14} /> Attached: {attachmentInfo.name} <CheckCircle2 size={13} />
                        </span>
                        <button onClick={() => setAttachmentInfo(null)} className="text-xub-text-muted hover:text-white">Remove</button>
                    </div>
                )}

                <div className="mt-4 flex gap-2.5">
                    <input
                        ref={fileRef}
                        type="file"
                        accept=".pdf,.png,.jpg,.jpeg,.docx,.txt"
                        onChange={handleFileUpload}
                        className="hidden"
                    />
                    <button
                        type="button"
                        onClick={() => fileRef.current?.click()}
                        disabled={uploading}
                        className="btn-ghost border border-white/10 px-3.5"
                        title="Attach Image or PDF"
                    >
                        <Paperclip size={18} />
                    </button>
                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                        className="input-field flex-1"
                        placeholder="Ask a question, evaluate a project, or request guidelines..."
                    />
                    <button
                        onClick={() => sendMessage()}
                        disabled={!input.trim() || isTyping}
                        className="btn-primary px-5"
                    >
                        <Send size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}
