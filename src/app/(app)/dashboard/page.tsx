'use client';

import {
    FileText,
    Users,
    CalendarClock,
    Send,
    TrendingUp,
    Sparkles,
    ArrowRight,
    Plus,
} from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Link from 'next/link';

const stats = [
    {
        label: 'Total Blogs',
        value: '12',
        change: '+3 this week',
        icon: FileText,
        color: '#8b5cf6',
        bg: 'rgba(139, 92, 246, 0.12)',
    },
    {
        label: 'Subscribers',
        value: '1,248',
        change: '+86 this month',
        icon: Users,
        color: '#3b82f6',
        bg: 'rgba(59, 130, 246, 0.12)',
    },
    {
        label: 'Scheduled',
        value: '4',
        change: '2 this week',
        icon: CalendarClock,
        color: '#f59e0b',
        bg: 'rgba(245, 158, 11, 0.12)',
    },
    {
        label: 'Emails Sent',
        value: '8,432',
        change: '+1.2k this month',
        icon: Send,
        color: '#10b981',
        bg: 'rgba(16, 185, 129, 0.12)',
    },
];

const recentBlogs = [
    {
        id: '1',
        title: '10 AI Tools Every Developer Should Know',
        status: 'SENT',
        date: 'Mar 20, 2026',
    },
    {
        id: '2',
        title: 'The Future of Remote Work in 2026',
        status: 'DRAFT',
        date: 'Mar 19, 2026',
    },
    {
        id: '3',
        title: 'Building Scalable APIs with Serverless',
        status: 'SENT',
        date: 'Mar 17, 2026',
    },
    {
        id: '4',
        title: 'How AI is Transforming Email Marketing',
        status: 'DRAFT',
        date: 'Mar 15, 2026',
    },
];

export default function DashboardPage() {
    return (
        <div className="animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold mb-1">Dashboard</h1>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        Welcome back! Here&apos;s an overview of your publishing activity.
                    </p>
                </div>
                <Link href="/content-lab">
                    <Button icon={<Plus size={16} />}>New Blog Post</Button>
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={stat.label} hoverable className="group">
                            <div className="flex items-start justify-between mb-3">
                                <div
                                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                                    style={{ background: stat.bg }}
                                >
                                    <Icon size={20} style={{ color: stat.color }} />
                                </div>
                                <TrendingUp
                                    size={14}
                                    style={{ color: 'var(--accent-green)' }}
                                />
                            </div>
                            <div className="text-2xl font-bold mb-0.5">{stat.value}</div>
                            <div
                                className="text-xs font-medium"
                                style={{ color: 'var(--text-muted)' }}
                            >
                                {stat.label}
                            </div>
                            <div
                                className="text-xs mt-2"
                                style={{ color: 'var(--accent-green)' }}
                            >
                                {stat.change}
                            </div>
                        </Card>
                    );
                })}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Blogs */}
                <div className="lg:col-span-2">
                    <Card padding="sm">
                        <div className="flex items-center justify-between p-4 pb-2">
                            <h2 className="text-lg font-semibold">Recent Blogs</h2>
                            <Link href="/content-lab">
                                <Button variant="ghost" size="sm" icon={<ArrowRight size={14} />}>
                                    View all
                                </Button>
                            </Link>
                        </div>
                        <div className="divide-y" style={{ borderColor: 'var(--border-color)' }}>
                            {recentBlogs.map((blog) => (
                                <div
                                    key={blog.id}
                                    className="flex items-center justify-between px-4 py-3 transition-colors duration-200"
                                    style={{ borderColor: 'var(--border-color)' }}
                                >
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div
                                            className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center"
                                            style={{
                                                background:
                                                    blog.status === 'SENT'
                                                        ? 'rgba(16, 185, 129, 0.12)'
                                                        : 'rgba(245, 158, 11, 0.12)',
                                            }}
                                        >
                                            <FileText
                                                size={14}
                                                style={{
                                                    color:
                                                        blog.status === 'SENT'
                                                            ? 'var(--accent-green)'
                                                            : 'var(--accent-orange)',
                                                }}
                                            />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm font-medium truncate">{blog.title}</p>
                                            <p
                                                className="text-xs"
                                                style={{ color: 'var(--text-muted)' }}
                                            >
                                                {blog.date}
                                            </p>
                                        </div>
                                    </div>
                                    <span
                                        className="text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ml-3"
                                        style={{
                                            background:
                                                blog.status === 'SENT'
                                                    ? 'rgba(16, 185, 129, 0.12)'
                                                    : 'rgba(245, 158, 11, 0.12)',
                                            color:
                                                blog.status === 'SENT'
                                                    ? 'var(--accent-green)'
                                                    : 'var(--accent-orange)',
                                        }}
                                    >
                                        {blog.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-col gap-4">
                    <Card>
                        <div className="flex items-center gap-3 mb-4">
                            <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center"
                                style={{ background: 'var(--gradient-accent)' }}
                            >
                                <Sparkles size={20} className="text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold">AI Content Lab</h3>
                                <p
                                    className="text-xs"
                                    style={{ color: 'var(--text-muted)' }}
                                >
                                    Generate topics & blogs with AI
                                </p>
                            </div>
                        </div>
                        <Link href="/content-lab">
                            <Button variant="secondary" fullWidth size="sm" icon={<ArrowRight size={14} />}>
                                Open Content Lab
                            </Button>
                        </Link>
                    </Card>

                    <Card>
                        <div className="flex items-center gap-3 mb-4">
                            <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center"
                                style={{ background: 'rgba(59, 130, 246, 0.15)' }}
                            >
                                <Users size={20} style={{ color: 'var(--accent-blue)' }} />
                            </div>
                            <div>
                                <h3 className="font-semibold">Manage Audience</h3>
                                <p
                                    className="text-xs"
                                    style={{ color: 'var(--text-muted)' }}
                                >
                                    Upload CSV subscriber lists
                                </p>
                            </div>
                        </div>
                        <Link href="/audiences">
                            <Button variant="secondary" fullWidth size="sm" icon={<ArrowRight size={14} />}>
                                Manage Audiences
                            </Button>
                        </Link>
                    </Card>

                    <Card>
                        <div className="flex items-center gap-3 mb-4">
                            <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center"
                                style={{ background: 'rgba(245, 158, 11, 0.15)' }}
                            >
                                <CalendarClock size={20} style={{ color: 'var(--accent-orange)' }} />
                            </div>
                            <div>
                                <h3 className="font-semibold">Schedule Dispatch</h3>
                                <p
                                    className="text-xs"
                                    style={{ color: 'var(--text-muted)' }}
                                >
                                    Schedule automated email sends
                                </p>
                            </div>
                        </div>
                        <Link href="/schedules">
                            <Button variant="secondary" fullWidth size="sm" icon={<ArrowRight size={14} />}>
                                View Schedules
                            </Button>
                        </Link>
                    </Card>
                </div>
            </div>
        </div>
    );
}
