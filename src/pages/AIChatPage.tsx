import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User, Plus, Share2, MessageSquare } from 'lucide-react';
import toast from 'react-hot-toast';

interface ChatMessage { role: 'user' | 'assistant'; content: string; }

const sampleResponses = [
    "Based on my analysis of the CleanTech sector, your EV fleet management concept addresses a growing market gap. The Indian EV fleet market is projected to reach $7.4B by 2027. Key differentiators should include:\n\n1. **Real-time route optimization** using ML models\n2. **Battery health prediction** for fleet managers\n3. **Carbon credit tracking** for ESG compliance\n\nWould you like me to dive deeper into any of these areas?",
    "Here's a competitive landscape analysis:\n\n| Company | Focus | Funding | Gap |\n|---------|-------|---------|-----|\n| ChargeZone | Charging infra | $50M | No fleet mgmt |\n| Lithium Urban | Fleet ops | $30M | No AI |\n| SmartE | Last-mile | $15M | Limited scope |\n\nYour opportunity lies in the **AI-driven optimization** layer that none of these players offer comprehensively.",
];

export default function AIChatPage() {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const endRef = useRef<HTMLDivElement>(null);

    useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

    const sendMessage = () => {
        if (!input.trim()) return;
        const userMsg: ChatMessage = { role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);
        setTimeout(() => {
            const resp = sampleResponses[messages.length % sampleResponses.length];
            setMessages(prev => [...prev, { role: 'assistant', content: resp }]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="flex flex-col h-[calc(100vh-8rem)] animate-fade-in">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h1 className="section-title flex items-center gap-2"><Bot size={24} className="text-xub-teal" /> AI R&D Chat</h1>
                    <p className="text-xub-text-muted text-sm">Research and develop your ideas with AI assistance</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => {
                            setMessages([]);
                            setInput('');
                            toast.success('Started a new conversation');
                        }}
                        className="btn-ghost flex items-center gap-2 text-sm"
                    >
                        <Plus size={16} /> New
                    </button>
                    <button
                        onClick={() => {
                            navigator.clipboard?.writeText?.(window.location.href);
                            toast.success('Chat link copied to clipboard!');
                        }}
                        className="btn-ghost flex items-center gap-2 text-sm"
                    >
                        <Share2 size={16} /> Share
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                {messages.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full text-center">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-xub-teal to-xub-purple flex items-center justify-center mb-6">
                            <MessageSquare size={32} className="text-white" />
                        </div>
                        <h2 className="text-xl font-semibold mb-2">Start a Conversation</h2>
                        <p className="text-sm text-xub-text-muted max-w-md mb-6">Ask about market research, competitive analysis, technical feasibility, or development planning.</p>
                        <div className="grid sm:grid-cols-2 gap-3 max-w-lg">
                            {['Analyze the market for my project idea', 'Who are my competitors in CleanTech?', 'Help me create a technical roadmap', 'What funding strategies should I consider?'].map(q => (
                                <button key={q} onClick={() => { setInput(q); }} className="text-left text-sm p-3 rounded-xl border border-xub-border/30 text-xub-text-muted hover:text-xub-teal hover:border-xub-teal/30 transition-colors">
                                    {q}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
                {messages.map((msg, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                        {msg.role === 'assistant' && (
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-xub-teal to-emerald-400 flex items-center justify-center flex-shrink-0 mt-1">
                                <Bot size={16} className="text-black" />
                            </div>
                        )}
                        <div className={`max-w-[75%] p-4 rounded-2xl text-sm whitespace-pre-wrap ${msg.role === 'user' ? 'bg-xub-teal text-black rounded-br-md' : 'glass-card rounded-bl-md'
                            }`}>
                            {msg.content}
                        </div>
                        {msg.role === 'user' && (
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-xub-purple to-violet-400 flex items-center justify-center flex-shrink-0 mt-1">
                                <User size={16} className="text-white" />
                            </div>
                        )}
                    </motion.div>
                ))}
                {isTyping && (
                    <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-xub-teal to-emerald-400 flex items-center justify-center flex-shrink-0">
                            <Bot size={16} className="text-black" />
                        </div>
                        <div className="glass-card p-4 rounded-2xl rounded-bl-md">
                            <div className="flex gap-1.5">
                                <div className="w-2 h-2 bg-xub-teal rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                <div className="w-2 h-2 bg-xub-teal rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                <div className="w-2 h-2 bg-xub-teal rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                            </div>
                        </div>
                    </div>
                )}
                <div ref={endRef} />
            </div>

            <div className="mt-4 flex gap-3">
                <input value={input} onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                    className="input-field flex-1" placeholder="Ask anything about your project..." />
                <button onClick={sendMessage} disabled={!input.trim()} className="btn-primary px-5 disabled:opacity-50">
                    <Send size={18} />
                </button>
            </div>
        </div>
    );
}
