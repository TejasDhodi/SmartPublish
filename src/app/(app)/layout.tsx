import React from 'react';
import Sidebar from '@/components/layout/Sidebar';
import OnboardingGate from '@/components/auth/OnboardingGate';

export default function AppLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <OnboardingGate>
            <div className="flex min-h-screen">
                <Sidebar />
                <main className="flex-1 overflow-auto">
                    <div className="max-w-7xl mx-auto p-6 lg:p-8">
                        {children}
                    </div>
                </main>
            </div>
        </OnboardingGate>
    );
}
