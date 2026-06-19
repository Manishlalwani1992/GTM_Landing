import React from 'react';

interface BadgeProps {
  label: string;
  variant?: 'default' | 'brand';
  className?: string;
}

export function Badge({ label, variant = 'default', className = '' }: BadgeProps) {
  const baseStyles = "inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase";
  
  const variants = {
    default: "bg-surface-card text-surface-muted border border-surface-border",
    brand: "bg-brand-900/50 text-brand-400 border border-brand-800",
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`}>
      {label}
    </span>
  );
}
