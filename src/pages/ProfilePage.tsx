import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Shield, Key, Bell, Check, Wallet, Award, Calendar, Smartphone, Edit3, Save } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';

export default function ProfilePage() {
    const { user, setUser } = useAuthStore();
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');
    const [phone, setPhone] = useState('+91 98765 43210');
    const [bio, setBio] = useState('Passionate about decentralized tech and early-stage startup investments.');
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        if (user) {
            setUser({ ...user, name, email });
        }
        setIsEditing(false);
        toast.success('Profile updated successfully!');
    };

    return (
        <div className="space-y-8 animate-fade-in max-w-5xl mx-auto">
            {/* Header / Banner */}
            <div className="glass-card p-6 lg:p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-xub-teal/10 via-xub-purple/5 to-transparent rounded-full blur-3xl -z-10" />
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div className="flex items-center gap-5">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-xub-teal to-xub-purple flex items-center justify-center text-3xl font-bold text-white shadow-lg shadow-xub-teal/20">
                            {user?.name ? user.name[0].toUpperCase() : 'U'}
                        </div>
                        <div>
                            <div className="flex items-center gap-3">
                                <h1 className="text-2xl font-bold font-display text-xub-text">{user?.name}</h1>
                                <span className="badge-teal">{user?.role}</span>
                            </div>
                            <p className="text-sm text-xub-text-muted mt-1">{user?.email}</p>
                            <div className="flex items-center gap-4 mt-2 text-xs text-xub-text-muted">
                                <span className="flex items-center gap-1">
                                    <Calendar size={14} className="text-xub-teal" /> Joined Jan 2025
                                </span>
                                <span className="flex items-center gap-1">
                                    <Shield size={14} className="text-emerald-400" /> KYC Verified
                                </span>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={() => setIsEditing(!isEditing)}
                        className={isEditing ? "btn-outline flex items-center gap-2" : "btn-primary flex items-center gap-2"}
                    >
                        {isEditing ? (
                            <>Cancel</>
                        ) : (
                            <>
                                <Edit3 size={16} />
                                Edit Profile
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left col - Details & Forms */}
                <div className="lg:col-span-2 space-y-6">
                    {/* General info */}
                    <div className="glass-card p-6">
                        <h2 className="text-lg font-semibold font-display mb-4 flex items-center gap-2">
                            <User size={18} className="text-xub-teal" /> Personal Information
                        </h2>

                        {isEditing ? (
                            <form onSubmit={handleSave} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-medium text-xub-text-muted uppercase mb-1.5">Full Name</label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="input-field"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-xub-text-muted uppercase mb-1.5">Email Address</label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="input-field"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-xub-text-muted uppercase mb-1.5">Phone Number</label>
                                    <input
                                        type="tel"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        className="input-field"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-xub-text-muted uppercase mb-1.5">Bio</label>
                                    <textarea
                                        rows={3}
                                        value={bio}
                                        onChange={(e) => setBio(e.target.value)}
                                        className="input-field resize-none"
                                    />
                                </div>
                                <button type="submit" className="btn-primary flex items-center gap-2">
                                    <Save size={16} /> Save Changes
                                </button>
                            </form>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="p-4 rounded-xl bg-white/5 border border-xub-border/30">
                                    <p className="text-xs text-xub-text-muted uppercase">Full Name</p>
                                    <p className="text-sm font-medium mt-1">{user?.name}</p>
                                </div>
                                <div className="p-4 rounded-xl bg-white/5 border border-xub-border/30">
                                    <p className="text-xs text-xub-text-muted uppercase">Email Address</p>
                                    <p className="text-sm font-medium mt-1">{user?.email}</p>
                                </div>
                                <div className="p-4 rounded-xl bg-white/5 border border-xub-border/30">
                                    <p className="text-xs text-xub-text-muted uppercase">Phone</p>
                                    <p className="text-sm font-medium mt-1">{phone}</p>
                                </div>
                                <div className="p-4 rounded-xl bg-white/5 border border-xub-border/30">
                                    <p className="text-xs text-xub-text-muted uppercase">Account ID</p>
                                    <p className="text-sm font-medium mt-1 font-mono text-xub-teal">XUB-USR-{user?.userId || '1029'}</p>
                                </div>
                                <div className="sm:col-span-2 p-4 rounded-xl bg-white/5 border border-xub-border/30">
                                    <p className="text-xs text-xub-text-muted uppercase">Bio</p>
                                    <p className="text-sm font-medium mt-1 text-xub-text-muted">{bio}</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Security & Authentication */}
                    <div className="glass-card p-6">
                        <h2 className="text-lg font-semibold font-display mb-4 flex items-center gap-2">
                            <Key size={18} className="text-xub-purple" /> Security & Access
                        </h2>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-xub-border/30">
                                <div className="flex items-center gap-3">
                                    <Smartphone size={20} className="text-xub-teal" />
                                    <div>
                                        <p className="text-sm font-medium">Two-Factor Authentication (2FA)</p>
                                        <p className="text-xs text-xub-text-muted">Requires verification code when signing in</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => {
                                        setTwoFactorEnabled(!twoFactorEnabled);
                                        toast.success(twoFactorEnabled ? '2FA Disabled' : '2FA Enabled');
                                    }}
                                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${twoFactorEnabled ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-white/10 text-xub-text-muted'}`}
                                >
                                    {twoFactorEnabled ? 'Enabled' : 'Disabled'}
                                </button>
                            </div>

                            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-xub-border/30">
                                <div className="flex items-center gap-3">
                                    <Key size={20} className="text-xub-purple" />
                                    <div>
                                        <p className="text-sm font-medium">Password</p>
                                        <p className="text-xs text-xub-text-muted">Last changed 2 weeks ago</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => toast.success('Password reset link sent to your registered email.')}
                                    className="btn-ghost text-xs border border-xub-border/40"
                                >
                                    Change Password
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right col - Wallet, Preferences, Status */}
                <div className="space-y-6">
                    {/* Wallet & Payout Card */}
                    <div className="glass-card p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold font-display flex items-center gap-2">
                                <Wallet size={18} className="text-emerald-400" /> Escrow Wallet
                            </h2>
                            <span className="badge-teal">Active</span>
                        </div>
                        <p className="text-xs text-xub-text-muted mb-1">Available Escrow Balance</p>
                        <p className="text-2xl font-bold font-display text-emerald-400">₹45,00,000</p>
                        <p className="text-xs font-mono text-xub-text-muted mt-2 truncate">0x71C...4b92E</p>
                        <div className="mt-4 pt-4 border-t border-xub-border/30 flex gap-2">
                            <button
                                onClick={() => toast.success('Escrow deposit initiated via Smart Contract')}
                                className="flex-1 py-2 px-3 bg-xub-teal/10 hover:bg-xub-teal/20 text-xub-teal rounded-lg text-xs font-semibold transition-colors"
                            >
                                Deposit Funds
                            </button>
                            <button
                                onClick={() => toast.success('Withdrawal request queued')}
                                className="flex-1 py-2 px-3 bg-white/5 hover:bg-white/10 text-xub-text rounded-lg text-xs font-semibold transition-colors"
                            >
                                Withdraw
                            </button>
                        </div>
                    </div>

                    {/* Preferences */}
                    <div className="glass-card p-6">
                        <h2 className="text-lg font-semibold font-display mb-4 flex items-center gap-2">
                            <Bell size={18} className="text-xub-amber" /> Preferences
                        </h2>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-xub-text-muted">Push Notifications</span>
                                <button
                                    onClick={() => {
                                        setNotificationsEnabled(!notificationsEnabled);
                                        toast.success(`Notifications ${!notificationsEnabled ? 'enabled' : 'muted'}`);
                                    }}
                                    className={`w-11 h-6 rounded-full transition-colors relative ${notificationsEnabled ? 'bg-xub-teal' : 'bg-white/20'}`}
                                >
                                    <div className={`w-4 h-4 rounded-full bg-black transition-transform absolute top-1 ${notificationsEnabled ? 'right-1' : 'left-1'}`} />
                                </button>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-xub-text-muted">Investment Updates</span>
                                <span className="text-xs text-emerald-400 font-medium">Instant</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-xub-text-muted">Milestone Alerts</span>
                                <span className="text-xs text-xub-teal font-medium">Enabled</span>
                            </div>
                        </div>
                    </div>

                    {/* Role Specific Badge Card */}
                    <div className="glass-card p-6">
                        <div className="flex items-center gap-3 mb-2">
                            <Award size={20} className="text-xub-teal" />
                            <h3 className="font-semibold text-sm">Role Clearance</h3>
                        </div>
                        <p className="text-xs text-xub-text-muted leading-relaxed">
                            Your account is fully verified as an official {user?.role}. You have verified access to smart contract milestone validation and automated funding.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
