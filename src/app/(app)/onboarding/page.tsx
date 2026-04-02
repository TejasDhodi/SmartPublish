'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
    Sparkles,
    ArrowRight,
    ArrowLeft,
    Laptop,
    Heart,
    Briefcase,
    BookOpen,
    Utensils,
    Palette,
    DollarSign,
    Dumbbell,
    Globe,
    Zap,
    CheckCircle,
    Rocket,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

const niches = [
    { id: 'tech', label: 'Technology', icon: Laptop, color: '#3b82f6' },
    { id: 'health', label: 'Health & Wellness', icon: Heart, color: '#ef4444' },
    { id: 'business', label: 'Business', icon: Briefcase, color: '#f59e0b' },
    { id: 'education', label: 'Education', icon: BookOpen, color: '#8b5cf6' },
    { id: 'food', label: 'Food & Recipes', icon: Utensils, color: '#ec4899' },
    { id: 'design', label: 'Design & Creative', icon: Palette, color: '#06b6d4' },
    { id: 'finance', label: 'Finance', icon: DollarSign, color: '#10b981' },
    { id: 'fitness', label: 'Fitness', icon: Dumbbell, color: '#f97316' },
    { id: 'travel', label: 'Travel', icon: Globe, color: '#6366f1' },
    { id: 'productivity', label: 'Productivity', icon: Zap, color: '#eab308' },
];

export default function OnboardingPage() {
    const router = useRouter();
    const [step, setStep] = useState(0);
    const [selectedNiche, setSelectedNiche] = useState('');

    const steps = [
        { label: 'Welcome', icon: Sparkles },
        { label: 'Your Niche', icon: BookOpen },
        { label: 'Ready', icon: Rocket },
    ];

    function handleComplete() {
        // In future: call Lambda to save niche
        router.push('/dashboard');
    }

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-4" style={{ minHeight: '100vh' }}>
            {/* Background decorations */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
                <div
                    className="absolute top-20 right-20 w-72 h-72 rounded-full animate-float"
                    style={{
                        background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)',
                        filter: 'blur(40px)',
                    }}
                />
                <div
                    className="absolute bottom-20 left-20 w-72 h-72 rounded-full"
                    style={{
                        background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)',
                        filter: 'blur(40px)',
                        animationDelay: '1.5s',
                    }}
                />
            </div>

            <div className="relative z-10 w-full max-w-2xl">
                {/* Progress bar */}
                <div className="flex items-center justify-center gap-3 mb-10">
                    {steps.map((s, i) => (
                        <div key={s.label} className="flex items-center gap-3">
                            <div className="flex items-center gap-2">
                                <div
                                    className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300"
                                    style={{
                                        background:
                                            i <= step ? 'var(--gradient-primary)' : 'var(--bg-glass)',
                                        color: i <= step ? 'white' : 'var(--text-muted)',
                                        border: i <= step ? 'none' : '1px solid var(--border-color)',
                                    }}
                                >
                                    {i < step ? <CheckCircle size={16} /> : i + 1}
                                </div>
                                <span
                                    className="text-sm font-medium hidden sm:block"
                                    style={{ color: i <= step ? 'var(--text-primary)' : 'var(--text-muted)' }}
                                >
                                    {s.label}
                                </span>
                            </div>
                            {i < steps.length - 1 && (
                                <div
                                    className="w-12 h-0.5 rounded transition-all duration-300"
                                    style={{
                                        background:
                                            i < step ? 'var(--gradient-primary)' : 'var(--border-color)',
                                    }}
                                />
                            )}
                        </div>
                    ))}
                </div>

                {/* Step Content */}
                <Card padding="lg" className="animate-fade-in-scale">
                    {step === 0 && (
                        <div className="text-center py-8">
                            <div
                                className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
                                style={{ background: 'var(--gradient-primary)' }}
                            >
                                <Sparkles size={40} className="text-white" />
                            </div>
                            <h1 className="text-3xl font-bold mb-3 gradient-text">
                                Welcome to SmartPublish
                            </h1>
                            <p
                                className="text-lg mb-2 max-w-md mx-auto"
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                Write once, distribute everywhere.
                            </p>
                            <p
                                className="text-sm max-w-md mx-auto mb-8"
                                style={{ color: 'var(--text-muted)' }}
                            >
                                Let AI help you create stunning blog content and automatically
                                send it to your audience via email — all from one platform.
                            </p>
                            <Button size="lg" onClick={() => setStep(1)} icon={<ArrowRight size={18} />}>
                                Get Started
                            </Button>
                        </div>
                    )}

                    {step === 1 && (
                        <div>
                            <div className="text-center mb-8">
                                <h2 className="text-2xl font-bold mb-2">What&apos;s your niche?</h2>
                                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                                    This helps our AI create tailored content for your audience
                                </p>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {niches.map((niche) => {
                                    const Icon = niche.icon;
                                    const selected = selectedNiche === niche.id;
                                    return (
                                        <button
                                            key={niche.id}
                                            onClick={() => setSelectedNiche(niche.id)}
                                            className="relative p-4 rounded-xl text-left transition-all duration-200 cursor-pointer group"
                                            style={{
                                                background: selected
                                                    ? `rgba(${hexToRgb(niche.color)}, 0.15)`
                                                    : 'var(--bg-glass)',
                                                border: `1.5px solid ${selected ? niche.color : 'var(--border-color)'}`,
                                            }}
                                        >
                                            <div className="flex flex-col items-center gap-2 text-center">
                                                <Icon
                                                    size={24}
                                                    style={{ color: selected ? niche.color : 'var(--text-muted)' }}
                                                    className="transition-colors duration-200 group-hover:scale-110"
                                                />
                                                <span
                                                    className="text-sm font-medium"
                                                    style={{
                                                        color: selected ? 'var(--text-primary)' : 'var(--text-secondary)',
                                                    }}
                                                >
                                                    {niche.label}
                                                </span>
                                            </div>
                                            {selected && (
                                                <div className="absolute top-2 right-2">
                                                    <CheckCircle size={14} style={{ color: niche.color }} />
                                                </div>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                            <div className="flex justify-between mt-8">
                                <Button variant="ghost" onClick={() => setStep(0)} icon={<ArrowLeft size={16} />}>
                                    Back
                                </Button>
                                <Button
                                    onClick={() => setStep(2)}
                                    disabled={!selectedNiche}
                                    icon={<ArrowRight size={16} />}
                                >
                                    Continue
                                </Button>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="text-center py-8">
                            <div
                                className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
                                style={{ background: 'rgba(16,185,129,0.15)' }}
                            >
                                <Rocket size={40} style={{ color: 'var(--accent-green)' }} />
                            </div>
                            <h2 className="text-2xl font-bold mb-3">You&apos;re all set!</h2>
                            <p
                                className="text-sm max-w-sm mx-auto mb-8"
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                Your workspace is ready. Create AI-powered blog posts,
                                manage your audience, and schedule email distributions
                                — all from your dashboard.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                                <Button variant="ghost" onClick={() => setStep(1)} icon={<ArrowLeft size={16} />}>
                                    Back
                                </Button>
                                <Button size="lg" onClick={handleComplete} icon={<ArrowRight size={18} />}>
                                    Go to Dashboard
                                </Button>
                            </div>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
}

function hexToRgb(hex: string): string {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `${r},${g},${b}`;
}
