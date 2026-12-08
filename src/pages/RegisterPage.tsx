import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, User, Phone, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import Navbar from '../components/layout/Navbar';
import type { UserRole } from '../types';

const roleLabels: Record<UserRole, string> = {
    INVESTOR: 'Investor',
    IDEATOR: 'Ideator',
    EXECUTOR: 'Executor',
    EXPERT: 'Expert Validator (OSR)',
};

const sectorsList = ['CleanTech', 'HealthTech', 'FinTech', 'AgriTech', 'EdTech', 'AI/ML', 'IoT', 'DeepTech'];

export default function RegisterPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { register, isLoading } = useAuthStore();

    const initialRole = (searchParams.get('role') as UserRole) || 'INVESTOR';
    const nextUrl = searchParams.get('next');

    const [step, setStep] = useState<1 | 2>(1);
    const [role, setRole] = useState<UserRole>(initialRole);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [acceptedTerms, setAcceptedTerms] = useState(true);
    const [showPassword, setShowPassword] = useState(false);

    // Step 2 role-specific fields
    const [bio, setBio] = useState('');
    const [sectorExpertise, setSectorExpertise] = useState('CleanTech');
    const [ideaStage, setIdeaStage] = useState('CONCEPT');
    const [specialization, setSpecialization] = useState('CleanTech');
    const [experienceLevel, setExperienceLevel] = useState('MID_LEVEL');
    const [portfolioUrl, setPortfolioUrl] = useState('');
    const [skillsInput, setSkillsInput] = useState('React, TypeScript, Spring Boot, PostgreSQL');
    const [investmentRange, setInvestmentRange] = useState('₹5L - ₹25L');
    const [selectedSectors, setSelectedSectors] = useState<string[]>(['CleanTech', 'HealthTech']);

    const toggleSector = (s: string) => {
        setSelectedSectors((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
    };

    const handleNext = (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }
        if (!acceptedTerms) {
            toast.error('Please accept the Terms of Service');
            return;
        }
        setStep(2);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const skills = skillsInput
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean);

            await register({
                name,
                email,
                password,
                role,
                phone: phone || undefined,
                bio: bio || undefined,
                sectorExpertise: role === 'IDEATOR' || role === 'EXECUTOR' ? sectorExpertise : undefined,
                ideaStage: role === 'IDEATOR' ? ideaStage : undefined,
                specialization: role === 'EXPERT' ? specialization : undefined,
                experienceLevel: role === 'EXECUTOR' ? experienceLevel : undefined,
                portfolioUrl: role === 'EXECUTOR' ? portfolioUrl : undefined,
                investmentRange: role === 'INVESTOR' ? investmentRange : undefined,
                sectorsOfInterest: role === 'INVESTOR' ? selectedSectors : undefined,
                skills: role === 'EXECUTOR' ? skills : undefined,
            });
            toast.success('Account created! Welcome to XUB.');
            navigate(nextUrl || `/dashboard/${role.toLowerCase()}`);
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="min-h-screen bg-xub-bg">
            <Navbar />
            <div className="flex items-center justify-center min-h-screen px-4 pt-24 pb-12">
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg">
                    <div className="glass-card p-8">
                        <div className="flex items-center justify-between mb-6">
                            <Link to="/choose-path" className="inline-flex items-center gap-2 text-xub-text-muted hover:text-white text-sm">
                                <ArrowLeft size={16} /> Change role
                            </Link>
                            <span className="text-xs font-semibold text-xub-teal">Step {step} of 2</span>
                        </div>

                        <div className="mb-6">
                            <h1 className="text-3xl font-bold font-display mb-1">Create Account</h1>
                            <p className="text-sm text-xub-text-muted">
                                Onboarding as <span className="text-xub-teal font-semibold">{roleLabels[role]}</span>
                            </p>
                        </div>

                        {step === 1 ? (
                            <form onSubmit={handleNext} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-medium text-xub-text-muted mb-1.5">Role</label>
                                    <select value={role} onChange={(e) => setRole(e.target.value as UserRole)} className="input-field">
                                        {Object.entries(roleLabels).map(([k, v]) => (
                                            <option key={k} value={k}>{v}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-xub-text-muted mb-1.5">Full Name</label>
                                    <div className="relative">
                                        <User size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-xub-text-muted" />
                                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-field pl-11" placeholder="Priya Sharma" required />
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-medium text-xub-text-muted mb-1.5">Email</label>
                                        <div className="relative">
                                            <Mail size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-xub-text-muted" />
                                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field pl-11" placeholder="you@domain.com" required />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-xub-text-muted mb-1.5">Mobile Number</label>
                                        <div className="relative">
                                            <Phone size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-xub-text-muted" />
                                            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="input-field pl-11" placeholder="+91 98765 43210" />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-medium text-xub-text-muted mb-1.5">Password</label>
                                        <div className="relative">
                                            <Lock size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-xub-text-muted" />
                                            <input
                                                type={showPassword ? 'text' : 'password'}
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                className="input-field pl-11 pr-10"
                                                placeholder="Min. 8 chars"
                                                minLength={8}
                                                required
                                            />
                                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-xub-text-muted">
                                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                            </button>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-xub-text-muted mb-1.5">Confirm Password</label>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            className="input-field"
                                            placeholder="Re-enter password"
                                            minLength={8}
                                            required
                                        />
                                    </div>
                                </div>

                                <label className="flex items-center gap-2.5 text-xs text-xub-text-muted pt-1 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={acceptedTerms}
                                        onChange={(e) => setAcceptedTerms(e.target.checked)}
                                        className="accent-xub-teal w-4 h-4 rounded"
                                    />
                                    I agree to XUB's Terms of Service, Escrow Rules, and DPDP Privacy Policy.
                                </label>

                                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 mt-2">
                                    Continue to Role Profile <ArrowRight size={17} />
                                </button>
                            </form>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                {role === 'INVESTOR' && (
                                    <>
                                        <div>
                                            <label className="block text-xs font-medium text-xub-text-muted mb-1.5">Target Investment Range</label>
                                            <select value={investmentRange} onChange={(e) => setInvestmentRange(e.target.value)} className="input-field">
                                                <option value="₹1L - ₹5L">₹1L - ₹5L</option>
                                                <option value="₹5L - ₹25L">₹5L - ₹25L</option>
                                                <option value="₹25L - ₹1Cr">₹25L - ₹1Cr</option>
                                                <option value="₹1Cr+">₹1Cr+</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-xub-text-muted mb-2">Sectors of Interest</label>
                                            <div className="flex flex-wrap gap-2">
                                                {sectorsList.map((s) => (
                                                    <button
                                                        type="button"
                                                        key={s}
                                                        onClick={() => toggleSector(s)}
                                                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${selectedSectors.includes(s) ? 'bg-xub-teal-dim border-xub-teal text-xub-teal' : 'border-white/15 text-xub-text-muted'}`}
                                                    >
                                                        {s}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </>
                                )}

                                {role === 'IDEATOR' && (
                                    <>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-medium text-xub-text-muted mb-1.5">Domain Expertise</label>
                                                <select value={sectorExpertise} onChange={(e) => setSectorExpertise(e.target.value)} className="input-field">
                                                    {sectorsList.map((s) => <option key={s} value={s}>{s}</option>)}
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-xub-text-muted mb-1.5">Idea Stage</label>
                                                <select value={ideaStage} onChange={(e) => setIdeaStage(e.target.value)} className="input-field">
                                                    <option value="CONCEPT">Concept / Research</option>
                                                    <option value="PROTOTYPE">Early Prototype</option>
                                                    <option value="MVP">MVP Built</option>
                                                    <option value="PILOT">Live Pilot</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-xub-text-muted mb-1.5">Founder Bio</label>
                                            <textarea value={bio} onChange={(e) => setBio(e.target.value)} className="input-field min-h-[85px]" placeholder="Tell investors and experts about your background..." />
                                        </div>
                                    </>
                                )}

                                {role === 'EXECUTOR' && (
                                    <>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-medium text-xub-text-muted mb-1.5">Experience Level</label>
                                                <select value={experienceLevel} onChange={(e) => setExperienceLevel(e.target.value)} className="input-field">
                                                    <option value="STUDENT">Student / Graduate</option>
                                                    <option value="JUNIOR">Junior (0–2 yrs)</option>
                                                    <option value="MID_LEVEL">Mid-Level (2–5 yrs)</option>
                                                    <option value="SENIOR">Senior (5+ yrs)</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-xub-text-muted mb-1.5">Preferred Sector</label>
                                                <select value={sectorExpertise} onChange={(e) => setSectorExpertise(e.target.value)} className="input-field">
                                                    {sectorsList.map((s) => <option key={s} value={s}>{s}</option>)}
                                                </select>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-xub-text-muted mb-1.5">Skills (comma separated)</label>
                                            <input value={skillsInput} onChange={(e) => setSkillsInput(e.target.value)} className="input-field" placeholder="React, TypeScript, Python, AWS" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-xub-text-muted mb-1.5">Portfolio / GitHub URL</label>
                                            <input type="url" value={portfolioUrl} onChange={(e) => setPortfolioUrl(e.target.value)} className="input-field" placeholder="https://github.com/username" />
                                        </div>
                                    </>
                                )}

                                {role === 'EXPERT' && (
                                    <>
                                        <div>
                                            <label className="block text-xs font-medium text-xub-text-muted mb-1.5">Primary Specialization</label>
                                            <select value={specialization} onChange={(e) => setSpecialization(e.target.value)} className="input-field">
                                                {sectorsList.map((s) => <option key={s} value={s}>{s}</option>)}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-xub-text-muted mb-1.5">Credentials & Advisory Background</label>
                                            <textarea value={bio} onChange={(e) => setBio(e.target.value)} className="input-field min-h-[90px]" placeholder="Years of industry leadership, patents, exits, or domain research..." />
                                        </div>
                                    </>
                                )}

                                <div className="flex gap-3 pt-2">
                                    <button type="button" onClick={() => setStep(1)} className="btn-ghost">← Back</button>
                                    <button type="submit" disabled={isLoading} className="btn-primary flex-1 flex items-center justify-center gap-2">
                                        {isLoading ? (
                                            <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                                        ) : (
                                            <>
                                                <CheckCircle2 size={17} /> Complete Registration
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        )}

                        <div className="glow-line mt-7 mb-5" />
                        <p className="text-center text-sm text-xub-text-muted">
                            Already have an account?{' '}
                            <Link to="/login" className="text-xub-teal hover:underline font-medium">Sign In</Link>
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
