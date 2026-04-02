import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    hoverable?: boolean;
    padding?: 'sm' | 'md' | 'lg';
    glow?: boolean;
}

export default function Card({
    children,
    className = '',
    hoverable = false,
    padding = 'md',
    glow = false,
}: CardProps) {
    const paddingMap: Record<string, string> = {
        sm: 'p-4',
        md: 'p-6',
        lg: 'p-8',
    };

    const cardClass = hoverable ? 'glass-card' : 'glass-card-static';
    const glowClass = glow ? 'glow-border' : '';

    return (
        <div className={`${cardClass} ${glowClass} ${paddingMap[padding]} ${className}`}>
            {children}
        </div>
    );
}
