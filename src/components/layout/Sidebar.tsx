'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Sparkles,
    Users,
    CalendarClock,
    Settings,
    ChevronLeft,
    ChevronRight,
    LogOut,
} from 'lucide-react';
import { useAuth } from '@/lib/auth/auth-context';

const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Content Lab', href: '/content-lab', icon: Sparkles },
    { label: 'Audiences', href: '/audiences', icon: Users },
    { label: 'Schedules', href: '/schedules', icon: CalendarClock },
    { label: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
    const pathname = usePathname();
    const [collapsed, setCollapsed] = useState(false);

    const { signOut } = useAuth();

    const handleSignOut = async () => {
        await signOut();
    };

    return (
        <aside
            className="h-screen sticky top-0 flex flex-col transition-all duration-300"
            style={{
                width: collapsed ? '72px' : '260px',
                background: 'rgba(0, 0, 0, 0.3)',
                backdropFilter: 'blur(24px)',
                borderRight: '1px solid var(--border-color)',
            }}
        >
            {/* Logo */}
            <div className="flex items-center gap-3 p-4 h-16">
                <div
                    className="w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center"
                    style={{ background: 'var(--gradient-primary)' }}
                >
                    <Sparkles size={18} className="text-white" />
                </div>
                {!collapsed && (
                    <span className="font-bold text-lg gradient-text whitespace-nowrap">
                        SmartPublish
                    </span>
                )}
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = pathname === item.href || pathname.startsWith(item.href + '/');
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative"
                            style={{
                                background: active ? 'rgba(139, 92, 246, 0.12)' : 'transparent',
                                color: active ? 'var(--accent-purple-light)' : 'var(--text-secondary)',
                            }}
                            title={collapsed ? item.label : undefined}
                        >
                            {active && (
                                <div
                                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r"
                                    style={{ background: 'var(--gradient-primary)' }}
                                />
                            )}
                            <Icon
                                size={20}
                                className="flex-shrink-0 transition-colors duration-200"
                                style={{
                                    color: active ? 'var(--accent-purple-light)' : undefined,
                                }}
                            />
                            {!collapsed && (
                                <span className="text-sm font-medium whitespace-nowrap">
                                    {item.label}
                                </span>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="px-3 pb-4 flex flex-col gap-1">
                <button
                    onClick={handleSignOut}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 cursor-pointer w-full"
                    style={{ color: 'var(--text-muted)' }}
                    title={collapsed ? 'Sign Out' : undefined}
                >
                    <LogOut size={20} className="flex-shrink-0" />
                    {!collapsed && (
                        <span className="text-sm font-medium">Sign Out</span>
                    )}
                </button>

                {/* Collapse toggle */}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="flex items-center justify-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 cursor-pointer"
                    style={{
                        color: 'var(--text-muted)',
                        background: 'var(--bg-glass)',
                    }}
                    title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                    {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                    {!collapsed && <span className="text-xs">Collapse</span>}
                </button>
            </div>
        </aside>
    );
}
