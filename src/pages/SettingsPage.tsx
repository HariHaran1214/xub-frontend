import { useEffect, useState } from 'react';
import { ShieldCheck, KeyRound, CreditCard, User, Download, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../lib/api';
import { useAuthStore } from '../store/authStore';
import { InrAmount } from '../utils/currency';

export default function SettingsPage() {
    const { user, fetchMe } = useAuthStore();
    const [tab, setTab] = useState<'profile' | 'kyc' | 'subscription' | 'security'>('profile');
    const [profile, setProfile] = useState<any>(null);
    const [subData, setSubData] = useState<any>(null);

    // Profile form
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [linkedinUrl, setLinkedinUrl] = useState('');
    const [bankAccountLast4, setBankAccountLast4] = useState('');
    const [bankIfsc, setBankIfsc] = useState('');
    const [upiId, setUpiId] = useState('');
    const [bio, setBio] = useState('');

    // KYC form
    const [docType, setDocType] = useState('PAN');
    const [docNumber, setDocNumber] = useState('');

    // Password form
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');

    const loadAll = async () => {
        try {
            const res = await api.get('/auth/me');
            const d = res.data.data;
            setProfile(d);
            setName(d.name || '');
            setPhone(d.phone || '');
            setLinkedinUrl(d.linkedinUrl || '');
            setBankAccountLast4(d.bankAccountLast4 || '');
            setBankIfsc(d.bankIfsc || '');
            setUpiId(d.upiId || '');
            setBio(d.bio || d.credentials || '');
        } catch {
            toast.error('Failed to load profile');
        }
        if (user?.role === 'INVESTOR') {
            try {
                const subRes = await api.get('/payment/subscription/current');
                setSubData(subRes.data.data);
            } catch {
                // ignore
            }
        }
    };

    useEffect(() => { loadAll(); }, []);

    const saveProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.put('/auth/profile', {
                name, phone, linkedinUrl, bankAccountLast4, bankIfsc, upiId, bio,
            });
            await fetchMe();
            toast.success('Profile updated');
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Update failed');
        }
    };

    const submitKyc = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/auth/kyc', {
                documentType: docType,
                documentNumber: docNumber,
                bankAccountLast4,
                bankIfsc,
            });
            await fetchMe();
            loadAll();
            toast.success('Identity KYC verified!');
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'KYC verification failed');
        }
    };

    const activatePlan = async (plan: string) => {
        try {
            await api.post('/payment/subscription/create', { plan });
            toast.success(`${plan} subscription activated!`);
            await fetchMe();
            loadAll();
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Could not update subscription');
        }
    };

    const cancelSub = async () => {
        try {
            await api.post('/payment/subscription/cancel');
            toast.success('Subscription cancelled');
            await fetchMe();
            loadAll();
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Could not cancel subscription');
        }
    };

    const rotatePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/auth/change-password', { currentPassword, newPassword });
            toast.success('Password updated');
            setCurrentPassword('');
            setNewPassword('');
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Password change failed');
        }
    };

    const toggle2FA = async () => {
        try {
            const next = !profile?.totpEnabled;
            await api.put('/auth/profile', { totpEnabled: next });
            setProfile((p: any) => ({ ...p, totpEnabled: next }));
            toast.success(next ? 'Two-Factor Authentication enabled' : 'Two-Factor Authentication disabled');
        } catch {
            toast.error('Failed to update 2FA');
        }
    };

    const downloadExport = async () => {
        try {
            const res = await api.get('/auth/export-data');
            const blob = new Blob([JSON.stringify(res.data.data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `xub-dpdp-export-${user?.userId}.json`;
            a.click();
            URL.revokeObjectURL(url);
            toast.success('DPDP personal data exported');
        } catch {
            toast.error('Export failed');
        }
    };

    return (
        <div className="space-y-6 animate-fade-in max-w-4xl">
            <div>
                <h1 className="section-title">Profile & Settings</h1>
                <p className="text-sm text-xub-text-muted mt-1">Manage identity verification, payout bank details, subscriptions, and security</p>
            </div>

            <div className="flex flex-wrap gap-2">
                {[
                    { id: 'profile', label: 'Profile & Bank', icon: <User size={15} /> },
                    { id: 'kyc', label: 'KYC & Verification', icon: <ShieldCheck size={15} /> },
                    ...(user?.role === 'INVESTOR' ? [{ id: 'subscription', label: 'Subscription & Billing', icon: <CreditCard size={15} /> }] : []),
                    { id: 'security', label: 'Privacy & Security', icon: <KeyRound size={15} /> },
                ].map((t) => (
                    <button
                        key={t.id}
                        onClick={() => setTab(t.id as any)}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-[10px] text-xs font-semibold border transition-colors ${tab === t.id ? 'bg-xub-teal-dim border-xub-teal text-xub-teal' : 'border-white/10 text-xub-text-muted hover:text-white'}`}
                    >
                        {t.icon} {t.label}
                    </button>
                ))}
            </div>

            {tab === 'profile' && (
                <form onSubmit={saveProfile} className="glass-card p-6 space-y-4">
                    <h2 className="text-lg font-semibold">Profile & Payout Details</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs text-xub-text-muted mb-1">Full Name</label>
                            <input value={name} onChange={(e) => setName(e.target.value)} className="input-field" required />
                        </div>
                        <div>
                            <label className="block text-xs text-xub-text-muted mb-1">Phone</label>
                            <input value={phone} onChange={(e) => setPhone(e.target.value)} className="input-field" placeholder="+91 98765 43210" />
                        </div>
                        <div>
                            <label className="block text-xs text-xub-text-muted mb-1">LinkedIn Profile</label>
                            <input value={linkedinUrl} onChange={(e) => setLinkedinUrl(e.target.value)} className="input-field" placeholder="https://linkedin.com/in/..." />
                        </div>
                        <div>
                            <label className="block text-xs text-xub-text-muted mb-1">UPI ID (Payouts)</label>
                            <input value={upiId} onChange={(e) => setUpiId(e.target.value)} className="input-field" placeholder="name@upi" />
                        </div>
                        <div>
                            <label className="block text-xs text-xub-text-muted mb-1">Bank Account (Last 4 digits)</label>
                            <input value={bankAccountLast4} onChange={(e) => setBankAccountLast4(e.target.value)} className="input-field" placeholder="4321" maxLength={10} />
                        </div>
                        <div>
                            <label className="block text-xs text-xub-text-muted mb-1">Bank IFSC</label>
                            <input value={bankIfsc} onChange={(e) => setBankIfsc(e.target.value)} className="input-field" placeholder="HDFC0001234" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs text-xub-text-muted mb-1">Bio / Credentials</label>
                        <textarea value={bio} onChange={(e) => setBio(e.target.value)} className="input-field min-h-[85px]" />
                    </div>
                    <button type="submit" className="btn-primary text-sm">Save Changes</button>
                </form>
            )}

            {tab === 'kyc' && (
                <div className="glass-card p-6 space-y-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-semibold">Identity & Bank KYC</h2>
                            <p className="text-xs text-xub-text-muted">Required before escrow investments and salary payouts</p>
                        </div>
                        <span className={`badge ${profile?.kycStatus === 'VERIFIED' ? 'badge-teal' : 'badge-amber'}`}>
                            {profile?.kycStatus || 'PENDING'}
                        </span>
                    </div>

                    {profile?.kycStatus === 'VERIFIED' ? (
                        <div className="p-4 rounded-[10px] bg-xub-teal-dim border border-xub-teal/30 flex items-center gap-3 text-sm text-xub-teal">
                            <CheckCircle2 size={18} /> Identity and payout verification complete.
                        </div>
                    ) : (
                        <form onSubmit={submitKyc} className="space-y-4">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs text-xub-text-muted mb-1">Document Type</label>
                                    <select value={docType} onChange={(e) => setDocType(e.target.value)} className="input-field">
                                        <option value="PAN">PAN Card (Investors)</option>
                                        <option value="AADHAAR">Aadhaar eKYC (12 digits)</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs text-xub-text-muted mb-1">Document Number</label>
                                    <input
                                        value={docNumber}
                                        onChange={(e) => setDocNumber(e.target.value)}
                                        className="input-field"
                                        placeholder={docType === 'PAN' ? 'ABCDE1234F' : '123456789012'}
                                        required
                                    />
                                </div>
                            </div>
                            <button type="submit" className="btn-primary text-sm">Verify Identity</button>
                        </form>
                    )}
                </div>
            )}

            {tab === 'subscription' && user?.role === 'INVESTOR' && (
                <div className="space-y-5">
                    <div className="glass-card p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h2 className="text-lg font-semibold">Current Plan</h2>
                                <p className="text-xs text-xub-text-muted">
                                    {subData?.active ? `Active until ${new Date(subData.active.endDate).toLocaleDateString()}` : 'Free tier — subscribe to unlock deal investments'}
                                </p>
                            </div>
                            {subData?.active && (
                                <button onClick={cancelSub} className="btn-ghost text-xs text-xub-red">Cancel Plan</button>
                            )}
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                            {(subData?.plans || []).map((p: any) => {
                                const isCurrent = subData?.active?.plan === p.plan;
                                return (
                                    <div key={p.plan} className={`p-4 rounded-[12px] border ${isCurrent ? 'border-xub-teal bg-xub-teal-dim' : 'border-white/10 bg-xub-surface'}`}>
                                        <p className="text-xs font-semibold text-xub-teal">{p.label}</p>
                                        <p className="text-xl font-bold mt-1 mb-3"><InrAmount value={p.priceInr} /></p>
                                        <button
                                            disabled={isCurrent}
                                            onClick={() => activatePlan(p.plan)}
                                            className={isCurrent ? 'btn-ghost text-xs w-full' : 'btn-primary text-xs w-full py-2'}
                                        >
                                            {isCurrent ? 'Current Plan' : 'Activate'}
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {subData?.history?.length > 0 && (
                        <div className="glass-card p-6">
                            <h3 className="text-sm font-semibold mb-3">Billing History</h3>
                            <div className="space-y-2 text-xs">
                                {subData.history.map((h: any) => (
                                    <div key={h.id} className="flex items-center justify-between p-3 rounded-[10px] bg-xub-surface border border-white/10">
                                        <span>{h.plan} — <InrAmount value={Number(h.amountPaid || 0)} /></span>
                                        <span className="text-xub-text-muted">{h.status}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {tab === 'security' && (
                <div className="space-y-5">
                    <form onSubmit={rotatePassword} className="glass-card p-6 space-y-4">
                        <h2 className="text-lg font-semibold">Change Password</h2>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <input
                                type="password"
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                className="input-field"
                                placeholder="Current password"
                                required
                            />
                            <input
                                type="password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                className="input-field"
                                placeholder="New password (min 8 chars)"
                                minLength={8}
                                required
                            />
                        </div>
                        <button type="submit" className="btn-primary text-sm">Update Password</button>
                    </form>

                    <div className="glass-card p-6 flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h3 className="text-base font-semibold">Two-Factor Authentication (TOTP)</h3>
                            <p className="text-xs text-xub-text-muted">Protect escrow approvals and withdrawals with an authenticator code</p>
                        </div>
                        <button onClick={toggle2FA} className={profile?.totpEnabled ? 'btn-outline text-xs' : 'btn-primary text-xs'}>
                            {profile?.totpEnabled ? 'Disable 2FA' : 'Enable 2FA'}
                        </button>
                    </div>

                    <div className="glass-card p-6 flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h3 className="text-base font-semibold">DPDP Act Data Export</h3>
                            <p className="text-xs text-xub-text-muted">Download a portable JSON copy of your profile and verification metadata</p>
                        </div>
                        <button onClick={downloadExport} className="btn-outline text-xs flex items-center gap-1.5">
                            <Download size={14} /> Download My Data
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

