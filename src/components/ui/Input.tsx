'use client';

import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    icon?: React.ReactNode;
}

export default function Input({
    label,
    error,
    icon,
    className = '',
    id,
    ...props
}: InputProps) {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
        <div className="flex flex-col gap-1.5">
            {label && (
                <label
                    htmlFor={inputId}
                    className="text-sm font-medium"
                    style={{ color: 'var(--text-secondary)' }}
                >
                    {label}
                </label>
            )}
            <div className="relative">
                {icon && (
                    <span
                        className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center"
                        style={{ color: 'var(--text-muted)' }}
                    >
                        {icon}
                    </span>
                )}
                <input
                    id={inputId}
                    className={`input-field ${icon ? 'pl-10' : ''} ${error ? 'input-error' : ''} ${className}`}
                    {...props}
                />
            </div>
            {error && (
                <span className="text-xs" style={{ color: 'var(--accent-red)' }}>
                    {error}
                </span>
            )}
        </div>
    );
}
