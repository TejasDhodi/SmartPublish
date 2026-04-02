'use client';

import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    fullWidth?: boolean;
    loading?: boolean;
    icon?: React.ReactNode;
}

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    loading = false,
    icon,
    className = '',
    disabled,
    ...props
}: ButtonProps) {
    const variantMap: Record<string, string> = {
        primary: 'btn-primary',
        secondary: 'btn-secondary',
        ghost: 'btn-ghost',
        danger: 'btn-danger',
    };
    const sizeMap: Record<string, string> = {
        sm: 'btn-sm',
        md: '',
        lg: 'btn-lg',
    };

    const classes = [
        'btn',
        variantMap[variant],
        sizeMap[size],
        fullWidth ? 'btn-full' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <button className={classes} disabled={disabled || loading} {...props}>
            {loading ? (
                <span className="spinner" />
            ) : icon ? (
                <span className="flex items-center">{icon}</span>
            ) : null}
            {children}
        </button>
    );
}
