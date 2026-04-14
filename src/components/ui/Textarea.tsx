'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    optional?: boolean;
}

export default function Textarea({
    label,
    error,
    optional,
    className = '',
    id,
    ...props
}: TextareaProps) {
    const textareaId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
        <div className="flex flex-col gap-1.5">
            {label && (
                <label
                    htmlFor={textareaId}
                    className="flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)]"
                >
                    {label}
                    {optional && (
                        <span className="text-xs text-[var(--text-muted)]">(optional)</span>
                    )}
                </label>
            )}
            <textarea
                id={textareaId}
                className={cn(
                    'input-field resize-none',
                    error && 'input-error',
                    className
                )}
                {...props}
            />
            {error && (
                <span className="text-xs text-[var(--accent-red)]">{error}</span>
            )}
        </div>
    );
}
