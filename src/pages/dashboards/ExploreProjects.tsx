import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, ExternalLink, Brain, TrendingUp, Shield } from 'lucide-react';
import type { ProjectDto } from '../../types';
import toast from 'react-hot-toast';

const allProjects: ProjectDto[] = [
    { id: 1, title: 'GreenEV Fleet Management', sector: 'CleanTech', description: 'AI-powered fleet management for electric vehicle operators with real-time route optimization and battery health prediction.', fundRequired: 500000000, status: 'APPROVED', aiScore: 87, aiSummary: 'High market potential with strong competitive advantage', expertScore: 82, expertNotes: null, ideatorName: 'Priya Sharma', ideatorId: 2, teamCount: 3, riskLevel: 'Low', roiPotential: 'Very High', createdAt: '2025-01-15T10:00:00Z' },
    { id: 2, title: 'MedAI Diagnostics', sector: 'HealthTech', description: 'Deep learning platform for early disease detection using medical imaging and patient health records.', fundRequired: 300000000, status: 'APPROVED', aiScore: 92, aiSummary: 'Exceptional innovation with regulatory moat', expertScore: 90, expertNotes: null, ideatorName: 'Rahul Menon', ideatorId: 3, teamCount: 4, riskLevel: 'Low', roiPotential: 'Very High', createdAt: '2025-01-20T10:00:00Z' },
    { id: 3, title: 'AgroSense IoT', sector: 'AgriTech', description: 'Smart sensors for precision agriculture yield optimization using satellite imagery and weather data.', fundRequired: 200000000, status: 'APPROVED', aiScore: 75, aiSummary: 'Good sector potential with moderate barriers', expertScore: 70, expertNotes: null, ideatorName: 'Deepa Jain', ideatorId: 4, teamCount: 2, riskLevel: 'Medium', roiPotential: 'High', createdAt: '2025-02-01T10:00:00Z' },
    { id: 4, title: 'FinLit Gamified Learning', sector: 'FinTech', description: 'Gamified financial literacy platform targeting Gen-Z with real-time market simulations.', fundRequired: 150000000, status: 'APPROVED', aiScore: 80, aiSummary: 'Unique positioning in underserved segment', expertScore: 78, expertNotes: null, ideatorName: 'Karan Patel', ideatorId: 5, teamCount: 3, riskLevel: 'Medium', roiPotential: 'High', createdAt: '2025-02-10T10:00:00Z' },
    { id: 5, title: 'SmartPark IoT', sector: 'IoT', description: 'AI-driven smart parking solution for Tier-1 cities with real-time spot detection and payment integration.', fundRequired: 250000000, status: 'APPROVED', aiScore: 72, aiSummary: 'Competitive space but strong tech differentiator', expertScore: 68, expertNotes: null, ideatorName: 'Neha Gupta', ideatorId: 6, teamCount: 2, riskLevel: 'Medium', roiPotential: 'Moderate', createdAt: '2025-02-15T10:00:00Z' },
    { id: 6, title: 'EduVerse AR Platform', sector: 'EdTech', description: 'Augmented reality learning platform making complex STEM subjects interactive for K-12 students.', fundRequired: 180000000, status: 'APPROVED', aiScore: 85, aiSummary: 'High engagement potential with growing AR market', expertScore: 82, expertNotes: null, ideatorName: 'Vikram Singh', ideatorId: 7, teamCount: 4, riskLevel: 'Low', roiPotential: 'High', createdAt: '2025-02-20T10:00:00Z' },
];

const sectors = ['All', 'CleanTech', 'HealthTech', 'AgriTech', 'FinTech', 'IoT', 'EdTech'];

export default function ExploreProjects() {
    const [search, setSearch] = useState('');
    const [selectedSector, setSelectedSector] = useState('All');

    const filtered = allProjects.filter((p) => {
        const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.sector.toLowerCase().includes(search.toLowerCase());
        const matchSector = selectedSector === 'All' || p.sector === selectedSector;
        return matchSearch && matchSector;
    });

    const scoreColor = (score: number | null) => (score || 0) >= 80 ? 'text-emerald-400' : (score || 0) >= 60 ? 'text-xub-amber' : 'text-xub-red';

    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h1 className="section-title">Explore Projects</h1>
                <p className="text-xub-text-muted mt-1">Discover AI-vetted investment opportunities</p>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-xub-text-muted" />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="input-field pl-11 w-full"
                        placeholder="Search projects by name or sector..."
                    />
                </div>
                <div className="flex gap-2 flex-wrap">
                    {sectors.map((s) => (
                        <button
                            key={s}
                            onClick={() => setSelectedSector(s)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${selectedSector === s
                                ? 'bg-xub-teal text-black'
                                : 'bg-white/5 text-xub-text-muted hover:text-xub-text hover:bg-white/10'
                            }`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            {/* Projects Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((project, i) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="glass-card-hover p-5"
                    >
                        <div className="flex items-start justify-between mb-3">
                            <div>
                                <h3 className="font-semibold text-lg">{project.title}</h3>
                                <span className="badge-teal">{project.sector}</span>
                            </div>
                            <div className="text-right">
                                <p className={`text-2xl font-bold ${scoreColor(project.aiScore)}`}>{project.aiScore}</p>
                                <p className="text-xs text-xub-text-muted">AI Score</p>
                            </div>
                        </div>
                        <p className="text-sm text-xub-text-muted mb-4 line-clamp-2">{project.description}</p>
                        <div className="flex items-center justify-between text-sm mb-4">
                            <div>
                                <span className="text-xub-text-muted">Fund: </span>
                                <span className="font-semibold text-xub-teal">₹{(project.fundRequired / 100).toLocaleString('en-IN')}</span>
                            </div>
                            <span className={`badge ${project.riskLevel === 'Low' ? 'badge-teal' : project.riskLevel === 'Medium' ? 'badge-amber' : 'bg-red-500/15 text-xub-red'}`}>
                                {project.riskLevel} Risk
                            </span>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-xub-text-muted mb-4">
                            <span className="flex items-center gap-1"><Brain size={12} /> AI: {project.aiScore}/100</span>
                            <span className="flex items-center gap-1"><Shield size={12} /> Expert: {project.expertScore}/100</span>
                            <span className="flex items-center gap-1"><TrendingUp size={12} /> {project.roiPotential}</span>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-xub-border/30">
                            <span className="text-xs text-xub-text-muted">by {project.ideatorName}</span>
                            <button onClick={() => toast.success(`Investment interest recorded for ${project.title}`)} className="btn-primary text-xs px-4 py-2 flex items-center gap-1">
                                Invest <ExternalLink size={12} />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="text-center py-16 text-xub-text-muted">
                    <Filter size={48} className="mx-auto mb-4 opacity-30" />
                    <p className="text-lg font-medium">No projects match your filters</p>
                    <p className="text-sm mt-1">Try adjusting your search or sector filter</p>
                </div>
            )}
        </div>
    );
}
